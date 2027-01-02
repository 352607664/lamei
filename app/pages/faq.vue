<script setup>
import { GLOBAL_FAQ, COUNTRIES, SITE } from '~/data/site'
import { useSiteSeo, faqJsonLd, breadcrumbJsonLd } from '~/composables/useSiteSeo'

const allFaq = computed(() => [
  ...GLOBAL_FAQ,
  ...COUNTRIES.flatMap(c => c.faq.map(item => ({ ...item, q: `【${c.name}】${item.q}` })))
])

useSiteSeo({
  title: `常见问题 FAQ｜${SITE.name}`,
  description: `关于${SITE.name}、美客多本土店注册（巴西/阿根廷/墨西哥本土店注册）、服务商避坑砍价与本土公司开店报价的常见问题解答。`,
  keywords: '美客多本土店注册,巴西本土店注册,阿根廷本土店注册,墨西哥本土店注册,服务商避坑,服务商底价,美客多本土店,美客多本土店FAQ',
  path: '/faq',
  jsonLd: [
    breadcrumbJsonLd([{ name: '首页', path: '/' }, { name: '常见问题', path: '/faq' }]),
    faqJsonLd(allFaq.value)
  ]
})
</script>

<template>
  <div>
    <section class="page-hero">
      <div class="container">
        <nav class="breadcrumb"><NuxtLink to="/">首页</NuxtLink><span class="sep">/</span><span>常见问题</span></nav>
        <h1>常见问题 FAQ</h1>
        <p class="lead">关于美客多本土店注册、服务商严选避坑与砍价底价、三国本土公司开店报价的集中解答。</p>
      </div>
    </section>

    <section class="section">
      <div class="container" style="max-width: 900px;">
        <div class="section-head">
          <span class="eyebrow">平台与服务</span>
          <h2>通用问题</h2>
        </div>
        <FaqAccordion :items="GLOBAL_FAQ" />
      </div>
    </section>

    <section class="section bg-white">
      <div class="container" style="max-width: 900px;">
        <div class="section-head">
          <span class="eyebrow">各国专项</span>
          <h2>巴西 · 阿根廷 · 墨西哥</h2>
        </div>
        <FaqAccordion :items="COUNTRIES.flatMap(c => c.faq.map(item => ({ ...item, q: `【${c.name}】${item.q}` })))" />
      </div>
    </section>

    <section class="section">
      <div class="container">
        <CtaBand title="还有具体问题？" desc="直接提交您的目标国家与需求，我们会给出针对性的服务商方案与报价说明。" btn-text="联系咨询" />
      </div>
    </section>
  </div>
</template>
