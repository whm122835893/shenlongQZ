import { defineStore } from 'pinia'

// 主题：跟随系统 / 浅色 / 深色。原站为空壳，本功能按用户要求做真实切换。
const KEY = 'app_theme'
const VALID = ['system', 'light', 'dark']

function systemPrefersDark() {
  return typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
}

function readStored() {
  const v = localStorage.getItem(KEY)
  return VALID.includes(v) ? v : 'system'
}

export const useThemeStore = defineStore('theme', {
  state: () => ({
    mode: readStored(),        // system | light | dark
    systemDark: systemPrefersDark(),
  }),
  getters: {
    isDark(state) {
      return state.mode === 'dark' || (state.mode === 'system' && state.systemDark)
    },
  },
  actions: {
    setMode(mode) {
      if (!VALID.includes(mode)) return
      this.mode = mode
      localStorage.setItem(KEY, mode)
      this.apply()
    },
    apply() {
      const dark = this.isDark
      const root = document.documentElement
      if (dark) root.setAttribute('data-theme', 'dark')
      else root.removeAttribute('data-theme')
      // 同步给原生状态栏/浏览器主题色
      let meta = document.querySelector('meta[name="theme-color"]')
      if (!meta) {
        meta = document.createElement('meta')
        meta.setAttribute('name', 'theme-color')
        document.head.appendChild(meta)
      }
      meta.setAttribute('content', dark ? '#161616' : '#ffffff')
    },
    init() {
      // 跟随系统变化
      if (window.matchMedia) {
        const mq = window.matchMedia('(prefers-color-scheme: dark)')
        const handler = (e) => { this.systemDark = e.matches; if (this.mode === 'system') this.apply() }
        if (mq.addEventListener) mq.addEventListener('change', handler)
        else if (mq.addListener) mq.addListener(handler)
      }
      this.apply()
    },
  },
})
