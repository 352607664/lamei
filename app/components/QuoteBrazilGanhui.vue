<script setup>
import { BRAZIL_GANHUI_QUOTE } from '~/data/site'
const q = BRAZIL_GANHUI_QUOTE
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
      <table class="quote-table" style="min-width: 900px;">
        <caption class="sr-only" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);">
          {{ q.title }}
        </caption>
        <thead>
          <tr>
            <th v-for="c in q.columns" :key="c">{{ c }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, i) in q.rows" :key="i">
            <td class="col-item">{{ row[0] }}</td>
            <td class="col-note">{{ row[1] }}</td>
            <td class="col-note">{{ row[2] }}</td>
            <td class="col-note">{{ row[3] }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="notice-box" style="margin-top: 18px;">
      <strong>注册包含：</strong>{{ q.regIncludes }}
    </div>

    <div class="xt-tax-block">
      <div class="xt-tax-head">
        <span class="eyebrow" style="margin-bottom: 6px;">方案说明</span>
        <h3>三档方案适用场景</h3>
      </div>
      <ul class="quote-notes">
        <li v-for="n in q.planNotes" :key="n">{{ n }}</li>
      </ul>
      <ul class="quote-notes" style="margin-top: 10px;">
        <li v-for="n in q.feeNotes" :key="n"><strong>{{ n }}</strong></li>
      </ul>
      <p style="font-size: 14px; color: var(--muted); margin-top: 14px;">
        基础服务内容：{{ q.baseServices }}<br />
        支持平台：{{ q.platforms }}
      </p>
    </div>

    <div class="notice-box">
      <strong>报价说明：</strong>{{ q.note }}
    </div>
  </div>
</template>
