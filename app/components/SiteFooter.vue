<script setup>
import { NAV_COUNTRIES, SITE } from '~/data/site'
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
            {{ SITE.slogan }}。对接巴西、阿根廷、墨西哥一流服务商资源，让客户享受最优质的服务，节约寻找与考察服务商的时间。
          </p>
        </div>

        <div class="footer-col">
          <h4>国家频道</h4>
          <NuxtLink v-for="c in NAV_COUNTRIES" :key="c.slug" :to="`/${c.slug}`">{{ c.flag }} {{ c.name }}</NuxtLink>
        </div>

        <div class="footer-col">
          <h4>核心服务</h4>
          <NuxtLink to="/payment">XTransfer 回款软件</NuxtLink>
          <NuxtLink to="/brazil/logistics">巴西物流</NuxtLink>
          <NuxtLink to="/brazil/company-registration">巴西公司注册与报价</NuxtLink>
          <NuxtLink to="/argentina/company-registration">阿根廷公司注册与报价</NuxtLink>
          <NuxtLink to="/argentina/logistics">阿根廷物流</NuxtLink>
          <NuxtLink to="/mexico/logistics">墨西哥物流</NuxtLink>
          <NuxtLink to="/mexico/company-registration">墨西哥公司注册与报价</NuxtLink>
        </div>

        <div class="footer-col">
          <h4>关于与联系</h4>
          <NuxtLink to="/about">关于我们</NuxtLink>
          <NuxtLink to="/faq">常见问题</NuxtLink>
          <NuxtLink to="/contact">联系咨询</NuxtLink>
          <li>邮箱：{{ SITE.contact.email }}</li>
          <li>微信：{{ SITE.contact.wechat }}</li>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© {{ new Date().getFullYear() }} {{ SITE.name }} · {{ SITE.slogan }}<template v-if="SITE.icp"> ｜ {{ SITE.icp }}</template></span>
        <span>巴西 · 阿根廷 · 墨西哥 ｜ 物流 · 回款软件 · 本土公司注册 · 财税合规</span>
      </div>
    </div>
  </footer>
</template>
