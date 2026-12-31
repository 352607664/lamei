// https://nuxt.com/docs/api/configuration/nuxt-config
// 域名、邮箱等集中配置见项目根目录 site.config.mjs
import { SITE_CONFIG, ROUTES } from './site.config.mjs'

export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  devtools: { enabled: false },
  srcDir: 'app/',
  dir: { public: '../public' },
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'zh-CN' },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      titleTemplate: `%s | ${SITE_CONFIG.name}`,
      title: `${SITE_CONFIG.name} — ${SITE_CONFIG.slogan}`,
      meta: [
        { name: 'description', content: '拉美群英会对接巴西、阿根廷、墨西哥一流服务商资源，提供物流、回款软件、本土公司注册与财税合规服务，帮中国卖家节约考察与筛选服务商的时间。' },
        { name: 'keywords', content: '拉美群英会,巴西本土店注册,美客多注册本土店,阿根廷美客多本土店注册,墨西哥美客多本土店注册,巴达通,巴盾,域外,巴税通,联合登陆,万域达,巴西物流,阿根廷公司注册,墨西哥回款软件,拉美电商服务商,拉美合规入驻' },
        { name: 'author', content: SITE_CONFIG.name },
        { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1' },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: SITE_CONFIG.name },
        { property: 'og:locale', content: 'zh_CN' },
        { property: 'og:title', content: `${SITE_CONFIG.name} — ${SITE_CONFIG.slogan}` },
        { property: 'og:description', content: '对接一流服务商资源，覆盖巴西、阿根廷、墨西哥的物流、回款软件、本土公司注册与财税合规，让客户享受优质服务、节约考察时间。' },
        { property: 'og:image', content: `${SITE_CONFIG.domain}/images/og-image.png` },
        { property: 'og:url', content: `${SITE_CONFIG.domain}/` },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'theme-color', content: '#0E3A6B' }
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/images/logo-mark.png' },
        { rel: 'manifest', href: '/manifest.webmanifest' },
        { rel: 'canonical', href: `${SITE_CONFIG.domain}/` }
      ]
    }
  },
  nitro: {
    publicAssets: [
      { dir: 'public', maxAge: 60 * 60 * 24 * 7 }
    ],
    prerender: {
      crawlLinks: true,
      routes: ROUTES.map(r => r.path)
    }
  }
})
