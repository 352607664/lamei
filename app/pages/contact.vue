<script setup>
import { SITE } from '~/data/site'
import { useSiteSeo, organizationJsonLd, breadcrumbJsonLd } from '~/composables/useSiteSeo'

useSiteSeo({
  title: `联系咨询｜扫码添加微信对接${SITE.name}一流服务商`,
  description: `扫码添加「小彭」微信，${SITE.name}为您匹配巴西、阿根廷、墨西哥的物流、回款软件、本土公司注册与财税合规服务商，提供方案与透明报价。`,
  keywords: '拉美群英会联系,小彭微信,巴西服务商咨询,阿根廷公司注册咨询,墨西哥物流咨询,拉美出海咨询',
  path: '/contact',
  jsonLd: [
    organizationJsonLd(),
    breadcrumbJsonLd([{ name: '首页', path: '/' }, { name: '联系咨询', path: '/contact' }])
  ]
})
</script>

<template>
  <div>
    <section class="page-hero">
      <div class="container">
        <nav class="breadcrumb"><NuxtLink to="/">首页</NuxtLink><span class="sep">/</span><span>联系咨询</span></nav>
        <h1>免费对接一流服务商</h1>
        <p class="lead">扫码添加微信，告知您的目标市场与需求，我们会为您筛选匹配的服务商，提供方案与透明报价供对比。</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="contact-main">
          <div class="contact-intro">
            <span class="eyebrow">直接联系</span>
            <h2>扫码添加「小彭」微信</h2>
            <p class="lead">一对一为您对接巴西、阿根廷、墨西哥的一流服务商，节约寻找与考察的时间。</p>
            <div class="info-card" style="margin-top: 26px; box-shadow: none;">
              <div class="info-row"><span>使命</span><strong>{{ SITE.slogan }}</strong></div>
              <div class="info-row"><span>微信</span><strong>{{ SITE.contact.wechat }}</strong></div>
              <div class="info-row"><span>邮箱</span><strong>{{ SITE.contact.email }}</strong></div>
              <div class="info-row"><span>覆盖国家</span><strong>巴西 · 阿根廷 · 墨西哥</strong></div>
              <div class="info-row"><span>服务范围</span><strong>物流 · 回款软件 · 本土公司注册 · 财税合规</strong></div>
            </div>
          </div>

          <div class="contact-qr-card">
            <h3>扫码添加微信咨询</h3>
            <p>扫一扫，添加「小彭」为好友</p>
            <img :src="SITE.contact.wechatQr" alt="拉美群英会联系微信二维码" width="240" height="240" />
            <div class="qr-tip">告知目标国家与服务需求，获取匹配方案</div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
