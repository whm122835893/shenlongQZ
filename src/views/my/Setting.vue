<template>
  <div class="set-page">
    <div class="nav-bar">
      <div class="nav-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/market/search_back.png" alt="返回" />
      </div>
      <div class="nav-title">设置</div>
    </div>

    <div class="set-body">
      <!-- 用户组 -->
      <div class="set-group-title">用户</div>
      <div class="set-group">
        <div class="set-row" v-for="item in userGroup" :key="item.label" @click="onItem(item)">
          <img class="set-icon" :src="item.icon" alt="" />
          <span class="set-label">{{ item.label }}</span>
          <span v-if="item.action === 'theme'" class="set-value">{{ themeLabel }}</span>
          <span v-else-if="item.value" class="set-value">{{ item.value }}</span>
          <img class="set-arrow" :src="arrowRight" alt=">" />
        </div>
      </div>

      <!-- 关于组 -->
      <div class="set-group-title">关于</div>
      <div class="set-group">
        <div class="set-row" v-for="item in aboutGroup" :key="item.label" @click="onItem(item)">
          <img class="set-icon" :src="item.icon" alt="" />
          <span class="set-label">{{ item.label }}</span>
          <span v-if="item.value" class="set-value">{{ item.value }}</span>
          <img class="set-arrow" :src="arrowRight" alt=">" />
        </div>
      </div>

      <!-- 系统组 -->
      <div class="set-group-title">系统</div>
      <div class="set-group">
        <div class="set-row" v-for="item in sysGroup" :key="item.label" @click="onItem(item)">
          <img class="set-icon" :src="item.icon" alt="" />
          <span class="set-label">{{ item.label }}</span>
          <img class="set-arrow" :src="arrowRight" alt=">" />
        </div>
      </div>
    </div>

    <div v-if="toast" class="toast">{{ toast }}</div>

    <!-- 主题选择层 -->
    <div v-if="showThemeSheet" class="ts-mask" @click="showThemeSheet = false">
      <div class="ts-sheet" @click.stop>
        <div class="ts-title">选择主题</div>
        <div
          v-for="opt in themeOptions"
          :key="opt.value"
          class="ts-option"
          :class="{ on: theme.mode === opt.value }"
          @click="chooseTheme(opt.value)"
        >
          <span>{{ opt.label }}</span>
          <span v-if="theme.mode === opt.value" class="ts-check">✓</span>
        </div>
        <div class="ts-cancel" @click="showThemeSheet = false">取消</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useThemeStore } from '@/store/theme'
import themeIcon from '@/assets/images/set/icon_theme_light.png'
import cacheIcon from '@/assets/images/set/icon_clear_cache_light.png'
import privacyIcon from '@/assets/images/set/icon_privacy_light.png'
import versionIcon from '@/assets/images/set/icon_version_info_light.png'
import aboutIcon from '@/assets/images/set/icon_about_us_light.png'
import deleteIcon from '@/assets/images/set/icon_delete_account_light.png'
import logoutIcon from '@/assets/images/set/icon_logout_light.png'
import arrowRight from '@/assets/images/set/arrow_right.png'

const router = useRouter()
const theme = useThemeStore()
const toast = ref('')
const showThemeSheet = ref(false)

// 主题设置行显示当前选择
const themeLabel = computed(() => ({ system: '跟随系统', light: '浅色', dark: '深色' }[theme.mode] || '跟随系统'))
const themeOptions = [
  { value: 'system', label: '跟随系统' },
  { value: 'light', label: '浅色' },
  { value: 'dark', label: '深色' },
]
function chooseTheme(value) {
  theme.setMode(value)
  showThemeSheet.value = false
}

const userGroup = [
  { label: '主题设置', icon: themeIcon, action: 'theme' },
  { label: '清除缓存', icon: cacheIcon, action: 'clear' },
  { label: '隐私设置', icon: privacyIcon, route: '/pages/my/privacy' },
]
const aboutGroup = [
  { label: '版本更新', value: '1.0.0', icon: versionIcon, route: '' },
  { label: '隐私政策', icon: privacyIcon, route: '/pages/my/privacy' },
  { label: '关于我们', icon: aboutIcon, route: '/pages/my/about' },
]
const sysGroup = [
  { label: '注销账号', icon: deleteIcon, route: '/pages/my/cancellation' },
  { label: '退出登录', icon: logoutIcon, route: '' },
]
function goBack() { router.back() }
function onItem(item) {
  if (item.action === 'theme') { showThemeSheet.value = true; return }
  if (item.route) router.push(item.route)
  else if (item.action === 'clear' || item.label === '清除缓存') { toast.value = '已清除'; setTimeout(() => (toast.value = ''), 1500) }
  else if (item.label === '退出登录') router.push('/pages/login/login')
}
</script>

<style scoped>
.set-page { min-height: 100vh; background: var(--t-bg-fff); }
.nav-bar { position: relative; height: 44px; display: flex; align-items: center; justify-content: center; }
.nav-back { position: absolute; left: 16px; width: 26px; height: 44px; display: flex; align-items: center; }
.nav-back img { width: 10px; height: 18px; object-fit: contain; }
.nav-title { font-size: 16px; font-weight: 600; color: var(--t-fg-111); }
.set-body { padding-bottom: 20px; }
.set-group-title { font-size: 13px; color: var(--t-fg-999); padding: 16px 16px 8px; }
.set-group { background: var(--t-bg-fff); padding: 0 16px; }
.set-row { display: flex; align-items: center; height: 52px; border-bottom: 1px solid var(--t-bd-f0f0f0); }
.set-row:last-child { border-bottom: none; }
.set-icon { width: 20px; height: 20px; object-fit: contain; margin-right: 12px; }
/* 功能图标与返回箭头为纯黑透明底 PNG，深色模式下黑贴黑不可见；
   翻成 #ededed（等于深色文字色），右箭头本为浅灰故不处理 */
[data-theme="dark"] .set-icon,
[data-theme="dark"] .nav-back img { filter: invert(0.93); }
.set-label { font-size: 15px; color: var(--t-fg-111); flex: 1; }
.set-value { font-size: 13px; color: var(--t-fg-999); margin-right: 8px; }
.set-arrow { width: 6px; height: 11px; object-fit: contain; }
.toast { position: fixed; bottom: 80px; left: 50%; transform: translateX(-50%); background: rgba(0,0,0,.75); color: var(--t-fg-fff); padding: 10px 20px; border-radius: 6px; font-size: 14px; }
/* 主题选择层 */
.ts-mask { position: fixed; inset: 0; background: rgba(0,0,0,.45); z-index: 200; display: flex; align-items: flex-end; }
.ts-sheet { width: 100%; background: var(--t-bg-card); border-radius: 14px 14px 0 0; padding: 6px 0 env(safe-area-inset-bottom); }
.ts-title { text-align: center; font-size: 14px; color: var(--t-fg-999); padding: 14px 0 10px; }
.ts-option { height: 54px; display: flex; align-items: center; justify-content: center; font-size: 16px; color: var(--c-text); position: relative; }
.ts-option.on { color: var(--c-brand); font-weight: 600; }
.ts-check { position: absolute; right: 32px; font-size: 16px; color: var(--c-brand); }
.ts-cancel { height: 54px; display: flex; align-items: center; justify-content: center; font-size: 16px; color: var(--c-text); border-top: 8px solid var(--c-bg-sub); }
</style>
