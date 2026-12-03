# Claude Desktop：Code 模式新对话页的 Clawd 动画分析

目标：本机 MSIX 安装的 Claude Desktop `7.37095.0.0`（`C:\Program Files\WindowsApps\Claude_7.37095.0.0_x64__pzs8sxrjxfjjc`）。

## 结论：3 种已发布动画（另有 1 个未启用的预留位）

新对话页（Code new）里那只会打字的小螃蟹，实际由 **三份 Lottie 动画** 驱动，运行时按状态切换：

| # | Lottie 名称 | 资源 | 帧数 / 帧率 | 时长 | 触发条件 | 播放方式 |
|---|---|---|---|---|---|---|
| 1 | `Clawd-Laptop` | `c838f53ee-6wng42uw.json` | 43 帧 @ 12fps | ≈3.6s | 默认态（无场景时） | 播完停在最后一帧；点击重播 |
| 2 | `Clawd-Snooze` | `ce9710ac5-D2SRO4hW.json` | 55 帧 @ 12fps | ≈4.6s | 窗口聚焦且 60 秒无输入 | 从第 10 帧起循环；120 秒后定格 |
| 3 | `Clawd-Stretching` | `c64e5bbf5-FouWhtto.json`（JSON） | 72 帧 @ 12fps | 6.0s | 从睡眠中被鼠标/键盘唤醒 | 播一次 |

第 4 个 `cloud`（"腾云"）在场景表里存在，但 `url` 是空字符串，且所有调用点都有 `if (!Y4.cloud.url) return` 守卫，因此这个构建里**永远不会出现**。另外还有一个 GrowthBook 开关 `__gb__816608852` 对应的动画槽位，查找表 `fZe` 从未被填充，实际也始终回退到 `Clawd-Laptop`。

### 状态机行为（`oZe()`）

- 仅当窗口聚焦且未开启"减少动态效果"时才播放；失焦即隐藏场景。
- 默认态 → 60s 无输入 → 切换 `snooze`。
- `snooze` 中任意 pointerdown / keydown → 切换 `stretch`。
- `snooze` 持续 120s → 置 `still`，停止循环、定格在睡着的一帧。
- 场景激活时，底层的 `Clawd-Laptop` 通过 `invisible` 类隐藏，二者不会叠加。

### 组件与渲染方式

- 组件锚点：`data-testid="start-card-clawd"`，位于新对话页启动卡（`epitaxy-start-card`，埋点 `page:"code-new"`）的"最近文件夹 / 选择环境"列表上方。
- 尺寸：CSS 80×80px（绝对定位在卡片右上/右下边缘），源画布 2750×1850，`image-rendering: pixelated`。
- 画面不是 GIF/雪碧图，而是 Lottie 里由矩形（`ty:"rc"`）+ 填充（`ty:"fl"`）组成的像素块，逐帧靠填充透明度关键帧开关——和 `Clawd-Waving.gif` 那类资源是两套东西。

## 相邻但不在本页的 Clawd 动画（避免混淆）

- `Clawd-CrabWalking`（`c17418a32-i3N8X8Le.json`，20 帧）：用于预览面板"开发服务器未启动"提示。
- 离线错误页的小游戏 `clawdQuestEngine`（`app.asar` 内）：canvas 平台跳跃，精灵动画含 `Walking / Running / CrabWalking / Hula / Jumping` 及多种 emote、flourish，属于另一个彩蛋，不是新对话页。
- `images/clawd/core/*.gif`（Waving / Still / Lurking）、`persona/Clawd-RacingCar.gif`、`Clawd-Dancing.gif`：分别用于团队邀请卡、激活奖励卡、设置页和庆祝页。

## 全量清单（全应用范围）

### A. Lottie 动画（4 份，已渲染为 GIF）

| 名称 | 文件 | 尺寸 | 帧数 | 用在哪 |
|---|---|---|---|---|
| Clawd-Laptop | `c838f53ee-6wng42uw.json` | 2750×1850 | 43 | 新对话页默认态、安装引导卡、多处 onboarding |
| Clawd-Snooze | `ce9710ac5-D2SRO4hW.json` | 2750×1850 | 55 | 新对话页 60s 空闲 |
| Clawd-Stretching | `c64e5bbf5-FouWhtto.json` | 2750×1850 | 72 | 新对话页唤醒 |
| Clawd-CrabWalking | `c17418a32-i3N8X8Le.json` | 2750×1850 | 20 | 预览面板“开发服务器未启动” |

### B. Clawd Quest 精灵动画（25 组，内嵌在 `clawdQuestEngine`）

离线错误页小游戏使用“调色板 + base 帧 + 帧差”编码，纯 canvas 像素画。按用途分组：

- 移动：`Walking`(28)、`Running`(20)、`CrabWalking`(20)
- 情绪/反应：`Waving`(17)、`Excited`(23)、`Facepalm`(35)、`Thinking`(38)、`Lightbulb`(50)、`Disappointed`(44)、`Dizzy`(41)
- 表演：`Hula`(54)、`DancingHappy`(40)、`BreakDancing`(149)、`Meditating`(60)、`Swaying`(49)、`Pointing`(43)、`Turning`(29)、`LookingAround`(31)、`LookingAroundEyesOnly`(42)
- 桌面场景：`Desktop`(88)、`Laptop`(43)
- 跳跃：`Jumping`(21)、`JumpingHappy`(21)
- 特效：`Spark`(73)、`Confetti`(34)

游戏动作 → 精灵帧区间（`Xe` 表原样）：

| 动作 | 精灵 | 起始帧 | 循环/结束 | fps |
|---|---|---|---|---|
| walk | Walking | 4 | 5–9 循环 | 19 |
| run | Running | 5 | 5–16 循环 | 16 |
| crabRun | CrabWalking | 4 | 4–11 循环 | 19 |
| hula | Hula | 6 | 0–53 循环 | 12 |
| wave | Waving | 3 | 16 结束 | 12 |
| desktop | Desktop | 2 | 15–75 循环 | 12 |
| desktopOut | Desktop | — | 76–87 | 16 |
| laptop | Laptop | 2 | 17–33 循环 | 12 |
| laptopOut | Laptop | — | 34–42 | 16 |
| lookAround | LookingAround | 4 | 30 结束 | 12 |
| sway | Swaying | 4 | 48 结束 | 12 |
| point | Pointing | 3 | 42 结束 | 12 |
| turning | Turning | 2 | 26 结束 | 12 |
| danceOnce / danceCine | DancingHappy | 4 | 38 结束 / 6–38 循环 | 12 |
| meditate | Meditating | 2 | 59 结束 | 12 |
| startHop | JumpingHappy | 3 | 20 结束 | 14 |
| excitedPick | Excited | 2 | 21 结束 | 14 |
| facepalm | Facepalm | 2 | 33 结束 | 12 |
| thinking | Thinking | 2 | 36 结束 | 12 |
| lightbulb | Lightbulb | 2 | 48 结束 | 12 |
| disappointed | Disappointed | 2 | 42 结束 | 12 |
| sparkCine | Spark | 2 | 68 结束 | 13 |
| confettiCine | Confetti | 2 | 33 结束 | 12 |
| breakCine | BreakDancing | 2 | 4–148 循环 | 14 |
| breakOnce | BreakDancing | 2 | 27 结束 | 12 |

### C. 服务端资源（已下载到 `remote-clawd-assets/`）

| 文件 | 尺寸 | 帧数 | 用途 |
|---|---|---|---|
| `Clawd-Waving.gif` | 2750×1850 | 17 | 团队邀请卡：挥手 |
| `Clawd-Still.png` | 2750×1850 | 静态 | 同卡的减少动态版 |
| `Clawd-Lurking.gif` | 1189×800 | 67 | 激活奖励卡右上角探头 |
| `Clawd-RacingCar.gif` | 1189×800 | 48 | 设置页 persona：开赛车 |
| `Clawd-Dancing.gif` | 2750×1850 | 20 | Code 庆祝页：跳舞 |
| `clawd.svg` | 66×52（矢量） | — | GitHub 同步弹窗图标 |

这些由 `claude.ai` 下发，asar 内只有路径；已按原始分辨率保存。庆祝页的 `/animations/cc-celebration/clawd-game.html` 返回 403，未取回。

### D. 视频

`images/install-hub/clawd-laptop.webm` / `.mov`：安装引导卡片里的 Clawd-Laptop 视频版（2750×1850）。

## 复现与证据

1. 解包 `resources/app.asar` 与 `resources/ion-dist.asar`。
2. 在 `assets/v1/cc43287c9-*.js` 中找到 `data-testid:"start-card-clawd"`、场景表 `Y4={snooze,stretch,cloud}` 与状态机 `oZe()`。
3. 用 `render_clawd.py` 解析 Lottie 的矩形与透明度关键帧逐帧重绘，生成以下预览（12fps）：

- `clawd-laptop.gif`
- `clawd-snooze.gif`
- `clawd-stretching.gif`
- `clawd-crabwalking.gif`（对照用）
- `clawd_laptop_sheet.png` / `clawd_snooze_sheet.png` / `clawd_stretch_sheet.png`（逐帧接触表）

4. 用 `extract_sprites.cjs` 解析 `clawdQuestEngine` 内嵌的精灵表（需先把 `"...".split("(")` / `split(".")` 还原成数组），再由 `render_quest_sprites.py` 解码调色板帧差并输出 `clawd-quest-anims/*.gif`。
5. `clawd-gallery.html` 汇总全部可本地还原的动画，可直接用浏览器打开。
