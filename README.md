# 青岛旅游指引 (Qingdao Travel Guide · PWA)

一个可安装到手机桌面的 **PWA 轻应用** + 纯静态旅游攻略网站，零构建依赖，可直接部署到公网。

## 核心能力

- **手机桌面小软件 (PWA)**：配备 `manifest.json`、应用图标 (`images/icon-192.png` / `512.png`) 与 `sw.js` 离线缓存，支持 iOS Safari「添加到主屏幕」与 Android Chrome「安装应用」。
- **手机系统联动**：实时本地时钟与青岛景区营业状态判断、一键导出 `.ics` 行程与酒店入住提醒至手机系统日历/闹钟、调用手机定位对比两地实时温差。
- **实时天气决策 & 网络抓取酒店**：接入 Open-Meteo 青岛实时气象与 4 日预报决定游玩地点；接入 OpenStreetMap Photon 公网接口实时抓取各商圈真实酒店并计算距离，支持按预算挑选与跳转查价/地图导航。
- **全站中英双语 & 趣味互动**：一键 `EN / 中文` 切换、景点详情弹窗联动路线、旅游美食盲盒、塑料袋打扎啤模拟器、青岛方言 3D 翻牌、打包清单与预算估算器。

## 目录结构

```text
qingdao-travel/
├── index.html          # 主应用页面
├── manifest.json       # PWA 安装清单
├── sw.js               # Service Worker 离线缓存
├── robots.txt          # 搜索引擎抓取规则
├── sitemap.xml         # 站点地图
├── images/             # 本地实景、美食与 App 图标资源
└── README.md
```

## 上线公网与手机安装方式

1. **上传至 HTTPS 静态托管平台**（Cloudflare Pages / Netlify / Vercel / GitHub Pages / 阿里云 OSS + CDN / 腾讯云 COS）。
   - 注意：**PWA 离线安装与手机定位需要 HTTPS 环境**（本地 `http://localhost:8765` 也受浏览器信任可测）。
2. **手机安装为小软件**：用手机浏览器打开公网 HTTPS 网址，点击页面右上角「装手机版」按提示添加到桌面即可。
