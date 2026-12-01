<template>
  <div class="gr-page">
    <!-- 顶部导航（原站 title=赠送记录） -->
    <div class="gr-header">
      <div class="gr-back" @click="goBack">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
          <path d="M15 5 L8 12 L15 19" stroke="#333" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </div>
      <div class="gr-title">赠送记录</div>
    </div>

    <!-- 记录列表：灰底卡片，每行 编号/总量 + ￥ + 时间 -->
    <div class="gr-list">
      <div v-for="(r, i) in records" :key="i" class="gr-row">
        <div class="gr-row-code">#{{ r.code ?? r.collection_code }}/{{ r.total ?? r.total_num }}</div>
        <div class="gr-row-yen">￥</div>
        <div class="gr-row-time">{{ r.time }}</div>
      </div>
    </div>

    <div v-if="records.length === 0" class="gr-empty">暂无赠送记录</div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getGiftRecords } from '@/api'
import { GIFT_RECORDS } from '@/mock/marketChainData.js'

const router = useRouter()
const records = ref([])

onMounted(async () => {
  try {
    const res = await getGiftRecords()
    records.value = res?.data?.list || GIFT_RECORDS
  } catch (e) {
    records.value = GIFT_RECORDS
  }
})

function goBack() {
  router.back()
}
</script>

<style scoped>
.gr-page {
  min-height: 100vh;
  background: var(--t-bg-fff);
}
.gr-header {
  display: flex;
  align-items: center;
  height: 56px;
  padding: 0 16px;
  position: relative;
}
.gr-back {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.gr-title {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  font-size: 16px;
  font-weight: 600;
  color: var(--t-fg-111);
}
.gr-list {
  margin: 0 10px;
  background: var(--t-bg-f7f7f7);
  border-radius: 8px;
  padding: 8px 12px;
}
.gr-row {
  padding: 11px 0;
  border-bottom: 1px solid var(--t-bd-ececec);
  position: relative;
}
.gr-row:last-child {
  border-bottom: none;
}
.gr-row-code {
  font-size: 13px;
  color: var(--t-fg-111);
  font-weight: 600;
}
.gr-row-yen {
  position: absolute;
  right: 0;
  top: 11px;
  font-size: 13px;
  color: var(--t-fg-333);
}
.gr-row-time {
  font-size: 12px;
  color: var(--t-fg-999);
  margin-top: 5px;
}
.gr-empty {
  text-align: center;
  color: var(--t-fg-999);
  font-size: 14px;
  padding-top: 80px;
}
</style>
