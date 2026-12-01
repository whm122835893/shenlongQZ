<template>
  <div class="st-page" @click="skip">
    <div class="st-skip" @click.stop="skip">跳过 <span>{{ countdown }}s</span></div>
    <div class="st-logo-wrap">
      <img class="st-logo" src="@/assets/images/logo/logo.png" alt="彪子文创" />
    </div>
    <div class="st-brand">彪子文创</div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const countdown = ref(3)
let timer = null
function skip() { router.replace('/pages/index/index') }
onMounted(() => {
  timer = setInterval(() => {
    countdown.value--
    if (countdown.value <= 0) { clearInterval(timer); skip() }
  }, 1000)
})
onUnmounted(() => clearInterval(timer))
</script>

<style scoped>
.st-page { min-height: 100vh; background: var(--t-bg-fff); position: relative; }
/* 原站实测：跳过胶囊 x=309 y=58 约75×28，logo x=137 y≈205 116×116，品牌底部 y≈730 */
.st-skip { position: absolute; right: 16px; top: 58px; height: 28px; padding: 0 14px; background: rgba(0,0,0,.28); color: var(--t-fg-fff); font-size: 12px; border-radius: 14px; display: flex; align-items: center; }
.st-logo-wrap { position: absolute; left: 0; right: 0; top: 206px; display: flex; justify-content: center; }
.st-logo { width: 120px; height: 120px; object-fit: cover; border-radius: 14px; }
.st-brand { position: absolute; left: 0; right: 0; bottom: 90px; text-align: center; font-size: 20px; font-weight: 700; color: var(--t-fg-000); }
</style>
