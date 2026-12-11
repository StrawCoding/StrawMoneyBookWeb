import './assets/css/globle.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import reveal from './directives/reveal'

const app = createApp(App)

app.use(router)
app.directive('reveal', reveal)

app.mount('#app')

// Remove the static fallback only once the router has resolved the first route. If the initial
// navigation fails, the fallback stays visible.
router.isReady().then(
  () => document.getElementById('static-fallback')?.remove(),
  (error) => console.warn('[StrawMB] router not ready; keeping static fallback', error),
)
