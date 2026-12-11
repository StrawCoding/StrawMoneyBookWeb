import { onBeforeUnmount, onMounted, ref } from 'vue'

/**
 * 監看指定 section 的捲動位置，回報目前可見的區塊 id（給導覽列高亮用）。
 */
export function useSectionSpy(ids) {
  const activeSection = ref('')
  let observer

  onMounted(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return

    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) activeSection.value = entry.target.id
        }
      },
      { threshold: 0.25, rootMargin: '-10% 0px -55% 0px' },
    )

    for (const id of ids) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
  })

  onBeforeUnmount(() => observer?.disconnect())

  return { activeSection }
}
