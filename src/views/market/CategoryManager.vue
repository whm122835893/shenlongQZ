<template>
  <div class="cm-page">
    <!-- 顶部导航：返回 + 分类 + 确认（原站实测 title=分类，右上角「确认」） -->
    <div class="cm-header">
      <div class="cm-back" @click="goBack">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
          <path d="M15 5 L8 12 L15 19" stroke="#333" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </div>
      <div class="cm-title">分类</div>
      <div class="cm-confirm" @click="onConfirm">确认</div>
    </div>

    <!-- 我的分类 -->
    <div class="cm-section">
      <div class="cm-sec-title">我的分类</div>
      <div class="cm-tags">
        <div
          v-for="s in mySeries"
          :key="s.id"
          class="cm-tag"
          :class="{ active: selectedIds.includes(s.id) }"
          @click="toggle(s.id)"
        >
          {{ s.name }}
        </div>
      </div>
    </div>

    <!-- 其他分类 -->
    <div class="cm-section">
      <div class="cm-sec-title">其他分类</div>
      <div class="cm-tags">
        <div
          v-for="s in otherSeries"
          :key="s.id"
          class="cm-tag"
          :class="{ active: selectedIds.includes(s.id) }"
          @click="toggle(s.id)"
        >
          {{ s.name }}
        </div>
      </div>
    </div>

    <div v-if="toast" class="cm-toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { MY_SERIES, OTHER_SERIES } from '@/mock/marketChainData.js'

const router = useRouter()
const toast = ref('')
const selectedIds = ref([])
const mySeries = MY_SERIES
const otherSeries = OTHER_SERIES

function toggle(id) {
  const i = selectedIds.value.indexOf(id)
  if (i >= 0) selectedIds.value.splice(i, 1)
  else selectedIds.value.push(id)
}

function onConfirm() {
  // 原站：确认后携带选中的分类返回市场页（本复刻仅演示交互）
  toast.value = '已确认'
  setTimeout(() => router.back(), 700)
}

function goBack() {
  router.back()
}
</script>

<style scoped>
.cm-page {
  min-height: 100vh;
  background: var(--t-bg-fff);
}
.cm-header {
  display: flex;
  align-items: center;
  height: 56px;
  padding: 0 16px;
  position: relative;
}
.cm-back {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.cm-title {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  font-size: 16px;
  font-weight: 600;
  color: var(--t-fg-111);
}
.cm-confirm {
  position: absolute;
  right: 16px;
  font-size: 14px;
  color: var(--t-fg-333);
}
.cm-section {
  padding: 16px;
}
.cm-sec-title {
  font-size: 13px;
  color: var(--t-fg-666);
  margin-bottom: 12px;
}
.cm-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.cm-tag {
  box-sizing: border-box;
  width: 110px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  background: var(--t-bg-f6f6f6);
  border-radius: 44px;
  font-size: 14px;
  color: var(--t-fg-333);
  cursor: pointer;
}
.cm-tag.active {
  background: #fff4d6;
  color: #b8860b;
  border: 1px solid #ffc833;
}
.cm-toast {
  position: fixed;
  bottom: 60px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.75);
  color: var(--t-fg-fff);
  padding: 10px 20px;
  border-radius: 6px;
  font-size: 14px;
}
</style>
