---
sidebar_position: 4
---

# WASM 计算引擎

MelianX 的核心计算引擎基于 WebAssembly（WASM）构建，将光学仿真的数值计算从 JavaScript 迁移到 C 语言，通过 Emscripten 编译为 WASM 模块，在浏览器中实现接近原生的计算性能。

---

## 架构概览

```
实验 JSON → 表达式字符串 → WASM tinyexpr 编译
                                ↓
光具配置 → 变量值数组 → WASM 堆内存 → genFastScreen* C 函数
                                ↓
波长/光强数组 → WASM 堆内存 → RGBA 像素缓冲区
                                ↓
                           Canvas 2D 绘制
```

### 关键组件

| 文件 | 作用 |
|------|------|
| `src/wasm/wasmLoader.ts` | 封装 WASM 模块初始化、表达式编译、图像生成 |
| `src/wasm/useWasmScreen.ts` | React Hook，统一管理 WASM 生命周期和屏幕渲染 |
| `wasm/src/gen1.c` | C 主入口：表达式编译、图像生成、变量管理 |
| `wasm/src/tinyexpr.c` | 轻量级数学表达式解析库 |
| `wasm/src/cie.c` | CIE 色彩匹配函数（波长→RGB） |
| `wasm/src/tool.c` | 辅助工具函数 |

---

## 编译 WASM 模块

### 前置条件

安装 [Emscripten SDK](https://emscripten.org/docs/getting_started/downloads.html)（emcc 编译器）：

```bash
git clone https://github.com/emscripten-core/emsdk.git
cd emsdk
./emsdk install latest
./emsdk activate latest
source ./emsdk_env.sh   # 每次新终端需执行
```

验证安装：

```bash
emcc --version
```

### 使用构建脚本

```bash
npm run build:wasm
```

此命令执行 `scripts/build-wasm.mjs`，调用 emcc 编译并自动将产物复制到 `src/wasm/gen1.wasm.js`。

### 手动编译

```bash
cd wasm/src

emcc gen1.c tinyexpr.c cie.c tool.c -O2 -o gen1.js \
  -sSINGLE_FILE=1 \
  -sEXPORTED_FUNCTIONS=_genFastScreenBoard,_exprFastScreenBoard,_getPointWave,_getPointInstense,_getPointReceiveVars,_exprFastScreenBoardUni,_genFastScreenBoardUni \
  -sEXPORTED_RUNTIME_METHODS=ccall,cwrap \
  -sENVIRONMENT=web \
  -sEXPORT_NAME=WASMGEN1 \
  -sMODULARIZE=1 \
  -sEXPORT_ES6=1 \
  -sALLOW_MEMORY_GROWTH=1
```

### 编译标志说明

| 标志 | 说明 |
|------|------|
| `-O2` | 优化级别 2 |
| `-sSINGLE_FILE=1` | 将 WASM 嵌入 JS 文件（单文件分发） |
| `-sEXPORTED_FUNCTIONS` | 导出的 C 函数列表 |
| `-sEXPORTED_RUNTIME_METHODS` | 导出 ccall/cwrap 供 JS 调用 |
| `-sENVIRONMENT=web` | 仅支持 Web 环境 |
| `-sEXPORT_NAME=WASMGEN1` | 模块名 |
| `-sMODULARIZE=1` | 模块化导出 |
| `-sEXPORT_ES6=1` | ES6 模块导出 |
| `-sALLOW_MEMORY_GROWTH=1` | 允许内存自动增长 |

---

## 导出函数

| 函数 | 签名 | 说明 |
|------|------|------|
| `exprFastScreenBoard` | (expr, vars, n) → int | 编译 1D 表达式 |
| `genFastScreenBoard` | (w, mm2px, nwave, row) → ptr | 生成 1D 图像 |
| `exprFastScreenBoardUni` | (expr, vars, n) → int | 编译 2D 表达式 |
| `genFastScreenBoardUni` | (w, h, mm2px, nwave) → ptr | 生成 2D 图像 |
| `getPointWave` | () → ptr | 获取波长数组指针 |
| `getPointInstense` | () → ptr | 获取光强数组指针 |
| `getPointReceiveVars` | () → ptr | 获取变量值数组指针 |

---

## 屏幕类型

所有屏幕计算统一通过 WASM 完成，共 4 种屏幕类型：

| 屏幕 | 维度 | WASM 函数 | 用途 |
|------|------|-----------|------|
| ScreenFixedCircle | 1D | genFastScreenBoard | 固定圆屏（杨氏双缝、单缝、光栅） |
| ScreenBoard | 1D | genFastScreenBoard | 矩形屏（无裁剪） |
| ScreenFixedCirclePolar | 2D | genFastScreenBoardUni | 固定圆屏偏振 |
| ScreenBoardPolar | 2D | genFastScreenBoardUni | 矩形屏偏振 |

---

## tinyexpr 表达式兼容性

WASM 中使用 [tinyexpr](https://github.com/codeplea/tinyexpr) 替代 mathjs 解析用户输入的数学表达式。

### 支持的函数

`sin`, `cos`, `tan`, `asin`, `acos`, `atan`, `sqrt`, `log`, `exp`, `floor`, `ceil`, `abs`, `pow`

### 支持的常量

| 常量 | 值 |
|------|------|
| `pi` / `PI` | π |
| `deg` | π/180 |

### 支持的运算符

`+`, `-`, `*`, `/`, `^`（幂）, `%`（取模）

:::caution

tinyexpr **不支持隐式乘法**。`2 PI` 必须写成 `2*PI`，`a deg` 会被预处理为 `a*deg`。

:::
