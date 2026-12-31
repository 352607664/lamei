<script setup>
import { BRAZIL_BADATONG_QUOTE } from '~/data/site'
const q = BRAZIL_BADATONG_QUOTE
</script>

<template>
  <div>
    <div class="highlight-grid">
      <div v-for="h in q.highlights" :key="h.label" class="highlight">
        <span>{{ h.label }}</span>
        <strong>{{ h.value }}<small>{{ h.unit }}</small></strong>
      </div>
    </div>

    <ul class="quote-notes" style="margin-bottom: 22px;">
      <li v-for="i in q.includes" :key="i">{{ i }}</li>
    </ul>

    <p class="table-scroll-hint">← 左右滑动查看完整报价表格 →</p>
    <div class="table-wrap">
      <table class="quote-table" style="min-width: 1100px;">
        <caption class="sr-only" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);">
          {{ q.title }}
        </caption>
        <thead>
          <tr>
            <th v-for="h in q.planHeaders" :key="h">{{ h }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, i) in q.plans" :key="i">
            <td class="col-item" style="min-width: 150px;">{{ row[0] }}</td>
            <td class="col-price">{{ row[1] }}</td>
            <td style="min-width: 130px;">{{ row[2] }}</td>
            <td style="min-width: 170px;">{{ row[3] }}</td>
            <td style="min-width: 110px;">{{ row[4] }}</td>
            <td style="min-width: 140px;">{{ row[5] }}</td>
            <td style="white-space: nowrap;">{{ row[6] }}</td>
            <td class="col-note">{{ row[7] }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="xt-tax-block">
      <div class="xt-tax-head">
        <span class="eyebrow" style="margin-bottom: 6px;">简易税制计税情况</span>
        <h3>简易税制（小微企业）计税</h3>
        <p>{{ q.taxLow }}</p>
      </div>
      <div class="table-wrap" style="margin-top: 18px;">
        <table class="quote-table" style="min-width: 520px;">
          <thead>
            <tr>
              <th v-for="h in q.taxRateHeaders" :key="h">{{ h }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(row, i) in q.taxRateRows" :key="i">
              <td>{{ row[0] }}</td>
              <td>{{ row[1] }}</td>
              <td class="col-price">{{ row[2] }}</td>
              <td>{{ row[3] }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <ul class="quote-notes">
        <li v-for="n in q.taxNotes" :key="n">{{ n }}</li>
      </ul>
    </div>

    <div class="notice-box">
      <strong>报价说明：</strong>{{ q.note }}
    </div>
  </div>
</template>
