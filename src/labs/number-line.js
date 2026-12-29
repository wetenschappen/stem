// Een plaats is een geheel aantal streepjes vanaf nul. Bij vier
// verdelingen per eenheid staat −3 dus voor −3/4, zonder afronding.
export function lineTicks([min, max], divisions) {
  const start = min * divisions
  return Array.from({ length: (max - min) * divisions + 1 }, (_, index) => start + index)
}

export function tickPosition(tick, [min, max], divisions) {
  return (tick - min * divisions) / ((max - min) * divisions)
}

export function clampTick(tick, [min, max], divisions) {
  const rounded = Math.round(tick) || 0 // Geen aparte toestand voor −0.
  return Math.min(max * divisions, Math.max(min * divisions, rounded))
}

export function tickAt(position, domain, divisions) {
  const [min, max] = domain
  return clampTick((min + position * (max - min)) * divisions, domain, divisions)
}

export const relation = (a, b) => a < b ? '<' : a > b ? '>' : '='
export const relationNames = { '<': 'kleiner dan', '=': 'gelijk aan', '>': 'groter dan' }
export const integerLabel = value => String(value).replace('-', '−')
