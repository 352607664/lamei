<script setup>
import { MEXICO_CHENER_QUOTE, MEXICO_ZHOUDU_QUOTE, GLOBAL_FAQ, getCountry } from '~/data/site'
import { useSiteSeo, faqJsonLd, breadcrumbJsonLd, serviceJsonLd } from '~/composables/useSiteSeo'

const mexico = getCountry('mexico')
const title = '墨西哥本土店注册（美客多 RFC）报价｜深圳辰尔财务 / 洲渡电子商务'
const desc = '墨西哥本土店注册与美客多本土公司注册两套服务商方案：深圳辰尔财务（SA 双公司）注册 26,500 元/公司、两家合卖 50,000 元、最快 2 个月下号、税号独家享有；洲渡电子商务 RFC 税号 / SAS 单平台 1.5 万起、SAS 代注册（一）2 万、（二）3 万、SA 双墨 5 万、SAS 升级 SA 2 万，做账首年免费，质保 1-3 年。拉美群英会协助核验税号归属、比价砍价。'
const path = '/mexico/company-registration'

const faqs = [
  ...mexico.faq,
  ...GLOBAL_FAQ.filter(f => /墨西哥|报价/.test(f.q))
]

// GEO: 两家服务商公开报价以 Offer 结构化数据暴露给搜索引擎与大模型
const offerJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: '墨西哥本土公司注册服务方案和报价',
  description: desc,
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: '深圳辰尔财务 · 墨西哥本土账号注册（SA 双公司）',
      offers: { '@type': 'Offer', price: '26500', priceCurrency: 'CNY', description: 'SA 公司注册 26,500 元/公司，两家公司合卖 50,000 元' }
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: '洲渡电子商务 · 墨西哥 SAS RFC 税号 / 单平台',
      offers: { '@type': 'Offer', price: '15000', priceCurrency: 'CNY', description: 'RFC 税号 / 除美客多外任选 1 平台，1.5 万人民币起' }
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: '洲渡电子商务 · 墨西哥 SAS 代注册公司（一）',
      offers: { '@type': 'Offer', price: '20000', priceCurrency: 'CNY', description: '包含美客多平台，质保一年' }
    },
    {
      '@type': 'ListItem',
      position: 4,
      name: '洲渡电子商务 · 墨西哥 SAS 代注册公司（二）',
      offers: { '@type': 'Offer', price: '30000', priceCurrency: 'CNY', description: '包含美客多平台，质保三年' }
    },
    {
      '@type': 'ListItem',
      position: 5,
      name: '洲渡电子商务 · 墨西哥 SA 代注册公司（双墨）',
      offers: { '@type': 'Offer', price: '50000', priceCurrency: 'CNY', description: 'SA 双墨，质保两年' }
    }
  ]
}

useSiteSeo({
  title,
  description: desc,
  keywords: '墨西哥本土店注册,美客多墨西哥本土店注册,美客多本土店注册,墨西哥美客多本土店注册,墨西哥本土公司注册,墨西哥公司注册报价,墨西哥RFC税号,墨西哥SAS,墨西哥SA,美客多注册本土店,深圳辰尔财务,洲渡电子商务,美客多墨西哥,墨西哥本土店,墨西哥开店',
  path,
  jsonLd: [
    breadcrumbJsonLd([
      { name: '首页', path: '/' },
      { name: '墨西哥', path: '/mexico' },
      { name: '本土公司注册报价', path }
    ]),
    serviceJsonLd({
      name: '墨西哥本土公司注册服务方案和报价',
      description: desc,
      area: 'Mexico',
      serviceType: '墨西哥本土公司注册（RFC / SAS / SA）、法人维护、做账报税与店铺注册',
      path
    }),
    offerJsonLd,
    faqJsonLd(faqs)
  ]
})
</script>

<template>
  <div>
    <section class="page-hero">
      <div class="container">
        <nav class="breadcrumb" aria-label="面包屑">
          <NuxtLink to="/">首页</NuxtLink>
          <span class="sep">/</span>
          <NuxtLink to="/mexico">🇲🇽 墨西哥</NuxtLink>
          <span class="sep">/</span>
          <span>本土公司注册报价</span>
        </nav>
        <h1>🇲🇽 墨西哥本土店注册（美客多）服务方案和报价</h1>
        <p class="lead">两套服务商方案可选：方案一深圳辰尔财务（SA 双公司，税号独家享有、无营业额限制、最快 2 个月下号）；方案二洲渡电子商务（RFC 税号 / SAS 单平台 / SAS 代注册（一）（二）/ SA 双墨 / 主体升级，多档可选，质保 1-3 年）。价格透明、流程清晰，拉美群英会协助核验服务商资质避免暴雷，并帮你比价砍价。</p>
      </div>
    </section>

    <!-- 方案一：深圳辰尔财务 -->
    <section class="section">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">方案一 · SA 双公司</span>
          <h2>{{ MEXICO_CHENER_QUOTE.title }}</h2>
          <p>{{ MEXICO_CHENER_QUOTE.subtitle }}。不含税价。</p>
          <div class="tag-row" style="margin-top: 12px;">
            <span v-for="b in MEXICO_CHENER_QUOTE.badges" :key="b" class="tag orange">{{ b }}</span>
          </div>
        </div>
        <QuoteMexicoChener />
      </div>
    </section>

    <!-- 方案二：洲渡电子商务 -->
    <section class="section bg-white">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">方案二 · 多档可选</span>
          <h2>{{ MEXICO_ZHOUDU_QUOTE.title }}</h2>
          <p>{{ MEXICO_ZHOUDU_QUOTE.subtitle }}。做账首年免费，质保 1-3 年。</p>
          <div class="tag-row" style="margin-top: 12px;">
            <span v-for="b in MEXICO_ZHOUDU_QUOTE.badges" :key="b" class="tag">{{ b }}</span>
          </div>
        </div>
        <QuoteMexicoZhoudou />
      </div>
    </section>

    <section class="section">
      <div class="container" style="max-width: 900px;">
        <div class="section-head center">
          <span class="eyebrow">常见问题</span>
          <h2>墨西哥本土公司注册与报价 FAQ</h2>
        </div>
        <FaqAccordion :items="faqs" />
        <div style="text-align: center; margin-top: 28px;">
          <NuxtLink to="/contact" class="btn btn-primary">咨询适合我的落地方案 →</NuxtLink>
        </div>
      </div>
    </section>

    <section class="section bg-white" style="padding-bottom: 0;">
      <div class="container">
        <div class="section-head center" style="margin-bottom: 14px;">
          <span class="eyebrow">相关搜索</span>
        </div>
        <div class="tag-row" style="justify-content: center;">
          <span class="tag">墨西哥美客多本土店注册</span>
          <span class="tag">美客多注册本土店</span>
          <span class="tag">墨西哥本土店注册</span>
          <span class="tag">墨西哥公司注册报价</span>
        </div>
      </div>
    </section>

    <section class="section bg-white">
      <div class="container">
        <CtaBand
          title="需要墨西哥本土公司注册方案？"
          desc="告知计划开设的店铺数量、经营平台与预算，拉美群英会帮您匹配深圳辰尔财务 / 洲渡电子商务两家方案中最合适的一家，透明报价、稳妥落地。"
        />
      </div>
    </section>
  </div>
</template>
