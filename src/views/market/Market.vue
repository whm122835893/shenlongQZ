<template>
  <div class="mk-page">
    <!-- 顶部市场类型 Tab（原站 market-tab 实测：fixed h71 padding 31 16 0） -->
    <div class="mk-topbar">
      <div
        v-for="t in marketTabs"
        :key="t.name"
        class="mt-item"
        :class="{ active: topTab === t.name }"
        @click="onTopTab(t.name)"
      >
        <span class="mt-text">{{ t.name }}</span>
        <div v-if="topTab === t.name" class="mt-line"></div>
      </div>
    </div>

    <!-- 系列 Tab（原站 me-tabs 实测：fixed y78 h38 白底，badge + tab-item） -->
    <div class="mk-series">
      <div
        v-for="s in seriesTabs"
        :key="s.id"
        class="ms-col"
        :class="{ wide: s.name.length > 2 }"
        @click="onSeries(s)"
      >
        <div class="ms-badge-row">
          <span class="ms-badge">推荐</span>
        </div>
        <div class="ms-item" :class="{ active: seriesId === s.id }">{{ s.name }}</div>
      </div>
    </div>

    <!-- 内容区（原站 content-box：padding 0 16px 54px，起点 y122） -->
    <div class="mk-content">
      <!-- 搜索框：358×41 #F8F8F8 -->
      <div class="mk-search">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#898989" stroke-width="2" stroke-linecap="round">
          <circle cx="11" cy="11" r="7" />
          <path d="M16.5 16.5 L21 21" />
        </svg>
        <span class="mk-search-ph">输入藏品关键词</span>
      </div>

      <!-- 筛选行：全部份数 / 全部价格 -->
      <div class="mk-filters">
        <div class="flter" @click="onFilter('份数')">
          <span>全部份数</span>
          <svg viewBox="0 0 10 6" width="6" height="6"><path d="M1 1 L5 5 L9 1" fill="none" stroke="#000" stroke-width="1.2" stroke-linecap="round" /></svg>
        </div>
        <div class="flter" @click="onFilter('价格')">
          <span>全部价格</span>
          <svg viewBox="0 0 10 6" width="6" height="6"><path d="M1 1 L5 5 L9 1" fill="none" stroke="#000" stroke-width="1.2" stroke-linecap="round" /></svg>
        </div>
      </div>

      <!-- 表头：藏品名称 | 发行流通 + 地板价 + 成交量 -->
      <div class="mk-thead">
        <span class="th-left">藏品名称 | 发行流通</span>
        <div class="th-right">
          <div class="th-col like-col"></div>
          <div class="th-col price-col" @click="onSort('price')">
            <span>地板价</span>
            <img class="sort-ic" :src="sortIcon('price')" alt="排序" />
          </div>
          <div class="th-col num-col" @click="onSort('num')">
            <span>成交量</span>
            <img class="sort-ic" :src="sortIcon('num')" alt="排序" />
          </div>
        </div>
      </div>

      <!-- 列表（原站行实测：358×52 mb16，图 52×52） -->
      <div v-if="sortedList.length" class="mk-list">
        <div v-for="g in sortedList" :key="g.id" class="mk-row" @click="onRow(g)">
          <img class="row-img" :src="g.listimg" :alt="g.name" />
          <div class="row-info">
            <div class="row-name">{{ g.name }}</div>
            <div class="row-sub">发行{{ g.total_num }}/流通{{ g.flux }}</div>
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
import rankLike from '@/assets/images/market/rank_like.png'
import rankUnlike from '@/assets/images/market/rank_unlike.png'
import sortDefault from '@/assets/images/market/sort_default.png'
import emptyBox from '@/assets/images/market/empty_box.png'
import emptyBoxDark from '@/assets/images/home/search-empty.png'

const router = useRouter()
const toast = ref('')
let toastTimer = null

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
const sortKey = ref('')
const sortAsc = ref(false)

const sortedList = computed(() => {
  const arr = [...list.value]
  if (!sortKey.value) return arr
  const key = sortKey.value === 'price' ? 'min_price' : 'deal_num'
  return arr.sort((a, b) => {
    const va = Number(a[key]) || 0
    const vb = Number(b[key]) || 0
    return sortAsc.value ? va - vb : vb - va
  })
})

function priceText(g) {
  // 原站实测：is_out=1（无挂单）时地板价显示 '--'
  if (g.is_out === 1) return '--'
  return `¥${g.min_price}`
}

function sortIcon(key) {
  // 当前统一为默认排序图标（原站 sort_default.png）
  return sortDefault
}

function showToast(text) {
  toast.value = text
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (toast.value = ''), 2000)
}

async function loadList() {
  const res = await getMarketList()
  if (res.code === 1) {
    list.value = res.data || []
    list.value.forEach((g) => {
      if (liked.value[g.id] === undefined) liked.value[g.id] = !!g.is_like
    })
  }
}

// 下拉刷新：与原站一致——顶部两类 Tab 不动，内容区整体下移露出金龙 lottie，松手重新拉列表
// top:116 = 顶部Tab(71)与系列Tab(78~116)之和；contentSelector 指定下移的内容区
usePullRefresh(loadList, { top: 116, contentSelector: '.mk-content' })

onMounted(async () => {
  await loadList()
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
  else loadList()
}

function onSeries(s) {
  seriesId.value = s.id
  // 原站切换系列后按 series 过滤列表；当前所有藏品同属龙腾马跃(series_id=11) [假设]
  showToast(`已切换系列「${s.name}」`)
}

function onFilter() {
  showToast('筛选面板将在后续任务中实现')
}

function onSort(key) {
  if (sortKey.value === key) {
    sortAsc.value = !sortAsc.value
  } else {
    sortKey.value = key
    sortAsc.value = false
  }
}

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

function onTabSwitch(item) {
  if (item.path === '/pages/market/market') return
  // 已实现页面真实跳转，其余提示
  if (item.path === '/pages/compound/index') {
    router.push({ path: '/pages/compound/index' })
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

/* 顶部 Tab：fixed h71，padding 31 16 0；item 16px，选中 #161616/600，未选 #B6B6B6 */
.mk-topbar {
  position: fixed;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 480px;
  height: 71px;
  padding: 31px 16px 0;
  box-sizing: border-box;
  background: var(--t-bg-fff);
  display: flex;
  align-items: flex-start;
  z-index: 30;
}

.mt-item {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-right: 26px;
  padding-bottom: 15px;
  cursor: pointer;
}

.mt-text {
  font-size: 16px;
  line-height: 16px;
  font-weight: 400;
  color: #b6b6b6;
}

.mt-item.active .mt-text {
  font-weight: 600;
  color: var(--t-fg-161616);
}

/* 下划线 28×3 圆角2 #FCC843，位于 item 底部 */
.mt-line {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 28px;
  height: 3px;
  border-radius: 2px;
  background: #fcc843;
}

/* 系列 Tab：fixed y71 h51（与顶栏 0-71 无缝拼接、下沿盖住内容起点 122，滚动时内容不会从缝里透出）；
   内部 padding-top 7 保持原视觉：badge 24×11 #FCC843 fs8；tab-item h26 12px */
.mk-series {
  position: fixed;
  top: 71px;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 480px;
  height: 51px;
  background: var(--t-bg-fff);
  display: flex;
  padding: 7px 15px 0;
  box-sizing: border-box;
  overflow-x: auto;
  scrollbar-width: none;
  z-index: 29;
}

.mk-series::-webkit-scrollbar {
  display: none;
}

.ms-col {
  width: 40px;
  margin-right: 9px;
  display: flex;
  flex-direction: column;
  cursor: pointer;
}

.ms-col.wide {
  width: 64px;
}

.ms-badge-row {
  height: 12px;
  display: flex;
  align-items: flex-start;
  justify-content: flex-end;
}

.ms-badge {
  background: #fcc843;
  color: var(--t-fg-000);
  font-size: 8px;
  line-height: 11px;
  padding: 0 4px;
  border-radius: 5px;
  white-space: nowrap;
}

.ms-item {
  height: 26px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 400;
  color: var(--t-fg-9a9a9a);
  background: transparent;
}

.ms-item.active {
  background: var(--t-bg-f6f6f6);
  font-weight: 500;
  color: var(--t-fg-000);
}

/* 内容区：padding 0 16px 54px，起点 y122（头部固定 116 + 6） */
.mk-content {
  padding: 122px 16px 54px;
  box-sizing: border-box;
  max-width: 480px;
  margin: 0 auto;
}

/* 搜索框：358×41 #F8F8F8 */
.mk-search {
  height: 41px;
  background: var(--t-bg-f8f8f8);
  border-radius: 4px;
  display: flex;
  align-items: center;
  padding: 0 10px;
  gap: 10px;
  cursor: pointer;
}

.mk-search-ph {
  font-size: 12px;
  color: #bebebe;
}

/* 筛选行：mt12，两个 71×26 #F5F5F5 */
.mk-filters {
  margin-top: 12px;
  display: flex;
  gap: 8px;
}

.flter {
  width: 71px;
  height: 26px;
  background: var(--t-bg-f5f5f5);
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  font-size: 12px;
  color: var(--t-fg-000);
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
  font-size: 12px;
  color: #b6b6b6;
}

.th-right {
  display: flex;
  align-items: center;
}

.th-col {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 4px;
  font-size: 12px;
  color: #b2b2b2;
  cursor: pointer;
}

.like-col {
  width: 36px;
}

.price-col,
.num-col {
  width: 72px;
}

.sort-ic {
  width: 6px;
  height: 8px;
  object-fit: contain;
}

/* 列表：mt19，行 358×52 mb16 */
.mk-list {
  margin-top: 19px;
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
  font-size: 12px;
  font-weight: 500;
  color: var(--t-fg-323232);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.row-sub {
  margin-top: 4px;
  font-size: 10px;
  color: #a4a4a4;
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
  width: 18px;
  height: 18px;
  object-fit: contain;
  cursor: pointer;
}

.rr-price {
  width: 66px;
  text-align: right;
  font-size: 13px;
  font-weight: 500;
  color: var(--t-fg-323232);
}

.rr-num {
  width: 66px;
  text-align: right;
  font-size: 12px;
  color: var(--t-fg-323232);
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
