import { defineStore } from 'pinia'
import { login as apiLogin, getUserInfo } from '@/api'
import { usePageCacheStore } from '@/store/pageCache'

export const useUserStore = defineStore('user', {
  state: () => ({
    token: localStorage.getItem('token') || '',
    userInfo: null,
  }),
  actions: {
    async login(account, password) {
      const res = await apiLogin(account, password)
      if (res.code !== 1) throw new Error(res.msg)
      const { userinfo } = res.data
      this.token = userinfo.token
      this.userInfo = userinfo
      localStorage.setItem('token', userinfo.token)
      localStorage.setItem('userInfo', JSON.stringify(userinfo))
      // 新登录会话：清空页面数据缓存，各页面重新首载一次
      usePageCacheStore().clear()
      return userinfo
    },
    async fetchUserInfo() {
      const res = await getUserInfo()
      if (res.code !== 1) throw new Error(res.msg)
      this.userInfo = res.data.userinfo
      return this.userInfo
    },
    logout() {
      this.token = ''
      this.userInfo = null
      localStorage.removeItem('token')
      localStorage.removeItem('userInfo')
      usePageCacheStore().clear()
    },
  },
})
