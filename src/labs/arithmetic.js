// Pure rekenkunde voor het rekenlab: +, -, *, /, :, ^, haakjes, unary + en -,
// %, sqrt( ) en abs( ), gehele getallen, decimalen met komma of punt en breuken als a/b.
// Geen eval, new Function of mathjs: elke waarde is een exacte breuk [teller, noemer].
import { fraction, numberLatex } from '../guided/rational.js'

const MINUS = '−'
const MAX_DIGITS = 15
const OPERATORS = new Set(['+', '-', '*', '/', ':', '^', '%'])
const FUNCTIONS = new Set(['sqrt', 'abs'])
const SYMBOLS = [
  ['\u2212', '-'], // − minteken
  ['\u00d7', '*'], // ×
  ['\u00b7', '*'], // ·
  ['\u22c5', '*'], // ⋅
  ['\u00f7', '/'], // ÷
  ['\u2044', '/'], // ⁄ breukstreep
]
const PRECEDENCE = { '+': 1, '-': 1, '*': 2, '/': 2, ':': 2, '^': 3 }

class ArithmeticError extends Error {
  constructor(kind, message) {
    super(message)
    this.name = 'ArithmeticError'
    this.kind = kind
  }
}

const isDigit = character => character >= '0' && character <= '9'

// Normaliseert wiskundige tekens zoals −, ×, · en ÷ en verwijdert randspatie.
export function normalizeArithmetic(input) {
  let source = input === null || input === undefined ? '' : String(input)
  for (const [from, to] of SYMBOLS) source = source.split(from).join(to)
  return source.replace(/\u00a0/g, ' ').trim()
}

function decimalFraction(raw) {
  const [whole, decimals = ''] = raw.split(/[.,]/)
  const digits = `${whole}${decimals}`
  if (decimals.length > MAX_DIGITS || digits.replace(/^0+/, '').length > MAX_DIGITS) {
    throw new ArithmeticError('invalid', 'Het getal is te groot.')
  }
  const numerator = Number(digits)
  const denominator = 10 ** decimals.length
  if (!Number.isSafeInteger(numerator) || !Number.isSafeInteger(denominator)) {
    throw new ArithmeticError('invalid', 'Het getal is te groot.')
  }
  return fraction(numerator, denominator)
}

function tokenize(source) {
  const tokens = []
  let index = 0
  while (index < source.length) {
    const char = source[index]
    if (/\s/.test(char)) {
      index++
      continue
    }
    if (isDigit(char)) {
      const start = index
      while (index < source.length && isDigit(source[index])) index++
      if (source[index] === ',' || source[index] === '.') {
        const separator = source[index]
        index++
        const decimalStart = index
        while (index < source.length && isDigit(source[index])) index++
        if (index === decimalStart) {
          throw new ArithmeticError('invalid',
            separator === ',' ? 'Er ontbreekt een cijfer na de komma.' : 'Er ontbreekt een cijfer na de punt.')
        }
        if (source[index] === ',' || source[index] === '.') {
          throw new ArithmeticError('invalid', 'Gebruik één decimaalteken per getal.')
        }
      }
      const raw = source.slice(start, index)
      tokens.push({ type: 'number', value: decimalFraction(raw), raw, start })
      continue
    }
    if (OPERATORS.has(char)) {
      tokens.push({ type: 'operator', value: char, start: index })
      index++
      continue
    }
    if (char === '(' || char === ')') {
      tokens.push({ type: char === '(' ? 'lparen' : 'rparen', start: index })
      index++
      continue
    }
    if (char === '\u221a') { // √ als wortelteken
      tokens.push({ type: 'function', value: 'sqrt', start: index })
      index++
      continue
    }
    if (char >= 'a' && char <= 'z') {
      const start = index
      while (index < source.length && source[index] >= 'a' && source[index] <= 'z') index++
      const name = source.slice(start, index)
      if (!FUNCTIONS.has(name)) throw new ArithmeticError('invalid', `Onbekend teken "${name}".`)
      tokens.push({ type: 'function', value: name, start })
      continue
    }
    if (char === ',' || char === '.') {
      throw new ArithmeticError('invalid', 'Er ontbreekt een getal voor de komma of punt.')
    }
    throw new ArithmeticError('invalid', `Onbekend teken "${char}".`)
  }
  return tokens
}

// Recursieve daling met de gewone voorrang: haakjes, functie, %
// (postfix), macht ^ (rechts associatief), unair teken, * / :, + -.
// Zo is -3^2 = -(3^2) = -9 en (-3)^2 = 9.
function parseTokens(tokens) {
  if (!tokens.length) throw new ArithmeticError('empty', 'Typ een getal of een uitdrukking.')
  let position = 0
  const peek = () => tokens[position]

  function parseExpression() {
    let node = parseTerm()
    while (peek()?.type === 'operator' && (peek().value === '+' || peek().value === '-')) {
      const operator = tokens[position++].value
      node = { type: 'binary', operator, left: node, right: parseTerm() }
    }
    return node
  }

  function parseTerm() {
    let node = parseUnary()
    while (peek()?.type === 'operator' && ['*', '/', ':'].includes(peek().value)) {
      const operator = tokens[position++].value
      node = { type: 'binary', operator, left: node, right: parseUnary() }
    }
    return node
  }

  function parseUnary() {
    const token = peek()
    if (token?.type === 'operator' && (token.value === '+' || token.value === '-')) {
      position++
      return { type: 'unary', operator: token.value, operand: parseUnary() }
    }
    return parsePower()
  }

  function parsePower() {
    const base = parsePostfix()
    if (peek()?.type === 'operator' && peek().value === '^') {
      position++
      return { type: 'binary', operator: '^', left: base, right: parseUnary() }
    }
    return base
  }

  function parsePostfix() {
    let node = parsePrimary()
    while (peek()?.type === 'operator' && peek().value === '%') {
      position++
      node = { type: 'percent', operand: node }
    }
    return node
  }

  function parsePrimary() {
    const token = peek()
    if (!token) throw new ArithmeticError('invalid', 'De uitdrukking is niet volledig.')
    if (token.type === 'number') {
      position++
      return { type: 'number', value: token.value, raw: token.raw }
    }
    if (token.type === 'function') {
      position++
      const argument = peek()?.type === 'lparen' ? parsePrimary() : parsePower()
      return { type: 'function', name: token.value, argument }
    }
    if (token.type === 'lparen') {
      position++
      if (peek()?.type === 'rparen') {
        throw new ArithmeticError('invalid', 'Er ontbreekt een getal tussen de haakjes.')
      }
      const node = parseExpression()
      if (peek()?.type !== 'rparen') {
        throw new ArithmeticError('invalid', 'Er ontbreekt een sluitend haakje.')
      }
      position++
      return node
    }
    if (token.type === 'rparen') throw new ArithmeticError('invalid', 'Er ontbreekt een getal voor het haakje.')
    throw new ArithmeticError('invalid', 'Er ontbreekt een getal.')
  }

  const ast = parseExpression()
  const rest = peek()
  if (rest?.type === 'rparen') throw new ArithmeticError('invalid', 'Er staat een sluitend haakje te veel.')
  if (rest?.type === 'number') throw new ArithmeticError('invalid', 'Tussen twee getallen ontbreekt een bewerkingsteken.')
  if (rest?.type === 'lparen') throw new ArithmeticError('invalid', 'Zet een bewerkingsteken voor de haakjes.')
  if (rest) throw new ArithmeticError('invalid', 'De uitdrukking is niet geldig.')
  return ast
}

// Parseert zonder te rekenen. Geeft bij fouten een korte Nederlandse melding.
export function parseArithmetic(input) {
  const normalized = normalizeArithmetic(input)
  if (!normalized) return { kind: 'empty', message: 'Typ een getal of een uitdrukking.' }
  try {
    const ast = parseTokens(tokenize(normalized))
    return { kind: 'parsed', ast, normalized }
  } catch (error) {
    if (error instanceof ArithmeticError) return { kind: error.kind, message: error.message }
    throw error
  }
}

function checkedFraction(numerator, denominator) {
  if (!Number.isSafeInteger(numerator) || !Number.isSafeInteger(denominator)) {
    throw new ArithmeticError('invalid', 'Het getal is te groot.')
  }
  if (denominator === 0) throw new ArithmeticError('division-by-zero', 'Delen door nul kan niet.')
  return fraction(numerator, denominator)
}

function powerFraction([numerator, denominator], exponent) {
  if (!Number.isSafeInteger(exponent)) throw new ArithmeticError('invalid', 'De exponent moet een geheel getal zijn.')
  if (Math.abs(exponent) > 1000) throw new ArithmeticError('invalid', 'De exponent is te groot.')
  if (exponent === 0) {
    if (numerator === 0) throw new ArithmeticError('invalid', 'Nul tot de macht nul kan niet.')
    return [1, 1]
  }
  if (exponent < 0) {
    if (numerator === 0) throw new ArithmeticError('division-by-zero', 'Delen door nul kan niet.')
    ;[numerator, denominator] = [denominator, numerator]
    exponent = -exponent
  }
  let resultNumerator = 1
  let resultDenominator = 1
  for (let i = 0; i < exponent; i++) {
    resultNumerator *= numerator
    resultDenominator *= denominator
    if (!Number.isSafeInteger(resultNumerator) || !Number.isSafeInteger(resultDenominator)) {
      throw new ArithmeticError('invalid', 'Het getal is te groot.')
    }
  }
  return checkedFraction(resultNumerator, resultDenominator)
}

function exactSquareRoot(value) {
  if (value < 0) return null
  let root = Math.floor(Math.sqrt(value))
  while (root * root > value) root--
  while ((root + 1) * (root + 1) <= value) root++
  return root * root === value ? root : null
}

function squareRootFraction([numerator, denominator]) {
  if (numerator < 0) {
    throw new ArithmeticError('invalid', 'De vierkantswortel van een negatief getal bestaat niet in de reële getallen.')
  }
  const rootNumerator = exactSquareRoot(numerator)
  const rootDenominator = exactSquareRoot(denominator)
  if (rootNumerator === null || rootDenominator === null) {
    throw new ArithmeticError('invalid', 'De vierkantswortel is niet exact.')
  }
  return checkedFraction(rootNumerator, rootDenominator)
}

function evaluateNode(node) {
  if (node.type === 'number') return node.value
  if (node.type === 'unary') {
    const [numerator, denominator] = evaluateNode(node.operand)
    return fraction(node.operator === '-' ? -numerator : numerator, denominator)
  }
  if (node.type === 'percent') {
    const [numerator, denominator] = evaluateNode(node.operand)
    return checkedFraction(numerator, denominator * 100)
  }
  if (node.type === 'function') {
    const value = evaluateNode(node.argument)
    if (node.name === 'sqrt') return squareRootFraction(value)
    if (node.name === 'abs') return [Math.abs(value[0]), value[1]]
    throw new ArithmeticError('invalid', 'Onbekende functie.')
  }
  const [leftNumerator, leftDenominator] = evaluateNode(node.left)
  const [rightNumerator, rightDenominator] = evaluateNode(node.right)
  switch (node.operator) {
    case '+':
      return checkedFraction(leftNumerator * rightDenominator + rightNumerator * leftDenominator,
        leftDenominator * rightDenominator)
    case '-':
      return checkedFraction(leftNumerator * rightDenominator - rightNumerator * leftDenominator,
        leftDenominator * rightDenominator)
    case '*':
      return checkedFraction(leftNumerator * rightNumerator, leftDenominator * rightDenominator)
    case '/':
    case ':':
      if (rightNumerator === 0) throw new ArithmeticError('division-by-zero', 'Delen door nul kan niet.')
      return checkedFraction(leftNumerator * rightDenominator, leftDenominator * rightNumerator)
    case '^':
      if (rightDenominator !== 1) throw new ArithmeticError('invalid', 'De exponent moet een geheel getal zijn.')
      return powerFraction([leftNumerator, leftDenominator], rightNumerator)
    default:
      throw new ArithmeticError('invalid', 'Onbekende bewerking.')
  }
}

// Rekent exact uit. Onderscheidt lege invoer, ongeldige invoer, deling door nul
// en een geldige waarde [teller, noemer].
export function evaluateArithmetic(input) {
  const parsed = parseArithmetic(input)
  if (parsed.kind !== 'parsed') return parsed
  try {
    const value = evaluateNode(parsed.ast)
    return { kind: 'value', value, normalized: parsed.normalized, ast: parsed.ast }
  } catch (error) {
    if (error instanceof ArithmeticError) return { kind: error.kind, message: error.message }
    throw error
  }
}

// Vergelijkt de exacte waarde van de invoer met die van de verwachte uitdrukking.
// 2/4 en 0,5 zijn dus gelijk, maar -1 en 1 niet.
export function checkArithmeticInput(input, expected) {
  const expectedResult = evaluateArithmetic(expected)
  if (expectedResult.kind !== 'value') {
    return { kind: 'invalid', message: 'De verwachte uitdrukking is ongeldig.', expected: null }
  }
  const result = evaluateArithmetic(input)
  if (result.kind !== 'value') return { ...result, expected: expectedResult.value }
  const [numerator, denominator] = result.value
  const [expectedNumerator, expectedDenominator] = expectedResult.value
  const correct = numerator === expectedNumerator && denominator === expectedDenominator
  return {
    kind: correct ? 'correct' : 'incorrect',
    value: result.value,
    expected: expectedResult.value,
    message: correct ? 'Juist!' : 'Niet juist.',
  }
}

function exactParts(value) {
  if (Array.isArray(value)) {
    if (value.length !== 2) return null
    const [numerator, denominator] = value
    if (!Number.isSafeInteger(numerator) || !Number.isSafeInteger(denominator) || denominator === 0) return null
    return fraction(numerator, denominator)
  }
  if (typeof value === 'number' && Number.isSafeInteger(value)) return fraction(value, 1)
  return null
}

// Korte exacte voorstelling van een waarde: −3, 1/2 of met latex -\frac{1}{2}.
export function formatArithmeticResult(value, options = {}) {
  const parts = exactParts(value)
  if (!parts) return null
  const { latex = false } = options ?? {}
  const [numerator, denominator] = parts
  if (latex) return numberLatex(parts)
  if (denominator === 1) return String(numerator).replace('-', MINUS)
  return `${numerator < 0 ? MINUS : ''}${Math.abs(numerator)}/${denominator}`
}

const decimalLatex = raw => raw.replace('.', ',').replace(',', '{,}')

function latexNode(node) {
  if (node.type === 'number') return decimalLatex(node.raw)
  if (node.type === 'percent') {
    const operand = latexNode(node.operand)
    return `${node.operand.type === 'number' ? operand : `(${operand})`}\\%`
  }
  if (node.type === 'function') {
    const argument = latexNode(node.argument)
    return node.name === 'sqrt' ? `\\sqrt{${argument}}` : `\\left|${argument}\\right|`
  }
  if (node.type === 'unary') {
    const operand = latexNode(node.operand)
    return `${node.operator}${node.operand.type === 'number' ? operand : `(${operand})`}`
  }
  if (node.operator === '/') return `\\frac{${latexNode(node.left)}}{${latexNode(node.right)}}`
  if (node.operator === '^') {
    const base = node.left.type === 'number' ? latexNode(node.left) : `(${latexNode(node.left)})`
    const exponent = node.right.type === 'binary' && (node.right.operator === '+' || node.right.operator === '-')
      ? `(${latexNode(node.right)})`
      : latexNode(node.right)
    return `${base}^{${exponent}}`
  }
  const left = latexChild(node, node.left, 'left')
  const right = latexChild(node, node.right, 'right')
  const operator = { '+': '+', '-': '-', '*': '\\cdot', ':': '\\div' }[node.operator]
  return `${left} ${operator} ${right}`
}

function latexChild(parent, child, side) {
  const text = latexNode(child)
  if (child.type === 'number' || child.type === 'function' || child.type === 'percent') return text
  if (child.type === 'unary') {
    if (parent.operator === '*' || parent.operator === ':' || side === 'right') return `(${text})`
    return text
  }
  const own = PRECEDENCE[child.operator] ?? 0
  const outer = PRECEDENCE[parent.operator] ?? 0
  if (own < outer) return `(${text})`
  if (side === 'right' && own === outer && parent.operator === '-') return `(${text})`
  return text
}

// Zet een geldige rekenuitdrukking om naar LaTeX voor MathText/KaTeX.
export function arithmeticLatex(input) {
  const parsed = parseArithmetic(input)
  if (parsed.kind !== 'parsed') return null
  return latexNode(parsed.ast)
}
