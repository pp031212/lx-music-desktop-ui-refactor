<p align="center"><a href="https://github.com/pp031212/lx-music-desktop-ui-refactor"><img width="200" src="./doc/images/logo.png" alt="lx-music logo"></a></p>

<h1 align="center">LX Music UR</h1>

<p align="center">
  <a href="https://github.com/pp031212/lx-music-desktop-ui-refactor"><img src="https://img.shields.io/github/stars/pp031212/lx-music-desktop-ui-refactor?style=flat-square" alt="repo"></a>
  <a href="https://github.com/pp031212/lx-music-desktop-ui-refactor/blob/main/LICENSE"><img src="https://img.shields.io/github/license/pp031212/lx-music-desktop-ui-refactor" alt="License"></a>
</p>

<!-- [![GitHub release][1]][2]
[![Build status][3]][4]
[![GitHub Releases Download][5]][6]
[![dev branch][7]][8]
[![GitHub license][9]][10] -->

<!-- [1]: https://img.shields.io/github/release/lyswhut/lx-music-desktop
[2]: https://github.com/lyswhut/lx-music-desktop/releases
[3]: https://ci.appveyor.com/api/projects/status/flrsqd5ymp8fnte5?svg=true
[4]: https://ci.appveyor.com/project/lyswhut/lx-music-desktop
[5]: https://img.shields.io/github/downloads/lyswhut/lx-music-desktop/latest/total
[5]: https://img.shields.io/github/downloads/lyswhut/lx-music-desktop/total
[6]: https://github.com/lyswhut/lx-music-desktop/releases
[7]: https://img.shields.io/github/package-json/v/lyswhut/lx-music-desktop/dev
[8]: https://github.com/lyswhut/lx-music-desktop/tree/dev
[9]: https://img.shields.io/github/license/lyswhut/lx-music-desktop
[10]: https://github.com/lyswhut/lx-music-desktop/blob/master/LICENSE -->

<p align="center">基于 <code>lyswhut/lx-music-desktop</code> 的独立桌面版。</p>

## 说明

LX Music UR 基于 [LX Music Desktop](https://github.com/lyswhut/lx-music-desktop) v2.12.6。上游同步记录见 [同步记录](./doc/upstream-sync-2.12.6.md)。

本分支重做了搜索、发现歌单、排行榜、播放队列、播放详情、下载和桌面歌词界面。新版通过统一的后端接口访问播放、音源和本地数据。

## 本地开发

```sh
npm ci
npm run dev
```

可使用 `npm run build` 生成构建产物，再用 `npx electron .` 启动。

[前端接入说明](./doc/frontend-integration.md)列出了渲染入口、后端 API 和桌面歌词接口。原项目的应用协议见 [USAGE_TERMS.md](./USAGE_TERMS.md)。

如需向上游贡献代码，请遵循原项目的说明、Issue 讨论及 `dev` 分支 PR 流程。
