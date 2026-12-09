<template>
  <div class="mk-page">
    <!-- 顶部市场类型 Tab（塞波岛专辑横幅卡样式：选中黄底图+当前专辑徽章，未选中灰卡；右侧今日热榜入口） -->
    <div class="mk-topbar">
      <div class="mt-scroll">
        <div
          v-for="t in marketTabs"
          :key="t.name"
          class="mt-card"
          :class="{ active: topTab === t.name }"
          @click="onTopTab(t.name)"
        >
          <img v-if="topTab === t.name" class="mt-card-bg" :src="heroBg" alt="" />
          <img v-if="topTab === t.name" class="mt-card-badge" :src="heroBadge" alt="当前专辑" />
          <span class="mt-card-text">{{ t.name }}</span>
        </div>
      </div>
      <div class="mk-rank" role="button" @click.stop="onRank()">
        <img :src="rankEntry" alt="今日热榜" draggable="false" />
      </div>
    </div>

    <!-- 系列 Tab（塞波岛样式：左侧「藏品▼」类型切换 + 右侧胶囊横滚，badge + tab-item） -->
    <div class="mk-series">
      <div class="mk-kind" @click="kindOpen = !kindOpen">
        <div class="kind-row">
          <span class="kind-text">{{ kindName }}</span>
          <svg class="kind-caret" :class="{ open: kindOpen }" viewBox="0 0 10 6" width="9" height="6">
            <path d="M1 1 L5 5 L9 1" fill="none" stroke="#666" stroke-width="1.4" stroke-linecap="round" />
          </svg>
        </div>
      </div>
      <div class="ms-scroll">
        <div
          v-for="s in seriesTabs"
          :key="s.id"
          class="ms-col"
          @click="onSeries(s)"
        >
          <div class="ms-item" :class="{ active: seriesId === s.id }">{{ s.name }}</div>
        </div>
      </div>
      <!-- 下拉浮层：藏品 / 盲盒 -->
      <div v-if="kindOpen" class="kind-mask" @click="kindOpen = false"></div>
      <div v-if="kindOpen" class="kind-pop">
        <div
          v-for="k in kindList"
          :key="k"
          class="kind-opt"
          :class="{ on: kindName === k }"
          @click="onKind(k)"
        >
          {{ k }}
          <svg v-if="kindName === k" viewBox="0 0 12 10" width="10" height="8"><path d="M1 5 L4.5 8.5 L11 1" fill="none" stroke="#2F6BFF" stroke-width="1.6" stroke-linecap="round" /></svg>
        </div>
      </div>
    </div>

    <!-- 内容区（原站 content-box：padding 0 16px 54px，起点 y122） -->
    <div class="mk-content">
      <!-- 搜索行（塞波岛样式：白底胶囊 34h 圆角17 边框 #E6E8EE + 未退市 + 布局切换） -->
      <div class="mk-search-row">
        <div class="mk-search">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#8B93A7" stroke-width="2" stroke-linecap="round">
            <circle cx="11" cy="11" r="7" />
            <path d="M16.5 16.5 L21 21" />
          </svg>
          <span class="mk-search-ph">搜索关键词...</span>
        </div>
        <div class="mk-delist" @click="onDelist">
          <span class="delist-dot" :class="{ on: delistOnly }"></span>
          <span>未退市</span>
        </div>
        <div class="mk-layout" @click="onLayout">
          <svg v-if="viewMode === 'list'" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="#343434" stroke-width="1.6" stroke-linecap="round">
            <rect x="3" y="4" width="4" height="4" rx="1" />
            <rect x="3" y="12" width="4" height="4" rx="1" />
            <path d="M10 5.5 H17" />
            <path d="M10 13.5 H17" />
          </svg>
          <svg v-else viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="#343434" stroke-width="1.6" stroke-linecap="round">
            <rect x="3.5" y="3.5" width="5.4" height="5.4" rx="1.2" />
            <rect x="11.1" y="3.5" width="5.4" height="5.4" rx="1.2" />
            <rect x="3.5" y="11.1" width="5.4" height="5.4" rx="1.2" />
            <rect x="11.1" y="11.1" width="5.4" height="5.4" rx="1.2" />
          </svg>
        </div>
      </div>

      <!-- 表头：藏品名称 | 发行流通 + 地板价 + 成交量 -->
      <div class="mk-thead">
        <span class="th-left">藏品名称 | 发行流通</span>
        <div class="th-right">
          <div class="th-col like-col"></div>
          <!-- 塞波岛同款双三角箭头：默认下三角黑（降序态），升序时上三角黑 -->
          <div class="th-col price-col" @click="onSort('price')">
            <span>地板价</span>
            <div class="sort-tris">
              <i class="tri tri-up" :class="{ on: priceAsc }"></i>
              <i class="tri tri-down" :class="{ on: !priceAsc }"></i>
            </div>
          </div>
          <div class="th-col num-col" @click="onSort('num')">
            <span>成交量</span>
            <div class="sort-tris">
              <i class="tri tri-up" :class="{ on: numAsc }"></i>
              <i class="tri tri-down" :class="{ on: !numAsc }"></i>
            </div>
          </div>
        </div>
      </div>

      <!-- 骨架屏（对齐 iBox：数据加载中显示灰色占位块，按当前视图分两种形态） -->
      <template v-if="loading">
        <div v-if="viewMode === 'list'" class="mk-sk-list">
          <div v-for="i in 6" :key="i" class="mk-sk-row">
            <div class="mk-sk-img"></div>
            <div class="mk-sk-lines">
              <div class="mk-sk-line w40"></div>
              <div class="mk-sk-line w60"></div>
            </div>
            <div class="mk-sk-price"></div>
          </div>
        </div>
        <div v-else class="mk-sk-cards">
          <div v-for="i in 6" :key="i" class="mk-sk-card">
            <div class="mk-sk-cardimg"></div>
            <div class="mk-sk-line w70"></div>
            <div class="mk-sk-line w40"></div>
          </div>
        </div>
      </template>

      <!-- 列表/卡片双视图（塞波岛实测切换：行式 358×52 mb16 ↔ 两列卡片 168 宽 gap10） -->
      <template v-else-if="sortedList.length">
        <div v-if="viewMode === 'list'" class="mk-list">
          <div v-for="g in sortedList" :key="g.id" class="mk-row" @click="onRow(g)">
            <img class="row-img" :src="g.listimg" :alt="g.name" />
            <div class="row-info">
              <div class="row-name">{{ g.name }}</div>
              <div class="row-sub">发行{{ g.total_num }} 流通{{ g.flux }}</div>
            </div>
            <div class="row-right">
              <div class="rr-like">
                <img
                  class="like-ic"
                  :src="g.is_like ? rankLike : rankUnlike"
                  alt="收藏"
                  @click.stop="onLike(g)"
                />
              </div>
              <div class="rr-price">{{ priceText(g) }}</div>
              <div class="rr-num">{{ g.deal_num }}</div>
            </div>
          </div>
        </div>

        <!-- 卡片视图（塞波岛卡片实测：图 168×218 圆角12 + 星标右上 26；名称 14/700；发行流通 10px；¥12px+价格 16/700） -->
        <div v-else class="mk-grid">
          <div v-for="g in sortedList" :key="g.id" class="mg-card" @click="onRow(g)">
            <div class="mg-imgwrap">
              <img class="mg-img" :src="g.listimg" :alt="g.name" />
              <div class="mg-like" @click.stop="onLike(g)">
                <img class="mg-like-ic" :src="g.is_like ? rankLike : rankUnlike" alt="收藏" />
              </div>
            </div>
            <div class="mg-name">{{ g.name }}</div>
            <div class="mg-sub">发行{{ g.total_num }} 流通{{ g.flux }}</div>
            <div class="mg-price-row">
              <span class="mg-yen">¥</span>
              <span class="mg-price">{{ g.is_out === 1 ? '--' : g.min_price }}</span>
            </div>
          </div>
        </div>
      </template>

      <!-- 空状态（原站 mescroll 空态：仅无数据时显示 盒子插画 + 文案） -->
      <div v-else class="mk-empty">
        <img class="empty-img empty-img-light u-empty-light" :src="emptyBox" alt="空" />
        <img class="empty-img empty-img-dark u-empty-dark" :src="emptyBoxDark" alt="空" />
        <div class="empty-text u-empty-text">目前没有任何数据</div>
      </div>
    </div>

    <div class="bottom-space"></div>
    <CompoundTabBar active="市场" @switch="onTabSwitch" />

    <div v-if="toast" class="toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import CompoundTabBar from '@/components/CompoundTabBar.vue'
import { usePullRefresh } from '@/composables/usePullRefresh'
import { getMarketList, getSeries } from '@/api'
import { usePageCacheStore } from '@/store/pageCache'
import rankLike from '@/assets/images/market/rank_like.png'
import rankUnlike from '@/assets/images/market/rank_unlike.png'
import emptyBox from '@/assets/images/market/empty_box.png'
import emptyBoxDark from '@/assets/images/home/search-empty.png'
import heroBg from '@/assets/images/market/hero_bg.png'
import heroBadge from '@/assets/images/market/hero_badge.png'
import rankEntry from '@/assets/images/market/rank_entry.png'

const router = useRouter()
const toast = ref('')
let toastTimer = null
const loading = ref(true) // 首屏/下拉刷新加载中：列表区显示骨架屏

/** 顶部市场类型（原站实测：活动市场/秒转/实物市场/我的关注） */
const marketTabs = [
  { name: '活动市场' },
  { name: '秒转' },
  { name: '实物市场' },
  { name: '我的关注' },
]
const topTab = ref('活动市场')

/** 系列 Tab（原站页面显示：推荐/龙腾马跃/古典神话；「我的关注」「全部」归属其他顶部 Tab） */
const seriesTabs = [
  { name: '推荐', id: -1 },
  { name: '龙腾马跃', id: 11 },
  { name: '古典神话', id: 2 },
]
const seriesId = ref(-1)

const list = ref([])
const liked = ref({})
// 会话缓存：登录后首次进入显示骨架，之后再进入本页直接渲染缓存+静默刷新
const cachedList = usePageCacheStore().get('marketList')
if (cachedList?.length) {
  list.value = cachedList
  loading.value = false
}
const sortKey = ref('')
const sortAsc = ref(false)
/** 未退市开关（塞波岛 search-row 右侧；开启后隐藏无挂单藏品） */
const delistOnly = ref(false)
/** 视图模式（塞波岛同款：list 行式 / grid 两列卡片） */
const viewMode = ref('list')
/** 市场类型（塞波岛系列行左侧：藏品 / 盲盒切换） */
const kindName = ref('藏品')
const kindList = ['藏品', '盲盒']
const kindOpen = ref(false)

function onKind(name) {
  kindName.value = name
  kindOpen.value = false
  if (name === '盲盒') showToast('盲盒市场暂未开放') // [假设] 暂无盲盒列表数据，显示空态
}

const sortedList = computed(() => {
  let arr = kindName.value === '盲盒' ? [] : [...list.value]
  if (delistOnly.value) arr = arr.filter((g) => g.is_out !== 1)
  if (!sortKey.value) return arr
  const key = sortKey.value === 'price' ? 'min_price' : 'deal_num'
  return arr.sort((a, b) => {
    const va = Number(a[key]) || 0
    const vb = Number(b[key]) || 0
    return sortAsc.value ? va - vb : vb - va
  })
})

function priceText(g) {
  // 塞波岛实测：无挂单显示 '--'；有价显示两位小数、无 ¥ 前缀（如 199.00）
  if (g.is_out === 1) return '--'
  const n = Number(g.min_price)
  return isNaN(n) ? String(g.min_price) : n.toFixed(2)
}

function showToast(text) {
  toast.value = text
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (toast.value = ''), 2000)
}

async function loadList(silent = false) {
  // silent：已有缓存/已加载过时静默刷新（保留旧内容，不闪骨架）
  if (!silent) loading.value = true
  try {
    const res = await getMarketList()
    if (res.code === 1) {
      list.value = res.data || []
      usePageCacheStore().set('marketList', list.value)
      list.value.forEach((g) => {
        if (liked.value[g.id] === undefined) liked.value[g.id] = !!g.is_like
      })
    }
  } finally {
    loading.value = false
  }
}

// 下拉刷新：与原站一致——顶部两类 Tab 不动，内容区整体下移露出金龙 lottie，松手重新拉列表
// top:116 = 顶部Tab(71)与系列Tab(78~116)之和；contentSelector 指定下移的内容区
usePullRefresh(() => loadList(), { top: 133, contentSelector: '.mk-content' })

onMounted(async () => {
  // 有会话缓存：静默刷新不闪骨架；无缓存（登录后首次）：走骨架加载
  await loadList(!!cachedList?.length)
  const res = await getSeries(10)
  // 系列 Tab 数据来自原站 API；页面展示的 3 个与原站截图一致
  if (res.code === 1 && res.data?.length) {
    const shown = res.data.filter((s) => [-1, 11, 2].includes(s.series_id))
    if (shown.length) seriesTabs.splice(0, seriesTabs.length, ...shown.map((s) => ({ name: s.series_name, id: s.series_id })))
  }
})

function onTopTab(name) {
  topTab.value = name
  // 「我的关注」当前为空数据；其余 Tab 复用同一列表 [假设]
  if (name === '我的关注') list.value = []
  // 登录后首载过即可：之后切 Tab 一律静默刷新，不再重走骨架
  else loadList(true)
}

function onSeries(s) {
  seriesId.value = s.id
  // 原站切换系列后按 series 过滤列表；当前所有藏品同属龙腾马跃(series_id=11) [假设]
  showToast(`已切换系列「${s.name}」`)
}

function onDelist() {
  delistOnly.value = !delistOnly.value
  showToast(delistOnly.value ? '已开启未退市筛选' : '已关闭未退市筛选')
}

function onLayout() {
  // 塞波岛同款：列表视图 ↔ 卡片视图
  viewMode.value = viewMode.value === 'list' ? 'grid' : 'list'
}

function onSort(key) {
  // 塞波岛实测：首次点击为升序（上三角变黑），再点回降序（下三角变黑）
  if (sortKey.value === key) {
    sortAsc.value = !sortAsc.value
  } else {
    sortKey.value = key
    sortAsc.value = true
  }
}

/** 地板价/成交量升序状态（决定上/下三角哪个变黑；默认降序态：下三角黑） */
const priceAsc = computed(() => sortKey.value === 'price' && sortAsc.value)
const numAsc = computed(() => sortKey.value === 'num' && sortAsc.value)

function onLike(g) {
  liked.value[g.id] = !liked.value[g.id]
  g.is_like = liked.value[g.id] ? 1 : 0
}

function onRow(g) {
  router.push({
    path: '/pages/market/marketGoodsList',
    query: { id: g.id, goodsType: g.goods_type || '2', minPrice: g.min_price },
  })
}

function onRank() {
  router.push({ path: '/pages/leaderboard/leaderboard' })
}

function onTabSwitch(item) {
  if (item.path === '/pages/market/market') return
  // 已实现页面真实跳转，其余提示
  if (item.path === '/pages/compound/compound') {
    router.push({ path: '/pages/compound/compound' })
    return
  }
  if (item.path === '/pages/index/index') {
    router.push({ path: '/pages/index/index' })
    return
  }
  if (item.path === '/pages/assets/assets') {
    router.push({ path: '/pages/assets/assets' })
    return
  }
  if (item.path === '/pages/my/my') {
    router.push({ path: '/pages/my/my' })
    return
  }
  router.push({ path: item.path })  // 兜底：tab 全部真实跳转
}
</script>

<style scoped>
/* ==== 以下样式值均取自原站市场页 DOM 实测 ==== */
.mk-page {
  min-height: 100vh;
  background: var(--t-bg-fff);
}

/* 顶部 Tab（塞波岛专辑卡样式）：fixed 高82（上留14 + 卡68），卡 150×68 圆角 8/14/14/12，
   选中：黄渐变底图 cover + 「当前专辑」徽章 62×29 贴左上 + 文字 15px/700 #1A1A1A 左下；
   未选中：灰卡 #F5F6F8 + 文字 #8B93A7 */
.mk-topbar {
  position: fixed;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 480px;
  height: 82px;
  padding: 14px 12px 0;
  box-sizing: border-box;
  background: var(--t-bg-fff);
  display: flex;
  overflow-x: auto;
  scrollbar-width: none;
  z-index: 30;
}

.mk-topbar::-webkit-scrollbar {
  display: none;
}

/* 横滚卡区：flex 1，右侧固定今日热榜入口（塞波岛 34×39，ml6 垂直居中） */
.mt-scroll {
  flex: 1;
  min-width: 0;
  display: flex;
  overflow-x: auto;
  scrollbar-width: none;
}

.mt-scroll::-webkit-scrollbar {
  display: none;
}

.mk-rank {
  flex: none;
  width: 34px;
  height: 39px;
  align-self: center;
  margin-left: 6px;
  cursor: pointer;
  display: flex;
  align-items: center;
}

.mk-rank img {
  width: 34px;
  height: 39px;
  object-fit: contain;
  pointer-events: none;
}

[data-theme="dark"] .mk-rank {
  filter: invert(1);
}

.mt-card {
  position: relative;
  flex: none;
  min-width: 84px;
  height: 68px;
  margin-right: 8px;
  border-radius: 8px 14px 14px 12px;
  /* 未选中：半透明浅灰白渐变（塞波岛实测 rgba(241,243,247,.72)→白） */
  background: linear-gradient(180deg, rgba(241, 243, 247, 0.72), rgba(255, 255, 255, 0.72));
  display: flex;
  align-items: center;
  justify-content: center;
  transition: width 0.25s ease;
  cursor: pointer;
}

/* 选中：撑开 150（塞波岛机制：徽章/黄底图/宽度跟随选中卡） */
.mt-card.active {
  width: 150px;
  min-width: 150px;
  background: none;
}

.mt-card-bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 8px 14px 14px 12px;
}

.mt-card-badge {
  position: absolute;
  top: 0;
  left: 0;
  width: 62px;
  height: 29px;
}

/* 未选中：14px/500 深灰字，flex 居中；选中：15px/700 黑字绝对定位左下（塞波岛） */
.mt-card-text {
  font-size: 14px;
  line-height: 20px;
  font-weight: 500;
  color: #333;
  white-space: nowrap;
}

.mt-card.active .mt-card-text {
  position: absolute;
  left: 10px;
  bottom: 7px;
  font-size: 15px;
  line-height: 21px;
  font-weight: 700;
  color: #1a1a1a;
}

/* 系列 Tab：fixed y82 h51（与顶栏 0-82 无缝拼接）；左侧类型切换 + 右侧胶囊横滚 */
.mk-series {
  position: fixed;
  top: 82px;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 480px;
  height: 51px;
  background: var(--t-bg-fff);
  display: flex;
  align-items: center;
  padding: 0 15px;
  box-sizing: border-box;
  z-index: 29;
}

.ms-scroll {
  flex: 1;
  min-width: 0;
  display: flex;
  overflow-x: auto;
  scrollbar-width: none;
}

.ms-scroll::-webkit-scrollbar {
  display: none;
}

/* 类型切换（塞波岛样式：「藏品」14px/700 #222 + ▼ 9px #666） */
.mk-kind {
  flex: none;
  margin-right: 10px;
  cursor: pointer;
  display: flex;
  align-items: center;
}

.kind-row {
  height: 26px;
  display: flex;
  align-items: center;
  gap: 3px;
}

.kind-text {
  font-size: 14px;
  font-weight: 700;
  color: var(--c-text);
  white-space: nowrap;
}

.kind-caret path {
  stroke: var(--c-text-2);
}

.kind-caret {
  transition: transform 0.2s;
}

.kind-caret.open {
  transform: rotate(180deg);
}

.kind-mask {
  position: fixed;
  inset: 0;
  z-index: 1;
}

.kind-pop {
  position: absolute;
  top: 41px;
  left: 0;
  min-width: 92px;
  background: var(--c-bg-card);
  border-radius: 10px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
  padding: 4px 0;
  z-index: 2;
}

.kind-opt {
  padding: 9px 14px;
  font-size: 13px;
  color: var(--c-text-2);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  white-space: nowrap;
  cursor: pointer;
}

.kind-opt.on {
  color: #2f6bff;
  font-weight: 700;
}

.ms-col {
  flex-shrink: 0;
  margin-right: 9px;
  cursor: pointer;
}

.ms-item {
  height: 26px;
  padding: 0 11px;
  display: flex;
  align-items: center;
  font-size: 13px;
  font-weight: 400;
  color: var(--t-fg-9a9a9a);
  background: transparent;
  white-space: nowrap;
}

.ms-item.active {
  background: #fcc82b;
  border-radius: 8px;
  font-weight: 500;
  color: var(--t-fg-000);
}

/* 内容区：padding 0 16px 54px，起点 y122（头部固定 116 + 6） */
.mk-content {
  padding: 133px 16px 54px;
  box-sizing: border-box;
  max-width: 480px;
  margin: 0 auto;
}

/* 搜索行（塞波岛样式实测）：h34，搜索框白底胶囊 radius17 边框 #E6E8EE，
   未退市 12px #8B93A7 ml8 带空心圆点，布局图标 28×28 ml6 */
.mk-search-row {
  display: flex;
  align-items: center;
}

.mk-search {
  flex: 1;
  height: 34px;
  background: var(--t-bg-fff);
  border: 1px solid #e6e8ee;
  border-radius: 6px; /* 按用户要求圆角改 6px */
  display: flex;
  align-items: center;
  padding: 0 10px;
  gap: 6px;
  cursor: pointer;
}

.mk-search-ph {
  font-size: 13px;
  color: #8b93a7;
}

.mk-delist {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-left: 8px;
  font-size: 12px;
  color: #8b93a7;
  cursor: pointer;
}

.delist-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 1px solid #c0c6d4;
  box-sizing: border-box;
  background: var(--t-bg-fff);
}

.delist-dot.on {
  background: #2f6bff;
  border-color: #2f6bff;
}

.mk-layout {
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: 6px;
  cursor: pointer;
}

/* 表头：mt15 h18，12px #B6B6B6 / #B2B2B2 */
.mk-thead {
  margin-top: 15px;
  height: 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.th-left {
  font-size: 13px;
  color: #999999;
}

.th-right {
  display: flex;
  align-items: center;
}

/* 塞波岛实测：地板价排序按钮 = 上下两个实心三角（可见约 5×10，间隙 2px），
   灰 #666 / 黑 #1F1F1F；默认下三角黑（降序态），升序时上三角黑 */
.th-col {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2px;
  font-size: 12px;
  color: #999999;
  cursor: pointer;
}

.like-col {
  width: 47px;
}

/* 塞波岛实测：价格列 [224,293] 居中，成交列 [305,360] 居中，中间 12px 间隙 */
.price-col {
  width: 69px;
  margin-right: 12px;
}

.num-col {
  width: 55px;
  font-size: 13px;
}

.sort-tris {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}

.tri {
  width: 0;
  height: 0;
  border-left: 2.5px solid transparent;
  border-right: 2.5px solid transparent;
}

.tri-up {
  border-bottom: 4px solid #666666;
}

.tri-up.on {
  border-bottom-color: #1f1f1f;
}

.tri-down {
  border-top: 4px solid #666666;
}

.tri-down.on {
  border-top-color: #1f1f1f;
}

/* 列表：mt19，行 358×52 mb16 */
.mk-list {
  margin-top: 19px;
}

/* ==== 骨架屏（iBox 同款灰块呼吸；行式/卡片两种形态跟随当前视图） ==== */
.mk-sk-list {
  margin-top: 19px;
}
.mk-sk-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 0 26px;
}
.mk-sk-img {
  width: 52px;
  height: 52px;
  border-radius: 8px;
  flex-shrink: 0;
  background: #eef0f2;
  animation: mk-sk-pulse 1.2s ease-in-out infinite;
}
.mk-sk-lines {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.mk-sk-line {
  height: 13px;
  border-radius: 7px;
  background: #eef0f2;
  animation: mk-sk-pulse 1.2s ease-in-out infinite;
}
.mk-sk-line.w40 { width: 40%; }
.mk-sk-line.w60 { width: 60%; }
.mk-sk-line.w70 { width: 70%; }
.mk-sk-price {
  width: 64px;
  height: 16px;
  border-radius: 8px;
  flex-shrink: 0;
  background: #eef0f2;
  animation: mk-sk-pulse 1.2s ease-in-out infinite;
  animation-delay: 0.15s;
}
.mk-sk-row:nth-child(2n) .mk-sk-img,
.mk-sk-row:nth-child(2n) .mk-sk-line { animation-delay: 0.1s; }
.mk-sk-cards {
  margin-top: 19px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
.mk-sk-card {
  border-radius: 10px;
  background: var(--t-bg-fff);
  box-shadow: 0 1px 6px rgba(0, 0, 0, 0.05);
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.mk-sk-cardimg {
  width: 100%;
  aspect-ratio: 1;
  border-radius: 8px;
  background: #eef0f2;
  animation: mk-sk-pulse 1.2s ease-in-out infinite;
}
.mk-sk-card .mk-sk-line { animation-delay: 0.1s; }
.mk-sk-card:nth-child(2n) .mk-sk-cardimg,
.mk-sk-card:nth-child(2n) .mk-sk-line { animation-delay: 0.25s; }
@keyframes mk-sk-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}

.mk-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 52px;
  margin-bottom: 16px;
  cursor: pointer;
}

.row-img {
  width: 52px;
  height: 52px;
  border-radius: 6px;
  object-fit: cover;
  flex-shrink: 0;
}

.row-info {
  flex: 1;
  margin-left: 8px;
  min-width: 0;
}

.row-name {
  font-size: 14px;
  font-weight: 700;
  color: var(--t-fg-323232);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.row-sub {
  margin-top: 4px;
  font-size: 10px;
  color: #999999;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 右组 179：like 47 + 地板价 66 + 成交量 66 */
.row-right {
  width: 179px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
}

.rr-like {
  width: 47px;
  display: flex;
  justify-content: flex-end;
}

.like-ic {
  width: 14px;
  height: 14px;
  object-fit: contain;
  cursor: pointer;
}

/* 塞波岛实测：价格列中心 258.5、成交列中心 332.5（固定列宽居中对齐） */
.rr-price {
  width: 69px;
  margin-right: 12px;
  text-align: center;
  font-size: 16px;
  font-weight: 500;
  color: var(--t-fg-323232);
}

.rr-num {
  width: 54px;
  text-align: center;
  font-size: 16px;
  font-weight: 500;
  color: var(--t-fg-323232);
}

/* 卡片视图（塞波岛像素实测：两列 168 宽 gap10，图 168×165 近正方 圆角12，星标 26 右上 10/10） */
.mk-grid {
  margin-top: 19px;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  row-gap: 20px;
}

.mg-card {
  width: 168px;
  cursor: pointer;
}

.mg-imgwrap {
  position: relative;
}

.mg-img {
  display: block;
  width: 168px;
  height: 165px;
  object-fit: cover;
  border-radius: 12px;
}

.mg-like {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 15px;
  height: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.mg-like-ic {
  width: 15px;
  height: 15px;
  object-fit: contain;
  filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.2));
}

.mg-name {
  margin-top: 8px;
  font-size: 14px;
  font-weight: 700;
  color: var(--t-fg-333);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.mg-sub {
  margin-top: 5px;
  font-size: 10px;
  color: var(--t-fg-999);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.mg-price-row {
  margin-top: 6px;
  height: 22px;
  display: flex;
  align-items: center;
}

.mg-yen {
  font-size: 12px;
  color: var(--t-fg-1e1e1e);
  margin-right: 2px;
}

.mg-price {
  font-size: 16px;
  font-weight: 700;
  color: var(--t-fg-1e1e1e);
}

/* 空状态：盒子插画 + 文案 */
.mk-empty {
  padding: 40px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.empty-img {
  width: 150px;
  height: 135px;
  object-fit: contain;
  opacity: 0.6;
}

/* 深色模式用透明底盒子图，避免白底方块突兀；浅色模式保持原图不变 */
.empty-img-dark { display: none; }
[data-theme="dark"] .empty-img-light { display: none; }
[data-theme="dark"] .empty-img-dark { display: block; }

.empty-text {
  margin-top: 8px;
  font-size: 13px;
  color: #b6b6b6;
}

.bottom-space {
  height: 64px;
}

.toast {
  position: fixed;
  left: 50%;
  bottom: 120px;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.75);
  color: var(--t-fg-fff);
  font-size: 14px;
  padding: 10px 18px;
  border-radius: 8px;
  max-width: 80%;
  text-align: center;
  z-index: 999;
}
</style>
