# Clawd 素材库

*“Opus对了，Fable分钱”*

Claude Desktop 里 Clawd 的全套素材，按动作归类，可在浏览器中预览并下载。

![License](https://img.shields.io/github/license/AkariRin/clawd?style=for-the-badge)

## 内容

| 分类         | 数量 | 说明                                                     |
| ------------ | ---- | -------------------------------------------------------- |
| 工作状态     | 4    | 新对话页待机、安装引导卡片与 Quest 里的打字动作          |
| 休息与放松   | 6    | 休眠、唤醒伸懒腰、打坐、热可可、伸展、静态姿态           |
| 移动         | 13   | 行走、奔跑、横走、跳跃、攀爬、滑冰、雪橇与桌宠飞行装备   |
| 见面与互动   | 9    | 挥手、探头、张望、转身、指向、举手、墨镜                 |
| 情绪反应     | 9    | 兴奋、捂脸、思考、灵光一现、失望、眩晕、冻僵、破冰、冒汗 |
| 舞蹈与庆祝   | 8    | 摇摆、呼啦圈、街舞、翻跟头、圣诞装扮、赛车               |
| 特效与标识   | 3    | 闪光、彩纸屑、标准 Clawd 标识                            |
| 工作指示动效 | 9    | 工具行前的状态标记，按动作切换                           |

素材位于 `src/assets/clawd/`，通过 `import.meta.glob` 按需加载，滚动到卡片附近才发请求，首屏不会加载整页 GIF。每张卡片都提供下载，文件名保持可读，如 `Clawd-Laptop.gif`。

本次更新新增的素材在 `catalog.ts` 中带 `new: true` 标记，首次访问时卡片图片区右上角显示红底白字的 NEW 角标；访问后写入 localStorage，刷新或再次访问即不再显示。

应用已接入 PWA：外壳预缓存，GIF 与视频走运行时 CacheFirst。

## 开发

```sh
pnpm install
pnpm dev      # 开发服务器
pnpm build    # 类型检查 + 生产构建
pnpm lint     # Oxlint + ESLint
pnpm format   # Prettier
```

## 部署

以 Cloudflare Workers 纯静态资源形式托管（无 Worker 脚本），构建产物在 `dist/`：

```sh
pnpm build
pnpm worker:deploy
```

`pnpm worker:dev` 可以按生产构建在本地预览，不会启动 Vite 开发服务器。

## 许可

代码以 [MIT](LICENSE) 协议开源。

Clawd 角色形象及仓库内收录的全部动画素材版权归 Anthropic 所有，本项目仅作整理与展示。
