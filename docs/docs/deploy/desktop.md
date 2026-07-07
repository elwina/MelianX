---
sidebar_position: 2
---

# 桌面版打包指南

## 前置条件

- [Rust](https://rustup.rs/) 工具链（stable 通道）
- [Node.js](https://nodejs.org/) 18+ 和 npm
- Tauri CLI（已包含在 devDependencies 中）
- Windows: 需安装 [Microsoft C++ Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/)
- [WebView2 Runtime](https://developer.microsoft.com/microsoft-edge/webview2/)（Windows 10 1809+ 已预装）

## 开发模式

```bash
# 安装依赖
npm install

# Tauri 开发模式（启动 Vite + Tauri 窗口）
npm run dev:tauri
```

## 生产打包

```bash
# 构建桌面版（生成 NSIS 安装包）
npm run build:tauri
```

此命令将：
1. 执行 `npm run build` 构建 Vite 前端
2. 编译 Rust 后端
3. 生成 NSIS 安装包

## 产出位置

打包完成后，安装包位于：

```
src-tauri/target/release/bundle/nsis/MelianX_3.0.0_x64-setup.exe
```

## 便携版分发

MelianX 桌面版支持便携分发模式：

1. 将安装后的 `MelianX.exe` 单独复制到任意目录
2. 将自定义实验配置文件（`*.melian.json`）放在 exe 同目录
3. 用户双击 exe 即可直接运行，无需安装

:::tip

便携版不需要管理员权限，适合在教室电脑上直接使用 U 盘运行。

:::

## 系统要求

| 要求 | 最低版本 | 说明 |
|------|---------|------|
| 操作系统 | Windows 10 1809 | 需 WebView2 Runtime |
| WebView2 | 105+ | Windows 10 1809+ 已预装 |
| 内存 | 512MB | — |
| 磁盘空间 | 50MB | 安装包约 10MB |

## 图标生成

如需替换应用图标：

```bash
# 将 1024x1024 PNG 放到 public/icon.png
npx tauri icon public/icon.png
```

此命令将自动生成各尺寸的图标文件到 `src-tauri/icons/`。
