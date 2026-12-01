<template>
  <div class="ss-page">
    <div class="ss-head">
      <div class="ss-back" @click="goBack">
        <img src="@/assets/images/shop/back_white.png" alt="返回" />
      </div>
      <div class="ss-title">积分商城</div>
      <img class="ss-ico-wode" src="@/assets/images/shop/lj_wode.png" alt="" />
      <div class="ss-points-label">我的积分</div>
      <div class="ss-count">0</div>
      <div class="ss-rule-block"></div>
      <div class="ss-rule-txt" @click="showRule">积分规则</div>
    </div>

    <div class="ss-card">
      <img class="ss-eico ss-eico-1" src="@/assets/images/shop/lj_huoqu.png" alt="" @click="goRecord" />
      <span class="ss-elabel ss-elabel-1" @click="goRecord">兑换记录</span>
      <img class="ss-eico ss-eico-2" src="@/assets/images/shop/lj_xiangqing.png" alt="" @click="goDetail" />
      <span class="ss-elabel ss-elabel-2" @click="goDetail">积分详情</span>
    </div>

    <div class="ss-empty">
      <img class="u-empty-light" src="@/assets/images/market/empty_box.png" alt="" />
        <img class="u-empty-dark" src="@/assets/images/home/search-empty.png" alt="" />
      <div class="u-empty-text">暂无数据</div>
    </div>

    <div v-if="toast" class="ss-toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const toast = ref('')
function goBack() { router.back() }
function goRecord() { router.push('/pages/shop/record') }
function goDetail() { router.push('/pages/shop/detailList') }
function showRule() { toast.value = '积分规则'; setTimeout(() => (toast.value = ''), 1200) }
</script>

<style scoped>
/* 全部按原站实测 DOM 坐标绝对定位，避免流式布局的连锁偏移 */
/* 原站: 头图 390x265; 返回@13,15 8x14; 标题@161,14.5 68x19 17px700;
   积分图标@34,116 22x23; 我的积分@56,120 60x15 15px; 数字@34,139 41px fw400 h62;
   积分规则块@360,126 30x85 bg rgba(0,0,0,.52) 左圆角8, 文字@369,142.5 15x52 13px vertical;
   白卡@34,217 322x66 圆角11; 兑换图标@46,229 42x42 文字@94,242.5;
   详情图标@195,229 42x42 文字@243,242.5; 空态箱@125,356 140x140; 暂无数据@169,499 */
.ss-page { position: relative; min-height: 100vh; background: var(--t-bg-fff); }
.ss-head { position: relative; height: 265px; background: url('@/assets/images/shop/lj_bg.png') center top / 390px 265px no-repeat; }
.ss-back { position: absolute; left: 13px; top: 15px; width: 8px; height: 14px; }
.ss-back img { display: block; width: 8px; height: 14px; }
.ss-title { position: absolute; left: 161px; top: 14px; width: 68px; line-height: 19px; font-size: 17px; font-weight: 700; color: var(--t-fg-fff); text-align: center; }
.ss-ico-wode { position: absolute; left: 34px; top: 116px; width: 22px; height: 23px; }
.ss-points-label { position: absolute; left: 56px; top: 120px; line-height: 15px; font-size: 15px; color: var(--t-fg-fff); }
.ss-count { position: absolute; left: 34px; top: 139px; width: 322px; font-size: 41px; font-weight: 400; line-height: 62px; color: var(--t-fg-fff); }
.ss-rule-block { position: absolute; left: 360px; top: 126px; width: 30px; height: 85px; background: rgba(0, 0, 0, 0.52); border-radius: 8px 0 0 8px; }
.ss-rule-txt { position: absolute; left: 369px; top: 142px; writing-mode: vertical-rl; font-size: 13px; line-height: 15px; color: var(--t-fg-fff); }
.ss-card { position: absolute; left: 34px; top: 217px; width: 322px; height: 66px; background: var(--t-bg-fff); border-radius: 11px; box-shadow: 0 2px 12px rgba(0, 0, 0, .06); }
.ss-eico { position: absolute; top: 12px; width: 42px; height: 42px; }
.ss-eico-1 { left: 12px; }
.ss-eico-2 { left: 161px; }
.ss-elabel { position: absolute; top: 25px; line-height: 14px; font-size: 14px; color: #0a0a0a; white-space: nowrap; }
.ss-elabel-1 { left: 60px; }
.ss-elabel-2 { left: 209px; }
.ss-empty { position: absolute; left: 125px; top: 356px; width: 140px; text-align: center; }
.ss-empty img { display: block; width: 140px; height: 140px; }
.ss-empty div { margin-top: 3px; font-size: 13px; line-height: 15px; color: var(--t-fg-999); }
.ss-toast { position: fixed; left: 50%; top: 46%; transform: translate(-50%, -50%); background: rgba(0, 0, 0, .75); color: var(--t-fg-fff); font-size: 14px; padding: 10px 18px; border-radius: 6px; z-index: 99; }
[data-theme="dark"] .ss-elabel { color: #ededed; }
</style>
