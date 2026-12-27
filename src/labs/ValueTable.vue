<script setup>
import { formatDecimal } from './plot.js'

const props = defineProps({
  rows: { type: Array, default: () => [] },
  xLabel: { type: String, default: 'x' },
  yLabel: { type: String, default: 'f(x)' },
  caption: { type: String, default: 'Waardentabel' },
  highlight: { type: Function, default: null },
})

function formatCell(value) {
  if (typeof value === 'number') return Number.isFinite(value) ? formatDecimal(value) : '–'
  if (value === null || value === undefined) return '–'
  return String(value)
}

function isHighlighted(row, index) {
  if (typeof props.highlight !== 'function') return false
  try {
    return Boolean(props.highlight(row, index))
  } catch {
    return false
  }
}
</script>

<template>
  <div class="value-table-wrap">
    <table class="value-table">
      <caption>{{ caption }}</caption>
      <tbody>
        <tr>
          <th scope="row">{{ xLabel }}</th>
          <td v-for="(row, index) in rows" :key="`x-${index}`"
            :class="{ 'value-table__cell--highlight': isHighlighted(row, index) }">
            <slot name="x" :row="row" :label="formatCell(row.x)">{{ formatCell(row.x) }}</slot>
          </td>
        </tr>
        <tr>
          <th scope="row">{{ yLabel }}</th>
          <td v-for="(row, index) in rows" :key="`y-${index}`"
            :class="{ 'value-table__cell--highlight': isHighlighted(row, index) }">
            {{ formatCell(row.y) }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.value-table-wrap {
  max-width: 100%;
  min-width: 0;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}
.value-table {
  width: 100%;
  border-collapse: collapse;
  color: var(--color-ink);
  font-variant-numeric: tabular-nums;
  font-size: clamp(20px, 1.7vw, 27px);
}
.value-table caption {
  padding-block: 0 .35em;
  color: var(--color-ink);
  font-size: clamp(20px, 1.7vw, 26px);
  font-weight: 700;
  text-align: start;
}
.value-table th,
.value-table td {
  padding: .35em .65em;
  border: 1.5px solid var(--abc-rule, var(--color-line));
  text-align: center;
  line-height: 1.25;
  white-space: nowrap;
}
.value-table th {
  color: var(--color-ink);
  font-weight: 700;
  text-align: start;
}
.value-table__cell--highlight {
  color: var(--color-ink);
  background: var(--color-digital-soft);
  font-weight: 800;
  box-shadow: inset 0 0 0 3px var(--color-digital);
}
@media (max-width: 480px) {
  .value-table th,
  .value-table td {
    padding: .3em .45em;
  }
}
@media (max-height: 560px) {
  .value-table {
    font-size: clamp(14px, 2.4vw, 20px);
  }
  .value-table caption {
    padding-bottom: .15em;
    font-size: clamp(14px, 2.4vw, 20px);
  }
  .value-table th,
  .value-table td {
    padding: .18em .35em;
    border-width: 1px;
  }
}
@media (max-width: 380px) and (max-height: 460px) {
  .value-table,
  .value-table caption {
    font-size: 14px;
  }
  .value-table th,
  .value-table td {
    padding: .16em .26em;
  }
}
</style>
