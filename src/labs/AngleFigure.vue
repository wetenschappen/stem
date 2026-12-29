<script setup>
import { computed } from 'vue'
import { arcLayout } from './angles.js'

// Tekent halfrechten vanuit één hoekpunt met bogen en labels.
// Dezelfde figuur wordt gebruikt in het lab, de instap, de presentatie en het exitticket.
const props = defineProps({
  rays: { type: Array, required: true },
  arcs: { type: Array, required: true },
  rayLabels: { type: Array, default: () => [] },
  description: { type: String, default: '' },
  showArrows: { type: Boolean, default: true },
})

const width = 400
const height = 360
const cx = 200
const cy = 180
const reach = 132
const arcBase = 48
const arcGap = 26
const labelGap = 28

const round = value => Math.round(value * 100) / 100
function point(degrees, radius) {
  const radians = degrees * Math.PI / 180
  return [round(cx + radius * Math.cos(radians)), round(cy - radius * Math.sin(radians))]
}
function offsetFrom([x, y], degrees, length) {
  const radians = degrees * Math.PI / 180
  return [round(x + length * Math.cos(radians)), round(y - length * Math.sin(radians))]
}

const rayLines = computed(() => props.rays.map((ray, index) => {
  const [x, y] = point(ray, reach)
  const [leftX, leftY] = offsetFrom([x, y], ray + 180 + 24, 13)
  const [rightX, rightY] = offsetFrom([x, y], ray + 180 - 24, 13)
  return {
    ray, index, x, y,
    arrow: `${leftX},${leftY} ${x},${y} ${rightX},${rightY}`,
  }
}))

const rayTexts = computed(() => (props.rayLabels ?? []).map(item => {
  const [x, y] = point(props.rays[item.ray], reach + 16)
  return { ...item, x, y }
}))

const laidOutArcs = computed(() => arcLayout(props.rays, props.arcs).map((arc, index) => {
  // Het rechtehoekteken staat dicht bij het hoekpunt; gewone bogen krijgen per
  // laag een ruimere straal.
  const radius = arc.square ? arcBase * 0.55 : arcBase + arcGap * arc.level
  let path = ''
  if (arc.square) {
    const [x1, y1] = point(arc.start, radius)
    const [x3, y3] = point(arc.start + arc.span, radius)
    const corner = [
      round(x1 + x3 - cx),
      round(y1 + y3 - cy),
    ]
    path = `M ${x1} ${y1} L ${corner[0]} ${corner[1]} L ${x3} ${y3}`
  } else {
    const samples = Math.max(2, Math.ceil(arc.span / 3))
    path = Array.from({ length: samples + 1 }, (_, step) => {
      const [x, y] = point(arc.start + (arc.span * step) / samples, radius)
      return `${step ? 'L' : 'M'} ${x} ${y}`
    }).join(' ')
  }
  // Een buitenste boog krijgt zijn label verder naar buiten, zodat het label niet
  // tegen de labels van de binnenste bogen ligt.
  const [labelX, labelY] = point(arc.mid, radius + labelGap + (arc.square ? 0 : arc.level * 14))
  return { ...arc, index, path, labelX, labelY }
}))
</script>

<template>
  <figure class="angle-figure">
    <svg :viewBox="`0 0 ${width} ${height}`" role="img" :aria-label="description">
      <g class="angle-figure__vertex" aria-hidden="true">
        <circle :cx="cx" :cy="cy" r="5" />
      </g>
      <g v-for="line in rayLines" :key="line.ray" class="angle-figure__ray" aria-hidden="true" :data-ray="line.ray">
        <line :x1="cx" :y1="cy" :x2="line.x" :y2="line.y" />
        <polyline v-if="showArrows" :points="line.arrow" />
      </g>
      <g v-for="text in rayTexts" :key="`label-${text.ray}`" class="angle-figure__ray-label" aria-hidden="true">
        <text :x="text.x" :y="text.y" text-anchor="middle" dominant-baseline="central" :data-ray-label="text.ray">{{ text.label }}</text>
      </g>
      <g v-for="arc in laidOutArcs" :key="arc.index" class="angle-figure__arc"
        :class="{ 'angle-figure__arc--unknown': arc.unknown, 'angle-figure__arc--square': arc.square }"
        aria-hidden="true" :data-arc="arc.index" :data-from="arc.from" :data-to="arc.to"
        :data-span="arc.span" :data-level="arc.level" :data-unknown="arc.unknown ? 'true' : 'false'">
        <path :d="arc.path" />
        <text v-if="arc.label" :x="arc.labelX" :y="arc.labelY" text-anchor="middle" dominant-baseline="central" :data-label="arc.label">{{ arc.label }}</text>
      </g>
    </svg>
  </figure>
</template>

<style scoped>
.angle-figure {
  --angle-ink: var(--color-ink);
  --angle-arc: var(--color-digital);
  --angle-unknown: var(--color-presentation);
  --angle-halo: var(--abc-sheet, var(--color-panel));
  min-width: 0;
  width: 100%;
  margin: 0;
}
.angle-figure svg { display: block; width: 100%; height: auto; }
.angle-figure__vertex circle { fill: var(--angle-ink); }
.angle-figure__ray line {
  stroke: var(--angle-ink);
  stroke-width: 3.5;
  stroke-linecap: round;
}
.angle-figure__ray polyline {
  fill: none;
  stroke: var(--angle-ink);
  stroke-width: 3.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.angle-figure__arc path {
  fill: none;
  stroke: var(--angle-arc);
  stroke-width: 3.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.angle-figure__arc--unknown path {
  stroke: var(--angle-unknown);
  stroke-dasharray: 7 5;
}
.angle-figure svg text {
  fill: var(--angle-arc);
  font-size: 22px;
  font-weight: 800;
  paint-order: stroke;
  stroke: var(--angle-halo);
  stroke-width: 7px;
  stroke-linejoin: round;
}
.angle-figure__arc--unknown text { fill: var(--angle-unknown); }
.angle-figure__ray-label text { fill: var(--angle-ink); font-style: italic; }
</style>
