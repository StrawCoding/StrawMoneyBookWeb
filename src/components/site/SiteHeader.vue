<template>
<header class="topbar" :class="{ 'is-scrolled': isScrolled }">
  <a class="brand" href="#hero">
    <img :src="appLogo" alt="StrawMoneyBook Logo" class="brand-logo" />
    <span class="brand-name">StrawMoneyBook</span>
  </a>

  <nav class="nav-links" :class="{ 'is-open': isMenuOpen }" aria-label="Primary">
    <a href="#features" :class="{ 'is-active': activeSection === 'features' }" @click="closeMenu">功能亮點</a>
    <a href="#shared-ledger" :class="{ 'is-active': activeSection === 'shared-ledger' }" @click="closeMenu">共同帳本</a>
    <a href="#budget" :class="{ 'is-active': activeSection === 'budget' }" @click="closeMenu">預算分析</a>
    <a href="#flows" :class="{ 'is-active': activeSection === 'flows' }" @click="closeMenu">金流流程</a>
    <a href="#security" :class="{ 'is-active': activeSection === 'security' }" @click="closeMenu">備份保障</a>
    <a :href="androidUrl" class="pill-link" target="_blank" rel="noreferrer" @click="closeMenu">立即下載</a>
  </nav>

  <div class="topbar-actions">
    <button type="button" class="theme-toggle" :aria-pressed="theme === 'light'" @click="toggleTheme">
      <span class="theme-toggle-icon" aria-hidden="true">{{ theme === 'dark' ? '☾' : '☀' }}</span>
      <span class="toggle-text">{{ theme === 'dark' ? '深色模式' : '淺色模式' }}</span>
    </button>
    <button
      type="button"
      class="hamburger"
      :aria-expanded="isMenuOpen"
      :aria-label="isMenuOpen ? '關閉選單' : '開啟選單'"
      @click="toggleMenu"
    >
      <span class="hamburger-line" :class="{ 'line-1-open': isMenuOpen }"></span>
      <span class="hamburger-line" :class="{ 'line-2-open': isMenuOpen }"></span>
      <span class="hamburger-line" :class="{ 'line-3-open': isMenuOpen }"></span>
    </button>
  </div>
</header>

<Transition name="backdrop-fade">
  <div v-if="isMenuOpen" class="nav-backdrop" @click="closeMenu" aria-hidden="true"></div>
</Transition>
</template>

<script setup>
import { ref, onBeforeUnmount, onMounted } from 'vue'
import appLogo from '@/assets/icon/icon-256.png'
import { useDownloadLinks } from '@/composables/useDownloadLinks'
import { useSectionSpy } from '@/composables/useSectionSpy'
import { useTheme } from '@/composables/useTheme'

const { androidUrl } = useDownloadLinks()
const { theme, toggleTheme } = useTheme()
const { activeSection } = useSectionSpy(['features', 'shared-ledger', 'budget', 'flows', 'security'])

const isScrolled = ref(false)
const isMenuOpen = ref(false)

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}
const closeMenu = () => {
  isMenuOpen.value = false
}

const onScroll = () => {
  isScrolled.value = window.scrollY > 20
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>
