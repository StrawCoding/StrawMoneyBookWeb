<template>
<section id="hero" class="panel hero" v-reveal>
  <div>
    <p class="kicker">Cashflow, Not Just Logging</p>
    <h1 class="hero-title">把記一筆帳，升級成管理一整段金流流程。</h1>
    <p class="hero-subtitle">
      StrawMoneyBook 是一款稻草 AI 記帳 App，把日常收支、共同帳本、預算控管、借貸追蹤、報銷請款、存錢管理與備份還原整合在同一個 App，
      讓你不只知道花了多少，也知道每一筆錢正經過什麼流程。
    </p>

    <div class="hero-actions">
      <a href="#features" class="btn btn-secondary">了解功能亮點</a>
      <a
        class="btn btn-secondary"
        :class="{ disabled: !hasIosDownload }"
        :href="hasIosDownload ? iosUrl : '#download'"
        target="_blank"
        rel="noreferrer"
      >
        下載 iOS 版本
      </a>
      <a
        class="btn btn-primary"
        :class="{ disabled: !hasAndroidDownload }"
        :href="hasAndroidDownload ? androidUrl : '#download'"
        target="_blank"
        rel="noreferrer"
      >
        下載 Android 版本
      </a>
    </div>

    <div class="hero-metrics">
      <article v-for="item in heroMetrics" :key="item.label" class="metric-card">
        <p>{{ item.label }}</p>
        <strong>{{ item.value }}</strong>
        <span>{{ item.detail }}</span>
      </article>
    </div>
  </div>

  <aside class="phone-shell">
    <div class="phone-glow-ring" aria-hidden="true"></div>
    <div class="phone-dot-grid" aria-hidden="true"></div>
    <div class="phone-head">
      <span>Quick Add</span>
      <strong>Today</strong>
    </div>
    <div class="balance-card">
      <p>本月可支配資產</p>
      <h3>NT$ 38,420</h3>
      <small>代收與存錢罐已分流，不混入可花餘額</small>
    </div>
    <ul class="entry-stream">
      <li
        v-for="(item, index) in heroEntries"
        :key="item.title"
        class="entry-row"
        :class="item.type"
        :style="{ '--delay': `${0.15 + index * 0.12}s` }"
      >
        <div class="entry-info">
          <p>{{ item.title }}</p>
          <small>{{ item.meta }}</small>
        </div>
        <strong class="entry-amount">{{ item.amount }}</strong>
      </li>
    </ul>
  </aside>
</section>
</template>

<script setup>
import { heroEntries, heroMetrics } from '@/content/home'
import { useDownloadLinks } from '@/composables/useDownloadLinks'

const { androidUrl, iosUrl, hasAndroidDownload, hasIosDownload } = useDownloadLinks()
</script>
