<script setup>
import { computed } from 'vue'
import { angleText, unitCirclePoint } from './trigonometry.js'

// Goniometrische cirkel met middelpunt O en straal 1.
// De figuur toont de georiënteerde hoek α en het punt P, maar nooit de
// coördinaten van P: de leerling moet die zelf bepalen.
const props = defineProps({
  angle: { type: Number, required: true },
  referenceAngle: { type: Number, default: null },
  description: { type: String, default: '' },
})

const width = 440
const height = 440
const cx = 220
const cy = 220
const radius = 136
const arcRadius = 56
const labelRadius = radius + 19
const referenceLabelRadius = radius + 18
const quadrantRadius = radius + 54

const round = value => Math.round(value * 100) / 100

function screenPoint(degrees, distance = radius) {
  const point = unitCirclePoint(degrees)
  if (!point) return { x: cx, y: cy }
  return { x: round(cx + distance * point.x), y: round(cy - distance * point.y) }
}

const pointP = computed(() => screenPoint(props.angle))
const labelP = computed(() => screenPoint(props.angle, labelRadius))
const hasReference = computed(() => typeof props.referenceAngle === 'number' && Number.isFinite(props.referenceAngle))
const referencePoint = computed(() => (hasReference.value ? screenPoint(props.referenceAngle) : null))
const referenceLabel = computed(() => (hasReference.value ? screenPoint(props.referenceAngle, referenceLabelRadius) : null))

const arcPath = computed(() => {
  const angle = props.angle
  if (!Number.isFinite(angle) || angle === 0) return ''
  const samples = Math.max(2, Math.ceil(Math.abs(angle) / 4))
  const points = []
  for (let step = 0; step <= samples; step++) {
    const current = point(angle * step / samples)
    points.push(`${step === 0 ? 'M' : 'L'} ${current.x} ${current.y}`)
  }
  return points.join(' ')
})

function point(degrees) {
  return screenPoint(degrees, arcRadius)
}

const arcLabelPoint = computed(() => screenPoint(props.angle / 2, arcRadius + 30))
const angleLabel = computed(() => `α = ${angleText(props.angle)}`)
const referenceText = computed(() => (hasReference.value ? angleText(props.referenceAngle) : ''))

const quadrants = [
  { id: 'I', point: screenPoint(45, quadrantRadius) },
  { id: 'II', point: screenPoint(135, quadrantRadius) },
  { id: 'III', point: screenPoint(225, quadrantRadius) },
  { id: 'IV', point: screenPoint(315, quadrantRadius) },
]

const accessibleDescription = computed(() => {
  if (props.description) return props.description
  if (!Number.isFinite(props.angle)) return 'Goniometrische cirkel met middelpunt O en straal 1.'
  const direction = props.angle < 0 ? 'in wijzerzin' : 'in tegenwijzerzin'
  const directionText = props.angle === 0
    ? 'op de positieve x-as'
    : `${direction} gedraaid vanaf de positieve x-as`
  const reference = hasReference.value
    ? ` Een streeplijn toont de referentiehoek ${angleText(props.referenceAngle)}.`
    : ''
  return `Goniometrische cirkel met middelpunt O en straal 1. De straal OP wijst naar de georiënteerde hoek α = ${angleText(props.angle)}, ${directionText}.${reference} Punt P ligt op de cirkel.`
})
</script>

<template>
  <figure class="unit-circle-figure" :data-angle="angle" :data-reference-angle="hasReference ? referenceAngle : undefined">
    <svg :viewBox="`0 0 ${width} ${height}`" role="img" :aria-label="accessibleDescription">
      <g class="unit-circle-figure__axes" aria-hidden="true">
        <line class="unit-circle-figure__axis" :x1="28" :y1="cy" :x2="416" :y2="cy" data-axis="x" />
        <polygon class="unit-circle-figure__arrow" points="432,220 414,213 414,227" />
        <line class="unit-circle-figure__axis" :x1="cx" :y1="412" :x2="cx" :y2="24" data-axis="y" />
        <polygon class="unit-circle-figure__arrow" points="220,8 213,26 227,26" />
      </g>

      <circle class="unit-circle-figure__circle" :cx="cx" :cy="cy" :r="radius" aria-hidden="true" />

      <g class="unit-circle-figure__quadrants" aria-hidden="true">
        <text v-for="item in quadrants" :key="item.id" class="unit-circle-figure__quadrant"
          :x="item.point.x" :y="item.point.y" text-anchor="middle" dominant-baseline="central"
          :data-quadrant="item.id">{{ item.id }}</text>
      </g>

      <g class="unit-circle-figure__axis-labels" aria-hidden="true">
        <text class="unit-circle-figure__axis-label" :x="430" :y="198" text-anchor="end">x</text>
        <text class="unit-circle-figure__axis-label" :x="234" :y="24" text-anchor="start">y</text>
        <text class="unit-circle-figure__origin" :x="204" :y="238" text-anchor="end" dominant-baseline="central">O</text>
      </g>

      <g v-if="hasReference" class="unit-circle-figure__reference-group" aria-hidden="true">
        <line class="unit-circle-figure__reference" :x1="cx" :y1="cy"
          :x2="referencePoint.x" :y2="referencePoint.y" data-ray="reference" />
        <text class="unit-circle-figure__reference-label" :x="referenceLabel.x" :y="referenceLabel.y"
          text-anchor="middle" dominant-baseline="central">{{ referenceText }}</text>
      </g>

      <g class="unit-circle-figure__arc-group" aria-hidden="true">
        <path v-if="arcPath" class="unit-circle-figure__arc" :d="arcPath" :data-angle="angle" />
        <text class="unit-circle-figure__angle-label" :x="arcLabelPoint.x" :y="arcLabelPoint.y"
          text-anchor="middle" dominant-baseline="central" :data-angle="angle">{{ angleLabel }}</text>
      </g>

      <g class="unit-circle-figure__terminal" aria-hidden="true">
        <line class="unit-circle-figure__ray" :x1="cx" :y1="cy"
          :x2="pointP.x" :y2="pointP.y" data-ray="terminal" />
        <circle class="unit-circle-figure__point" :cx="pointP.x" :cy="pointP.y" r="6.5" data-point="P" />
        <text class="unit-circle-figure__point-label" :x="labelP.x" :y="labelP.y"
          text-anchor="middle" dominant-baseline="central">P</text>
      </g>
    </svg>
  </figure>
</template>

<style scoped>
.unit-circle-figure {
  --unit-ink: var(--color-ink);
  --unit-angle: var(--color-digital);
  --unit-reference: var(--color-presentation);
  --unit-quadrant: var(--color-line);
  --unit-halo: var(--abc-sheet, var(--color-panel));
  min-width: 0;
  width: 100%;
  margin: 0;
}
.unit-circle-figure svg { display: block; width: 100%; height: auto; }
.unit-circle-figure__axis {
  stroke: var(--unit-ink);
  stroke-width: 3;
  stroke-linecap: round;
}
.unit-circle-figure__arrow { fill: var(--unit-ink); }
.unit-circle-figure__circle {
  fill: none;
  stroke: var(--unit-ink);
  stroke-width: 3;
}
.unit-circle-figure__quadrant {
  fill: var(--unit-quadrant);
  font-size: 24px;
  font-weight: 700;
  opacity: .75;
}
.unit-circle-figure__axis-label,
.unit-circle-figure__origin {
  fill: var(--unit-ink);
  font-size: 24px;
  font-weight: 800;
  font-style: italic;
}
.unit-circle-figure__origin { font-style: normal; }
.unit-circle-figure__reference {
  stroke: var(--unit-reference);
  stroke-width: 3;
  stroke-dasharray: 9 6;
  stroke-linecap: round;
}
.unit-circle-figure__arc {
  fill: none;
  stroke: var(--unit-angle);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.unit-circle-figure__ray {
  stroke: var(--unit-angle);
  stroke-width: 4.5;
  stroke-linecap: round;
}
.unit-circle-figure__point { fill: var(--unit-reference); }
.unit-circle-figure__point-label {
  fill: var(--unit-reference);
  font-size: 27px;
  font-weight: 800;
  paint-order: stroke;
  stroke: var(--unit-halo);
  stroke-width: 6px;
  stroke-linejoin: round;
}
.unit-circle-figure__angle-label {
  fill: var(--unit-angle);
  font-size: 22px;
  font-weight: 800;
  paint-order: stroke;
  stroke: var(--unit-halo);
  stroke-width: 7px;
  stroke-linejoin: round;
}
.unit-circle-figure__reference-label {
  fill: var(--unit-reference);
  font-size: 21px;
  font-weight: 800;
  paint-order: stroke;
  stroke: var(--unit-halo);
  stroke-width: 7px;
  stroke-linejoin: round;
}
</style>
