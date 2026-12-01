<template>
  <div class="sr-page">
    <div class="sr-nav">
      <div class="sr-cancel" @click="goBack">取消</div>
      <div class="sr-publish" @click="publish">发表</div>
    </div>
    <div class="sr-form">
      <textarea v-model="content" class="sr-textarea" placeholder="请输入内容" maxlength="200"></textarea>
      <div class="sr-upload" @click="pickImg">
        <div class="sr-upload-ph">img</div>
        <div class="sr-upload-label">照片</div>
      </div>
      <div class="sr-anon">
        <span>匿名发表</span>
        <div class="sr-switch" :class="{ on: anonymous }" @click="anonymous = !anonymous"><i></i></div>
      </div>
    </div>
    <div v-if="toast" class="sr-toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const content = ref('')
const anonymous = ref(false)
const toast = ref('')
function publish() {
  toast.value = content.value ? '发表成功' : '请输入内容'
  setTimeout(() => {
    toast.value = ''
    if (content.value) router.back()
  }, 1200)
}
function pickImg() { toast.value = '暂不支持上传'; setTimeout(() => (toast.value = ''), 1200) }
function goBack() { router.back() }
</script>

<style scoped>
/* 原站实测：取消 x=16 y=12 14px；发表 x=320 y=8 54x29 黄底#fbc72b圆角10；textarea x=16 y=46 358x84 灰底；上传块 x=16 y=148 106x106 灰底；匿名 y=289 14px */
.sr-page { min-height: 100vh; background: var(--t-bg-fff); }
.sr-nav { position: relative; height: 44px; display: flex; align-items: center; justify-content: space-between; padding: 0 16px; }
.sr-cancel { font-size: 14px; color: var(--t-fg-555); }
.sr-publish { font-size: 14px; font-weight: 600; color: var(--t-fg-000); background: #fbc72b; border-radius: 10px; padding: 5px 10px; }
.sr-form { padding: 2px 16px 0; }
.sr-textarea { display: block; width: 100%; height: 84px; box-sizing: border-box; padding: 8px 9px; border: 0; outline: 0; resize: none; background: var(--t-bg-f7f7f9); border-radius: 4px; font-size: 15px; color: #303133; }
.sr-textarea::placeholder { color: var(--t-fg-c0c4cc); }
.sr-upload { width: 106px; height: 106px; margin-top: 18px; background: #f2f2f4; display: flex; flex-direction: column; align-items: center; justify-content: center; }
.sr-upload-ph { font-size: 32px; color: var(--t-fg-fff); line-height: 1; }
.sr-upload-label { margin-top: 3px; font-size: 10px; color: #bababa; }
.sr-anon { display: flex; align-items: center; margin-top: 20px; font-size: 14px; color: var(--t-fg-7a7a7a); }
.sr-switch { position: relative; width: 34px; height: 18px; margin-left: 8px; background: #e4e4e4; border-radius: 9px; transition: background .2s; }
.sr-switch i { position: absolute; top: 2px; left: 2px; width: 14px; height: 14px; background: var(--t-bg-fff); border-radius: 50%; transition: left .2s; }
.sr-switch.on { background: #fbc72b; }
.sr-switch.on i { left: 18px; }
.sr-toast { position: fixed; left: 50%; top: 46%; transform: translate(-50%, -50%); background: rgba(0,0,0,.75); color: var(--t-fg-fff); font-size: 14px; padding: 10px 18px; border-radius: 6px; z-index: 99; }
</style>
