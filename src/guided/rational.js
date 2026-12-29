// Stel breuken met gehele teller en noemer exact voor.
export function fraction(numerator, denominator = 1) {
  if (!denominator) throw new RangeError('Delen door nul is niet toegestaan.')
  if (denominator < 0) return fraction(-numerator, -denominator)
  let a = Math.abs(numerator), b = denominator
  while (b) [a, b] = [b, a % b]
  return [numerator ? numerator / a : 0, denominator / a]
}

export function numberLatex(value) {
  const [numerator, denominator] = Array.isArray(value) ? value : [value, 1]
  if (denominator === 1) return String(numerator)
  return `${numerator < 0 ? '-' : ''}\\frac{${Math.abs(numerator)}}{${denominator}}`
}

export const inlineMath = latex => `\\(${latex}\\)`
