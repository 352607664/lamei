<script setup>
import { MEXICO_ZHOUDU_QUOTE } from '~/data/site'
const q = MEXICO_ZHOUDU_QUOTE
</script>

<template>
  <div>
    <div class="highlight-grid">
      <div v-for="h in q.highlights" :key="h.label" class="highlight">
        <span>{{ h.label }}</span>
        <strong>{{ h.value }}<small>{{ h.unit }}</small></strong>
      </div>
    </div>

    <p class="table-scroll-hint">← 左右滑动查看完整报价表格 →</p>
    <div class="table-wrap">
      <table class="quote-table" style="min-width: 1200px;">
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
            <td class="col-item" style="min-width: 130px;">{{ row[0] }}</td>
            <td style="min-width: 150px;">{{ row[1] }}</td>
            <td class="col-price" style="min-width: 110px;">{{ row[2] }}</td>
            <td style="min-width: 170px;">{{ row[3] }}</td>
            <td style="min-width: 150px;">{{ row[4] }}</td>
            <td style="min-width: 130px;">{{ row[5] }}</td>
            <td class="col-note" style="min-width: 360px;">{{ row[6] }}</td>
            <td class="col-note" style="min-width: 260px;">{{ row[7] }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="xt-tax-block">
      <div class="xt-tax-head">
        <span class="eyebrow" style="margin-bottom: 6px;">报价说明</span>
        <h3>方案说明与备注</h3>
      </div>
      <ul class="quote-notes">
        <li v-for="n in q.planNotes" :key="n">{{ n }}</li>
      </ul>
    </div>

    <div class="notice-box">
      <strong>报价说明：</strong>{{ q.note }}
    </div>
  </div>
</template>
