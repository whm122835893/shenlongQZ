<template>
  <div class="bd-page">
    <div class="bd-card story-card">
      <div class="bd-head">
        <img class="bd-icon" src="@/assets/images/blindbox/logo_icon.png" alt="" />
        <div class="bd-head-txt">
          <div class="bd-h">藏品故事</div>
          <div class="bd-en">STORY</div>
        </div>
      </div>
    </div>
    <div class="bd-card notice-card">
      <div class="bd-head">
        <img class="bd-icon notice-icon" src="@/assets/images/logo/login_icon.png" alt="" />
        <div class="bd-head-txt">
          <div class="bd-h">藏品须知</div>
          <div class="bd-en">NOTICE</div>
        </div>
      </div>
      <div class="bd-notice">为更好服务平台的各位用户，特此公告数字藏品的二次交易细则。鉴于不同属性的数字艺术的二次交易细则各不相同，请各位用户务必仔细阅读并同意相关规则后进行相应操作，以免造成不必要的损失1.依照我国法律要求，特定条件下的数字藏品的二次交易不支持任何形式的变相炒作，我们坚决反对数字藏品炒作、场外交易、欺诈，或以任何其他非法、侵权方式使用的违规行为，请大家注意甄别上述涉嫌网络欺诈的行为及其相关风险。2.数字藏品为虚拟数字商品，仅限18周岁以上，60周岁以下且实名认证的中国大陆用户购买。3.本商品一经售出不支持退货。</div>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
.bd-page { min-height: 100vh; background: var(--t-bg-f7f7f9); padding: 18px 0 0; }
.bd-card { background: var(--t-bg-fff); border-radius: 14px; margin: 0 16px 12px; padding: 18px 16px; box-shadow: 0 2px 12px rgba(0,0,0,.03); }
.story-card { min-height: 96px; }
.bd-head { display: flex; align-items: center; }
.bd-icon { width: 20px; height: 20px; object-fit: contain; }
.notice-icon { border-radius: 4px; }
.bd-head-txt { margin-left: 4px; }
.bd-h { font-size: 17px; font-weight: 700; color: var(--t-fg-111); line-height: 1.2; }
.bd-en { font-size: 9px; color: var(--t-fg-aaa); margin-top: 1px; letter-spacing: 1px; }
.bd-notice { font-size: 14px; color: var(--t-fg-4a4a4a); line-height: 1.75; margin-top: 12px; text-align: justify; }
</style>
