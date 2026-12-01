<template>
  <div class="cs-page">
    <div class="cs-header">
      <div class="cs-back" @click="goBack">
        <img src="@/assets/images/rank/back_white.png" alt="返回" />
      </div>
      <input class="cs-input" v-model="keyword" placeholder="搜索内容" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const keyword = ref('')
function goBack() { router.back() }
</script>

<style scoped>
.cs-page { min-height: 100vh; background: var(--t-bg-fff); }
/* 原站实测：返回图为白色箭头(白底不可见)，搜索图标为未加载的图标字体(不可见)，
   输入框 x=56 y=70.5 306×24，占位文字 14px */
.cs-header { display: flex; align-items: flex-start; height: 90px; padding: 62px 16px 0 28px; }
.cs-back { width: 20px; height: 24px; display: flex; align-items: center; }
.cs-back img { width: 8px; height: 14px; object-fit: contain; }
.cs-input { flex: 1; height: 24px; border: none; outline: none; font-size: 14px; color: var(--t-fg-333); background: transparent; }
.cs-input::placeholder { color: var(--t-fg-c8c8c8); }
</style>
