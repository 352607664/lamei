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

    <div class="notice-box">
      <strong>报价说明：</strong>以上为「{{ ARGENTINA_QUOTE.source }}」阿根廷本土公司开店服务参考方案与公开单价。SA 类方案根据具体需求核准定价；税务申报与财税托管按实际经营情况确认，最终以双方确认的服务方案为准。
      <a :href="ARGENTINA_QUOTE.image" target="_blank" rel="noopener" style="color: var(--navy); font-weight: 700; text-decoration: underline; margin-left: 6px;">查看报价原图 →</a>
    </div>
  </div>
</template>
