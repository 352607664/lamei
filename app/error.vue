<script setup>
import { SITE } from '~/data/site'
useHead({ title: '页面未找到 | ' + SITE.name })
</script>

<template>
  <div style="min-height: 60vh; display: grid; place-items: center; text-align: center; padding: 60px 20px;">
    <div>
      <div style="font-size: 64px; font-weight: 800; color: var(--navy);">404</div>
      <h1 style="font-size: 26px; margin: 10px 0 14px;">页面未找到</h1>
      <p style="color: var(--muted); margin-bottom: 26px;">您访问的页面不存在或已调整。</p>
      <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
        <NuxtLink to="/" class="btn btn-primary">返回首页</NuxtLink>
        <NuxtLink to="/contact" class="btn btn-outline">联系咨询</NuxtLink>
      </div>
    </div>
  </div>
</template>
