<template>
<section id="features" class="panel" v-reveal>
  <p class="section-tag">Feature Highlights</p>
  <h2 class="section-title">為真實生活設計的記帳方式</h2>
  <p class="section-subtitle">核心功能以互動卡片呈現，快速理解不同金流場景的使用價值。</p>
  <div class="feature-layout">
    <div class="feature-menu">
      <button
        v-for="feature in coreFeatures"
        :key="feature.key"
        type="button"
        class="feature-tab"
        :class="{ 'is-active': activeFeature.key === feature.key }"
        @mouseenter="activeFeatureKey = feature.key"
        @focus="activeFeatureKey = feature.key"
        @click="activeFeatureKey = feature.key"
      >
        <span class="feature-title">{{ feature.title }}</span>
        <span class="feature-copy">{{ feature.description }}</span>
      </button>
    </div>

    <div class="feature-preview">
      <transition name="screen-swap" mode="out-in">
        <article :key="activeFeature.key" class="feature-preview-screen">
          <p class="preview-kicker">{{ activeFeature.previewTag }}</p>
          <h3>{{ activeFeature.previewTitle }}</h3>
          <p class="preview-copy">{{ activeFeature.previewDescription }}</p>

          <div class="preview-pill-list">
            <span v-for="pill in activeFeature.pills" :key="pill">{{ pill }}</span>
          </div>

          <ul class="preview-rows">
            <li v-for="row in activeFeature.rows" :key="row.label">
              <span>{{ row.label }}</span>
              <strong>{{ row.value }}</strong>
            </li>
          </ul>
        </article>
      </transition>
    </div>
  </div>
</section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { coreFeatures } from '@/content/home'

const activeFeatureKey = ref(coreFeatures[0].key)
const activeFeature = computed(
  () => coreFeatures.find((item) => item.key === activeFeatureKey.value) ?? coreFeatures[0],
)
</script>
