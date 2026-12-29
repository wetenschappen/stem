<script setup>
import { computed } from 'vue'
import MathText from '../guided/MathText.vue'

// Tekent de vijf figuren van het meetkundelab:
// - polygon: veelhoek op een rooster 0..10 bij 0..8 (y naar boven);
// - solid: kubus, balk, piramide, bol, kegel of cilinder;
// - circle: cirkel met middelpunt O, punten, lijnstukken, hoeken en raaklijn;
// - parallel-lines: twee evenwijdige rechten met een snijlijn;
// - congruence: twee driehoeken naast elkaar.
// Dezelfde figuur wordt gebruikt in het lab en, zodra een scherm dat ondersteunt,
// ook daarbuiten.
const props = defineProps({
  figure: { type: Object, required: true },
})

const round = value => Math.round(value * 100) / 100

function unitVector([x, y]) {
  const length = Math.hypot(x, y)
  return length > 1e-9 ? [x / length, y / length] : [0, 0]
}

function centroidOf(points) {
  if (!points.length) return [0, 0]
  const sum = points.reduce((acc, [x, y]) => [acc[0] + x, acc[1] + y], [0, 0])
  return [sum[0] / points.length, sum[1] / points.length]
}

function outward(centroid, [x, y]) {
  const vector = unitVector([x - centroid[0], y - centroid[1]])
  return vector[0] === 0 && vector[1] === 0 ? [0, -1] : vector
}

function polarPoint(center, radius, degrees) {
  const radians = degrees * Math.PI / 180
  return [center[0] + radius * Math.cos(radians), center[1] - radius * Math.sin(radians)]
}

// Gedeelde label- en hoekplaatsing voor een gesloten veelhoek (polygon en de
// twee driehoeken van congruence).
function labelLayout(points, options = {}) {
  const count = points.length
  if (!count) return { vertices: [], sides: [], rightAngles: [], angles: [] }
  const centroid = centroidOf(points)
  const vertices = (options.vertexLabels ?? []).map((label, index) => {
    const [x, y] = points[index] ?? [0, 0]
    const [dx, dy] = outward(centroid, [x, y])
    return { index, label, x: round(x + dx * 21), y: round(y + dy * 21) }
  })
  const sides = (options.sideLabels ?? []).map((label, index) => {
    const [x1, y1] = points[index]
    const [x2, y2] = points[(index + 1) % count]
    const mid = [(x1 + x2) / 2, (y1 + y2) / 2]
    const [dx, dy] = outward(centroid, mid)
    return { index, label, x: round(mid[0] + dx * 20), y: round(mid[1] + dy * 20) }
  })
  const rightAngles = (options.rightAngles ?? []).map(index => {
    const [vx, vy] = points[index]
    const prev = points[(index - 1 + count) % count]
    const next = points[(index + 1) % count]
    const u1 = unitVector([prev[0] - vx, prev[1] - vy])
    const u2 = unitVector([next[0] - vx, next[1] - vy])
    const size = 15
    const corners = [
      [vx + u1[0] * size, vy + u1[1] * size],
      [vx + u1[0] * size + u2[0] * size, vy + u1[1] * size + u2[1] * size],
      [vx + u2[0] * size, vy + u2[1] * size],
    ]
    return { index, points: corners.map(([x, y]) => `${round(x)},${round(y)}`).join(' ') }
  })
  const rightSet = new Set(options.rightAngles ?? [])
  const angles = (options.angleLabels ?? []).map((item, order) => {
    const index = item.at
    const [vx, vy] = points[index]
    const prev = points[(index - 1 + count) % count]
    const next = points[(index + 1) % count]
    const u1 = unitVector([prev[0] - vx, prev[1] - vy])
    const u2 = unitVector([next[0] - vx, next[1] - vy])
    let bisector = [u1[0] + u2[0], u1[1] + u2[1]]
    const bisectorLength = Math.hypot(bisector[0], bisector[1])
    bisector = bisectorLength > 1e-6
      ? [bisector[0] / bisectorLength, bisector[1] / bisectorLength]
      : [-u1[1], u1[0]]
    const dot = Math.max(-1, Math.min(1, u1[0] * u2[0] + u1[1] * u2[1]))
    const degrees = Math.acos(dot) * 180 / Math.PI
    const labelRadius = degrees < 45 ? 54 : degrees < 75 ? 43 : 36
    const start = Math.atan2(u1[1], u1[0])
    const end = Math.atan2(u2[1], u2[0])
    let delta = end - start
    while (delta > Math.PI) delta -= 2 * Math.PI
    while (delta <= -Math.PI) delta += 2 * Math.PI
    const arcRadius = 23
    const samples = 10
    const path = Array.from({ length: samples + 1 }, (_, step) => {
      const angle = start + delta * step / samples
      return `${step ? 'L' : 'M'} ${round(vx + arcRadius * Math.cos(angle))} ${round(vy + arcRadius * Math.sin(angle))}`
    }).join(' ')
    const text = String(item.text ?? '')
    return {
      order,
      index,
      label: text,
      unknown: text.includes('?'),
      arc: rightSet.has(index) ? '' : path,
      x: round(vx + bisector[0] * labelRadius),
      y: round(vy + bisector[1] * labelRadius),
    }
  })
  return { vertices, sides, rightAngles, angles }
}

// ---------- polygon ----------
const POLYGON_WIDTH = 560
const POLYGON_HEIGHT = 470
const GRID = { left: 30, top: 30, size: 50, columns: 10, rows: 8 }
const gridX = value => GRID.left + value * GRID.size
const gridY = value => GRID.top + (GRID.rows - value) * GRID.size

const polygon = computed(() => {
  const figure = props.figure
  const points = (figure.vertices ?? []).map(([x, y]) => [gridX(x), gridY(y)])
  const layout = labelLayout(points, figure)
  const ticks = []
  ;(figure.equalSides ?? []).forEach((group, groupIndex) => {
    const count = Math.min(3, groupIndex + 1)
    group.forEach(side => {
      const [x1, y1] = points[side]
      const [x2, y2] = points[(side + 1) % points.length]
      const [ux, uy] = unitVector([x2 - x1, y2 - y1])
      if (!ux && !uy) return
      const nx = -uy
      const ny = ux
      const mid = [(x1 + x2) / 2, (y1 + y2) / 2]
      for (let k = 0; k < count; k++) {
        const shift = (k - (count - 1) / 2) * 9
        const cx = mid[0] + ux * shift
        const cy = mid[1] + uy * shift
        ticks.push({
          key: `${groupIndex}-${side}-${k}`,
          x1: round(cx - nx * 8), y1: round(cy - ny * 8),
          x2: round(cx + nx * 8), y2: round(cy + ny * 8),
        })
      }
    })
  })
  const arrows = []
  ;(figure.parallelSides ?? []).forEach((group, groupIndex) => {
    const count = Math.min(3, groupIndex + 1)
    group.forEach(side => {
      const [x1, y1] = points[side]
      const [x2, y2] = points[(side + 1) % points.length]
      const [ux, uy] = unitVector([x2 - x1, y2 - y1])
      if (!ux && !uy) return
      const nx = -uy
      const ny = ux
      const mid = [(x1 + x2) / 2, (y1 + y2) / 2]
      for (let k = 0; k < count; k++) {
        const shift = (k - (count - 1) / 2) * 13
        const cx = mid[0] + ux * shift
        const cy = mid[1] + uy * shift
        const tip = [cx + ux * 7, cy + uy * 7]
        const left = [cx - ux * 4 + nx * 6, cy - uy * 4 + ny * 6]
        const right = [cx - ux * 4 - nx * 6, cy - uy * 4 - ny * 6]
        arrows.push({
          key: `${groupIndex}-${side}-${k}`,
          points: [tip, left, right].map(([x, y]) => `${round(x)},${round(y)}`).join(' '),
        })
      }
    })
  })
  return {
    points,
    pointString: points.map(([x, y]) => `${round(x)},${round(y)}`).join(' '),
    ...layout,
    ticks,
    arrows,
  }
})

// ---------- solid ----------
const SOLID_WIDTH = 360
const SOLID_HEIGHT = 300

const solidModel = computed(() => {
  const shape = props.figure.shape
  if (shape === 'cube') {
    const points = [[95, 225], [235, 225], [285, 185], [145, 185], [95, 85], [235, 85], [285, 45], [145, 45]]
    return {
      points,
      visible: [[0, 1], [1, 2], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6]],
      hidden: [[2, 3], [3, 0], [3, 7]],
      faces: [[0, 1, 5, 4], [1, 2, 6, 5], [4, 5, 6, 7]].map(face =>
        face.map(index => points[index].join(',')).join(' ')),
    }
  }
  if (shape === 'cuboid') {
    const points = [[70, 225], [245, 225], [290, 190], [115, 190], [70, 145], [245, 145], [290, 110], [115, 110]]
    return {
      points,
      visible: [[0, 1], [1, 2], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6]],
      hidden: [[2, 3], [3, 0], [3, 7]],
      faces: [[0, 1, 5, 4], [1, 2, 6, 5], [4, 5, 6, 7]].map(face =>
        face.map(index => points[index].join(',')).join(' ')),
    }
  }
  if (shape === 'pyramid') {
    const points = [[90, 225], [245, 225], [295, 185], [140, 185], [190, 65]]
    return {
      points,
      visible: [[0, 1], [1, 2], [4, 0], [4, 1], [4, 2]],
      hidden: [[2, 3], [3, 0], [4, 3]],
      faces: [[0, 1, 4], [1, 2, 4]].map(face =>
        face.map(index => points[index].join(',')).join(' ')),
    }
  }
  return null
})

const solidLabelList = computed(() => {
  const figure = props.figure
  const labels = figure.labels ?? []
  const model = solidModel.value
  if (model) {
    if (figure.shape === 'pyramid') {
      if (!labels.length) return []
      const [x, y] = model.points[4]
      const [dx, dy] = outward([190, 170], [x, y])
      return [{ index: 0, label: labels[0], x: round(x + dx * 20), y: round(y + dy * 20) }]
    }
    const center = [190, 140]
    return labels.slice(0, 8).map((label, index) => {
      const [x, y] = model.points[index]
      if (index === 3) return { index, label, x: round(x - 26), y: round(y) }
      const [dx, dy] = outward(center, [x, y])
      return { index, label, x: round(x + dx * 20), y: round(y + dy * 20) }
    })
  }
  if (!labels.length) return []
  const anchor = figure.shape === 'cone' ? [180, 55] : figure.shape === 'cylinder' ? [180, 85] : [180, 44]
  return [{ index: 0, label: labels[0], x: anchor[0], y: anchor[1] - 24 }]
})

const solidDimensions = computed(() => {
  const figure = props.figure
  if (!figure.dimensions) return []
  const names = { length: 'lengte', width: 'breedte', height: 'hoogte' }
  const fmt = value => String(value).replace('.', ',')
  return Object.entries(figure.dimensions).map(([key, value], index) => {
    const text = `${names[key] ?? key} = ${fmt(value)}`
    if (solidModel.value && figure.shape !== 'pyramid') {
      const spots = {
        length: { x: 160, y: 252, anchor: 'middle' },
        width: { x: 338, y: 232, anchor: 'end' },
        height: { x: 8, y: 150, anchor: 'start' },
      }
      const spot = spots[key] ?? { x: 20 + index * 100, y: 286, anchor: 'start' }
      return { key, text, ...spot }
    }
    return { key, text, x: 20 + index * 110, y: 286, anchor: 'start' }
  })
})

// ---------- circle ----------
const CIRCLE_WIDTH = 400
const CIRCLE_HEIGHT = 360
const CIRCLE_CENTER = [200, 180]
const CIRCLE_RADIUS = 120

const circle = computed(() => {
  const figure = props.figure
  const points = (figure.points ?? []).map(point => {
    const [x, y] = polarPoint(CIRCLE_CENTER, CIRCLE_RADIUS, point.angle)
    const [labelX, labelY] = polarPoint(CIRCLE_CENTER, CIRCLE_RADIUS + 22, point.angle)
    return {
      label: point.label, angle: point.angle,
      x: round(x), y: round(y), labelX: round(labelX), labelY: round(labelY),
    }
  })
  const lookup = new Map(points.map(point => [point.label, point]))
  const resolve = name => name === 'O'
    ? { x: CIRCLE_CENTER[0], y: CIRCLE_CENTER[1] }
    : lookup.get(name)
  const segments = (figure.segments ?? []).map(([from, to], index) => {
    const a = resolve(from)
    const b = resolve(to)
    if (!a || !b) return null
    return { index, from, to, x1: a.x, y1: a.y, x2: b.x, y2: b.y }
  }).filter(Boolean)
  const angles = (figure.angles ?? []).map((item, index) => {
    const vertex = resolve(item.vertex)
    const from = resolve(item.from)
    const to = resolve(item.to)
    if (!vertex || !from || !to) return null
    const start = Math.atan2(from.y - vertex.y, from.x - vertex.x)
    const end = Math.atan2(to.y - vertex.y, to.x - vertex.x)
    let delta = end - start
    while (delta > Math.PI) delta -= 2 * Math.PI
    while (delta <= -Math.PI) delta += 2 * Math.PI
    const arcRadius = item.vertex === 'O' ? 34 : 28
    const samples = 16
    const path = Array.from({ length: samples + 1 }, (_, step) => {
      const angle = start + delta * step / samples
      return `${step ? 'L' : 'M'} ${round(vertex.x + arcRadius * Math.cos(angle))} ${round(vertex.y + arcRadius * Math.sin(angle))}`
    }).join(' ')
    const mid = start + delta / 2
    const labelRadius = arcRadius + 24
    const text = String(item.label ?? '')
    return {
      index,
      path,
      label: text,
      unknown: text.includes('?'),
      x: round(vertex.x + labelRadius * Math.cos(mid)),
      y: round(vertex.y + labelRadius * Math.sin(mid)),
    }
  }).filter(Boolean)
  const tangent = figure.tangentAt ? (() => {
    const point = lookup.get(figure.tangentAt)
    if (!point) return null
    const [dx, dy] = unitVector([point.x - CIRCLE_CENTER[0], point.y - CIRCLE_CENTER[1]])
    const tx = -dy
    const ty = dx
    return {
      x1: round(point.x - tx * 96), y1: round(point.y - ty * 96),
      x2: round(point.x + tx * 96), y2: round(point.y + ty * 96),
      px: point.x, py: point.y,
      labelX: round(point.x + dx * 18 + tx * 44),
      labelY: round(point.y + dy * 18 + ty * 44),
    }
  })() : null
  return { points, segments, angles, tangent, center: CIRCLE_CENTER, radius: CIRCLE_RADIUS }
})

// ---------- parallel-lines ----------
const PARALLEL_WIDTH = 440
const PARALLEL_HEIGHT = 300
const PARALLEL_TOP_Y = 80
const PARALLEL_BOTTOM_Y = 210
const PARALLEL_LEFT = 30
const PARALLEL_RIGHT = 410
// De snijlijn loopt van rechtsonder naar linksboven, zodat de hoek linksboven
// van het bovenste snijpunt de scherpe hoek is en rechtsboven de stompe.
const TRANSVERSAL_BOTTOM = [330, 265]
const TRANSVERSAL_TOP = [70, 25]
const TRANSVERSAL = [TRANSVERSAL_BOTTOM, TRANSVERSAL_TOP]

function intersectionWithY([[x1, y1], [x2, y2]], y) {
  const t = (y - y1) / (y2 - y1)
  return [x1 + t * (x2 - x1), y]
}

function arcBetween(vertex, radius, startDegrees, endDegrees) {
  const samples = 12
  return Array.from({ length: samples + 1 }, (_, step) => {
    const degrees = startDegrees + (endDegrees - startDegrees) * step / samples
    const [x, y] = polarPoint(vertex, radius, degrees)
    return `${step ? 'L' : 'M'} ${round(x)} ${round(y)}`
  }).join(' ')
}

const parallel = computed(() => {
  // Richting van het onderste naar het bovenste punt, in wiskundegraden
  // (tegenwijzerzin, 0° = naar rechts).
  const tau = Math.atan2(TRANSVERSAL_BOTTOM[1] - TRANSVERSAL_TOP[1],
    TRANSVERSAL_TOP[0] - TRANSVERSAL_BOTTOM[0]) * 180 / Math.PI
  const top = intersectionWithY(TRANSVERSAL, PARALLEL_TOP_Y)
  const bottom = intersectionWithY(TRANSVERSAL, PARALLEL_BOTTOM_Y)
  const given = props.figure.angles ?? {}
  const wedges = [
    { id: 'aboveRight', start: 0, end: tau },
    { id: 'aboveLeft', start: tau, end: 180 },
    { id: 'belowLeft', start: 180, end: 180 + tau },
    { id: 'belowRight', start: 180 + tau, end: 360 },
  ]
  const arcKeys = {
    top: { aboveLeft: 'topLeft', aboveRight: 'topRight' },
    bottom: { belowLeft: 'bottomLeft', belowRight: 'bottomRight' },
  }
  const arcs = []
  for (const [corner, point] of [['top', top], ['bottom', bottom]]) {
    for (const wedge of wedges) {
      const labelKey = arcKeys[corner][wedge.id]
      arcs.push({
        key: `${corner}-${wedge.id}`,
        path: arcBetween(point, 22, wedge.start, wedge.end),
        highlight: Boolean(labelKey && given[labelKey]),
      })
    }
  }
  const labelMap = {
    topLeft: { intersection: 'top', wedge: 'aboveLeft' },
    topRight: { intersection: 'top', wedge: 'aboveRight' },
    bottomLeft: { intersection: 'bottom', wedge: 'belowLeft' },
    bottomRight: { intersection: 'bottom', wedge: 'belowRight' },
  }
  const labels = []
  for (const [key, info] of Object.entries(labelMap)) {
    const text = given[key]
    if (text === undefined || text === null || String(text).trim() === '') continue
    const point = info.intersection === 'top' ? top : bottom
    const wedge = wedges.find(item => item.id === info.wedge)
    const mid = ((wedge.start + wedge.end) / 2) * Math.PI / 180
    const span = wedge.end - wedge.start
    const radius = span < 70 ? 62 : 50
    labels.push({
      key, text: String(text), unknown: String(text).includes('?'),
      x: round(point[0] + radius * Math.cos(mid)),
      y: round(point[1] - radius * Math.sin(mid)),
    })
  }
  return { top, bottom, arcs, labels }
})

// ---------- congruence ----------
const CONGRUENCE_WIDTH = 560
const CONGRUENCE_HEIGHT = 320
const CONGRUENCE_SHAPE = [[55, 265], [225, 265], [140, 80]]
const CONGRUENCE_RIGHT_SHAPES = {
  0: [[55, 265], [225, 265], [55, 105]],
  1: [[55, 265], [225, 265], [225, 105]],
  2: [[55, 265], [225, 265], [140, 180]],
}

const congruence = computed(() => (props.figure.triangles ?? []).slice(0, 2).map((triangle, index) => {
  const rightAt = (triangle.rightAngles ?? []).find(at => at >= 0 && at <= 2)
  const base = rightAt === undefined ? CONGRUENCE_SHAPE : CONGRUENCE_RIGHT_SHAPES[rightAt]
  const points = base.map(([x, y]) => [x + index * 280, y])
  return {
    index,
    pointString: points.map(([x, y]) => `${x},${y}`).join(' '),
    ...labelLayout(points, triangle),
  }
}))
</script>

<template>
  <figure class="geometry-figure">
    <svg v-if="figure.type === 'polygon'" class="geometry-figure__svg" :viewBox="`0 0 ${POLYGON_WIDTH} ${POLYGON_HEIGHT}`"
      role="img" :aria-label="figure.description" focusable="false">
      <title>{{ figure.description }}</title>
      <g class="geometry-figure__grid" aria-hidden="true">
        <template v-for="column in GRID.columns + 1" :key="`grid-x-${column}`">
          <line :x1="GRID.left + (column - 1) * GRID.size" :y1="GRID.top"
            :x2="GRID.left + (column - 1) * GRID.size" :y2="GRID.top + GRID.rows * GRID.size" />
        </template>
        <template v-for="row in GRID.rows + 1" :key="`grid-y-${row}`">
          <line :x1="GRID.left" :y1="GRID.top + (row - 1) * GRID.size"
            :x2="GRID.left + GRID.columns * GRID.size" :y2="GRID.top + (row - 1) * GRID.size" />
        </template>
      </g>
      <polygon class="geometry-figure__shape" :points="polygon.pointString" aria-hidden="true" />
      <g class="geometry-figure__marks" aria-hidden="true">
        <line v-for="tick in polygon.ticks" :key="tick.key"
          :x1="tick.x1" :y1="tick.y1" :x2="tick.x2" :y2="tick.y2" />
        <polygon v-for="arrow in polygon.arrows" :key="arrow.key" :points="arrow.points" />
      </g>
      <g class="geometry-figure__angle-arcs" aria-hidden="true">
        <path v-for="angle in polygon.angles" :key="`arc-${angle.order}`"
          :class="{ 'geometry-figure__angle--unknown': angle.unknown }" :d="angle.arc" />
      </g>
      <g class="geometry-figure__right-angles" aria-hidden="true">
        <polyline v-for="mark in polygon.rightAngles" :key="`right-${mark.index}`" :points="mark.points" />
      </g>
      <g class="geometry-figure__labels" aria-hidden="true">
        <text v-for="label in polygon.vertices" :key="`vertex-${label.index}`"
          :x="label.x" :y="label.y" text-anchor="middle" dominant-baseline="central">{{ label.label }}</text>
        <text v-for="label in polygon.sides" :key="`side-${label.index}`" class="geometry-figure__side-label"
          :x="label.x" :y="label.y" text-anchor="middle" dominant-baseline="central">{{ label.label }}</text>
      </g>
      <g class="geometry-figure__angle-labels" aria-hidden="true">
        <text v-for="angle in polygon.angles" :key="`angle-${angle.order}`"
          :class="{ 'geometry-figure__angle--unknown': angle.unknown }"
          :x="angle.x" :y="angle.y" text-anchor="middle" dominant-baseline="central">{{ angle.label }}</text>
      </g>
    </svg>

    <svg v-else-if="figure.type === 'solid'" class="geometry-figure__svg"
      :viewBox="`0 0 ${SOLID_WIDTH} ${SOLID_HEIGHT}`" role="img" :aria-label="figure.description" focusable="false">
      <title>{{ figure.description }}</title>
      <template v-if="solidModel">
        <g class="geometry-figure__faces" aria-hidden="true">
          <polygon v-for="(face, index) in solidModel.faces" :key="`face-${index}`" :points="face" />
        </g>
        <g class="geometry-figure__edges" aria-hidden="true">
          <line v-for="(edge, index) in solidModel.hidden" :key="`hidden-${index}`"
            class="geometry-figure__edge geometry-figure__edge--hidden"
            :x1="solidModel.points[edge[0]][0]" :y1="solidModel.points[edge[0]][1]"
            :x2="solidModel.points[edge[1]][0]" :y2="solidModel.points[edge[1]][1]" />
          <line v-for="(edge, index) in solidModel.visible" :key="`visible-${index}`"
            class="geometry-figure__edge"
            :x1="solidModel.points[edge[0]][0]" :y1="solidModel.points[edge[0]][1]"
            :x2="solidModel.points[edge[1]][0]" :y2="solidModel.points[edge[1]][1]" />
        </g>
      </template>
      <g v-else class="geometry-figure__round-solid" aria-hidden="true">
        <template v-if="figure.shape === 'sphere'">
          <circle cx="180" cy="150" r="100" />
          <path d="M 80 150 A 100 26 0 0 0 280 150" />
          <path class="geometry-figure__edge--hidden" d="M 80 150 A 100 26 0 0 1 280 150" />
        </template>
        <template v-else-if="figure.shape === 'cone'">
          <line x1="180" y1="55" x2="95" y2="215" />
          <line x1="180" y1="55" x2="265" y2="215" />
          <path d="M 95 215 A 85 26 0 0 0 265 215" />
          <path class="geometry-figure__edge--hidden" d="M 95 215 A 85 26 0 0 1 265 215" />
        </template>
        <template v-else-if="figure.shape === 'cylinder'">
          <line x1="95" y1="85" x2="95" y2="215" />
          <line x1="265" y1="85" x2="265" y2="215" />
          <ellipse cx="180" cy="85" rx="85" ry="24" />
          <path d="M 95 215 A 85 24 0 0 0 265 215" />
          <path class="geometry-figure__edge--hidden" d="M 95 215 A 85 24 0 0 1 265 215" />
        </template>
      </g>
      <g class="geometry-figure__labels" aria-hidden="true">
        <text v-for="label in solidLabelList" :key="`solid-${label.index}`"
          :x="label.x" :y="label.y" text-anchor="middle" dominant-baseline="central">{{ label.label }}</text>
      </g>
      <g class="geometry-figure__dimensions" aria-hidden="true">
        <text v-for="item in solidDimensions" :key="item.key" :x="item.x" :y="item.y"
          :text-anchor="item.anchor">{{ item.text }}</text>
      </g>
    </svg>

    <svg v-else-if="figure.type === 'circle'" class="geometry-figure__svg"
      :viewBox="`0 0 ${CIRCLE_WIDTH} ${CIRCLE_HEIGHT}`" role="img" :aria-label="figure.description" focusable="false">
      <title>{{ figure.description }}</title>
      <g class="geometry-figure__circle" aria-hidden="true">
        <circle :cx="circle.center[0]" :cy="circle.center[1]" :r="circle.radius" />
        <template v-if="circle.tangent">
          <line class="geometry-figure__radius" :x1="circle.center[0]" :y1="circle.center[1]"
            :x2="circle.tangent.px" :y2="circle.tangent.py" />
          <line class="geometry-figure__tangent" :x1="circle.tangent.x1" :y1="circle.tangent.y1"
            :x2="circle.tangent.x2" :y2="circle.tangent.y2" />
          <text class="geometry-figure__tangent-label" :x="circle.tangent.labelX" :y="circle.tangent.labelY"
            text-anchor="middle" dominant-baseline="central">t</text>
        </template>
        <line v-for="segment in circle.segments" :key="`segment-${segment.index}`"
          class="geometry-figure__segment" :x1="segment.x1" :y1="segment.y1" :x2="segment.x2" :y2="segment.y2" />
      </g>
      <g class="geometry-figure__angle-arcs" aria-hidden="true">
        <path v-for="angle in circle.angles" :key="`circle-arc-${angle.index}`"
          :class="{ 'geometry-figure__angle--unknown': angle.unknown }" :d="angle.path" />
      </g>
      <g class="geometry-figure__points" aria-hidden="true">
        <circle v-for="point in circle.points" :key="`dot-${point.label}`" :cx="point.x" :cy="point.y" r="5" />
        <circle :cx="circle.center[0]" :cy="circle.center[1]" r="5" />
      </g>
      <g class="geometry-figure__labels" aria-hidden="true">
        <text v-for="point in circle.points" :key="`circle-label-${point.label}`"
          :x="point.labelX" :y="point.labelY" text-anchor="middle" dominant-baseline="central">{{ point.label }}</text>
        <text :x="circle.center[0] - 14" :y="circle.center[1] + 20" text-anchor="middle"
          dominant-baseline="central">O</text>
      </g>
      <g class="geometry-figure__angle-labels" aria-hidden="true">
        <text v-for="angle in circle.angles" :key="`circle-angle-${angle.index}`"
          :class="{ 'geometry-figure__angle--unknown': angle.unknown }"
          :x="angle.x" :y="angle.y" text-anchor="middle" dominant-baseline="central">{{ angle.label }}</text>
      </g>
    </svg>

    <svg v-else-if="figure.type === 'parallel-lines'" class="geometry-figure__svg"
      :viewBox="`0 0 ${PARALLEL_WIDTH} ${PARALLEL_HEIGHT}`" role="img" :aria-label="figure.description" focusable="false">
      <title>{{ figure.description }}</title>
      <g class="geometry-figure__parallel" aria-hidden="true">
        <line :x1="PARALLEL_LEFT" :y1="PARALLEL_TOP_Y" :x2="PARALLEL_RIGHT" :y2="PARALLEL_TOP_Y" />
        <line :x1="PARALLEL_LEFT" :y1="PARALLEL_BOTTOM_Y" :x2="PARALLEL_RIGHT" :y2="PARALLEL_BOTTOM_Y" />
        <line :x1="TRANSVERSAL[0][0]" :y1="TRANSVERSAL[0][1]"
          :x2="TRANSVERSAL[1][0]" :y2="TRANSVERSAL[1][1]" />
      </g>
      <g class="geometry-figure__angle-arcs" aria-hidden="true">
        <path v-for="arc in parallel.arcs" :key="arc.key"
          :class="{ 'geometry-figure__angle--muted': !arc.highlight }" :d="arc.path" />
      </g>
      <g class="geometry-figure__angle-labels" aria-hidden="true">
        <text v-for="label in parallel.labels" :key="label.key"
          :class="{ 'geometry-figure__angle--unknown': label.unknown }"
          :x="label.x" :y="label.y" text-anchor="middle" dominant-baseline="central">{{ label.text }}</text>
      </g>
    </svg>

    <svg v-else-if="figure.type === 'congruence'" class="geometry-figure__svg"
      :viewBox="`0 0 ${CONGRUENCE_WIDTH} ${CONGRUENCE_HEIGHT}`" role="img" :aria-label="figure.description" focusable="false">
      <title>{{ figure.description }}</title>
      <g v-for="triangle in congruence" :key="`triangle-${triangle.index}`" aria-hidden="true">
        <polygon class="geometry-figure__shape" :points="triangle.pointString" />
        <g class="geometry-figure__angle-arcs">
          <path v-for="angle in triangle.angles" :key="`arc-${triangle.index}-${angle.order}`"
            :class="{ 'geometry-figure__angle--unknown': angle.unknown }" :d="angle.arc" />
        </g>
        <g class="geometry-figure__right-angles">
          <polyline v-for="mark in triangle.rightAngles" :key="`right-${triangle.index}-${mark.index}`"
            :points="mark.points" />
        </g>
        <g class="geometry-figure__labels">
          <text v-for="label in triangle.vertices" :key="`v-${triangle.index}-${label.index}`"
            :x="label.x" :y="label.y" text-anchor="middle" dominant-baseline="central">{{ label.label }}</text>
          <text v-for="label in triangle.sides" :key="`s-${triangle.index}-${label.index}`"
            class="geometry-figure__side-label" :x="label.x" :y="label.y" text-anchor="middle"
            dominant-baseline="central">{{ label.label }}</text>
        </g>
        <g class="geometry-figure__angle-labels">
          <text v-for="angle in triangle.angles" :key="`a-${triangle.index}-${angle.order}`"
            :class="{ 'geometry-figure__angle--unknown': angle.unknown }"
            :x="angle.x" :y="angle.y" text-anchor="middle" dominant-baseline="central">{{ angle.label }}</text>
        </g>
      </g>
    </svg>

    <figcaption v-if="figure.caption" class="geometry-figure__caption">
      <MathText :text="figure.caption" />
    </figcaption>
  </figure>
</template>

<style scoped>
.geometry-figure {
  --geometry-ink: var(--color-ink);
  --geometry-accent: var(--color-digital);
  --geometry-accent-soft: var(--color-digital-soft);
  --geometry-unknown: var(--color-presentation);
  --geometry-halo: var(--abc-sheet, var(--color-panel));
  min-width: 0;
  width: 100%;
  margin: 0;
}
.geometry-figure__svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
}
.geometry-figure__caption {
  margin-top: 4px;
  color: var(--color-ink);
  font-size: clamp(13px, 1.15vw, 18px);
  font-weight: 600;
  line-height: 1.25;
  text-align: center;
}
.geometry-figure__grid line {
  stroke: var(--geometry-ink);
  stroke-opacity: .14;
  stroke-width: 1.2;
}
.geometry-figure__shape {
  fill: var(--geometry-accent-soft);
  fill-opacity: .55;
  stroke: var(--geometry-ink);
  stroke-width: 3.5;
  stroke-linejoin: round;
}
.geometry-figure__marks line {
  stroke: var(--geometry-accent);
  stroke-width: 3.5;
  stroke-linecap: round;
}
.geometry-figure__marks polygon {
  fill: var(--geometry-unknown);
}
.geometry-figure__right-angles polyline {
  fill: none;
  stroke: var(--geometry-accent);
  stroke-width: 3;
  stroke-linejoin: round;
}
.geometry-figure__angle-arcs path {
  fill: none;
  stroke: var(--geometry-accent);
  stroke-width: 2.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.geometry-figure__angle-arcs .geometry-figure__angle--muted {
  stroke-opacity: .38;
}
.geometry-figure__angle-arcs .geometry-figure__angle--unknown {
  stroke: var(--geometry-unknown);
  stroke-dasharray: 6 4;
}
.geometry-figure__angle-labels .geometry-figure__angle--unknown {
  fill: var(--geometry-unknown);
}
.geometry-figure__labels text,
.geometry-figure__angle-labels text,
.geometry-figure__dimensions text,
.geometry-figure__tangent-label {
  fill: var(--geometry-ink);
  font-family: inherit;
  font-weight: 800;
  paint-order: stroke;
  stroke: var(--geometry-halo);
  stroke-width: 6px;
  stroke-linejoin: round;
}
.geometry-figure__labels text { font-size: 22px; }
.geometry-figure__side-label { font-size: 20px; font-weight: 700; }
.geometry-figure__angle-labels text { fill: var(--geometry-accent); font-size: 20px; }
.geometry-figure__dimensions text { font-size: 16px; font-weight: 650; }
.geometry-figure__tangent-label { fill: var(--geometry-unknown); font-size: 22px; font-style: italic; }
.geometry-figure__faces polygon {
  fill: var(--geometry-accent-soft);
  fill-opacity: .45;
  stroke: none;
}
.geometry-figure__edge {
  stroke: var(--geometry-ink);
  stroke-width: 3.4;
  stroke-linecap: round;
}
.geometry-figure__edge--hidden {
  stroke-dasharray: 8 6;
  stroke-width: 2.6;
  stroke-opacity: .75;
}
.geometry-figure__round-solid circle,
.geometry-figure__round-solid ellipse,
.geometry-figure__round-solid path,
.geometry-figure__round-solid line {
  fill: var(--geometry-accent-soft);
  fill-opacity: .35;
  stroke: var(--geometry-ink);
  stroke-width: 3.4;
  stroke-linecap: round;
}
.geometry-figure__round-solid .geometry-figure__edge--hidden {
  fill: none;
  stroke-dasharray: 8 6;
  stroke-width: 2.6;
  stroke-opacity: .75;
}
.geometry-figure__circle circle {
  fill: none;
  stroke: var(--geometry-ink);
  stroke-width: 3.5;
}
.geometry-figure__segment {
  stroke: var(--geometry-accent);
  stroke-width: 3;
  stroke-linecap: round;
}
.geometry-figure__radius {
  stroke: var(--geometry-accent);
  stroke-width: 2.6;
  stroke-dasharray: 6 5;
}
.geometry-figure__tangent {
  stroke: var(--geometry-unknown);
  stroke-width: 3.2;
  stroke-linecap: round;
}
.geometry-figure__points circle {
  fill: var(--geometry-ink);
}
.geometry-figure__parallel line {
  stroke: var(--geometry-ink);
  stroke-width: 3.5;
  stroke-linecap: round;
}
</style>
