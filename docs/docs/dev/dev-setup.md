---
sidebar_position: 2
---

# 开发环境部署

本文档介绍如何在本地搭建 MelianX 的开发环境，包括前端开发、桌面应用开发和 WASM 模块编译。

---

## 一、基础环境要求

### 1.1 必需工具

| 工具 | 版本要求 | 用途 |
|------|----------|------|
| [Node.js](https://nodejs.org/) | >= 18 | JavaScript 运行时 |
| [npm](https://www.npmjs.com/) | >= 9 | 包管理器（随 Node.js 安装） |
| [Git](https://git-scm.com/) | 任意版本 | 版本控制 |

### 1.2 可选工具（按需安装）

| 工具 | 用途 | 何时需要 |
|------|------|----------|
| [Rust](https://www.rust-lang.org/tools/install) (>= 1.70) | Tauri 桌面应用编译 | 需要构建桌面版时 |
| [Emscripten SDK](https://emscripten.org/docs/getting_started/downloads.html) | WASM 模块编译 | 需要修改 C 源码并重新编译时 |

---

## 二、获取源码

```bash
git clone https://github.com/elwina/MelianX.git
cd MelianX
```

---

## 三、安装依赖

```bash
npm install
```

项目使用 npm workspaces 管理子工作区，此命令会同时安装根目录和 `docs/` 文档站的依赖。

---

## 四、开发模式

### 4.1 Web 开发（推荐日常开发）

```bash
npm run dev
```

启动 Vite 开发服务器，访问 `http://localhost:1420` 即可预览。支持热模块替换（HMR），修改代码后页面自动刷新。

> 端口 1420 为固定配置（`strictPort: true`），如端口被占用请先释放。

### 4.2 Tauri 桌面应用开发

**前置条件：** 安装 [Rust](https://www.rust-lang.org/tools/install) 和 Tauri 所需的系统依赖（参见 [Tauri 官方文档](https://v2.tauri.app/start/prerequisites/)）。

```bash
npm run dev:tauri
```

此命令会先启动 Vite 开发服务器，然后启动 Tauri 窗口加载页面。修改前端代码会触发热更新，修改 Rust 后端代码会触发重新编译。

### 4.3 文档站开发

```bash
npm run build:docs
```

文档站基于 Docusaurus 3，构建产物输出到 `docs/build/`。

---

## 五、构建与发布

### 5.1 Web 版构建

```bash
npm run build
```

产物输出到 `dist/` 目录，可直接部署到任意静态托管服务。

### 5.2 Tauri 桌面版构建

```bash
npm run build:tauri
```

此命令先执行前端构建（`vite build`），再编译 Rust 后端，最终生成桌面应用可执行文件。

> Windows 上需要 WebView2 运行时（Windows 10/11 通常已预装）。

### 5.3 WASM 模块构建

**前置条件：** 安装 [Emscripten SDK](https://emscripten.org/docs/getting_started/downloads.html) 并确保 `emcc` 在 PATH 中。

```bash
npm run build:wasm
```

该命令调用 `scripts/build-wasm.mjs`，编译 `wasm/src/` 下的 C 源码（`gen1.c`、`tinyexpr.c`、`cie.c`、`tool.c`），输出到 `src/wasm/gen1.wasm.js`。

也可以在 Windows 下直接运行批处理脚本：

```bash
cd wasm
build.bat
```

验证 emcc 是否可用：

```bash
emcc --version
```

---

## 六、项目结构速览

```
MelianX/
├── src/                      # React 前端（Web + Desktop 共享）
│   ├── wasm/                 # WASM 加载器 + 屏幕渲染 Hook
│   ├── screens/              # 屏幕组件（4 种 WASM 加速类型）
│   ├── lab/                  # 光具座场景
│   ├── experiment/           # 实验配置（JSON + 逻辑）
│   ├── color/                # 波长→光强辅助
│   ├── setting/              # 设置面板组件
│   ├── measures/             # 测量工具
│   ├── front/                # 首页/演示页
│   ├── lib/platform.ts       # 平台抽象层
│   └── ...
├── src-tauri/                # Tauri Rust 后端
│   ├── src/lib.rs            # 应用入口（极简）
│   └── tauri.conf.json       # Tauri 配置
├── wasm/                     # C 源码 + 构建脚本
│   └── src/                  # gen1.c, tinyexpr.c, cie.c, tool.c
├── docs/                     # Docusaurus 文档站
├── scripts/                  # 构建脚本
│   └── build-wasm.mjs        # WASM 编译脚本
├── deploy/                   # 部署脚本（不进 git，含服务器凭证）
│   └── deploy-web.mjs        # Web SFTP 部署脚本
├── vite.config.ts            # Vite 配置
├── tsconfig.json             # TypeScript 配置
└── package.json              # 项目配置
```

---

## 七、常用命令汇总

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动 Web 开发服务器（端口 1420） |
| `npm run dev:tauri` | 启动 Tauri 桌面应用开发模式 |
| `npm run build` | 构建 Web 版到 `dist/` |
| `npm run build:tauri` | 构建 Tauri 桌面版 |
| `npm run build:wasm` | 编译 WASM 模块（需要 emcc） |
| `npm run build:docs` | 构建文档站 |
| `npm run deploy:web` | 部署 Web 版 |
| `npm run preview` | 预览构建产物 |

---

## 八、常见问题

### Q: `npm run dev:tauri` 报错找不到 Rust 工具链

确保已安装 Rust 并配置好环境变量：

```bash
rustc --version
cargo --version
```

如未安装，参见 [Rust 安装指南](https://www.rust-lang.org/tools/install)。

### Q: `npm run build:wasm` 报错找不到 emcc

确保 Emscripten SDK 已安装并激活：

```bash
# Linux / macOS
source /path/to/emsdk/emsdk_env.sh

# Windows (在 emsdk 目录下)
emsdk_env.bat
```

### Q: 开发服务器端口 1420 被占用

Vite 配置了 `strictPort: true`，不会自动切换端口。请释放 1420 端口，或临时修改 `vite.config.ts` 中的端口号。

### Q: Windows 桌面版运行白屏

Tauri 依赖 WebView2 运行时。Windows 10 1803+ 和 Windows 11 通常已预装。如未安装，可从 [微软官网](https://developer.microsoft.com/en-us/microsoft-edge/webview2/) 下载 Evergreen Bootstrapper 安装。
