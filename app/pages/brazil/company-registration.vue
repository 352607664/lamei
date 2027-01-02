<script setup>
import { BRAZIL_BADATONG_QUOTE, BRAZIL_BADUN_QUOTE, BRAZIL_GANHUI_QUOTE, GLOBAL_FAQ, getCountry } from '~/data/site'
import { useSiteSeo, faqJsonLd, breadcrumbJsonLd, serviceJsonLd } from '~/composables/useSiteSeo'

const brazil = getCountry('brazil')
const title = '巴西本土店注册（美客多）报价｜巴达通 / 巴盾 / 感汇三套方案对比'
const desc = '巴西本土店注册与美客多本土公司开店三套方案对比：巴达通（简易税制）标准店 15,000 元起、月费 2,700 雷/月起，最高 20 万赔付；巴盾（美客多税务统筹）公司注册 15,000 R$/套、月费 2,500 R$/月、不抽点；感汇跨境企服标准店 13,000 元起、月费 2,000 雷/月起。拉美群英会协助比选服务商资质、避开暴雷风险并议价争取底价。'
const path = '/brazil/company-registration'

const faqs = [
  ...brazil.faq,
  ...GLOBAL_FAQ.filter(f => /巴西|报价/.test(f.q))
]

// GEO: 三套公开报价以 Offer 结构化数据暴露给搜索引擎与大模型
const offerJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: '巴西本土公司开店服务方案和报价',
  description: desc,
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: '方案一：巴达通（简易税制）标准店',
      offers: { '@type': 'Offer', price: '15000', priceCurrency: 'CNY', description: '巴西本土公司开店，月费 2,700 雷/月起，最高 20 万赔付' }
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: '方案一：巴达通（简易税制）全额赔付标准店',
      offers: { '@type': 'Offer', price: '25000', priceCurrency: 'CNY', description: '法人、地址、税务出问题，货值和钱包里的钱全额赔付' }
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: '方案二：巴盾 巴西本土公司美客多税务统筹（公司注册）',
      offers: { '@type': 'Offer', price: '15000', priceCurrency: 'BRL', description: '公司注册 15,000 R$/套，月度服务费 2,500 R$/月，不抽点' }
    },
    {
      '@type': 'ListItem',
      position: 4,
      name: '方案三：感汇跨境企服 小型企业（LTDA）标准店',
      offers: { '@type': 'Offer', price: '13000', priceCurrency: 'CNY', description: '限时优惠，一次性买断 · 质保 1 年' }
    },
    {
      '@type': 'ListItem',
      position: 5,
      name: '方案三：感汇跨境企服 合规税表店 / 双主体隔离店',
      offers: { '@type': 'Offer', price: '28000', priceCurrency: 'CNY', description: '一次性买断 · 质保 1 年' }
    }
  ]
}

useSiteSeo({
  title,
  description: desc,
  keywords: '巴西本土店注册,美客多巴西本土店注册,美客多本土店注册,巴西本土公司开店,巴西公司注册报价,巴西CNPJ,巴西本土店,巴达通,巴盾,感汇跨境企服,域外,巴税通,联合登陆,万域达,美客多注册本土店,美客多巴西,巴西简易税制,巴西税务统筹',
  path,
  jsonLd: [
    breadcrumbJsonLd([
      { name: '首页', path: '/' },
      { name: '巴西', path: '/brazil' },
      { name: '本土公司开店报价', path }
    ]),
    serviceJsonLd({
      name: '巴西本土公司开店服务方案和报价',
      description: desc,
      area: 'Brazil',
      serviceType: '巴西本土公司注册（CNPJ）、法人维护、记账报税与美客多店铺交付',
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
          <NuxtLink to="/brazil">🇧🇷 巴西</NuxtLink>
          <span class="sep">/</span>
          <span>本土公司开店报价</span>
        </nav>
        <h1>🇧🇷 巴西本土店注册（美客多）服务方案和报价</h1>
        <p class="lead">三套可选方案：方案一巴达通（简易税制，最高 20 万赔付，卖家口碑好、市场份额高）；方案二巴盾（美客多税务统筹，不抽点，有金额赔付）；方案三感汇跨境企服（标准店 / 合规税表店 / 双主体隔离店）。价格透明、流程清晰，拉美群英会协助核验服务商资质避免暴雷，并帮你比价砍价争取底价。</p>
      </div>
    </section>

    <!-- 方案一：巴达通 -->
    <section class="section">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">方案一 · 简易税制</span>
          <h2>{{ BRAZIL_BADATONG_QUOTE.title }}</h2>
          <p>{{ BRAZIL_BADATONG_QUOTE.subtitle }}。卖家口碑好、市场份额高，法人、地址出问题最高赔付 20 万。</p>
          <div class="tag-row" style="margin-top: 12px;">
            <span v-for="b in BRAZIL_BADATONG_QUOTE.badges" :key="b" class="tag orange">{{ b }}</span>
          </div>
        </div>
        <QuoteBrazilBadatong />
      </div>
    </section>

    <!-- 方案二：巴盾 -->
    <section class="section bg-white">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">方案二 · 美客多税务统筹</span>
          <h2>{{ BRAZIL_BADUN_QUOTE.title }}</h2>
          <p>{{ BRAZIL_BADUN_QUOTE.subtitle }}。</p>
          <div class="tag-row" style="margin-top: 12px;">
            <span v-for="b in BRAZIL_BADUN_QUOTE.badges" :key="b" class="tag">{{ b }}</span>
          </div>
        </div>
        <QuoteBrazilBadun />
      </div>
    </section>

    <!-- 方案三：感汇跨境企服 -->
    <section class="section">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">方案三 · 标准店 / 合规税表店 / 双主体隔离店</span>
          <h2>{{ BRAZIL_GANHUI_QUOTE.title }}</h2>
          <p>{{ BRAZIL_GANHUI_QUOTE.subtitle }}，一次性买断 · 质保 1 年。</p>
          <div class="tag-row" style="margin-top: 12px;">
            <span v-for="b in BRAZIL_GANHUI_QUOTE.badges" :key="b" class="tag orange">{{ b }}</span>
          </div>
        </div>
        <QuoteBrazilGanhui />
      </div>
    </section>

    <section class="section bg-white">
      <div class="container" style="max-width: 900px;">
        <div class="section-head center">
          <span class="eyebrow">常见问题</span>
          <h2>巴西本土公司注册与报价 FAQ</h2>
        </div>
        <FaqAccordion :items="faqs" />
        <div style="text-align: center; margin-top: 28px;">
          <NuxtLink to="/contact" class="btn btn-primary">咨询适合我的落地方案 →</NuxtLink>
        </div>
      </div>
    </section>


    <section class="section" style="padding-top: 0;">
      <div class="container">
        <div class="section-head center" style="margin-bottom: 14px;">
          <span class="eyebrow">相关搜索</span>
        </div>
        <div class="tag-row" style="justify-content: center;">
            <span class="tag">巴西本土店注册</span>
            <span class="tag">美客多注册本土店</span>
            <span class="tag">巴达通</span>
            <span class="tag">巴盾</span>
            <span class="tag">域外</span>
            <span class="tag">巴税通</span>
            <span class="tag">联合登陆</span>
            <span class="tag">万域达</span>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <CtaBand
          title="需要巴西本土公司开店方案？"
          desc="告知计划开设的店铺数量、经营平台与预算，拉美群英会帮您匹配巴达通 / 巴盾 / 感汇三套方案中最合适的一家，透明报价、稳妥落地。"
        />
      </div>
    </section>
  </div>
</template>
