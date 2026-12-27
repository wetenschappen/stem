// Pure reken- en tekenhulpjes voor de labgrafieken.
// Geen Vue-imports: scripts/lab.test.mjs leest dit bestand rechtstreeks in Node.

// De opgegeven voorbeelden gebruiken het gewone minteken (U+002D).
// In MathText zet KaTeX dit om naar het typografische minteken.
const MINUS = '-'

export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max)
}

export function formatDecimal(value, maxDigits = 2) {
  const number = typeof value === 'number' ? value : Number(String(value).replace(',', '.'))
  if (!Number.isFinite(number)) return ''
  const digits = clamp(Math.trunc(Number(maxDigits) || 0), 0, 10)
  const factor = 10 ** digits
  const rounded = Math.round((number + Math.sign(number) * Number.EPSILON) * factor) / factor
  const normalized = rounded === 0 ? 0 : rounded
  const text = normalized.toFixed(digits)
  const trimmed = digits > 0 ? text.replace(/\.?0+$/, '') : text
  return trimmed.replace('.', ',').replace('-', MINUS)
}

// Kiest een nette stap (1, 2 of 5 × 10^n) zodat er ongeveer 6 tot 10
// tussenstappen op de as passen. De opgegeven assen van de lessen leveren
// respectievelijk 1 (-6..6), 20 (0..130) en 50 (0..380).
export function tickStep(min, max) {
  const span = Math.abs(Number(max) - Number(min))
  if (!Number.isFinite(span) || span <= 0) return 1
  const rough = span / 12
  const magnitude = 10 ** Math.floor(Math.log10(rough))
  const normalized = rough / magnitude
  let nice = 10
  if (normalized <= 1) nice = 1
  else if (normalized <= 2) nice = 2
  else if (normalized <= 5) nice = 5
  return Number((nice * magnitude).toPrecision(12))
}

export function axisTicks(min, max, step) {
  const low = Number(min)
  const high = Number(max)
  const size = Number(step)
  if (![low, high, size].every(Number.isFinite) || size <= 0 || high < low) return []
  const ticks = []
  const first = Math.ceil(low / size - 1e-9)
  const last = Math.floor(high / size + 1e-9)
  for (let index = first; index <= last && ticks.length < 1000; index++) {
    let value = Number((index * size).toPrecision(12))
    if (value === 0) value = 0
    ticks.push(value)
  }
  return ticks
}

export function toSvgX(x, domain, width = 600) {
  const [min, max] = domain
  const span = max - min
  if (!Number.isFinite(span) || span === 0) return 0
  return ((x - min) / span) * width
}

export function toSvgY(y, range, height = 600) {
  const [min, max] = range
  const span = max - min
  if (!Number.isFinite(span) || span === 0) return 0
  return height - ((y - min) / span) * height
}

function roundCoordinate(value) {
  const rounded = Math.round(value * 100) / 100
  return rounded === 0 ? 0 : rounded
}

// Bouwt een SVG-pad met aparte M-segmenten. Een segment breekt bij een niet-
// eindige waarde, een waarde buiten het bereik of een sprong die op een
// asymptoot wijst. Zo blijft het pad geldig, ook voor y = c/x bij x = 0.
export function functionPath(fn, { domain, range, width = 600, height = 600, samples = 240 } = {}) {
  if (typeof fn !== 'function') return ''
  if (!Array.isArray(domain) || !Array.isArray(range) || domain.length < 2 || range.length < 2) return ''
  const [xMin, xMax] = domain
  const [yMin, yMax] = range
  if (![xMin, xMax, yMin, yMax].every(Number.isFinite) || xMin === xMax || yMin === yMax) return ''
  if (!(width > 0) || !(height > 0)) return ''

  const count = Math.max(2, Math.floor(Number(samples) || 240))
  const segments = []
  let current = []
  let previousY = null

  function breakSegment() {
    if (current.length) segments.push(current)
    current = []
    previousY = null
  }

  for (let index = 0; index <= count; index++) {
    const x = xMin + ((xMax - xMin) * index) / count
    let y
    try {
      y = fn(x)
    } catch {
      breakSegment()
      continue
    }
    if (typeof y !== 'number' || !Number.isFinite(y) || y < yMin || y > yMax) {
      breakSegment()
      continue
    }
    const svgX = toSvgX(x, domain, width)
    const svgY = toSvgY(y, range, height)
    if (!Number.isFinite(svgX) || !Number.isFinite(svgY)) {
      breakSegment()
      continue
    }
    if (previousY !== null && Math.abs(svgY - previousY) >= height / 2) breakSegment()
    current.push([roundCoordinate(svgX), roundCoordinate(svgY)])
    previousY = svgY
  }
  breakSegment()

  return segments
    .filter(segment => segment.length > 1)
    .map(segment => {
      const [start, ...rest] = segment
      return `M ${start[0]} ${start[1]}${rest.map(point => ` L ${point[0]} ${point[1]}`).join('')}`
    })
    .join(' ')
}
