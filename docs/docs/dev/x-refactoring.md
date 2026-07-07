---
sidebar_position: 1
---

# MelianX 重构解释

"X" 代表对项目的**全面重构**。MelianX 是 Melian 系列的第三代演进（版本号 3.0.0），在架构、计算引擎和开发方式上都进行了彻底的革新。

---

## 一、AI 辅助重构

MelianX 的重构过程**深度依赖 AI 辅助开发**，这也是本次重构最显著的特点之一。整个重构过程主要使用了以下大语言模型：

- **GLM-5.2**（智谱 AI）
- **Qwen3.7-Plus**（阿里通义千问）

AI 在重构中承担了多方面的角色：

- **架构设计与决策** — 协助分析旧版架构的痛点，评估 Tauri、WASM 等技术选型方案
- **代码迁移与重写** — 大量代码的跨语言迁移（JS → C/WASM、Electron → Tauri）在 AI 辅助下完成
- **调试与问题排查** — 在 WASM 编译、Emscripten 配置、跨平台兼容性等问题上提供关键支持
- **文档生成** — 项目文档、配置说明等也由 AI 辅助编写

可以说，MelianX 的重构是**人机协作**的成果——开发者把握方向与核心逻辑，AI 负责大量的代码生成、转换和优化工作。

---

## 二、架构方向：桌面优先 → Web 优先 + 轻量桌面

### 2.1 旧版：Electron 桌面应用（桌面优先）

旧版本基于 **Electron** 构建，是一个**桌面优先**的应用：

- 捆绑完整的 Chromium 运行时，安装包约 100MB
- 后端运行在 Node.js 上，拥有完整的系统访问能力
- Web 版与桌面版代码存在分叉，维护成本高

### 2.2 MelianX：Web 优先 + Tauri 轻量桌面

MelianX 将架构反转为**Web 优先**，桌面端改用 **Tauri v2** 作为轻巧打包方案：

| 对比项 | 旧版 (Electron) | MelianX (Tauri v2) |
|--------|-----------------|---------------------|
| 设计优先级 | 桌面优先 | Web 优先 |
| 安装包体积 | ~100 MB | ~10 MB |
| 运行时 | 完整 Chromium | 系统 WebView2 |
| 后端 | Node.js（完整权限） | Rust（极简，仅打包壳） |
| 代码复用 | Web/Desktop 分叉 | 同一前端代码，Tauri 仅打包 |

**核心变化：**

- 前端代码以 Web 为第一优先级开发，确保浏览器中完整可用。
- Tauri v2 仅作为桌面分发手段，后端 `lib.rs` 极度精简——仅保留默认 Builder，**无自定义 invoke 命令**。
- 前端 `platform.ts` 统一为纯 Web 的 Blob 下载保存方式，配置管理走 localStorage + JSON 文件上传/下载。
- Web 版与桌面版共享同一套前端代码，彻底消除了旧版的代码分叉问题。

---

## 三、计算引擎重构：JS → WASM

这是本次重构最核心的技术变化。

### 3.1 旧方案：纯 JavaScript 计算

旧版的所有光学仿真计算均在 JavaScript 中完成，包括数学表达式解析（mathjs）、波长→RGB 颜色转换、像素级图像生成等。

**存在的问题：**
- mathjs 体积大、解析慢
- JS 数值计算性能有限，复杂表达式下帧率下降明显
- 多种屏幕组件各自实现计算逻辑，维护成本高

### 3.2 新方案：WASM 统一渲染

所有屏幕计算统一迁移到 C 语言编写的 WASM 模块：

```
实验 JSON → 表达式字符串 → WASM tinyexpr 编译
                                ↓
光具配置 → 变量值数组 → WASM 堆内存 → genFastScreen* C 函数
                                ↓
波长/光强数组 → WASM 堆内存 → RGBA 像素缓冲区
                                ↓
                           Canvas 2D 绘制
```

**关键组件：**

| 文件 | 作用 |
|------|------|
| `wasm/src/gen1.c` | 主入口：表达式编译、图像生成、变量管理 |
| `wasm/src/tinyexpr.c` | 轻量级数学表达式解析库（替代 mathjs） |
| `wasm/src/cie.c` | CIE 色彩匹配函数，波长→RGB 在 C 层完成 |
| `wasm/src/tool.c` | 辅助工具函数 |

**WASM 模块特性：**
- 使用 Emscripten 编译为单文件 WASM（`-sSINGLE_FILE=1`），嵌入 JS 中分发
- 导出 7 个 C 函数供前端调用
- 支持内存自动增长（`-sALLOW_MEMORY_GROWTH=1`）

### 3.3 屏幕类型统一

旧版多种屏幕类型被精简为 4 种 WASM 加速的屏幕：

| 屏幕 | 维度 | WASM 函数 | 用途 |
|------|------|-----------|------|
| ScreenFixedCircle | 1D | genFastScreenBoard | 固定圆屏（杨氏双缝、单缝、光栅） |
| ScreenBoard | 1D | genFastScreenBoard | 矩形屏（无裁剪） |
| ScreenFixedCirclePolar | 2D | genFastScreenBoardUni | 固定圆屏偏振 |
| ScreenBoardPolar | 2D | genFastScreenBoardUni | 矩形屏偏振 |

前端通过统一的 React Hook `useWasmScreen.ts` 管理 WASM 生命周期和屏幕渲染。

---

## 四、构建工具迁移：Rsbuild → Vite

| 对比项 | 旧版 (Rsbuild) | MelianX (Vite 5) |
|--------|----------------|-------------------|
| 开发服务器 HMR | 较慢 | 极快（esbuild 预构建） |
| 配置复杂度 | 较高 | 简洁直观 |
| 生态 | 一般 | 丰富 |
| 端口 | 不固定 | 固定 1420（Tauri 对接） |

---

## 五、总结

| 维度 | 旧版 | MelianX |
|------|------|---------|
| 开发方式 | 人工编码 | AI 辅助重构（GLM-5.2 + Qwen3.7-Plus） |
| 架构优先级 | 桌面优先（Electron） | Web 优先 + Tauri 轻量桌面 |
| 安装包体积 | ~100 MB | ~10 MB |
| 计算引擎 | 纯 JavaScript | WASM (C/Emscripten) |
| 表达式解析 | mathjs | WASM tinyexpr |
| 颜色计算 | JS 手动转换 | WASM CIE 色彩匹配 |
| 构建工具 | Rsbuild | Vite 5 |
| 代码复用 | Web/Desktop 分叉 | 同一前端，Tauri 仅打包壳 |

MelianX 的重构理念：**以 AI 辅助开发为驱动力，将桌面优先的 Electron 应用重构为 Web 优先的轻量架构，用 WASM 替代 JS 实现高性能计算，同时保持 Web 与桌面端的代码统一。**
