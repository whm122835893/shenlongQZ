<template>
  <div class="mcr-page">
    <div class="mcr-back" @click="goBack"><img src="@/assets/images/rank/back_white.png" alt="返回" /></div>

    <div class="mcr-hero">
      <div class="mcr-hero-title">市值排行</div>
      <div class="mcr-en">MARKET CAP RANKING</div>
      <div class="mcr-sub">按流通市值排序 · 数据为演示示例</div>
    </div>

    <div class="mcr-top3">
      <div class="mcr-top-item" v-for="(it, i) in top3" :key="i">
        <img class="mcr-crown" :src="crowns[i]" alt="" />
        <img class="mcr-top-img" :src="it.image" :alt="it.name" />
        <div class="mcr-top-name">{{ it.name }}</div>
        <div class="mcr-top-cap">¥{{ formatCap(it.marketCap) }}</div>
      </div>
    </div>

    <div class="mcr-list">
      <div class="mcr-row" v-for="(it, i) in list" :key="i">
        <div class="mcr-rank" :class="{ medal: i + 3 < 3 }">
          <img v-if="i + 3 < 3" :src="medals[i + 3]" alt="" />
          <span v-else>{{ String(i + 4).padStart(2, '0') }}</span>
        </div>
        <img class="mcr-row-img" :src="it.image" :alt="it.name" />
        <div class="mcr-row-info">
          <div class="mcr-row-name">{{ it.name }}</div>
          <div class="mcr-row-meta">流通 {{ it.flux.toLocaleString() }} · ¥{{ it.price }}</div>
        </div>
        <div class="mcr-row-cap">¥{{ formatCap(it.marketCap) }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { MARKET_CAP_RANK } from '@/data/sampleData.js'
import crown1 from '@/assets/images/rank/rank_icon_2.png'
import crown2 from '@/assets/images/rank/rank_icon_1.png'
import crown3 from '@/assets/images/rank/rank_icon_3.png'
import medal1 from '@/assets/images/rank/rank_medal_2.png'
import medal2 from '@/assets/images/rank/rank_medal_1.png'
import medal3 from '@/assets/images/rank/rank_medal_3.png'

const router = useRouter()
const crowns = [crown1, crown2, crown3]
const medals = [medal1, medal2, medal3]
const top3 = MARKET_CAP_RANK.slice(0, 3)
const list = MARKET_CAP_RANK.slice(3)

function formatCap(n) {
  if (n >= 100000000) return (n / 100000000).toFixed(2) + '亿'
  if (n >= 10000) return (n / 10000).toFixed(2) + '万'
  return n.toLocaleString()
}
function goBack() { router.back() }
</script>

<style scoped>
.mcr-page { min-height: 100vh; background: linear-gradient(180deg, #0f2a2b 0%, #142628 25%, #1a2224 45%, #1c1f21 100%); padding-bottom: 20px; }
.mcr-back { position: absolute; left: 10px; top: 8px; z-index: 5; }
.mcr-back img { width: 8px; height: 14px; object-fit: contain; }
.mcr-hero { height: 180px; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; padding-bottom: 18px; }
.mcr-hero-title { font-size: 40px; font-weight: 700; line-height: 1.05; background: linear-gradient(180deg, #f8e5a0, #d4a63c); -webkit-background-clip: text; background-clip: text; color: transparent; letter-spacing: 4px; }
.mcr-en { font-size: 9px; color: #c9a24a; letter-spacing: 3px; margin-top: 8px; }
.mcr-sub { font-size: 10px; color: #8fa0a0; margin-top: 10px; }
.mcr-top3 { display: grid; grid-template-columns: repeat(3, 1fr); padding: 0 8px; }
.mcr-top-item { position: relative; display: flex; flex-direction: column; align-items: center; }
.mcr-top-item:nth-child(1) { margin-top: 26px; }
.mcr-top-item:nth-child(3) { margin-top: 36px; }
.mcr-crown { width: 36px; height: 28px; object-fit: contain; position: absolute; top: -22px; left: 50%; transform: translateX(-50%); }
.mcr-top-img { width: 100%; max-width: 120px; aspect-ratio: 1; object-fit: cover; border-radius: 6px; }
.mcr-top-name { font-size: 13px; color: #fff; margin-top: 12px; }
.mcr-top-cap { font-size: 12px; color: #d4a63c; margin-top: 6px; font-weight: 600; }
.mcr-list { margin: 24px 12px 0; background: rgba(255,255,255,.04); border-radius: 10px; overflow: hidden; }
.mcr-row { display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-bottom: 1px solid rgba(255,255,255,.06); }
.mcr-row:last-child { border-bottom: none; }
.mcr-rank { width: 24px; text-align: center; font-size: 13px; color: #8fa0a0; font-weight: 600; flex-shrink: 0; }
.mcr-rank img { width: 20px; height: 20px; object-fit: contain; }
.mcr-row-img { width: 44px; height: 44px; border-radius: 5px; object-fit: cover; flex-shrink: 0; }
.mcr-row-info { flex: 1; min-width: 0; }
.mcr-row-name { font-size: 13px; color: #fff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.mcr-row-meta { font-size: 10px; color: #8fa0a0; margin-top: 4px; }
.mcr-row-cap { font-size: 12px; color: #d4a63c; font-weight: 600; flex-shrink: 0; }
</style>
