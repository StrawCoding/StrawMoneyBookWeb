<template>
<section class="product-map panel" aria-labelledby="product-map-title" v-reveal>
  <div class="product-map-copy">
    <p class="section-tag">Product Overview</p>
    <h2 id="product-map-title" class="section-title">從輸入、協作到備份，一條線管理完整金流</h2>
    <p class="section-subtitle">
      首頁先把 StrawMoneyBook 的核心流程整理成三段，讓新訪客能更快理解：不是單點功能，而是把每筆錢的來龍去脈接起來。
    </p>
  </div>
  <div class="product-track-grid" aria-label="StrawMoneyBook 產品流程摘要">
    <article v-for="(track, index) in productTracks" :key="track.title" class="product-track-card">
      <span class="track-step">0{{ index + 1 }}</span>
      <h3>{{ track.title }}</h3>
      <p>{{ track.description }}</p>
    </article>
  </div>
</section>
</template>

<script setup>
import { productTracks } from '@/content/home'
</script>
