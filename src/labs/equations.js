import { fraction, inlineMath, numberLatex } from '../guided/rational.js'

export { fraction, inlineMath, numberLatex }

// Eén onbekende. Een lid [a, b] betekent ax + b. Invoergegevens zijn gehele
// getallen; na de deling op het einde kan b een vereenvoudigde breuk [p, q] zijn.
const asFraction = value => Array.isArray(value) ? value : [value, 1]

const variableLatex = coefficient => coefficient === 1 ? 'x' : coefficient === -1 ? '-x' : `${coefficient}x`
const signedLatex = (value, withX = false) => `${value < 0 ? '-' : '+'}${withX ? variableLatex(Math.abs(value)) : Math.abs(value)}`
const sideLatex = ([a, b]) => a ? `${variableLatex(a)}${b ? signedLatex(b) : ''}` : numberLatex(b)
export const equationLatex = ({ left, right }) => `${sideLatex(left)}=${sideLatex(right)}`

// Een vaste strategie houdt deze eerste oefening doelgericht. Andere geldige
// oplossingsroutes bestaan: feedback onderscheidt die van ongeldige stappen.
export function equationRun(original) {
  const { left: [a], right: [c] } = original
  if (a === c) throw new RangeError('De vergelijking moet precies één oplossing hebben.')
  const steps = []
  let current = original
  function record(operation, after) {
    steps.push({ before: current, operation, after })
    current = after
  }
  if (c) {
    const [a, b] = current.left
    const [, d] = current.right
    record({ kind: 'variable', value: -c, side: 'rechts' }, { left: [a - c, b], right: [0, d] })
  }
  if (current.left[1]) {
    const [a, b] = current.left
    const [, d] = current.right
    record({ kind: 'constant', value: -b, side: 'links' }, { left: [a, 0], right: [0, d - b] })
  }
  if (current.left[0] !== 1) {
    const [a] = current.left
    const [, d] = current.right
    const [p, q] = fraction(d, a)
    record({ kind: 'divide', value: a, side: 'links' }, { left: [1, 0], right: [0, q === 1 ? p : [p, q]] })
  }
  return { steps, solution: current.right[1] }
}

export function operationMath({ kind, value }) {
  return kind === 'divide' ? `\\div ${value < 0 ? `(${value})` : value}` : signedLatex(value, kind === 'variable')
}

export function operationTarget({ kind, value, side }) {
  if (kind === 'divide') return `Maak van ${inlineMath(variableLatex(value))} alleen ${inlineMath('x')}.`
  const term = kind === 'variable' ? variableLatex(-value) : signedLatex(-value)
  return `Werk ${inlineMath(term)} ${side} weg.`
}

export function operationChoices(operation, rotation = 0) {
  const label = (op, side) => `${inlineMath(operationMath(op))} ${side}`
  const options = [
    { id: 'both', text: label(operation, 'aan beide leden') },
    { id: 'one', text: label(operation, `alleen ${operation.side}`) },
    { id: 'opposite', text: label({ ...operation, value: -operation.value }, 'aan beide leden') },
  ]
  const offset = rotation % options.length
  return [...options.slice(offset), ...options.slice(0, offset)]
}

export function substitution([a, b], value) {
  const [p, q] = asFraction(value)
  const factor = p < 0 ? `(${numberLatex(value)})` : numberLatex(value)
  return {
    expression: a ? `${a}\\cdot ${factor}${b ? signedLatex(b) : ''}` : String(b),
    result: fraction(a * p + b * q, q),
  }
}
