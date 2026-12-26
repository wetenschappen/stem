// De gasfiguur toont altijd een halvering: twee even brede cilinders waarvan
// de tweede half zo hoog is. Deze pure functies bewaken dat de lesdata daarbij
// passen en dat dezelfde controle ook buiten de component te gebruiken is.

// SI-voorvoegsels zijn hoofdlettergevoelig: mL en ML zijn niet dezelfde eenheid.
const VOLUME_PATTERN = /^(\d+(?:[.,]\d+)?)\s*((?:[µmcdkM]?[lL]|[mcd]?m³))$/

export function parseVolume(value) {
  if (typeof value !== 'string') return null
  const match = value.trim().match(VOLUME_PATTERN)
  if (!match) return null
  const amount = Number(match[1].replace(',', '.'))
  if (!Number.isFinite(amount)) return null
  return { amount, unit: match[2].replace(/l$/, 'L') }
}

export function isHalfVolume(beforeVolume, afterVolume) {
  const before = parseVolume(beforeVolume)
  const after = parseVolume(afterVolume)
  if (!before || !after) return false
  if (before.unit !== after.unit) return false
  if (!(before.amount > 0) || !(after.amount > 0)) return false
  return Math.abs(before.amount - after.amount * 2) <= Math.abs(before.amount) * 1e-9
}

export function validateGasVolume(beforeVolume, afterVolume) {
  if (isHalfVolume(beforeVolume, afterVolume)) return { valid: true, message: '' }
  return {
    valid: false,
    message: `Deze figuur toont alleen een halvering van het volume. De opgegeven waarden (vóór: ${beforeVolume}, na: ${afterVolume}) passen daar niet bij.`,
  }
}
