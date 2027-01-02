<script setup>
import { NAV_COUNTRIES, SITE, HOT_KEYWORDS } from '~/data/site'
</script>

<template>
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="footer-brand">
            <img :src="SITE.logo" :alt="SITE.name" width="48" height="48" />
            <strong>{{ SITE.name }}</strong>
          </div>
          <p style="font-size: 14px; max-width: 300px; line-height: 1.8;">
            {{ SITE.slogan }}。严选巴西、阿根廷、墨西哥优质服务商，专注美客多本土店注册与本土公司开店，帮卖家甄别信息、避免暴雷，并协助砍价争取底价。
          </p>
        </div>

        <div class="footer-col">
          <h4>国家频道</h4>
          <NuxtLink v-for="c in NAV_COUNTRIES" :key="c.slug" :to="`/${c.slug}`">{{ c.flag }} {{ c.name }}</NuxtLink>
        </div>

        <div class="footer-col">
          <h4>核心服务</h4>
          <NuxtLink to="/payment">XTransfer 回款软件</NuxtLink>
          <NuxtLink to="/brazil/logistics">巴西物流（美客多本土店）</NuxtLink>
          <NuxtLink to="/brazil/company-registration">巴西本土店注册与报价</NuxtLink>
          <NuxtLink to="/argentina/company-registration">阿根廷本土店注册与报价</NuxtLink>
          <NuxtLink to="/argentina/logistics">阿根廷物流（美客多本土店）</NuxtLink>
          <NuxtLink to="/mexico/logistics">墨西哥物流（美客多本土店）</NuxtLink>
          <NuxtLink to="/mexico/company-registration">墨西哥本土店注册与报价</NuxtLink>
        </div>

        <div class="footer-col">
          <h4>关于与联系</h4>
          <NuxtLink to="/about">关于我们</NuxtLink>
          <NuxtLink to="/faq">常见问题</NuxtLink>
          <NuxtLink to="/contact">联系咨询</NuxtLink>
          <li>微信：{{ SITE.contact.wechat }}</li>
        </div>
      </div>

      <div class="footer-keywords" style="margin-top: 22px; padding-top: 18px; border-top: 1px solid rgba(255,255,255,.14);">
        <p style="font-size: 12px; opacity: .65; margin-bottom: 8px; letter-spacing: .04em;">热门搜索</p>
        <div style="display: flex; flex-wrap: wrap; gap: 8px 14px;">
          <NuxtLink
            v-for="k in HOT_KEYWORDS"
            :key="k.text"
            :to="k.path"
            style="font-size: 13px; opacity: .85; color: inherit; text-decoration: none;"
          >{{ k.text }}</NuxtLink>
        </div>
      </div>

      <div class="footer-bottom">
        <span>© {{ new Date().getFullYear() }} {{ SITE.name }} · {{ SITE.slogan }}<template v-if="SITE.icp"> ｜ {{ SITE.icp }}</template></span>
        <span>巴西 · 阿根廷 · 墨西哥 ｜ 美客多本土店注册 · 物流 · 回款软件 · 财税合规</span>
      </div>
    </div>
  </footer>
</template>
