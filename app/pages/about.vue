<script setup>
import { SITE, COUNTRIES, SELECTION_PILLARS } from '~/data/site'
import { useSiteSeo, organizationJsonLd, breadcrumbJsonLd, serviceJsonLd } from '~/composables/useSiteSeo'

useSiteSeo({
  title: `关于我们｜${SITE.name} · 美客多本土店注册与严选服务商`,
  description: `${SITE.name}的使命是「${SITE.slogan}」：严选巴西、阿根廷、墨西哥优质服务商，专注美客多本土店注册与本土公司开店报价，帮卖家甄别服务商信息、避免暴雷，并协助砍价争取服务商底价。`,
  keywords: '拉美群英会,关于拉美群英会,美客多本土店注册,巴西本土店注册,阿根廷本土店注册,墨西哥本土店注册,拉美服务商严选,服务商避坑,避免暴雷,服务商底价,拉美出海服务',
  path: '/about',
  jsonLd: [
    organizationJsonLd(),
    breadcrumbJsonLd([{ name: '首页', path: '/' }, { name: '关于我们', path: '/about' }]),
    serviceJsonLd({
      name: '拉美本土店服务商严选、避坑与砍价服务',
      description: '严选巴西、阿根廷、墨西哥优质服务商，帮卖家甄别服务商信息、避免暴雷，并协助砍价争取服务商底价。',
      area: 'Brazil, Argentina, Mexico',
      serviceType: '服务商甄选、风险评估与议价对接',
      path: '/about'
    })
  ]
})
</script>

<template>
  <div>
    <section class="page-hero">
      <div class="container">
        <nav class="breadcrumb"><NuxtLink to="/">首页</NuxtLink><span class="sep">/</span><span>关于我们</span></nav>
        <h1>关于{{ SITE.name }}</h1>
        <p class="lead">{{ SITE.slogan }}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="grid grid-2" style="align-items: center; gap: 48px;">
          <div>
            <span class="eyebrow">我们的使命</span>
            <h2 style="font-size: clamp(26px, 3.2vw, 36px); margin-bottom: 18px;">让拉美没有难做的生意</h2>
            <p class="lead" style="margin-bottom: 16px;">{{ SITE.mission }}</p>
            <p class="lead" style="font-size: 15px;">
              拉美市场潜力巨大，但语言、税务、清关、回款与本地合规门槛高，服务商水平参差不齐。中国卖家往往要花大量时间搜索、比价、考察，才能找到真正靠谱的合作伙伴。
            </p>
            <p class="lead" style="font-size: 15px; margin-top: 14px;">
              我们把分散的一流服务商资源聚合起来，按资质、时效、报价与平台经验做筛选，让客户直接获得匹配的方案，把宝贵的时间留给产品与增长。
            </p>
          </div>
          <div class="hero-emblem" style="background: #fff; box-shadow: var(--shadow);">
            <img :src="SITE.logo" :alt="SITE.name + '标志'" width="340" height="340" />
          </div>
        </div>
      </div>
    </section>

    <section class="section bg-white">
      <div class="container">
        <div class="section-head center">
          <span class="eyebrow">我们怎么帮卖家</span>
          <h2>严选服务商、甄别信息、避免暴雷、砍价到底价</h2>
          <p>拉美本土店服务商水平参差不齐，法人失联、税号异常、中途加价等「暴雷」事件时有发生。我们站在卖家一侧，做前置筛选与议价。</p>
        </div>
        <div class="grid grid-4">
          <div v-for="(pillar, i) in SELECTION_PILLARS" :key="pillar.title" class="card hover">
            <div :class="['icon-badge', ['blue', 'teal', 'orange', 'blue'][i % 4]]">{{ pillar.icon }}</div>
            <h3>{{ pillar.title }}</h3>
            <p>{{ pillar.desc }}</p>
          </div>
        </div>
        <div class="notice-box" style="margin-top: 26px;">
          <strong>核心定位：</strong>不只是「介绍服务商」，而是帮卖家核验主体、税号、法人与质保条款，排查暴雷风险；同时把巴西、阿根廷、墨西哥多套方案并排比价，拆解注册费、月费、税率与 GMV 抽佣，协助向服务商争取底价或更优合作条件（具体优惠幅度以服务商最终确认为准）。
          <NuxtLink to="/contact" style="font-weight: 700; margin-left: 6px;">免费咨询与比价 →</NuxtLink>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head center">
          <span class="eyebrow">覆盖范围</span>
          <h2>聚焦拉美三大核心市场</h2>
          <p>巴西本土店注册、阿根廷本土店注册、墨西哥本土店注册均提供多套服务商方案与透明报价。</p>
        </div>
        <div class="grid grid-3">
          <NuxtLink v-for="c in COUNTRIES" :key="c.slug" :to="`/${c.slug}`" class="card hover">
            <div style="font-size: 36px; margin-bottom: 10px;">{{ c.flag }}</div>
            <h3>{{ c.name }} · {{ c.en }}</h3>
            <p>{{ c.tagline }}</p>
            <p style="color: var(--orange); font-weight: 700; margin-top: 14px;">进入频道 →</p>
          </NuxtLink>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <CtaBand title="与拉美群英会一起，把生意做稳" desc="无论您刚起步还是已深耕拉美，我们都能帮您对接匹配的一流服务商。" />
      </div>
    </section>
  </div>
</template>
