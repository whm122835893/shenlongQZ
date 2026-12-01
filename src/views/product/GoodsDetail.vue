<template>
  <div class="gd-page">
    <!-- 顶部返回 -->
    <div class="nav-back" @click="router.back()">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
    </div>

    <!-- 展厅（全部使用原站真实图片资源：背景/相框/展台） -->
    <div class="show-room">
      <div class="frame">
        <div class="frame-inner"></div>
        <img class="frame-img" :src="goods.main_image" :alt="goods.name" />
      </div>
      <div class="pedestal"></div>
      <div class="gd-name">{{ goods.name }}</div>
      <div class="limit-line">
        <span class="limit-tag">限量</span>
        <span class="limit-num">{{ goods.total_num }}份</span>
      </div>
      <div class="sec-tabs">
        <span
          v-for="t in secTabs"
          :key="t"
          class="sec-tab"
          :class="{ on: secTab === t }"
          @click="secTab = t"
        >{{ t }}</span>
      </div>
    </div>

    <!-- 藏品信息面板（白卡 + 原站图标资源） -->
    <div v-show="secTab === '藏品信息'" class="info-panel">
      <div class="info-card">
        <div class="info-row">
          <div class="info-label">
            <div>
              <div class="info-cn">创作者</div>
              <div class="info-en">ARTIST</div>
            </div>
          </div>
          <div class="info-val">
            <img class="val-avatar" :src="creatorAvatar" alt="创作者" />
            <span class="val-name">{{ goods.publisher?.name }}</span>
          </div>
        </div>
      </div>
      <div class="info-card">
        <div class="info-row">
          <div class="info-label">
            <div>
              <div class="info-cn">拥有者</div>
              <div class="info-en">OWNER</div>
            </div>
          </div>
          <div class="info-val">
            <img class="val-avatar" :src="creatorAvatar" alt="拥有者" />
            <span class="val-name">{{ goods.publisher?.name }}</span>
          </div>
        </div>
      </div>

      <div class="story-head">
        <img class="story-icon" :src="iconStory" alt="" />
        <div>
          <div class="info-cn">藏品故事</div>
          <div class="info-en">STORY</div>
        </div>
      </div>
      <div class="story-img-box">
        <img class="story-img" :src="goods.main_image" :alt="goods.name" />
      </div>

      <div class="story-head">
        <img class="story-icon" :src="iconStory" alt="" />
        <div>
          <div class="info-cn">藏品须知</div>
          <div class="info-en">NOTICE</div>
        </div>
      </div>
      <div class="notice-text">
        为更好服务平台的各位用户，特此公告数字藏品的二次交易细则。鉴于不同属性的数字艺术的二次交易细则各不相同，请各位用户务必仔细阅读并同意相关规则后进行相应操作，以免造成不必要的损失1.依照我国法律要求，特定条件下的数字藏品的二次交易不支持任何形式的变相炒作，我们坚决反对数字藏品炒作、场外交易、欺诈，或以任何其他非法、侵权方式使用的违规行为，请大家注意甄别上述涉嫌网络欺诈的行为及其相关风险。2.数字藏品为虚拟数字商品，仅限18周岁以上，60周岁以下且实名认证的中国大陆用户购买。3.本商品一经售出不支持退货。
      </div>
    </div>

    <!-- 相关公告面板（空态，与原站一致） -->
    <div v-show="secTab === '相关公告'" class="empty-notice">暂无相关公告</div>

    <!-- 价格栏（原站实测：fixed 白底，高 77px，左价格右按钮） -->
    <div class="gd-footer">
      <div class="gd-price">
        <span class="price-symbol">¥</span><span class="price-num">{{ goods.price }}</span>
      </div>
      <button class="buy-btn" :disabled="goods.soldout === 1" @click="onBuy">立即抢购</button>
    </div>

    <div v-if="toast" class="toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getProductDetail } from '@/api'
import { checkEntitlement } from '@/utils/drawEntitlement'
import iconStory from '@/assets/images/product/market_logo_icon.png'
import publisherLogo from '@/assets/images/product/publisher_logo.png'
import creatorAvatar from '@/assets/images/product/creator_avatar.png'

const route = useRoute()
const router = useRouter()
const goods = ref({})
const secTabs = ['藏品信息', '相关公告']
const secTab = ref('藏品信息')
const toast = ref('')
let toastTimer = null

function showToast(text) {
  toast.value = text
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (toast.value = ''), 2000)
}

onMounted(async () => {
  const res = await getProductDetail(route.query.id, route.query.batch_id)
  if (res.code === 1) goods.value = res.data
})

function onBuy() {
  // 抽签专属首发购权益校验：未中签/权益关闭时不跳转下单
  const chk = checkEntitlement(route.query.id, route.query.batch_id)
  if (!chk.ok) {
    showToast(chk.reason)
    return
  }
  router.push({
    path: '/pages/product/buy',
    query: { id: route.query.id, batch_id: route.query.batch_id },
  })
}
</script>

<style scoped>
.gd-page {
  min-height: 100vh;
  background: var(--t-bg-fff);
  padding-bottom: 77px;
}

.nav-back {
  position: absolute;
  top: 8px;
  left: 8px;
  z-index: 10;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #161616;
  border-radius: 50%;
}

/* 展厅：页面背景用原站 market_bg.png（100% 宽 × 721px），其余黑色 */
.show-room {
  background: url('@/assets/images/product/market_bg.png') no-repeat top center,
    #000;
  background-size: 100% 721px;
  padding: 94px 0 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  perspective: 1000px; /* 原站 .img_box 实测 */
}

/* 相框整体（原站 .img）：279×506，padding 13px，背景=border1，带阴影；
   白框+内框+藏品图作为整体一起 rotateY 摆动（与原站结构一致） */
.frame {
  position: relative;
  width: 279px;
  height: 506px;
  padding: 13px;
  box-sizing: border-box;
  background: url('@/assets/images/product/border1.png') no-repeat center /
    100% 100%;
  box-shadow: rgba(0, 0, 0, 0.2) 0 10px 20px, rgba(255, 255, 255, 0.1) 0 0 30px;
  transform-style: preserve-3d;
  /* 原站实测动画 swing-data-v-69b36db1：6s ease-in-out 无限循环，rotateY -10° ↔ 10° */
  animation: img-swing 6s ease-in-out infinite;
}

@keyframes img-swing {
  0%,
  100% {
    transform: rotateY(-10deg);
  }
  50% {
    transform: rotateY(10deg);
  }
}

/* 内框（原站 .img1）：253×480，padding 7px，背景=border2 */
.frame-inner {
  position: absolute;
  left: 13px;
  top: 13px;
  width: 253px;
  height: 480px;
  padding: 7px;
  box-sizing: border-box;
  background: url('@/assets/images/product/border2.png') no-repeat center /
    100% 100%;
}

/* 藏品图（原站 uni-image 实测 239×466，随相框一起旋转） */
.frame-img {
  position: absolute;
  left: 20px;
  top: 20px;
  width: 239px;
  height: 466px;
  object-fit: cover;
}

/* 展台：原站 taizi.png（414×90 全宽图片），位于相框下方 50px */
.pedestal {
  width: 100%;
  height: 90px;
  margin-top: 50px;
  background: url('@/assets/images/product/taizi.png') no-repeat center / 100%
    100%;
}

.gd-name {
  margin-top: 6px;
  font-size: 20px;
  font-weight: 600;
  color: var(--t-fg-fff);
}

.limit-line {
  margin-top: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.limit-tag {
  background: #ffc833;
  color: var(--t-fg-1a1a1a);
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 3px;
  font-weight: 600;
}

.limit-num {
  background: #2c2c2e;
  color: var(--t-fg-fff);
  font-size: 12px;
  padding: 2px 10px;
  border-radius: 3px;
}

/* 信息/公告 Tab（黑区内白字，与原站一致） */
.sec-tabs {
  display: flex;
  gap: 22px;
  padding: 26px 16px 30px;
  align-self: flex-start;
}

.sec-tab {
  font-size: 15px;
  color: #8e8e93;
}

.sec-tab.on {
  color: var(--t-fg-fff);
  font-weight: 600;
}

/* 信息卡（原站为通栏白卡 + 卡间灰色缝隙） */
.info-panel {
  background: var(--t-bg-f9f9f9);
  padding: 0;
}

.info-card {
  background: var(--t-bg-fff);
  border-radius: 10px;
  padding: 22px 16px;
  margin-bottom: 12px;
}

.info-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.info-label {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.info-cn {
  font-size: 17px;
  color: var(--t-fg-1a1a1a);
  font-weight: 600;
}

.info-en {
  font-size: 12px;
  color: var(--t-fg-c0c4cc);
  letter-spacing: 1px;
  margin-top: 4px;
}

.info-val {
  display: flex;
  align-items: center;
  gap: 10px;
}

.val-avatar {
  width: 39px;
  height: 39px;
  border-radius: 50%;
  object-fit: cover;
}

.val-name {
  font-size: 17px;
  color: var(--t-fg-1a1a1a);
}

/* 藏品故事 */
.story-head {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin: 14px 8px 12px;
}

.story-icon {
  width: 22px;
  height: 21px;
  object-fit: contain;
  margin-top: 4px;
}

.story-img-box {
  margin: 0 8px;
  border-radius: 8px;
  overflow: hidden;
  background: #10131a;
}

.story-img {
  width: 100%;
  display: block;
}

.notice-text {
  font-size: 13px;
  color: var(--t-fg-666);
  line-height: 22px;
  text-align: justify;
}

.empty-notice {
  padding: 60px 0;
  text-align: center;
  color: var(--t-fg-c0c4cc);
  font-size: 13px;
}

/* 价格栏（原站实测：fixed 白底，高 77px，padding 0 16px，两端对齐） */
.gd-footer {
  position: fixed;
  left: 50%;
  transform: translateX(-50%);
  bottom: 0;
  width: 100%;
  max-width: 480px;
  height: 77px;
  background: var(--t-bg-fff);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  z-index: 20;
}

/* 原站：¥ 14px + 数字 15px 加粗（SourceHanSansCN-Bold） */
.gd-price {
  display: flex;
  align-items: baseline;
  color: var(--t-fg-1e1e1e);
}

.price-symbol {
  font-size: 14px;
}

.price-num {
  font-size: 15px;
  font-weight: 700;
}

/* 原站实测 .btn-action：280×50，圆角 10px，#FCC82B，16px 常规字重，色 #000 */
.buy-btn {
  width: 280px;
  height: 50px;
  border-radius: 10px;
  background: #fcc82b;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: 400;
  color: var(--t-fg-000);
}

.buy-btn:disabled {
  opacity: 0.5;
}

.toast {
  position: fixed;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  background: rgba(0, 0, 0, 0.75);
  color: var(--t-fg-fff);
  font-size: 14px;
  padding: 10px 20px;
  border-radius: 8px;
  z-index: 99;
  max-width: 70%;
  text-align: center;
}
</style>
