<script setup>
import { computed } from 'vue'
import { classMidpoint, formatClass, histogramAxis, histogramDescription } from './histogram.js'
import { formatDecimal } from './plot.js'

// Staafdiagram voor gegroepeerde gegevens: de staven raken elkaar en de breedte
// van een staaf is de klassenbreedte. Dezelfde figuur wordt gebruikt in het
// lab, de instap, de presentatie en het exitticket.
const props = defineProps({
  classes: { type: Array, required: true },
  frequencies: { type: Array, required: true },
  xLabel: { type: String, default: '' },
  yLabel: { type: String, default: 'frequentie' },
  description: { type: String, default: '' },
  highlightIndex: { type: Number, default: -1 },
  showValues: { type: Boolean, default: true },
  showClasses: { type: Boolean, default: true },
  showPolygon: { type: Boolean, default: false },
})

const width = 540
const height = 380
const left = 62
const right = 524
const top = 30
const bottom = 292
const plotWidth = right - left
const plotHeight = bottom - top

const min = computed(() => props.classes[0].lower)
const max = computed(() => props.classes.at(-1).upper)
const x = value => left + ((value - min.value) / (max.value - min.value)) * plotWidth

const maxFrequency = computed(() => Math.max(1, ...props.frequencies))
const yAxis = computed(() => histogramAxis(maxFrequency.value))
const yTicks = computed(() => yAxis.value.ticks)
const yMax = computed(() => yAxis.value.max)
const y = value => bottom - (value / yMax.value) * plotHeight

const bars = computed(() => props.classes.map((item, index) => {
  const frequency = props.frequencies[index] ?? 0
  const x1 = x(item.lower)
  const x2 = x(item.upper)
  const yTop = y(frequency)
  return {
    index, frequency, x: x1, width: x2 - x1, y: yTop, height: bottom - yTop,
    label: formatClass(item), center: (x1 + x2) / 2,
    highlight: index === props.highlightIndex,
  }
}))
const classFont = computed(() => props.classes.length > 6 ? 17 : props.classes.length > 4 ? 19 : 22)
const polygonPoints = computed(() => props.classes
  .map((item, index) => `${Math.round(x(classMidpoint(item)))},${Math.round(y(props.frequencies[index] ?? 0))}`)
  .join(' '))
const accessibleDescription = computed(() => props.description
  || histogramDescription(props.classes, props.frequencies, { xLabel: props.xLabel, yLabel: props.yLabel }))
</script>

<template>
  <figure class="histogram-figure">
    <svg :viewBox="`0 0 ${width} ${height}`" role="img" :aria-label="accessibleDescription">
      <g class="histogram-figure__grid" aria-hidden="true">
        <template v-for="tick in yTicks" :key="`grid-${tick}`">
          <line :x1="left" :x2="right" :y1="y(tick)" :y2="y(tick)" />
        </template>
      </g>
      <g class="histogram-figure__bars" aria-hidden="true">
        <rect v-for="bar in bars" :key="bar.index"
          class="histogram-figure__bar" :class="{ 'histogram-figure__bar--highlight': bar.highlight }"
          :x="bar.x" :y="bar.y" :width="bar.width" :height="bar.height"
          :data-class-index="bar.index" :data-frequency="bar.frequency"
          :data-lower="classes[bar.index].lower" :data-upper="classes[bar.index].upper" />
      </g>
      <polyline v-if="showPolygon" class="histogram-figure__polygon" :points="polygonPoints" aria-hidden="true" />
      <g class="histogram-figure__axes" aria-hidden="true">
        <line :x1="left" :y1="bottom" :x2="right" :y2="bottom" />
        <line :x1="left" :y1="bottom" :x2="left" :y2="top - 8" />
      </g>
      <g class="histogram-figure__ticks" aria-hidden="true">
        <template v-for="tick in yTicks" :key="`tick-${tick}`">
          <line :x1="left - 6" :x2="left" :y1="y(tick)" :y2="y(tick)" />
          <text :x="left - 12" :y="y(tick)" text-anchor="end" dominant-baseline="central">{{ formatDecimal(tick) }}</text>
        </template>
      </g>
      <g v-if="showValues" class="histogram-figure__values" aria-hidden="true">
        <text v-for="bar in bars" :key="`value-${bar.index}`"
          :x="bar.center" :y="bar.y - 10" text-anchor="middle" :data-value-for="bar.index">{{ bar.frequency }}</text>
      </g>
      <g v-if="showClasses" class="histogram-figure__classes" aria-hidden="true">
        <text v-for="bar in bars" :key="`class-${bar.index}`"
          :x="bar.center" :y="bottom + 30" text-anchor="middle" :font-size="classFont">{{ bar.label }}</text>
      </g>
      <g class="histogram-figure__labels" aria-hidden="true">
        <text class="histogram-figure__axis-label" :x="left" :y="15" text-anchor="start">{{ yLabel }}</text>
        <text v-if="xLabel" class="histogram-figure__axis-label" :x="right" :y="height - 6" text-anchor="end">{{ xLabel }}</text>
      </g>
    </svg>
  </figure>
</template>

<style scoped>
.histogram-figure {
  --histogram-ink: var(--color-ink);
  --histogram-bar: var(--color-digital);
  --histogram-bar-soft: var(--color-digital-soft);
  --histogram-halo: var(--abc-sheet, var(--color-panel));
  min-width: 0;
  width: 100%;
  margin: 0;
}
.histogram-figure svg { display: block; width: 100%; height: auto; }
.histogram-figure__grid line { stroke: var(--histogram-ink); stroke-opacity: .13; stroke-width: 1.2; }
.histogram-figure__axes line { stroke: var(--histogram-ink); stroke-width: 3; stroke-linecap: round; }
.histogram-figure__bar {
  fill: var(--histogram-bar-soft);
  stroke: var(--histogram-bar);
  stroke-width: 3;
}
.histogram-figure__bar--highlight { fill: var(--histogram-bar); fill-opacity: .85; }
.histogram-figure__polygon {
  fill: none;
  stroke: var(--color-presentation);
  stroke-width: 3.5;
  stroke-linejoin: round;
}
.histogram-figure svg text {
  fill: var(--histogram-ink);
  font-family: inherit;
  font-size: 21px;
  font-weight: 650;
}
.histogram-figure__values text { font-size: 25px; font-weight: 800; }
.histogram-figure__ticks text { font-size: 21px; font-weight: 600; }
.histogram-figure__axis-label { font-style: italic; font-size: 20px; font-weight: 700; }
</style>
