import { defineStore } from 'pinia'

/**
 * 页面级数据缓存（登录会话内有效）。
 *
 * 用途：登录后每个页面「首次进入」显示骨架屏加载；之后再进入同一页面
 * 直接用缓存渲染、后台静默刷新，不再重复加载动画。
 * 登录成功 / 退出登录时清空，保证每次登录后重新首载一次。
 */
export const usePageCacheStore = defineStore('pageCache', {
  state: () => ({
    map: {},
  }),
  actions: {
    get(key) {
      return this.map[key]
    },
    set(key, value) {
      this.map[key] = value
    },
    clear() {
      this.map = {}
    },
  },
})
