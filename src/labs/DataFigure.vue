<script setup>
import { computed } from 'vue'
import {
  axisDomain, barAxis, boxplotSummary, clipTrendLine, cumulativeFrequencies,
  figureDescription, finitePoints, finiteValues, leastSquares, pieSectors,
} from './data.js'
import { formatDecimal, tickStep } from './plot.js'

// Eén figuurcomponent voor alle datafiguren: tabel, staafdiagram,
// cirkeldiagram, lijndiagram, puntenstrook, boxplot, ogive en spreidingsdiagram.
// Dezelfde figuur kan gebruikt worden in het lab, een presentatie of een ticket.
const props = defineProps({
  figure: { type: Object, required: true },
})

const width = 600
const height = 360
const plotLeft = 62
const plotRight = 578
const plotBottom = 300
const plotWidth = plotRight - plotLeft

const PIE_COLORS = [
  '#1f5fa8', '#2f7d4f', '#c0392b', '#b7791f', '#6b46c1',
  '#0f766e', '#be185d', '#475569', '#92400e', '#2563eb',
]

const type = computed(() => props.figure?.type ?? '')
const title = computed(() => typeof props.figure?.title === 'string' ? props.figure.title.trim() : '')
const description = computed(() => figureDescription(props.figure))
const plotTop = computed(() => title.value ? 52 : 30)
const plotHeight = computed(() => plotBottom - plotTop.value)
const numberText = value => formatDecimal(value)

function polar(cx, cy, radius, angle) {
  const radians = (angle * Math.PI) / 180
  return [cx + radius * Math.cos(radians), cy + radius * Math.sin(radians)]
}

function slicePath(cx, cy, radius, startAngle, endAngle) {
  const [x1, y1] = polar(cx, cy, radius, startAngle)
  const [x2, y2] = polar(cx, cy, radius, endAngle)
  const largeArc = endAngle - startAngle > 180 ? 1 : 0
  return `M ${cx} ${cy} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`
}

function niceStep(min, max) {
  const step = tickStep(min, max)
  if (Number.isInteger(min) && Number.isInteger(max) && max - min <= 12) return Math.max(1, step)
  return step
}

// a. Tabel
const tableHeaders = computed(() => Array.isArray(props.figure?.headers) ? props.figure.headers : [])
const tableRows = computed(() => Array.isArray(props.figure?.rows) ? props.figure.rows : [])

// b. Staafdiagram
const barData = computed(() => {
  if (type.value !== 'bar') return null
  const figure = props.figure
  const categories = Array.isArray(figure.categories) ? figure.categories : []
  const values = finiteValues(figure.values)
  const axis = barAxis(figure)
  const top = plotTop.value
  const span = axis.yMax - axis.baseline || 1
  const scaleY = value => Math.min(plotBottom,
    Math.max(top, plotBottom - ((value - axis.baseline) / span) * (plotBottom - top)))
  const slot = plotWidth / Math.max(1, categories.length)
  const barWidth = Math.min(66, slot * 0.58)
  const bars = categories.map((category, index) => {
    const value = values[index] ?? 0
    const x = plotLeft + slot * index + (slot - barWidth) / 2
    const y = scaleY(value)
    return {
      index, category, value, x, y, width: barWidth, height: plotBottom - y,
      valueY: Math.max(top + 14, y - 8), center: x + barWidth / 2,
    }
  })
  const fontSize = categories.length > 7 ? 12 : categories.length > 4 ? 14 : 16
  return { ...axis, categories, values, bars, scaleY, fontSize }
})

// c. Cirkeldiagram
const pieData = computed(() => {
  if (type.value !== 'pie') return null
  const figure = props.figure
  const categories = Array.isArray(figure.categories) ? figure.categories : []
  const sectors = pieSectors(figure.values)
  const cx = 170
  const cy = title.value ? 205 : 190
  const radius = 116
  const startY = title.value ? 78 : 58
  const spacing = Math.min(26, 240 / Math.max(1, sectors.length))
  const slices = sectors.map((sector, index) => {
    const category = categories[index] ?? `Categorie ${index + 1}`
    const percent = `${formatDecimal(sector.percent, 1)} %`
    return {
      ...sector,
      category,
      label: figure.showPercentages
        ? `${category}: ${formatDecimal(sector.value)} (${percent})`
        : `${category}: ${formatDecimal(sector.value)}`,
      color: PIE_COLORS[index % PIE_COLORS.length],
      path: slicePath(cx, cy, radius, sector.startAngle, sector.endAngle),
      full: sector.fraction >= 1 - 1e-9,
      legendY: startY + index * spacing,
    }
  })
  const fontSize = slices.length > 7 ? 13 : 15
  return { cx, cy, radius, slices, fontSize }
})

// d. Lijndiagram
const lineData = computed(() => {
  if (type.value !== 'line') return null
  const figure = props.figure
  const labels = Array.isArray(figure.labels) ? figure.labels : []
  const values = finiteValues(figure.values)
  const axis = axisDomain(values, { includeZero: true })
  const top = plotTop.value
  const span = axis.max - axis.min || 1
  const scaleY = value => plotBottom - ((value - axis.min) / span) * (plotBottom - top)
  const innerLeft = plotLeft + 24
  const innerWidth = plotWidth - 48
  const points = labels.map((label, index) => {
    const value = values[index] ?? 0
    const x = labels.length <= 1 ? plotLeft + plotWidth / 2 : innerLeft + (innerWidth * index) / (labels.length - 1)
    const y = scaleY(value)
    return {
      index, label, value, x, y,
      labelY: y - 10 < top + 12 ? y + 20 : y - 10,
    }
  })
  const polyline = points.map(point => `${point.x},${point.y}`).join(' ')
  const fontSize = labels.length > 7 ? 12 : labels.length > 5 ? 13 : 15
  return { axis, points, polyline, scaleY, fontSize }
})

// e. Puntenstrook
const dotData = computed(() => {
  if (type.value !== 'dotplot') return null
  const figure = props.figure
  const values = finiteValues(figure.values)
  const includeZero = values.length ? Math.min(...values) >= 0 : true
  const axis = axisDomain(values, { includeZero })
  const span = axis.max - axis.min || 1
  const scaleX = value => plotLeft + ((value - axis.min) / span) * plotWidth
  const counts = new Map()
  const dots = values.map((value, index) => {
    const row = counts.get(value) ?? 0
    counts.set(value, row + 1)
    return {
      index, value, row,
      cx: scaleX(value),
      cy: plotBottom - 14 - row * 20,
    }
  })
  return { axis, dots, scaleX }
})

// f. Boxplot
const boxData = computed(() => {
  if (type.value !== 'boxplot') return null
  const figure = props.figure
  const values = finiteValues(figure.values)
  const summary = boxplotSummary(values)
  const axis = axisDomain(values, { includeZero: false })
  const span = axis.max - axis.min || 1
  const scaleX = value => plotLeft + ((value - axis.min) / span) * plotWidth
  const top = plotTop.value
  const boxTop = top + 34
  const boxBottom = boxTop + 84
  return {
    summary, axis, scaleX,
    axisY: 268,
    boxTop,
    boxBottom,
    midY: (boxTop + boxBottom) / 2,
    xMin: scaleX(summary.min),
    xQ1: scaleX(summary.q1),
    xMedian: scaleX(summary.median),
    xQ3: scaleX(summary.q3),
    xMax: scaleX(summary.max),
  }
})

// g. Ogive (cumulatieve frequentiekromme)
const ogiveData = computed(() => {
  if (type.value !== 'ogive') return null
  const figure = props.figure
  const classes = Array.isArray(figure.classes) ? figure.classes : []
  const points = cumulativeFrequencies(classes)
  const xMin = classes.length ? classes[0].lower : 0
  const xMax = classes.length ? classes.at(-1).upper : 1
  const yAxis = axisDomain(points.map(point => point.cumulative), { includeZero: true })
  const xSpan = xMax - xMin || 1
  const ySpan = yAxis.max - yAxis.min || 1
  const top = plotTop.value
  const scaleX = value => plotLeft + ((value - xMin) / xSpan) * plotWidth
  const scaleY = value => plotBottom - ((value - yAxis.min) / ySpan) * (plotBottom - top)
  const dots = points.map((point, index) => ({
    ...point,
    index,
    cx: scaleX(point.upper),
    cy: scaleY(point.cumulative),
  }))
  const polyline = dots.map(dot => `${dot.cx},${dot.cy}`).join(' ')
  const xStep = niceStep(xMin, xMax)
  const xTicks = []
  for (let value = xMin; value <= xMax + 1e-9; value += xStep) xTicks.push(Number(value.toPrecision(12)))
  return { points, dots, polyline, xTicks, xMin, xMax, yAxis }
})

// h. Spreidingsdiagram
const scatterData = computed(() => {
  if (type.value !== 'scatter') return null
  const figure = props.figure
  const points = finitePoints(figure.points)
  const xs = points.map(point => point[0])
  const ys = points.map(point => point[1])
  const xAuto = axisDomain(xs)
  const yAuto = axisDomain(ys)
  const xRange = Array.isArray(figure.xRange) ? figure.xRange : [xAuto.min, xAuto.max]
  const yRange = Array.isArray(figure.yRange) ? figure.yRange : [yAuto.min, yAuto.max]
  const xStep = niceStep(xRange[0], xRange[1])
  const yStep = niceStep(yRange[0], yRange[1])
  const xTicks = []
  for (let value = Math.ceil(xRange[0] / xStep - 1e-9) * xStep; value <= xRange[1] + 1e-9; value += xStep) {
    xTicks.push(Number(value.toPrecision(12)))
  }
  const yTicks = []
  for (let value = Math.ceil(yRange[0] / yStep - 1e-9) * yStep; value <= yRange[1] + 1e-9; value += yStep) {
    yTicks.push(Number(value.toPrecision(12)))
  }
  const top = plotTop.value
  const scaleX = value => plotLeft + ((value - xRange[0]) / (xRange[1] - xRange[0])) * plotWidth
  const scaleY = value => plotBottom - ((value - yRange[0]) / (yRange[1] - yRange[0])) * (plotBottom - top)
  const dots = points.map(([x, y], index) => ({ index, x, y, cx: scaleX(x), cy: scaleY(y) }))
  const coefficients = leastSquares(points)
  const trend = figure.trendLine ? clipTrendLine(coefficients, xRange, yRange) : null
  const trendSegment = trend ? {
    x1: scaleX(trend.from[0]),
    y1: scaleY(trend.from[1]),
    x2: scaleX(trend.to[0]),
    y2: scaleY(trend.to[1]),
  } : null
  return { points, dots, xRange, yRange, xTicks, yTicks, scaleX, scaleY, coefficients, trendSegment }
})
</script>

<template>
  <figure v-if="type === 'table'" class="data-figure data-figure--table" data-figure-type="table">
    <p v-if="title" class="data-figure__table-title">{{ title }}</p>
    <div class="data-figure__table-wrap">
      <table class="data-figure__table">
        <caption v-if="figure.caption">{{ figure.caption }}</caption>
        <thead>
          <tr>
            <th v-for="(header, index) in tableHeaders" :key="`h-${index}`" scope="col">{{ header }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, rowIndex) in tableRows" :key="`r-${rowIndex}`">
            <td v-for="(cell, cellIndex) in row" :key="`c-${rowIndex}-${cellIndex}`">{{ cell }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </figure>

  <figure v-else class="data-figure" :data-figure-type="type">
    <svg :viewBox="`0 0 ${width} ${height}`" role="img" :aria-label="description"
      preserveAspectRatio="xMidYMid meet">
      <text v-if="title" class="data-figure__title" x="24" y="24">{{ title }}</text>

      <!-- b. Staafdiagram -->
      <template v-if="type === 'bar' && barData">
        <g class="data-figure__grid" aria-hidden="true">
          <line v-for="tick in barData.ticks" :key="`grid-${tick}`" :x1="plotLeft" :x2="plotRight"
            :y1="barData.scaleY(tick)" :y2="barData.scaleY(tick)" />
        </g>
        <g class="data-figure__bars" aria-hidden="true">
          <rect v-for="bar in barData.bars" :key="bar.index" class="data-figure__bar"
            :x="bar.x" :y="bar.y" :width="bar.width" :height="bar.height"
            :data-category="bar.category" :data-value="bar.value" />
        </g>
        <g class="data-figure__values" aria-hidden="true">
          <text v-for="bar in barData.bars" :key="`value-${bar.index}`" class="data-figure__value"
            :x="bar.center" :y="bar.valueY" text-anchor="middle">{{ numberText(bar.value) }}</text>
        </g>
        <g class="data-figure__categories" aria-hidden="true">
          <text v-for="bar in barData.bars" :key="`cat-${bar.index}`" class="data-figure__tick"
            :x="bar.center" :y="plotBottom + 24" text-anchor="middle"
            :font-size="barData.fontSize">{{ bar.category }}</text>
        </g>
        <g class="data-figure__axes" aria-hidden="true">
          <line class="data-figure__axis" :x1="plotLeft" :y1="plotTop" :x2="plotLeft" :y2="plotBottom" />
          <line class="data-figure__axis" :x1="plotLeft" :y1="plotBottom" :x2="plotRight" :y2="plotBottom" />
          <path v-if="barData.baseline > 0" class="data-figure__break"
            :d="`M ${plotLeft - 7} ${plotBottom - 8} l 14 -10 M ${plotLeft - 7} ${plotBottom - 20} l 14 -10`" />
        </g>
        <g class="data-figure__ticks" aria-hidden="true">
          <template v-for="tick in barData.ticks" :key="`tick-${tick}`">
            <line :x1="plotLeft - 5" :x2="plotLeft" :y1="barData.scaleY(tick)" :y2="barData.scaleY(tick)" />
            <text class="data-figure__tick" :x="plotLeft - 10" :y="barData.scaleY(tick)"
              text-anchor="end" dominant-baseline="central">{{ numberText(tick) }}</text>
          </template>
        </g>
        <text v-if="figure.unit" class="data-figure__axis-label" :x="plotLeft" :y="plotTop - 10"
          text-anchor="start">{{ figure.unit }}</text>
      </template>

      <!-- c. Cirkeldiagram -->
      <template v-if="type === 'pie' && pieData">
        <g class="data-figure__slices" aria-hidden="true">
          <template v-for="slice in pieData.slices" :key="slice.index">
            <circle v-if="slice.full" class="data-figure__slice" :cx="pieData.cx" :cy="pieData.cy"
              :r="pieData.radius" :fill="slice.color"
              :data-category="slice.category" :data-value="slice.value" />
            <path v-else class="data-figure__slice" :d="slice.path" :fill="slice.color"
              :data-category="slice.category" :data-value="slice.value" />
          </template>
        </g>
        <g class="data-figure__legend" aria-hidden="true">
          <template v-for="slice in pieData.slices" :key="`legend-${slice.index}`">
            <rect :x="335" :y="slice.legendY - 11" width="14" height="14" :fill="slice.color" />
            <text class="data-figure__legend-text" :x="356" :y="slice.legendY"
              dominant-baseline="central" :font-size="pieData.fontSize">{{ slice.label }}</text>
          </template>
        </g>
      </template>

      <!-- d. Lijndiagram -->
      <template v-if="type === 'line' && lineData">
        <g class="data-figure__grid" aria-hidden="true">
          <line v-for="tick in lineData.axis.ticks" :key="`grid-${tick}`" :x1="plotLeft" :x2="plotRight"
            :y1="lineData.scaleY(tick)" :y2="lineData.scaleY(tick)" />
        </g>
        <polyline class="data-figure__line" :points="lineData.polyline" aria-hidden="true" />
        <g class="data-figure__points" aria-hidden="true">
          <circle v-for="point in lineData.points" :key="point.index" class="data-figure__point"
            :cx="point.x" :cy="point.y" r="6"
            :data-label="point.label" :data-value="point.value" />
        </g>
        <g class="data-figure__values" aria-hidden="true">
          <text v-for="point in lineData.points" :key="`value-${point.index}`" class="data-figure__value"
            :x="point.x" :y="point.labelY" text-anchor="middle">{{ numberText(point.value) }}</text>
        </g>
        <g class="data-figure__categories" aria-hidden="true">
          <text v-for="point in lineData.points" :key="`label-${point.index}`" class="data-figure__tick"
            :x="point.x" :y="plotBottom + 24" text-anchor="middle"
            :font-size="lineData.fontSize">{{ point.label }}</text>
        </g>
        <g class="data-figure__axes" aria-hidden="true">
          <line class="data-figure__axis" :x1="plotLeft" :y1="plotTop" :x2="plotLeft" :y2="plotBottom" />
          <line class="data-figure__axis" :x1="plotLeft" :y1="plotBottom" :x2="plotRight" :y2="plotBottom" />
        </g>
        <g class="data-figure__ticks" aria-hidden="true">
          <template v-for="tick in lineData.axis.ticks" :key="`tick-${tick}`">
            <line :x1="plotLeft - 5" :x2="plotLeft" :y1="lineData.scaleY(tick)" :y2="lineData.scaleY(tick)" />
            <text class="data-figure__tick" :x="plotLeft - 10" :y="lineData.scaleY(tick)"
              text-anchor="end" dominant-baseline="central">{{ numberText(tick) }}</text>
          </template>
        </g>
        <text v-if="figure.unit" class="data-figure__axis-label" :x="plotLeft" :y="plotTop - 10"
          text-anchor="start">{{ figure.unit }}</text>
      </template>

      <!-- e. Puntenstrook -->
      <template v-if="type === 'dotplot' && dotData">
        <g class="data-figure__dots" aria-hidden="true">
          <circle v-for="dot in dotData.dots" :key="dot.index" class="data-figure__point"
            :cx="dot.cx" :cy="dot.cy" r="8" :data-value="dot.value" />
        </g>
        <g class="data-figure__axes" aria-hidden="true">
          <line class="data-figure__axis" :x1="plotLeft" :y1="plotBottom" :x2="plotRight" :y2="plotBottom" />
        </g>
        <g class="data-figure__ticks" aria-hidden="true">
          <template v-for="tick in dotData.axis.ticks" :key="`tick-${tick}`">
            <line :x1="dotData.scaleX(tick)" :x2="dotData.scaleX(tick)"
              :y1="plotBottom - 5" :y2="plotBottom + 5" />
            <text class="data-figure__tick" :x="dotData.scaleX(tick)" :y="plotBottom + 24"
              text-anchor="middle">{{ numberText(tick) }}</text>
          </template>
        </g>
        <text class="data-figure__axis-label" :x="plotLeft" :y="height - 8" text-anchor="start">{{ figure.axisLabel }}</text>
      </template>

      <!-- f. Boxplot -->
      <template v-if="type === 'boxplot' && boxData">
        <g class="data-figure__grid" aria-hidden="true">
          <line v-for="tick in boxData.axis.ticks" :key="`grid-${tick}`"
            :x1="boxData.scaleX(tick)" :x2="boxData.scaleX(tick)" :y1="plotTop" :y2="boxData.axisY" />
        </g>
        <g class="data-figure__boxplot" aria-hidden="true">
          <line class="data-figure__whisker" :x1="boxData.xMin" :x2="boxData.xQ1"
            :y1="boxData.midY" :y2="boxData.midY" data-bound="min-q1" />
          <line class="data-figure__whisker" :x1="boxData.xQ3" :x2="boxData.xMax"
            :y1="boxData.midY" :y2="boxData.midY" data-bound="q3-max" />
          <line class="data-figure__cap" :x1="boxData.xMin" :x2="boxData.xMin"
            :y1="boxData.midY - 26" :y2="boxData.midY + 26" data-bound="min" />
          <line class="data-figure__cap" :x1="boxData.xMax" :x2="boxData.xMax"
            :y1="boxData.midY - 26" :y2="boxData.midY + 26" data-bound="max" />
          <rect class="data-figure__box" :x="boxData.xQ1" :y="boxData.boxTop"
            :width="Math.max(1, boxData.xQ3 - boxData.xQ1)" :height="boxData.boxBottom - boxData.boxTop"
            :data-q1="boxData.summary.q1" :data-q3="boxData.summary.q3" />
          <line class="data-figure__median" :x1="boxData.xMedian" :x2="boxData.xMedian"
            :y1="boxData.boxTop" :y2="boxData.boxBottom" :data-median="boxData.summary.median" />
        </g>
        <g class="data-figure__axes" aria-hidden="true">
          <line class="data-figure__axis" :x1="plotLeft" :y1="boxData.axisY"
            :x2="plotRight" :y2="boxData.axisY" />
        </g>
        <g class="data-figure__ticks" aria-hidden="true">
          <template v-for="tick in boxData.axis.ticks" :key="`tick-${tick}`">
            <line :x1="boxData.scaleX(tick)" :x2="boxData.scaleX(tick)"
              :y1="boxData.axisY - 5" :y2="boxData.axisY + 5" />
            <text class="data-figure__tick" :x="boxData.scaleX(tick)" :y="boxData.axisY + 24"
              text-anchor="middle">{{ numberText(tick) }}</text>
          </template>
        </g>
        <text v-if="figure.unit" class="data-figure__axis-label" :x="plotRight" :y="boxData.axisY + 52"
          text-anchor="end">{{ figure.unit }}</text>
      </template>

      <!-- g. Ogive -->
      <template v-if="type === 'ogive' && ogiveData">
        <g class="data-figure__grid" aria-hidden="true">
          <line v-for="tick in ogiveData.yAxis.ticks" :key="`grid-${tick}`" :x1="plotLeft" :x2="plotRight"
            :y1="plotBottom - ((tick - ogiveData.yAxis.min) / (ogiveData.yAxis.max - ogiveData.yAxis.min || 1)) * plotHeight"
            :y2="plotBottom - ((tick - ogiveData.yAxis.min) / (ogiveData.yAxis.max - ogiveData.yAxis.min || 1)) * plotHeight" />
        </g>
        <polyline class="data-figure__line" :points="ogiveData.polyline" aria-hidden="true" />
        <g class="data-figure__points" aria-hidden="true">
          <circle v-for="dot in ogiveData.dots" :key="dot.index" class="data-figure__point"
            :cx="dot.cx" :cy="dot.cy" r="6"
            :data-upper="dot.upper" :data-cumulative="dot.cumulative" />
        </g>
        <g class="data-figure__values" aria-hidden="true">
          <text v-for="dot in ogiveData.dots" :key="`value-${dot.index}`" class="data-figure__value"
            :x="dot.cx + 10" :y="dot.cy - 10">{{ numberText(dot.cumulative) }}</text>
        </g>
        <g class="data-figure__axes" aria-hidden="true">
          <line class="data-figure__axis" :x1="plotLeft" :y1="plotTop" :x2="plotLeft" :y2="plotBottom" />
          <line class="data-figure__axis" :x1="plotLeft" :y1="plotBottom" :x2="plotRight" :y2="plotBottom" />
        </g>
        <g class="data-figure__ticks" aria-hidden="true">
          <template v-for="tick in ogiveData.yAxis.ticks" :key="`ytick-${tick}`">
            <text class="data-figure__tick" :x="plotLeft - 10"
              :y="plotBottom - ((tick - ogiveData.yAxis.min) / (ogiveData.yAxis.max - ogiveData.yAxis.min || 1)) * plotHeight"
              text-anchor="end" dominant-baseline="central">{{ numberText(tick) }}</text>
          </template>
          <template v-for="tick in ogiveData.xTicks" :key="`xtick-${tick}`">
            <text class="data-figure__tick"
              :x="plotLeft + ((tick - ogiveData.xMin) / (ogiveData.xMax - ogiveData.xMin || 1)) * plotWidth"
              :y="plotBottom + 24" text-anchor="middle">{{ numberText(tick) }}</text>
          </template>
        </g>
        <text class="data-figure__axis-label" :x="plotLeft" :y="plotTop - 10" text-anchor="start">
          {{ figure.yLabel || 'cumulatieve frequentie' }}
        </text>
        <text class="data-figure__axis-label" :x="plotRight" :y="height - 8" text-anchor="end">
          {{ figure.xLabel || '' }}
        </text>
      </template>

      <!-- h. Spreidingsdiagram -->
      <template v-if="type === 'scatter' && scatterData">
        <g class="data-figure__grid" aria-hidden="true">
          <line v-for="tick in scatterData.xTicks" :key="`xgrid-${tick}`"
            :x1="scatterData.scaleX(tick)" :x2="scatterData.scaleX(tick)"
            :y1="plotTop" :y2="plotBottom" />
          <line v-for="tick in scatterData.yTicks" :key="`ygrid-${tick}`"
            :x1="plotLeft" :x2="plotRight"
            :y1="scatterData.scaleY(tick)" :y2="scatterData.scaleY(tick)" />
        </g>
        <line v-if="scatterData.trendSegment" class="data-figure__trend"
          :x1="scatterData.trendSegment.x1" :y1="scatterData.trendSegment.y1"
          :x2="scatterData.trendSegment.x2" :y2="scatterData.trendSegment.y2"
          :data-a="scatterData.coefficients.a" :data-b="scatterData.coefficients.b"
          aria-hidden="true" />
        <g class="data-figure__points" aria-hidden="true">
          <circle v-for="dot in scatterData.dots" :key="dot.index" class="data-figure__point"
            :cx="dot.cx" :cy="dot.cy" r="6"
            :data-x="dot.x" :data-y="dot.y" />
        </g>
        <g class="data-figure__axes" aria-hidden="true">
          <line class="data-figure__axis" :x1="plotLeft" :y1="plotTop" :x2="plotLeft" :y2="plotBottom" />
          <line class="data-figure__axis" :x1="plotLeft" :y1="plotBottom" :x2="plotRight" :y2="plotBottom" />
        </g>
        <g class="data-figure__ticks" aria-hidden="true">
          <template v-for="tick in scatterData.yTicks" :key="`ytick-${tick}`">
            <text class="data-figure__tick" :x="plotLeft - 10" :y="scatterData.scaleY(tick)"
              text-anchor="end" dominant-baseline="central">{{ numberText(tick) }}</text>
          </template>
          <template v-for="tick in scatterData.xTicks" :key="`xtick-${tick}`">
            <text class="data-figure__tick" :x="scatterData.scaleX(tick)" :y="plotBottom + 24"
              text-anchor="middle">{{ numberText(tick) }}</text>
          </template>
        </g>
        <text class="data-figure__axis-label" :x="plotLeft" :y="plotTop - 10"
          text-anchor="start">{{ figure.yLabel }}</text>
        <text class="data-figure__axis-label" :x="plotRight" :y="height - 8"
          text-anchor="end">{{ figure.xLabel }}</text>
        <text v-if="scatterData.trendSegment" class="data-figure__trend-label"
          :x="plotRight" :y="plotTop + 16" text-anchor="end">trendlijn</text>
      </template>
    </svg>
  </figure>
</template>

<style scoped>
.data-figure {
  min-width: 0;
  width: 100%;
  margin: 0;
  color: var(--color-ink);
}
.data-figure svg {
  display: block;
  width: 100%;
  height: auto;
  max-height: 100%;
}
.data-figure text {
  fill: var(--color-ink);
  font-family: inherit;
}
.data-figure__title { font-size: 19px; font-weight: 750; }
.data-figure__axis-label { font-size: 15px; font-weight: 700; font-style: italic; }
.data-figure__tick { font-size: 14px; font-weight: 600; }
.data-figure__value { font-size: 15px; font-weight: 750; }
.data-figure__legend-text { font-weight: 650; }
.data-figure__trend-label { font-size: 13px; font-weight: 700; fill: var(--color-presentation); }
.data-figure__grid line { stroke: var(--color-ink); stroke-opacity: .12; stroke-width: 1; }
.data-figure__axis { stroke: var(--color-ink); stroke-width: 2.5; stroke-linecap: round; }
.data-figure__ticks line { stroke: var(--color-ink); stroke-width: 2; }
.data-figure__bar { fill: var(--color-digital-soft); stroke: var(--color-digital); stroke-width: 2.5; }
.data-figure__point { fill: var(--color-digital); stroke: var(--color-ink); stroke-width: 1; }
.data-figure__line { fill: none; stroke: var(--color-digital); stroke-width: 3; stroke-linejoin: round; }
.data-figure__trend { stroke: var(--color-presentation); stroke-width: 3; stroke-linecap: round; }
.data-figure__slice { stroke: var(--abc-sheet, #fff); stroke-width: 2; }
.data-figure__box { fill: var(--color-digital-soft); stroke: var(--color-digital); stroke-width: 3; }
.data-figure__whisker, .data-figure__cap { stroke: var(--color-digital); stroke-width: 3; stroke-linecap: round; }
.data-figure__median { stroke: var(--color-digital); stroke-width: 5; }
.data-figure__break { fill: none; stroke: var(--color-ink); stroke-width: 2; }
.data-figure--table {
  display: grid;
  gap: 4px;
}
.data-figure__table-title {
  margin: 0;
  font-size: clamp(16px, 1.5vw, 22px);
  font-weight: 750;
}
.data-figure__table-wrap {
  max-width: 100%;
  overflow-x: auto;
}
.data-figure__table {
  width: 100%;
  border-collapse: collapse;
  color: var(--color-ink);
  font-size: clamp(13px, 1.35vw, 20px);
  line-height: 1.2;
}
.data-figure__table caption {
  padding-bottom: .25em;
  font-weight: 700;
  text-align: start;
}
.data-figure__table th,
.data-figure__table td {
  padding: .22em .55em;
  border: 1.5px solid var(--color-ink);
  text-align: start;
  white-space: nowrap;
}
.data-figure__table th {
  font-weight: 750;
  background: var(--color-digital-soft);
}
</style>
