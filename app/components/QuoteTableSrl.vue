<script setup>
import { ARGENTINA_SRL_QUOTE } from '~/data/site'
</script>

<template>
  <div>
    <div class="highlight-grid">
      <div v-for="h in ARGENTINA_SRL_QUOTE.highlights" :key="h.label" class="highlight">
        <span>{{ h.label }}</span>
        <strong>{{ h.value }}<small>{{ h.unit }}</small></strong>
      </div>
    </div>

    <div class="table-wrap">
      <table class="quote-table" style="min-width: 620px;">
        <caption class="sr-only" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);">
          {{ ARGENTINA_SRL_QUOTE.title }}：{{ ARGENTINA_SRL_QUOTE.subtitle }}
        </caption>
        <thead>
          <tr>
            <th>报价项目</th>
            <th>说明</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="s in ARGENTINA_SRL_QUOTE.specs" :key="s.item">
            <td class="col-item">{{ s.item }}</td>
            <td class="col-note" style="min-width: 360px;">{{ s.value }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="xt-tax-block">
      <div class="xt-tax-head">
        <span class="eyebrow" style="margin-bottom: 6px;">税务说明</span>
        <h3>阿根廷税务情况</h3>
        <p>{{ ARGENTINA_SRL_QUOTE.withholding }}</p>
      </div>
      <div class="xt-tax-grid">
        <div v-for="t in ARGENTINA_SRL_QUOTE.taxFacts" :key="t.label" class="xt-tax-item">
          <span>{{ t.label }}</span>
          <strong>{{ t.value }}</strong>
        </div>
      </div>
    </div>

    <div class="notice-box">
      <strong>报价说明：</strong>{{ ARGENTINA_SRL_QUOTE.note }}
    </div>
  </div>
</template>
