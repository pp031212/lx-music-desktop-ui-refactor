# LX Music UR 后端交接版

这是供 Gemini 重做前端的独立源码。主窗口只显示启动状态和关闭按钮，桌面歌词窗口提供空白入口。主进程、数据库和音频运行时保留原项目的实现。

## 启动并接入

在项目根目录安装依赖并启动开发版。Windows 上使用项目锁定的 Electron 版本，沿用原项目的原生依赖构建方式。

```sh
npm ci
npm run dev
```

也可以用 `npm run build` 生成 `dist/`，再用 `npx electron .` 启动。如果已经开了同一产品的已安装版本，请先退出该版本，或为测试实例配置独立的 Electron 数据目录。应用可能仍在系统托盘中运行。

替换 `src/renderer/ui.ts` 的 `mountUi(backend)`，把新界面挂载到 `src/renderer/index.html` 里的 `#root`。保留 `src/renderer/main.ts` 和 `#backend-runtime` 来初始化播放器及 IPC。空白入口用原生 DOM 编写，可以换成任意前端框架。也可以在本地 Electron 渲染器中直接等待接口。

```ts
const api = await window.lxBackendReady
const lists = api.library.getPlaylists()
const songs = await api.library.getTracks(api.library.defaultId)
const unsubscribe = api.player.subscribe(state => {
  console.log(state.title, state.position, state.duration)
})

if (songs.length) {
  await api.player.playPlaylist(api.library.defaultId, 0)
}
unsubscribe()
```

## 接口

TypeScript 接口 `LxBackend` 与实现位于 [src/renderer/backend/index.ts](src/renderer/backend/index.ts)。完整数据类型沿用 `src/common/types/` 和 `src/renderer/types/`。

| 分组 | 可调用的主要能力 |
| --- | --- |
| `player` | `getState`、`subscribe`、`playTrack`、`playPlaylist`、切歌、暂停、进度、音量、歌词、播放队列 |
| `library` | 获取和创建歌单、更新或删除自定义歌单、添加或移除歌曲、读取本地音乐文件、订阅歌单变化 |
| `catalog` | 平台能力、歌曲搜索、歌单搜索、发现歌单、榜单及其曲目、歌词、热门和最新评论 |
| `downloads` | 查询任务、创建、暂停、继续、删除、订阅任务状态 |
| `desktop` | 读取和保存配置、选择本地文件、自定义音源脚本管理、窗口控制、导航和对话框接线 |

- 歌单播放索引从 `0` 开始。播放进度与时长以秒计，音量范围为 `0–1`。队列为空且没有正在播放的歌曲时，加入队列沿用自动开始播放的行为。
- 搜索接收 `(text, source, page)`，页码从 `1` 开始。返回 `{ items, page, limit, total }`。同时请求时，前端应只采用当前查询的响应。单个平台可暂时不可用，联网搜索与播放依赖平台接口和用户配置的音源。
- `playlistTracks(id, source, page)` 和 `leaderboardTracks(id, page)` 返回带 `list` 字段的详情。榜单 ID 直接使用 `leaderboards(source)` 返回的值。
- `comments(track, 'latest' | 'hot', page, limit)` 返回 `{ comments, total, maxPage }`。评论中的昵称、正文和图片地址按外部数据处理，渲染时使用文本节点。
- `library.readLocalTrack(filePath)` 读取本地文件得到歌曲数据。将结果传给 `player.playTrack` 或 `library.addTracks`。
- `downloads.list()` 首次加载持久化任务。之后可以用 `downloads.subscribe` 追踪变化。所有 `subscribe` 方法都返回取消订阅函数。
- `desktop.onNavigation(listener)` 接收启动参数和深链接产生的导航意图，路由由新界面实现。`desktop.setDialogHandler(handler)` 接管需要展示的通知和确认。缺少确认处理器时，运行时记录通知并返回 `false`。
- 音效、音量、播放模式等持久化配置走 `desktop.updateSettings`。音源选择使用设置键 `common.apiSource`。
- 桌面歌词界面单独在 `src/renderer-lyric` 接入。`window.lxLyricBackend` 提供 `getInfo()`、`getStatus()`、`subscribe(listener)` 和 `send(action)`。查询方法向主窗发去请求，通过订阅接收结果。

## 运行边界

`src/main` 负责窗口、SQLite、文件系统和 Electron IPC。`src/renderer/core`、`store`、`worker` 和 `plugins/player` 承载搜索、下载、歌词和 Web Audio。部分运行时使用 Vue 的响应式和生命周期，前端可独立选择框架。

当前接口运行在原项目可信的本地 Electron 渲染环境中。新页面应由应用自身打包加载。外部网页应在系统浏览器打开。

原项目的授权条款见 [LICENSE](LICENSE)，应用内协议文本见 [USAGE_TERMS.md](USAGE_TERMS.md)。
