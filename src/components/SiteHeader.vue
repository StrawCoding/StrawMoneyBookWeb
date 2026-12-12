<template>
  <header class="topbar" :class="{ 'is-scrolled': isScrolled }">
    <a class="brand" href="#top" @click="menuOpen = false">
      <img :src="logo" alt="" class="brand-logo" width="32" height="32" />
      <span>StrawMoneyBook</span>
    </a>

    <nav id="site-nav" class="nav" :class="{ 'is-open': menuOpen }" aria-label="主要導覽">
      <a
        v-for="item in navItems"
        :key="item.id"
        :href="`#${item.id}`"
        :class="{ 'is-active': activeSection === item.id }"
        @click="menuOpen = false"
      >{{ item.label }}</a>
      <a class="nav-app" href="/app/">網頁版 App</a>
    </nav>

    <div class="topbar-actions">
      <button type="button" class="icon-btn" :aria-pressed="theme === 'light'" @click="toggleTheme">
        {{ theme === 'dark' ? '深色' : '淺色' }}
      </button>
      <button
        type="button"
        class="icon-btn menu-btn"
        :aria-expanded="menuOpen"
        aria-controls="site-nav"
        @click="menuOpen = !menuOpen"
      >{{ menuOpen ? '關閉' : '選單' }}</button>
    </div>
  </header>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import logo from '@/assets/icon/icon-256.png'
import { navItems } from '@/content/site'
import { useSectionSpy } from '@/composables/useSectionSpy'
import { useTheme } from '@/composables/useTheme'

const { theme, toggleTheme } = useTheme()
const { activeSection } = useSectionSpy(navItems.map((item) => item.id))
const isScrolled = ref(false)
const menuOpen = ref(false)

const onScroll = () => {
  isScrolled.value = window.scrollY > 8
}
onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>
