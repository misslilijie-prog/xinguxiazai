# 星酥网络客户端下载中心

基于 Cloudflare Pages + Pages Functions 的静态下载中心。

## 项目功能

- Windows 客户端下载
- Android 客户端下载
- macOS Apple Silicon（M 芯片 ARM64）下载
- macOS Intel（x86_64）下载
- Cloudflare Turnstile 人机验证
- 蓝奏云下载跳转
- 提取码一键复制

## 部署到 Cloudflare Pages

### 1. 上传 GitHub

将整个项目上传到 GitHub 仓库。

注意：
- `public` 目录不要改名
- `functions` 目录必须放在项目根目录
- `functions/api` 目录结构不要改动

### 2. 创建 Cloudflare Pages 项目

进入 Cloudflare Dashboard：

Workers & Pages → Create → Pages → Connect to Git

选择你的 GitHub 仓库。

构建设置：

- Framework preset：None
- Build command：留空
- Build output directory：public
- Root directory：留空

保存并部署。

### 3. 创建 Turnstile

进入 Cloudflare Dashboard：

Turnstile → Add widget

添加你的网站域名，获取：

- Site Key
- Secret Key

### 4. 设置环境变量

进入 Pages 项目：

Settings → Variables and Secrets

添加以下变量：

| 变量名称 | 类型 | 内容 |
|---|---|---|
| TURNSTILE_SITE_KEY | Text | Turnstile Site Key |
| TURNSTILE_SECRET_KEY | Secret | Turnstile Secret Key |
| ALLOWED_HOSTNAME | Text | 你的实际访问域名 |

例如：

ALLOWED_HOSTNAME = www.xingsugo.com

如果暂时没有绑定自定义域名，可以先不设置 ALLOWED_HOSTNAME。

### 5. 重新部署

保存环境变量后，重新部署项目。

访问 Pages 分配的域名，测试下载和验证功能。

## 修改下载链接

编辑：

functions/api/verify.js

修改 DOWNLOADS 对象中的对应链接即可。

## 修改提取码

编辑：

public/index.html

和：

public/app.js

将 94r7 替换为新的提取码。

## Logo

把你的 Logo 图片放到：

public/logo.webp

建议使用正方形图片。
