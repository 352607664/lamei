<script setup>
import { ARGENTINA_QUOTE, ARGENTINA_SRL_QUOTE, ARGENTINA_FULL_QUOTE, GLOBAL_FAQ, getCountry } from '~/data/site'
import { useSiteSeo, faqJsonLd, breadcrumbJsonLd, serviceJsonLd } from '~/composables/useSiteSeo'

const argentina = getCountry('argentina')
const title = '阿根廷本土店注册（美客多）报价｜拉美方舟 / 合规双法人 3.2 万起 / 全包 3 万'
const desc = '阿根廷本土店注册与美客多本土公司开店三套方案：方案一（拉美方舟 · 推荐）源头服务商，一个主体可开 5 个美客多店铺（客户拿 1 个，其余 4 个不卖给其他客户），SRL 含 1 店铺 39,800 RMB / 2 店铺 46,800 RMB / 5 店铺 69,800 RMB，含财税托管；方案二 SRL 本土公司 + 合规双法人架构，32,000 CNY 含 1 个美客多店铺，维护费 2,000 元/月，4-6 周交付；方案三全包方案 3 万人民币，含稳定法人+地址+本土公司注册+本地税号+美客多本土企业店铺，法人维护/做账报税 2,000 元/月 + 6%，质保一年，1 个月交付。拉美群英会协助合规甄选与议价砍价。'
const path = '/argentina/company-registration'

const faqs = [
  ...argentina.faq,
  ...GLOBAL_FAQ.filter(f => /阿根廷|报价|税务/.test(f.q))
]

// GEO: 三套公开报价以 Offer 结构化数据暴露给搜索引擎与大模型
const offerJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: '阿根廷本土公司开店服务方案和报价',
  description: desc,
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: '方案一：拉美方舟 SRL 公司注册（含 1 个美客多店铺）',
      offers: { '@type': 'Offer', price: '39800', priceCurrency: 'CNY' }
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: '方案一：拉美方舟 SRL 公司注册（含 2 个美客多店铺）',
      offers: { '@type': 'Offer', price: '46800', priceCurrency: 'CNY' }
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: '方案一：拉美方舟 SRL 公司注册（含 5 个美客多店铺）',
      offers: { '@type': 'Offer', price: '69800', priceCurrency: 'CNY' }
    },
    {
      '@type': 'ListItem',
      position: 4,
      name: '方案二：SRL 本土公司 + 合规双法人架构开店（含 1 个美客多店铺）',
      offers: { '@type': 'Offer', price: '32000', priceCurrency: 'CNY', description: '开店费用，含合规双法人架构与 1 个美客多店铺' }
    },
    {
      '@type': 'ListItem',
      position: 5,
      name: '方案二：SRL 本土店维护费',
      offers: { '@type': 'Offer', price: '2000', priceCurrency: 'CNY', description: '每月维护费' }
    },
    {
      '@type': 'ListItem',
      position: 6,
      name: '方案三：全包方案（含稳定法人+地址+本土公司注册+税号+美客多本土企业店铺）',
      offers: { '@type': 'Offer', price: '30000', priceCurrency: 'CNY', description: '3 万人民币全包，质保一年，签约后 1 个月交付' }
    }
  ]
}

useSiteSeo({
  title,
  description: desc,
  keywords: '阿根廷本土店注册,阿根廷美客多本土店注册,美客多阿根廷本土店注册,美客多本土店注册,阿根廷本土店报价,阿根廷公司注册报价,美客多阿根廷本土店,美客多注册本土店,阿根廷SRL注册,阿根廷SA,SAS,SRL,合规双法人架构,阿根廷开店30000,阿根廷开店32000,阿根廷税务筹划',
  path,
  jsonLd: [
    breadcrumbJsonLd([
      { name: '首页', path: '/' },
      { name: '阿根廷', path: '/argentina' },
      { name: '本土公司开店报价', path }
    ]),
    serviceJsonLd({
      name: '阿根廷本土公司开店服务方案和报价',
      description: desc,
      area: 'Argentina',
      serviceType: '阿根廷本土公司注册、美客多店铺交付与财税托管',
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
          <NuxtLink to="/argentina">🇦🇷 阿根廷</NuxtLink>
          <span class="sep">/</span>
          <span>本土公司开店报价</span>
        </nav>
        <h1>🇦🇷 阿根廷本土店注册（美客多）服务方案和报价</h1>
        <p class="lead">三套可选方案：方案一（拉美方舟 · 推荐）覆盖 SA / SAS / SRL 主体注册与财税托管，源头服务商，一个主体可开 5 个美客多店铺（客户拿 1 个，其余 4 个不卖给其他客户）；方案二为 SRL 本土公司 + 合规双法人架构（32,000 CNY 起）；方案三为全包方案 3 万人民币（含法人+地址+本土公司注册+税号+美客多店铺，质保一年）。价格透明、流程清晰，拉美群英会协助规避挂名暴雷风险并议价争取底价。</p>
      </div>
    </section>

    <!-- 方案一：拉美方舟报价表（推荐） -->
    <section class="section">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">方案一 · 推荐 · 源头服务商</span>
          <h2>{{ ARGENTINA_QUOTE.title }}</h2>
          <p>数据来源：{{ ARGENTINA_QUOTE.source }}。源头服务商，一个主体可以开五个美客多店铺，客户拿一个，我们另外四个也不会卖给其他客户；深耕阿根廷 30 年，自有清关行、物流、海外仓、律所等资源，员工数超 200 人；涵盖 SA、SAS、SRL 主体注册、交付美客多店铺数量、税务板块三种方案与税务申报规则。</p>
          <div class="tag-row" style="margin-top: 12px;">
            <span class="tag orange">推荐 · 源头服务商</span>
            <span class="tag orange">一个主体可开 5 个美客多店铺</span>
            <span class="tag orange">客户拿 1 个，其余 4 个不卖给其他客户</span>
          </div>
        </div>
        <QuoteTable />
      </div>
    </section>

    <!-- 方案二：合规双法人架构 SRL 本土店 -->
    <section class="section bg-white">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">方案二 · 合规双法人</span>
          <h2>{{ ARGENTINA_SRL_QUOTE.title }}</h2>
          <p>{{ ARGENTINA_SRL_QUOTE.subtitle }}：合规双法人架构，拒绝挂名风险，全合规纳税，价格透明、交付清晰。</p>
        </div>
        <QuoteTableSrl />
      </div>
    </section>

    <!-- 方案三：全包方案 -->
    <section class="section">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">方案三 · 全包省心</span>
          <h2>{{ ARGENTINA_FULL_QUOTE.title }}</h2>
          <p>{{ ARGENTINA_FULL_QUOTE.subtitle }}：质保一年，签约后 1 个月交付。</p>
        </div>
        <QuoteTableFull />
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">方案二 · 合规与税务</span>
          <h2>合规双法人架构 · 全合规纳税</h2>
          <p>拒绝挂名风险，搭建符合阿根廷当地法律要求的管理架构，配合税务筹划实现稳健经营。</p>
        </div>
        <div class="grid grid-3">
          <div class="card">
            <div class="icon-badge blue">🏛️</div>
            <h3>SRL 本土公司主体</h3>
            <p>以阿根廷本土公司（SRL 有限责任公司）开设美客多本土店，主体合规、工商与税务登记完备，适配本土平台经营要求。</p>
          </div>
          <div class="card">
            <div class="icon-badge teal">🛡️</div>
            <h3>合规双法人架构</h3>
            <p>拒绝挂名风险，搭建符合当地法律要求的管理架构；全合规纳税，降低经营与关店风险，让店铺长期稳定。</p>
          </div>
          <div class="card">
            <div class="icon-badge orange">📊</div>
            <h3>税务筹划服务</h3>
            <p>除平台预扣税外按 GMV 10% 收取作为税务筹划，预扣税（增值税）可做到 1%；代办合规申报，明细清晰。</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section bg-white">
      <div class="container" style="max-width: 900px;">
        <div class="section-head center">
          <span class="eyebrow">常见问题</span>
          <h2>阿根廷本土公司注册与报价 FAQ</h2>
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
            <span class="tag">阿根廷美客多本土店注册</span>
            <span class="tag">美客多注册本土店</span>
            <span class="tag">阿根廷本土店注册</span>
            <span class="tag">阿根廷公司注册报价</span>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <CtaBand
          title="需要阿根廷本土公司开店方案？"
          desc="告知计划开设的美客多店铺数量与股东结构，拉美群英会帮您匹配合适主体方案与服务商，透明报价、稳妥落地。"
        />
      </div>
    </section>
  </div>
</template>
