<script setup>
import { computed } from 'vue'
import MathText from '../guided/MathText.vue'
import { inlineMath } from '../guided/rational.js'
import CoordinatePlane from './CoordinatePlane.vue'
import {
  lineFormula, linearSystemSolution, pointLabel, sameLine, solutionInWindow, systemObservation,
  visibleLineSegment,
} from './linear-system.js'

const props = defineProps({
  first: { type: Object, required: true },
  second: { type: Object, required: true },
  domain: { type: Array, default: () => [-3.75, 8.75] },
  range: { type: Array, default: () => [-2.75, 6.75] },
  reference: { type: Object, default: null },
  description: { type: String, default: '' },
  showLegend: { type: Boolean, default: true },
  showSolutionDetails: { type: Boolean, default: true },
})

const referenceVisible = computed(() => Boolean(props.reference) && !sameLine(props.reference, props.second))
const solution = computed(() => linearSystemSolution(props.first, props.second))
const visibleSolution = computed(() => solutionInWindow(solution.value, props.domain, props.range))

const curves = computed(() => {
  const list = [
    { id: 'first', fn: x => props.first.a * x + props.first.b, color: 'var(--system-first)' },
    { id: 'second', fn: x => props.second.a * x + props.second.b, color: 'var(--system-second)' },
  ]
  if (referenceVisible.value) {
    list.push({
      id: 'reference',
      fn: x => props.reference.a * x + props.reference.b,
      color: 'var(--system-reference)',
      width: 3,
      dashed: true,
    })
  }
  return list
})

const points = computed(() => visibleSolution.value
  ? [{
    id: 'intersection',
    x: solution.value.x,
    y: solution.value.y,
    label: 'P',
    color: 'var(--system-point)',
  }]
  : [])

// Zet f en g vlak bij de rechte zelf, niet alleen in de legenda. De labels
// blijven binnen een marge van de grafiek voorkomen.
const innerDomain = computed(() => {
  const margin = (props.domain[1] - props.domain[0]) * 0.08
  return [props.domain[0] + margin, props.domain[1] - margin]
})
const innerRange = computed(() => {
  const margin = (props.range[1] - props.range[0]) * 0.12
  return [props.range[0] + margin, props.range[1] - margin]
})
const labels = computed(() => [
  { id: 'first', line: props.first, text: 'f', color: 'var(--system-first)' },
  { id: 'second', line: props.second, text: 'g', color: 'var(--system-second)' },
].map(item => {
  const segment = visibleLineSegment(item.line, innerDomain.value, innerRange.value)
    ?? visibleLineSegment(item.line, props.domain, props.range)
  if (!segment) return null
  return {
    id: `label-${item.id}`,
    x: segment.to.x - (segment.to.x - segment.from.x) * 0.06,
    y: segment.to.y - (segment.to.y - segment.from.y) * 0.06,
    text: item.text,
    color: item.color,
  }
}).filter(Boolean))

const firstText = computed(() => inlineMath(lineFormula(props.first, 'f') ?? ''))
const secondText = computed(() => inlineMath(lineFormula(props.second, 'g') ?? ''))
const pointText = computed(() => inlineMath(pointLabel(solution.value)))
const ariaLabel = computed(() => {
  if (props.description) return props.description
  const parts = [`De rechten ${lineFormula(props.first, 'f')} en ${lineFormula(props.second, 'g')}.`]
  if (props.showSolutionDetails) parts.push(systemObservation(props.first, props.second))
  if (referenceVisible.value) parts.push(`Streeplijn: de beginrechte ${lineFormula(props.reference, 'g')}.`)
  return parts.join(' ')
})
</script>

<template>
  <figure class="linear-system-figure">
    <CoordinatePlane class="linear-system-figure__plane" equal-units :domain="domain" :range="range"
      :curves="curves" :points="points" :labels="labels" :aria-label="ariaLabel" />
    <figcaption v-if="showLegend" class="linear-system-figure__legend">
      <span class="linear-system-figure__item" data-line="first">
        <span class="linear-system-figure__sample" aria-hidden="true"></span>
        <MathText :text="firstText" />
      </span>
      <span class="linear-system-figure__item" data-line="second">
        <span class="linear-system-figure__sample" aria-hidden="true"></span>
        <MathText :text="secondText" />
      </span>
      <span v-if="visibleSolution && showSolutionDetails" class="linear-system-figure__item" data-point="intersection">
        <span class="linear-system-figure__dot" aria-hidden="true"></span>
        <MathText :text="pointText" />
      </span>
    </figcaption>
  </figure>
</template>

<style scoped>
.linear-system-figure {
  --system-first: var(--color-digital);
  --system-second: var(--color-presentation);
  --system-reference: var(--color-ink-soft);
  --system-point: var(--color-workbook);
  --system-tick-font: 32px;
  --system-axis-font: 36px;
  --system-point-font: 40px;
  --system-curve-width: 6px;
  --system-legend-font: clamp(13px, 1.15vw, 20px);
  display: grid;
  grid-template-rows: minmax(0, 1fr) auto;
  gap: clamp(2px, .5dvh, 6px);
  min-width: 0;
  min-height: 0;
  margin: 0;
  color: var(--color-ink);
}
.linear-system-figure__plane {
  display: block;
  width: 100%;
  height: 100%;
  min-height: 0;
}
.linear-system-figure :deep(.coordinate-plane__tick-label),
.linear-system-figure :deep(.coordinate-plane__origin) { font-size: var(--system-tick-font); }
.linear-system-figure :deep(.coordinate-plane__ticks text) {
  paint-order: stroke;
  stroke: var(--abc-sheet, var(--color-panel));
  stroke-width: 7px;
  stroke-linejoin: round;
}
/* Het nulpunt staat rechtsonder naast de oorsprong, zodat het nooit met de
   y-aslabels of de x-aslabels botst. */
.linear-system-figure :deep(.coordinate-plane__origin) {
  text-anchor: start;
  transform: translate(18px, 0);
}
.linear-system-figure :deep(.coordinate-plane__axis-label) { font-size: var(--system-axis-font); }
.linear-system-figure :deep(.coordinate-plane__axis-label--y) { transform: translateY(14px); }
.linear-system-figure :deep(.coordinate-plane__point-label),
.linear-system-figure :deep(.coordinate-plane__curve-label) { font-size: var(--system-point-font); }
.linear-system-figure :deep(.coordinate-plane__curve) { stroke-width: var(--system-curve-width); }
.linear-system-figure :deep(.coordinate-plane__curve--dashed) {
  stroke-width: calc(var(--system-curve-width) * .65);
  stroke-dasharray: 14 12;
}
.linear-system-figure__legend {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: .1em .9em;
  font-size: var(--system-legend-font);
  font-weight: 600;
  line-height: 1.15;
}
.linear-system-figure__item {
  display: inline-flex;
  align-items: center;
  gap: .35em;
  white-space: nowrap;
}
.linear-system-figure__sample {
  flex: 0 0 auto;
  width: 1.55em;
  border-top: 4px solid var(--system-first);
}
.linear-system-figure__item[data-line='second'] .linear-system-figure__sample { border-color: var(--system-second); }
.linear-system-figure__dot {
  flex: 0 0 auto;
  width: .62em;
  height: .62em;
  border-radius: 50%;
  background: var(--system-point);
}
@media (max-height: 560px) {
  .linear-system-figure {
    --system-tick-font: 57px;
    --system-point-font: 54px;
    --system-axis-font: 46px;
    --system-curve-width: 10px;
    --system-legend-font: clamp(12px, 2.7vw, 15px);
  }
  .linear-system-figure :deep(.coordinate-plane__tick-label--minor),
  .linear-system-figure :deep(.coordinate-plane__tick-label--edge) { display: none; }
  .linear-system-figure :deep(.coordinate-plane__axes line) { stroke-width: 5px; }
  .linear-system-figure :deep(.coordinate-plane__axis-label--x) { transform: translateY(-24px); }
  .linear-system-figure :deep(.coordinate-plane__point) { r: 12px; }
}
</style>
