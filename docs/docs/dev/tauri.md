---
sidebar_position: 5
---

# Tauri 桌面应用

MelianX 使用 [Tauri v2](https://v2.tauri.app/) 作为桌面应用打包方案。Tauri 是一个轻量级跨平台桌面框架，使用系统自带的 WebView 渲染页面，后端由 Rust 驱动。

---

## 为什么选择 Tauri

| 对比项 | Electron | Tauri v2 |
|--------|----------|----------|
| 安装包体积 | ~100 MB | ~10 MB |
| 运行时 | 捆绑完整 Chromium | 系统 WebView2 / WebKit |
| 后端 | Node.js | Rust |
| 内存占用 | 较高 | 较低 |

MelianX 采用 **Web 优先** 策略——前端代码以浏览器为第一优先级开发，Tauri 仅作为桌面分发手段。后端 `lib.rs` 极度精简，**无自定义 invoke 命令**，Tauri 本质上只是一个打包壳。

---

## 项目结构

```
src-tauri/
├── src/
│   ├── lib.rs              # 应用入口（默认 Builder，无自定义命令）
│   └── main.rs             # 主函数
├── capabilities/
│   └── default.json        # 权限声明
├── icons/                  # 应用图标（多尺寸）
├── Cargo.toml              # Rust 依赖配置
├── tauri.conf.json         # Tauri 应用配置
└── build.rs                # 构建脚本
```

### 关键配置

**tauri.conf.json：**

| 配置项 | 值 | 说明 |
|--------|------|------|
| `productName` | MelianX | 应用名称 |
| `identifier` | work.elwina.melianx | 应用唯一标识 |
| `build.devUrl` | http://localhost:1420 | 开发模式加载 Vite 服务器 |
| `build.frontendDist` | ../dist | 生产模式加载构建产物 |
| `bundle.targets` | ["nsis"] | Windows 安装包格式 |
| `app.windows[0]` | 1024×728, 最大化 | 默认窗口尺寸 |

**Cargo.toml 依赖：**

```toml
[dependencies]
tauri = { version = "2", features = [] }

[build-dependencies]
tauri-build = { version = "2", features = [] }
```

---

## 开发模式

### 前置条件

- [Rust](https://rustup.rs/) 工具链（stable 通道，>= 1.70）
- [Node.js](https://nodejs.org/) 18+ 和 npm
- Tauri CLI（已包含在 devDependencies 中）
- Windows: 需安装 [Microsoft C++ Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/)
- [WebView2 Runtime](https://developer.microsoft.com/microsoft-edge/webview2/)（Windows 10 1809+ 已预装）

### 启动开发

```bash
npm install
npm run dev:tauri
```

此命令会先启动 Vite 开发服务器（端口 1420），然后启动 Tauri 窗口加载页面。修改前端代码触发热更新，修改 Rust 代码触发重新编译。

---

## 生产打包

```bash
npm run build:tauri
```

此命令将：
1. 执行 `npm run build` 构建前端到 `dist/`
2. 编译 Rust 后端
3. 生成 NSIS 安装包

### 产出位置

```
src-tauri/target/release/bundle/nsis/MelianX_3.0.0_x64-setup.exe
```

---

## 便携版分发

MelianX 桌面版支持便携分发模式：

1. 将安装后的 `MelianX.exe` 单独复制到任意目录
2. 将自定义实验配置文件（`*.melian.json`）放在 exe 同目录
3. 用户双击 exe 即可直接运行，无需安装

:::tip

便携版不需要管理员权限，适合在教室电脑上直接使用 U 盘运行。

:::

---

## 系统要求

| 要求 | 最低版本 | 说明 |
|------|---------|------|
| 操作系统 | Windows 10 1809 | 需 WebView2 Runtime |
| WebView2 | 105+ | Windows 10 1809+ 已预装 |
| 内存 | 512MB | — |
| 磁盘空间 | 50MB | 安装包约 10MB |

---

## 平台抽象层

前端通过 `src/lib/platform.ts` 统一处理跨平台差异：

- **配置保存** — 统一使用 Web Blob API 下载 JSON 文件
- **配置加载** — 统一使用 localStorage + JSON 文件上传
- Tauri 仅作为打包壳，无自定义 invoke 命令

这意味着 Web 版和桌面版在功能上完全一致，代码零分叉。

---

## 图标替换

如需替换应用图标：

```bash
# 将 1024x1024 PNG 放到 public/icon.png
npx tauri icon public/icon.png
```

此命令将自动生成各尺寸的图标文件到 `src-tauri/icons/`。
