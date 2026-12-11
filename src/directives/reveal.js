/**
 * v-reveal：以 IntersectionObserver 實作的捲動進場指令（參照 StrawServerWeb 的 reveal 指令）。
 *
 * 用法：
 *   <section v-reveal>...</section>
 *   <article v-reveal="{ delay: 120 }">...</article>
 *
 * 掛載時加上 `reveal`（JS 啟用才隱藏，無 JS 時內容仍可見），
 * 進入視窗後加上 `is-revealed` 觸發 CSS 過場。
 * 使用者啟用「減少動態效果」或不支援 IntersectionObserver 時，直接顯示。
 */

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

const observers = new WeakMap()

const reveal = {
  mounted(el, binding) {
    const { delay = 0 } = binding.value || {}

    el.classList.add('reveal')
    if (delay) {
      el.style.setProperty('--reveal-delay', `${delay}ms`)
    }

    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      el.classList.add('is-revealed')
      return
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            obs.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )

    observer.observe(el)
    observers.set(el, observer)
  },
  unmounted(el) {
    const observer = observers.get(el)
    if (observer) {
      observer.disconnect()
      observers.delete(el)
    }
  },
}

export default reveal
