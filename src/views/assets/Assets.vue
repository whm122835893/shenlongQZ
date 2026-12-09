<template>
  <div class="as-page">
    <!-- 下拉刷新作用域：整页内容（概览头+主tab+列表）一起被推下去，避免只推头部盖住 tab 行 -->
    <div class="as-content">
    <!-- 资产概览头（对齐 Reality Box 资产页：标题+大总数+四项统计+钱包/售出卡片） -->
    <div class="as-head">
      <div class="as-title">我的资产(项)</div>
      <div class="as-stats">
        <div class="as-total">{{ total }}</div>
        <div class="as-stat-group">
          <div v-for="s in statItems" :key="s.label" class="as-stat">
            <div class="as-stat-label">{{ s.label }}</div>
            <div class="as-stat-num">{{ s.num }}</div>
          </div>
        </div>
      </div>
      <div class="as-cards">
        <div class="as-card" @click="goWallet">
          <svg class="as-card-icon" viewBox="0 0 24 24" fill="none" stroke="#FCC843" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 7a2 2 0 0 1 2-2h13a1 1 0 0 1 1 1v2" />
            <path d="M3 7v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2H5a2 2 0 0 1-2-2z" />
            <circle cx="16.5" cy="14.5" r="1.2" fill="#FCC843" stroke="none" />
          </svg>
          <span>我的钱包</span>
        </div>
        <div class="as-card" @click="onSellRecord">
          <svg class="as-card-icon" viewBox="0 0 24 24" fill="none" stroke="#FCC843" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M6 3h9l4 4v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
            <path d="M9 12h6M9 16h6" />
          </svg>
          <span>售出记录</span>
        </div>
      </div>
    </div>

    <!-- 顶部主 Tab：数字资产 / 实物资产 / 第三方资产（原站 .main-tabs 实测：高73px，文字16px，
         选中 #161616 加粗 + 31×3 黄条 #FCC843，未选中 #B6B6B6） -->
    <div class="main-tabs">
      <div
        v-for="t in mainTabs"
        :key="t"
        class="main-tab-item"
        :class="{ active: mainTab === t }"
        @click="switchMainTab(t)"
      >
        <span>{{ t }}</span>
        <div v-if="mainTab === t" class="main-tab-line" />
      </div>
    </div>

    <div class="content-wrap">
      <!-- 子 Tab：藏品 / 盲盒 / 元宇宙（原站 .sub-tabs 实测：pad 5px 14px，圆角6，
           选中底 #F6F6F6 字 #000，未选字 #9A9A9A，12px） -->
      <div class="sub-tabs">
        <div
          v-for="s in subTabs"
          :key="s"
          class="sub-tab"
          :class="{ active: subTab === s }"
          @click="switchSubTab(s)"
        >
          <span>{{ s }}</span>
        </div>
      </div>

      <!-- 搜索行（原站实测：框 277×37 圆角18 底#F5F5F5，放大镜16，占位12px #C0C4CC；
           右侧「只看可合成」：圆点14×14 边框#CCC，文字11px #666） -->
      <div class="search-row">
        <div class="search-bar">
          <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="#8b93a7" stroke-width="2" stroke-linecap="round">
            <circle cx="11" cy="11" r="7" />
            <path d="M16.5 16.5 L21 21" />
          </svg>
          <input
            v-model="keyword"
            class="search-input"
            type="text"
            placeholder="搜索关键词..."
            @input="loadList(true)"
          />
        </div>
        <div class="compound-filter" @click="toggleCompound">
          <div class="filter-radio" :class="{ checked: onlyCompound }">
            <svg v-if="onlyCompound" viewBox="0 0 10 10" width="10" height="10" fill="none" stroke="#161616" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
              <path d="M2 5.2 L4.2 7.4 L8 2.8" />
            </svg>
          </div>
          <span class="filter-text">只看可合成</span>
        </div>
      </div>

      <!-- 列表（原站实测：表头 资产详情/参考价 12px #B6B6B6；
           行 358×70，分割线 #F0F0F0；图 41×41，名称 14px/500 #323232，
           持有 11px #A4A4A4，参考价 14px/500 #323232） -->
      <!-- 骨架屏（iBox 同款：数据加载中显示灰色占位行，行结构与真实行一致） -->
      <div v-if="loading" class="as-sk-list">
        <div v-for="i in 4" :key="i" class="as-sk-row">
          <div class="as-sk-img"></div>
          <div class="as-sk-lines">
            <div class="as-sk-line w40"></div>
            <div class="as-sk-line w30"></div>
          </div>
          <div class="as-sk-price"></div>
        </div>
      </div>

      <div class="list-wrap" v-else-if="list.length">
        <div class="list-header">
          <span>资产详情</span>
          <span>参考价</span>
        </div>
        <div v-for="row in list" :key="row.collection_id" class="asset-row" @click="openInstances(row)">
          <div class="row-left">
            <!-- 原站行为：图片加载失败显示空白（CDN 上悟空/瑞雪已 404） -->
            <img
              v-if="row.collection.main_image"
              class="asset-img"
              :src="row.collection.main_image"
              :alt="row.collection.name"
              @error="onImgError(row)"
            />
            <div v-else class="asset-img asset-img-empty" />
            <div class="row-info">
              <span class="asset-name">{{ row.collection.name }}</span>
              <span class="asset-hold">持有 {{ row.num }}</span>
            </div>
          </div>
          <span class="asset-price">¥ --</span>
        </div>
      </div>

      <!-- 空状态（原站 mescroll 空态实测：140×140 图 + 文字13px #999） -->
      <div v-else class="empty-wrap">        <img class="u-empty-light" src="@/assets/images/market/empty_box.png" alt="" />
        <img class="u-empty-dark" src="@/assets/images/home/search-empty.png" alt="" />
        <div class="empty-text u-empty-text">目前没有任何数据</div>
      </div>
    </div>
    </div>

    <CompoundTabBar active="资产" @switch="onTabSwitch" />

    <!-- 藏品实例浮层（原站实测：点藏品行从底部弹出，列每个实例 + 去寄售） -->
    <div v-if="sheet.visible" class="sheet-mask" @click="closeSheet">
      <div class="sheet" @click.stop>
        <div class="sheet-head">
          <span class="sheet-title">{{ sheet.name }}</span>
          <span class="sheet-close" @click="closeSheet">×</span>
        </div>
        <div class="sheet-sub">持有:{{ sheet.list.length }}个</div>
        <div class="sheet-list">
          <div v-for="it in sheet.list" :key="it.id" class="sheet-item">
            <img v-if="sheet.image" class="sheet-thumb" :src="sheet.image" :alt="sheet.name" />
            <div v-else class="sheet-thumb sheet-thumb-empty" />
            <div class="sheet-item-info">
              <div class="sheet-code">#{{ it.collection_code }}</div>
              <div class="sheet-day">持仓天数： {{ it.day }}</div>
            </div>
            <div class="sheet-sell" @click="goDetail(it)">去寄售</div>
          </div>
          <div class="sheet-end">已经到底了~</div>
        </div>
      </div>
    </div>

    <div v-if="toast" class="toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { usePullRefresh } from '@/composables/usePullRefresh'
import { getMyCollection, getCollectionInstances } from '@/api/index.js'
import { usePageCacheStore } from '@/store/pageCache'
import CompoundTabBar from '@/components/CompoundTabBar.vue'

const router = useRouter()

// 原站实测三个主 Tab 与三个子 Tab
const mainTabs = ['数字资产', '实物资产', '第三方资产']
const subTabs = ['藏品', '盲盒', '元宇宙']
const mainTab = ref('数字资产')
const subTab = ref('藏品')
const keyword = ref('')
const onlyCompound = ref(false)
const list = ref([])
const loading = ref(true) // 首次进入/下拉刷新加载中：显示骨架屏
const toast = ref('')
let toastTimer = null

// 藏品实例浮层状态
const sheet = ref({ visible: false, name: '', image: '', list: [] })

// 资产概览统计（对齐 Reality Box：总数 + 藏品/盲盒/实物/秒转四项）
// 本站仅有藏品资产：藏品数=各藏品持有数之和；盲盒/实物/秒转当前为 0 [假设]
const total = ref(0)
const statItems = ref([
  { label: '藏品', num: 0 },
  { label: '盲盒', num: 0 },
  { label: '实物', num: 0 },
  { label: '秒转', num: 0 },
])
// 会话缓存：登录后首次进入显示骨架，之后再进入本页直接渲染缓存+静默刷新
const cachedList = usePageCacheStore().get('assetsList')
const cachedStats = usePageCacheStore().get('assetsStats')
if (cachedList?.length) {
  list.value = cachedList
  loading.value = false
  if (cachedStats) {
    total.value = cachedStats.total
    statItems.value[0].num = cachedStats.zangpin
  }
}

function loadStats(rows) {
  const sum = rows.reduce((acc, r) => acc + (r.num || 0), 0)
  total.value = sum
  statItems.value[0].num = sum
}

function goWallet() {
  router.push({ path: '/pages/wallet/wallet' })
}

function onSellRecord() {
  router.push({ path: '/pages/consignments/sellRecord' })
}

async function openInstances(row) {
  const res = await getCollectionInstances(row.collection_id)
  const data = res.data || {}
  sheet.value = {
    visible: true,
    name: row.collection.name,
    image: row.collection.main_image || '',
    list: data.list?.data || [],
  }
}
function closeSheet() { sheet.value.visible = false }

function showToast(text) {
  toast.value = text
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (toast.value = ''), 2000)
}

async function loadList(silent = false) {
  // silent：切换到已加载过的 Tab 时静默刷新（保留旧内容，不闪骨架）
  if (!silent) loading.value = true
  try {
    // 原站仅「数字资产-藏品」Tab 返回列表数据；其余 Tab 组合当前账号无数据，显示空态 [假设]
    if (mainTab.value === '数字资产' && subTab.value === '藏品') {
      const res = await getMyCollection(keyword.value, onlyCompound.value ? 1 : 0)
      let rows = res.data.data || []
      if (onlyCompound.value) rows = rows.filter((r) => r.can_compound === 1)
      list.value = rows
      if (!keyword.value && !onlyCompound.value) {
        loadStats(res.data.data || [])
        // 未过滤的完整结果写入会话缓存：下次进入本页不重复加载
        usePageCacheStore().set('assetsList', rows)
        usePageCacheStore().set('assetsStats', {
          total: total.value,
          zangpin: statItems.value[0].num,
        })
      }
    } else {
      list.value = []
    }
  } finally {
    loading.value = false
  }
}
// 有会话缓存：静默刷新不闪骨架；无缓存（登录后首次）：走骨架加载
loadList(!!cachedList?.length)

// 下拉刷新（原站 mescroll：资产页可下拉重新加载）
// 指定 .as-content 为下拉主体：概览头+tab+列表整体下移；
// 自动探测会误选 .as-head（只有头部下移、盖住主 tab 行）——已踩坑修复
usePullRefresh(() => loadList(), { contentSelector: '.as-content', top: 12 })

function switchMainTab(t) {
  if (mainTab.value === t) return
  mainTab.value = t
  // 登录后首载过即可：之后切 Tab 一律静默刷新，不再重走骨架
  loadList(true)
}

function switchSubTab(s) {
  if (subTab.value === s) return
  subTab.value = s
  loadList(true)
}

function toggleCompound() {
  onlyCompound.value = !onlyCompound.value
  loadList(true)
}

// 与原站一致：图片不可用时显示空白缩略图（不显示占位图案）
function onImgError(row) {
  row.collection.main_image = ''
}

// 原站：浮层内点「去寄售」跳藏品详情，id 为实例 id（非 collection_id）
function goDetail(it) {
  router.push({ path: '/pages/myCollection/collectionDetails', query: { id: it.id } })
}

function onTabSwitch(item) {
  if (item.path === '/pages/assets/assets') return
  // 已实现页面真实跳转；其余 tab 待实现
  if (['/pages/index/index', '/pages/compound/compound', '/pages/market/market', '/pages/my/my'].includes(item.path)) {
    router.push({ path: item.path })
    return
  }
  router.push({ path: item.path })  // 兜底：tab 全部真实跳转
}
</script>

<style scoped>
.as-page {
  min-height: 100vh;
  background: var(--t-bg-fff);
  padding-bottom: 64px;
}

/* ==== 资产概览头（对齐 Reality Box 实测：标题12px/600、大总数约56px/800、
     统计标签13px #8a8a8a + 数字17px/600、钱包卡片灰底圆角12） ==== */
.as-head {
  padding: 16px 16px 0;
}

.as-title {
  font-size: 12px;
  font-weight: 600;
  color: var(--t-fg-000);
}

.as-stats {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-top: 4px;
}

.as-total {
  font-size: 52px;
  font-weight: 800;
  line-height: 1.1;
  color: var(--t-fg-000);
  font-family: 'DIN Alternate', 'Bebas Neue', sans-serif;
}

.as-stat-group {
  display: flex;
  gap: 18px;
}

.as-stat {
  text-align: center;
}

.as-stat-label {
  font-size: 13px;
  color: #8a8a8a;
}

.as-stat-num {
  margin-top: 4px;
  font-size: 17px;
  font-weight: 600;
  color: var(--t-fg-000);
}

/* 钱包/售出记录卡片：两张并排，灰底圆角12，黄图标+黑字 */
.as-cards {
  display: flex;
  gap: 12px;
  margin-top: 14px;
}

.as-card {
  flex: 1;
  height: 48px;
  border-radius: 12px;
  background: #f5f5f7;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 14px;
  color: var(--t-fg-161616);
  cursor: pointer;
}

[data-theme='dark'] .as-card {
  background: rgba(255, 255, 255, 0.08);
}

.as-card-icon {
  width: 20px;
  height: 20px;
  flex: 0 0 20px;
}

/* ==== 以下样式值均取自原站资产页 DOM 实测 ==== */
.main-tabs {
  display: flex;
  align-items: flex-end;
  height: 73px;
  padding: 0 16px;
  gap: 26px;
  background: var(--t-bg-fff);
}

.main-tab-item {
  position: relative;
  height: 39px;
  display: flex;
  align-items: center;
  cursor: pointer;
}

.main-tab-item span {
  font-size: 16px;
  font-weight: 400;
  color: #b6b6b6;
}

.main-tab-item.active span {
  font-weight: 600;
  color: var(--t-fg-161616);
}

.main-tab-line {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  bottom: 0;
  width: 31px;
  height: 3px;
  border-radius: 2px;
  background: #fcc843;
}

.content-wrap {
  padding: 12px 16px 0;
}

.sub-tabs {
  display: flex;
  gap: 8px;
}

.sub-tab {
  padding: 5px 14px;
  border-radius: 8px;
  font-size: 12px;
  color: var(--t-fg-9a9a9a);
  cursor: pointer;
}

.sub-tab.active {
  background: #fcc82b;
  color: var(--t-fg-000);
}

.search-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 12px;
}

/* 搜索框：市场页同款（白底 + 边框 #E6E8EE + 圆角17，占位 13px #8B93A7） */
.search-bar {
  flex: 1;
  height: 34px;
  border-radius: 6px; /* 按用户要求圆角改 6px */
  background: var(--t-bg-fff);
  border: 1px solid #e6e8ee;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  padding: 0 10px;
  gap: 6px;
}

.search-icon {
  width: 15px;
  height: 15px;
  flex: 0 0 15px;
}

.search-input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  font-size: 13px;
  color: var(--t-fg-161616);
}

.search-input::placeholder {
  color: #8b93a7;
}

.compound-filter {
  display: flex;
  align-items: center;
  gap: 4px;
  cursor: pointer;
}

.filter-radio {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  border: 1px solid #ccc;
  display: flex;
  align-items: center;
  justify-content: center;
}

.filter-text {
  font-size: 11px;
  color: var(--t-fg-666);
}

.list-wrap {
  margin-top: 14px;
}

/* ==== 骨架屏（iBox 同款灰块呼吸；行结构与真实资产行一致：左图+名称/持有+右价格） ==== */
.as-sk-list {
  margin-top: 14px;
}
.as-sk-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 0;
}
.as-sk-img {
  width: 44px;
  height: 44px;
  border-radius: 6px;
  flex-shrink: 0;
  background: #eef0f2;
  animation: as-sk-pulse 1.2s ease-in-out infinite;
}
.as-sk-lines {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.as-sk-line {
  height: 13px;
  border-radius: 7px;
  background: #eef0f2;
  animation: as-sk-pulse 1.2s ease-in-out infinite;
}
.as-sk-line.w30 { width: 30%; }
.as-sk-line.w40 { width: 40%; }
.as-sk-price {
  width: 56px;
  height: 15px;
  border-radius: 8px;
  flex-shrink: 0;
  background: #eef0f2;
  animation: as-sk-pulse 1.2s ease-in-out infinite;
  animation-delay: 0.15s;
}
.as-sk-row:nth-child(2n) .as-sk-img,
.as-sk-row:nth-child(2n) .as-sk-line { animation-delay: 0.1s; }
@keyframes as-sk-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}


.list-header {
  height: 35px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  color: #b6b6b6;
}

.asset-row {
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
}

.row-left {
  display: flex;
  align-items: center;
  flex: 1;
}

.asset-img {
  width: 41px;
  height: 41px;
  border-radius: 4px;
  object-fit: cover;
  background: var(--t-bg-fff);
}

.asset-img-empty {
  background: var(--t-bg-fff);
}

.row-info {
  display: flex;
  flex-direction: column;
  margin-left: 8px;
  gap: 4px;
}

.asset-name {
  font-size: 14px;
  font-weight: 500;
  color: var(--t-fg-323232);
}

.asset-hold {
  font-size: 11px;
  color: #a4a4a4;
}

.asset-price {
  font-size: 14px;
  font-weight: 500;
  color: var(--t-fg-323232);
}

.empty-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 76px;
}

.empty-img {
  width: 140px;
  height: 140px;
  object-fit: contain;
}

.empty-text {
  margin-top: 8px;
  font-size: 13px;
  color: var(--t-fg-999);
}

/* ==== 藏品实例底部浮层（原站 bottom sheet 实测） ==== */
.sheet-mask {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  z-index: 150;
  display: flex;
  align-items: flex-end;
}
.sheet {
  width: 100%;
  background: var(--t-bg-fff);
  border-radius: 16px 16px 0 0;
  padding: 18px 16px 24px;
  max-height: 75vh;
  overflow-y: auto;
}
.sheet-head { display: flex; align-items: center; justify-content: space-between; }
.sheet-title { font-size: 16px; font-weight: 600; color: var(--t-fg-161616); }
.sheet-close { font-size: 22px; line-height: 1; color: var(--t-fg-999); cursor: pointer; padding: 0 2px; }
.sheet-sub { font-size: 12px; color: var(--t-fg-999); margin-top: 6px; }
.sheet-list { margin-top: 14px; }
.sheet-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 0;
  border-bottom: 1px solid var(--t-bd-f0f0f0);
}
.sheet-thumb { width: 48px; height: 48px; border-radius: 4px; object-fit: cover; flex: 0 0 48px; }
.sheet-thumb-empty { background: var(--t-bg-f5f5f5); }
.sheet-item-info { flex: 1; display: flex; flex-direction: column; gap: 6px; }
.sheet-code { font-size: 14px; font-weight: 600; color: var(--t-fg-161616); }
.sheet-day { font-size: 12px; color: var(--t-fg-666); }
.sheet-sell {
  padding: 6px 14px;
  border-radius: 14px;
  background: #fcc843;
  color: #161616;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}
.sheet-end { text-align: center; font-size: 12px; color: var(--t-fg-c0c4cc); padding: 16px 0 4px; }

.toast {
  position: fixed;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  background: rgba(0, 0, 0, 0.75);
  color: var(--t-fg-fff);
  font-size: 13px;
  padding: 10px 18px;
  border-radius: 6px;
  z-index: 200;
  max-width: 70%;
  text-align: center;
}
</style>
