<script setup lang="ts">
import { ref } from 'vue'
import clawdMark from './assets/clawd/remote-clawd-assets/clawd.svg'
import ClawdCard from './components/ClawdCard.vue'
import { groups, totalAssets, type AssetItem } from './clawd/catalog'

/** 代码里旧素材在上、新素材在下；渲染时反转，从下往上读，让最新素材排在最前 */
function displayItems(items: AssetItem[]): AssetItem[] {
  return [...items].reverse()
}

const VISIT_KEY = 'clawd:visited'
/** 只有首次访问展示 NEW 角标，写入标记后刷新或再次访问即隐藏 */
const showNew = ref(false)
try {
  if (!localStorage.getItem(VISIT_KEY)) {
    showNew.value = true
    localStorage.setItem(VISIT_KEY, '1')
  }
} catch {
  // 浏览器禁用本地存储时按再次访问处理
}
</script>

<template>
  <div class="shell">
    <header class="masthead">
      <img class="mark" :src="clawdMark" alt="Clawd" width="66" height="52" />
      <div>
        <h1>Clawd 素材库</h1>
        <p class="sub">
          Claude Desktop 中 Clawd 的 {{ totalAssets }} 个素材，按动作归类，可直接预览与下载
        </p>
      </div>
      <a
        class="gh"
        href="https://github.com/AkariRin/clawd"
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
          <path
            fill="currentColor"
            d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"
          />
        </svg>
        GitHub
      </a>
    </header>

    <main>
      <section v-for="group in groups" :key="group.id">
        <h2>
          {{ group.title }}
          <span class="count">{{ group.items.length }}</span>
        </h2>
        <p class="hint">{{ group.hint }}</p>
        <div class="grid">
          <ClawdCard
            v-for="item in displayItems(group.items)"
            :key="item.key"
            :item="item"
            :show-new="showNew"
          />
        </div>
      </section>
    </main>

    <footer>素材来自 Claude Desktop · Clawd 角色与全部素材版权归 Anthropic 所有</footer>
  </div>
</template>
