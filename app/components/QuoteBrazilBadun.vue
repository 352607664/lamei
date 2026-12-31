<script setup>
import { BRAZIL_BADUN_QUOTE } from '~/data/site'
const q = BRAZIL_BADUN_QUOTE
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
            <td class="col-note" style="min-width: 420px;">{{ row[1] }}</td>
            <td class="col-price" style="min-width: 130px;">{{ row[2] }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="notice-box">
      <strong>报价说明：</strong>{{ q.note }}
    </div>
  </div>
</template>
