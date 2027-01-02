<script setup>
import { getCountry, SERVICES, GLOBAL_FAQ, MERCADO_COMPARISON, globalFaqFor, SITE } from '~/data/site'
import { useSiteSeo, faqJsonLd, breadcrumbJsonLd, serviceJsonLd } from '~/composables/useSiteSeo'

definePageMeta({ key: route => route.fullPath })
const route = useRoute()
const slug = computed(() => String(route.params.country || ''))
const country = computed(() => getCountry(slug.value))

if (!country.value) {
  throw createError({ statusCode: 404, statusMessage: '未找到该国家频道' })
}

const faqs = computed(() => [...country.value.faq, ...globalFaqFor(country.value.slug, GLOBAL_FAQ.slice(0, 2)), ...globalFaqFor(country.value.slug, GLOBAL_FAQ.slice(6, 9))])
const comparison = computed(() => MERCADO_COMPARISON.rows.find(r => r.link.startsWith(`/${slug.value}`)))

useSiteSeo({
  title: computed(() => `${country.value.name}本土店注册（美客多）与服务商对接报价｜${SITE.name}`),
  description: computed(() => country.value.heroDesc),
  keywords: computed(() => country.value.keywords),
  path: computed(() => `/${country.value.slug}`),
  jsonLd: computed(() => [
    breadcrumbJsonLd([
      { name: '首页', path: '/' },
      { name: country.value.name, path: `/${country.value.slug}` }
    ]),
    serviceJsonLd({
      name: `${country.value.name}本土店注册与美客多服务商对接`,
      description: country.value.heroDesc,
      area: country.value.en,
      serviceType: `${country.value.name}本土店注册、美客多本土公司开店与物流服务`,
      path: `/${country.value.slug}`
    }),
    faqJsonLd(faqs.value)
  ])
})
</script>

<template>
  <div v-if="country">
    <section class="page-hero">
      <div class="container">
        <nav class="breadcrumb" aria-label="面包屑">
          <NuxtLink to="/">首页</NuxtLink>
          <span class="sep">/</span>
          <span>{{ country.flag }} {{ country.name }}</span>
        </nav>
        <h1>{{ country.flag }} {{ country.heroTitle }}</h1>
        <p class="lead">{{ country.heroDesc }}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">{{ country.name }}市场概览</span>
          <h2>{{ country.tagline }}</h2>
          <p>了解市场规则与合规要点，是选择服务商前的第一步。</p>
        </div>
        <div class="fact-list">
          <div v-for="fact in country.marketFacts" :key="fact.label" class="fact-item">
            <span class="dot"></span>
            <div><strong>{{ fact.label }}</strong><span>{{ fact.value }}</span></div>
          </div>
        </div>
      </div>
    </section>

    <section v-if="comparison" class="section bg-white">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">美客多本土店注册 · {{ country.name }}</span>
          <h2>{{ country.name }}本土店注册条件与参考报价</h2>
          <p>以本土公司主体开美客多（Mercado Libre）店铺，核心在于本地公司、税号与法人 KYC 的合规落地。以下为{{ country.name }}本土店注册的关键信息速览，报价由拉美群英会多方案比对并协助议价。</p>
        </div>
        <div class="fact-list">
          <div class="fact-item">
            <span class="dot"></span>
            <div><strong>常见主体与税号</strong><span>{{ comparison.entity }}</span></div>
          </div>
          <div class="fact-item">
            <span class="dot"></span>
            <div><strong>参考起步报价</strong><span>{{ comparison.price }}（{{ comparison.priceNote }}）</span></div>
          </div>
          <div class="fact-item">
            <span class="dot"></span>
            <div><strong>平台与合规要点</strong><span>{{ comparison.platform }}</span></div>
          </div>
        </div>
        <div style="margin-top: 26px; display: flex; flex-wrap: wrap; gap: 12px;">
          <NuxtLink :to="comparison.link" class="btn btn-primary">查看{{ country.name }}本土店注册完整方案与报价 →</NuxtLink>
          <NuxtLink :to="`/${country.slug}/logistics`" class="btn btn-outline">查看{{ country.name }}物流服务商 →</NuxtLink>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">可对接服务</span>
          <h2>{{ country.name }}服务商资源</h2>
          <p>按业务环节选择，我们会为您匹配经过筛选的一流服务商。</p>
        </div>
        <div class="grid" :class="country.services.length >= 3 ? 'grid-3' : 'grid-2'">
          <article v-for="s in country.services" :key="s" class="card hover">
            <div :class="['icon-badge', s === 'logistics' ? 'blue' : (s === 'payment' ? 'teal' : 'orange')]">
              {{ s === 'logistics' ? '🚚' : (s === 'payment' ? '💱' : '🏢') }}
            </div>
            <h3>{{ SERVICES[s].name }}</h3>
            <p>{{ SERVICES[s].intro }}</p>
            <p v-if="SERVICES[s].criteria" style="font-size: 13px; color: var(--navy); margin-top: 12px;">{{ SERVICES[s].criteria }}</p>
            <div style="margin-top: 20px;">
              <NuxtLink :to="`/${country.slug}/${s}`" class="btn btn-outline btn-sm">了解{{ SERVICES[s].name }}服务商 →</NuxtLink>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container" style="max-width: 900px;">
        <div class="section-head center">
          <span class="eyebrow">常见问题</span>
          <h2>{{ country.name }}服务商对接 FAQ</h2>
        </div>
        <FaqAccordion :items="faqs" />
      </div>
    </section>

    <section class="section bg-white">
      <div class="container">
        <CtaBand :title="`需要${country.name}服务商方案？`" :desc="`提交${country.name}市场与平台需求，拉美群英会为您匹配一流服务商与透明报价。`" />
      </div>
    </section>
  </div>
</template>
