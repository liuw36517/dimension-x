---
title: "DIMENSION X（异空间）"
summary: "这是一个可部署到 GitHub Pages 的中文第一人称恐怖探索游戏，包含种子可复现的程序化房间、怪物追逐、触屏与键鼠操作、道具、扫描、地图和浏览器本地存档。Cloudflare Durable Objects/WebSocket 与 WebRTC 语音代码已纳入，但服务尚未部署；单机运行无需收费 API。"
---

# DIMENSION X｜异空间

基于 Three.js/WebGL 的第一人称恐怖探索游戏。单机循环为程序生成房间、收集道具、避开怪物、找到出口解锁下一层；种子、进度、背包和探索记录存在浏览器 LocalStorage。单机无需账号、后端或收费 API。

## 本地运行

需要 Node.js 20.19+ 或 22.12+。

```bash
npm install
npm run dev
npm test
npm run build
npm run preview
```

需要现代浏览器和 WebGL。首次点击开始后浏览器才允许启动音频。

## 操作

桌面：WASD 移动，鼠标转向，Shift 奔跑，Ctrl 蹲下，Space 跳跃，F 手电，E 互动，M 地图，Tab 背包，Esc 暂停。

Android：建议横屏；左侧摇杆移动，拖动画面转向，屏幕按钮控制奔跑、跳跃、蹲下、手电、扫描与互动。

## 内容与限制

- 6 个主题层级；固定种子复现 5×5 房间连通拓扑和拾取物。
- 5 种程序化 3D 实体，具有巡逻/搜索/追逐/攻击状态；侦测用距离阈值，不含视线遮挡与声学模拟，追逐可能穿墙。
- 含手电、医疗包、电池、扫描、录音器模拟、出口、背包、地图、记录和本地存档。钥匙/门禁卡暂为后续谜题道具。
- 碰撞包含房间连接、地图边界与箱体简易碰撞；HUD 地图为拓扑摘要，不是精确小地图。
- 本项目是可玩的早期版本，不含电影级写实资产或商业游戏级 AI。

## GitHub Pages 部署

1. 推送源码到 GitHub `main` 分支。
2. 在仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。
3. `.github/workflows/pages.yml` 使用 Node 22 执行 `npm ci`、`npm run build`，然后部署 `dist/`。
4. `vite.config.js` 已为 GitHub Actions 配置 `/dimension-x/` base 路径；若仓库名有变化，需要同步修改。
5. Actions 页面可查看编译与部署状态。静态单机游戏不需要 Cloudflare。

Cloudflare Pages 的 build command 为 `npm ci && npm run build`，输出目录 `dist`。

## Cloudflare 多人服务与语音

源码含 `workers/multiplayer/worker.js`、Durable Objects SQLite migration、房间 WebSocket 及客户端位置同步；含用户主动授权后使用的 WebRTC 麦克风/信令代码。这些服务**没有部署或在线联调**。部署须在 Cloudflare 登录 Wrangler 后，于 `workers/multiplayer` 目录运行 `wrangler deploy`；将输出 URL 输入游戏多人页。当前多人仅同步玩家位置，不同步地图/怪物/道具/进度，没有鉴权、反作弊或持久房间目录。语音跨网络可能需要配置 STUN/TURN；本地单机不请求麦克风也不依赖这些服务。

## 许可证

项目使用仓库 `LICENSE` 中的 MIT 许可；第三方声明见 `THIRD_PARTY_NOTICES.md`。本项目未复制 Dimension 9 或其他游戏资产。
