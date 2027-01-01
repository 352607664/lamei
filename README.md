# 拉美群英会（LatAm Elite Association）官网

面向中国卖家的拉美出海服务商对接平台，覆盖巴西、阿根廷、墨西哥的物流、回款软件（XTransfer）、本土公司注册与财税合规。Nuxt 3 静态站点（SSG），SEO / GEO 友好。

## 快速开始

```bash
npm install          # 安装依赖（自动执行 nuxt prepare）
npm run dev          # 本地开发 http://localhost:3000
npm run build        # 一键构建（生成 SEO 文件 → 静态预渲染 → 同步静态资源）
```

构建产物位于 `.output/public/`，可直接部署到任意静态托管（Nginx / OSS / Vercel / Cloudflare Pages 等）。

## 唯一配置入口：`site.config.mjs`

上线前只需要修改这个文件：

| 字段 | 说明 |
| --- | --- |
| `domain` | 正式域名（不带末尾斜杠），canonical / sitemap / OG / JSON-LD 全部自动联动 |
| `email` | 联系邮箱 |
| `wechat` | 微信联系说明 |
| `icp` | ICP 备案号（留空则不显示） |
| `name` / `enName` / `slogan` | 品牌名称与口号 |

改完执行 `npm run build`，`robots.txt`、`sitemap.xml`、`llms.txt`、`llms-full.txt`、`manifest.webmanifest` 会按配置重新生成。

## 目录结构

```
app/
  components/   SiteHeader / SiteFooter / QuoteTable / QuoteTableSrl / FaqAccordion / CtaBand / WechatFloat
  pages/        首页、三国频道、各国物流页、三国本土公司开店报价页、回款软件(XTransfer)页、FAQ、关于、联系
  data/site.js  全站数据源（国家、服务、报价、FAQ、导航）
  composables/  useSiteSeo（meta / canonical / JSON-LD 工具）
  assets/css/   全站样式
public/         images / robots.txt / sitemap.xml / llms.txt / llms-full.txt
scripts/build.mjs  一键构建脚本（由 site.config.mjs 生成 SEO 文件并预渲染）
site.config.mjs    全站唯一配置
```

## 页面清单（13 页）

- `/` 首页
- `/brazil`、`/brazil/logistics`、`/brazil/company-registration` 巴西
- `/argentina`、`/argentina/logistics`、`/argentina/company-registration` 阿根廷
- `/mexico`、`/mexico/logistics`、`/mexico/company-registration` 墨西哥
- `/payment` 回款软件（XTransfer 专题，含开户专属邀请二维码；三国频道页不再单列回款软件模块）
- `/faq`、`/about`、`/contact`

## SEO / GEO

- 静态预渲染，纯 HTML 直出，不依赖 JS 抓取
- 每页独立 title / description / keywords / canonical / OG / Twitter Card
- JSON-LD：Organization、WebSite、Service、Offer、FAQPage、BreadcrumbList、ItemList
- `llms.txt`、`llms-full.txt` 供生成式引擎引用；`robots.txt` 放行 GPTBot / ClaudeBot / PerplexityBot 等 AI 爬虫
- 联系入口：全站右下角悬浮微信二维码 + `/contact` 页扫码添加「小彭」

## 部署提示

- 将 `.output/public/` 上传到站点根目录即可
- Nginx 建议开启 gzip/brotli，并为 `/images/`、`/_nuxt/` 设置长期缓存
- 域名上线后到 Google Search Console / 百度搜索资源平台提交 `sitemap.xml`
