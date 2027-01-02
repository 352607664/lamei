<script setup>
import { SITE, SERVICES, GLOBAL_FAQ } from '~/data/site'
import { useSiteSeo, faqJsonLd, breadcrumbJsonLd, serviceJsonLd } from '~/composables/useSiteSeo'

const IMG = {
  qr: '/images/xt-open-account-qr.jpg',
  poster1: '/images/xt-intro-1.jpg',
  poster2: '/images/xt-intro-2.jpg',
  poster3: '/images/xt-intro-3.jpg'
}

const title = '回款软件 XTransfer｜拉美本地收款与合规结汇服务商对接'
const desc = '拉美群英会对接 XTransfer 回款软件：拉美收款就用 XTransfer，覆盖巴西、墨西哥、哥伦比亚、阿根廷、智利、秘鲁，支持本地本币收款、7*24H 快速到账换汇、亚马逊多站点回款直绑，扫码即可开户。'
const path = '/payment'

const latamCountries = ['🇧🇷 巴西', '🇲🇽 墨西哥', '🇨🇴 哥伦比亚', '🇦🇷 阿根廷', '🇨🇱 智利', '🇵🇪 秘鲁']

const advantages = [
  { icon: '💱', title: '真方便', desc: '买家付本币付款更顺畅' },
  { icon: '⚡', title: '高效率', desc: '7*24H 快速到账，快速换汇' },
  { icon: '🛡️', title: '强合规', desc: '持牌 & 合规风控助力用卡安全' },
  { icon: '💰', title: '低成本', desc: '免收开户费、入账费、管理费' }
]

const amazonPoints = [
  { icon: '📈', title: '汇率费用灵活', desc: '汇率可查，手续费按方案核对' },
  { icon: '🎧', title: '专人服务', desc: '绑定、回款问题一对一跟进' },
  { icon: '⚡', title: '办理快捷', desc: '线上申请，卖家后台直接绑定' },
  { icon: '✅', title: '收款安心', desc: '已列入亚马逊支付服务商（PSP）名单' }
]

const accountFeatures = [
  { title: '覆盖广', en: 'Extensive Reach', desc: '支持近 60 个国家/地区，深入本地市场' },
  { title: '收本币', en: 'Local Currency', desc: '买家直接支付本币，解决汇兑难题' },
  { title: '防冻卡', en: 'Secure & Compliant', desc: '顶级风控体系护航，降低冻卡风险' },
  { title: '省成本', en: 'Cost Efficiency', desc: '降低中间行手续费，大幅减少换汇成本' },
  { title: '到账快', en: 'Rapid Settlement', desc: '减少中间环节，资金最快当天到账' }
]

const globalCapabilities = [
  { title: '全球收款账户', desc: '24 小时内免费在线开户、账户长期安心使用、一个账户全球收付' },
  { title: '在线换汇', desc: '7*24h 实时兑换、随时查汇率、汇率更优' },
  { title: '全球转账', desc: '支持全球主流币种、转账至指定账户' },
  { title: '结汇提现', desc: '合规结汇提现至指定账户，7*24h 快速到账' },
  { title: '易企企结', desc: '合规结汇至对公账户，不影响退税，享优惠汇率' },
  { title: 'Pay to China', desc: '向中国供应商快速合规付款，简化线上结算' }
]

const faqs = [
  {
    q: 'XTransfer 是什么？适合拉美卖家吗？',
    a: 'XTransfer 是面向跨境外贸与电商卖家的全球收款与结汇服务平台，支持买家以本币付款、本地收款账户、在线换汇与合规结汇提现。拉美地区覆盖巴西、墨西哥、哥伦比亚、阿根廷、智利、秘鲁，支持安全合规、本地直连、资金高效收付。'
  },
  {
    q: 'XTransfer 支持亚马逊多站点回款吗？',
    a: '支持。亚马逊与 XTransfer 已达成战略合作，电商提现账户正式上线，XTransfer 已列入亚马逊支付服务商（PSP）名单。店铺回款可直接绑定电商收款账户，多站点资金统一管理，线上申请、卖家后台直接绑定。'
  },
  {
    q: 'XTransfer 开户收费吗？如何开户？',
    a: '据 XTransfer 介绍，免收开户费、入账费、管理费，支持 24 小时内免费在线开户。可通过本页「扫码开户」专属邀请二维码，进入 XTransfer 中国合伙人开户通道办理；具体费率与方案以官方核定为准。'
  },
  {
    q: '拉美本地收款账户有哪些优势？',
    a: '本地收款账户支持买家直接支付本币，覆盖近 60 个国家/地区，具备覆盖广、收本币、防冻卡、省成本、到账快五大优势，可减少中间行手续费与换汇成本，资金最快当天到账。'
  },
  ...GLOBAL_FAQ.slice(2, 3)
]

useSiteSeo({
  title,
  description: desc,
  keywords: 'XTransfer,回款软件,XTransfer拉美收款,XTransfer开户,亚马逊多站点回款,美客多本土店回款,美客多回款,拉美本地收款账户,巴西回款,墨西哥回款,阿根廷回款,合规结汇',
  path,
  jsonLd: [
    breadcrumbJsonLd([{ name: '首页', path: '/' }, { name: '回款软件', path }]),
    serviceJsonLd({
      name: 'XTransfer 拉美回款软件服务商对接',
      description: desc,
      area: 'Brazil, Argentina, Mexico, Colombia, Chile, Peru',
      serviceType: '回款软件 / 本地收款与合规结汇',
      path
    }),
    faqJsonLd(faqs)
  ]
})
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="page-hero xt-hero">
      <div class="container">
        <nav class="breadcrumb" aria-label="面包屑">
          <NuxtLink to="/">首页</NuxtLink>
          <span class="sep">/</span>
          <span>回款软件</span>
        </nav>
        <div class="xt-hero-grid">
          <div>
            <span class="xt-badge">回款软件 · XTransfer</span>
            <h1>拉美收款，就用 XTransfer</h1>
            <p class="lead">安全合规 · 本地直连 · 资金高效收付。对接 XTransfer 拉美本地收款与合规结汇服务，让买家付本币更顺畅、回款到账更快、成本更低。</p>
            <div class="hero-actions">
              <a href="#xt-open" class="btn btn-white">扫码免费开户 →</a>
              <a href="#xt-intro" class="btn xt-hero-ghost">了解 XTransfer 介绍</a>
            </div>
          </div>
          <div class="xt-hero-qr">
            <img :src="IMG.qr" alt="XTransfer 开户专属邀请二维码" width="180" height="180" />
            <span>扫码开户 · 专属邀请码</span>
          </div>
        </div>
      </div>
    </section>

    <!-- 覆盖国家 + 四大优势 -->
    <section class="section" id="xt-intro">
      <div class="container">
        <div class="section-head center">
          <span class="eyebrow">拉美地区覆盖国家</span>
          <h2>拉美收款就用 XTransfer</h2>
          <p>覆盖巴西、墨西哥、哥伦比亚、阿根廷、智利、秘鲁等拉美主要市场。</p>
        </div>
        <div class="xt-country-row">
          <span v-for="c in latamCountries" :key="c" class="xt-country">{{ c }}</span>
        </div>
        <div class="grid grid-4" style="margin-top: 34px;">
          <div v-for="a in advantages" :key="a.title" class="card hover xt-adv">
            <div class="icon-badge orange">{{ a.icon }}</div>
            <h3>{{ a.title }}</h3>
            <p>{{ a.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 亚马逊多站点回款 -->
    <section class="section bg-white">
      <div class="container">
        <div class="xt-split">
          <div>
            <span class="eyebrow">电商收款</span>
            <h2 style="font-size: clamp(26px, 3.2vw, 36px); margin-bottom: 16px;">亚马逊多站点回款可直绑 XTransfer</h2>
            <p class="lead" style="font-size: 16px; margin-bottom: 14px;">店铺回款直接绑定电商收款账户，多站点资金统一管理，跨境回款更省心。</p>
            <div class="xt-official">
              <span class="xt-check">✓</span>
              <div><strong>亚马逊官方公示</strong><span>XTransfer 已列入支付服务商（PSP）名单</span></div>
            </div>
            <p style="font-size: 14px; color: var(--muted); margin-top: 14px;">亚马逊 & XTransfer 达成战略合作 · 电商提现账户正式上线</p>
          </div>
          <div class="xt-poster">
            <a :href="IMG.poster2" target="_blank" rel="noopener" title="点击查看大图">
              <img :src="IMG.poster2" alt="亚马逊多站点回款可直绑 XTransfer 四大亮点" loading="lazy" />
            </a>
          </div>
        </div>
        <div class="grid grid-4" style="margin-top: 34px;">
          <div v-for="p in amazonPoints" :key="p.title" class="card">
            <div class="icon-badge blue">{{ p.icon }}</div>
            <h3>{{ p.title }}</h3>
            <p>{{ p.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 本地收款账户与全球能力 -->
    <section class="section">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">本地收款账户 · Local Accounts</span>
          <h2>买家直接付本币，告别汇兑省心</h2>
          <p>支持近 60 个国家/地区，1,000,000+ 全球客户信赖之选，200+ 金融机构信赖与合作。</p>
        </div>
        <div class="xt-feature-strip">
          <div v-for="f in accountFeatures" :key="f.title" class="xt-feature">
            <strong>{{ f.title }}</strong>
            <small>{{ f.en }}</small>
            <span>{{ f.desc }}</span>
          </div>
        </div>
        <div class="section-head" style="margin-top: 46px; margin-bottom: 26px;">
          <h2>一个账户，覆盖全球收付与换汇</h2>
        </div>
        <div class="grid grid-3">
          <div v-for="g in globalCapabilities" :key="g.title" class="card hover">
            <div class="icon-badge teal">▣</div>
            <h3>{{ g.title }}</h3>
            <p>{{ g.desc }}</p>
          </div>
        </div>
        <div class="xt-poster-wide">
          <a :href="IMG.poster3" target="_blank" rel="noopener" title="点击查看大图">
            <img :src="IMG.poster3" alt="XTransfer 本地收款账户与全球账户体系介绍" loading="lazy" />
          </a>
        </div>
      </div>
    </section>

    <!-- 开户二维码 -->
    <section class="section bg-white" id="xt-open">
      <div class="container">
        <div class="xt-open-card">
          <div class="xt-open-text">
            <span class="eyebrow">立即开户</span>
            <h2>扫码开通 XTransfer 外贸收款平台</h2>
            <p class="lead">使用专属邀请二维码开户，24 小时内免费在线开户，享合规本地收款、在线换汇与快速结汇服务。</p>
            <ul class="xt-open-list">
              <li>✓ 免收开户费、入账费、管理费</li>
              <li>✓ 24 小时内免费在线开户，账户长期安心使用</li>
              <li>✓ 支持亚马逊等电商平台多站点回款直绑</li>
              <li>✓ 7*24H 快速到账与实时换汇</li>
            </ul>
            <p style="font-size: 13px; color: var(--muted); margin-top: 16px;">具体费率、功能与开户条件以 XTransfer 官方核定为准。</p>
          </div>
          <div class="xt-open-qr">
            <img :src="IMG.qr" alt="XTransfer 开户专属邀请二维码" width="220" height="220" />
            <strong>专属邀请二维码</strong>
            <span>微信扫一扫，立即开户</span>
          </div>
        </div>
      </div>
    </section>

    <!-- 主海报图 -->
    <section class="section">
      <div class="container" style="max-width: 640px; text-align: center;">
        <div class="section-head center">
          <span class="eyebrow">XTransfer 介绍海报</span>
          <h2>一图看懂拉美收款</h2>
        </div>
        <a :href="IMG.poster1" target="_blank" rel="noopener" title="点击查看大图">
          <img :src="IMG.poster1" alt="XTransfer 拉美收款就用 XTransfer 介绍海报" style="width: 100%; border-radius: 16px; border: 1px solid var(--border); box-shadow: var(--shadow);" loading="lazy" />
        </a>
      </div>
    </section>

    <!-- FAQ -->
    <section class="section bg-white">
      <div class="container" style="max-width: 900px;">
        <div class="section-head center">
          <span class="eyebrow">常见问题</span>
          <h2>XTransfer 回款软件 FAQ</h2>
        </div>
        <FaqAccordion :items="faqs" />
      </div>
    </section>

    <section class="section">
      <div class="container">
        <CtaBand title="需要拉美回款与开户协助？" desc="扫码开户过程中如有疑问，或需了解适配您目标国家的回款与结汇方案，欢迎联系拉美群英会一对一咨询。" />
      </div>
    </section>
  </div>
</template>
