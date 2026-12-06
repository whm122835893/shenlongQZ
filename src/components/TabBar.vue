<template>
  <div class="tab-bar">
    <div
      v-for="item in tabs"
      :key="item.name"
      class="tab-item"
      @click="onSwitch(item)"
    >
      <img class="tab-icon" :src="active === item.name ? item.activeIcon : item.icon" :alt="item.name" />
      <span class="tab-text" :class="{ active: active === item.name }">{{ item.name }}</span>
    </div>
  </div>
</template>

<script setup>
import tabHomeActive from '@/assets/images/tabbar/index2.png'
import tabHomeActiveYellow from '@/assets/images/tabbar/index2_active.png'
import tabMarket from '@/assets/images/tabbar/tab_market.png'
import tabMarketActive from '@/assets/images/tabbar/tab_market_active.png'
import tabNotice from '@/assets/images/tabbar/tab_notice.png'
import tabNoticeActive from '@/assets/images/tabbar/tab_notice_active.png'
import tabAssets from '@/assets/images/tabbar/tab_assets.png'
import tabAssetsActive from '@/assets/images/tabbar/tab_assets_active.png'
import tabMy from '@/assets/images/tabbar/tab_my.png'
import tabMyActive from '@/assets/images/tabbar/tab_my_active.png'

defineProps({
  active: { type: String, default: '首页' },
})
const emit = defineEmits(['switch'])

// Tab 结构与图标均来自原站实测（diypage tabbar + uni 编译产物内嵌图标）；「合成」→「公告」对齐塞波岛
const tabs = [
  { name: '首页', path: '/pages/index/index', icon: tabHomeActive, activeIcon: tabHomeActiveYellow },
  { name: '市场', path: '/pages/market/market', icon: tabMarket, activeIcon: tabMarketActive },
  { name: '公告', path: '/pages/notice/notice', icon: tabNotice, activeIcon: tabNoticeActive },
  { name: '资产', path: '/pages/assets/assets', icon: tabAssets, activeIcon: tabAssetsActive },
  { name: '我的', path: '/pages/my/my', icon: tabMy, activeIcon: tabMyActive },
]

function onSwitch(item) {
  emit('switch', item)
}
</script>

<style scoped>
.tab-bar {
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
  border-top: 1px solid var(--t-bd-f2f2f2);
}

/* 原站实测：图标 15×15、文字 8px、选中仅变黑不加粗 */
.tab-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  cursor: pointer;
}

.tab-icon {
  width: 20px;
  height: 20px;
  object-fit: contain;
}

.tab-text {
  font-size: 8px;
  line-height: 1;
  color: #808080;
}

.tab-text.active {
  color: #090909;
  font-weight: 400;
}
[data-theme="dark"] .tab-text.active { color: #ededed; }
</style>
