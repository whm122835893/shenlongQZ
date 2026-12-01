<template>
  <div class="rd-page">
    <div class="rd-nav">
      <div class="rd-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/common/back_black.png" alt="返回" />
      </div>
    </div>
    <div class="rd-wrap">
      <!-- 申购规则 -->
      <div class="rd-card">
        <h3 class="rd-sec"><span>📊</span> 申购规则</h3>
        <div class="rd-divider"></div>
        <div class="rd-box gray">
          <div class="rd-line"><span>🔢</span> 每申购 <b>10份首发藏品《2025鱼跃龙门》</b>可获得1次必中机会</div>
          <div class="rd-sub">（单个用户最多申购100份）</div>
        </div>
        <div class="rd-box">
          <div class="rd-line"><span>🏆</span> 首发藏品《2025鱼跃龙门》"必中奖池"总次数: <b>50,000次</b></div>
          <div class="rd-sub">用尽后自动转入随机奖池</div>
        </div>
      </div>

      <!-- 持有限制 -->
      <div class="rd-card">
        <h3 class="rd-sec"><span>⚠️</span> 持有限制</h3>
        <div class="rd-divider"></div>
        <div class="rd-box orange">
          <div class="rd-line"><span>🔒</span> 单个用户获得 首发藏品《2025鱼跃龙门》 超过 <b class="red">20份</b> 时 <b class="red">40%藏品</b> 将被锁定</div>
        </div>
        <div class="rd-box blue">
          <div class="rd-line"><span>📌</span> 示例: A用户申购100份 首发藏品《2025鱼跃龙门》→</div>
          <div class="rd-sub">40份《2025鱼跃龙门（影）》仅可用于参与活动</div>
          <div class="rd-sub">60份《2025鱼跃龙门》可任意交易</div>
        </div>
      </div>

      <!-- 随机奖池 -->
      <div class="rd-card">
        <h3 class="rd-sec"><span>🎲</span> 随机奖池</h3>
        <div class="rd-divider"></div>
        <div class="rd-line"><span>➡️</span> 申购 首发藏品《2025鱼跃龙门》 小于10份时 → 进入"随机奖池"</div>
        <div class="rd-line"><span>💸</span> 活动结束后，未成功申购的申购单将按原价 <b class="green">全额退回</b> 至用户钱包</div>
        <div class="rd-line"><span>🎁</span> 150,000份首发藏品《2025鱼跃龙门》 将随机派发至奖池内用户</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
function goBack() { router.back() }
</script>

<style scoped>
/* 原站实测：白底；卡片 x=12 y=60 366宽 白底圆角12 阴影；标题 y=72 17px 700 #2c3e50；分割线；正文 15px #333；蓝强调#1a73e8 红#e53935 绿#4caf50 */
.rd-page { min-height: 100vh; background: var(--t-bg-fff); }
.rd-nav { height: 44px; }
.rd-back { position: absolute; left: 13px; top: 15px; width: 8px; height: 14px; display: flex; align-items: center; }
.rd-back img { width: 8px; height: 14px; object-fit: contain; }
.rd-wrap { padding: 16px 12px 0; }
.rd-card { background: var(--t-bg-fff); border-radius: 12px; box-shadow: 0 2px 12px rgba(0,0,0,.06); padding: 12px 14px 14px; margin-bottom: 12px; }
.rd-sec { margin: 0; font-size: 17px; font-weight: 700; color: #2c3e50; }
.rd-sec span { font-size: 17px; }
.rd-divider { height: 1px; background: #eef0f2; margin: 10px 0 12px; }
.rd-box { border-radius: 8px; padding: 10px 12px; margin-bottom: 10px; background: var(--t-bg-fff); }
.rd-box:last-child { margin-bottom: 0; }
.rd-box.gray { background: var(--t-bg-f5f6f8); }
.rd-box.orange { background: #fff6ed; }
.rd-box.blue { background: #f0f5ff; }
.rd-line { font-size: 15px; line-height: 1.6; color: var(--t-fg-333); }
.rd-line span { margin-right: 2px; }
.rd-line b { color: #1a73e8; font-weight: 600; }
.rd-line b.red { color: #e53935; }
.rd-line b.green { color: #4caf50; }
.rd-sub { font-size: 14px; line-height: 1.6; color: var(--t-fg-555); margin-top: 4px; }
[data-theme="dark"] .rd-sec { color: #ededed; }
</style>
