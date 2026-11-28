---
title: "DIMENSION X（异空间）"
summary: "这是一个可部署到 GitHub Pages 的中文第一人称恐怖探索游戏项目，包含种子可复现的程序化房间、怪物追逐、触屏与键鼠操作、道具、扫描、地图和浏览器本地存档。多人 WebSocket/Durable Objects 与 WebRTC 语音仅提供后续扩展接口，尚未部署；单机运行无需收费 API。"
---

# DIMENSION X｜异空间

可直接运行的 Three.js/WebGL 第一人称恐怖探索游戏。当前交付聚焦一个完整可玩的本地单机循环：随机生成相连房间、寻找物资、规避怪物、找到出口、解锁下一层；地图种子、进度、背包和探索记录保存在浏览器 LocalStorage。游戏不需要登录、后端或收费 API。

## 目录

```text
dimension-x/
├── index.html
├── package.json
├── vite.config.js
├── README.md
├── public/assets/icon.svg
├── src/
│   ├── main.js
│   ├── core/             # 世界配置、可复现随机数
│   ├── engine/           # Three.js 场景、运行时、交互
│   ├── maps/             # 程序化迷宫与道具
│   ├── monsters/         # 五类程序化实体与状态 AI
│   ├── player/           # 键鼠、触屏视角与移动
│   ├── inventory/        # 道具拾取和使用
│   ├── audio/            # Web Audio 合成音效
│   ├── storage/          # 浏览器本地存档
│   └── ui/               # 中文界面与响应式样式
├── workers/multiplayer/  # 联机后端扩展位置
└── .github/workflows/pages.yml
```

## 本地运行

需要 Node.js 20.19+ 或 22.12+。在项目目录运行：

```bash
npm install
npm run dev
```

用浏览器打开 Vite 输出的本地地址。生产构建：

```bash
npm run build
npm run preview
```

WebGL 需要现代浏览器和可用 GPU。首次点击“进入异空间”后浏览器才允许启动音频。项目使用 Three.js；npm 安装时从 npm registry 获取依赖。

## 操作

### 桌面

- WASD：移动；鼠标：视角（点击游戏画面捕获鼠标）
- Shift：奔跑；Ctrl：蹲下；Space：跳跃
- F：手电筒；E：拾取/出口互动；M：地图；Tab：背包；Esc：暂停

### Android / 触屏

建议横屏。左侧虚拟摇杆移动，拖动游戏画面转向；屏幕按钮控制奔跑、跳跃、蹲下、手电筒、扫描与互动。竖屏时显示旋转提示。页面采用低分辨率上限和较低动态光照开销，设备性能仍会影响帧率。

## 当前可玩功能与边界

- 6 个主题层级；固定种子可重复生成相同拓扑与道具布局。
- 每层 5×5 个房间，随机连通边形成可达路线，含出口、环境箱体、拾取物。
- 黑影、追猎者、爬行者、观察者、异常实体使用程序化 3D 几何模型和巡逻/搜索/追逐/攻击状态逻辑；不包含真正的声学遮挡、NavMesh 或视线遮挡判断，听觉/视觉目前是距离触发。
- 医疗包、饮料、电池、扫描器和录音器可使用；钥匙/门禁卡目前作为后续谜题内容的可收集占位道具。
- Web Audio 通过振荡器/噪声合成环境与提示音，不含外部音频资产。录音设备仅模拟互动，不录制麦克风。
- 本地存档只属于当前浏览器和设备；清除站点数据会删除。
- 玩家移动包含房间门洞连接检查、地图边界限制及对程序化箱体的简易碰撞；怪物寻路仍为直接追逐，可能穿墙。地图 HUD 显示拓扑摘要而非逐墙精确小地图。
- 本项目是可玩的早期版本，不宣称具有电影级写实资产、复杂剧情、完整内容或商业游戏级 AI。

## GitHub Pages 部署

1. 在 GitHub 新建仓库并上传全部项目文件。
2. 到 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。
3. 推送到 `main` 分支，`.github/workflows/pages.yml` 会安装 Node.js、运行 `npm ci` 与 `npm run build`，然后部署 `dist/`。
4. Vite 配置按 GitHub Actions 自动使用 `/dimension-x/` base 路径。若仓库名不同，请把 `vite.config.js` 中的 `/dimension-x/` 改为仓库名路径，并重新构建。
5. 在仓库 Actions 页面查看实际构建日志与部署状态。

Cloudflare Pages 可将构建命令设为 `npm ci && npm run build`、输出目录设为 `dist`。静态单机游戏无需 Worker。

## 多人联机扩展（尚未部署）

`workers/multiplayer/` 是预留目录。本版本没有已实现/已部署的房间列表、房间创建、WebSocket 玩家同步服务。可后续用 Cloudflare Workers + Durable Objects 实现：Durable Object 按房间保存临时成员与位置；Worker 校验房间码、昵称和消息频率；客户端以 WebSocket 收发移动/状态增量；房间超时后清空内存。部署需要 Cloudflare 账号、Wrangler 配置和 Durable Objects 绑定；本仓库不含账号凭证，也不伪称在线服务可用。

## WebRTC 语音扩展（尚未实现）

`src/voice/` 预留语音模块目录。未来可在玩家主动授权后使用 `getUserMedia({audio:true})` 和 WebRTC；信令可以复用已部署的 WebSocket 房间服务。跨网络连接可能需要 STUN/TURN；TURN 若使用第三方通常可能产生费用，因此不可作为本项目基础单机启动的必要条件。当前版本不申请麦克风权限、不传输音频。

### Cloudflare Worker 部署步骤

1. 安装 Wrangler：`npm install -g wrangler`，并在 Cloudflare 登录授权：`wrangler login`。
2. 进入 `workers/multiplayer` 目录运行 `wrangler deploy`。配置文件声明 Durable Object `ROOMS` 与 SQLite-backed class migration。
3. 从 Worker 部署输出复制 HTTPS URL，在游戏多人界面填入该 URL（`https://...workers.dev` 或 `wss://...` 均可），输入房间码并连接；WebSocket 路径及 `room` 参数由客户端构造。
4. Worker 提供单房间成员状态查询 `/state`，WebSocket `/ws?room=<room>`，消息包括 `join`、`move`、`signal`。房间成员连接由 Durable Object WebSocket hibernation attachment 恢复；房间列表不持久保存，当前没有鉴权、反作弊或生产级信令配额。
5. 多人前端位置同步和程序化远端玩家模型已实现；游戏核心仍是各客户端独立运行的单机世界，不同步怪物、地图种子、生命、道具与关卡状态。此服务尚未实际部署或做线上验证。

### WebRTC 语音接入

多人界面“开启麦克风”在用户主动操作后请求浏览器权限。`src/voice/webrtc.js` 用房间 WebSocket 转发 SDP/ICE 并建立 peer audio track，提供静音切换；连接玩家时需要对端发起/接受 offer。生产环境应配置合适 STUN/TURN 服务并测试 Android 浏览器的麦克风权限、电池与网络表现。未配置 Cloudflare Worker 时不会有联机或语音连接，本项目不包含任何静态凭证。

## 版权与许可

本项目为新写的代码与程序化生成图形，没有复制 Dimension 9 网站或其他游戏的代码、模型、纹理或声音。项目代码使用仓库 `LICENSE` 中的 MIT 许可证；第三方依赖声明见 `THIRD_PARTY_NOTICES.md`，依赖安装包还带有各自许可证文件。
