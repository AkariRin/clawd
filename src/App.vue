<script setup lang="ts">
import clawdMark from './assets/clawd/remote-clawd-assets/clawd.svg'
import ClawdCard from './components/ClawdCard.vue'
import { groups, totalAssets } from './clawd/catalog'
</script>

<template>
  <div class="shell">
    <header class="masthead">
      <img class="mark" :src="clawdMark" alt="Clawd" width="66" height="52" />
      <div>
        <h1>Clawd 动画库</h1>
        <p class="sub">
          从本机 Claude Desktop 7.37095.0.0 的 app.asar / ion-dist.asar 中恢复，共
          {{ totalAssets }} 个素材。GIF 均由原始数据逐帧重绘，非录屏；滚动到卡片附近才会加载。
        </p>
      </div>
    </header>

    <main>
      <section v-for="group in groups" :key="group.id">
        <h2>
          {{ group.title }}
          <span class="count">{{ group.items.length }}</span>
        </h2>
        <p class="hint">{{ group.hint }}</p>
        <div class="grid">
          <ClawdCard v-for="item in group.items" :key="item.key" :item="item" />
        </div>
      </section>
    </main>

    <footer>数据来源：resources/app.asar、resources/ion-dist.asar · 仅用于本地研究</footer>
  </div>
</template>
