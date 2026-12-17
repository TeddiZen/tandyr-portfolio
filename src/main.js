import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'
import { initTheme } from './theme'

// 挂载前先应用主题，保证首屏样式取到正确的 token
initTheme()

createApp(App).use(router).mount('#app')
