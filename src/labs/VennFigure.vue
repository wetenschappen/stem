<script setup>
import { computed } from 'vue'
import { countParts, difference, intersection, union } from './sets.js'

// Venndiagram met een universum-rechthoek en twee overlappende cirkels A en B.
// - Met `sets`: elk getal uit A en B staat in de juiste regio (alleen A, beide, alleen B).
//   Getallen buiten A ∪ B kunnen via `outside` in het universum verschijnen.
// - Met `counts`: de aantallen van de vier regio's staan als labels in de figuur.
// Elke regio krijgt data-region (onlyA, both, onlyB, outside) en een <title>.
const props = defineProps({
  sets: { type: Object, default: null },
  outside: { type: Array, default: () => [] },
  counts: { type: Object, default: null },
  description: { type: String, default: '' },
  highlight: { type: [Number, String], default: null },
})

const width = 440
const height = 320
const circleA = { cx: 170, cy: 175, r: 100 }
const circleB = { cx: 270, cy: 175, r: 100 }

const regionLabels = {
  onlyA: 'alleen A',
  both: 'A en B',
  onlyB: 'alleen B',
  outside: 'buiten A en B',
}

const setRegions = computed(() => {
  const a = props.sets?.A
  const b = props.sets?.B
  const allA = Array.isArray(a) ? a.filter(value => typeof value === 'number' && Number.isFinite(value)) : []
  const allB = Array.isArray(b) ? b.filter(value => typeof value === 'number' && Number.isFinite(value)) : []
  const members = new Set(union(allA, allB))
  const outside = (Array.isArray(props.outside) ? props.outside : [])
    .filter(value => typeof value === 'number' && Number.isFinite(value) && !members.has(value))
  return {
    onlyA: difference(allA, allB),
    both: intersection(allA, allB),
    onlyB: difference(allB, allA),
    outside: [...new Set(outside)].sort((x, y) => x - y),
  }
})

const countRegions = computed(() => {
  if (!props.counts) return null
  return countParts({ counts: props.counts })
})

function layout(items, { cx, cy, perRow, dx, dy }) {
  const rows = Math.max(1, Math.ceil(items.length / perRow))
  return items.map((value, index) => {
    const row = Math.floor(index / perRow)
    const column = index % perRow
    const inRow = Math.min(perRow, items.length - row * perRow)
    const x = cx + (column - (inRow - 1) / 2) * dx
    const y = cy + (row - (rows - 1) / 2) * dy
    return { value, x, y, region: null }
  })
}

const setItems = computed(() => {
  const regions = setRegions.value
  const zones = {
    onlyA: { cx: 118, cy: 205, perRow: 2, dx: 34, dy: 36 },
    both: { cx: 220, cy: 205, perRow: 2, dx: 32, dy: 36 },
    onlyB: { cx: 322, cy: 205, perRow: 2, dx: 34, dy: 36 },
    outside: { cx: 220, cy: 42, perRow: 6, dx: 50, dy: 24 },
  }
  return ['onlyA', 'both', 'onlyB', 'outside'].flatMap(region =>
    layout(regions[region], zones[region]).map(item => ({ ...item, region })))
})

const countItems = computed(() => {
  const regions = countRegions.value
  if (!regions) return []
  const zones = {
    onlyA: { cx: 118, cy: 192, captionY: 218 },
    both: { cx: 220, cy: 192, captionY: 218 },
    onlyB: { cx: 322, cy: 192, captionY: 218 },
    outside: { cx: 220, cy: 38, captionY: 62 },
  }
  return [
    { region: 'onlyA', value: regions.onlyA, ...zones.onlyA, caption: 'alleen A' },
    { region: 'both', value: regions.both, ...zones.both, caption: 'A en B' },
    { region: 'onlyB', value: regions.onlyB, ...zones.onlyB, caption: 'alleen B' },
    { region: 'outside', value: regions.outside, ...zones.outside, caption: 'buiten' },
  ]
})

const accessibleDescription = computed(() => {
  if (props.description) return props.description
  if (countRegions.value) {
    const regions = countRegions.value
    return `Venndiagram met twee verzamelingen A en B. Alleen in A: ${regions.onlyA}; in A en B: ${regions.both}; alleen in B: ${regions.onlyB}; buiten A en B: ${regions.outside}.`
  }
  const regions = setRegions.value
  const show = (region, values) => (values.length ? `${regionLabels[region]}: ${values.join(', ')}` : `${regionLabels[region]}: geen`)
  return `Venndiagram met de verzamelingen A = {${regions.onlyA.concat(regions.both).sort((x, y) => x - y).join(', ')}} en B = {${regions.both.concat(regions.onlyB).sort((x, y) => x - y).join(', ')}}. ${show('onlyA', regions.onlyA)}. ${show('both', regions.both)}. ${show('onlyB', regions.onlyB)}.${regions.outside.length ? ` ${show('outside', regions.outside)}.` : ''}`
})

const isHighlight = value => props.highlight !== null && String(value) === String(props.highlight)
</script>

<template>
  <figure class="venn-figure">
    <svg :viewBox="`0 0 ${width} ${height}`" role="img" :aria-label="accessibleDescription">
      <rect class="venn-figure__universe" x="10" y="10" width="420" height="300" rx="6" />
      <circle class="venn-figure__circle venn-figure__circle--a" :cx="circleA.cx" :cy="circleA.cy" :r="circleA.r" />
      <circle class="venn-figure__circle venn-figure__circle--b" :cx="circleB.cx" :cy="circleB.cy" :r="circleB.r" />
      <g class="venn-figure__set-label venn-figure__set-label--a" aria-hidden="true">
        <text x="112" y="120">A</text>
      </g>
      <g class="venn-figure__set-label venn-figure__set-label--b" aria-hidden="true">
        <text x="328" y="120">B</text>
      </g>

      <template v-if="countRegions">
        <g v-for="item in countItems" :key="`count-${item.region}`" class="venn-figure__count"
          :class="`venn-figure__count--${item.region}`" :data-region="item.region" :data-count="item.value"
          :aria-label="`${regionLabels[item.region]}: ${item.value}`">
          <title>{{ regionLabels[item.region] }}: {{ item.value }}</title>
          <text :x="item.cx" :y="item.cy" text-anchor="middle" dominant-baseline="central">{{ item.value }}</text>
          <text class="venn-figure__caption" :x="item.cx" :y="item.captionY" text-anchor="middle" dominant-baseline="central">{{ item.caption }}</text>
        </g>
      </template>
      <template v-else>
        <g v-for="item in setItems" :key="`${item.region}-${item.value}`" class="venn-figure__item"
          :class="{ 'venn-figure__item--highlight': isHighlight(item.value) }"
          :data-region="item.region" :data-value="item.value"
          :aria-label="`${item.value} in ${regionLabels[item.region]}`">
          <title>{{ item.value }} in {{ regionLabels[item.region] }}</title>
          <text :x="item.x" :y="item.y" text-anchor="middle" dominant-baseline="central">{{ item.value }}</text>
        </g>
      </template>
    </svg>
  </figure>
</template>

<style scoped>
.venn-figure {
  --venn-ink: var(--color-ink);
  --venn-halo: var(--abc-sheet, var(--color-panel));
  min-width: 0;
  width: 100%;
  margin: 0;
}
.venn-figure svg { display: block; width: 100%; height: auto; }
.venn-figure__universe {
  fill: var(--color-panel);
  stroke: var(--venn-ink);
  stroke-width: 2.5;
}
.venn-figure__circle { stroke-width: 3; }
.venn-figure__circle--a {
  fill: var(--color-digital-soft);
  fill-opacity: .55;
  stroke: var(--color-digital);
}
.venn-figure__circle--b {
  fill: var(--color-presentation-soft);
  fill-opacity: .5;
  stroke: var(--color-presentation);
}
.venn-figure svg text {
  fill: var(--venn-ink);
  font-family: inherit;
  font-size: 24px;
  font-weight: 750;
  paint-order: stroke;
  stroke: var(--venn-halo);
  stroke-width: 5px;
  stroke-linejoin: round;
}
.venn-figure__set-label text { font-size: 27px; font-weight: 800; }
.venn-figure__set-label--a text { fill: var(--color-digital); }
.venn-figure__set-label--b text { fill: var(--color-presentation); }
.venn-figure__item--highlight text { fill: var(--color-presentation); }
.venn-figure__count text { font-size: 32px; font-weight: 800; }
.venn-figure__count .venn-figure__caption {
  fill: var(--venn-ink);
  font-size: 14px;
  font-weight: 650;
  stroke-width: 3px;
}
</style>
