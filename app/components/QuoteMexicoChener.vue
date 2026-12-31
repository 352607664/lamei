<script setup>
import { MEXICO_CHENER_QUOTE } from '~/data/site'
const q = MEXICO_CHENER_QUOTE
</script>

<template>
  <div>
    <div class="highlight-grid">
      <div v-for="h in q.highlights" :key="h.label" class="highlight">
        <span>{{ h.label }}</span>
        <strong>{{ h.value }}<small>{{ h.unit }}</small></strong>
      </div>
    </div>

    <div class="xt-tax-block">
      <div class="xt-tax-head">
        <span class="eyebrow" style="margin-bottom: 6px;">公司构架</span>
        <h3>SA 公司：A + B 公司合卖</h3>
      </div>
      <ul class="quote-notes">
        <li v-for="s in q.structure" :key="s">{{ s }}</li>
      </ul>
      <ul class="quote-notes" style="margin-top: 12px;">
        <li v-for="a in q.advantages" :key="a">{{ a }}</li>
      </ul>
    </div>

    <p class="table-scroll-hint">← 左右滑动查看完整报价表格 →</p>
    <div class="table-wrap">
      <table class="quote-table" style="min-width: 820px;">
        <caption class="sr-only" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);">
          {{ q.title }}
        </caption>
        <thead>
          <tr>
            <th v-for="h in q.headers" :key="h">{{ h }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, i) in q.rows" :key="i">
            <td class="col-item">{{ row[0] }}</td>
            <td class="col-price" style="min-width: 130px;">{{ row[1] }}</td>
            <td class="col-note" style="min-width: 420px;">{{ row[2] }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="notice-box">
      <strong>报价说明：</strong>{{ q.note }}
    </div>
  </div>
</template>
