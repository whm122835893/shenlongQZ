<template>
  <div class="tu-page">
    <!-- 顶部背景区 -->
    <div class="tu-hero" :style="{ backgroundImage: `url(${bgImg})` }">
      <div class="tu-header">
        <div class="tu-back" @click="goBack">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
            <path d="M15 5 L8 12 L15 19" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </div>
        <div class="tu-title">GM工会</div>
      </div>
      <div class="tu-lock-wrap">
        <img class="tu-lock" :src="lockImg" alt="锁" />
      </div>
      <div class="tu-unlock">您的公会未解锁</div>
      <div class="tu-tip">赶快购买公会藏品解锁您的公会吧~</div>
    </div>

    <!-- Tab -->
    <div class="tu-tabs">
      <div
        v-for="t in tabs"
        :key="t"
        class="tu-tab"
        :class="{ active: currentTab === t }"
        @click="currentTab = t"
      >
        {{ t }}
        <div v-if="currentTab === t" class="tu-tab-line"></div>
      </div>
    </div>

    <!-- 权益卡片 -->
    <div v-if="currentTab === '个人权益'" class="tu-benefits">
      <div class="tu-benefit-card">
        <div class="tu-benefit-item">
          <div class="tu-benefit-icon"><img :src="walletImg" alt="权益" /></div>
          <div class="tu-benefit-info">
            <div class="tu-benefit-title">手续费减免</div>
            <div class="tu-benefit-desc">
              持有人可以享受消费返利1.88%，被邀请人 可以享受消费返利1%手续费;持有人还可以 额外享受所有被邀请人消费返利的0.88%。
            </div>
          </div>
        </div>
        <div class="tu-benefit-divider"></div>
        <div class="tu-benefit-item">
          <div class="tu-benefit-icon"><img :src="msgImg" alt="权益" /></div>
          <div class="tu-benefit-info">
            <div class="tu-benefit-title">公会成员人数</div>
            <div class="tu-benefit-desc">每位公会会长最多可绑定邀请30人。</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 我的工会 / 申请入会（未解锁态） -->
    <div v-else class="tu-locked">
      <img :src="lockImg" alt="锁" />
      <div>公会未解锁</div>
      <div class="tu-locked-tip">购买公会藏品后即可查看</div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import bgImg from '@/assets/images/market/gh_bg.png'
import lockImg from '@/assets/images/market/gh_lock.png'
import msgImg from '@/assets/images/market/gh_msg.png'
import walletImg from '@/assets/images/market/gh_wallet.png'

const router = useRouter()
const tabs = ['个人权益', '我的工会', '申请入会']
const currentTab = ref('个人权益')

function goBack() {
  router.back()
}
</script>

<style scoped>
.tu-page {
  min-height: 100vh;
  background: #33261b;
}
.tu-hero {
  height: 300px;
  background-size: cover;
  background-position: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  padding-top: 0;
}
.tu-header {
  width: 100%;
  height: 56px;
  display: flex;
  align-items: center;
  position: relative;
  padding: 0 16px;
}
.tu-back {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.tu-title {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  font-size: 16px;
  font-weight: 600;
  color: var(--t-fg-fff);
}
.tu-lock-wrap {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  border: 2px solid #d4a54a;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 18px;
}
.tu-lock {
  width: 32px;
  height: 32px;
}
.tu-unlock {
  font-size: 17px;
  font-weight: 600;
  color: var(--t-fg-fff);
  margin-top: 16px;
}
.tu-tip {
  font-size: 12px;
  color: #d9c8b0;
  margin-top: 8px;
}
.tu-tabs {
  display: flex;
  background: linear-gradient(180deg, rgba(60, 44, 30, 0.9), #33261b);
  border-bottom: 1px solid rgba(212, 165, 74, 0.2);
}
.tu-tab {
  flex: 1;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 15px;
  color: #b9a384;
  position: relative;
}
.tu-tab.active {
  color: #f0c96a;
  font-weight: 600;
}
.tu-tab-line {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 24px;
  height: 3px;
  background: #f0c96a;
  border-radius: 2px;
}
.tu-benefits {
  padding: 16px;
}
.tu-benefit-card {
  background: #4a3626;
  border-radius: 12px;
  padding: 4px 16px;
}
.tu-benefit-item {
  display: flex;
  gap: 14px;
  padding: 18px 0;
  align-items: flex-start;
}
.tu-benefit-icon {
  width: 32px;
  height: 32px;
  flex-shrink: 0;
}
.tu-benefit-icon img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.tu-benefit-info {
  flex: 1;
}
.tu-benefit-title {
  font-size: 15px;
  font-weight: 600;
  color: #f0c96a;
  margin-bottom: 8px;
}
.tu-benefit-desc {
  font-size: 12px;
  color: #cbb89c;
  line-height: 1.7;
}
.tu-benefit-divider {
  height: 1px;
  background: rgba(212, 165, 74, 0.15);
}
.tu-locked {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 80px;
  color: #b9a384;
  font-size: 15px;
  gap: 12px;
}
.tu-locked img {
  width: 48px;
  height: 48px;
  opacity: 0.6;
}
.tu-locked-tip {
  font-size: 12px;
  color: #8a7358;
}
</style>
