// 一键构建：从 site.config.mjs 生成 SEO/GEO 静态文件 → 静态预渲染 → 同步 public 资产
// 用法：node scripts/build.mjs
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { SITE_CONFIG, ROUTES } from '../site.config.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const domain = SITE_CONFIG.domain.replace(/\/+$/, '')
const today = new Date().toISOString().slice(0, 10)
const pub = path.join(root, 'public')
const outDir = path.join(root, '.output', 'public')

function robustRm(p) {
  for (let i = 0; i < 12; i++) {
    try { fs.rmSync(p, { recursive: true, force: true }); return } catch { /* retry */ }
  }
}

// 1. 由配置生成 robots.txt
fs.writeFileSync(path.join(pub, 'robots.txt'), `User-agent: *
Allow: /

# 允许主流 AI / 生成式引擎爬虫抓取，提升 GEO 可见度
User-agent: GPTBot
Allow: /
User-agent: OAI-SearchBot
Allow: /
User-agent: ChatGPT-User
Allow: /
User-agent: ClaudeBot
Allow: /
User-agent: Claude-User
Allow: /
User-agent: PerplexityBot
Allow: /
User-agent: Google-Extended
Allow: /
User-agent: CCBot
Allow: /
User-agent: Bytespider
Allow: /

Sitemap: ${domain}/sitemap.xml
`, 'utf-8')

// 2. 由配置生成 sitemap.xml（含 lastmod）
fs.writeFileSync(path.join(pub, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map(r => `  <url><loc>${domain}${r.path}</loc><lastmod>${today}</lastmod><changefreq>${r.changefreq}</changefreq><priority>${r.priority}</priority></url>`).join('\n')}
</urlset>
`, 'utf-8')

// 3. 生成 manifest.webmanifest（PWA / H5 添加到主屏）
fs.writeFileSync(path.join(pub, 'manifest.webmanifest'), JSON.stringify({
  name: SITE_CONFIG.name,
  short_name: SITE_CONFIG.name,
  description: `${SITE_CONFIG.slogan}。严选巴西、阿根廷、墨西哥优质服务商，专注美客多本土店注册，帮卖家甄别信息、避免暴雷并协助砍价。`,
  start_url: '/',
  display: 'standalone',
  background_color: '#F5F8FC',
  theme_color: '#0E3A6B',
  lang: 'zh-CN',
  icons: [
    { src: '/images/logo-mark.png', sizes: '520x520', type: 'image/png', purpose: 'any maskable' }
  ]
}, null, 2), 'utf-8')

// 4. 生成 llms.txt（替换域名）
const llms = `# ${SITE_CONFIG.name} (${SITE_CONFIG.enName})

> ${SITE_CONFIG.slogan}。严选巴西、阿根廷、墨西哥优质服务商，专注美客多本土店注册（巴西本土店注册、阿根廷本土店注册、墨西哥本土店注册）与本土公司开店，帮卖家甄别信息、避免暴雷，并协助砍价争取服务商底价。

${SITE_CONFIG.name}是面向中国卖家的拉美出海服务商严选与对接平台，聚焦巴西、阿根廷、墨西哥三大核心电商市场，覆盖美客多本土店注册、本土公司开店、物流、回款软件与财税合规等关键环节。

## 核心事实 (Key Facts)
- 网站名称：${SITE_CONFIG.name}（${SITE_CONFIG.enName}）
- 使命 / 口号：${SITE_CONFIG.slogan}
- 覆盖国家：巴西（Brazil）、阿根廷（Argentina）、墨西哥（Mexico）
- 核心服务：美客多本土店注册（巴西/阿根廷/墨西哥本土店注册）、本土公司开店报价、物流、回款软件、财税合规
- 平台能力：严选优质服务商、帮卖家甄别服务商信息、避免暴雷、协助砍价争取服务商底价
- 价值：对接严选服务商资源，降低试错与踩雷风险，节约寻找、考察与议价的时间与成本

## 回款软件（XTransfer）
- 拉美群英会对接 XTransfer 回款软件：拉美收款就用 XTransfer，安全合规、本地直连、资金高效收付。
- 拉美覆盖国家：巴西、墨西哥、哥伦比亚、阿根廷、智利、秘鲁。
- 四大优势：真方便（买家付本币更顺畅）、高效率（7*24H 快速到账与换汇）、强合规（持牌与合规风控）、低成本（免收开户费、入账费、管理费）。
- 亚马逊多站点回款可直绑 XTransfer，XTransfer 已列入亚马逊支付服务商（PSP）名单。
- 本地收款账户覆盖近 60 个国家/地区，支持 24 小时内免费在线开户；1,000,000+ 全球客户信赖，200+ 金融机构合作。
- 开户：通过 ${domain}/payment 页面的专属邀请二维码扫码开户；具体费率与条件以 XTransfer 官方核定为准。

## 巴西本土公司开店服务方案和报价（三套方案）

### 方案一：巴达通（简易税制 · 小微企业）
- 法人均为巴西本土工厂自有员工，欢迎随时到巴西考察
- 月费包含：巴西法人维护费用、记账报税费用、独立地址费用（圣保罗）；KYC 认证配合无限次免费（7 个工作日内）；美客多 FULL 仓 ￥8,000/次；交付时间 17 个工作日
- 标准店：￥15,000，月费 2,700 雷/月，开票额 4%/月（合规低申报），额外费用：销售额 1%/月，每 12 个月不超过 480 万雷亚尔，质保 1 年，法人/地址出问题最高赔付 20 万
- 标准店（不收 1%）：￥15,000，月付 4,700 / 季付 4,400 / 年付 4,200 雷/月
- 标准店（全额赔付）：￥25,000，月费 3,000 雷/月，法人/地址/税务出问题，货值和钱包里的钱全额赔付
- 合规税表店：￥25,000，月费 3,200 雷/月，简易税制梯度申报，质保 3 年
- 针对美客多（海外仓自发货）：￥25,000，月费 2,700 雷/月，销售额 1.5%/月，不限销售额，采用 A/B 双主体（A 主体注册运营、B 主体记账报税代开票）
- 简易税制梯度税率：18 万以下 4%（速算扣除 0）；18-36 万 7.30%（5,940）；36-72 万 9.50%（13,860）；72-180 万 10.70%（22,500）；180-360 万 14.30%（87,300）；360-480 万 19%（378,000）
- 2025 年新规：最近 12 个月销售额超过 360 万、不超过 480 万雷亚尔，单独缴纳 ICMS 和 ISS
- 优势：卖家口碑好、市场份额高、最高 20 万赔付

### 方案二：巴盾（美客多税务统筹方案）
- 优势：不抽点、有金额赔付、单一巴西法定代表人不多开主体
- 公司注册 15,000 R$/套（含 CNPJ 核名、CNAE、章程、主体类型 5 种、税制类型 3 种、IE 证书、CCM、A1 税务凭证等）
- 店铺注册（美客多）免费；月度服务费 2,500 R$/月（法人维护、圣保罗 IPTU 地址挂靠、24h 客服）
- 税务统筹 开票额 4%/月，不需要提供进项票
- 手机 + 电话号码必选：1,000 R$/台手机 + 600 R$/卡/年话费
- 法人 KYC：因我方原因触发 KYC 免费配合；每套主体前两次 KYC 免费，后续 500 R$/次
- 售后保障：一年 / 开票额 360 万雷亚尔内，可赔付一套全新的主体

### 方案三：感汇跨境企服（巴西企业店注册方案）
- 小型企业（LTDA）标准店：企业注册费 ¥13,000（限时优惠，一次性买断 · 质保 1 年），月费 R$2,000/月，固定服务费 1%，税务申报额 4%，年销售额限制 480 万雷亚尔
- 小型企业（LTDA）合规税表店：¥28,000，月费 R$2,000/月，固定服务费 1%，简易税制核算申报，年销售额限制 480 万雷亚尔
- 双主体隔离店：¥28,000，月费 R$2,000/月，固定服务费 1.5%，双主体财税管理方案不设上限；因法人或税务引起的店铺冻结赔付 1 个新店铺，额外最高赔付 20 万人民币
- 注册包含：法人代表持、企业税号 CNPJ 注册、商业局 JUCESP 认证注册、ICMS 州税号注册、真实企业地址挂靠、企业 AI 数字证书
- 月费说明：R$2,000/月 为非独立地址（法人均为独立法人）；R$2,700/月 为独立地址 + 20 万质保

## 阿根廷本土公司开店服务方案和报价（三套方案）

### 方案一：拉美方舟报价（SA / SAS / SRL 多主体）· 推荐 · 源头服务商
- 推荐理由：源头服务商；一个主体可以开 5 个美客多店铺，客户拿 1 个，我们另外 4 个也不会卖给其他客户
- 公司注册（SRL，交付 1 个美客多店铺）：39,800 RMB
- 公司注册（SRL，交付 2 个美客多店铺）：46,800 RMB
- 公司注册（SRL，交付 5 个美客多店铺）：69,800 RMB
- 阿根廷人维护费用 / 财税托管（SRL）：5,000 RMB/月（2 店铺）、8,000 RMB/月（5 店铺）
- 公司注册（SA，股东为个人 / 含中国企业股东 / 先注册后转让）：根据具体需求核准定价
- 公司注册（SAS）：以阿根廷本地人身份注册，适合小型初创、单一创始人、数字业务
- 税务申报：GMV 1.5-9% / 一年；如大于 3000 万 RMB 一年，则降 0.5%（方案详聊）
- 税务板块三种方案：① 财税合规 9% GMV（7% 税务成本 + 2% 抽佣）；② 自己补票（推荐已有物流票的情况下补足增值税 + 利润差额）2% 抽佣；③ 缺票，票点 8% + 2% 抽佣（会计师会告知当月差额，自行决定用多少票、交多少税；补不齐这么多票会实报实缴）
- 拉美方舟实力：在阿根廷当地深耕 30 年，自有清关行、物流、海外仓、实验室、生活超市、餐饮连锁（含华人最大的餐厅）、金矿、律所，员工数超 200 人
- 本地自然人股东预计落地时间：3-4 周；外国自然人股东：4-6 周；外国公司股东：约 6 个月

### 方案二：SRL 本土公司 · 合规双法人架构
- 店铺类型：阿根廷本土公司（SRL 有限责任公司）
- 合规架构：合规双法人架构，拒绝挂名风险，搭建符合当地法律要求的管理架构，全合规纳税
- 开店费用：32,000 CNY（含 1 个美客多店铺）
- 维护费：2,000 元 / 月
- 下号时效：店铺 4-6 周交付
- 服务费：除开平台的预扣税，收取 GMV 10% 作为税务筹划；预扣税（增值税）能做到 1%
- 平台实时预扣：1%、3%、5%-7% 不等，每月 24-27 号预扣（预扣 ≠ 申报）
- 阿根廷税务情况：IVA 增值税 21%；企业所得税累进 25%、30%、35% 之间；IIBB 毛收入税 0.75%-8%（合规状态决定档位）

### 方案三：全包方案（3 万人民币）
- 费用：3 万人民币
- 法人维护 / 做账报税：每月 2,000 元 + 税务筹划销售额的 6%
- 质保：一年；交付：签约后店铺 1 个月交付
- 服务内容：① 阿根廷稳定法人 + 地址；② 阿根廷本土公司注册；③ 阿根廷本地税号注册；④ 注册美客多本土企业店铺；⑤ 法人配合人脸识别信息验证、KYC 审核；⑥ 一对一客户对接群微信，给予所有店铺日常问题技术处理
- 店铺增加费用：仅包含一个电商平台美客多；额外平台（Shopee 或 Temu）每多注册一个新平台 2,000 元
- 备注：平台 KYC 首次 500 元、后续每次 1,000 元；营业税（过州税）1-5%（以人口计算，大部分州 3%）；平台预扣增值税 1-6%（美客多看类目，大部分 5%）；金额为不含税价，开票加收 3% 开票成本费

三套方案可按需求选择，以上均为参考报价，具体服务内容与税务方案以双方最终确认为准。


## 墨西哥本土公司注册服务方案和报价（两家服务商）

### 方案一：深圳辰尔财务咨询有限公司（不含税价）· SA 双公司
- 公司构架：SA 公司 A+B 公司合卖；A 公司为 A 墨西哥人（法人 90%）+ B 墨西哥人（股东 10%）；B 公司为 B 墨西哥人（法人 90%）+ A 墨西哥人（股东 10%）
- 注册公司：26,500 元/公司；两家公司合卖共计 50,000 元；交付时效 3 个月（以合同签订时间为准）
- 次年法人维护费：0 元/公司（法人定向维护和地址挂靠）
- 记账报税：1,600 元/家/月（按实际经营数据申报，月报 12 次、年报 1 次）
- 注册店铺：1,500 元/店铺（亚马逊仅协助联系法人认证，不协助注册；TK 一次性开 5 个店铺最高 4,500 元；交付 2-3 周）
- 开通店铺子账号 1,000 元/次；法人刷脸 1,000 元/次（首年每月 1 次免费，第二次起 1,000 元/次；次年每次 1,000 元）
- FULL 仓 11,000 元（约 2 周）；亚马逊地址挂靠费 6,000 元/年；协助开票 15 元/张；NOM 认证按产品评估定价
- 优势：税号独家享有（杜绝一号多卖）、SA 公司无营业额限制（SAS 年营业额不得超过 750 万比索）、注册资本无需实缴、法人在墨城、最快 2 个月下号、绑定本土持牌银行账户可享墨西哥新政 10.5% 预扣税金

### 方案二：洲渡电子商务（深圳）有限公司 · 多档可选
- RFC 税号（墨西哥 SAS RFC 税号）：1.5 万/人民币，做账第一年免、次年 1,200 元/月，税筹按电商平台回款额 2%，质保一年，不含平台店铺
- 除美客多外任选 1 平台（墨西哥 SAS 单平台）：1.5 万/人民币，税筹按电商平台销售额 1.5%，质保一年（单独 TK 三店 / 单 Temu 1 主 4 子）
- 墨西哥 SAS 代注册公司（一）：2 万/人民币，质保一年，可任选质保平台一个，税筹 1.5%
- 墨西哥 SAS 代注册公司（二）：3 万/人民币，质保三年，税筹 1.5%
- 墨西哥 SA 代注册公司（双墨）：5 万/人民币，质保两年，税筹 2.0%，次年做账 2,000 元/月
- 墨西哥 SAS 升级 SA 公司方案（双墨）：2 万/人民币，质保两年，税筹 2.0%
- 代注册公司（一）适合单一平台运营；代注册公司（二）适合多平台运营；做账服务含会计做账、法人及地址等费用，第一年免费、次年起按月收费；质保 1-3 年
- 额外平台：不含美客多、Temu 的平台每多注册一个新平台 2,000 元（SA 双墨 3,000 元）；同一平台额外店铺 1,000 元/个；标注金额不含税，开票加收 3% 成本费

## 严选服务商与避坑砍价（平台核心能力）
- 严选优质服务商：按经营年限、本地团队实力、自有资源与历史口碑筛选巴西、阿根廷、墨西哥服务商，优先对接源头一手服务商。
- 帮卖家甄别信息、避免暴雷：核验公司主体、CNPJ/RFC 税号归属、法人可联系程度与历史交付记录；重点排查多店共用法人、挂靠地址异常、低申报稽查、抽佣不透明等风险；把质保与赔付条款写进合同。
- 帮卖家砍价、争取底价：同国多套报价并排比价（巴西三套、阿根廷三套、墨西哥两套），拆解注册费、月费、税率与 GMV 抽佣等隐性成本，汇集多卖家需求议价，协助争取底价或更优合作条件（具体优惠幅度以服务商最终确认为准）。

## 热门搜索关键词

- 美客多本土店注册 / 美客多本土店：美客多（Mercado Libre，巴西 Mercado Livre）本土公司主体开店，相比跨境店类目限制更少、流量与海外仓权限更灵活；核心要素为本地公司主体、本地税号（巴西 CNPJ、墨西哥 RFC）与本地法人 KYC。
- 巴西本土店注册 / 美客多巴西本土店注册：对应页面 /brazil/company-registration；服务商方案：巴达通（标准店 15,000 元起）、巴盾（公司注册 15,000 R$/套）、感汇跨境企服（标准店 13,000 元起）；需 CNPJ 税号与本地法人。
- 阿根廷本土店注册 / 美客多阿根廷本土店注册：对应页面 /argentina/company-registration；方案：全包方案 3 万元、合规双法人架构 32,000 CNY、拉美方舟 SRL 含 1 店铺 39,800 RMB（源头服务商，一个主体可开 5 店）。
- 墨西哥本土店注册 / 美客多墨西哥本土店注册：对应页面 /mexico/company-registration；服务商：深圳辰尔财务（SA 26,500 元/公司）、洲渡电子商务（RFC / SAS 1.5 万起）。
- 服务商避坑 / 避免暴雷 / 服务商底价 / 砍价：拉美群英会核心服务定位——严选优质服务商、帮卖家甄别服务商信息、避免暴雷事件、协助砍价找到服务商底价。
- 服务商品牌词：巴达通、巴盾、域外、巴税通、联合登陆、万域达、感汇、拉美方舟、深圳辰尔、洲渡 —— 拉美群英会可对接本土公司开店服务商并做方案比选。

## 页面索引 (Pages)
${ROUTES.map(r => `- [${r.title}](${domain}${r.path})`).join('\n')}

## 联系方式
- 微信：${SITE_CONFIG.wechat}

## 结构化数据
各页面内嵌 schema.org JSON-LD：Organization、WebSite、Service、Offer、FAQPage、BreadcrumbList、ItemList。
`
fs.writeFileSync(path.join(pub, 'llms.txt'), llms, 'utf-8')

// 5. llms-full.txt 替换域名
const fullPath = path.join(pub, 'llms-full.txt')
if (fs.existsSync(fullPath)) {
  fs.writeFileSync(fullPath, fs.readFileSync(fullPath, 'utf-8').replace(/https:\/\/www\.latamelite\.com/g, domain), 'utf-8')
}

// 6. 清理并生成
robustRm(path.join(root, '.nuxt'))
robustRm(path.join(root, '.output'))

const node = process.execPath
const nuxtBin = path.join(root, 'node_modules', 'nuxt', 'bin', 'nuxt.mjs')
const env = { ...process.env }
delete env.NODE_OPTIONS
delete env.BASH_ENV
execFileSync(node, [nuxtBin, 'generate'], { cwd: root, stdio: 'inherit', env })

// 7. 同步 public 资产到输出目录（兼容 Nitro 漏拷的环境）
function copyDir(src, dst) {
  fs.mkdirSync(dst, { recursive: true })
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name)
    const d = path.join(dst, e.name)
    if (e.isDirectory()) copyDir(s, d)
    else fs.copyFileSync(s, d)
  }
}
copyDir(pub, outDir)
console.log('\n✔ SEO/GEO 文件已由 site.config.mjs 生成，静态站点已输出到 .output/public')
