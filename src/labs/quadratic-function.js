import { formatDecimal } from './plot.js'

export const quadraticValue = (a, p, q, x) => a * (x - p) ** 2 + q

const magnitude = number => formatDecimal(Math.abs(number)).replace(',', '{,}')
const signed = number => number === 0 ? '' : `${number < 0 ? '-' : '+'}${magnitude(number)}`

export function quadraticFormula(a, p, q) {
  if (a === 0) return `f(x)=${q < 0 ? '-' : ''}${magnitude(q)}`
  const coefficient = Math.abs(a) === 1 ? (a < 0 ? '-' : '') : `${a < 0 ? '-' : ''}${magnitude(a)}`
  const square = p === 0 ? 'x^2' : `(x${signed(-p)})^2`
  return `f(x)=${coefficient}${square}${signed(q)}`
}

export function quadraticObservation(a, baseline = 1) {
  if (a === 0) return 'Horizontale rechte, geen parabool.'
  const direction = a > 0 ? 'Dalparabool' : 'Bergparabool'
  const scale = Math.abs(a) / Math.abs(baseline)
  const shape = scale > 1 ? 'smaller' : scale < 1 ? 'breder' : 'even breed'
  return `${direction}, ${shape}.`
}

export const quadraticTrials = [
  { id: 'richting', target: -1, question: 'Wat als a van 1 naar −1 gaat?', choices: ['Opent omhoog', 'Opent omlaag'], answer: 1 },
  { id: 'breedte', target: 2, question: 'Wat als a van 1 naar 2 gaat?', choices: ['Wordt smaller', 'Wordt breder'], answer: 0 },
]
