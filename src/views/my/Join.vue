<template>
  <div class="join-page">
    <div class="nav-bar">
      <div class="nav-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/market/search_back.png" alt="返回" />
      </div>
      <div class="nav-title">加入社群</div>
    </div>
    <!--
      原站实测：主体是一张来自 appConfig.service_image 的社群图
      （/uploads/20240921/6e9ea316ae78f677a7874deae68ce43b.jpg，OSS img.tuojinchuan.top）。
      该图在原站当前返回 404、页面主体空白；按「不臆造 / 对照原站」保持空白态。
      若图片后续恢复，可在此处 <img :src="serviceImage" />。
    -->
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
function goBack() { router.back() }
</script>

<style scoped>
.join-page { min-height: 100vh; background: var(--t-bg-fff); }
.nav-bar { position: relative; height: 44px; display: flex; align-items: center; justify-content: center; }
.nav-back { position: absolute; left: 16px; width: 26px; height: 44px; display: flex; align-items: center; }
.nav-back img { width: 10px; height: 18px; object-fit: contain; }
.nav-title { font-size: 16px; font-weight: 600; color: var(--t-fg-000); }
</style>
