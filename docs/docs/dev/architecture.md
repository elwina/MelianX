---
sidebar_position: 3
---

# 架构概述

## 技术栈

| 层 | 技术 | 说明 |
|---|------|------|
| 前端框架 | React 18 + TypeScript | 组件化 UI |
| UI 组件库 | Ant Design 5 | 设置面板、滑块等 |
| 构建工具 | Vite 5 | 开发服务器 + 生产构建 |
| 计算引擎 | WebAssembly (C/Emscripten) | tinyexpr 表达式引擎 + CIE 色彩匹配 |
| 桌面框架 | Tauri v2 | Rust 后端 + WebView2（详见 [Tauri 章节](./tauri.md)） |
| 文档站 | Docusaurus 3 | 静态文档网站 |

## 项目结构

```
MelianX/
├── src/                      # React 前端（web+desktop 共享）
│   ├── wasm/                 # WASM 加载器 + 统一屏幕 Hook
│   ├── screens/              # 4 种 WASM 加速屏幕组件
│   ├── lab/                  # 光具座场景
│   ├── experiment/           # 实验配置（JSON + 逻辑）
│   ├── color/                # 波长→光强辅助函数
│   ├── setting/              # 设置面板组件
│   ├── measures/             # 测量工具
│   ├── lib/platform.ts       # 平台抽象层
│   └── ...
├── src-tauri/                # Tauri Rust 后端
├── wasm/                     # C 源码 + 构建脚本
├── docs/                     # Docusaurus 文档站
└── scripts/                  # 构建与部署脚本
```

## WASM 图像处理流水线

```
实验 JSON → 表达式字符串 → [预处理] → WASM tinyexpr 编译
                                         ↓
光具配置 → 变量值数组 → WASM 堆内存 ──→ genFastScreen* C 函数
                                         ↓
波长/光强数组 → WASM 堆内存 ──────→ RGBA 像素缓冲区
                                         ↓
                                    Canvas 2D 绘制
```

### 关键组件

- **wasmLoader.ts** — 封装 WASM 模块的初始化、表达式编译、图像生成
- **useWasmScreen.ts** — React Hook，统一管理 WASM 生命周期和屏幕渲染

> WASM 计算引擎的详细说明请参见 [WASM 章节](./wasm.md)，Tauri 桌面应用请参见 [Tauri 章节](./tauri.md)。

## 4 种屏幕类型

| 屏幕 | 维度 | WASM 函数 | 用途 |
|------|------|-----------|------|
| ScreenFixedCircle | 1D | genFastScreenBoard | 固定圆屏（杨氏双缝、单缝、光栅） |
| ScreenBoard | 1D | genFastScreenBoard | 矩形屏（无裁剪） |
| ScreenFixedCirclePolar | 2D | genFastScreenBoardUni | 固定圆屏偏振 |
| ScreenBoardPolar | 2D | genFastScreenBoardUni | 矩形屏偏振 |

## 平台抽象

`platform.ts` 统一了桌面版和网页版的差异：

- **配置保存** — 统一使用 Web Blob API 下载 JSON 文件
- **配置加载** — 统一使用 localStorage + JSON 文件上传
- Tauri 仅作为打包壳，无自定义 invoke 命令

> 平台相关的详细说明请参见 [Tauri 章节](./tauri.md)。

## 从旧版迁移的主要变化

1. **Electron → Tauri** — 从桌面优先的 Electron 应用重构为 Web 优先 + Tauri 轻量桌面，安装包从 ~100MB 降至 ~10MB
2. **JS → WASM** — 计算引擎从纯 JavaScript 统一迁移到 C/Emscripten 编译的 WASM 模块
3. **mathjs → WASM tinyexpr** — 表达式解析在 C 层完成
4. **JS 颜色转换 → WASM CIE 色彩匹配** — 颜色计算在 C 代码中完成
5. **Rsbuild → Vite** — 现代构建工具，更好的 HMR

> 本次重构由 GLM-5.2 和 Qwen3.7-Plus 两个 AI 模型深度辅助完成。
