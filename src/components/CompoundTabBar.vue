<template>
  <div class="ctab-bar">
    <div
      v-for="item in tabs"
      :key="item.name"
      class="ctab-item"
      @click="onSwitch(item)"
    >
      <img
        class="ctab-icon"
        :src="active === item.name ? item.activeIcon : item.icon"
        :alt="item.name"
      />
      <span class="ctab-text" :class="{ active: active === item.name }">{{ item.name }}</span>
    </div>
  </div>
</template>

<script setup>
import tabIndexWhite from '@/assets/images/tabbar/tab_index_white.png'
import tabIndexWhiteActive from '@/assets/images/tabbar/tab_index_white_active.png'
import tabCompoundWhite from '@/assets/images/tabbar/tab_compound_white.png'
import tabCompoundWhiteActive from '@/assets/images/tabbar/tab_compound_white_active.png'
import tabMarketWhite from '@/assets/images/tabbar/tab_market_white.png'
import tabMarketWhiteActive from '@/assets/images/tabbar/tab_market_white_active.png'
import tabAssetWhite from '@/assets/images/tabbar/tab_asset_white.png'
import tabAssetWhiteActive from '@/assets/images/tabbar/tab_asset_white_active.png'
import tabMyWhite from '@/assets/images/tabbar/tab_my_white.png'
import tabMyWhiteActive from '@/assets/images/tabbar/tab_my_white_active.png'

defineProps({
  active: { type: String, default: '合成' },
})
const emit = defineEmits(['switch'])

// 白底版 TabBar（原站合成页 u-tabbar 实测：白底 64px，选中=黄色图标+黑色加粗文字）。
// 图标解码自原站编译产物 base64（选中态黄图均来自原站对应页面 tabbar 导出的 base64）。
const tabs = [
  { name: '首页', path: '/pages/index/index', icon: tabIndexWhite, activeIcon: tabIndexWhiteActive },
  { name: '合成', path: '/pages/compound/index', icon: tabCompoundWhite, activeIcon: tabCompoundWhiteActive },
  { name: '市场', path: '/pages/market/market', icon: tabMarketWhite, activeIcon: tabMarketWhiteActive },
  { name: '资产', path: '/pages/assets/assets', icon: tabAssetWhite, activeIcon: tabAssetWhiteActive },
  { name: '我的', path: '/pages/my/my', icon: tabMyWhite, activeIcon: tabMyWhiteActive },
]

function onSwitch(item) {
  emit('switch', item)
}
</script>

<style scoped>
/* 原站 u-tabbar__content：fixed 白底，高 64px */
.ctab-bar {
  position: fixed;
  left: 50%;
  transform: translateX(-50%);
  bottom: 0;
  width: 100%;
  max-width: 480px;
  height: 64px;
  padding-bottom: env(safe-area-inset-bottom);
  background: var(--t-bg-fff);
  display: flex;
  align-items: stretch;
  z-index: 100;
}

/* 原站实测：图标 15×15、文字 8px、选中仅变黑不加粗 */
.ctab-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  cursor: pointer;
}

.ctab-icon {
  width: 15px;
  height: 15px;
  object-fit: contain;
}

.ctab-text {
  font-size: 8px;
  line-height: 1;
  color: #808080;
}

.ctab-text.active {
  color: #090909;
  font-weight: 400;
}
[data-theme="dark"] .ctab-text.active { color: #ededed; }
</style>
