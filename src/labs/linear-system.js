// Pure functies voor het stelsel-lab: twee rechten y = ax + b en hun snijpunt.
// Geen Vue-imports: scripts/linear-system.test.mjs leest dit bestand rechtstreeks in Node.
import { fraction } from '../guided/rational.js'
import { formatDecimal } from './plot.js'
import { formatLinearExpression } from './linear-function.js'

const MAX_DECIMALS = 6
const MAX_DECIMAL_DIGITS = 10
const MINUS = '−'

// Houdt alleen de binaire afrondingsruis van JavaScript over.
function nearlyEqual(left, right) {
  const tolerance = Number.EPSILON * Math.max(1, Math.abs(left), Math.abs(right)) * 8
  return Math.abs(left - right) <= tolerance
}

// Zet een decimaal getal exact voor als breuk [teller, noemer].
// Geeft null als het getal niet eindig of niet decimaal voor te stellen is.
function toFraction(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return null
  if (value === 0) return [0, 1]
  const rounded = Number(value.toFixed(MAX_DECIMALS))
  if (!Number.isFinite(rounded) || !nearlyEqual(rounded, value)) return null
  const text = String(rounded)
  if (/e/i.test(text)) return null
  const negative = text.startsWith('-')
  const [whole, decimals = ''] = (negative ? text.slice(1) : text).split('.')
  const digits = Number(`${whole}${decimals}`)
  if (!Number.isSafeInteger(digits)) return null
  return fraction(negative ? -digits : digits, 10 ** decimals.length)
}

export function lineParts(line) {
  const a = toFraction(line?.a)
  const b = toFraction(line?.b)
  return a && b ? { a, b } : null
}

function subtractFraction([an, ad], [bn, bd]) {
  return fraction(an * bd - bn * ad, ad * bd)
}
function addFraction([an, ad], [bn, bd]) {
  return fraction(an * bd + bn * ad, ad * bd)
}
function multiplyFraction([an, ad], [bn, bd]) {
  return fraction(an * bn, ad * bd)
}
function divideFraction([an, ad], [bn, bd]) {
  if (!bn) return null
  return fraction(an * bd, ad * bn)
}

// lost a₁x + b₁ = a₂x + b₂ exact op.
export function linearSystemSolution(first, second) {
  const f = lineParts(first)
  const g = lineParts(second)
  if (!f || !g) return { kind: 'invalid' }
  const slopeDifference = subtractFraction(f.a, g.a)
  if (slopeDifference[0] === 0) {
    const offset = subtractFraction(f.b, g.b)
    return offset[0] === 0 ? { kind: 'infinite' } : { kind: 'none' }
  }
  const xParts = divideFraction(subtractFraction(g.b, f.b), slopeDifference)
  const yParts = addFraction(multiplyFraction(f.a, xParts), f.b)
  return {
    kind: 'one',
    x: xParts[0] / xParts[1],
    y: yParts[0] / yParts[1],
    xParts,
    yParts,
  }
}

function terminatingDecimals(denominator) {
  let rest = Math.abs(Math.trunc(denominator))
  if (!rest) return null
  let twos = 0
  let fives = 0
  while (rest % 2 === 0) {
    rest /= 2
    twos++
  }
  while (rest % 5 === 0) {
    rest /= 5
    fives++
  }
  return rest === 1 ? Math.max(twos, fives) : null
}

function normalizeParts(parts) {
  if (!Array.isArray(parts) || parts.length !== 2) return null
  const [numerator, denominator] = parts
  if (!Number.isInteger(numerator) || !Number.isInteger(denominator) || denominator === 0) return null
  return fraction(numerator, denominator)
}

// Exacte korte notatie voor coördinaten: 2, 1,5 of 1/3 (zonder benadering).
export function fractionLabel(parts) {
  const normalized = normalizeParts(parts)
  if (!normalized) return ''
  const [numerator, denominator] = normalized
  if (numerator === 0) return '0'
  if (denominator === 1) return String(numerator).replace('-', MINUS)
  const decimals = terminatingDecimals(denominator)
  if (decimals !== null && decimals <= MAX_DECIMAL_DIGITS) {
    return formatDecimal(numerator / denominator, decimals).replace('-', MINUS)
  }
  return `${numerator < 0 ? MINUS : ''}${Math.abs(numerator)}/${denominator}`
}

// Voor zinnen: exact als het kan, anders de breuk met benadering (1/3 ≈ 0,33).
export function fractionText(parts) {
  const normalized = normalizeParts(parts)
  const label = fractionLabel(normalized)
  if (!label || normalized[1] === 1 || normalized[0] === 0) return label
  const decimals = terminatingDecimals(normalized[1])
  if (decimals !== null && decimals <= MAX_DECIMAL_DIGITS) return label
  const value = normalized[0] / normalized[1]
  let approximation = formatDecimal(value, 2)
  for (let digits = 2; digits <= MAX_DECIMALS; digits++) {
    approximation = formatDecimal(value, digits)
    if (Number(approximation.replace(',', '.')) !== 0) break
  }
  return `${label} ≈ ${approximation.replace('-', MINUS)}`
}

// Toont een coëfficiënt exact tot zes decimalen (0,125 blijft 0,125).
export function formatCoefficient(value) {
  return formatDecimal(value, MAX_DECIMALS)
}

// De regelaar loopt één eenheid voorbij de uiterste begin- en doelwaarde.
export function linearSystemSliderRange(first, second, parameter) {
  const values = [first?.[parameter], second?.[parameter]]
    .map(Number)
    .filter(Number.isFinite)
  if (!values.length) return { min: -2, max: 2 }
  return { min: Math.min(...values) - 1, max: Math.max(...values) + 1 }
}

export function lineExpression(line) {
  if (!line || typeof line !== 'object') return null
  return formatLinearExpression(line.a, line.b)
}

export function lineFormula(line, name = 'f') {
  const expression = lineExpression(line)
  return expression === null ? null : `${name}(x) = ${expression}`
}

export function pointLabel(solution) {
  if (solution?.kind !== 'one') return ''
  return `P(${fractionLabel(solution.xParts)}; ${fractionLabel(solution.yParts)})`
}

// Beschrijft het snijpunt of het ontbreken ervan in één korte statusregel.
export function systemObservation(first, second) {
  const solution = linearSystemSolution(first, second)
  if (solution.kind === 'one') return `De rechten snijden elkaar in ${pointLabel(solution)}.`
  if (solution.kind === 'none') return 'De rechten zijn evenwijdig: geen oplossing.'
  if (solution.kind === 'infinite') return 'De rechten vallen samen: oneindig veel oplossingen.'
  return ''
}

export function solutionSentence(first, second) {
  const solution = linearSystemSolution(first, second)
  if (solution.kind === 'one') {
    return `Het stelsel heeft één oplossing: x = ${fractionText(solution.xParts)} en y = ${fractionText(solution.yParts)}.`
  }
  if (solution.kind === 'none') return 'Het stelsel heeft geen oplossing.'
  if (solution.kind === 'infinite') return 'Het stelsel heeft oneindig veel oplossingen.'
  return ''
}

// Vult de exacte x-waarde in bij één rechte: f(2) = 3 of f(1/3) = 2/3.
export function formatLineValue(name, line, xParts) {
  const parts = lineParts(line)
  if (!parts || !Array.isArray(xParts)) return null
  const yParts = addFraction(multiplyFraction(parts.a, xParts), parts.b)
  return `${name}(${fractionLabel(xParts)}) = ${fractionLabel(yParts)}`
}

export function systemCheck(first, second, solution = linearSystemSolution(first, second)) {
  if (solution.kind !== 'one') return []
  return [
    { name: 'f', text: formatLineValue('f', first, solution.xParts) },
    { name: 'g', text: formatLineValue('g', second, solution.xParts) },
  ]
}

export function solutionInWindow(solution, domain, range) {
  if (solution?.kind !== 'one') return false
  if (!Array.isArray(domain) || domain.length !== 2 || !Array.isArray(range) || range.length !== 2) return false
  // Zelfde grenzen als CoordinatePlane.vue: een punt op de rand telt mee.
  return solution.x >= domain[0] && solution.x <= domain[1]
    && solution.y >= range[0] && solution.y <= range[1]
}

// Het zichtbare lijnstuk van een rechte binnen het assenkoppel, of null.
export function visibleLineSegment(line, domain, range) {
  if (!lineParts(line) || !Array.isArray(domain) || domain.length !== 2
    || !Array.isArray(range) || range.length !== 2) return null
  const { a, b } = line
  let low
  let high
  if (Math.abs(a) < 1e-9) {
    if (b < range[0] || b > range[1]) return null
    low = domain[0]
    high = domain[1]
  } else {
    const atMin = (range[0] - b) / a
    const atMax = (range[1] - b) / a
    low = Math.max(domain[0], Math.min(atMin, atMax))
    high = Math.min(domain[1], Math.max(atMin, atMax))
    if (low > high) return null
  }
  return {
    from: { x: low, y: a * low + b },
    to: { x: high, y: a * high + b },
  }
}

export function sameLine(first, second) {
  if (!first || !second) return false
  return Math.abs(first.a - second.a) < 1e-9 && Math.abs(first.b - second.b) < 1e-9
}

// Twee voorspel-en-test-stappen: de helling gelijk maken (evenwijdig) en het
// y-snijpunt van g gelijk maken aan dat van f (snijpunt op de y-as).
export function linearSystemTrials(first, second) {
  const initial = linearSystemSolution(first, second)
  const parallelTarget = first.a
  const interceptTarget = first.b
  const parallelText = formatCoefficient(parallelTarget).replace('-', MINUS)
  const interceptText = formatCoefficient(interceptTarget).replace('-', MINUS)
  const initialPoint = initial.kind === 'one' ? pointLabel(initial) : 'P'
  return [
    {
      id: 'evenwijdig',
      parameter: 'a',
      symbol: 'a',
      name: 'helling van g',
      target: parallelTarget,
      question: `Wat als de helling van g ${parallelText} wordt?`,
      choices: ['Eén snijpunt', 'Geen snijpunt', 'Oneindig veel'],
      answer: 1,
    },
    {
      id: 'snijpunt',
      parameter: 'b',
      symbol: 'b',
      name: 'snijpunt met de y-as van g',
      target: interceptTarget,
      question: `Waar komt het snijpunt als het y-snijpunt van g ${interceptText} wordt?`,
      choices: [`P(0; ${interceptText})`, initialPoint, 'Vallen samen'],
      answer: 0,
    },
  ]
}
