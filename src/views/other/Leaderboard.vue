<template>
  <div class="lb-page">
    <div class="lb-back" @click="goBack"><img src="@/assets/images/rank/back_white.png" alt="返回" /></div>

    <div class="lb-hero">
      <div class="lb-wheat left">❧</div>
      <div class="lb-hero-title">今日<br/>热榜</div>
      <div class="lb-en">POPULAR LIST</div>
      <div class="lb-wheat right">❧</div>
    </div>

    <div class="lb-top3">
      <div class="lb-top-item" v-for="(it, i) in top3" :key="i">
        <img class="lb-crown" :src="crowns[i]" alt="" />
        <img class="lb-top-img" :src="it.img" :alt="it.name" />
        <div class="lb-top-name">{{ it.name }}</div>
        <div class="lb-top-meta">发行{{ it.total }}/流通{{ it.flux }}</div>
        <div class="lb-top-price"><span>¥</span>{{ it.price }}</div>
      </div>
    </div>

    <div class="lb-bignum">2&nbsp;&nbsp;1&nbsp;&nbsp;3</div>

    <div class="lb-list">
      <div class="lb-row" v-for="(it, i) in list" :key="i">
        <div class="lb-rank" :class="{ medal: i < 3 }">
          <img v-if="i < 3" :src="medals[i]" alt="" />
          <span v-else>{{ String(i + 1).padStart(2, '0') }}</span>
        </div>
        <img class="lb-row-img" :src="it.img" :alt="it.name" />
        <div class="lb-row-info">
          <div class="lb-row-name">{{ it.name }}</div>
          <div class="lb-row-meta">发行{{ it.total }}/流通{{ it.flux }}</div>
        </div>
        <img class="lb-like" src="@/assets/images/rank/rank_unlike.png" alt="" />
        <div class="lb-row-price">¥{{ it.price }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import baozhu from '@/assets/images/rank/baozhu.jpg'
import longzhilei from '@/assets/images/rank/longzhilei.jpg'
import nvda from '@/assets/images/rank/nvda.jpg'
import xiaoxiaoshenlong from '@/assets/images/rank/xiaoxiaoshenlong.jpg'
import yifeichongtian from '@/assets/images/rank/yifeichongtian.jpg'
import fenghuang from '@/assets/images/rank/fenghuang.jpg'
import youlong from '@/assets/images/rank/youlong.jpg'
import zhuque from '@/assets/images/rank/zhuque.jpg'
import jinlongxianshi from '@/assets/images/rank/jinlongxianshi.jpg'
import shenwangzhousi from '@/assets/images/rank/shenwangzhousi.jpg'
import niuqichongtian from '@/assets/images/rank/niuqichongtian.jpg'
import feilongzaitian from '@/assets/images/rank/feilongzaitian.jpg'
import crown1 from '@/assets/images/rank/rank_icon_2.png'
import crown2 from '@/assets/images/rank/rank_icon_1.png'
import crown3 from '@/assets/images/rank/rank_icon_3.png'
import medal1 from '@/assets/images/rank/rank_medal_2.png'
import medal2 from '@/assets/images/rank/rank_medal_1.png'
import medal3 from '@/assets/images/rank/rank_medal_3.png'

const router = useRouter()
const crowns = [crown1, crown2, crown3]
const medals = [medal1, medal2, medal3]
const top3 = [
  { name: '子鼠', total: 100000, flux: 53018, price: '25', img: baozhu },
  { name: '巳蛇', total: 300000, flux: 178456, price: '5', img: longzhilei },
  { name: '戌狗', total: 50000, flux: 50000, price: '10', img: nvda },
]
const list = [
  { name: '巳蛇', total: 300000, flux: 178456, price: '5', img: longzhilei },
  { name: '子鼠', total: 100000, flux: 53018, price: '25', img: baozhu },
  { name: '戌狗', total: 50000, flux: 50000, price: '10', img: nvda },
  { name: '亥猪', total: 50000, flux: 20569, price: '128.00', img: xiaoxiaoshenlong },
  { name: '午马', total: 4000, flux: 200, price: '600.00', img: yifeichongtian },
  { name: '酉鸡', total: 6666, flux: 6666, price: '350.00', img: fenghuang },
  { name: '游龙', total: 6000, flux: 4224, price: '258.00', img: youlong },
  { name: '酉鸡', total: 11000, flux: 250, price: '1200.00', img: zhuque },
  { name: '辰龙', total: 2132, flux: 1800, price: '2000.00', img: jinlongxianshi },
  { name: '戌狗', total: 600, flux: 600, price: '1000.00', img: shenwangzhousi },
  { name: '丑牛', total: 1146, flux: 799, price: '1000.00', img: niuqichongtian },
  { name: '午马', total: 500, flux: 500, price: '6000.00', img: feilongzaitian },
]
function goBack() { router.back() }
</script>

<style scoped>
.lb-page { min-height: 100vh; background: linear-gradient(180deg, #0f2a2b 0%, #142628 25%, #1a2224 45%, #1c1f21 100%); padding-bottom: 20px; }
.lb-back { position: absolute; left: 10px; top: 8px; z-index: 5; }
.lb-back img { width: 8px; height: 14px; object-fit: contain; }
/* 原站实测：hero 标题区 y≈50-160 */
.lb-hero { position: relative; height: 240px; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; padding-bottom: 20px; }
.lb-hero-title { font-size: 44px; font-weight: 700; line-height: 1.05; background: linear-gradient(180deg, #f8e5a0, #d4a63c); -webkit-background-clip: text; background-clip: text; color: transparent; text-align: center; letter-spacing: 4px; }
.lb-en { font-size: 9px; color: #c9a24a; letter-spacing: 3px; margin-top: 6px; }
.lb-wheat { position: absolute; bottom: 46px; font-size: 60px; color: #d4a63c; opacity: .85; }
.lb-wheat.left { left: 44px; transform: scaleX(-1); }
.lb-wheat.right { right: 44px; }
/* 原站实测：三图 x=0/130/260、y错落 301/275/311、130×130；文字 y≈424-528 */
.lb-top3 { display: grid; grid-template-columns: repeat(3, 130px); padding: 0; }
.lb-top-item { position: relative; width: 130px; display: flex; flex-direction: column; align-items: center; }
.lb-top-item:nth-child(1) { margin-top: 26px; }
.lb-top-item:nth-child(3) { margin-top: 36px; }
.lb-crown { width: 36px; height: 28px; object-fit: contain; position: absolute; top: -22px; left: 50%; transform: translateX(-50%); }
.lb-top-img { width: 130px; height: 130px; object-fit: cover; }
.lb-top-name { font-size: 14px; color: var(--t-fg-fff); margin-top: 16px; }
.lb-top-meta { font-size: 10px; color: #bababa; margin-top: 6px; }
.lb-top-price { font-size: 12px; color: var(--t-fg-fff); margin-top: 8px; }
.lb-top-price span { font-size: 10px; }
.lb-bignum { text-align: center; font-size: 110px; font-weight: 700; color: rgba(255,255,255,.08); letter-spacing: 14px; margin: 6px 0 -6px; }
/* 原站实测：列表图 x=67 56×56、行距79、名称 y=614 14px粗、价格17px */
.lb-list { padding: 8px 16px 0; }
.lb-row { display: flex; align-items: center; height: 79px; }
.lb-rank { width: 60px; font-size: 20px; font-weight: 700; color: var(--t-fg-888); text-align: center; flex-shrink: 0; }
.lb-rank img { width: 31px; height: 26px; object-fit: contain; }
.lb-row-img { width: 56px; height: 56px; border-radius: 6px; object-fit: cover; }
.lb-row-info { flex: 1; margin-left: 8px; }
.lb-row-name { font-size: 14px; color: var(--t-fg-fff); font-weight: 700; }
.lb-row-meta { font-size: 10px; color: #bdbdbd; margin-top: 5px; }
.lb-like { width: 18px; height: 18px; object-fit: contain; margin-right: 12px; opacity: .6; }
.lb-row-price { font-size: 17px; color: var(--t-fg-fff); width: 60px; text-align: right; }
</style>
