<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { axisTicks, clamp, formatDecimal, functionPath, tickStep, toSvgX, toSvgY } from './plot.js'

const props = defineProps({
  domain: { type: Array, default: () => [-6, 6] },
  range: { type: Array, default: () => [-6, 6] },
  curves: { type: Array, default: () => [] },
  points: { type: Array, default: () => [] },
  labels: { type: Array, default: () => [] },
  segments: { type: Array, default: () => [] },
  xLabel: { type: String, default: 'x' },
  yLabel: { type: String, default: 'y' },
  ariaLabel: { type: String, default: '' },
  showGrid: { type: Boolean, default: true },
  // In een lab vult de figuur de beschikbare doos, zodat er geen lege rand
  // naast de grafiek ontstaat. De figuren op een ticket blijven vierkant.
  fill: { type: Boolean, default: false },
  // Bij gelijke eenheidsschalen volgt de vorm uit de verhouding van de asbereiken.
  equalUnits: { type: Boolean, default: false },
})

const svg = ref(null)
const box = ref({ width: 600, height: 600 })
const MIN_ASPECT = 0.7
const MAX_ASPECT = 2.5
let observer = null

function measure() {
  if (!props.fill || !svg.value) return
  const width = svg.value.clientWidth
  const height = svg.value.clientHeight
  if (width > 0 && height > 0) box.value = { width, height }
}

onMounted(() => {
  if (!props.fill) return
  measure()
  if (typeof ResizeObserver === 'function' && svg.value) {
    observer = new ResizeObserver(measure)
    observer.observe(svg.value)
  }
})
onBeforeUnmount(() => {
  observer?.disconnect()
  observer = null
})

// Eén schaal voor beide assen (cirkels en tekst blijven rond en leesbaar).
// De langere zijde krijgt meer tekeneenheden, zodat de figuur de volledige
// breedte of hoogte vult zonder de eenheidsgrootte te veranderen.
const aspect = computed(() => {
  if (props.equalUnits) return (domain.value[1] - domain.value[0]) / (range.value[1] - range.value[0])
  if (!props.fill) return 1
  const { width, height } = box.value
  if (!(width > 0) || !(height > 0)) return 1
  return clamp(width / height, MIN_ASPECT, MAX_ASPECT)
})
const WIDTH = computed(() => (aspect.value >= 1 ? 600 * aspect.value : 600))
const HEIGHT = computed(() => (aspect.value >= 1 ? 600 : 600 / aspect.value))

function span(value, fallback) {
  if (!Array.isArray(value) || value.length < 2) return fallback
  const [low, high] = value
  if (!Number.isFinite(low) || !Number.isFinite(high) || low === high) return fallback
  return low < high ? [low, high] : [high, low]
}

const domain = computed(() => span(props.domain, [-6, 6]))
const range = computed(() => span(props.range, [-6, 6]))

const xStep = computed(() => tickStep(domain.value[0], domain.value[1]))
const yStep = computed(() => tickStep(range.value[0], range.value[1]))
const rawXTicks = computed(() => axisTicks(domain.value[0], domain.value[1], xStep.value))
const rawYTicks = computed(() => axisTicks(range.value[0], range.value[1], yStep.value))

const axisX = computed(() => clamp(toSvgX(0, domain.value, WIDTH.value), 0, WIDTH.value))
const axisY = computed(() => clamp(toSvgY(0, range.value, HEIGHT.value), 0, HEIGHT.value))
const axisAtLeft = computed(() => axisX.value < 60)
const axisAtRight = computed(() => axisX.value > WIDTH.value - 60)
const axisAtBottom = computed(() => axisY.value > HEIGHT.value - 60)
const axisAtTop = computed(() => axisY.value < 60)

const xTickLabelY = computed(() => (axisAtBottom.value ? axisY.value - 22 : axisY.value + 30))
const yTickLabelX = computed(() => (axisAtLeft.value ? axisX.value + 16 : axisX.value - 16))
const yTickAnchor = computed(() => (axisAtLeft.value ? 'start' : 'end'))

const xTickItems = computed(() => rawXTicks.value.filter(tick => tick !== 0).map(tick => {
  const position = toSvgX(tick, domain.value, WIDTH.value)
  return {
    value: tick,
    label: formatDecimal(tick),
    major: Math.abs(Math.round(tick / xStep.value)) % 2 === 0,
    position,
    anchor: position < 34 ? 'start' : position > WIDTH.value - 34 ? 'end' : 'middle',
    labelX: position < 34 ? 6 : position > WIDTH.value - 34 ? WIDTH.value - 6 : position,
  }
}))
const yTickItems = computed(() => rawYTicks.value.filter(tick => tick !== 0).map(tick => {
  const position = toSvgY(tick, range.value, HEIGHT.value)
  return {
    value: tick,
    label: formatDecimal(tick),
    major: Math.abs(Math.round(tick / yStep.value)) % 2 === 0,
    edge: position < 32 || position > HEIGHT.value - 32,
    position,
    labelX: yTickLabelX.value,
    labelY: clamp(position, 16, HEIGHT.value - 16),
    anchor: yTickAnchor.value,
  }
}))

const gridX = computed(() => rawXTicks.value.filter(tick => tick !== 0))
const gridY = computed(() => rawYTicks.value.filter(tick => tick !== 0))

const origin = computed(() => {
  const visible = 0 >= domain.value[0] && 0 <= domain.value[1] && 0 >= range.value[0] && 0 <= range.value[1]
  if (!visible) return null
  const x = axisAtLeft.value ? axisX.value + 10 : axisAtRight.value ? axisX.value - 10 : axisX.value - 12
  const y = axisAtTop.value
    ? axisY.value + 30
    : axisAtBottom.value || axisAtLeft.value
      ? axisY.value - 22
      : axisY.value + 30
  return { x, y, anchor: axisAtLeft.value ? 'start' : 'end' }
})

const xAxisLabel = computed(() => ({
  x: WIDTH.value - 8,
  y: axisAtBottom.value
    ? axisY.value - 54
    : axisAtTop.value
      ? axisY.value + 64
      : axisY.value - 18,
}))

const yAxisLabel = computed(() => {
  const topTick = yTickItems.value.reduce((minimum, tick) => Math.min(minimum, tick.position), Infinity)
  if (axisAtLeft.value) {
    return { x: topTick < 40 ? axisX.value + 60 : axisX.value + 12, y: topTick < 40 ? 24 : 20, anchor: 'start' }
  }
  if (axisAtRight.value) {
    return { x: axisX.value - 60, y: 24, anchor: 'end' }
  }
  return { x: axisX.value + 12, y: 26, anchor: 'start' }
})

const curvePaths = computed(() => props.curves.map((curve, index) => ({
  key: curve.id ?? `curve-${index}`,
  d: functionPath(curve.fn, {
    domain: domain.value,
    range: range.value,
    width: WIDTH.value,
    height: HEIGHT.value,
  }),
  color: curve.color ?? null,
  width: curve.width ?? null,
  dashed: Boolean(curve.dashed),
})).filter(curve => curve.d !== ''))

const pointItems = computed(() => props.points.map((point, index) => {
  const x = Number(point.x)
  const y = Number(point.y)
  if (!Number.isFinite(x) || !Number.isFinite(y)) return null
  if (x < domain.value[0] || x > domain.value[1] || y < range.value[0] || y > range.value[1]) return null
  const cx = toSvgX(x, domain.value, WIDTH.value)
  const cy = toSvgY(y, range.value, HEIGHT.value)
  const labelRight = cx <= WIDTH.value - 150
  return {
    key: point.id ?? `point-${index}`,
    cx,
    cy,
    color: point.color ?? 'var(--color-digital)',
    hollow: Boolean(point.hollow),
    label: point.label ?? '',
    labelX: labelRight ? clamp(cx + 14, 6, WIDTH.value - 6) : clamp(cx - 14, 6, WIDTH.value - 6),
    labelY: clamp(cy < 36 ? cy + 30 : cy - 14, 18, HEIGHT.value - 18),
    anchor: labelRight ? 'start' : 'end',
  }
}).filter(Boolean))

const labelItems = computed(() => props.labels.map((label, index) => {
  const x = Number(label?.x)
  const y = Number(label?.y)
  const text = String(label?.text ?? '')
  if (!Number.isFinite(x) || !Number.isFinite(y) || !text) return null
  if (x < domain.value[0] || x > domain.value[1] || y < range.value[0] || y > range.value[1]) return null
  const cx = toSvgX(x, domain.value, WIDTH.value)
  const cy = toSvgY(y, range.value, HEIGHT.value)
  const anchor = label.anchor ?? (cx <= WIDTH.value - 90 ? 'start' : 'end')
  return {
    key: label.id ?? `label-${index}`,
    x: clamp(cx + (anchor === 'start' ? 12 : -12), 6, WIDTH.value - 6),
    y: clamp(cy + (label.dy ?? -14), 18, HEIGHT.value - 18),
    text,
    anchor,
    color: label.color ?? null,
  }
}).filter(Boolean))

const segmentItems = computed(() => props.segments.map((segment, index) => {
  const x1 = Number(segment.x1)
  const y1 = Number(segment.y1)
  const x2 = Number(segment.x2)
  const y2 = Number(segment.y2)
  if (![x1, y1, x2, y2].every(Number.isFinite)) return null
  return {
    key: segment.id ?? `segment-${index}`,
    x1: toSvgX(x1, domain.value, WIDTH.value),
    y1: toSvgY(y1, range.value, HEIGHT.value),
    x2: toSvgX(x2, domain.value, WIDTH.value),
    y2: toSvgY(y2, range.value, HEIGHT.value),
    color: segment.color ?? 'var(--color-presentation)',
    width: segment.width ?? 3,
    dashed: Boolean(segment.dashed),
  }
}).filter(Boolean))
</script>

<template>
  <svg ref="svg" class="coordinate-plane" :viewBox="`0 0 ${WIDTH} ${HEIGHT}`" role="img" :aria-label="ariaLabel">
    <g v-if="showGrid" class="coordinate-plane__grid" aria-hidden="true">
      <line v-for="tick in gridX" :key="`grid-x-${tick}`"
        :x1="toSvgX(tick, domain, WIDTH)" y1="0" :x2="toSvgX(tick, domain, WIDTH)" :y2="HEIGHT" />
      <line v-for="tick in gridY" :key="`grid-y-${tick}`"
        x1="0" :y1="toSvgY(tick, range, HEIGHT)" :x2="WIDTH" :y2="toSvgY(tick, range, HEIGHT)" />
    </g>

    <g class="coordinate-plane__axes" aria-hidden="true">
      <line class="coordinate-plane__axis" :x1="0" :y1="axisY" :x2="WIDTH" :y2="axisY" />
      <line class="coordinate-plane__axis" :x1="axisX" :y1="0" :x2="axisX" :y2="HEIGHT" />
      <template v-for="tick in xTickItems" :key="`tick-x-${tick.value}`">
        <line class="coordinate-plane__tick" :x1="tick.position" :y1="axisY - 8" :x2="tick.position" :y2="axisY + 8" />
      </template>
      <template v-for="tick in yTickItems" :key="`tick-y-${tick.value}`">
        <line class="coordinate-plane__tick" :x1="axisX - 8" :y1="tick.position" :x2="axisX + 8" :y2="tick.position" />
      </template>
    </g>

    <g class="coordinate-plane__segments" aria-hidden="true">
      <line v-for="segment in segmentItems" :key="segment.key"
        class="coordinate-plane__segment"
        :x1="segment.x1" :y1="segment.y1" :x2="segment.x2" :y2="segment.y2"
        :style="{ stroke: segment.color }"
        :stroke-width="segment.width"
        :stroke-dasharray="segment.dashed ? '12 8' : undefined"
        stroke-linecap="round" />
    </g>

    <g class="coordinate-plane__curves" aria-hidden="true">
      <path v-for="curve in curvePaths" :key="curve.key"
        class="coordinate-plane__curve"
        :class="{ 'coordinate-plane__curve--dashed': curve.dashed }"
        :d="curve.d"
        :style="curve.color ? { stroke: curve.color } : undefined"
        :stroke-width="curve.width ?? undefined"
        :stroke-dasharray="curve.dashed ? '12 10' : undefined" />
    </g>

    <!-- Aslabels blijven leesbaar als een kromme erlangs loopt. -->
    <g class="coordinate-plane__ticks" aria-hidden="true">
      <text v-for="tick in xTickItems" :key="`label-x-${tick.value}`"
        class="coordinate-plane__tick-label"
        :class="{ 'coordinate-plane__tick-label--minor': !tick.major }"
        :x="tick.labelX" :y="xTickLabelY" :text-anchor="tick.anchor">{{ tick.label }}</text>
      <text v-for="tick in yTickItems" :key="`label-y-${tick.value}`"
        class="coordinate-plane__tick-label"
        :class="{ 'coordinate-plane__tick-label--minor': !tick.major, 'coordinate-plane__tick-label--edge': tick.edge }"
        :x="tick.labelX" :y="tick.labelY" :text-anchor="tick.anchor">{{ tick.label }}</text>
      <text v-if="origin" class="coordinate-plane__origin"
        :x="origin.x" :y="origin.y" :text-anchor="origin.anchor">0</text>
    </g>

    <g class="coordinate-plane__labels" aria-hidden="true">
      <text class="coordinate-plane__axis-label coordinate-plane__axis-label--x"
        :x="xAxisLabel.x" :y="xAxisLabel.y" text-anchor="end">{{ xLabel }}</text>
      <text class="coordinate-plane__axis-label coordinate-plane__axis-label--y"
        :x="yAxisLabel.x" :y="yAxisLabel.y" :text-anchor="yAxisLabel.anchor">{{ yLabel }}</text>
    </g>

    <g class="coordinate-plane__curve-labels" aria-hidden="true">
      <text v-for="label in labelItems" :key="label.key"
        class="coordinate-plane__curve-label"
        :x="label.x" :y="label.y" :text-anchor="label.anchor"
        :style="label.color ? { fill: label.color } : undefined">{{ label.text }}</text>
    </g>

    <g class="coordinate-plane__points" aria-hidden="true">
      <template v-for="point in pointItems" :key="point.key">
        <circle class="coordinate-plane__point"
          :class="{ 'coordinate-plane__point--hollow': point.hollow }"
          :cx="point.cx" :cy="point.cy" r="8"
          :style="{ fill: point.hollow ? 'var(--color-panel)' : point.color, stroke: point.color }" />
        <text v-if="point.label" class="coordinate-plane__point-label"
          :data-point="point.key" :x="point.labelX" :y="point.labelY" :text-anchor="point.anchor">{{ point.label }}</text>
      </template>
    </g>
  </svg>
</template>

<style scoped>
.coordinate-plane {
  display: block;
  width: 100%;
  height: auto;
  max-width: 100%;
  overflow: hidden;
  font-family: 'IBM Plex Sans', sans-serif;
}
.coordinate-plane__grid line {
  stroke: rgb(32 61 52 / .14);
  stroke-width: 1.25;
}
.coordinate-plane__axis {
  stroke: var(--color-ink);
  stroke-width: 3.5;
  stroke-linecap: round;
}
.coordinate-plane__tick {
  stroke: var(--color-ink);
  stroke-width: 2.5;
}
.coordinate-plane__tick-label {
  fill: var(--color-ink);
  font-size: 20px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  dominant-baseline: middle;
}
.coordinate-plane__origin {
  fill: var(--color-ink);
  font-size: 20px;
  font-weight: 700;
  dominant-baseline: middle;
}
.coordinate-plane__axis-label {
  fill: var(--color-digital);
  font-size: 26px;
  font-weight: 700;
  dominant-baseline: middle;
  paint-order: stroke;
  stroke: var(--abc-sheet, var(--color-panel));
  stroke-width: 4px;
  stroke-linejoin: round;
}
.coordinate-plane--b2 .coordinate-plane__axis-label { fill: var(--color-ink); }
.coordinate-plane__curve {
  fill: none;
  stroke: var(--color-digital);
  stroke-width: 5;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.coordinate-plane__segment {
  fill: none;
}
.coordinate-plane__point {
  stroke-width: 3;
}
.coordinate-plane__point--hollow {
  stroke-width: 4;
}
.coordinate-plane__point-label,
.coordinate-plane__curve-label {
  fill: var(--color-ink);
  font-size: 20px;
  font-weight: 700;
  paint-order: stroke;
  stroke: var(--abc-sheet, var(--color-panel));
  stroke-width: 4px;
  stroke-linejoin: round;
}
.coordinate-plane__curve-label {
  font-style: italic;
  dominant-baseline: middle;
}
/* Alleen voor de labs: op korte schermen wordt de grafiek compacter.
   Minder, grotere labels en zwaardere lijnen houden hem leesbaar. */
@media (max-height: 560px) {
  .coordinate-plane--lab .coordinate-plane__tick-label--minor { display: none; }
  .coordinate-plane--lab .coordinate-plane__tick-label { font-size: 44px; font-weight: 700; }
  .coordinate-plane--lab .coordinate-plane__origin { font-size: 44px; }
  .coordinate-plane--lab .coordinate-plane__axis-label { font-size: 44px; }
  .coordinate-plane--lab .coordinate-plane__axis-label--x { transform: translateY(-26px); }
  .coordinate-plane--lab .coordinate-plane__curve { stroke-width: 9; }
  .coordinate-plane--lab .coordinate-plane__axis { stroke-width: 6; }
  .coordinate-plane--lab .coordinate-plane__tick { stroke-width: 4; }
  .coordinate-plane--lab .coordinate-plane__point-label { font-size: 40px; stroke-width: 6px; }
}
</style>
