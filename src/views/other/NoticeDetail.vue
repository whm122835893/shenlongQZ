<template>
  <div class="nd-page">
    <div class="nd-nav">
      <div class="nd-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/common/back_black.png" alt="返回" />
      </div>
    </div>
    <div class="nd-body">
      <h1 class="nd-title">{{ detail ? detail.title : '公告详情' }}</h1>
      <div class="nd-time">{{ detail ? timeText : '' }}</div>
      <div class="nd-content" v-if="detail" v-html="detail.content"></div>
      <div class="nd-content nd-empty" v-else>暂无公告内容</div>
      <!-- 底部风险提示：区块标题（借鉴 GOAT 的锚点感）+ 公文式黑灰正文 -->
      <div class="nd-risk">
        <div class="nd-risk-title">
          <span class="nd-risk-ghost" aria-hidden="true">REMINDER</span>
          <span class="nd-risk-name">彪子文创温馨提示</span>
        </div>
        <div class="nd-risk-h">【彪子文创风险提示】：</div>
        <p class="nd-risk-text">彪子文创发售的数字藏品仅具备收藏欣赏价值，官方对藏品价格不构成任何指导意义，请谨慎购买，严防炒作。</p>
        <div class="nd-risk-h">【彪子文创郑重提醒广大用户】：</div>
        <p class="nd-risk-text">平台对于使用第三方工具锁单、抢单;以平台的名义进行承诺收益、承诺回购、非法集资、非法吸收公众存款;为了非法目的进行拉人头、要求缴纳入门费、团队计酬返利等涉嫌传销的行为或故意从事旨在对平台、平台用户或服务的履行造成不利影响的等行为秉持零容忍态度，一经发现将采取封号、冻结等措施。请大家规范抢购，不要轻信此类第三方工具或任何非官方的抢购信息，避免造成个人财产损失！</p>
        <p class="nd-risk-text">根据国家反洗钱、反诈骗等法律法规规定，特提醒广大用户严格遵守国家法律法规，禁止在彪子文创平台进行洗钱、诈骗、赌博、开设赌场、非法集资、非法融资、传销等违法行为，否则一经平台查实，将对您的彪子文创账号作出封禁、冻结等处理，并移交国家司法机关追究其法律责任。</p>
      </div>
    </div>
    <div v-if="toast" class="nd-toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { getNoticeDetail } from './noticeDetailsData.js'
const router = useRouter()
const route = useRoute()
const toast = ref('')
// 原站详情页按 id 取 /api/index/afficheDetail/ids/{id} 的实测数据
const detail = computed(() => getNoticeDetail(String(route.query.id || '54')))
const timeText = computed(() => {
  if (!detail.value?.createtime) return ''
  const d = new Date(detail.value.createtime * 1000)
  const p = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`
})
function goBack() { router.back() }
</script>

<style scoped>
.nd-page { min-height: 100vh; background: var(--t-bg-fff); padding-bottom: 30px; }
.nd-nav { height: 44px; display: flex; align-items: center; }
.nd-back { position: absolute; left: 13px; top: 15px; width: 8px; height: 14px; display: flex; align-items: center; }
.nd-back img { width: 8px; height: 14px; object-fit: contain; }
.nd-body { padding: 0 16px; }
/* 原站实测：标题 y=62 18px 两行，时间 y=128 11px 灰 */
.nd-title { margin: 18px 0 0; font-size: 18px; line-height: 27px; color: var(--t-fg-161616); font-weight: 700; }
.nd-time { margin-top: 12px; font-size: 11px; font-weight: 300; color: #757575; }
.nd-content { margin-top: 16px; }
/* 底部风险提示（原站样式：白底段落式，无背景块；标题加粗、正文行距宽） */
.nd-risk { margin-top: 32px; }
/* 区块标题：大字号居中 + 空心描边幽灵字（对齐 GOAT 原版效果） */
.nd-risk-title { position: relative; margin-bottom: 6px; overflow: hidden; text-align: center; }
.nd-risk-ghost { display: block; position: relative; font-size: 46px; font-weight: 800; letter-spacing: 2px; line-height: 1.15; color: transparent; -webkit-text-stroke: 1.5px rgba(255,200,51,.5); white-space: nowrap; user-select: none; }
.nd-risk-name { position: absolute; left: 0; right: 0; top: 50%; transform: translateY(-50%); font-size: 28px; font-weight: 800; color: #ffc833; line-height: 1.3; }
.nd-risk-h { font-size: 15px; font-weight: 700; color: var(--t-fg-161616); margin: 18px 0 0; }
.nd-risk-text { font-size: 14px; color: var(--t-fg-333); line-height: 1.9; text-align: justify; margin: 10px 0 0; }
.nd-toast { position: fixed; left: 50%; top: 46%; transform: translate(-50%, -50%); background: rgba(0,0,0,.75); color: var(--t-fg-fff); font-size: 14px; padding: 10px 18px; border-radius: 6px; z-index: 99; }
</style>

<!-- 富文本正文全局样式（v-html 不受 scoped 影响） -->
<style>
.nd-content p { font-size: 14px; line-height: 1.75; color: var(--t-fg-333); margin: 0 0 6px; word-break: break-word; }
.nd-content img { display: block; width: 100%; height: auto; margin: 12px 0; }
.nd-content strong, .nd-content b { font-weight: 700; }
.nd-content span[style*="337FE5"], .nd-content b[style*="337FE5"] { color: #337fe5; }
</style>
