<script setup>
import { getCountry, getService, COUNTRIES, GLOBAL_FAQ, SERVICE_FAQ, globalFaqFor, SITE } from '~/data/site'
import { useSiteSeo, faqJsonLd, breadcrumbJsonLd, serviceJsonLd } from '~/composables/useSiteSeo'

definePageMeta({ key: route => route.fullPath })
const route = useRoute()
const countrySlug = computed(() => String(route.params.country || ''))
const serviceSlug = computed(() => String(route.params.service || ''))
const country = computed(() => getCountry(countrySlug.value))
const service = computed(() => getService(serviceSlug.value))

if (!country.value || !service.value || !country.value.services.includes(serviceSlug.value)) {
  throw createError({ statusCode: 404, statusMessage: '未找到该服务页面' })
}

const pageTitle = computed(() => serviceSlug.value === 'logistics'
  ? `${country.value.name}物流服务商对接｜美客多本土店头程清关与FULL仓`
  : `${country.value.name}${service.value.name}服务商对接｜${SITE.name}`)
const pageDesc = computed(() => serviceSlug.value === 'logistics'
  ? `${country.value.name}物流服务商对接：覆盖头程、清关、海外仓与美客多 FULL 仓入仓，面向美客多本土店卖家。拉美群英会严选物流服务商、核验清关资质与赔付条款，协助比价砍价，避免物流暴雷。`
  : `${country.value.name}${service.value.name}：${service.value.intro} 拉美群英会严选服务商并协助比价砍价。`)
const path = computed(() => `/${country.value.slug}/${service.value.slug}`)
const faqs = computed(() => [...country.value.faq, ...globalFaqFor(country.value.slug, GLOBAL_FAQ.slice(2, 4)), ...(SERVICE_FAQ[serviceSlug.value] || [])])
const otherCountries = computed(() => COUNTRIES.filter(c => c.slug !== country.value.slug && c.services.includes(service.value.slug)))

useSiteSeo({
  title: pageTitle,
  description: pageDesc,
  keywords: computed(() => serviceSlug.value === 'logistics'
    ? `${country.value.name}物流,${country.value.name}物流服务商,${country.value.name}美客多物流,${country.value.name}本土店物流,美客多本土店头程,美客多FULL仓,${country.value.name}清关,${country.value.name}海外仓,${country.value.keywords}`
    : `${country.value.name}${service.value.name},${country.value.keywords}`),
  path,
  jsonLd: computed(() => [
    breadcrumbJsonLd([
      { name: '首页', path: '/' },
      { name: country.value.name, path: `/${country.value.slug}` },
      { name: service.value.name, path: path.value }
    ]),
    serviceJsonLd({
      name: `${country.value.name}${service.value.name}`,
      description: pageDesc.value,
      area: country.value.en,
      serviceType: service.value.name,
      path: path.value
    }),
    faqJsonLd(faqs.value)
  ])
})
</script>

<template>
  <div v-if="country && service">
    <section class="page-hero">
      <div class="container">
        <nav class="breadcrumb" aria-label="面包屑">
          <NuxtLink to="/">首页</NuxtLink>
          <span class="sep">/</span>
          <NuxtLink :to="`/${country.slug}`">{{ country.flag }} {{ country.name }}</NuxtLink>
          <span class="sep">/</span>
          <span>{{ service.name }}</span>
        </nav>
        <h1>{{ country.flag }} {{ country.name }}{{ service.name }}服务商对接<template v-if="serviceSlug === 'logistics'">（美客多本土店）</template></h1>
        <p class="lead">{{ service.intro }}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">{{ country.name }} · {{ service.en }}</span>
          <h2>{{ service.name }}服务包含哪些环节</h2>
          <p>我们围绕中国卖家在{{ country.name }}的实际经营场景，对接覆盖关键环节的服务商。</p>
        </div>
        <div class="grid grid-3">
          <div v-for="(point, i) in service.points" :key="point.title" class="card hover">
            <div :class="['icon-badge', ['blue', 'teal', 'orange'][i % 3]]">
              {{ ['📦', '🔗', '✅'][i % 3] }}
            </div>
            <h3>{{ point.title }}</h3>
            <p>{{ point.desc }}</p>
          </div>
        </div>
        <div v-if="service.criteria" class="notice-box" style="margin-top: 28px;">
          <strong>服务商筛选标准：</strong>{{ service.criteria }}
        </div>
        <div v-if="serviceSlug === 'payment'" class="info-card" style="margin-top: 28px; border-left: 4px solid var(--orange); display: flex; flex-wrap: wrap; gap: 20px; align-items: center; justify-content: space-between;">
          <div>
            <h3 style="margin-bottom: 6px;">{{ country.name }}回款推荐：XTransfer</h3>
            <p style="font-size: 14px;">拉美收款就用 XTransfer，支持{{ country.name }}本地本币收款、7*24H 快速到账换汇，扫码即可免费开户。具体费率与条件以官方核定为准。</p>
          </div>
          <NuxtLink to="/payment" class="btn btn-primary btn-sm">查看 XTransfer 介绍与开户二维码 →</NuxtLink>
        </div>
        <div v-if="serviceSlug === 'logistics'" class="info-card" style="margin-top: 28px; border-left: 4px solid var(--orange); display: flex; flex-wrap: wrap; gap: 20px; align-items: center; justify-content: space-between;">
          <div style="max-width: 640px;">
            <h3 style="margin-bottom: 6px;">美客多本土店 + {{ country.name }}物流一站式对接</h3>
            <p style="font-size: 14px;">打算用本土公司主体开美客多（Mercado Libre）店铺？{{ country.name }}本土店注册与物流可以同步推进：先核验本地公司主体、税号与法人 KYC 方案，再匹配覆盖头程、清关与 FULL 仓入仓的物流服务商，拉美群英会全程协助比价与砍价。</p>
          </div>
          <NuxtLink :to="`/${country.slug}/company-registration`" class="btn btn-primary btn-sm">查看{{ country.name }}本土店注册报价 →</NuxtLink>
        </div>
      </div>
    </section>

    <section class="section bg-white">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">{{ country.name }}市场背景</span>
          <h2>为什么需要专业的本地服务商</h2>
        </div>
        <div class="fact-list">
          <div v-for="fact in country.marketFacts" :key="fact.label" class="fact-item">
            <span class="dot"></span>
            <div><strong>{{ fact.label }}</strong><span>{{ fact.value }}</span></div>
          </div>
        </div>
        <div v-if="otherCountries.length" style="margin-top: 32px;">
          <p style="font-weight: 700; color: var(--navy); margin-bottom: 14px;">查看其他国家{{ service.name }}：</p>
          <div class="tag-row" style="margin: 0;">
            <NuxtLink v-for="c in otherCountries" :key="c.slug" :to="`/${c.slug}/${service.slug}`" class="tag">
              {{ c.flag }} {{ c.name }}{{ service.name }} →
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container" style="max-width: 900px;">
        <div class="section-head center">
          <span class="eyebrow">常见问题</span>
          <h2>{{ country.name }}{{ service.name }} FAQ</h2>
        </div>
        <FaqAccordion :items="faqs" />
      </div>
    </section>

    <section class="section bg-white">
      <div class="container">
        <CtaBand :title="`获取${country.name}${service.name}方案`" :desc="`告诉我们平台、类目与发货/收款需求，拉美群英会为您匹配一流${service.name}服务商并给出透明报价。`" />
      </div>
    </section>
  </div>
</template>
