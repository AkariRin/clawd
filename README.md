# Clawd 动画库

从本机 Claude Desktop 7.37095.0.0 的 `app.asar` / `ion-dist.asar` 中恢复的 Clawd 吉祥物动画集合，共 36 个素材，以 Vue 3 页面呈现。

## 内容

| 分组 | 数量 | 说明 |
|---|---|---|
| 新对话页动画 | 4 | Lottie 逐帧重绘的 GIF（Laptop / Snooze / Stretching / CrabWalking） |
| Clawd Quest 精灵 | 25 | 离线错误页小游戏的像素画 |
| 服务端下发资源 | 6 | 由 claude.ai 下发、asar 内只有路径 |
| 安装引导视频 | 1 | Clawd-Laptop 的 webm 版本 |

素材都在 `src/assets/clawd/`，通过 `import.meta.glob` 按需加载，滚动到卡片附近才发请求。每张卡片提供下载，文件名保持可读（如 `Clawd-Laptop.gif`）。

## 开发

```sh
pnpm install
pnpm dev      # 开发服务器
pnpm build    # 类型检查 + 生产构建
pnpm lint     # Oxlint + ESLint
pnpm format   # Prettier
```

应用已接入 PWA：外壳预缓存，GIF 与视频走运行时 CacheFirst。

## 许可

[MIT](LICENSE) © 2026 梦清
