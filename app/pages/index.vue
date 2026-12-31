<script setup>
import { COUNTRIES, SERVICES, SITE, GLOBAL_FAQ, ARGENTINA_QUOTE, ARGENTINA_SRL_QUOTE, ARGENTINA_FULL_QUOTE } from '~/data/site'
import {
  useSiteSeo, organizationJsonLd, webSiteJsonLd, faqJsonLd, itemListJsonLd
} from '~/composables/useSiteSeo'

useSiteSeo({
  title: `${SITE.name} — ${SITE.slogan}｜巴西·阿根廷·墨西哥服务商对接`,
  description: SITE.description,
  keywords: '拉美群英会,让拉美没有难做的生意,巴西本土店注册,美客多注册本土店,阿根廷美客多本土店注册,墨西哥美客多本土店注册,巴达通,巴盾,域外,巴税通,联合登陆,万域达,巴西物流,阿根廷公司注册,墨西哥回款软件,拉美服务商对接,美客多本土店',
  path: '/',
  jsonLd: [
    organizationJsonLd(),
    webSiteJsonLd(),
    faqJsonLd(GLOBAL_FAQ.slice(0, 4)),
    itemListJsonLd([
      { name: '巴西服务商对接', path: '/brazil' },
      { name: '阿根廷服务商对接', path: '/argentina' },
      { name: '墨西哥服务商对接', path: '/mexico' },
      { name: '回款软件', path: '/payment' },
      { name: '阿根廷本土公司开店报价', path: '/argentina/company-registration' }
    ])
  ]
})
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="hero">
      <div class="container hero-grid">
        <div>
          <span class="eyebrow">拉美出海服务商对接平台</span>
          <h1>{{ SITE.slogan }}<br /><span class="accent">对接一流服务商资源</span></h1>
          <p class="lead">
            聚焦巴西、阿根廷、墨西哥三大市场，为您精选物流、回款软件、本土公司注册与财税合规服务商。
            让客户享受最优质的服务，节约寻找与考察服务商的时间。
          </p>
          <div class="hero-actions">
            <NuxtLink to="/contact" class="btn btn-primary">免费对接服务商 →</NuxtLink>
            <NuxtLink to="/brazil/company-registration" class="btn btn-white">巴西开店报价</NuxtLink>
            <NuxtLink to="/argentina/company-registration" class="btn btn-white">阿根廷开店报价</NuxtLink>
            <NuxtLink to="/mexico/company-registration" class="btn btn-white">墨西哥开店报价</NuxtLink>
          </div>
          <div class="hero-trust">
            <div><strong>3</strong><span>拉美核心国家</span></div>
            <div><strong>物流 · 回款</strong><span>关键环节全覆盖</span></div>
            <div><strong>透明报价</strong><span>少考察、快决策</span></div>
          </div>
        </div>
        <div class="hero-visual">
          <div class="hero-emblem">
            <img :src="SITE.logo" :alt="SITE.name + '标志：拉美地图与握手'" width="380" height="380" fetchpriority="high" />
          </div>
        </div>
      </div>
    </section>

    <!-- 三国入口 -->
    <section class="section">
      <div class="container">
        <div class="section-head center">
          <span class="eyebrow">按国家选择</span>
          <h2>覆盖拉美三大核心电商市场</h2>
          <p>每个国家提供物流服务商对接，「回款软件」为独立频道，巴西、阿根廷、墨西哥均含本土公司开店方案与透明报价。</p>
        </div>
        <div class="grid grid-3">
          <article v-for="c in COUNTRIES" :key="c.slug" class="card country-card hover">
            <div class="country-banner" :class="c.slug">
              <span class="flag">{{ c.flag }}</span>
              <div>
                <div class="cname">{{ c.name }}</div>
                <div class="cen">{{ c.en }}</div>
              </div>
            </div>
            <div class="country-card-body">
              <p>{{ c.tagline }}</p>
              <div class="tag-row">
                <NuxtLink v-for="s in c.services" :key="s" :to="`/${c.slug}/${s}`" class="tag">
                  {{ SERVICES[s].name }}
                </NuxtLink>
              </div>
              <div class="card-links">
                <NuxtLink :to="`/${c.slug}`">进入{{ c.name }}频道 →</NuxtLink>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- 价值主张 -->
    <section class="section bg-white">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">为什么选择我们</span>
          <h2>把考察成本交给我们，把时间留给生意</h2>
          <p>{{ SITE.mission }}</p>
        </div>
        <div class="grid grid-4">
          <div class="card">
            <div class="icon-badge blue">🎯</div>
            <h3>严选一流资源</h3>
            <p>按资质、时效、报价与平台经验筛选服务商，减少信息不对称与试错成本。</p>
          </div>
          <div class="card">
            <div class="icon-badge orange">⏱️</div>
            <h3>节约考察时间</h3>
            <p>无需逐家搜索、反复比价与实地核验，直接获得匹配需求的候选方案。</p>
          </div>
          <div class="card">
            <div class="icon-badge teal">🧾</div>
            <h3>报价清晰透明</h3>
            <p>阿根廷本土公司开店方案与单价公开可查，关键费用与周期一目了然。</p>
          </div>
          <div class="card">
            <div class="icon-badge blue">🛡️</div>
            <h3>合规落地支持</h3>
            <p>覆盖公司主体、税务申报与本地回款，帮中国卖家稳健经营拉美市场。</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 服务矩阵 -->
    <section class="section">
      <div class="container">
        <div class="section-head center">
          <span class="eyebrow">核心服务</span>
          <h2>从物流到回款，关键环节一站对接</h2>
          <p>围绕中国卖家进入拉美最核心的三类需求，对接经过筛选的优质服务商。</p>
        </div>
        <div class="grid grid-3">
          <div class="card hover">
            <div class="icon-badge blue">🚚</div>
            <h3>拉美物流</h3>
            <p>{{ SERVICES.logistics.intro }}</p>
            <div class="tag-row" style="margin-bottom: 0;">
              <NuxtLink to="/brazil/logistics" class="tag">巴西</NuxtLink>
              <NuxtLink to="/argentina/logistics" class="tag">阿根廷</NuxtLink>
              <NuxtLink to="/mexico/logistics" class="tag">墨西哥</NuxtLink>
            </div>
          </div>
          <div class="card hover">
            <div class="icon-badge teal">💱</div>
            <h3>回款软件 · XTransfer</h3>
            <p>拉美收款就用 XTransfer：覆盖巴西、墨西哥、哥伦比亚、阿根廷、智利、秘鲁，本地本币收款、7*24H 快速到账换汇，扫码即可开户。</p>
            <div class="tag-row" style="margin-bottom: 0;">
              <NuxtLink to="/payment" class="tag orange">查看 XTransfer 介绍与开户 →</NuxtLink>
            </div>
          </div>
          <div class="card hover">
            <div class="icon-badge orange">🏢</div>
            <h3>本土公司开店</h3>
            <p>{{ SERVICES['company-registration'].intro }}</p>
            <div class="tag-row" style="margin-bottom: 0;">
              <NuxtLink to="/brazil/company-registration" class="tag orange">巴西三套方案 →</NuxtLink>
              <NuxtLink to="/argentina/company-registration" class="tag orange">阿根廷三套方案 →</NuxtLink>
              <NuxtLink to="/mexico/company-registration" class="tag orange">墨西哥两套方案 →</NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 阿根廷报价速览 -->
    <section class="section bg-white">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">透明报价示例</span>
          <h2>阿根廷本土公司开店服务方案和报价</h2>
          <p>三套方案可选：方案一（拉美方舟 · 推荐）源头服务商，一个主体可开 5 个美客多店铺（客户拿 1 个，其余 4 个不卖给其他客户），SRL 1 店铺 39,800 RMB 起；方案二为 SRL 本土公司 + 合规双法人架构（32,000 CNY 起）；方案三为全包方案 3 万人民币（含法人+地址+本土公司注册+税号+美客多店铺，质保一年）。</p>
        </div>
        <div class="grid grid-3" style="margin-bottom: 26px;">
          <div class="card" style="border-top: 4px solid var(--orange);">
            <span class="tag orange">方案一 · 推荐</span>
            <h3 style="margin: 10px 0 4px;">{{ ARGENTINA_QUOTE.source }} · 多主体方案</h3>
            <p style="margin-bottom: 16px;">源头服务商，一个主体可开 5 个美客多店铺：客户拿 1 个，另外 4 个也不会卖给其他客户；覆盖 SA / SAS / SRL 主体注册与财税托管。</p>
            <div class="highlight-grid" style="grid-template-columns: repeat(2, 1fr); gap: 12px; margin-bottom: 0;">
              <div v-for="h in ARGENTINA_QUOTE.highlights.slice(0, 4)" :key="h.label" class="highlight" style="padding: 14px 16px;">
                <span style="font-size: 12px;">{{ h.label }}</span>
                <strong style="font-size: 22px;">{{ h.value }}<small style="font-size: 11px;">{{ h.unit }}</small></strong>
              </div>
            </div>
          </div>
          <div class="card" style="border-top: 4px solid var(--navy);">
            <span class="tag">方案二</span>
            <h3 style="margin: 10px 0 4px;">合规双法人架构 · SRL 本土店</h3>
            <p style="margin-bottom: 16px;">拒绝挂名风险，全合规纳税，{{ ARGENTINA_SRL_QUOTE.highlights[2].value }}{{ ARGENTINA_SRL_QUOTE.highlights[2].unit }}交付。</p>
            <div class="highlight-grid" style="grid-template-columns: repeat(2, 1fr); gap: 12px; margin-bottom: 0;">
              <div v-for="h in ARGENTINA_SRL_QUOTE.highlights.slice(0, 4)" :key="h.label" class="highlight" style="padding: 14px 16px; border-top-color: var(--navy);">
                <span style="font-size: 12px;">{{ h.label }}</span>
                <strong style="font-size: 22px; color: var(--navy);">{{ h.value }}<small style="font-size: 11px;">{{ h.unit }}</small></strong>
              </div>
            </div>
          </div>
          <div class="card" style="border-top: 4px solid var(--teal);">
            <span class="tag" style="background: var(--teal-soft); color: #0C7A68;">方案三</span>
            <h3 style="margin: 10px 0 4px;">全包方案 · 法人+地址+店铺</h3>
            <p style="margin-bottom: 16px;">含稳定法人+地址、本土公司注册、本地税号、美客多本土企业店铺与 KYC 审核，质保一年。</p>
            <div class="highlight-grid" style="grid-template-columns: repeat(2, 1fr); gap: 12px; margin-bottom: 0;">
              <div v-for="h in ARGENTINA_FULL_QUOTE.highlights" :key="h.label" class="highlight" style="padding: 14px 16px; border-top-color: var(--teal);">
                <span style="font-size: 12px;">{{ h.label }}</span>
                <strong style="font-size: 22px; color: #0C7A68;">{{ h.value }}<small style="font-size: 11px;">{{ h.unit }}</small></strong>
              </div>
            </div>
          </div>
        </div>
        <NuxtLink to="/argentina/company-registration" class="btn btn-navy">查看三套完整报价表与方案详情 →</NuxtLink>
      </div>
    </section>

    <!-- 对接流程 -->
    <section class="section">
      <div class="container">
        <div class="section-head center">
          <span class="eyebrow">服务流程</span>
          <h2>四步完成服务商对接</h2>
        </div>
        <div class="steps">
          <div class="step"><h3>提交需求</h3><p>说明目标国家、经营平台、类目与所需服务类型。</p></div>
          <div class="step"><h3>匹配筛选</h3><p>按资质、时效、报价与平台经验筛选合适服务商。</p></div>
          <div class="step"><h3>方案比选</h3><p>获取透明方案与报价，对比后确认合作方。</p></div>
          <div class="step"><h3>落地跟进</h3><p>协助对接落地流程，覆盖注册、物流、回款与财税。</p></div>
        </div>
      </div>
    </section>

    <!-- FAQ (GEO) -->
    <section class="section bg-white">
      <div class="container" style="max-width: 900px;">
        <div class="section-head center">
          <span class="eyebrow">常见问题</span>
          <h2>关于拉美群英会与服务对接</h2>
        </div>
        <FaqAccordion :items="GLOBAL_FAQ.slice(0, 4)" />
        <div style="text-align: center; margin-top: 28px;">
          <NuxtLink to="/faq" class="btn btn-outline">查看全部常见问题 →</NuxtLink>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <CtaBand />
      </div>
    </section>
  </div>
</template>
