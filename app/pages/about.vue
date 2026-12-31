<script setup>
import { SITE, COUNTRIES } from '~/data/site'
import { useSiteSeo, organizationJsonLd, breadcrumbJsonLd } from '~/composables/useSiteSeo'

useSiteSeo({
  title: `关于我们｜${SITE.name} · ${SITE.slogan}`,
  description: `${SITE.name}的使命是「${SITE.slogan}」：对接巴西、阿根廷、墨西哥一流服务商资源，让客户享受最优质的服务，节约找服务商与考察的时间。`,
  keywords: '拉美群英会,关于拉美群英会,拉美服务商平台,拉美出海服务,巴西阿根廷墨西哥服务商',
  path: '/about',
  jsonLd: [
    organizationJsonLd(),
    breadcrumbJsonLd([{ name: '首页', path: '/' }, { name: '关于我们', path: '/about' }])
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
          <span class="eyebrow">覆盖范围</span>
          <h2>聚焦拉美三大核心市场</h2>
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
