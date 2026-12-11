import { onBeforeUnmount, onMounted } from 'vue'

const HEADER_OFFSET = 88

/**
 * 頁內錨點平滑捲動。使用事件委派（單一監聽器），不必逐一綁定每個連結。
 */
export function useSmoothAnchors() {
  const onClick = (event) => {
    const link = event.target.closest?.('a[href^="#"]')
    if (!link) return
    const href = link.getAttribute('href')
    if (!href || href === '#') return

    const target = document.querySelector(href)
    if (!target) return

    event.preventDefault()
    const top = target.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: Math.max(0, top - HEADER_OFFSET), behavior: 'smooth' })
    history.replaceState(null, '', href)
  }

  onMounted(() => document.addEventListener('click', onClick))
  onBeforeUnmount(() => document.removeEventListener('click', onClick))
}
