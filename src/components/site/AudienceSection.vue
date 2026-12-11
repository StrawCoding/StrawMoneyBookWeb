<template>
<section class="panel" v-reveal>
  <p class="section-tag">Who It's For</p>
  <h2 class="section-title">適合這些使用情境</h2>
  <p class="section-subtitle">如果你要的不只是單純記錄，這會比一般記帳工具更合適。</p>
  <div class="feature-layout bottom-layout">
    <article class="feature-preview audience-card">
      <div class="feature-preview-screen">
        <p class="preview-kicker">Why It Matters</p>
        <h3>你不是只在記一筆帳</h3>
        <p class="preview-copy">
          StrawMoneyBook 的差異化不在單一炫技功能，而在多帳本、預算、借貸、報銷、請款單、
          存錢罐、AI 快速輸入與備份還原的整合完整度。
        </p>
        <div class="preview-pill-list">
          <span v-for="item in differentiationItems" :key="item">{{ item }}</span>
        </div>
      </div>
    </article>

    <article class="feature-preview audience-card">
      <div class="feature-preview-screen">
        <p class="preview-kicker">Best Fit</p>
        <h3>符合這些需求的人會特別有感</h3>
        <ul class="audience-list">
          <li v-for="item in audienceItems" :key="item">{{ item }}</li>
        </ul>
      </div>
    </article>
  </div>
</section>
</template>

<script setup>
import { audienceItems, differentiationItems } from '@/content/home'
</script>
