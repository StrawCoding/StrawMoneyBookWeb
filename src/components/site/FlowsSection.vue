<template>
<section id="flows" class="panel advanced" v-reveal>
  <p class="section-tag">Real-World Flow</p>
  <h2 class="section-title">借貸、報銷、請款，不再靠備註硬撐</h2>
  <p class="section-subtitle">
    一般記帳、暫墊款項與代收抵扣拆開處理，才能讓資產與現金流判讀更準確。
  </p>
  <div class="flow-rows">
    <article
      v-for="(flow, index) in advancedFlows"
      :key="flow.title"
      class="flow-row"
      :class="{ reverse: index % 2 === 1 }"
    >
      <div class="flow-graphic">
        <p class="flow-graphic-title">{{ flow.graphicTitle }}</p>
        <ol>
          <li v-for="(step, stepIndex) in flow.steps" :key="step">
            <span>{{ stepIndex + 1 }}</span>
            <p>{{ step }}</p>
          </li>
        </ol>
      </div>
      <div class="flow-copy">
        <p class="flow-chip">{{ flow.chip }}</p>
        <h3>{{ flow.title }}</h3>
        <p>{{ flow.description }}</p>
      </div>
    </article>
  </div>
</section>
</template>

<script setup>
import { advancedFlows } from '@/content/home'
</script>
