<script setup>
import { computed, useId } from 'vue'
import { formatCoordinate, visibleLineSegment } from './vector.js'

// Assenstelsel met raster, assen, punten, vectoren en rechten.
// Eén schaal voor x en y: de roostercellen zijn vierkant.
// Werkt met een volledig figure-object of met losse props.
const props = defineProps({
  figure: { type: Object, default: null },
  range: { type: Object, default: () => ({ x: [-5, 5], y: [-5, 5] }) },
  points: { type: Array, default: () => [] },
  vectors: { type: Array, default: () => [] },
  lines: { type: Array, default: () => [] },
  description: { type: String, default: '' },
})

const baseId = useId()
const axisArrowId = `${baseId}-axis-arrow`
const vectorArrowId = `${baseId}-vector-arrow`
const PAD = 34
const BASE = 520

const source = computed(() => props.figure && typeof props.figure === 'object'
  ? props.figure
  : {
      range: props.range, points: props.points, vectors: props.vectors,
      lines: props.lines, description: props.description,
    })

function normalizeAxis(span, fallback) {
  if (!Array.isArray(span) || span.length !== 2) return fallback
  const low = Number(span[0])
  const high = Number(span[1])
  if (!Number.isFinite(low) || !Number.isFinite(high) || low === high) return fallback
  return low < high ? [low, high] : [high, low]
}

const range = computed(() => ({
  x: normalizeAxis(source.value?.range?.x, [-5, 5]),
  y: normalizeAxis(source.value?.range?.y, [-5, 5]),
}))
const xSpan = computed(() => range.value.x[1] - range.value.x[0])
const ySpan = computed(() => range.value.y[1] - range.value.y[0])
const unit = computed(() => BASE / Math.max(xSpan.value, ySpan.value))
const plotWidth = computed(() => xSpan.value * unit.value)
const plotHeight = computed(() => ySpan.value * unit.value)
const viewWidth = computed(() => Math.round((plotWidth.value + 2 * PAD) * 100) / 100)
const viewHeight = computed(() => Math.round((plotHeight.value + 2 * PAD) * 100) / 100)

function toSvgX(x) { return PAD + (x - range.value.x[0]) * unit.value }
function toSvgY(y) { return PAD + (range.value.y[1] - y) * unit.value }
function round(value) { return Math.round(value * 100) / 100 }
function clamp(value, min, max) { return Math.min(Math.max(value, min), max) }

const xTicks = computed(() => {
  const ticks = []
  for (let x = Math.ceil(range.value.x[0]); x <= Math.floor(range.value.x[1]); x++) ticks.push(x)
  return ticks
})
const yTicks = computed(() => {
  const ticks = []
  for (let y = Math.ceil(range.value.y[0]); y <= Math.floor(range.value.y[1]); y++) ticks.push(y)
  return ticks
})

const xAxisVisible = computed(() => range.value.y[0] <= 0 && 0 <= range.value.y[1])
const yAxisVisible = computed(() => range.value.x[0] <= 0 && 0 <= range.value.x[1])
const xAxisY = computed(() => xAxisVisible.value ? toSvgY(0) : PAD + plotHeight.value)
const yAxisX = computed(() => yAxisVisible.value ? toSvgX(0) : PAD)

const xTickLabels = computed(() => {
  const below = xAxisY.value <= PAD + plotHeight.value - 18
  return xTicks.value.filter(tick => tick !== 0).map(tick => ({
    value: tick,
    label: formatCoordinate(tick),
    x: round(toSvgX(tick)),
    y: round(below ? xAxisY.value + 19 : xAxisY.value - 10),
  }))
})
const yTickLabels = computed(() => yTicks.value.filter(tick => tick !== 0).map(tick => {
  const onRight = yAxisX.value <= PAD + 18
  return {
    value: tick,
    label: formatCoordinate(tick),
    x: round(onRight ? yAxisX.value + 9 : yAxisX.value - 9),
    y: round(toSvgY(tick) + 5),
    anchor: onRight ? 'start' : 'end',
  }
}))

const originLabel = computed(() => {
  if (!xAxisVisible.value || !yAxisVisible.value) return null
  const nearLeft = yAxisX.value <= PAD + 18
  const nearBottom = xAxisY.value >= PAD + plotHeight.value - 18
  return {
    x: round(nearLeft ? yAxisX.value + 9 : yAxisX.value - 9),
    y: round(nearBottom ? xAxisY.value - 8 : xAxisY.value + 20),
    anchor: nearLeft ? 'start' : 'end',
  }
})

const xAxisLabel = computed(() => ({
  x: round(PAD + plotWidth.value + 8),
  y: round(xAxisY.value - 10),
}))
const yAxisLabel = computed(() => {
  const nearRight = yAxisX.value >= PAD + plotWidth.value - 18
  return {
    x: round(nearRight ? yAxisX.value - 14 : yAxisX.value + 14),
    y: round(PAD - 5),
    anchor: nearRight ? 'end' : 'start',
  }
})

const lineItems = computed(() => (source.value?.lines ?? []).map((line, index) => {
  const segment = visibleLineSegment(line.p, line.d, range.value)
  if (!segment) return null
  const x1 = toSvgX(segment.from[0])
  const y1 = toSvgY(segment.from[1])
  const x2 = toSvgX(segment.to[0])
  const y2 = toSvgY(segment.to[1])
  const dx = x2 - x1
  const dy = y2 - y1
  const length = Math.hypot(dx, dy)
  const t = typeof line.labelAt === 'number' && Number.isFinite(line.labelAt)
    ? Math.min(Math.max(line.labelAt, 0.05), 0.95)
    : 0.82
  let labelX = x1 + dx * t
  let labelY = y1 + dy * t
  if (length > 0) {
    labelX += (-dy / length) * 16
    labelY += (dx / length) * 16
  }
  return {
    key: `${line.label}-${index}`,
    label: line.label,
    x1: round(x1), y1: round(y1), x2: round(x2), y2: round(y2),
    labelX: round(clamp(labelX, 16, viewWidth.value - 16)),
    labelY: round(clamp(labelY, 20, viewHeight.value - 12)),
  }
}).filter(Boolean))

const vectorItems = computed(() => (source.value?.vectors ?? []).map((vector, index) => {
  const x1 = toSvgX(vector.from[0])
  const y1 = toSvgY(vector.from[1])
  const x2 = toSvgX(vector.to[0])
  const y2 = toSvgY(vector.to[1])
  const dx = x2 - x1
  const dy = y2 - y1
  const length = Math.hypot(dx, dy)
  let labelX
  let labelY
  if (length > 0.001) {
    const midX = (x1 + x2) / 2
    const midY = (y1 + y2) / 2
    labelX = midX + (-dy / length) * 18
    labelY = midY + (dx / length) * 18
  } else {
    labelX = x1 + 14
    labelY = y1 - 14
  }
  return {
    key: `${vector.name}-${index}`,
    name: vector.name,
    x1: round(x1), y1: round(y1), x2: round(x2), y2: round(y2),
    zero: length <= 0.001,
    labelX: round(clamp(labelX, 14, viewWidth.value - 14)),
    labelY: round(clamp(labelY + 5, 18, viewHeight.value - 10)),
  }
}))

const pointItems = computed(() => (source.value?.points ?? []).map((point, index) => {
  const cx = toSvgX(point.at[0])
  const cy = toSvgY(point.at[1])
  const text = point.showCoordinates === true
    ? `${point.label}(${formatCoordinate(point.at[0])}; ${formatCoordinate(point.at[1])})`
    : point.label
  const placeRight = cx <= viewWidth.value - (point.showCoordinates === true ? 180 : 80)
  return {
    key: `${point.label}-${index}`,
    label: point.label,
    cx: round(cx),
    cy: round(cy),
    text,
    labelX: round(placeRight ? cx + 13 : cx - 13),
    labelY: round(cy - 13 < 16 ? cy + 24 : cy - 13),
    anchor: placeRight ? 'start' : 'end',
  }
}))

const gridX = computed(() => xTicks.value.map(tick => round(toSvgX(tick))))
const gridY = computed(() => yTicks.value.map(tick => round(toSvgY(tick))))

const descriptionText = computed(() => {
  const description = source.value?.description
  return typeof description === 'string' && description.trim()
    ? description
    : 'Assenstelsel met raster, de x-as en de y-as, en de getekende punten, vectoren of rechten.'
})
</script>

<template>
  <figure class="vector-figure">
    <svg class="vector-figure__svg" :viewBox="`0 0 ${viewWidth} ${viewHeight}`"
      preserveAspectRatio="xMidYMid meet" role="img" :aria-label="descriptionText">
      <defs>
        <marker :id="axisArrowId" viewBox="0 0 10 10" refX="8.5" refY="5"
          markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path class="vector-figure__arrowhead vector-figure__arrowhead--axis" d="M 0 0 L 10 5 L 0 10 z" />
        </marker>
        <marker :id="vectorArrowId" viewBox="0 0 10 10" refX="8.5" refY="5"
          markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path class="vector-figure__arrowhead vector-figure__arrowhead--vector" d="M 0 0 L 10 5 L 0 10 z" />
        </marker>
      </defs>

      <g class="vector-figure__grid" aria-hidden="true">
        <line v-for="x in gridX" :key="`grid-x-${x}`" :x1="x" :y1="PAD" :x2="x" :y2="PAD + plotHeight" />
        <line v-for="y in gridY" :key="`grid-y-${y}`" :x1="PAD" :y1="y" :x2="PAD + plotWidth" :y2="y" />
      </g>

      <g class="vector-figure__axes" aria-hidden="true">
        <line v-if="xAxisVisible" class="vector-figure__axis" :x1="PAD" :y1="xAxisY"
          :x2="PAD + plotWidth" :y2="xAxisY" :marker-end="`url(#${axisArrowId})`" />
        <line v-if="yAxisVisible" class="vector-figure__axis" :x1="yAxisX" :y1="PAD + plotHeight"
          :x2="yAxisX" :y2="PAD" :marker-end="`url(#${axisArrowId})`" />
      </g>

      <g class="vector-figure__tick-labels" aria-hidden="true">
        <text v-for="tick in xTickLabels" :key="`tick-x-${tick.value}`" class="vector-figure__tick"
          :class="{ 'vector-figure__tick--minor': Math.abs(tick.value) % 2 === 1 }"
          :x="tick.x" :y="tick.y" text-anchor="middle">{{ tick.label }}</text>
        <text v-for="tick in yTickLabels" :key="`tick-y-${tick.value}`" class="vector-figure__tick"
          :class="{ 'vector-figure__tick--minor': Math.abs(tick.value) % 2 === 1 }"
          :x="tick.x" :y="tick.y" :text-anchor="tick.anchor">{{ tick.label }}</text>
        <text v-if="originLabel" class="vector-figure__origin"
          :x="originLabel.x" :y="originLabel.y" :text-anchor="originLabel.anchor">O</text>
      </g>

      <g class="vector-figure__axis-labels" aria-hidden="true">
        <text v-if="xAxisVisible" class="vector-figure__axis-label" :x="xAxisLabel.x" :y="xAxisLabel.y"
          text-anchor="start">x</text>
        <text v-if="yAxisVisible" class="vector-figure__axis-label" :x="yAxisLabel.x" :y="yAxisLabel.y"
          :text-anchor="yAxisLabel.anchor">y</text>
      </g>

      <g class="vector-figure__lines">
        <g v-for="line in lineItems" :key="line.key" class="vector-figure__line" :data-line="line.label">
          <line :x1="line.x1" :y1="line.y1" :x2="line.x2" :y2="line.y2" />
          <text class="vector-figure__line-label" :x="line.labelX" :y="line.labelY"
            text-anchor="middle" dominant-baseline="middle">{{ line.label }}</text>
        </g>
      </g>

      <g class="vector-figure__vectors">
        <g v-for="vector in vectorItems" :key="vector.key" class="vector-figure__vector"
          :data-vector="vector.name">
          <line v-if="!vector.zero" :x1="vector.x1" :y1="vector.y1" :x2="vector.x2" :y2="vector.y2"
            :marker-end="`url(#${vectorArrowId})`" />
          <circle v-else class="vector-figure__zero" :cx="vector.x1" :cy="vector.y1" r="4" />
          <text class="vector-figure__vector-name" :x="vector.labelX" :y="vector.labelY"
            text-anchor="middle" dominant-baseline="middle">{{ vector.name }}</text>
        </g>
      </g>

      <g class="vector-figure__points">
        <g v-for="point in pointItems" :key="point.key" class="vector-figure__point"
          :data-point="point.label">
          <circle :cx="point.cx" :cy="point.cy" r="6" />
          <text class="vector-figure__point-label" :x="point.labelX" :y="point.labelY"
            :text-anchor="point.anchor" dominant-baseline="middle">{{ point.text }}</text>
        </g>
      </g>
    </svg>
  </figure>
</template>

<style scoped>
.vector-figure {
  --vector-point: var(--color-workbook, #1f6b45);
  --vector-vector: var(--color-digital, #1d4f91);
  --vector-line: var(--color-presentation, #b3261e);
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  margin: 0;
  color: var(--color-ink);
}
.vector-figure__svg {
  display: block;
  width: 100%;
  height: 100%;
  max-width: 100%;
  max-height: 100%;
  overflow: hidden;
  font-family: 'IBM Plex Sans', sans-serif;
}
.vector-figure__grid line {
  stroke: rgb(32 61 52 / .16);
  stroke-width: 1.4;
}
.vector-figure__axis {
  stroke: var(--color-ink);
  stroke-width: 3.4;
  stroke-linecap: round;
}
.vector-figure__arrowhead--axis { fill: var(--color-ink); }
.vector-figure__arrowhead--vector { fill: var(--vector-vector); }
.vector-figure__axis-label {
  fill: var(--color-digital);
  font-size: 30px;
  font-weight: 750;
  font-style: italic;
  paint-order: stroke;
  stroke: var(--color-panel, #fff);
  stroke-width: 5px;
  stroke-linejoin: round;
}
.vector-figure__tick {
  fill: var(--color-ink);
  font-size: 20px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  paint-order: stroke;
  stroke: var(--color-panel, #fff);
  stroke-width: 5px;
  stroke-linejoin: round;
}
.vector-figure__origin {
  fill: var(--color-ink);
  font-size: 20px;
  font-weight: 700;
  font-style: italic;
  paint-order: stroke;
  stroke: var(--color-panel, #fff);
  stroke-width: 5px;
  stroke-linejoin: round;
}
.vector-figure__line line {
  stroke: var(--vector-line);
  stroke-width: 4.5;
  stroke-linecap: round;
}
.vector-figure__line-label {
  fill: var(--vector-line);
  font-size: 28px;
  font-weight: 750;
  font-style: italic;
  paint-order: stroke;
  stroke: var(--color-panel, #fff);
  stroke-width: 6px;
  stroke-linejoin: round;
}
.vector-figure__vector line {
  stroke: var(--vector-vector);
  stroke-width: 5;
  stroke-linecap: round;
}
.vector-figure__zero { fill: var(--vector-vector); }
.vector-figure__vector-name {
  fill: var(--vector-vector);
  font-size: 28px;
  font-weight: 800;
  font-style: italic;
  paint-order: stroke;
  stroke: var(--color-panel, #fff);
  stroke-width: 6px;
  stroke-linejoin: round;
}
.vector-figure__point circle {
  fill: var(--vector-point);
  stroke: var(--color-panel, #fff);
  stroke-width: 2;
}
.vector-figure__point-label {
  fill: var(--vector-point);
  font-size: 28px;
  font-weight: 800;
  paint-order: stroke;
  stroke: var(--color-panel, #fff);
  stroke-width: 6px;
  stroke-linejoin: round;
}
/* Klein maar ondersteund desktopvenster: minder ticklabels en grotere letters. */
@media (max-height: 560px) {
  .vector-figure__tick--minor { display: none; }
  .vector-figure__tick,
  .vector-figure__origin { font-size: 27px; stroke-width: 7px; }
  .vector-figure__axis-label { font-size: 36px; }
  .vector-figure__line-label,
  .vector-figure__vector-name,
  .vector-figure__point-label { font-size: 36px; stroke-width: 8px; }
  .vector-figure__grid line { stroke-width: 2; }
  .vector-figure__axis { stroke-width: 5; }
}
</style>
