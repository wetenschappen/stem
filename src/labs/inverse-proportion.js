// Pure functies voor het omgekeerd evenredig verband (y = c/x).
import { formatDecimal } from './plot.js'

export function inverseValue(c, x) {
  if (typeof c !== 'number' || !Number.isFinite(c)) return NaN
  if (typeof x !== 'number' || !Number.isFinite(x) || x <= 0) return NaN
  return c / x
}

export function inverseTable(c, values) {
  return (values ?? []).map(x => ({ x, y: inverseValue(c, x) }))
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
