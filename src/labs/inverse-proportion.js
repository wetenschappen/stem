// Pure functies voor het omgekeerd evenredig verband (y = c/x).
import { formatDecimal } from './plot.js'

// y = c/x bestaat voor elk reëel getal x behalve 0: 0 is de pool.
export function inverseValue(c, x) {
  if (typeof c !== 'number' || !Number.isFinite(c)) return NaN
  if (typeof x !== 'number' || !Number.isFinite(x) || x === 0) return NaN
  return c / x
}

export function inverseTable(c, values) {
  return (values ?? []).map(x => ({ x, y: inverseValue(c, x) }))
}

// Weergaverij voor de waardentabel: bij de pool x = 0 staat een verticaal streepje.
export function inverseTableRows(c, values) {
  return inverseTable(c, values).map(row => ({ x: row.x, y: Number.isNaN(row.y) ? '|' : row.y }))
}

// Verloop op elke tak: c > 0 daalt, c < 0 stijgt.
export function inverseDirection(c) {
  if (typeof c !== 'number' || !Number.isFinite(c) || c === 0) return ''
  return c > 0 ? 'dalend' : 'stijgend'
}

// Tekens van f(x) = c/x links en rechts van de pool.
export function inverseSigns(c) {
  if (typeof c !== 'number' || !Number.isFinite(c) || c === 0) return null
  return c > 0 ? { left: '-', right: '+' } : { left: '+', right: '-' }
}

export function formatInverseFormula(c, symbolX = 'x', symbolY = 'y') {
  return `${symbolY} = ${formatDecimal(c)}/${symbolX}`
}

export function formatInverseProduct(c, symbolX = 'x', symbolY = 'y') {
  return `${symbolX} · ${symbolY} = ${formatDecimal(c)}`
}

export function inverseStepTitle(step, { heading = '', nameX = '', nameY = '' } = {}) {
  if (step === 'vraag') return 'Onderzoeksvraag'
  if (step === 'verband') {
    const x = String(nameX ?? '').trim()
    const y = String(nameY ?? '').trim()
    return x && y ? `Verband tussen ${y} en ${x}` : 'Verband'
  }
  if (step === 'tabel') return 'Waardentabel'
  return heading
}
