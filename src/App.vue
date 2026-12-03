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
        <h1>Clawd 素材库</h1>
        <p class="sub">
          Claude Desktop 中 Clawd 的 {{ totalAssets }} 个素材，按动作归类，可直接预览与下载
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

    <footer>素材来自 Claude Desktop · Clawd 角色与全部素材版权归 Anthropic 所有</footer>
  </div>
</template>
