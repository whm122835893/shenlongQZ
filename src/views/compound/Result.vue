<template>
  <div class="cp-page">
    <div class="nav-bar nav-dark">
      <div class="nav-back" @click="goBack">
        <img src="@/assets/images/rank/back_white.png" alt="返回" />
      </div>
      <div class="nav-title">合成结果</div>
    </div>

    <div class="cp-result-card">
      <div class="cp-r-title">合成成功</div>
      <img class="cp-r-box" :src="resultImage" alt="成功" />
      <div class="cp-r-name">{{ resultName }}</div>
    </div>
    <div class="cp-r-bar"></div>

    <div class="cp-bottom">
      <div class="cp-btn" @click="goCollection">我的藏品</div>
      <div class="cp-btn" @click="goAgain">再合一次</div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { getSynthesisRecordInfo } from '@/api/index.js'
import defaultBox from '@/assets/images/compound/result-box.png'

const router = useRouter()
const route = useRoute()
const resultImage = ref(defaultBox)
const resultName = ref('彪子文创')

onMounted(async () => {
  const id = route.query.id
  if (!id) return
  const res = await getSynthesisRecordInfo(id)
  if (res.code === 1 && res.data) {
    if (res.data.image) resultImage.value = res.data.image
    resultName.value = res.data.result_name || res.data.title || '彪子文创'
  }
})
function goBack() { router.back() }
function goCollection() { router.push('/pages/myCollection/myCollection') }
function goAgain() { router.back() }
</script>

<style scoped>
.cp-page { min-height: 100vh; background: #000; }
.nav-bar { position: relative; height: 44px; display: flex; align-items: center; justify-content: center; }
.nav-back { position: absolute; left: 16px; width: 26px; height: 44px; display: flex; align-items: center; }
.nav-back img { width: 10px; height: 18px; object-fit: contain; }
.nav-title { font-size: 17px; font-weight: 700; color: var(--t-fg-000); }
.nav-dark .nav-title { color: var(--t-fg-fff); font-size: 12px; }
/* 原站实测：卡片 x=16 y≈58 w=358 h≈390，标题 y=62 18px，成功图 x=60 y=136 270×268，名称 y=408 */
.cp-result-card { position: relative; width: 358px; height: 390px; margin: 8px auto 0; background: linear-gradient(180deg, #f4f7ff 0%, var(--t-bg-fff) 45%, var(--t-bg-fff) 100%); border-radius: 12px; overflow: hidden; }
.cp-r-title { font-size: 18px; font-weight: 400; color: var(--t-fg-4a4a4a); text-align: center; margin-top: 10px; }
.cp-r-box { width: 270px; height: 268px; display: block; margin: 48px auto 0; object-fit: contain; }
.cp-r-name { width: 151px; height: 30px; margin: 4px auto 0; background: var(--t-bg-f1f0f0); border-radius: 4px; font-size: 15px; color: var(--t-fg-4a4a4a); display: flex; align-items: center; justify-content: center; }
.cp-r-bar { width: 358px; height: 30px; margin: 48px auto 0; background: var(--t-bg-f1f0f0); border-radius: 8px; }
.cp-bottom { position: fixed; left: 0; right: 0; bottom: 0; padding: 10px 20px 24px; background: #000; display: flex; gap: 12px; }
.cp-btn { height: 47px; flex: 1; background: #fbc72b; color: var(--t-fg-000); font-size: 15px; font-weight: 600; border-radius: 10px; display: flex; align-items: center; justify-content: center; }
</style>
