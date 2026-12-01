import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './styles/global.css'
import { useThemeStore } from './store/theme'

const app = createApp(App)
const pinia = createPinia()
app.use(pinia)
app.use(router)
// 初始化主题（持久化 + 跟随系统 + data-theme 应用）
useThemeStore(pinia).init()
app.mount('#app')
