<script setup>
import { ARGENTINA_QUOTE } from '~/data/site'

const headings = ARGENTINA_QUOTE.headers
const rows = ARGENTINA_QUOTE.rows
const taxSpan = rows.filter(r => r.category === '产品认证').length

const displayRows = computed(() => rows.map((row, i) => {
  const catFirst = rows.findIndex(r => r.category === row.category) === i
  const catSpan = catFirst ? rows.filter(r => r.category === row.category).length : 0
  return {
    ...row,
    catSpan,
    taxSpan: i === 0 ? taxSpan : 0
  }
}))
</script>

<template>
  <div>
    <div class="highlight-grid">
      <div v-for="h in ARGENTINA_QUOTE.highlights" :key="h.label" class="highlight">
        <span>{{ h.label }}</span>
        <strong>{{ h.value }}<small>{{ h.unit }}</small></strong>
      </div>
    </div>

    <div v-if="ARGENTINA_QUOTE.strengths?.length" class="xt-tax-block" style="margin-bottom: 22px;">
      <div class="xt-tax-head">
        <span class="eyebrow" style="margin-bottom: 6px;">拉美方舟 · 公司实力</span>
        <h3>深耕阿根廷 30 年，自有全链条资源</h3>
      </div>
      <ul class="quote-notes">
        <li v-for="st in ARGENTINA_QUOTE.strengths" :key="st">{{ st }}</li>
      </ul>
    </div>

    <p class="table-scroll-hint">← 左右滑动查看完整报价表格 →</p>
    <div class="table-wrap">
      <table class="quote-table">
        <caption class="sr-only" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);">
          {{ ARGENTINA_QUOTE.title }}，数据来源：{{ ARGENTINA_QUOTE.source }}
        </caption>
        <thead>
          <tr>
            <th v-for="head in headings" :key="head">{{ head }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, i) in displayRows" :key="i">
            <td v-if="row.catSpan" :rowspan="row.catSpan" class="col-cat">{{ row.category }}</td>
            <td class="col-item">{{ row.item }}</td>
            <td class="col-price">{{ row.price }}</td>
            <td>{{ row.stores }}</td>
            <td class="col-note">{{ row.note }}</td>
            <td v-if="row.taxSpan" :rowspan="row.taxSpan">{{ ARGENTINA_QUOTE.taxNote }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="ARGENTINA_QUOTE.taxPlans?.length" class="xt-tax-block">
      <div class="xt-tax-head">
        <span class="eyebrow" style="margin-bottom: 6px;">税务板块</span>
        <h3>三种税务方案可选</h3>
      </div>
      <div class="xt-tax-grid" style="grid-template-columns: repeat(3, 1fr);">
        <div v-for="tp in ARGENTINA_QUOTE.taxPlans" :key="tp.name" class="xt-tax-item">
          <span style="font-size: 15px; color: var(--navy); font-weight: 800;">{{ tp.name }}</span>
          <strong style="font-size: 15px; line-height: 1.6;">{{ tp.desc }}</strong>
        </div>
      </div>
      <p style="font-size: 13px; color: var(--muted); margin-top: 14px; line-height: 1.7;">
        {{ ARGENTINA_QUOTE.taxPlanNote }}
      </p>
    </div>

    <div class="notice-box">
      <strong>报价说明：</strong>以上为「{{ ARGENTINA_QUOTE.source }}」阿根廷本土公司开店服务参考方案与公开单价。SA 类方案根据具体需求核准定价；税务申报与财税托管按实际经营情况确认，最终以双方确认的服务方案为准。
      <a :href="ARGENTINA_QUOTE.image" target="_blank" rel="noopener" style="color: var(--navy); font-weight: 700; text-decoration: underline; margin-left: 6px;">查看报价原图 →</a>
    </div>
  </div>
</template>
