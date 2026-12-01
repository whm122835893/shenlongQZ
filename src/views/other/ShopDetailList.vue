<template>
  <div class="sdl-page">
    <div class="sdl-nav">
      <div class="sdl-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/common/back_black.png" alt="返回" />
      </div>
      <div class="sdl-title">积分明细</div>
    </div>
    <div class="sdl-tabs">
      <div v-for="(t, i) in tabs" :key="t" class="sdl-tab" :class="{ on: i === active }" @click="active = i">
        {{ t }}
      </div>
    </div>
    <div class="sdl-empty">
      <img class="u-empty-light" src="@/assets/images/market/empty_box.png" alt="" />
        <img class="u-empty-dark" src="@/assets/images/home/search-empty.png" alt="" />
      <div class="u-empty-text">暂无数据</div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const tabs = ['全部', '积分获取', '积分消耗']
const active = ref(0)
function goBack() { router.back() }
</script>

<style scoped>
/* 原站实测：标题 y=15 17px 700；tab 全部 x=72 / 积分获取 x=167 / 积分消耗 x=276 y=65 14px，选中黄色下划线；空态箱 x=125 y=313 140x140，暂无数据 y=456 13px#999 */
.sdl-page { min-height: 100vh; background: var(--t-bg-fff); }
.sdl-nav { position: relative; height: 44px; display: flex; align-items: center; justify-content: center; }
.sdl-back { position: absolute; left: 13px; top: 15px; width: 8px; height: 14px; display: flex; align-items: center; }
.sdl-back img { width: 8px; height: 14px; object-fit: contain; }
.sdl-title { font-size: 17px; font-weight: 700; color: var(--t-fg-000); }
.sdl-tabs { display: flex; justify-content: space-around; padding: 12px 24px 0; }
.sdl-tab { position: relative; font-size: 14px; color: var(--t-fg-333); padding-bottom: 8px; }
.sdl-tab.on { color: var(--t-fg-000); font-weight: 600; }
.sdl-tab.on::after { content: ''; position: absolute; left: 50%; bottom: 0; transform: translateX(-50%); width: 20px; height: 2px; background: #fbc72b; border-radius: 2px; }
.sdl-empty { display: flex; flex-direction: column; align-items: center; padding-top: 160px; }
.sdl-empty img { width: 140px; height: 140px; object-fit: contain; }
.sdl-empty div { margin-top: 4px; font-size: 13px; color: var(--t-fg-999); }
</style>
