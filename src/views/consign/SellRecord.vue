<template>
  <div class="sr-page">
    <div class="nav-bar">
      <div class="nav-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/market/search_back.png" alt="返回" />
      </div>
      <div class="nav-title">售出记录</div>
    </div>

    <!-- 汇总条：累计售出金额 -->
    <div class="sr-summary" v-if="rows.length">
      <span class="sr-summary-label">累计售出</span>
      <span class="sr-summary-price">¥ {{ totalPrice }}</span>
    </div>

    <!-- 记录列表（左图右文 + 成交价，风格与资产列表/寄售列表统一） -->
    <div class="sr-list" v-if="rows.length">
      <div v-for="row in rows" :key="row.id" class="sr-row">
        <img class="sr-img" :src="row.goods_cover_image" :alt="row.goods_name" />
        <div class="sr-info">
          <div class="sr-name">{{ row.goods_name }}</div>
          <div class="sr-code">订单号 {{ maskSn(row.order_sn) }}</div>
          <div class="sr-time">{{ fmtTime(row.createtime) }}</div>
        </div>
        <div class="sr-right">
          <div class="sr-price">¥ {{ row.price }}</div>
          <div class="sr-status">已售出</div>
        </div>
      </div>
      <div class="sr-end">已经到底了~</div>
    </div>

    <!-- 空态（与我的寄售页同款） -->
    <div v-else class="sr-empty">
      <img class="u-empty-light" src="@/assets/images/market/empty_box.png" alt="" />
      <img class="u-empty-dark" src="@/assets/images/home/search-empty.png" alt="" />
      <div class="sr-empty-text u-empty-text">目前没有任何数据</div>
    </div>

    <div v-if="toast" class="toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { usePullRefresh } from '@/composables/usePullRefresh'
import { getSellRecords } from '@/api/index.js'

const router = useRouter()
const rows = ref([])
const totalPrice = ref('0.00')
const toast = ref('')
let toastTimer = null

function showToast(text) {
  toast.value = text
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (toast.value = ''), 2000)
}

async function loadList() {
  const res = await getSellRecords()
  if (res.code === 1) {
    rows.value = res.data.list?.data || []
    totalPrice.value = res.data.total_price || '0.00'
  } else {
    showToast(res.msg || '加载失败')
  }
}
loadList()

// 下拉刷新（与列表类页面统一）
usePullRefresh(loadList)

function goBack() {
  router.back()
}

/** 订单号脱敏：与原站订单展示一致（中段 4 位打星） */
function maskSn(sn) {
  const s = String(sn)
  if (s.length <= 8) return s
  return s.slice(0, 5) + '****' + s.slice(-5)
}

function fmtTime(ts) {
  if (!ts) return ''
  const d = new Date(ts * 1000)
  const p = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`
}
</script>

<style scoped>
.sr-page { min-height: 100vh; box-sizing: border-box; background: var(--t-bg-fff); padding-top: env(safe-area-inset-top); padding-bottom: 31px; }
.nav-bar { position: relative; height: 44px; display: flex; align-items: center; justify-content: center; }
.nav-back { position: absolute; left: 13px; width: 26px; height: 44px; display: flex; align-items: center; cursor: pointer; }
.nav-back img { width: 8px; height: 14px; object-fit: contain; }
.nav-title { font-size: 17px; font-weight: 700; color: var(--t-fg-000); }

/* 汇总条 */
.sr-summary {
  margin: 8px 16px 0;
  height: 44px;
  border-radius: 10px;
  background: #f5f5f7;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 14px;
}
[data-theme='dark'] .sr-summary { background: rgba(255, 255, 255, 0.08); }
.sr-summary-label { font-size: 13px; color: #8a8a8a; }
.sr-summary-price { font-size: 16px; font-weight: 700; color: var(--t-fg-161616); }

/* 列表 */
.sr-list { padding: 6px 16px 0; }
.sr-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 0;
  border-bottom: 1px solid #f0f0f0;
}
[data-theme='dark'] .sr-row { border-bottom-color: rgba(255, 255, 255, 0.08); }
.sr-img { width: 52px; height: 52px; border-radius: 6px; object-fit: cover; flex: 0 0 52px; background: var(--t-bg-f5f5f5); }
.sr-info { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px; }
.sr-name { font-size: 14px; font-weight: 500; color: var(--t-fg-323232); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.sr-code { font-size: 11px; color: #a4a4a4; }
.sr-time { font-size: 11px; color: #a4a4a4; }
.sr-right { display: flex; flex-direction: column; align-items: flex-end; gap: 6px; }
.sr-price { font-size: 14px; font-weight: 600; color: var(--t-fg-323232); }
.sr-status {
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 10px;
  background: rgba(252, 200, 67, 0.18);
  color: #b8860b;
}
.sr-end { text-align: center; font-size: 12px; color: var(--t-fg-c0c4cc); padding: 16px 0 4px; }

/* 空态（与我的寄售页同款实测值） */
.sr-empty { display: flex; flex-direction: column; align-items: center; padding-top: 104px; }
.sr-empty-text { font-size: 13px; color: var(--t-fg-999); margin-top: 3px; }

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
