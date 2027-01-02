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
        { name: 'description', content: '拉美群英会严选巴西、阿根廷、墨西哥优质服务商，专注美客多本土店注册（巴西本土店注册、阿根廷本土店注册、墨西哥本土店注册）与本土公司开店报价，帮卖家甄别服务商信息、避免暴雷，并协助砍价争取服务商底价。' },
        { name: 'keywords', content: '拉美群英会,美客多本土店注册,美客多本土店,美客多注册本土店,巴西本土店注册,阿根廷本土店注册,墨西哥本土店注册,美客多巴西本土店注册,美客多阿根廷本土店注册,美客多墨西哥本土店注册,巴西本土店,阿根廷本土店,墨西哥本土店,巴达通,巴盾,感汇,域外,巴税通,联合登陆,万域达,巴西公司注册,阿根廷公司注册,墨西哥公司注册,拉美服务商避坑,服务商底价' },
        { name: 'author', content: SITE_CONFIG.name },
        { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1' },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: SITE_CONFIG.name },
        { property: 'og:locale', content: 'zh_CN' },
        { property: 'og:title', content: `${SITE_CONFIG.name} — ${SITE_CONFIG.slogan}` },
        { property: 'og:description', content: '严选巴西、阿根廷、墨西哥优质服务商，专注美客多本土店注册（巴西/阿根廷/墨西哥本土店注册），帮卖家甄别信息、避免暴雷，并协助砍价争取底价。' },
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
