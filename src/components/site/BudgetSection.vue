<template>
<section id="budget" class="panel" v-reveal>
  <p class="section-tag">Budget & Insight</p>
  <h2 class="section-title">不只知道花了多少，還知道該怎麼控管</h2>
  <p class="section-subtitle">
    預算按月份管理，能細看到分類層級，並在分析頁快速切換收入與支出視角，
    讓你在超支前就先看見風險。
  </p>
  <div class="trust-grid insight-grid">
    <article v-for="item in insightItems" :key="item.title" class="trust-card insight-card">
      <h3>{{ item.title }}</h3>
      <p>{{ item.description }}</p>
    </article>
  </div>
</section>
</template>

<script setup>
import { insightItems } from '@/content/home'
</script>
