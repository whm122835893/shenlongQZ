<template>
  <div class="oi-page">
    <div class="nav-bar">
      <div class="nav-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/market/search_back.png" alt="返回" />
      </div>
      <div class="nav-title">{{ title }}</div>
    </div>
    <div v-if="toast" class="toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
const props = defineProps({ title: { type: String, default: '订单详情' }, emptyMsg: { type: String, default: '订单不存在' } })
const route = useRoute()
const router = useRouter()
const toast = ref('')
function goBack() { router.back() }
onMounted(() => {
  // 原站实测：无有效订单id时，接口返回订单不存在，页面仅显示标题 + toast
  if (route.query.id) {
    toast.value = props.emptyMsg
    setTimeout(() => (toast.value = ''), 2000)
  }
})
</script>

<style scoped>
.oi-page { min-height: 100vh; background: var(--t-bg-f7f7f9); }
.nav-bar { position: relative; height: 44px; display: flex; align-items: center; justify-content: center; background: var(--t-bg-f7f7f9); }
.nav-back { position: absolute; left: 16px; width: 26px; height: 44px; display: flex; align-items: center; }
.nav-back img { width: 10px; height: 18px; object-fit: contain; }
.nav-title { font-size: 17px; font-weight: 700; color: var(--t-fg-000); }
.toast { position: fixed; left: 50%; top: 50%; transform: translate(-50%, -50%); background: rgba(0,0,0,.35); color: var(--t-fg-fff); font-size: 13px; padding: 10px 20px; border-radius: 6px; z-index: 99; }
</style>
