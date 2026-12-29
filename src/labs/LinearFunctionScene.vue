<script setup>
import { computed } from 'vue'
import MathText from '../guided/MathText.vue'
import CoordinatePlane from './CoordinatePlane.vue'
import { formatDecimal } from './plot.js'
import {
  formatLinearFormula, linearSign, linearValue, linearZero, linearZeroInfo, linearZeroPointLabel,
} from './linear-function.js'

const props = defineProps({
  a: { type: Number, required: true },
  b: { type: Number, required: true },
  domain: { type: Array, default: () => [-6, 6] },
  range: { type: Array, default: () => [-6, 6] },
  focus: { type: String, default: 'all' },
  x: { type: Number, default: null },
  reference: { type: Object, default: null },
  description: { type: String, default: '' },
  xLabel: { type: String, default: 'x' },
  yLabel: { type: String, default: 'y' },
  formulaId: { type: String, default: undefined },
})

function normalizedSpan(value, fallback) {
  if (!Array.isArray(value) || value.length < 2) return fallback
  const low = Number(value[0])
  const high = Number(value[1])
  if (!Number.isFinite(low) || !Number.isFinite(high) || low === high) return fallback
  return low < high ? [low, high] : [high, low]
}

const domainSpan = computed(() => normalizedSpan(props.domain, [-6, 6]))
const rangeSpan = computed(() => normalizedSpan(props.range, [-6, 6]))

function within(value, span) {
  return Number.isFinite(value) && value >= span[0] - 1e-9 && value <= span[1] + 1e-9
}

const formula = computed(() => formatLinearFormula(props.a, props.b))
const formulaText = computed(() => `\\(${formula.value}\\)`)
const zero = computed(() => linearZero(props.a, props.b))
const zeroInfo = computed(() => linearZeroInfo(props.a, props.b))
const zeroLabel = computed(() => linearZeroPointLabel(props.a, props.b))

const referenceVisible = computed(() => Boolean(props.reference)
  && (Math.abs(Number(props.reference.a) - props.a) > 1e-9
    || Math.abs(Number(props.reference.b) - props.b) > 1e-9))

const curves = computed(() => {
  const list = [{
    id: 'linear-function',
    fn: x => linearValue(props.a, props.b, x),
  }]
  if (referenceVisible.value) {
    list.push({
      id: 'reference',
      fn: x => linearValue(props.reference.a, props.reference.b, x),
      color: 'var(--color-ink-soft)',
      width: 3,
      dashed: true,
    })
  }
  return list
})

const interceptVisible = computed(() => within(0, domainSpan.value) && within(props.b, rangeSpan.value))
const zeroVisible = computed(() => zero.value !== null && zeroInfo.value !== null
  && within(zero.value, domainSpan.value) && within(0, rangeSpan.value))
const selectedPoint = computed(() => {
  if (props.x === null || props.x === undefined) return null
  const x = Number(props.x)
  if (!Number.isFinite(x)) return null
  return { x, y: linearValue(props.a, props.b, x) }
})
const selectedVisible = computed(() => Boolean(selectedPoint.value)
  && within(selectedPoint.value.x, domainSpan.value)
  && within(selectedPoint.value.y, rangeSpan.value))

const interceptPoint = computed(() => ({
  id: 'y-intercept',
  x: 0,
  y: props.b,
  label: `(0; ${formatDecimal(props.b)})`,
  color: 'var(--color-digital)',
}))
const zeroPoint = computed(() => ({
  id: 'zero',
  x: zero.value,
  y: 0,
  label: `(${zeroLabel.value}; 0)`,
  color: 'var(--color-presentation)',
}))

const points = computed(() => {
  const list = []
  const focus = props.focus
  if ((focus === 'all' || focus === 'intercept') && interceptVisible.value) {
    list.push(interceptPoint.value)
  }
  if ((focus === 'all' || focus === 'zero') && zeroVisible.value) {
    // Bij b = 0 valt het snijpunt met de y-as samen met het nulpunt:
    // één leesbaar punt, de dubbele betekenis staat in de teksten.
    const duplicate = list.some(point =>
      Math.abs(point.x - zeroPoint.value.x) < 1e-9 && Math.abs(point.y - zeroPoint.value.y) < 1e-9)
    if (!duplicate) list.push(zeroPoint.value)
  }
  if (focus === 'point' && selectedPoint.value && selectedVisible.value) {
    list.push({
      id: 'selected',
      x: selectedPoint.value.x,
      y: selectedPoint.value.y,
      label: `(${formatDecimal(selectedPoint.value.x)}; ${formatDecimal(selectedPoint.value.y)})`,
      color: 'var(--color-presentation)',
    })
  }
  return list
})

function signColor(sign) {
  if (sign === '+') return 'var(--color-workbook)'
  if (sign === '-') return 'var(--color-presentation)'
  return 'var(--color-digital)'
}

const segments = computed(() => {
  const focus = props.focus
  if (focus === 'point' && selectedPoint.value && selectedVisible.value) {
    const { x, y } = selectedPoint.value
    return [
      { id: 'point-to-y-axis', x1: 0, y1: y, x2: x, y2: y, dashed: true, color: 'var(--color-presentation)', width: 3 },
      { id: 'point-to-x-axis', x1: x, y1: 0, x2: x, y2: y, dashed: true, color: 'var(--color-presentation)', width: 3 },
    ]
  }
  if (focus !== 'sign') return []
  const [low, high] = domainSpan.value
  if (!props.a) {
    const sign = props.b > 0 ? '+' : props.b < 0 ? '-' : '0'
    return [{ id: 'sign-all', x1: low, y1: 0, x2: high, y2: 0, color: signColor(sign), width: 8 }]
  }
  const sign = linearSign(props.a, props.b)
  const split = zero.value
  if (split === null || split <= low || split >= high) {
    const middle = linearValue(props.a, props.b, (low + high) / 2)
    return [{
      id: 'sign-all',
      x1: low, y1: 0, x2: high, y2: 0,
      color: signColor(middle > 0 ? '+' : middle < 0 ? '-' : '0'),
      width: 8,
    }]
  }
  return [
    { id: 'sign-left', x1: low, y1: 0, x2: split, y2: 0, color: signColor(sign.left), width: 8 },
    { id: 'sign-right', x1: split, y1: 0, x2: high, y2: 0, color: signColor(sign.right), width: 8 },
  ]
})

const ariaLabel = computed(() => {
  const parts = [
    `De grafiek van ${formula.value} in een assenstelsel met ${props.xLabel} van ${formatDecimal(domainSpan.value[0])} tot ${formatDecimal(domainSpan.value[1])} en ${props.yLabel} van ${formatDecimal(rangeSpan.value[0])} tot ${formatDecimal(rangeSpan.value[1])}.`,
  ]
  if (props.description) parts.push(props.description)
  if (referenceVisible.value) {
    parts.push(`Streeplijn: de vorige rechte ${formatLinearFormula(props.reference.a, props.reference.b)}.`)
  }
  return parts.join(' ')
})
</script>

<template>
  <div class="function-scene">
    <CoordinatePlane
      class="coordinate-plane--lab coordinate-plane--b2 coordinate-plane--scene"
      fill
      :domain="domain"
      :range="range"
      :curves="curves"
      :points="points"
      :segments="segments"
      :x-label="xLabel"
      :y-label="yLabel"
      :aria-label="ariaLabel" />
    <MathText :id="formulaId" class="lab-formula" :text="formulaText" />
  </div>
</template>

<style scoped>
.function-scene {
  position: relative;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
}
/* Het voorschrift staat als krijtschrift in de lege hoek van het assenstelsel. */
.function-scene .lab-formula {
  position: absolute;
  top: clamp(4px, .9vw, 14px);
  left: clamp(2px, .5vw, 8px);
  z-index: 1;
  margin: 0;
  padding: 2px 8px 2px 2px;
  color: var(--color-ink);
  background-color: var(--abc-sheet);
  background-image: var(--abc-fibres);
  font-size: clamp(22px, 2.1vw, 38px);
  font-weight: 700;
  line-height: 1.1;
  white-space: nowrap;
  pointer-events: none;
}
@media (max-height: 560px) {
  .function-scene .lab-formula { font-size: clamp(11px, 2.2vw, 15px); padding: 1px 4px 1px 1px; }
}
</style>
