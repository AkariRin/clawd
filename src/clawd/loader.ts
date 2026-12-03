/**
 * 素材按需加载器。
 *
 * 所有 Clawd 素材放在 src/assets/clawd 下，由 Vite 打包并生成带 hash 的 URL。
 * 这里用非 eager 的 import.meta.glob 拿到每个文件对应的动态 import，
 * 页面滚到卡片附近时再真正发起请求，首屏不会加载几十个 GIF。
 */
const PREFIX = '../assets/clawd/'

const modules = import.meta.glob('../assets/clawd/**/*.{gif,png,webp,webm,svg}', {
  query: '?url',
  import: 'default',
}) as Record<string, () => Promise<string>>

const loaders = new Map<string, () => Promise<string>>()
for (const [path, load] of Object.entries(modules)) {
  loaders.set(path.slice(PREFIX.length), load)
}

const cache = new Map<string, Promise<string>>()

/** 按相对路径取素材 URL，同一素材只加载一次。 */
export function loadAsset(key: string): Promise<string> {
  const cached = cache.get(key)
  if (cached) return cached

  const loader = loaders.get(key)
  if (!loader) return Promise.reject(new Error(`未找到素材：${key}`))

  const pending = loader()
  cache.set(key, pending)
  return pending
}
