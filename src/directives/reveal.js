/**
 * v-reveal：捲動進場指令。
 *
 * 用法：
 *   <section v-reveal>...</section>
 *   <article v-reveal="{ delay: 120 }">...</article>
 *
 * 內容預設可見（漸進增強）。只有在 IntersectionObserver 成功建立並觀察所有節點後，
 * 才在 <html> 加上 `reveal-enabled`，此時未進入視窗的 `.reveal` 會隱藏。
 * 進入視窗後加上 `is-visible`。以下情況一律直接顯示、不啟用隱藏狀態：
 *   - 不支援 IntersectionObserver、建立失敗，或使用者開啟「減少動態效果」
 *   - 啟用後 1.5 秒內 observer 沒有任何回呼（看門狗），或所有元素都已顯示
 * 整個頁面載入只武裝一次，SPA 重新掛載（返回鍵）不會重播動畫。
 */

const REVEAL_WATCHDOG_MS = 1500

let armedOnce = false
let stopped = false
let scheduled = false
let observer = null
let watchdog = null
let delivered = false

let mountedCount = 0 // 目前掛載中的 v-reveal 節點數，歸零代表離開含動畫的頁面
const pending = new Set() // 掛載於武裝前的節點
const watched = new Set() // 已交給 observer 的節點

const prefersReducedMotion = () =>
  typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

const canUseObserver = () => 'IntersectionObserver' in window && !prefersReducedMotion() && !stopped

const showNow = (el) => el.classList.add('is-visible')

const stop = () => {
  if (watchdog) {
    clearTimeout(watchdog)
    watchdog = null
  }
  if (observer) {
    observer.disconnect()
    observer = null
  }
  stopped = true
  document.documentElement.classList.remove('reveal-enabled')
  watched.forEach(showNow)
  watched.clear()
  pending.forEach(showNow)
  pending.clear()
}

// 離開頁面時拆除 observer；保留 armedOnce，返回時不會重播進場動畫。
const teardown = () => {
  if (watchdog) {
    clearTimeout(watchdog)
    watchdog = null
  }
  if (observer) {
    observer.disconnect()
    observer = null
  }
  document.documentElement.classList.remove('reveal-enabled')
  watched.forEach(showNow)
  watched.clear()
  pending.forEach(showNow)
  pending.clear()
}

const onEntries = (entries) => {
  delivered = true
  try {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      entry.target.classList.add('is-visible')
      observer?.unobserve(entry.target)
      watched.delete(entry.target)
    }
    if (watched.size === 0) stop()
  } catch {
    stop()
  }
}

const arm = () => {
  scheduled = false
  if (armedOnce || stopped) {
    pending.forEach(showNow)
    pending.clear()
    return
  }
  if (!canUseObserver()) {
    stop()
    return
  }

  let created = null
  try {
    created = new IntersectionObserver(onEntries, { threshold: 0, rootMargin: '0px 0px -8% 0px' })
    for (const el of pending) {
      created.observe(el)
      watched.add(el)
    }
  } catch {
    created?.disconnect?.()
    stop()
    return
  }

  observer = created
  pending.clear()
  armedOnce = true
  delivered = false
  document.documentElement.classList.add('reveal-enabled')

  // 看門狗：正常的 observer 一定會送出初始回呼；若沒有，就放棄隱藏狀態，避免內容永遠不可見。
  watchdog = setTimeout(() => {
    watchdog = null
    if (!delivered) stop()
  }, REVEAL_WATCHDOG_MS)
}

const scheduleArm = () => {
  if (scheduled) return
  scheduled = true
  // 同一輪渲染中掛載的所有 v-reveal 節點都會在這次 arm 前完成註冊。
  setTimeout(arm, 0)
}

const reveal = {
  mounted(el, binding) {
    const { delay = 0 } = binding.value || {}

    mountedCount++
    el.classList.add('reveal')
    if (delay) el.style.setProperty('--reveal-delay', `${delay}ms`)

    if (stopped || prefersReducedMotion() || !('IntersectionObserver' in window)) {
      showNow(el)
      return
    }

    if (observer) {
      // 已武裝後才掛載的節點（例如返回首頁），直接交給現有 observer。
      watched.add(el)
      observer.observe(el)
      return
    }

    pending.add(el)
    scheduleArm()
  },
  unmounted(el) {
    mountedCount = Math.max(0, mountedCount - 1)
    pending.delete(el)
    watched.delete(el)
    observer?.unobserve(el)
    if (mountedCount === 0) teardown()
  },
}

export default reveal
