<script setup>
const props = defineProps({
  items: { type: Array, required: true }
})
const openIndex = ref(0)
</script>

<template>
  <div class="faq-list">
    <div
      v-for="(item, i) in props.items"
      :key="item.q"
      class="faq-item"
      :class="{ open: openIndex === i }"
    >
      <button class="faq-q" type="button" :aria-expanded="openIndex === i" @click="openIndex = openIndex === i ? -1 : i">
        <span>{{ item.q }}</span>
        <span class="icon" aria-hidden="true">+</span>
      </button>
      <div class="faq-a">{{ item.a }}</div>
    </div>
  </div>
</template>
