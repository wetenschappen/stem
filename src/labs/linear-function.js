// Pure functies voor het eerstegraadsfunctie-lab (f(x) = ax + b).
import { formatDecimal } from './plot.js'

const MINUS = '-'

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

export function formatLinearFormula(a, b) {
  const coefficient = Number(a)
  const constant = Number(b)
  let formula = ''
  if (coefficient !== 0) {
    if (coefficient === 1) formula += 'x'
    else if (coefficient === -1) formula += `${MINUS}x`
    else formula += `${formatDecimal(coefficient)}x`
  }
  if (constant !== 0) {
    if (constant > 0) {
      formula += formula ? ` + ${formatDecimal(constant)}` : formatDecimal(constant)
    } else {
      const absolute = formatDecimal(Math.abs(constant))
      formula += formula ? ` ${MINUS} ${absolute}` : `${MINUS}${absolute}`
    }
  }
  if (!formula) formula = '0'
  return `f(x) = ${formula}`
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
