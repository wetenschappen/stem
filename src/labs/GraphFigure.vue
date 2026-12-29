<script setup>
import { computed } from 'vue'
import { describeGraph, normalizeGraph } from './graph.js'
import { formatDecimal } from './plot.js'

// Tekent een graaf met knopen op vaste posities (x 0..10, y 0..8, y naar
// boven zoals in een assenstelsel) en bogen als lijnen. Dezelfde figuur wordt
// gebruikt in het lab, de instap, de presentatie en het exitticket.
const props = defineProps({
  graph: { type: Object, required: true },
  description: { type: String, default: '' },
})

const width = 560
const height = 440
const padX = 40
const padY = 40
const innerWidth = 480
const innerHeight = 360
const nodeRadius = 22
const xRange = 10
const yRange = 8

const normalized = computed(() => normalizeGraph(props.graph))

const toSvgX = x => padX + (x / xRange) * innerWidth
const toSvgY = y => padY + ((yRange - y) / yRange) * innerHeight

const nodes = computed(() => normalized.value.nodes.map(node => ({
  ...node,
  cx: toSvgX(node.x),
  cy: toSvgY(node.y),
})))

const nodeById = computed(() => new Map(nodes.value.map(node => [node.id, node])))

const edges = computed(() => normalized.value.edges.map(edge => {
  const from = nodeById.value.get(edge.from)
  const to = nodeById.value.get(edge.to)
  return {
    ...edge,
    key: `${edge.from}-${edge.to}`,
    x1: from.cx,
    y1: from.cy,
    x2: to.cx,
    y2: to.cy,
    midX: (from.cx + to.cx) / 2,
    midY: (from.cy + to.cy) / 2,
  }
}))

const hasRawWeights = computed(() => {
  const raw = props.graph?.edges
  if (!Array.isArray(raw)) return false
  return raw.some(edge => Array.isArray(edge)
    ? edge.length >= 3 && edge[2] !== undefined && edge[2] !== null
    : Boolean(edge && typeof edge === 'object' && edge.weight !== undefined && edge.weight !== null))
})

const showWeights = computed(() => {
  const weighted = props.graph?.weighted
  if (weighted === true) return true
  if (weighted === false) return false
  return hasRawWeights.value
})

const accessibleDescription = computed(() => props.description
  || props.graph?.description
  || describeGraph(props.graph))
</script>

<template>
  <figure class="graph-figure">
    <svg :viewBox="`0 0 ${width} ${height}`" role="img" :aria-label="accessibleDescription">
      <g class="graph-figure__edges" aria-hidden="true">
        <g v-for="edge in edges" :key="edge.key" class="graph-figure__edge"
          :data-edge="edge.key" :data-from="edge.from" :data-to="edge.to" :data-weight="edge.weight">
          <line :x1="edge.x1" :y1="edge.y1" :x2="edge.x2" :y2="edge.y2" />
          <text v-if="showWeights" :x="edge.midX" :y="edge.midY"
            text-anchor="middle" dominant-baseline="central">{{ formatDecimal(edge.weight) }}</text>
        </g>
      </g>
      <g class="graph-figure__nodes" aria-hidden="true">
        <g v-for="node in nodes" :key="node.id" class="graph-figure__node"
          :data-node="node.id" :data-x="node.x" :data-y="node.y">
          <circle :cx="node.cx" :cy="node.cy" :r="nodeRadius" />
          <text :x="node.cx" :y="node.cy" text-anchor="middle" dominant-baseline="central">{{ node.label }}</text>
        </g>
      </g>
    </svg>
    <figcaption v-if="graph.caption" class="graph-figure__caption">{{ graph.caption }}</figcaption>
  </figure>
</template>

<style scoped>
.graph-figure {
  --graph-ink: var(--color-ink);
  --graph-node: var(--color-digital);
  --graph-edge: var(--color-ink);
  --graph-halo: var(--abc-sheet, var(--color-panel));
  display: grid;
  gap: 4px;
  min-width: 0;
  width: 100%;
  margin: 0;
}
.graph-figure svg {
  display: block;
  width: 100%;
  height: auto;
}
.graph-figure__edge line {
  stroke: var(--graph-edge);
  stroke-width: 3.5;
  stroke-linecap: round;
}
.graph-figure__edge text {
  fill: var(--graph-ink);
  font-size: 20px;
  font-weight: 800;
  paint-order: stroke;
  stroke: var(--graph-halo);
  stroke-width: 8px;
  stroke-linejoin: round;
}
.graph-figure__node circle {
  fill: var(--color-panel);
  stroke: var(--graph-node);
  stroke-width: 3.5;
}
.graph-figure__node text {
  fill: var(--graph-ink);
  font-size: 25px;
  font-weight: 800;
}
.graph-figure__caption {
  color: var(--graph-ink);
  font-size: clamp(13px, 1.2vw, 18px);
  font-weight: 600;
  line-height: 1.2;
  text-align: center;
}
</style>
