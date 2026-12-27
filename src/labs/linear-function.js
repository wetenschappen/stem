// Pure functies voor het eerstegraadsfunctie-lab (f(x) = ax + b).
import { formatDecimal } from './plot.js'

const MINUS = '-'
const MAX_DECIMALS = 6
const MAX_DECIMAL_DIGITS = 10

export function linearValue(a, b, x) {
  return a * x + b
}

export function linearZero(a, b) {
  if (!a) return null
  const zero = -b / a
  return zero === 0 ? 0 : zero
}

export function linearTrend(a) {
  if (a > 0) return 'stijgend'
  if (a < 0) return 'dalend'
  return 'constant'
}

// Houdt alleen de binaire afrondingsruis van JavaScript over, geen verschil
// dat door afronden op minder decimalen ontstaat.
function nearlyEqual(left, right) {
  const tolerance = Number.EPSILON * Math.max(1, Math.abs(left), Math.abs(right)) * 8
  return Math.abs(left - right) <= tolerance
}

// Zet een decimaal getal om in een geheel getal en een macht van 10,
// zodat de nulwaarde als exacte breuk berekend kan worden. Geeft null als
// toFixed(6) het getal niet exact kan voorstellen: een afgeronde coëfficiënt
// mag niet als exacte waarde doorgaan.
function decimalParts(value) {
  if (!Number.isFinite(value)) return null
  if (value === 0) return { int: 0, scale: 1 }
  const rounded = Number(value.toFixed(MAX_DECIMALS))
  if (!Number.isFinite(rounded) || rounded === 0 || !nearlyEqual(rounded, value)) return null
  const text = String(rounded)
  if (/e/i.test(text)) return null
  const negative = text.startsWith(MINUS)
  const digits = negative ? text.slice(1) : text
  const [whole, fraction = ''] = digits.split('.')
  const scale = 10 ** fraction.length
  const int = Number(`${whole}${fraction}`)
  if (!Number.isSafeInteger(int)) return null
  return { int: negative ? -int : int, scale }
}

function greatestCommonDivisor(left, right) {
  let a = Math.abs(Math.trunc(left))
  let b = Math.abs(Math.trunc(right))
  while (b) {
    const rest = a % b
    a = b
    b = rest
  }
  return a
}

// Geeft het aantal decimalen van een eindig decimaal resultaat, of null als
// de noemer een priemfactor anders dan 2 of 5 bevat (repeterende breuk).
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

// Exacte nulwaarde: een eindig decimaal blijft "1,5" (of "-1,5"); een
// repeterende breuk toont de exacte verhouding en de afgeronde waarde:
// "1/3 ≈ 0,33". Zo wordt x = nooit voor een afgerond getal gebruikt.
export function linearZeroInfo(a, b) {
  if (!Number.isFinite(a) || !Number.isFinite(b) || !a) return null
  if (b === 0) {
    return {
      value: 0,
      numerator: 0,
      denominator: 1,
      fraction: '0/1',
      exact: true,
      decimal: '0',
      text: '0',
    }
  }
  const af = decimalParts(a)
  const bf = decimalParts(b)
  if (!af || !bf || !af.int) return null
  let numerator = -bf.int * af.scale
  let denominator = af.int * bf.scale
  if (!Number.isSafeInteger(numerator) || !Number.isSafeInteger(denominator)) return null
  if (denominator < 0) {
    numerator = -numerator
    denominator = -denominator
  }
  const divisor = greatestCommonDivisor(numerator, denominator) || 1
  numerator /= divisor
  denominator /= divisor
  const value = numerator / denominator
  const decimals = terminatingDecimals(denominator)
  const exact = decimals !== null && decimals <= MAX_DECIMAL_DIGITS
  const decimal = formatDecimal(value, decimals !== null ? MAX_DECIMAL_DIGITS : 2)
  const fraction = `${numerator}/${denominator}`
  return {
    value,
    numerator,
    denominator,
    fraction,
    exact,
    decimal,
    text: exact ? decimal : `${fraction} ≈ ${decimal}`,
  }
}

export function formatLinearZero(a, b) {
  return linearZeroInfo(a, b)?.text ?? null
}

export function linearZeroSentence(a, b) {
  if (!Number.isFinite(a) || !Number.isFinite(b)) return null
  if (a === 0) {
    return b === 0
      ? 'Elke x is een nulpunt.'
      : 'Er is geen nulpunt: de rechte is evenwijdig met de x-as.'
  }
  const label = formatLinearZero(a, b)
  return label === null ? null : `De nulwaarde is x = ${label}.`
}

export function linearZeroPointLabel(a, b) {
  const info = linearZeroInfo(a, b)
  if (!info) return null
  return info.exact ? info.decimal : info.fraction
}

// Geeft een decimaal getal exact weer tot MAX_DECIMAL_DIGITS cijfers na de
// komma; anders de korte benadering met exact: false.
function formatExactDecimal(value) {
  if (!Number.isFinite(value)) return null
  const text = formatDecimal(value, MAX_DECIMAL_DIGITS)
  if (!text || /infinity/i.test(text)) return null
  const shown = Number(text.replace(',', '.'))
  if (!Number.isFinite(shown)) return null
  return nearlyEqual(shown, value)
    ? { text, exact: true }
    : { text: formatDecimal(value), exact: false }
}

export function formatLinearExpression(a, b) {
  if (!Number.isFinite(a) || !Number.isFinite(b)) return null
  const coefficientParts = formatExactDecimal(a)
  const constantParts = formatExactDecimal(Math.abs(b))
  if (!coefficientParts || !constantParts) return null
  const coefficientText = coefficientParts.exact
    ? coefficientParts.text
    : `≈ ${coefficientParts.text}`
  const constantText = constantParts.exact
    ? constantParts.text
    : `≈ ${constantParts.text}`
  let expression = ''
  if (a !== 0) {
    if (a === 1) expression += 'x'
    else if (a === -1) expression += `${MINUS}x`
    else expression += `${coefficientText}x`
  }
  if (b !== 0) {
    if (b > 0) {
      expression += expression ? ` + ${constantText}` : constantText
    } else {
      expression += expression ? ` ${MINUS} ${constantText}` : `${MINUS}${constantText}`
    }
  }
  if (!expression) expression = '0'
  return expression
}

export function formatLinearFormula(a, b) {
  const expression = formatLinearExpression(a, b)
  return expression === null ? null : `f(x) = ${expression}`
}

export function linearTable(a, b, values) {
  return (values ?? []).map(x => ({ x, y: linearValue(a, b, x) }))
}

function signOf(value) {
  if (value > 0) return '+'
  if (value < 0) return '-'
  return '0'
}

export function linearSign(a, b) {
  if (!a) {
    const sign = signOf(b)
    return { zero: null, left: sign, right: sign, constant: true }
  }
  return {
    zero: linearZero(a, b),
    left: a > 0 ? '-' : '+',
    right: a > 0 ? '+' : '-',
    constant: false,
  }
}

// Stapsgewijze berekening voor de waardentabel: f(0) = 2 · 0 - 3 = -3.
// Gelijkheidstekens alleen als elke getoonde waarde exact is; anders ≈.
export function formatLinearCalculation(a, b, x) {
  if (!Number.isFinite(a) || !Number.isFinite(b) || !Number.isFinite(x)) return null
  const aParts = formatExactDecimal(a)
  const xParts = formatExactDecimal(x)
  const bParts = formatExactDecimal(Math.abs(b))
  const yParts = formatExactDecimal(linearValue(a, b, x))
  if (!aParts || !xParts || !bParts || !yParts) return null
  const aText = aParts.exact ? aParts.text : `≈ ${aParts.text}`
  const xText = xParts.exact ? xParts.text : `≈ ${xParts.text}`
  const bText = bParts.exact ? bParts.text : `≈ ${bParts.text}`
  const xTerm = x < 0 ? `(${xText})` : xText
  let expression = `${aText} · ${xTerm}`
  if (b > 0) expression += ` + ${bText}`
  else if (b < 0) expression += ` ${MINUS} ${bText}`
  const exact = aParts.exact && xParts.exact && bParts.exact && yParts.exact
  return `f(${xText}) = ${expression} ${exact ? '=' : '≈'} ${yParts.text}`
}

// Tekens links en rechts van het nulpunt in één leesbare regel, met de exacte
// nulwaarde in de ongelijkheden.
export function formatLinearSignTable(a, b) {
  if (!Number.isFinite(a) || !Number.isFinite(b)) return null
  if (a === 0) {
    if (b === 0) return 'Voor elke x is f(x) = 0.'
    return `Voor elke x is f(x) ${b > 0 ? '>' : '<'} 0.`
  }
  const zeroLabel = linearZeroPointLabel(a, b)
  if (zeroLabel === null) return null
  const left = a > 0 ? '<' : '>'
  const right = a > 0 ? '>' : '<'
  return `x < ${zeroLabel}: f(x) ${left} 0 · x > ${zeroLabel}: f(x) ${right} 0`
}

// Korte, didactische proefwaarden binnen het toegelaten bereik.
export function linearProbeValues(aMin, aMax, bMin, bMax) {
  const pick = (min, max, preferred) => {
    const low = Number.isFinite(min) ? min : -4
    const high = Number.isFinite(max) ? max : 4
    const values = preferred.filter(value => value >= low - 1e-9 && value <= high + 1e-9)
    if (values.length < 2) {
      if (!values.includes(low)) values.unshift(low)
      if (!values.includes(high)) values.push(high)
    }
    return [...new Set(values)].sort((left, right) => left - right)
  }
  return {
    a: pick(aMin, aMax, [-2, 0, 2]),
    b: pick(bMin, bMax, [-3, 0, 3]),
  }
}
