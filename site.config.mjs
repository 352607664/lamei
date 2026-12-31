// ============================================================
// 拉美群英会 — 全站唯一配置文件
// 只需修改这里的 domain 和 email，执行 npm run build 即可全站生效
// （canonical / OG / sitemap / robots / llms.txt / JSON-LD 自动联动）
// ============================================================
export const SITE_CONFIG = {
  // 正式域名（不要带末尾斜杠，例如 https://www.example.com）
  domain: 'https://www.latamelite.com',
  // 联系邮箱
  email: 'service@latamelite.com',
  // 联系微信号说明
  wechat: '小彭（扫码添加微信）',
  // ICP 备案号（上线后填写，留空则不显示备案行）
  icp: '',
  // 站点名称与口号
  name: '拉美群英会',
  enName: 'LatAm Elite Association',
  slogan: '让拉美没有难做的生意'
}

// 所有静态路由（同时用于 sitemap 与 Nuxt 预渲染）
export const ROUTES = [
  { path: '/', priority: '1.0', changefreq: 'weekly', title: '首页' },
  { path: '/brazil', priority: '0.9', changefreq: 'weekly', title: '巴西频道' },
  { path: '/brazil/logistics', priority: '0.8', changefreq: 'monthly', title: '巴西物流' },
  { path: '/brazil/payment', priority: '0.8', changefreq: 'monthly', title: '巴西回款软件' },
  { path: '/brazil/company-registration', priority: '0.9', changefreq: 'weekly', title: '巴西本土公司开店服务方案和报价' },
  { path: '/argentina', priority: '0.9', changefreq: 'weekly', title: '阿根廷频道' },
  { path: '/argentina/logistics', priority: '0.8', changefreq: 'monthly', title: '阿根廷物流' },
  { path: '/argentina/payment', priority: '0.8', changefreq: 'monthly', title: '阿根廷回款软件' },
  { path: '/argentina/company-registration', priority: '0.9', changefreq: 'weekly', title: '阿根廷本土公司开店服务方案和报价' },
  { path: '/mexico', priority: '0.9', changefreq: 'weekly', title: '墨西哥频道' },
  { path: '/mexico/logistics', priority: '0.8', changefreq: 'monthly', title: '墨西哥物流' },
  { path: '/mexico/payment', priority: '0.8', changefreq: 'monthly', title: '墨西哥回款软件' },
  { path: '/mexico/company-registration', priority: '0.9', changefreq: 'weekly', title: '墨西哥本土公司注册服务方案和报价' },
  { path: '/payment', priority: '0.9', changefreq: 'weekly', title: '回款软件' },
  { path: '/about', priority: '0.6', changefreq: 'monthly', title: '关于我们' },
  { path: '/faq', priority: '0.7', changefreq: 'weekly', title: '常见问题 FAQ' },
  { path: '/contact', priority: '0.7', changefreq: 'monthly', title: '联系咨询' }
]
