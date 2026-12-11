import { ref, watch } from 'vue'

const STORAGE_KEY = 'smb-web-theme'

const readInitialTheme = () => {
  if (typeof window === 'undefined') return 'dark'
  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (stored === 'light' || stored === 'dark') return stored
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

// 模組層級的單例狀態：Header 與首頁共用同一個主題。
const theme = ref(readInitialTheme())

watch(
  theme,
  (value) => {
    if (typeof window !== 'undefined') window.localStorage.setItem(STORAGE_KEY, value)
    if (typeof document !== 'undefined') document.documentElement.style.colorScheme = value
  },
  { immediate: true },
)

export function useTheme() {
  const toggleTheme = () => {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
  }
  return { theme, toggleTheme }
}
