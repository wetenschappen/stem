<script setup>
import { computed } from 'vue'
import { axisTicks, clamp, formatDecimal, functionPath, tickStep, toSvgX, toSvgY } from './plot.js'

const props = defineProps({
  domain: { type: Array, default: () => [-6, 6] },
  range: { type: Array, default: () => [-6, 6] },
  curves: { type: Array, default: () => [] },
  points: { type: Array, default: () => [] },
  segments: { type: Array, default: () => [] },
  xLabel: { type: String, default: 'x' },
  yLabel: { type: String, default: 'y' },
  ariaLabel: { type: String, default: '' },
  showGrid: { type: Boolean, default: true },
})

const WIDTH = 600
const HEIGHT = 600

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

const axisX = computed(() => clamp(toSvgX(0, domain.value, WIDTH), 0, WIDTH))
const axisY = computed(() => clamp(toSvgY(0, range.value, HEIGHT), 0, HEIGHT))
const axisAtLeft = computed(() => axisX.value < 60)
const axisAtRight = computed(() => axisX.value > WIDTH - 60)
const axisAtBottom = computed(() => axisY.value > HEIGHT - 60)
const axisAtTop = computed(() => axisY.value < 60)

const xTickLabelY = computed(() => (axisAtBottom.value ? axisY.value - 22 : axisY.value + 30))
const yTickLabelX = computed(() => (axisAtLeft.value ? axisX.value + 16 : axisX.value - 16))
const yTickAnchor = computed(() => (axisAtLeft.value ? 'start' : 'end'))

const xTickItems = computed(() => rawXTicks.value.filter(tick => tick !== 0).map(tick => {
  const position = toSvgX(tick, domain.value, WIDTH)
  return {
    value: tick,
    label: formatDecimal(tick),
    major: Math.abs(Math.round(tick / xStep.value)) % 2 === 0,
    position,
    anchor: position < 34 ? 'start' : position > WIDTH - 34 ? 'end' : 'middle',
    labelX: position < 34 ? 6 : position > WIDTH - 34 ? WIDTH - 6 : position,
  }
}))
const yTickItems = computed(() => rawYTicks.value.filter(tick => tick !== 0).map(tick => {
  const position = toSvgY(tick, range.value, HEIGHT)
  return {
    value: tick,
    label: formatDecimal(tick),
    major: Math.abs(Math.round(tick / yStep.value)) % 2 === 0,
    position,
    labelX: yTickLabelX.value,
    labelY: clamp(position, 16, HEIGHT - 16),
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
  x: WIDTH - 8,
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
    width: WIDTH,
    height: HEIGHT,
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
  const cx = toSvgX(x, domain.value, WIDTH)
  const cy = toSvgY(y, range.value, HEIGHT)
  const labelRight = cx <= WIDTH - 150
  return {
    key: point.id ?? `point-${index}`,
    cx,
    cy,
    color: point.color ?? 'var(--color-digital)',
    hollow: Boolean(point.hollow),
    label: point.label ?? '',
    labelX: labelRight ? clamp(cx + 14, 6, WIDTH - 6) : clamp(cx - 14, 6, WIDTH - 6),
    labelY: clamp(cy < 36 ? cy + 30 : cy - 14, 18, HEIGHT - 18),
    anchor: labelRight ? 'start' : 'end',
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
    x1: toSvgX(x1, domain.value, WIDTH),
    y1: toSvgY(y1, range.value, HEIGHT),
    x2: toSvgX(x2, domain.value, WIDTH),
    y2: toSvgY(y2, range.value, HEIGHT),
    color: segment.color ?? 'var(--color-presentation)',
    width: segment.width ?? 3,
    dashed: Boolean(segment.dashed),
  }
}).filter(Boolean))
</script>

<template>
  <svg class="coordinate-plane" viewBox="0 0 600 600" role="img" :aria-label="ariaLabel">
    <g v-if="showGrid" class="coordinate-plane__grid" aria-hidden="true">
      <line v-for="tick in gridX" :key="`grid-x-${tick}`"
        :x1="toSvgX(tick, domain, 600)" y1="0" :x2="toSvgX(tick, domain, 600)" y2="600" />
      <line v-for="tick in gridY" :key="`grid-y-${tick}`"
        x1="0" :y1="toSvgY(tick, range, 600)" x2="600" :y2="toSvgY(tick, range, 600)" />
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

    <g class="coordinate-plane__ticks" aria-hidden="true">
      <text v-for="tick in xTickItems" :key="`label-x-${tick.value}`"
        class="coordinate-plane__tick-label"
        :class="{ 'coordinate-plane__tick-label--minor': !tick.major }"
        :x="tick.labelX" :y="xTickLabelY" :text-anchor="tick.anchor">{{ tick.label }}</text>
      <text v-for="tick in yTickItems" :key="`label-y-${tick.value}`"
        class="coordinate-plane__tick-label"
        :class="{ 'coordinate-plane__tick-label--minor': !tick.major }"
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

    <g class="coordinate-plane__points" aria-hidden="true">
      <template v-for="point in pointItems" :key="point.key">
        <circle class="coordinate-plane__point"
          :class="{ 'coordinate-plane__point--hollow': point.hollow }"
          :cx="point.cx" :cy="point.cy" r="8"
          :style="{ fill: point.hollow ? 'var(--color-panel)' : point.color, stroke: point.color }" />
        <text v-if="point.label" class="coordinate-plane__point-label"
          :x="point.labelX" :y="point.labelY" :text-anchor="point.anchor">{{ point.label }}</text>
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
.coordinate-plane__point-label {
  fill: var(--color-ink);
  font-size: 20px;
  font-weight: 700;
  paint-order: stroke;
  stroke: var(--abc-sheet, var(--color-panel));
  stroke-width: 4px;
  stroke-linejoin: round;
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
/* Korte portretten: de mini-grafiek van Vraag/Kenmerken/Tabel is even groot als
   op korte liggende schermen. Grotere labels en minder tikken houden ze leesbaar. */
@media (max-width: 899px) and (min-height: 561px) and (max-height: 780px) {
  .coordinate-plane--scene .coordinate-plane__tick-label--minor { display: none; }
  .coordinate-plane--scene .coordinate-plane__tick-label { font-size: 40px; font-weight: 700; }
  .coordinate-plane--scene .coordinate-plane__origin { font-size: 40px; }
  .coordinate-plane--scene .coordinate-plane__axis-label { font-size: 40px; }
  .coordinate-plane--scene .coordinate-plane__axis-label--x { transform: translateY(-24px); }
  .coordinate-plane--scene .coordinate-plane__curve { stroke-width: 8; }
  .coordinate-plane--scene .coordinate-plane__axis { stroke-width: 5; }
  .coordinate-plane--scene .coordinate-plane__tick { stroke-width: 4; }
  .coordinate-plane--scene .coordinate-plane__point-label { font-size: 36px; stroke-width: 6px; }
}
</style>
