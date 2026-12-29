// De roostercoördinaten tellen vanaf linksonder, met y omhoog.
export function transformPoint([x, y], rule) {
  if (rule.kind === 'translation') return [x + rule.vector[0], y + rule.vector[1]]
  if (rule.kind === 'reflection') return rule.axis === 'vertical' ? [2 * rule.at - x, y] : [x, 2 * rule.at - y]
  if (rule.kind === 'rotation') {
    const [cx, cy] = rule.center
    const dx = x - cx
    const dy = y - cy
    // Draaien over een veelvoud van 90° tegen de klok: dx′, dy′ = (−dy, dx).
    switch (rule.angle) {
      case 90: return [cx - dy, cy + dx]
      case 180: return [cx - dx, cy - dy]
      case 270: return [cx + dy, cy - dx]
      default: throw new RangeError(`Onbekende draaihoek: ${rule.angle}`)
    }
  }
  if (rule.kind === 'point-reflection') {
    const [cx, cy] = rule.center
    return [2 * cx - x, 2 * cy - y]
  }
  throw new RangeError(`Onbekende transformatie: ${rule.kind}`)
}

export function signedDoubleArea([a, b, c]) {
  return (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])
}

export function segmentLength([x1, y1], [x2, y2]) {
  return Math.hypot(x2 - x1, y2 - y1)
}

export function insideGrid(point, grid, padding = 0) {
  return point.every((value, i) => value >= padding && value <= grid[i] - padding)
}

export function snapPoint([x, y], limits) {
  const within = (value, [lo, hi]) => Math.min(hi, Math.max(lo, Math.round(value)))
  return [within(x, limits.x), within(y, limits.y)]
}

// Ligt het punt binnen of op de rand van de driehoek?
export function pointInTriangle([px, py], [a, b, c]) {
  if (signedDoubleArea([a, b, c]) === 0) return false
  const d1 = signedDoubleArea([[px, py], a, b])
  const d2 = signedDoubleArea([[px, py], b, c])
  const d3 = signedDoubleArea([[px, py], c, a])
  return (d1 >= 0 && d2 >= 0 && d3 >= 0) || (d1 <= 0 && d2 <= 0 && d3 <= 0)
}

export const pointDirections = [
  { key: 'ArrowLeft', icon: '←', label: 'Links', offset: [-1, 0] },
  { key: 'ArrowUp', icon: '↑', label: 'Omhoog', offset: [0, 1] },
  { key: 'ArrowDown', icon: '↓', label: 'Omlaag', offset: [0, -1] },
  { key: 'ArrowRight', icon: '→', label: 'Rechts', offset: [1, 0] },
]
