<script setup>
const props = defineProps({
  title: { type: String, default: '想找靠谱的美客多本土店注册服务商？' },
  desc: { type: String, default: '告诉我们目标国家、平台与服务需求，拉美群英会为您严选巴西、阿根廷、墨西哥优质服务商，甄别信息避免暴雷，并协助砍价拿到更合适的报价。' },
  btnText: { type: String, default: '免费对接与询价砍价' }
})
</script>

<template>
  <div class="cta-band">
    <div style="position: relative; z-index: 1;">
      <h2>{{ props.title }}</h2>
      <p>{{ props.desc }}</p>
    </div>
    <NuxtLink to="/contact" class="btn btn-primary">{{ props.btnText }} →</NuxtLink>
  </div>
</template>
