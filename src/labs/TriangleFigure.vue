<script setup>
import { computed, ref, useId } from 'vue'
import { pointDirections, transformPoint } from './transformations.js'

const props = defineProps({
  grid: { type: Array, required: true },
  points: { type: Array, required: true },
  rule: { type: Object, required: true },
  description: { type: String, required: true },
  showImage: { type: Boolean, default: true },
  showGuide: { type: Boolean, default: false },
  movable: { type: Boolean, default: false },
})
const emit = defineEmits(['move'])
const stage = ref(null)
const arrowId = `${useId()}-vector`
const unit = 36
const padX = 25
const padY = 22
const width = computed(() => props.grid[0] * unit + padX * 2)
const height = computed(() => props.grid[1] * unit + padY * 2)
const X = value => padX + value * unit
const Y = value => height.value - padY - value * unit
const plot = ([x, y]) => [X(x), Y(y)]
const name = (i, image) => `${'ABC'[i]}${image ? '′' : ''}`
const shapes = computed(() => [
  { id: 'original', points: props.points },
  ...(props.showImage ? [{ id: 'image', points: props.points.map(p => transformPoint(p, props.rule)) }] : []),
].map(({ id, points }) => {
  const [a, b, c] = points.map(plot)
  const center = [(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3]
  return {
    id,
    polygon: [a, b, c].map(p => p.join(',')).join(' '),
    vertices: [a, b, c].map(([x, y], i) => {
      const dx = x - center[0], dy = y - center[1]
      const length = Math.hypot(dx, dy) || 1
      const labelX = Math.min(width.value - 20, Math.max(20, x + 30 * dx / length))
      const labelY = Math.min(height.value - 16, Math.max(16, y + 30 * dy / length))
      return { x, y, labelX, labelY, name: name(i, id === 'image'), coordinates: points[i].join(',') }
    }),
  }
}))
const axis = computed(() => {
  if (props.rule.kind !== 'reflection') return null
  return props.rule.axis === 'vertical'
    ? { x1: X(props.rule.at), x2: X(props.rule.at), y1: padY, y2: height.value - padY, lx: X(props.rule.at) + 10, ly: padY - 5 }
    : { x1: padX, x2: width.value - padX, y1: Y(props.rule.at), y2: Y(props.rule.at), lx: padX - 16, ly: Y(props.rule.at) - 6 }
})
const center = computed(() => {
  const point = props.rule.center
  if (!Array.isArray(point) || point.length !== 2) return null
  const [x, y] = plot(point)
  return { x, y, labelX: Math.max(18, x - 16), labelY: Math.min(height.value - 14, y - 18) }
})
const position = computed(() => {
  const [x, y] = plot(props.points[0])
  return { '--handle-x': `${x / width.value * 100}%`, '--handle-y': `${y / height.value * 100}%` }
})
const guide = computed(() => {
  const [x1, y1] = plot(props.points[0])
  const [x2, y2] = plot(transformPoint(props.points[0], props.rule))
  if (props.rule.kind === 'translation') {
    // Laat de pijlpunt net vóór de open cirkel van A′ eindigen.
    const scale = 9 / Math.hypot(x2 - x1, y2 - y1)
    return { x1, y1, x2: x2 - (x2 - x1) * scale, y2: y2 - (y2 - y1) * scale }
  }
  if (props.rule.kind === 'rotation') {
    const [cx, cy] = props.rule.center
    const [ax, ay] = props.points[0]
    const radius = Math.hypot(ax - cx, ay - cy)
    const start = Math.atan2(ay - cy, ax - cx) * 180 / Math.PI
    const samples = Math.max(8, Math.ceil(Math.abs(props.rule.angle) / 6))
    const path = Array.from({ length: samples + 1 }, (_, step) => {
      const radians = (start + (props.rule.angle * step) / samples) * Math.PI / 180
      return plot([cx + radius * Math.cos(radians), cy + radius * Math.sin(radians)])
    }).map(([x, y], step) => `${step ? 'L' : 'M'} ${x} ${y}`).join(' ')
    return { path }
  }
  return { x1, y1, x2, y2 }
})
let drag = null
function startDrag(event) {
  if (!event.isPrimary || event.button !== 0 || !stage.value) return
  const bounds = stage.value.getBoundingClientRect()
  if (!bounds.width || !bounds.height) return
  drag = {
    id: event.pointerId, x: event.clientX, y: event.clientY, point: [...props.points[0]],
    scaleX: width.value / bounds.width / unit, scaleY: height.value / bounds.height / unit,
  }
  event.currentTarget.setPointerCapture(event.pointerId)
}
function moveDrag(event) {
  if (drag?.id !== event.pointerId) return
  emit('move', [drag.point[0] + (event.clientX - drag.x) * drag.scaleX, drag.point[1] - (event.clientY - drag.y) * drag.scaleY])
}
function endDrag(event) {
  if (drag?.id === event.pointerId) drag = null
}
function moveWithKey(event) {
  const direction = pointDirections.find(item => item.key === event.key)
  if (!direction) return
  event.preventDefault()
  emit('move', props.points[0].map((value, i) => value + direction.offset[i]))
}
</script>

<template>
  <figure class="triangle-figure">
    <div ref="stage" class="triangle-figure__stage">
      <svg :viewBox="`0 0 ${width} ${height}`" role="img" :aria-label="description">
        <defs v-if="showGuide && rule.kind === 'translation'">
          <marker :id="arrowId" markerWidth="16" markerHeight="14" refX="15" refY="7" orient="auto" markerUnits="userSpaceOnUse">
            <path d="M1 1 L15 7 L1 13Z" class="triangle-figure__arrow" />
          </marker>
        </defs>
        <g class="triangle-figure__grid" aria-hidden="true">
          <line v-for="col in grid[0] + 1" :key="`x${col}`" :x1="X(col - 1)" :x2="X(col - 1)" :y1="padY" :y2="height - padY" />
          <line v-for="row in grid[1] + 1" :key="`y${row}`" :x1="padX" :x2="width - padX" :y1="Y(row - 1)" :y2="Y(row - 1)" />
        </g>
        <g v-if="axis" class="triangle-figure__axis" aria-hidden="true">
          <line :x1="axis.x1" :x2="axis.x2" :y1="axis.y1" :y2="axis.y2" />
          <text :x="axis.lx" :y="axis.ly" dominant-baseline="central">s</text>
        </g>
        <g v-if="center" class="triangle-figure__center" aria-hidden="true">
          <circle :cx="center.x" :cy="center.y" r="5" />
          <text :x="center.labelX" :y="center.labelY" text-anchor="middle" dominant-baseline="central">M</text>
        </g>
        <template v-if="showGuide && showImage">
          <path v-if="guide.path" class="triangle-figure__guide triangle-figure__guide--rotation"
            :d="guide.path" aria-hidden="true" />
          <line v-else class="triangle-figure__guide" :class="`triangle-figure__guide--${rule.kind}`"
            :x1="guide.x1" :y1="guide.y1" :x2="guide.x2" :y2="guide.y2"
            :marker-end="rule.kind === 'translation' ? `url(#${arrowId})` : undefined" aria-hidden="true" />
        </template>
        <g v-for="shape in shapes" :key="shape.id" :class="['triangle-figure__shape', `triangle-figure__shape--${shape.id}`]" aria-hidden="true">
          <polygon :points="shape.polygon" />
          <g v-for="vertex in shape.vertices" :key="vertex.name">
            <circle v-if="movable && vertex.name === 'A'" class="triangle-figure__movable" :cx="vertex.x" :cy="vertex.y" r="10" />
            <circle :cx="vertex.x" :cy="vertex.y" r="5" :data-vertex="vertex.name" :data-coordinates="vertex.coordinates" />
            <text :x="vertex.labelX" :y="vertex.labelY" text-anchor="middle" dominant-baseline="central">{{ vertex.name }}</text>
          </g>
        </g>
      </svg>
      <button v-if="movable" type="button" class="triangle-figure__handle" :style="position"
        aria-label="Verplaats punt A met de pijltoetsen" @keydown="moveWithKey"
        @pointerdown="startDrag" @pointermove="moveDrag" @pointerup="endDrag"
        @pointercancel="endDrag" @lostpointercapture="endDrag" />
    </div>
  </figure>
</template>

<style scoped>
.triangle-figure {
  --geometry-ink: var(--color-ink);
  --geometry-original: var(--color-digital);
  --geometry-image: #584081;
  --geometry-halo: var(--abc-sheet, var(--color-panel));
  min-width: 0;
  width: 100%;
  margin: 0;
}
.triangle-figure__stage { position: relative; }
.triangle-figure svg { display: block; width: 100%; height: auto; color: var(--geometry-ink); }
.triangle-figure__grid line { stroke: currentColor; stroke-opacity: .22; stroke-width: 1.15; }
.triangle-figure__axis line { stroke: currentColor; stroke-width: 3; }
.triangle-figure__axis text { fill: currentColor; font-style: italic; }
.triangle-figure__center circle { fill: currentColor; }
.triangle-figure__center text { font-style: italic; }
.triangle-figure__guide { fill: none; stroke: currentColor; stroke-width: 2; stroke-dasharray: 4 5; }
.triangle-figure__guide--translation { stroke-dasharray: none; }
.triangle-figure__arrow { fill: var(--geometry-ink); }
.triangle-figure__shape--original { color: var(--geometry-original); }
.triangle-figure__shape--image { color: var(--geometry-image); }
.triangle-figure__shape polygon { fill: currentColor; fill-opacity: .09; stroke: currentColor; stroke-width: 3; stroke-linejoin: round; }
.triangle-figure__shape--image polygon { stroke-dasharray: 8 4; }
.triangle-figure__shape circle { fill: currentColor; }
.triangle-figure__shape .triangle-figure__movable { fill: var(--geometry-halo); stroke: currentColor; stroke-width: 2; }
.triangle-figure__shape--image circle { fill: var(--geometry-halo); stroke: currentColor; stroke-width: 2; }
.triangle-figure svg text {
  fill: var(--geometry-ink);
  font-size: 24px;
  font-weight: 750;
  paint-order: stroke;
  stroke: var(--geometry-halo);
  stroke-width: 5px;
  stroke-linejoin: round;
}
.triangle-figure__handle {
  position: absolute;
  left: clamp(22px, var(--handle-x), calc(100% - 22px));
  top: clamp(22px, var(--handle-y), calc(100% - 22px));
  width: 44px;
  height: 44px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: transparent;
  transform: translate(-50%, -50%);
  cursor: grab;
}
.triangle-figure__handle:active { cursor: grabbing; }
.triangle-figure__handle:hover { box-shadow: inset 0 0 0 2px var(--geometry-original); }
.triangle-figure__stage .triangle-figure__handle:focus-visible { outline: 3px solid var(--geometry-ink); outline-offset: -5px; }
</style>
