<script setup>
import { COUNTRIES, SERVICES, SITE, GLOBAL_FAQ, SELECTION_PILLARS, MERCADO_COMPARISON, HOT_KEYWORDS, ARGENTINA_QUOTE, ARGENTINA_SRL_QUOTE, ARGENTINA_FULL_QUOTE } from '~/data/site'
import {
  useSiteSeo, organizationJsonLd, webSiteJsonLd, faqJsonLd, itemListJsonLd
} from '~/composables/useSiteSeo'

useSiteSeo({
  title: `${SITE.name} — 美客多本土店注册与严选服务商｜巴西·阿根廷·墨西哥`,
  description: SITE.description,
  keywords: '拉美群英会,让拉美没有难做的生意,美客多本土店注册,巴西本土店注册,阿根廷本土店注册,墨西哥本土店注册,美客多巴西本土店注册,美客多阿根廷本土店注册,美客多墨西哥本土店注册,美客多本土店,美客多注册本土店,拉美服务商严选,服务商避坑,服务商暴雷,服务商底价,砍价,巴西服务商,阿根廷公司注册,巴达通,巴盾,域外,巴税通,联合登陆,万域达',
  path: '/',
  jsonLd: [
    organizationJsonLd(),
    webSiteJsonLd(),
    faqJsonLd(GLOBAL_FAQ),
    itemListJsonLd([
      { name: '巴西本土店注册报价', path: '/brazil/company-registration' },
      { name: '阿根廷本土店注册报价', path: '/argentina/company-registration' },
      { name: '墨西哥本土店注册报价', path: '/mexico/company-registration' },
      { name: '巴西服务商对接', path: '/brazil' },
      { name: '阿根廷服务商对接', path: '/argentina' },
      { name: '墨西哥服务商对接', path: '/mexico' }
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
          <span class="eyebrow">拉美出海服务商严选与对接平台</span>
          <h1>{{ SITE.slogan }}<br /><span class="accent">美客多本土店注册与服务商严选</span></h1>
          <p class="lead">
            聚焦巴西、阿根廷、墨西哥三大市场，提供美客多本土店注册与本土公司开店优质服务商。
            我们帮卖家甄别服务商信息、避免暴雷事件，并协助砍价，帮你找到服务商底价。
          </p>
          <div class="hero-actions">
            <NuxtLink to="/contact" class="btn btn-primary">免费对接并询价砍价 →</NuxtLink>
            <NuxtLink to="/brazil/company-registration" class="btn btn-white">巴西本土店注册报价</NuxtLink>
            <NuxtLink to="/argentina/company-registration" class="btn btn-white">阿根廷本土店注册报价</NuxtLink>
            <NuxtLink to="/mexico/company-registration" class="btn btn-white">墨西哥本土店注册报价</NuxtLink>
          </div>
          <div class="hero-trust">
            <div><strong>严选资源</strong><span>优质服务商直供</span></div>
            <div><strong>甄别 · 避坑</strong><span>帮卖家避免暴雷</span></div>
            <div><strong>砍价 · 底价</strong><span>多方案比价议价</span></div>
          </div>
        </div>
        <div class="hero-visual">
          <div class="hero-emblem">
            <img :src="SITE.logo" :alt="SITE.name + '标志：拉美地图与握手'" width="380" height="380" fetchpriority="high" />
          </div>
        </div>
      </div>
    </section>

    <!-- 严选服务商：甄别信息 / 避免暴雷 / 砍价底价 -->
    <section class="section bg-white">
      <div class="container">
        <div class="section-head center">
          <span class="eyebrow">严选服务商 · 避坑 · 砍价</span>
          <h2>不只提供服务商，更帮卖家甄别信息、避免暴雷、砍到底价</h2>
          <p>拉美本土店服务商水平参差不齐，法人失联、税号异常、中途加价等「暴雷」事件时有发生。拉美群英会站在卖家一侧做前置筛选与议价。</p>
        </div>
        <div class="grid grid-4">
          <div v-for="(pillar, i) in SELECTION_PILLARS" :key="pillar.title" class="card hover">
            <div :class="['icon-badge', ['blue', 'teal', 'orange', 'blue'][i % 4]]">{{ pillar.icon }}</div>
            <h3>{{ pillar.title }}</h3>
            <p>{{ pillar.desc }}</p>
          </div>
        </div>
        <div class="notice-box" style="margin-top: 26px;">
          <strong>卖家怎么开始？</strong>告诉我们目标国家（巴西 / 阿根廷 / 墨西哥）、计划入驻的平台（美客多 Mercado Libre、Shopee、TikTok Shop 等）与月销售规模，我们会调取对应国家的多套服务商方案并排对比，帮你把报价里的隐性成本挑出来、把该要的质保写进合同，并代表你去谈更好的合作价格。
          <NuxtLink to="/contact" style="font-weight: 700; margin-left: 6px;">立即获取比价方案 →</NuxtLink>
        </div>
      </div>
    </section>

    <!-- 三国入口 -->
    <section class="section">
      <div class="container">
        <div class="section-head center">
          <span class="eyebrow">按国家选择</span>
          <h2>覆盖拉美三大核心电商市场</h2>
          <p>巴西本土店注册、阿根廷本土店注册、墨西哥本土店注册均提供多套透明报价与物流服务商对接。</p>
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

    <!-- 美客多本土店注册三国对比（GEO 表格） -->
    <section class="section bg-white">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">美客多本土店注册 · GEO 速览</span>
          <h2>美客多本土店注册怎么选？巴西 / 阿根廷 / 墨西哥方案与价格对比</h2>
          <p>美客多（Mercado Libre，巴西称 Mercado Livre）本土店以当地公司主体和本地税号注册，相比跨境店通常拥有更少的类目限制、更好的平台流量倾斜与更灵活的海外仓权限。以下是三国本土店注册的核心条件与参考起步价格，所有报价均由拉美群英会协助多方案对比与议价。</p>
        </div>
        <div class="table-wrap">
          <table class="quote-table" style="min-width: 860px;">
            <thead>
              <tr><th v-for="h in MERCADO_COMPARISON.headers" :key="h">{{ h }}</th></tr>
            </thead>
            <tbody>
              <tr v-for="r in MERCADO_COMPARISON.rows" :key="r.link">
                <td class="col-item">{{ r.country }}</td>
                <td>{{ r.entity }}</td>
                <td class="col-price">{{ r.price }}<br /><small style="font-weight: 400; color: var(--muted); white-space: normal;">{{ r.priceNote }}</small></td>
                <td style="min-width: 260px;">{{ r.platform }}</td>
                <td style="white-space: nowrap;"><NuxtLink :to="r.link" style="font-weight: 700;">{{ r.linkText }}</NuxtLink></td>
              </tr>
            </tbody>
          </table>
        </div>
        <p style="font-size: 13px; color: var(--muted); margin-top: 12px;">注：以上为各服务商参考起步报价，不含税，最终费用与优惠幅度以双方确认方案为准。选择时建议同时核算月费、法人维护费与税务抽佣，避免只看首年注册低价。</p>
      </div>
    </section>

    <!-- 价值主张 -->
    <section class="section">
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
            <p>巴西、阿根廷、墨西哥本土店注册方案与单价公开可查，注册费、月费与税率一目了然。</p>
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

    <!-- 热门搜索关键词内链（SEO / GEO） -->
    <section class="section bg-white">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">热门搜索</span>
          <h2>大家都在搜：美客多本土店注册与拉美本土公司开店</h2>
          <p>按关键词快速直达对应报价页、国家频道与物流服务页。</p>
        </div>
        <div class="tag-row" style="margin: 0;">
          <NuxtLink v-for="k in HOT_KEYWORDS" :key="k.text" :to="k.path" class="tag">{{ k.text }} →</NuxtLink>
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
        <FaqAccordion :items="GLOBAL_FAQ" />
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
