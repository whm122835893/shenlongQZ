<template>
  <div class="lb-page">
    <!-- 顶部背景区（塞波岛 todayrank：顶部光斑背景图 + rgba(22,22,22,.6) 遮罩 + 黑底延续） -->
    <div class="lb-hero-wrap">
      <div class="lb-back" @click="goBack"><img :src="backImg" alt="返回" /></div>
      <img class="lb-title" :src="titleImg" alt="今日热榜" />
    </div>

    <!-- Top3（塞波岛 top_img：align-end 三列 122 宽，皇冠 + border-max 框 122×122 + 信息底图） -->
    <div class="lb-top3">
      <div
        v-for="(it, i) in top3"
        :key="i"
        class="lb-col"
        :class="'col-' + i"
      >
        <img class="lb-crown" :src="crownImgs[i]" alt="" />
        <div class="lb-frame">
          <img class="lb-frame-img" :src="it.img" :alt="it.name" />
        </div>
        <div class="lb-info" :style="{ backgroundImage: 'url(' + infoBgs[i] + ')' }">
          <div class="lb-name">{{ it.name }}</div>
          <div class="lb-desc">发行{{ it.total }}/流通{{ it.flux }}</div>
          <div class="lb-price-row">
            <div class="lb-price"><span>¥</span>{{ it.price }}</div>
            <svg class="lb-star" viewBox="0 0 24 24" width="20" height="20">
              <path d="M12 3.6 L14.4 9 L20.4 9.5 L16 13.5 L17.3 19.4 L12 16.4 L6.7 19.4 L8 13.5 L3.6 9.5 L9.6 9 Z" fill="none" stroke="#d8d8d8" stroke-width="1.5" stroke-linejoin="round" />
            </svg>
          </div>
        </div>
      </div>
    </div>

    <!-- 列表（塞波岛 bottom：从第 4 名起，行 h87 padding 10 15） -->
    <div class="lb-list">
      <div class="lb-row" v-for="(it, i) in list" :key="i">
        <div class="lb-rank">{{ i + 4 }}</div>
        <div class="lb-frame-min">
          <img class="lb-row-img" :src="it.img" :alt="it.name" />
        </div>
        <div class="lb-row-info">
          <div class="lb-name">{{ it.name }}</div>
          <div class="lb-desc">发行{{ it.total }}/流通{{ it.flux }}</div>
        </div>
        <svg class="lb-star-lg" viewBox="0 0 24 24" width="23" height="23">
          <path d="M12 3.6 L14.4 9 L20.4 9.5 L16 13.5 L17.3 19.4 L12 16.4 L6.7 19.4 L8 13.5 L3.6 9.5 L9.6 9 Z" fill="none" stroke="#d8d8d8" stroke-width="1.5" stroke-linejoin="round" />
        </svg>
        <div class="lb-price2"><span>¥</span>{{ it.price }}</div>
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
// 塞波岛 todayrank 切图素材
import backImg from '@/assets/images/rank/sibo/back.png'
import titleImg from '@/assets/images/rank/sibo/title.png'
import crownFirst from '@/assets/images/rank/sibo/first-icon.png'
import crownSecond from '@/assets/images/rank/sibo/second-icon.png'
import crownThird from '@/assets/images/rank/sibo/third-icon.png'
import bgFirst from '@/assets/images/rank/sibo/first.png'
import bgSecond from '@/assets/images/rank/sibo/second.png'
import bgThird from '@/assets/images/rank/sibo/third.png'

const router = useRouter()
// 显示位 [第2名, 第1名, 第3名]，皇冠/底图一一对应
const crownImgs = [crownSecond, crownFirst, crownThird]
const infoBgs = [bgSecond, bgFirst, bgThird]
const top3 = [
  { name: '子鼠', total: 100000, flux: 53018, price: '25', img: baozhu },
  { name: '巳蛇', total: 300000, flux: 178456, price: '5', img: longzhilei },
  { name: '戌狗', total: 50000, flux: 50000, price: '10', img: nvda },
]
// 塞波岛列表从第 4 名开始（Top3 单独展示）
const allList = [
  { name: '巳蛇', total: 300000, flux: 178456, price: '5', img: longzhilei },
  { name: '子鼠', total: 100000, flux: 53018, price: '25', img: baozhu },
  { name: '戌狗', total: 50000, flux: 50000, price: '10', img: nvda },
  { name: '亥猪', total: 50000, flux: 20569, price: '128', img: xiaoxiaoshenlong },
  { name: '午马', total: 4000, flux: 200, price: '600', img: yifeichongtian },
  { name: '酉鸡', total: 6666, flux: 6666, price: '350', img: fenghuang },
  { name: '游龙', total: 6000, flux: 4224, price: '258', img: youlong },
  { name: '酉鸡', total: 11000, flux: 250, price: '1200', img: zhuque },
  { name: '辰龙', total: 2132, flux: 1800, price: '2000', img: jinlongxianshi },
  { name: '戌狗', total: 600, flux: 600, price: '1000', img: shenwangzhousi },
  { name: '丑牛', total: 1146, flux: 799, price: '1000', img: niuqichongtian },
  { name: '午马', total: 500, flux: 500, price: '6000', img: feilongzaitian },
]
const list = allList.slice(3)
function goBack() { router.back() }
</script>

<style scoped>
/* ==== 以下样式值均取自塞波岛 todayrank 页 DOM 实测 ==== */
/* 页面下半（Top3 框底 y323 以下）整块 #444（塞波岛 .bottom 实测 rgb(68,68,68)） */
.lb-page {
  min-height: 100vh;
  background: #444;
  padding-bottom: 20px;
}

/* 顶部：黑底光斑区覆盖 0-323（到 Top3 框底），渐变底部接入 #444 */
.lb-hero-wrap {
  position: relative;
  height: 323px;
  background: linear-gradient(180deg, rgba(15, 15, 15, 0.55) 0%, rgba(8, 8, 8, 0.92) 55%, #444 96%);
  overflow: hidden;
}

.lb-hero-wrap::before {
  content: '';
  position: absolute;
  inset: -40px;
  background: url('@/assets/images/rank/sibo/rank_topbg.png') center / cover no-repeat;
  filter: blur(28px);
  opacity: 0.55;
}

/* 返回按钮：32×32 圆形 #1F1F1F */
.lb-back {
  position: absolute;
  left: 15px;
  top: 12px;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #1f1f1f;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.lb-back img {
  width: 16px;
  height: 16px;
  object-fit: contain;
}

/* 标题切图 237×75 居中（塞波岛等效 y33 起） */
.lb-title {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  top: 30px;
  width: 237px;
  height: 75px;
  object-fit: contain;
}

/* Top3：三列 122 宽 align-end（塞波岛 Top3 顶 y180 = 标题图底下方 72px） */
.lb-top3 {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  padding: 0 2px;
  margin-top: -143px;
  position: relative;
  z-index: 1;
}

.lb-col {
  width: 122px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.lb-crown {
  width: 28px;
  height: 21px;
  object-fit: contain;
}

/* 卡片框：border-max 122×122，内图 116×116 圆角12 */
.lb-frame {
  width: 122px;
  height: 122px;
  background: url('@/assets/images/rank/sibo/border-max.png') center / 100% 100% no-repeat;
  display: flex;
  align-items: center;
  justify-content: center;
}

.lb-frame-img {
  width: 116px;
  height: 116px;
  border-radius: 12px;
  object-fit: cover;
}

/* 信息底图：高度按塞波岛 DOM 锁定（2列114 / 1列147 / 3列104），上移 7px 叠进框后（塞波岛 info 顶 = 框底 - 7，消缝） */
.lb-info {
  width: 122px;
  background-size: 100% 100%;
  background-repeat: no-repeat;
  margin-top: -7px;
  padding: 10px 10px 0;
  box-sizing: border-box;
}

.col-0 .lb-info { height: 114px; }
.col-1 .lb-info { height: 147px; }
.col-2 .lb-info { height: 104px; }

.lb-name {
  font-size: 15px;
  line-height: 25px;
  font-weight: 700;
  color: var(--t-fg-fff);
}

/* 发行/流通：10px 两行 h32（塞波岛 collection-desc），完整显示不截断 */
.lb-desc {
  font-size: 10px;
  line-height: 16px;
  font-weight: 500;
  color: #d8d8d8;
  height: 32px;
}

/* 价格行固定 = info顶+67（padding10 + name25 + desc32），与塞波岛一致 */
.lb-price-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.lb-price {
  font-size: 13px;
  font-weight: 700;
  color: var(--t-fg-fff);
}

.lb-price span {
  font-size: 9px;
  margin-right: 1px;
}

/* 列表：首行 y502（塞波岛实测），Top3 底 463 + 间距 39；行 h87 padding 10 15 */
.lb-list {
  margin-top: 39px;
  padding: 0;
  position: relative;
  z-index: 1;
}

.lb-row {
  display: flex;
  align-items: center;
  height: 87px;
  padding: 10px 15px;
  box-sizing: border-box;
}

.lb-rank {
  font-size: 20px;
  font-weight: 700;
  color: #9f9f9f;
  margin-right: 15px;
  flex-shrink: 0;
  min-width: 12px;
}

/* 列表框：border-min 60×60，内图 57×57 圆角12 */
.lb-frame-min {
  width: 60px;
  height: 60px;
  padding: 1px;
  box-sizing: border-box;
  background: url('@/assets/images/rank/sibo/border-min.png') center / 100% 100% no-repeat;
  margin-right: 15px;
  flex-shrink: 0;
}

.lb-row-img {
  width: 57px;
  height: 57px;
  border-radius: 12px;
  object-fit: cover;
  display: block;
}

.lb-row-info {
  flex: 1;
  min-width: 0;
}

/* 列表行内 desc 单行（Top3 的两行 h32 只用于信息卡） */
.lb-row-info .lb-desc {
  height: auto;
  margin-top: 4px;
}

.lb-star-lg {
  flex-shrink: 0;
  margin-right: 15px;
}

/* 列表价格：¥ 12px + 数字 20px/700（塞波岛「¥ 40」规格） */
.lb-price2 {
  font-size: 20px;
  font-weight: 700;
  color: var(--t-fg-fff);
  flex-shrink: 0;
}

.lb-price2 span {
  font-size: 12px;
  margin-right: 6px;
}
</style>
