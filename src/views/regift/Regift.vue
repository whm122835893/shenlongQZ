<template>
  <div class="rg-page">
    <div class="nav-bar">
      <div class="nav-back" @click="goBack">
        <img class="dark-invert" src="@/assets/images/market/search_back.png" alt="返回" />
      </div>
      <div class="nav-title">转赠</div>
    </div>

    <!-- 原站实测：顶部留言输入框 x=12 y=58 w=366 h=44 圆角胶囊 -->
    <div class="rg-field">
      <input v-model="contact" type="text" class="rg-input" placeholder="" />
    </div>

    <div class="rg-label">选择用户</div>
    <div class="rg-userbox">
      <img class="rg-usericon" src="@/assets/images/consign/search3.png" alt="" />
      <input v-model="contact" type="text" class="rg-userinput" placeholder="输入用户手机号或钱包地址" />
    </div>

    <!-- 温馨提示 -->
    <div class="rg-tip-title">温馨提示，一旦发起数字藏品转增，即代表你同意以下条件：</div>
    <div class="rg-tips">
      <div class="rg-tip"><span class="rg-bullet"></span>转增成功后不可撤销，在使用场景（如付款码皮肤页面）将不再限时本数字藏品。</div>
      <div class="rg-tip"><span class="rg-bullet"></span>该数字藏品在受赠满2年后，可再次发起转赠。</div>
      <div class="rg-tip"><span class="rg-bullet"></span>我们不支持任何形式的有偿转赠，请警惕欺诈风险。一旦发现异常行为，我们会对相关账户采取限制措施。</div>
    </div>

    <!-- 确认转赠按钮 原站实测橙色 #e8a20a x=12 y=500 w=366 h=48 圆角胶囊 -->
    <div class="rg-submit" @click="submit">确认转赠</div>
    <div class="rg-bottom-tip">24小时内对方未领取，将退还给你</div>

    <div v-if="toast" class="toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const contact = ref('')
const toast = ref('')
function goBack() { router.back() }
function submit() {
  toast.value = '收藏不存在或者已经被删除了'
  setTimeout(() => (toast.value = ''), 1500)
}
// 原站实测：进入页面（无藏品id）即弹出 toast「收藏不存在或者已经被删除了」
onMounted(() => { submit() })
</script>

<style scoped>
.rg-page { min-height: 100vh; background: var(--t-bg-fff); }
.nav-bar { position: relative; height: 44px; display: flex; align-items: center; justify-content: center; background: var(--t-bg-f7f8fa); }
.nav-back { position: absolute; left: 13px; width: 26px; height: 44px; display: flex; align-items: center; }
.nav-back img { width: 8px; height: 14px; object-fit: contain; }
.nav-title { font-size: 17px; font-weight: 700; color: var(--t-fg-000); }
.rg-field { padding: 14px 12px 0; }
.rg-input { width: 100%; height: 44px; box-sizing: border-box; border: 1px solid var(--t-bd-eee); border-radius: 22px; padding: 0 16px; font-size: 14px; background: var(--t-bg-fff); outline: none; }
/* 原站实测：选择用户 y=96；用户框 y≈131 圆角胶囊；提示标题 y=194 */
.rg-label { font-size: 14px; color: var(--t-fg-999); margin: 0 16px; }
.rg-userbox { margin: 6px 16px 0; height: 48px; background: var(--t-bg-f5f6fa); border-radius: 24px; display: flex; align-items: center; padding: 0 16px; }
.rg-usericon { width: 18px; height: 18px; object-fit: contain; margin-right: 8px; }
.rg-userinput { flex: 1; border: none; background: transparent; outline: none; font-size: 14px; color: var(--t-fg-4a4a4a); }
.rg-userinput::placeholder { color: var(--t-fg-c0c4cc); }
.rg-tip-title { font-size: 15px; color: var(--t-fg-4a4a4a); line-height: 1.5; margin: 30px 16px 0; }
.rg-tips { margin: 16px 16px 0; }
.rg-tip { display: flex; align-items: flex-start; font-size: 12px; color: var(--t-fg-999); line-height: 1.9; }
.rg-bullet { width: 4px; height: 4px; border-radius: 50%; background: #999; margin: 8px 8px 0 0; flex-shrink: 0; }
/* 原站实测：确认转赠按钮文字 y=522 → 按钮块约 y=505，橙色 #e8a20a */
.rg-submit { margin: 102px 12px 0; height: 48px; border-radius: 24px; background: #e8a20a; color: var(--t-fg-fff); font-size: 14px; display: flex; align-items: center; justify-content: center; }
.rg-bottom-tip { text-align: center; font-size: 12px; color: var(--t-fg-999); margin-top: 20px; }
.toast { position: fixed; left: 50%; top: 50%; transform: translate(-50%, -50%); background: rgba(17,17,17,.7); color: var(--t-fg-fff); font-size: 13px; padding: 14px 20px; border-radius: 5px; z-index: 99; width: 195px; text-align: center; box-sizing: border-box; }
</style>
