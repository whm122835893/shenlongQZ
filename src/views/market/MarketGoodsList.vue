<template>
  <div class="mgl-page">
    <!-- 顶部导航（原站：滚动时白色底渐显（scrollTop/200），>=120 显示藏品名标题；返回黑圆 34×34 恒定） -->
    <div class="nav-bar" :style="{ backgroundColor: navBg }">
      <div class="nav-back" @click="router.back()">
        <img class="back-ic" :src="backWhite" alt="返回" />
      </div>
      <div v-if="navTitle" class="nav-page-title">{{ navTitle }}</div>
      <!-- 关注星标（塞波岛：头图右上角、与返回键同一水平线） -->
      <div class="nav-star" @click="followed = !followed">
        <img class="nav-star-ic" :class="{ on: followed, dark: scrollTop < 120 }" :src="followed ? rankLike : rankUnlike" alt="关注" />
      </div>
    </div>

    <!-- 主体内容（下拉刷新整体下移：头图+tabs+列表；导航栏与底部操作栏为 fixed 不参与） -->
    <div class="mgl-body">
    <!-- 模糊背景层：独立于头图卡片之外，下拉刷新时反向位移保持固定不动（对齐 iBPro 原站） -->
    <div class="circle-box" :style="detail.main_image ? { backgroundImage: 'url(' + detail.main_image + ')' } : {}"></div>
    <!-- 头图区（原站 .img_box：307px 高，白底圆角卡片 + 名字 + 发行/流通） -->
    <div class="img-box">
      <div class="img-card">
        <img v-if="detail.main_image" class="img-inner" :src="detail.main_image" :alt="detail.name" />
      </div>
      <div class="goods-name">{{ detail.name || '' }}</div>
      <div class="num-row">
        <div class="num-item">
          <span class="num-label">发行</span>
          <span class="num-val">{{ detail.total_num }}</span>
          <span class="num-unit">份</span>
        </div>
        <div class="num-divider"></div>
        <div class="num-item">
          <span class="num-label">流通</span>
          <span class="num-val">{{ detail.flux }}</span>
          <span class="num-unit">份</span>
        </div>
      </div>
    </div>

    <!-- 主 Tab（原站 u-tabs：44 高、14px、选中黑 + 黄条 45×3） -->
    <div class="main-tabs">
      <div
        v-for="t in mainTabs"
        :key="t"
        class="mt-item"
        :class="{ on: mainTab === t }"
        @click="mainTab = t"
      >{{ t }}</div>
    </div>

    <!-- 挂单列表 -->
    <template v-if="mainTab === '挂单列表'">
      <div class="sub-tabs">
        <div
          v-for="t in subTabs"
          :key="t"
          class="st-item"
          :class="{ on: subTab === t }"
          @click="subTab = t"
        >{{ t }}</div>
      </div>

      <!-- 寄售挂单 -->
      <template v-if="subTab === '寄售'">
        <!-- 骨架屏（iBox 同款：左方块+右两条，灰色呼吸闪烁，数据到达后替换为真实列表） -->
        <div v-if="loading" class="sk-list">
          <div v-for="i in 4" :key="i" class="sk-row">
            <div class="sk-thumb"></div>
            <div class="sk-lines">
              <div class="sk-line w60"></div>
              <div class="sk-line w40"></div>
            </div>
          </div>
        </div>
        <div v-else-if="sellList.length" class="sell-list">
          <div v-for="a in sellList" :key="a.id" class="sell-row" @click="goSellDetail(a)">
            <div class="sr-left">
              <div class="sr-name-row">
                <span class="sr-name">{{ detail.name }}</span>
                <span v-if="a.status !== 1" class="lock-tag">
                  <img class="lock-ic" :src="iconLock" alt="" />
                  <span>锁定中</span>
                </span>
              </div>
              <div class="sr-code">#{{ a.collection_code }}</div>
            </div>
            <div class="sr-right">
              <div class="sr-price-row">
                <span class="sp-symbol">¥</span>
                <span class="sp-num">{{ a.price }}</span>
              </div>
              <div class="sr-wallet-row">
                <span class="sw-label">支付钱包:</span>
                <span class="sw-letter">A</span>
              </div>
            </div>
            <svg class="sr-arrow" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="#CACDD3" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>
          </div>
          <div class="list-end">已经到底了~</div>
        </div>
        <div v-else class="empty-box">
          <img class="empty-img" :src="marketEmpty" alt="已退市" />
        </div>
      </template>

      <!-- 求购 -->
      <template v-else-if="subTab === '求购'">
        <div v-if="begList.length" class="sell-list">
          <div v-for="(a, i) in begList" :key="i" class="sell-row" @click="goBeg(a)">
            <div class="sr-left">
              <div class="sr-name-row">
                <span class="sr-name">{{ a.goods_name }}</span>
                <span class="beg-price"><span class="bp-symbol">￥</span><span class="bp-num">{{ a.price }}</span></span>
              </div>
              <div class="sr-code">数量：{{ a.number }}</div>
            </div>
          </div>
        </div>
        <div v-else class="empty-box">
          <img class="empty-img" :src="emptySearch" alt="空" />
        </div>
      </template>

      <!-- 委托 -->
      <template v-else-if="subTab === '委托'">
        <div v-if="prepayList.length" class="sell-list">
          <div v-for="(a, i) in prepayList" :key="i" class="sell-row">
            <div class="sr-left">
              <div class="sr-name-row">
                <span class="sr-name">{{ a.goods_name }}</span>
                <span class="beg-price"><span class="bp-symbol">￥</span><span class="bp-num">{{ a.price }}</span></span>
              </div>
              <div class="sr-code">数量：{{ a.number }}</div>
            </div>
          </div>
        </div>
        <div v-else class="empty-box">
          <img class="empty-img" :src="emptySearch" alt="空" />
        </div>
      </template>

      <!-- 成交 -->
      <template v-else>
        <div class="deal-summary">
          <div class="ds-left">
            <div class="ds-floor">{{ floorText }}CNY</div>
            <div class="ds-floor-label">当前地板价</div>
          </div>
          <div class="ds-right">
            <div class="ds-line">
              <span class="ds-label">今日成交量</span>
              <span class="ds-val">{{ tradeInfo.today_volume }}笔</span>
            </div>
            <div class="ds-line">
              <span class="ds-label">今日成交额</span>
              <span class="ds-val">{{ tradeInfo.today_amount }}元</span>
            </div>
          </div>
        </div>
        <div v-if="dealList.length" class="deal-list">
          <div v-for="(a, i) in dealList" :key="i" class="deal-row">
            <div class="dr-left">
              <div class="dr-code">#{{ a.collection_code }}/{{ a.total_num }}</div>
              <div class="dr-time">{{ a.time }}</div>
            </div>
            <div class="dr-price"><span class="dr-symbol">￥</span><span class="dr-num">{{ a.price }}</span></div>
          </div>
          <div class="list-end">已经到底了~</div>
        </div>
        <div v-else class="empty-box">
          <img class="empty-img" :src="emptySearch" alt="空" />
        </div>
      </template>
    </template>

    <!-- 相关公告 -->
    <template v-else>
      <div v-if="noticeList.length" class="notice-list">
        <div v-for="a in noticeList" :key="a.id" class="notice-row">
          <div class="nt-title">{{ a.title }}</div>
          <div class="nt-meta">
            <span class="nt-type">{{ a.affiche_type }}</span>
            <span class="nt-time">{{ fmtDate(a.createtime) }}</span>
          </div>
        </div>
        <div class="list-end">已经到底了~</div>
      </div>
      <div v-else class="empty-box">
        <img class="empty-img" :src="emptySearch" alt="空" />
      </div>
    </template>
    </div>

    <!-- 底部操作栏（原站实测：寄售有挂单 → 批量下单+快捷下单；寄售空/成交 → 无或快捷下单；
         求购 Tab → 求购按钮；委托 Tab → 委托按钮；成交 Tab → 无按钮） -->
    <div v-if="subTab !== '成交'" class="action">
      <template v-if="subTab === '寄售'">
        <div v-if="detail.batch_pay && sellList.length" class="act-btn act-batch" @click="goBatch">批量下单</div>
        <div class="act-btn act-flex" @click="goFastOrder">快捷下单</div>
      </template>
      <div v-else-if="subTab === '求购'" class="act-btn act-flex" @click="router.push('/pages/market/submitBegBuy')">求购</div>
      <div v-else-if="subTab === '委托'" class="act-btn act-flex" @click="router.push('/pages/market/submitEntrust')">委托</div>
    </div>

    <div v-if="toast" class="toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePullRefresh } from '@/composables/usePullRefresh'
import { usePageCacheStore } from '@/store/pageCache'
import {
  getMarketGoodsDetail,
  getMarketGoodsListByGoodsId,
  getTradingInformation,
  getBegBuyList,
  getPrepaymentListMain,
  getAfficheListBySearch,
} from '@/api'
import backWhite from '@/assets/images/common/back_white.png'
import rankLike from '@/assets/images/market/rank_like.png'
import rankUnlike from '@/assets/images/market/rank_unlike.png'
import iconLock from '@/assets/images/market/icon_lock.png'
import marketEmpty from '@/assets/images/market/market-empty.png'
import emptySearch from '@/assets/images/market/empty_search.png'

const route = useRoute()
const router = useRouter()

const mainTabs = ['挂单列表', '相关公告']
const subTabs = ['寄售', '求购', '委托', '成交']
const mainTab = ref('挂单列表')
const subTab = ref('寄售')

const detail = ref({})
const followed = ref(false) // 关注星标（本地态）
const sellList = ref([])
const loading = ref(true) // 首屏数据加载中：列表区显示骨架屏（对齐 iBox 挂单列表）
const begList = ref([])
const prepayList = ref([])
const dealList = ref([])
const tradeInfo = ref({})
const noticeList = ref([])
const toast = ref('')
let toastTimer = null

const floorText = computed(() => {
  const v = Number(tradeInfo.value.floor_price || 0)
  return v.toFixed(2)
})

/* 滚动导航（原站：bg 透明度 = scrollTop/200（>=200 全白），scrollTop>=120 显示藏品名） */
const scrollTop = ref(0)
const navBg = computed(() => {
  const o = Math.min(scrollTop.value / 200, 1)
  return `rgba(255, 255, 255, ${o})`
})
const navTitle = computed(() => (detail.value.name && scrollTop.value >= 120 ? detail.value.name : ''))
function onScroll() {
  scrollTop.value = window.scrollY || document.documentElement.scrollTop || 0
}

function showToast(text) {
  toast.value = text
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (toast.value = ''), 2000)
}

/** 寄售行点击（原站 mGoodsList toDetails：$u.route("/pages/market/detail", {id: 行id})） */
function goSellDetail(row) {
  router.push({ path: '/pages/market/detail', query: { id: row.id } })
}

/** 求购行点击（原站 toSell：product.is_has 为假时 toast「当前未持有该藏品」，
 *  否则跳 /pages/market/sellBegBuy 应求购买卖页） */
function goBeg(row) {
  if (!Number(detail.value.is_has)) {
    showToast('当前未持有该藏品')
    return
  }
  // 原站 toSell：持有该藏品 → 跳应求购买卖页
  router.push({ path: '/pages/market/sellBegBuy', query: { id: row.goods_id } })
}

function goFastOrder() {
  router.push({
    path: '/pages/market/fastOrder',
    query: { id: route.query.id, goodsType: route.query.goodsType || '2' },
  })
}

/** 批量下单（原站 goBatch：setStorageSync('marketProduct', product) 后进入 /pages/market/batchPay） */
function goBatch() {
  const p = {
    id: detail.value.id,
    name: detail.value.name,
    total_num: detail.value.total_num,
    flux: detail.value.flux,
    reprice_limit: detail.value.reprice_limit,
    listimg: detail.value.listimg,
    batch_pay: detail.value.batch_pay,
    batch_pay_num: detail.value.batch_pay_num,
  }
  localStorage.setItem('marketProduct', JSON.stringify(p))
  router.push('/pages/market/batchPay')
}

function fmtDate(ts) {
  const d = new Date(ts * 1000)
  const p = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`
}

async function loadDetail(silent = false) {
  const id = route.query.id
  const type = route.query.goodsType || '2'
  const cacheStore = usePageCacheStore()
  // 会话缓存：登录后首次进入本页显示骨架，之后再进入直接渲染缓存+后台静默刷新
  const cacheKey = `goodsDetail:${id}:${type}`
  const cached = silent ? cacheStore.get(cacheKey) : null
  const useCache = !!cached

  if (useCache) {
    detail.value = cached.detail
    sellList.value = cached.sellList
    noticeList.value = cached.noticeList
    begList.value = cached.begList
    prepayList.value = cached.prepayList
    tradeInfo.value = cached.tradeInfo
    dealList.value = cached.dealList
    loading.value = false
  } else {
    // 重置状态（原站每次导航为新页面实例）
    loading.value = true
    detail.value = {}
    sellList.value = []
    begList.value = []
    prepayList.value = []
    dealList.value = []
    tradeInfo.value = {}
    noticeList.value = []
    mainTab.value = '挂单列表'
    subTab.value = '寄售'
    scrollTop.value = 0
  }
  // 藏品详情（原站：id 不存在时 data 为空数组 → 页面显示「该藏品不存在」+ 已退市空态）
  const detailRes = await getMarketGoodsDetail(id, type)
  const d = detailRes.data
  if (Array.isArray(d) && d.length === 0) {
    showToast('该藏品不存在')
    return
  }
  detail.value = d
  // 相关公告（search=藏品名）
  const affRes = await getAfficheListBySearch(d.name)
  noticeList.value = affRes.data?.data || []
  // 寄售挂单
  const sellRes = await getMarketGoodsListByGoodsId(id, type)
  sellList.value = sellRes.data?.list || []
  if (!useCache) loading.value = false
  // 求购 / 委托（原站实测当前均为空）
  const begRes = await getBegBuyList(id, type)
  begList.value = begRes.data?.data || []
  const prepayRes = await getPrepaymentListMain(id, type)
  prepayList.value = prepayRes.data?.data || []
  // 成交记录 + 今日汇总
  const tradeRes = await getTradingInformation(id, 1)
  tradeInfo.value = tradeRes.data || {}
  dealList.value = tradeRes.data?.list || []
  // 成功加载后写入会话缓存：下次进入本页不重复加载
  cacheStore.set(cacheKey, {
    detail: detail.value,
    sellList: sellList.value,
    noticeList: noticeList.value,
    begList: begList.value,
    prepayList: prepayList.value,
    tradeInfo: tradeInfo.value,
    dealList: dealList.value,
  })
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  // silent：有会话缓存直接渲染+静默刷新；无缓存（登录后首次）走骨架
  loadDetail(true)
})

// 下拉刷新（原站 mescroll：藏品挂单列表可下拉重新加载；模糊背景层反向位移保持固定不动）
usePullRefresh(() => loadDetail(false), { top: 0, contentSelector: '.mgl-body', fixedSelector: '.circle-box' })

/* 同路由仅 query 变化时（vue-router 复用组件实例）重新加载，模拟原站新页面行为 */
watch(
  () => route.query.id,
  (nv) => {
    if (nv && route.path === '/pages/market/marketGoodsList') loadDetail(true)
  }
)

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<style scoped>
.mgl-page {
  min-height: 100vh;
  background: var(--t-bg-fff);
  padding-bottom: calc(70px + env(safe-area-inset-bottom));
  position: relative;
}

/* 主体内容容器：模糊背景层 .circle-box 相对本容器定位；下拉刷新时被整体下移 */
.mgl-body {
  position: relative;
  background: var(--t-bg-fff);
}

/* 顶部导航（原站 navbar fixed，初始透明；黑圆 34×34 白箭头 7.35×13） */
.nav-bar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 20;
  height: 44px;
}
.nav-back {
  position: absolute;
  top: 5px;
  left: 13px;
  width: 34px;
  height: 34px;
  background: rgb(16, 16, 16);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}
.back-ic {
  width: 7px;
  height: 13px;
}
.nav-page-title {
  width: 208px;
  margin: 0 auto;
  line-height: 44px;
  text-align: center;
  font-size: 17px;
  font-weight: 500;
  color: var(--t-fg-000);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 头图区（原站 .img_box：高 307px；白底圆角卡片 + 名字 + 发行/流通；模糊背景已独立到外层） */
.img-box {
  position: relative;
  z-index: 1;           /* 盖在模糊背景层之上 */
  height: 307px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
}
/* 模糊背景层（独立于 .img-box 之外）：下拉刷新时反向位移保持固定不动，对齐 iBPro。
   置于最底层，clip-path 裁掉 blur 溢出边界（原靠 .img-box 的 overflow:hidden）。
   渐隐用 mask 直接做在背景自身上 —— 下拉时随背景一起固定，底部始终柔滑渐隐、无硬边 */
.circle-box {
  position: absolute;
  left: 0;
  top: 0;
  z-index: 0;
  width: 100%;
  height: 355px;
  /* 对齐 iBPro 原站：cover 保持图片比例（非 100% 100% 拉伸，避免竖图被压扁变形）。
     Y 36.5%：底部多露出约 5px 原图内容（每 1% ≈ 3.4px 裁切偏移） */
  background-position: 50% 36.5%;
  background-size: cover;
  background-repeat: no-repeat;
  filter: blur(2px);
  clip-path: inset(0);
  transform: translateZ(0);
  /* 渐隐：215px 处开始渐透明，90%（319px）全透明收完 */
  -webkit-mask-image: linear-gradient(180deg, #000 60.5%, transparent 90%);
  mask-image: linear-gradient(180deg, #000 60.5%, transparent 90%);
}
/* 冲淡蒙层（对齐 iBPro 明度节奏：顶部冲淡少、图案较深，越往下越白，底部接近纯白）。
   伪元素随元素整体被 mask 渐隐，底部依旧柔滑无硬边 */
.circle-box::after {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    180deg,
    rgba(255, 255, 255, 0.3) 0%,
    rgba(255, 255, 255, 0.58) 40%,
    rgba(255, 255, 255, 0.88) 80%,
    #fff 100%
  );
}
/* 塞波岛 .pro_img 实测：112×112、border 5px 半透明白、圆角17、右下淡阴影 */
.img-card {
  position: relative;
  z-index: 2;
  width: 112px;
  height: 112px;
  border: 5px solid rgba(255, 255, 255, 0.5);
  border-radius: 17px;
  overflow: hidden;
  box-sizing: border-box;
  box-shadow: rgba(51, 51, 102, 0.1) 4px 4px 3px 0px;
}

/* 关注星标：头图右上角，与返回键同一水平线；未关注+深色头图 → 白色，其余原色 */
.nav-star {
  position: absolute;
  top: 10px;
  right: 16px;
  width: 24px;
  height: 24px;
  cursor: pointer;
  z-index: 2;
}

.nav-star-ic {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.nav-star-ic.on {
  filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.15));
}

.nav-star-ic.dark:not(.on) {
  filter: brightness(0) invert(1) drop-shadow(0 1px 2px rgba(0, 0, 0, 0.2));
}
.img-inner {
  display: block;
  width: 102px;
  height: 102px;
  object-fit: cover;
}
.goods-name {
  position: relative;
  z-index: 2;
  margin-top: 20px;
  font-size: 20px;
  font-weight: 700;
  color: var(--t-fg-000);
  font-family: 'SourceHanSansCN-Medium', 'PingFang SC', sans-serif;
}
.num-row {
  position: relative;
  z-index: 2;
  /* 对齐 iBPro 原站：hero-stats margin-top 0.375rem ≈ 6px（390 逻辑宽），名字与发行/流通行更紧凑 */
  margin-top: 6px;
  /* img-box 是 flex-end 底部对齐，发行行贴底；加 margin-bottom 把发行行单独往上顶 9px，
     名字/卡片因此回到原位（不被 margin 变化推着下移） */
  margin-bottom: 9px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.num-item {
  display: flex;
  align-items: center;
}
.num-label {
  font-size: 10px;
  color: rgb(82, 82, 82);
}
.num-val {
  font-size: 11px;
  color: var(--t-fg-000);
  font-weight: 500;
  margin: 0 4px;
}
.num-unit {
  font-size: 11px;
  color: var(--t-fg-000);
  font-weight: 500;
}
.num-divider {
  width: 1px;
  height: 11px;
  background: rgb(137, 137, 137);
  margin: 0 12px;
}

/* 主 Tab（原站 u-tabs：高 44、14px、选中黑/未选 #999、黄条 45×3、底边框 #D3D3D3） */
.main-tabs {
  display: flex;
  border-bottom: 1px solid rgb(211, 211, 211);
}
.mt-item {
  position: relative;
  height: 44px;
  display: flex;
  align-items: center;
  font-size: 14px;
  color: rgb(153, 153, 153);
  font-family: 'SourceHanSansCN-Medium', 'PingFang SC', sans-serif;
  padding: 0 16px;
}
.mt-item.on {
  color: rgb(0, 0, 0);
}
.mt-item.on::after {
  content: '';
  position: absolute;
  left: 16px;
  bottom: 0;
  width: 45px;
  height: 3px;
  background: #fcc843;
  border-radius: 1.5px;
}

/* 子 Tab（原站：pill 高 28 圆角 6 字号 13，选中灰底 #f6f6f6 黑字） */
.sub-tabs {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 12px;
  padding: 0 16px;
}
.st-item {
  height: 28px;
  padding: 0 11px;
  border-radius: 6px;
  font-size: 13px;
  color: #595959;
  display: flex;
  align-items: center;
}
.st-item.on {
  background: var(--t-bg-f6f6f6);
  color: var(--t-fg-000);
}

/* 寄售/求购/委托列表（原站行：padding 17px，分隔线 #f0f0f0） */
.sell-list {
  padding: 0 0;
}

/* ==== 骨架屏（iBox 同款：左方块 + 右两条横线，灰色呼吸闪烁） ==== */
.sk-list {
  padding: 8px 0;
}
.sk-row {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px 16px;
}
.sk-thumb {
  width: 56px;
  height: 56px;
  border-radius: 8px;
  flex-shrink: 0;
  background: #eef0f2;
  animation: sk-pulse 1.2s ease-in-out infinite;
}
.sk-lines {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.sk-line {
  height: 14px;
  border-radius: 7px;
  background: #eef0f2;
  animation: sk-pulse 1.2s ease-in-out infinite;
}
.sk-line.w60 { width: 60%; }
.sk-line.w40 { width: 40%; animation-delay: 0.15s; }
.sk-row:nth-child(2n) .sk-thumb { animation-delay: 0.1s; }
.sk-row:nth-child(2n) .sk-line { animation-delay: 0.25s; }
@keyframes sk-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}

.sell-row {
  display: flex;
  align-items: center;
  padding: 17px 16px;
  border-bottom: 1px solid var(--t-bd-f0f0f0);
}
.sr-left {
  flex: 1;
  min-width: 0;
}
.sr-name-row {
  display: flex;
  align-items: center;
}
.sr-name {
  color: var(--t-fg-1e1e1e);
  font-size: 14px;
}
.lock-tag {
  display: flex;
  align-items: center;
  margin-left: 6px;
  padding: 0 5px;
  height: 20px;
  background: #fbc82b;
  border-radius: 4px;
  font-size: 9px;
  color: var(--t-fg-000);
}
.lock-ic {
  width: 6px;
  height: 6px;
  margin-right: 4px;
}
.sr-code {
  margin-top: 12px;
  font-size: 12px;
  color: var(--t-fg-000);
  font-family: 'SourceHanSansCN-Medium', 'PingFang SC', sans-serif;
}
.beg-price {
  margin-left: 12px;
  color: var(--t-fg-1e1e1e);
  font-weight: 700;
}
.bp-symbol {
  font-size: 10px;
}
.bp-num {
  font-size: 14px;
}
.sr-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}
.sr-price-row {
  display: flex;
  align-items: center;
  color: var(--t-fg-000);
  font-family: 'SourceHanSansCN-Bold', 'PingFang SC', sans-serif;
  font-weight: 700;
}
.sp-symbol {
  font-size: 14px;
}
.sp-num {
  font-size: 19px;
  margin-left: 4px;
}
.sr-wallet-row {
  display: flex;
  align-items: center;
  margin-top: 6px;
}
.sw-label {
  font-weight: 400;
  font-size: 11px;
  color: #636363;
}
.sw-letter {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-left: 3px;
  font-size: 8px;
  color: #6c6b6b;
  width: 11px;
  height: 11px;
  background: #eeeeee;
  border-radius: 1.5px;
  font-weight: 700;
}
.sr-arrow {
  margin-left: 10px;
  flex-shrink: 0;
}

/* 成交汇总（原站：左地板价 17px 粗 + 标签 12px；右两行 标签 12px + 值 14px 粗） */
.deal-summary {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 16px;
}
.ds-floor {
  font-size: 16px;
  font-weight: 700;
  color: var(--t-fg-1e1e1e);
}
.ds-floor-label {
  margin-top: 6px;
  font-size: 12px;
  color: var(--t-fg-1e1e1e);
}
.ds-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}
.ds-line {
  display: flex;
  align-items: center;
}
.ds-line + .ds-line {
  margin-top: 6px;
}
.ds-label {
  font-size: 12px;
  color: var(--t-fg-1e1e1e);
  margin-right: 3px;
}
.ds-val {
  font-size: 14px;
  font-weight: 700;
  color: var(--t-fg-1e1e1e);
}

/* 成交记录行（原站：左 #code/总量 12px 粗 + 时间 10px；右 ￥价格 14px 粗） */
.deal-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 17px 16px;
  border-bottom: 1px solid var(--t-bd-f0f0f0);
}
.dr-code {
  font-size: 12px;
  font-weight: 700;
  color: var(--t-fg-1e1e1e);
}
.dr-time {
  margin-top: 8px;
  font-size: 10px;
  color: var(--t-fg-1e1e1e);
}
.dr-price {
  color: var(--t-fg-1e1e1e);
  font-weight: 700;
}
.dr-symbol {
  font-size: 14px;
}
.dr-num {
  font-size: 14px;
}

/* 相关公告（原站行：标题 15px 两行省略，下行类型 12px 左 / 时间 12px #adadb6 右） */
.notice-list {
  margin-top: 20px;
  padding: 0 16px;
}
.notice-row {
  display: flex;
  flex-direction: column;
  padding: 12px 0;
  margin-bottom: 4px;
}
.nt-title {
  font-size: 15px;
  font-weight: 400;
  color: var(--t-fg-161616);
  font-family: 'SourceHanSansCN-Medium', 'PingFang SC', sans-serif;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  text-overflow: ellipsis;
}
.nt-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 8px;
}
.nt-type {
  font-size: 12px;
  color: var(--t-fg-999);
}
.nt-time {
  font-size: 12px;
  color: #adadb6;
}

/* 列表到底提示（原站 mescroll upEmpty 文案） */
.list-end {
  padding: 12px 0;
  text-align: center;
  font-size: 12px;
  color: var(--t-fg-999);
}

/* 空态（原站：140×140 插图，ptb-40 居中） */
.empty-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 0;
}
.empty-img {
  width: 140px;
  height: 140px;
}

/* 底部操作栏（原站 .action：fixed bottom 7px+safe，plr 16；按钮黄底圆角 10） */
.action {
  position: fixed;
  left: 0;
  right: 0;
  bottom: calc(7px + env(safe-area-inset-bottom));
  z-index: 10;
  padding: 7px 16px;
  display: flex;
  align-items: center;
}
.act-btn {
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fbc72b;
  border-radius: 10px;
  color: var(--t-fg-000);
  font-size: 16px;
  font-weight: 600;
}
.act-flex {
  flex: 1;
}
.act-batch {
  width: 130px;
  margin-right: 6px;
  flex-shrink: 0;
}

/* Toast（与既有页面一致） */
.toast {
  position: fixed;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  background: rgba(0, 0, 0, 0.75);
  color: var(--t-fg-fff);
  font-size: 14px;
  padding: 10px 18px;
  border-radius: 8px;
  z-index: 999;
}
[data-theme="dark"] .mt-item.on { color: #ededed; }
</style>
