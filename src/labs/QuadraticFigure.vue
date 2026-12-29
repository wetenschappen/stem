<script setup>
import { computed } from 'vue'
import CoordinatePlane from './CoordinatePlane.vue'
import { formatDecimal } from './plot.js'
import { quadraticObservation, quadraticValue } from './quadratic-function.js'

const props = defineProps({
  a: { type: Number, required: true },
  p: { type: Number, required: true },
  q: { type: Number, required: true },
  domain: { type: Array, required: true },
  range: { type: Array, required: true },
  reference: { type: Number, default: null },
  description: { type: String, default: '' },
})
const curves = computed(() => {
  const { a, p, q, reference } = props
  const actual = { id: 'actual', fn: x => quadraticValue(a, p, q, x) }
  if (reference === null || reference === a) return [actual]
  return [{ id: 'reference', fn: x => quadraticValue(reference, p, q, x), color: 'var(--color-ink)', dashed: true }, actual]
})
const points = computed(() => props.a ? [{ id: 'vertex', x: props.p, y: props.q, label: 'T' }] : [])
const description = computed(() => props.description || (props.a === 0
  ? `Horizontale rechte op y = ${formatDecimal(props.q)}.`
  : `Top T (${formatDecimal(props.p)}; ${formatDecimal(props.q)}). ${quadraticObservation(props.a, props.reference ?? 1)}`))
</script>

<template>
  <CoordinatePlane class="quadratic-figure" equal-units :domain="domain" :range="range"
    :curves="curves" :points="points" :aria-label="description" />
</template>

<style scoped>
.quadratic-figure {
  --quad-tick-font: 32px;
  --quad-axis-font: 36px;
  --quad-point-font: 40px;
  --quad-curve-width: 6px;
}
.quadratic-figure :deep(.coordinate-plane__tick-label),
.quadratic-figure :deep(.coordinate-plane__origin) { font-size: var(--quad-tick-font); }
.quadratic-figure :deep(.coordinate-plane__ticks text) {
  paint-order: stroke;
  stroke: var(--abc-sheet, var(--color-panel));
  stroke-width: 7px;
  stroke-linejoin: round;
}
.quadratic-figure :deep(.coordinate-plane__origin) { transform: translate(-12px, -58px); }
.quadratic-figure :deep(.coordinate-plane__axis-label) { font-size: var(--quad-axis-font); }
.quadratic-figure :deep(.coordinate-plane__axis-label--y) { transform: translateY(14px); }
.quadratic-figure :deep(.coordinate-plane__point-label) { font-size: var(--quad-point-font); }
.quadratic-figure :deep(.coordinate-plane__curve) { stroke-width: var(--quad-curve-width); }
.quadratic-figure :deep(.coordinate-plane__curve--dashed) { stroke-width: calc(var(--quad-curve-width) * .65); stroke-dasharray: 14 12; }
@media (max-height: 560px) {
  .quadratic-figure {
    --quad-tick-font: 57px;
    --quad-point-font: 54px;
    --quad-axis-font: 46px;
    --quad-curve-width: 10px;
  }
  .quadratic-figure :deep(.coordinate-plane__tick-label--minor),
  .quadratic-figure :deep(.coordinate-plane__tick-label--edge) { display: none; }
  .quadratic-figure :deep(.coordinate-plane__axes line) { stroke-width: 5px; }
  .quadratic-figure :deep(.coordinate-plane__axis-label--x) { transform: translateY(-24px); }
  .quadratic-figure :deep(.coordinate-plane__point) { r: 12px; }
}
</style>
