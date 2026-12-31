<script setup>
const props = defineProps({
  title: { type: String, default: '想找靠谱的拉美服务商？' },
  desc: { type: String, default: '告诉我们目标国家、平台与服务需求，拉美群英会为您匹配一流服务商与透明方案，省去反复考察的时间。' },
  btnText: { type: String, default: '免费对接服务商' }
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
