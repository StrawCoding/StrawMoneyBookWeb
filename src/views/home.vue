<template>
  <a class="skip-link" href="#main-content">跳至主要內容</a>
  <div class="landing" :data-theme="theme">
    <div class="landing-shell">
      <SiteHeader />

      <main class="content" id="main-content">
        <HeroSection />
        <ProductOverview />
        <FeatureShowcase />
        <BudgetSection />
        <SharedLedgerSection />
        <FlowsSection />
        <SecuritySection />
        <AudienceSection />
        <DownloadFooter />
      </main>
    </div>

    <a :href="androidUrl" class="download-fab" target="_blank" rel="noreferrer">立即下載</a>
  </div>
</template>

<script setup>
import '@/styles/home.css'

import { useDownloadLinks } from '@/composables/useDownloadLinks'
import { useSmoothAnchors } from '@/composables/useSmoothAnchors'
import { useTheme } from '@/composables/useTheme'

import SiteHeader from '@/components/site/SiteHeader.vue'
import HeroSection from '@/components/site/HeroSection.vue'
import ProductOverview from '@/components/site/ProductOverview.vue'
import FeatureShowcase from '@/components/site/FeatureShowcase.vue'
import BudgetSection from '@/components/site/BudgetSection.vue'
import SharedLedgerSection from '@/components/site/SharedLedgerSection.vue'
import FlowsSection from '@/components/site/FlowsSection.vue'
import SecuritySection from '@/components/site/SecuritySection.vue'
import AudienceSection from '@/components/site/AudienceSection.vue'
import DownloadFooter from '@/components/site/DownloadFooter.vue'

const { theme } = useTheme()
const { androidUrl } = useDownloadLinks()
useSmoothAnchors()
</script>
