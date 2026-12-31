<script setup>
import { SITE } from '~/data/site'
const open = ref(false)
</script>

<template>
  <div class="wechat-float">
    <button
      v-if="!open"
      class="wechat-fab"
      type="button"
      aria-label="扫码添加微信咨询"
      @click="open = true"
    >
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M9.5 4C5.36 4 2 6.84 2 10.36c0 2 1.08 3.79 2.77 4.96L4 18l2.9-1.45c.82.23 1.69.36 2.6.36.34 0 .68-.02 1.01-.06A6.4 6.4 0 0 1 10 14.5c0-3.53 3.36-6.4 7.5-6.4.27 0 .54.02.8.05C17.6 5.49 13.81 4 9.5 4Z" fill="#fff" opacity=".95"/>
        <path d="M17 10.5c-3.31 0-6 2.24-6 5s2.69 5 6 5c.72 0 1.41-.11 2.05-.31L21.5 21.5l-.64-2.02c1.34-.91 2.14-2.28 2.14-3.98 0-2.76-2.69-5-6-5Z" fill="#fff"/>
        <circle cx="7.3" cy="9.4" r="1" fill="#0E3A6B"/>
        <circle cx="11.4" cy="9.4" r="1" fill="#0E3A6B"/>
        <circle cx="14.9" cy="14.3" r=".9" fill="#0E3A6B"/>
        <circle cx="19.1" cy="14.3" r=".9" fill="#0E3A6B"/>
      </svg>
      <span>微信咨询</span>
    </button>

    <div v-else class="wechat-card" role="dialog" aria-label="微信咨询二维码">
      <button class="wechat-close" type="button" aria-label="关闭" @click="open = false">×</button>
      <div class="wechat-card-title">扫码添加微信</div>
      <div class="wechat-card-sub">小彭 · 一对一对接服务商</div>
      <img :src="SITE.contact.wechatQr" alt="微信联系二维码" width="200" height="200" />
      <div class="wechat-card-tip">扫一扫，添加我为朋友</div>
    </div>
  </div>
</template>
