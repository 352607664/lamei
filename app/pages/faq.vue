<script setup>
import { GLOBAL_FAQ, COUNTRIES, SITE } from '~/data/site'
import { useSiteSeo, faqJsonLd, breadcrumbJsonLd } from '~/composables/useSiteSeo'

const allFaq = computed(() => [
  ...GLOBAL_FAQ,
  ...COUNTRIES.flatMap(c => c.faq.map(item => ({ ...item, q: `【${c.name}】${item.q}` })))
])

useSiteSeo({
  title: `常见问题 FAQ｜${SITE.name}`,
  description: `关于${SITE.name}、巴西/阿根廷/墨西哥物流与回款软件、阿根廷本土公司注册报价与美客多开店常见问题解答。`,
  keywords: '拉美电商常见问题,阿根廷公司注册多少钱,巴西物流怎么选,墨西哥回款,美客多本土店FAQ',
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
        <p class="lead">关于拉美群英会、三国物流与回款软件、阿根廷本土公司开店报价的集中解答。</p>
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
