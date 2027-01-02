import { SITE } from '~/data/site'

/**
 * 统一 SEO + GEO（结构化数据）注入
 * 同时接受字符串与 computed/ref，保证预渲染输出正确的静态内容
 */
export function useSiteSeo({ title, description, keywords, path = '/', jsonLd = [] } = {}) {
  const fullUrl = SITE.domain + (unref(path).startsWith('/') ? unref(path) : '/' + unref(path))
  const finalTitle = unref(title) || `${SITE.name} — ${SITE.slogan}`
  const finalDesc = unref(description) || SITE.description
  const titleHasBrand = finalTitle.includes(SITE.name)

  // 标题里已包含品牌名时，不再让全局 titleTemplate 追加「| 拉美群英会」，避免重复
  useHead({
    titleTemplate: titleHasBrand ? '%s' : `%s | ${SITE.name}`
  })

  useSeoMeta({
    title: finalTitle,
    description: finalDesc,
    keywords: unref(keywords) || SITE.name + ',拉美电商服务商,巴西,阿根廷,墨西哥',
    ogTitle: finalTitle,
    ogDescription: finalDesc,
    ogUrl: fullUrl,
    ogImage: SITE.domain + SITE.ogImage,
    twitterTitle: finalTitle,
    twitterDescription: finalDesc,
    twitterImage: SITE.domain + SITE.ogImage
  })

  const raw = unref(jsonLd)
  const list = (Array.isArray(raw) ? raw : [raw]).map(item => unref(item)).filter(Boolean)
  const scripts = list.map(data => ({ type: 'application/ld+json', innerHTML: JSON.stringify(data) }))

  useHead({
    link: [{ rel: 'canonical', href: fullUrl }],
    script: scripts
  })
}

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.name,
    alternateName: SITE.enName,
    url: SITE.domain,
    logo: SITE.domain + SITE.logo,
    image: SITE.domain + SITE.ogImage,
    description: SITE.description,
    slogan: SITE.slogan,
    mission: SITE.mission,
    areaServed: ['Brazil', 'Argentina', 'Mexico', 'Latin America'],
    knowsAbout: ['美客多本土店注册', '巴西本土店注册', '阿根廷本土店注册', '墨西哥本土店注册', '美客多本土店', '美客多（Mercado Libre）', '拉美服务商严选与避坑', '巴西物流', '阿根廷公司注册', '墨西哥公司注册', '拉美电商合规'],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      availableLanguage: ['Chinese', 'Spanish', 'Portuguese']
    }
  }
}

export function webSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.name,
    url: SITE.domain,
    description: SITE.description,
    publisher: { '@type': 'Organization', name: SITE.name },
    inLanguage: 'zh-CN'
  }
}

export function faqJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(item => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a }
    }))
  }
}

export function breadcrumbJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: SITE.domain + item.path
    }))
  }
}

export function serviceJsonLd({ name, description, area, serviceType, path }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    serviceType,
    areaServed: { '@type': 'Country', name: area },
    provider: { '@type': 'Organization', name: SITE.name, url: SITE.domain },
    url: SITE.domain + path
  }
}

export function itemListJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: SITE.domain + item.path
    }))
  }
}
