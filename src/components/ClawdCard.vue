<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, shallowRef } from 'vue'
import type { AssetItem } from '@/clawd/catalog'
import { loadAsset } from '@/clawd/loader'

const props = defineProps<{ item: AssetItem; showNew?: boolean }>()

const root = ref<HTMLElement | null>(null)
const url = shallowRef<string>()
const failed = shallowRef(false)
let observer: IntersectionObserver | undefined

function resolve() {
  loadAsset(props.item.key)
    .then((resolved) => {
      url.value = resolved
    })
    .catch(() => {
      failed.value = true
    })
}

onMounted(() => {
  // 卡片进入视口附近才去取素材，首屏不加载整页 GIF。
  if (typeof IntersectionObserver === 'undefined') {
    resolve()
    return
  }
  observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer?.disconnect()
        resolve()
      }
    },
    { rootMargin: '240px' },
  )
  if (root.value) observer.observe(root.value)
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <figure ref="root" class="card">
    <div class="art">
      <span v-if="item.new && showNew" class="new-chip">NEW</span>
      <video v-if="url && item.kind === 'video'" :src="url" autoplay loop muted playsinline />
      <img v-else-if="url" :src="url" :alt="item.title" />
      <span v-else-if="failed" class="placeholder">加载失败</span>
      <span v-else class="placeholder">···</span>
    </div>
    <figcaption>
      <h3>{{ item.title }}</h3>
      <p>{{ item.desc }}</p>
      <div class="foot">
        <span class="meta">{{ item.meta }}</span>
        <a v-if="url" class="dl" :href="url" :download="item.download">下载</a>
      </div>
    </figcaption>
  </figure>
</template>

<style scoped>
.card {
  margin: 0;
  display: flex;
  flex-direction: column;
  background: var(--card-bg);
  border: 1px solid var(--line);
  border-radius: 14px;
  overflow: hidden;
  transition: border-color 0.15s ease;
}

.card:hover {
  border-color: var(--line-strong);
}

.art {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  /* 固定高度，保证同一行卡片的图片区对齐 */
  height: 200px;
  padding: 14px;
  background: repeating-conic-gradient(var(--checker) 0% 25%, transparent 0% 50%) 50% / 16px 16px;
}

.new-chip {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 1;
  padding: 2px 7px;
  border-radius: 6px;
  background: #d92d20;
  color: #fff;
  font-size: 10px;
  font-weight: 700;
  line-height: 1.4;
  letter-spacing: 0.06em;
  pointer-events: none;
}

.art img,
.art video {
  max-width: 100%;
  max-height: 100%;
  image-rendering: pixelated;
}

.placeholder {
  color: var(--muted);
  font-size: 12px;
  letter-spacing: 0.2em;
}

figcaption {
  padding: 12px 14px 14px;
  border-top: 1px solid var(--line);
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
}

h3 {
  margin: 0;
  font-size: 13.5px;
  font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
  font-weight: 600;
}

p {
  margin: 0;
  font-size: 12.5px;
  line-height: 1.5;
  color: var(--muted);
  flex: 1;
}

.foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: 2px;
}

.meta {
  font-size: 11.5px;
  color: var(--muted);
  opacity: 0.8;
}

.dl {
  flex: none;
  padding: 3px 10px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  font-size: 11.5px;
  color: var(--fg);
  text-decoration: none;
  transition:
    background 0.15s ease,
    border-color 0.15s ease;
}

.dl:hover {
  background: var(--accent-soft);
  border-color: var(--accent);
  color: var(--accent-ink);
}
</style>
