<template>
  <div class="cd-page">
    <!-- 返回箭头（原站 7x13 at top16 left26） -->
    <div class="cd-back" @click="goBack">
      <img src="@/assets/images/product/back_white.png" alt="返回" />
    </div>

    <!-- 展厅：复用首页「藏品发售详情页」GoodsDetail 的原站展厅样式
         （market_bg 背景 + 三层相框 + swing 摆动动画 + 阴影 + 3D 透视 + taizi 底座） -->
    <div class="cd-room">
      <div class="cd-frame">
        <div class="cd-frame-inner"></div>
        <img v-if="detail.main_image" class="cd-frame-img" :src="detail.main_image" :alt="detail.name" />
        <div v-else class="cd-frame-img cd-frame-img-empty" />
      </div>
      <div class="cd-pedestal" />
      <div class="cd-title">{{ detail.name }}</div>
      <div class="cd-limit">
        <span class="cd-limit-tag">限量</span>
        <span class="cd-limit-num">{{ detail.total_num }}份</span>
      </div>
    </div>

    <!-- 信息框：藏品编号 / 合约地址 / 链上标识（真实值） -->
    <div class="cd-info">
      <div class="cd-info-row"><span>藏品编号</span><span class="cd-val">#{{ detail.collection_code }}</span></div>
      <div class="cd-info-row"><span>合约地址</span><span class="cd-val">{{ detail.hash }}</span></div>
      <div class="cd-info-row"><span>链上标识</span><span class="cd-val">#{{ detail.rz_code }}</span></div>
    </div>

    <!-- 底部按钮栏（原站 .product-action：fixed 底部白栏，高89，按钮 328×47 圆角10） -->
    <div class="cd-action">
      <div class="cd-action-inner">
        <div class="cd-btn" @click="onAction">{{ detail.btnText }}</div>
      </div>
    </div>

    <!-- 创作者 / 拥有者 -->
    <div class="cd-card">
      <div class="cd-card-head">
        <img class="cd-head-icon" src="@/assets/images/logo/login_icon.png" alt="" />
        <div><div class="cd-card-title">创作者</div><div class="cd-card-sub">ARTIST</div></div>
        <img class="cd-brand" src="@/assets/images/logo/logo.png" alt="" />
        <div class="cd-card-name">彪子文创</div>
      </div>
    </div>
    <div class="cd-card">
      <div class="cd-card-head">
        <img class="cd-head-icon" src="@/assets/images/logo/login_icon.png" alt="" />
        <div><div class="cd-card-title">拥有者</div><div class="cd-card-sub">OWNER</div></div>
        <img class="cd-brand" src="@/assets/images/logo/logo.png" alt="" />
        <div class="cd-card-name">彪子文创</div>
      </div>
    </div>
    <div class="cd-card cd-notice">
      <div class="cd-card-head">
        <img class="cd-head-icon" src="@/assets/images/logo/login_icon.png" alt="" />
        <div><div class="cd-card-title">藏品须知</div><div class="cd-card-sub">NOTICE</div></div>
      </div>
      <div class="cd-notice-text">{{ notice }}</div>
    </div>

    <div v-if="toast" class="cd-toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { getCollectionDetail } from '@/api/index.js'

const router = useRouter()
const route = useRoute()
const instId = route.query.id || ''
const toast = ref('')
let toastTimer = null

const detail = ref({
  name: '', main_image: '', total_num: '', collection_code: '', hash: '--', rz_code: '', btnText: '尚未开启寄售',
})

const notice = '为更好服务平台的各位用户，特此公告数字藏品的二次交易细则。鉴于不同属性的数字艺术的二次交易细则各不相同，请各位用户务必仔细阅读并同意相关规则后进行相应操作，以免造成不必要的损失1.依照我国法律要求，特定条件下的数字藏品的二次交易不支持任何形式的变相炒作，我们坚决反对数字藏品炒作、场外交易、欺诈，或以任何其他非法、侵权方式使用的违规行为，请大家注意甄别上述涉嫌网络欺诈的行为及其相关风险。2.数字藏品为虚拟数字商品，仅限18周岁以上，60周岁以下且实名认证的中国大陆用户购买。3.本商品一经售出不支持退货。'

function showToast(t) {
  toast.value = t
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (toast.value = ''), 1800)
}

onMounted(async () => {
  const res = await getCollectionDetail(instId)
  const d = res?.data
  if (d && d.id) {
    detail.value = {
      name: d.product?.name || '',
      main_image: d.product?.main_image || '',
      total_num: d.product?.total_num || '',
      collection_code: d.collection_code,
      hash: d.user_hash_text || '--',
      rz_code: d.rz_code,
      btnText: d.resale_button_msg || '尚未开启寄售',
    }
  } else {
    showToast('收藏不存在或者已经被删除了')
  }
})

function goBack() { router.back() }
function onAction() { showToast(detail.value.btnText) }
</script>

<style scoped>
/* 整页黑底（底部留固定按钮栏空间） */
.cd-page { min-height: 100vh; background: #000; padding-bottom: 100px; color: #fff; }
.cd-back { position: absolute; top: 16px; left: 26px; z-index: 5; padding: 8px; }
.cd-back img { width: 7px; height: 13px; object-fit: contain; display: block; }

/* ==== 展厅：整段复用首页藏品发售详情页 GoodsDetail 的原站展厅样式 ==== */
/* 背景 market_bg.png（100% 宽 × 高度自适应），3D 透视 */
.cd-room {
  background: url('@/assets/images/product/market_bg.png') no-repeat top center, #000;
  background-size: 100% auto;
  padding: 94px 0 24px;
  display: flex; flex-direction: column; align-items: center;
  perspective: 1000px;
}
/* 相框：border1 背景 + 阴影 + swing 摆动；尺寸用藏品详情页原站实测 275×287（方图） */
.cd-frame {
  position: relative;
  width: 275px; height: 287px;
  padding: 13px; box-sizing: border-box;
  background: url('@/assets/images/product/border1.png') no-repeat center / 100% 100%;
  box-shadow: rgba(0, 0, 0, 0.2) 0 10px 20px, rgba(255, 255, 255, 0.1) 0 0 30px;
  transform-style: preserve-3d;
  animation: img-swing 6s ease-in-out infinite;
}
@keyframes img-swing {
  0%, 100% { transform: rotateY(-10deg); }
  50% { transform: rotateY(10deg); }
}
/* 内框：border2 背景，249×260 */
.cd-frame-inner {
  position: absolute; left: 13px; top: 13px;
  width: 249px; height: 260px;
  padding: 7px; box-sizing: border-box;
  background: url('@/assets/images/product/border2.png') no-repeat center / 100% 100%;
}
/* 藏品图：236×245，随相框一起摆动 */
.cd-frame-img { position: absolute; left: 20px; top: 20px; width: 236px; height: 245px; object-fit: cover; }
.cd-frame-img-empty { background: #222; }
/* 展台：taizi.png，相框下方 46px */
.cd-pedestal {
  width: 100%; height: 84px;
  margin-top: 46px;
  background: url('@/assets/images/product/taizi.png') no-repeat center / 100% 100%;
}

.cd-title { text-align: center; font-size: 16px; font-weight: 600; color: #fff; margin-top: 18px; }
.cd-limit { display: flex; align-items: center; justify-content: center; gap: 6px; margin-top: 8px; }
.cd-limit-tag { background: #fcc82b; color: #161616; font-size: 10px; padding: 2px 5px; border-radius: 3px; font-weight: 600; }
.cd-limit-num { color: #888; font-size: 11px; }

/* 信息框：原站 top≈632 起，深色半透明，行高约50 */
.cd-info { margin: 20px 16px 0; border: 1px solid rgba(255,255,255,.1); border-radius: 5px; padding: 4px 14px; background: rgba(0,0,0,.25); }
.cd-info-row { display: flex; justify-content: space-between; align-items: center; height: 50px; font-size: 13px; color: #8f8f8f; border-bottom: 1px solid rgba(255,255,255,.06); }
.cd-info-row:last-child { border-bottom: none; }
.cd-val { color: #e8e8e8; }

/* 底部按钮栏：原站 .product-action（fixed bottom，白底高89，padding15）+
   .button(padding 6/16) + .z-btn(328×47，#FBC72B，圆角10) */
.cd-action {
  position: fixed; left: 0; right: 0; bottom: 0; z-index: 20;
  height: 89px; padding: 15px; box-sizing: border-box;
  background: var(--t-bg-fff);
}
.cd-action-inner { height: 59px; padding: 6px 16px; box-sizing: border-box; display: flex; align-items: center; justify-content: center; }
.cd-btn {
  width: 328px; max-width: 100%; height: 47px;
  background: #fbc72b; color: #000; font-size: 15px; font-weight: 600;
  border-radius: 10px; display: flex; align-items: center; justify-content: center;
}

/* 白卡：创作者/拥有者/须知 */
.cd-card { background: var(--t-bg-fff); border-radius: 12px; margin: 10px 0; padding: 18px 16px; }
.cd-card-head { display: flex; align-items: center; }
.cd-head-icon { width: 20px; height: 20px; object-fit: contain; }
.cd-card-title { font-size: 16px; color: var(--t-fg-1e1e1e); margin-left: 5px; }
.cd-card-sub { font-size: 9px; color: #b5b5b5; margin-top: 2px; }
.cd-brand { width: 37px; height: 37px; border-radius: 50%; object-fit: cover; margin-left: auto; }
.cd-card-name { font-size: 13px; color: var(--t-fg-303030); margin-left: 8px; }
.cd-notice-text { font-size: 14px; color: var(--t-fg-303030); line-height: 1.65; margin-top: 12px; }

.cd-toast { position: fixed; left: 50%; top: 50%; transform: translate(-50%, -50%); background: rgba(0,0,0,.8); color: #fff; font-size: 13px; padding: 10px 18px; border-radius: 6px; z-index: 200; }
</style>
