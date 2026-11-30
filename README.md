# 青岛旅游指引（网页 + PWA 桌面版 + Capacitor 安卓 App）

一个支持中英双语、全部本地高清图文、天气/GPS对比、在线酒店抓取与离线攻略书下载的青岛旅游指南项目。同时配置了 **Capacitor + GitHub Actions 云端自动编译安卓 `.apk`** 流水线。

## 核心文件结构

- `index.html`：主站点（含景点详解、1-3日路线、美食名店评分、天气定位决策、实时酒店抓取、手机 App 下载弹窗）。
- `images/`：14 张青岛实景图与 2 张 App 图标（`icon-192.png`、`icon-512.png`）。
- `manifest.json`、`sw.js`：PWA 离线缓存与手机桌面安装配置。
- `capacitor.config.json`、`package.json`、`scripts/prepare-www.mjs`：Capacitor 原生安卓打包配置与资源准备脚本。
- `.github/workflows/pages.yml`：推送到 GitHub 后自动执行：
  1. 云端编译原生安卓安装包 `qingdao-guide.apk`（含联网与 GPS 定位权限）；
  2. 发布 `latest` GitHub Release 供直接下载 `.apk`；
  3. 将 `downloads/qingdao-guide.apk` 一并部署到 GitHub Pages，使网页中的 **「下载安卓 App (.apk)」** 按钮直接可用。
- `netlify.toml`、`vercel.json`、`robots.txt`、`sitemap.xml`：静态托管平台配置与 SEO 文件。

## 如何获取可点击下载的公网 HTTPS 网址 + 安卓 `.apk`

本机当前无需安装 Java JDK 或 Android Studio，按以下步骤推送一次到 GitHub 即可：

1. 在 GitHub 新建一个公开仓库（例如 `qingdao-travel`）。
2. 在本目录执行以下命令关联并推送 `main` 分支：
   ```bash
   git remote add origin https://github.com/<你的用户名>/qingdao-travel.git
   git push -u origin main
   ```
3. 打开 GitHub 仓库的 **Settings → Pages → Build and deployment → Source**，选择 **GitHub Actions**。
4. 等待 **Actions** 中的 **Build Android APK & Deploy GitHub Pages** 跑完（约 3~5 分钟）：
   - 长期公网 HTTPS 网页：`https://<你的用户名>.github.io/qingdao-travel/`
   - 网页内点击顶部/首屏「下载手机版」或页脚「下载安卓 App (.apk)」即可直接下载 `qingdao-guide.apk`
   - GitHub 仓库右侧 **Releases** 页面也会同步附带 `qingdao-guide.apk` 安装包。

## 本地预览

```bash
node scripts/prepare-www.mjs
```
或直接用本地静态 HTTP 服务器访问 `http://localhost:8765/`。
