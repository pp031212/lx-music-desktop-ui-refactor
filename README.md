<p align="center"><a href="https://github.com/pp031212/lx-music-desktop-ui-refactor"><img width="200" src="./doc/images/logo.png" alt="LX Music UR"></a></p>

# LX Music UR

基于 LX Music 桌面版的个人前端重构项目。

## 说明

LX Music UR 基于 LX Music Desktop。本次重构集中在桌面端的界面和交互，前端使用 Vue 3、TypeScript 和 Tailwind CSS，并接入现有的 Electron 主进程、播放引擎和数据存储。[上游仓库](https://github.com/lyswhut/lx-music-desktop) · [上游版本同步记录](./doc/upstream-sync-2.12.6.md)

个人开发能力有限，重构的大部分工作由 AI 完成。新版前端由 **Gemini 4 Neon** 设计和实现，后端整合及前后端对接由 **GPT-6.2 Sol** 完成。

历史安装包可在发布页下载。新版界面可按下方的源码使用方法运行。[GitHub Releases](https://github.com/pp031212/lx-music-desktop-ui-refactor/releases)

常见使用问题可参考上游文档，其中的界面操作以原版为准。[桌面版常见问题](https://lyswhut.github.io/lx-music-doc/desktop/faq)

### 数据存储目录

- Windows 的默认目录为 `%APPDATA%\lx-music-desktop-ui-refactor`
- macOS 的默认目录为 `~/Library/Application Support/lx-music-desktop-ui-refactor`
- Linux 的默认目录为 `~/.config/lx-music-desktop-ui-refactor`，设置了 `XDG_CONFIG_HOME` 时使用 `$XDG_CONFIG_HOME/lx-music-desktop-ui-refactor`

在 Windows 上，如果可执行文件旁有 `portable` 目录，应用会使用其中的 `userData` 目录。

## 用户界面

可按下方的[源码使用方法](#源码使用方法)启动新版界面。

## 贡献代码

欢迎反馈新版界面的问题或提交 PR。反馈时可以附上操作步骤、预期结果和实际表现，界面问题也可以附截图。[提交 Issue](https://github.com/pp031212/lx-music-desktop-ui-refactor/issues)

如果改动希望提交给原版 LX Music Desktop，请参考上游的贡献流程。[上游贡献说明](https://github.com/lyswhut/lx-music-desktop#贡献代码)

## 源码使用方法

需要 Node.js 22 或以上版本，以及 npm 8.5.2 或以上版本。

```sh
git clone https://github.com/pp031212/lx-music-desktop-ui-refactor.git
cd lx-music-desktop-ui-refactor
npm ci
npm run dev
```

安装依赖后，也可以在本机构建并启动。

```sh
npm run build
npx electron .
```

前端入口和后端接口用法见 [前端接入文档](./doc/frontend-integration.md)。

## 项目协议

项目源码采用 [Apache License 2.0](./LICENSE)。使用本软件前，请阅读仓库中的[软件使用协议](./USAGE_TERMS.md)。

感谢 [lyswhut](https://github.com/lyswhut) 和 [LX Music Desktop 的所有贡献者](https://github.com/lyswhut/lx-music-desktop/graphs/contributors)。
