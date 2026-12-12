<template>
  <a class="skip-link" href="#main-content">跳至主要內容</a>
  <div id="top" class="site" :data-theme="theme">
    <SiteHeader />

    <main id="main-content">
      <section class="hero">
        <img :src="logo" alt="StrawMoneyBook" class="hero-logo" width="88" height="88" />
        <p class="eyebrow">稻草 AI 記帳</p>
        <h1>把記一筆帳，升級成管理一整段金流。</h1>
        <p class="lead">
          日常收支、共同帳本、預算、借貸、報銷請款、存錢與備份，整合在同一個 App。
          不只知道花了多少，也知道每一筆錢正經過什麼流程。
        </p>
        <div class="actions">
          <a class="btn btn-primary" :href="androidUrl" target="_blank" rel="noreferrer">下載 Android 版</a>
          <a v-if="hasIosDownload" class="btn" :href="iosUrl" target="_blank" rel="noreferrer">下載 iOS 版</a>
          <a class="btn" href="/app/">開啟網頁版 App</a>
        </div>

        <div class="phone" aria-label="記帳畫面示意">
          <div class="phone-balance">
            <span>本月可支配資產</span>
            <strong>NT$ 38,420</strong>
            <small>代收與存錢罐已分流，不混入可花餘額</small>
          </div>
          <ul class="entries">
            <li v-for="entry in heroEntries" :key="entry.title" :class="entry.type">
              <div>
                <p>{{ entry.title }}</p>
                <small>{{ entry.meta }}</small>
              </div>
              <strong>{{ entry.amount }}</strong>
            </li>
          </ul>
        </div>
      </section>

      <section id="features" class="section">
        <h2 v-reveal>為每天的記帳，少一點摩擦</h2>
        <div class="grid grid-3">
          <article v-for="(item, i) in features" :key="item.title" class="card" v-reveal="{ delay: (i % 3) * 80 }">
            <h3>{{ item.title }}</h3>
            <p>{{ item.desc }}</p>
          </article>
        </div>
      </section>

      <section id="shared-ledger" class="section split">
        <div v-reveal>
          <h2>{{ sharedLedger.title }}</h2>
          <p class="lead-sm">{{ sharedLedger.desc }}</p>
        </div>
        <ul class="checklist" v-reveal="{ delay: 100 }">
          <li v-for="point in sharedLedger.points" :key="point">{{ point }}</li>
        </ul>
      </section>

      <section id="flows" class="section">
        <h2 v-reveal>不只記帳，連後續流程一起管</h2>
        <div class="grid grid-3">
          <article v-for="(flow, i) in flows" :key="flow.title" class="card" v-reveal="{ delay: i * 80 }">
            <h3>{{ flow.title }}</h3>
            <p>{{ flow.desc }}</p>
            <ol class="steps">
              <li v-for="step in flow.steps" :key="step">{{ step }}</li>
            </ol>
          </article>
        </div>
      </section>

      <section id="backup" class="section">
        <h2 v-reveal>資料在你手上，隨時可備份、可還原</h2>
        <div class="grid grid-4">
          <article v-for="(item, i) in backup" :key="item.title" class="card card-flat" v-reveal="{ delay: i * 60 }">
            <h3>{{ item.title }}</h3>
            <p>{{ item.desc }}</p>
          </article>
        </div>
      </section>

      <section class="section">
        <h2 v-reveal>適合這樣的你</h2>
        <ul class="tags" v-reveal="{ delay: 80 }">
          <li v-for="item in audience" :key="item">{{ item }}</li>
        </ul>
      </section>

      <section id="download" class="section cta" v-reveal>
        <h2>從今天開始，讓每一筆錢都更清楚</h2>
        <div class="actions">
          <a class="btn btn-primary" :href="androidUrl" target="_blank" rel="noreferrer">下載 Android 版</a>
          <a v-if="hasIosDownload" class="btn" :href="iosUrl" target="_blank" rel="noreferrer">下載 iOS 版</a>
          <a class="btn" href="/app/">開啟網頁版 App</a>
        </div>
      </section>
    </main>

    <footer class="footer">
      <nav aria-label="法律文件">
        <RouterLink to="/terms-of-service">服務條款</RouterLink>
        <RouterLink to="/privacy-policy">隱私權政策</RouterLink>
      </nav>
      <p>本站採本地優先與可匯出策略，不綁定你的資料所有權。Android 安裝提示為系統防護行為，請僅透過官方管道下載。</p>
      <p>© 2026 StrawMoneyBook</p>
    </footer>
  </div>
</template>

<script setup>
import '@/styles/site.css'

import logo from '@/assets/icon/icon-256.png'
import SiteHeader from '@/components/SiteHeader.vue'
import { audience, backup, features, flows, heroEntries, sharedLedger } from '@/content/site'
import { useDownloadLinks } from '@/composables/useDownloadLinks'
import { useSmoothAnchors } from '@/composables/useSmoothAnchors'
import { useTheme } from '@/composables/useTheme'

const { theme } = useTheme()
const { androidUrl, iosUrl, hasIosDownload } = useDownloadLinks()
useSmoothAnchors()
</script>
