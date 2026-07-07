---
sidebar_position: 1
---

# 网页版部署指南

## 前置条件

- Node.js 18+ 和 npm
- 已完成项目构建（`npm run build` 产出 `dist/`）
- 远程服务器（支持 SSH/SFTP 访问）

## 本地构建

```bash
# 安装依赖
npm install

# 构建生产版本
npm run build
```

构建产出位于 `dist/` 目录。

## 部署到腾讯云

### 配置环境变量

创建 `.env` 文件（或设置环境变量）：

```
TENCENT_CLOUD_SERVER=your.server.ip
TENCENT_CLOUD_USER=your_username
TENCENT_CLOUD_KEY=your_password
```

### 执行部署

```bash
npm run deploy:web
```

此命令将：
1. 自动执行 `npm run build`
2. 通过 SFTP 连接到服务器
3. 清空远程目录 `/srv/web/`
4. 上传 `dist/` 目录下所有文件

### Nginx 配置示例

```nginx
server {
    listen 80;
    server_name melian.elwina.work;

    root /srv/web;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # 静态资源缓存
    location ~* \.(js|css|png|jpg|svg|woff2?)$ {
        expires 30d;
        add_header Cache-Control "public, immutable";
    }
}
```

## 手动部署

如需手动部署，可将 `dist/` 目录内容上传到服务器 Web 根目录即可。

MelianX 是纯前端应用，无需后端服务，任何静态文件服务器均可托管。

## GitHub Pages 部署

也可使用 GitHub Pages 部署：

```bash
# 构建用于 GitHub Pages
cd docs
BUILD_FOR=0 npm run build
# 将 build/ 目录推送到 gh-pages 分支
```
