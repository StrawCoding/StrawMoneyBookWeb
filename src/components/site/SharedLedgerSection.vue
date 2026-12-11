<template>
<section id="shared-ledger" class="panel" v-reveal>
  <p class="section-tag">Shared Ledger</p>
  <h2 class="section-title">共同帳本，讓同一段生活用同一本帳來協作</h2>
  <p class="section-subtitle">
    不管是伴侶、家庭、室友，還是一起跑專案的夥伴，都能用同一本帳同步記錄與追蹤，
    少掉來回截圖、口頭對帳和月底補資料的成本。
  </p>
  <div class="feature-layout bottom-layout">
    <article class="feature-preview audience-card">
      <div class="feature-preview-screen">
        <p class="preview-kicker">Shared Workflow</p>
        <h3>邀請成員加入後，支出、收入與責任歸屬都能一起看</h3>
        <p class="preview-copy">
          共同帳本沿用 StrawMoneyBook 原本的帳本脈絡，加入成員後可直接共用記帳、查詢、分析與追蹤流程。
        </p>
        <div class="preview-pill-list">
          <span v-for="item in sharedLedgerHighlights" :key="item">{{ item }}</span>
        </div>
        <ul class="preview-rows">
          <li v-for="row in sharedLedgerRows" :key="row.label">
            <span>{{ row.label }}</span>
            <strong>{{ row.value }}</strong>
          </li>
        </ul>
      </div>
    </article>

    <article class="feature-preview audience-card">
      <div class="feature-preview-screen">
        <p class="preview-kicker">Why It Helps</p>
        <h3>不是單純共用資料，而是把協作流程也一起收進帳本裡</h3>
        <ul class="audience-list">
          <li v-for="item in sharedLedgerChecklist" :key="item">{{ item }}</li>
        </ul>
      </div>
    </article>
  </div>

  <div class="pain-grid shared-ledger-grid">
    <article v-for="item in sharedLedgerBenefits" :key="item.title" class="pain-card">
      <h3>{{ item.title }}</h3>
      <p class="pain-question">{{ item.highlight }}</p>
      <p>{{ item.description }}</p>
    </article>
  </div>
</section>
</template>

<script setup>
import {
  sharedLedgerBenefits,
  sharedLedgerChecklist,
  sharedLedgerHighlights,
  sharedLedgerRows,
} from '@/content/home'
</script>
