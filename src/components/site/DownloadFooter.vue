<template>
<section id="download" class="panel footer-panel" v-reveal>
  <h2 class="section-title">從今天開始，把記帳變成真正可追蹤的金流管理</h2>
  <p class="section-subtitle">
    從日常收支、共同帳本，到暫墊款項、借貸往來、儲蓄目標與備份保障，讓每一筆錢都更清楚、更可控。
  </p>
  <div class="footer-actions">
    <a
      class="download-btn download-btn-ios"
      :class="{ disabled: !hasIosDownload }"
      :href="hasIosDownload ? iosUrl : '#download'"
      target="_blank"
      rel="noreferrer"
    >
      下載 iOS
    </a>
    <a
      class="download-btn download-btn-android"
      :class="{ disabled: !hasAndroidDownload }"
      :href="hasAndroidDownload ? androidUrl : '#download'"
      target="_blank"
      rel="noreferrer"
    >
      下載 Android
    </a>
  </div>
  <div class="footer-links">
    <RouterLink to="/terms-of-service">服務條款</RouterLink>
    <RouterLink to="/privacy-policy">隱私權政策</RouterLink>
  </div>
  <p id="privacy-note" class="privacy-note">
    本站採本地優先與可匯出策略，不綁定你的資料所有權。Android 安裝提示為系統防護行為，請僅透過官網下載。
  </p>
  <p class="copyright">© 2026 StrawMoneyBook. Designed for financial clarity.</p>
</section>
</template>

<script setup>
import { useDownloadLinks } from '@/composables/useDownloadLinks'

const { androidUrl, iosUrl, hasAndroidDownload, hasIosDownload } = useDownloadLinks()
</script>
