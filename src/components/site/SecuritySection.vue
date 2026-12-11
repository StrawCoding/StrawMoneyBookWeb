<template>
<section id="security" class="panel" v-reveal>
  <p class="section-tag">Data & Continuity</p>
  <h2 class="section-title">資料留得住，才能真正長期使用</h2>
  <p class="section-subtitle">
    匯出、還原、修復工具與雲端備份都在同一條資料管理路徑上，讓跨裝置延續使用更可靠。
  </p>
  <div class="trust-grid">
    <article v-for="item in trustItems" :key="item.title" class="trust-card">
      <h3>{{ item.title }}</h3>
      <p>{{ item.description }}</p>
    </article>
  </div>
</section>
</template>

<script setup>
import { trustItems } from '@/content/home'
</script>
