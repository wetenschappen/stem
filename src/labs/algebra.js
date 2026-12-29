// Pure algebra voor het algebra-lab: uitdrukkingen herleiden en numeriek vergelijken.
// Gebruikt mathjs om te parseren en te rekenen, maar nooit eval of new Function.
// Toegelaten tekens: cijfers, letters, + - * / ^ ( ) . en (bij een vergelijking)
// één =, plus de functie sqrt( ) en de constante pi.
import { parse as mathParse } from 'mathjs'

const SYMBOLS = [
  ['\u2212', '-'], // − minteken
  ['\u00d7', '*'], // ×
  ['\u00b7', '*'], // ·
  ['\u22c5', '*'], // ⋅
  ['\u2217', '*'], // ∗
  ['\u00f7', '/'], // ÷
  [':', '/'], // delingsteken
  ['\u2044', '/'], // ⁄ breukstreep
  ['\u00b2', '^2'], // ²
  ['\u00b3', '^3'], // ³
]

// Proefwaarden voor de numerieke vergelijking. De eerste zeven waarden zijn
// niet-nul met voldoende positieve getallen voor vierkantswortels; bij één
// variabele gebruiken we alle elf waarden, inclusief 0 en negatieve getallen.
const PROBE_VALUES_SINGLE = [1, 2, 3, 5, 10, 0.5, -1, -2, -3, 0, -0.5]
const PROBE_VALUES_MULTIPLE = [1, 2, 3, 0.5, -1, -2, 0]
const MAX_PROBES = 2401
const MIN_COMPARABLE = 6
const TOLERANCE = 1e-9

const isDigit = character => character >= '0' && character <= '9'
const isLetter = character => (character >= 'a' && character <= 'z') || (character >= 'A' && character <= 'Z')

class AlgebraError extends Error {
  constructor(kind, message) {
    super(message)
    this.name = 'AlgebraError'
    this.kind = kind
  }
}

// Zet Nederlandse en typografische tekens om naar gewone rekenkundige tekens.
export function normalizeAlgebra(input) {
  let source = input === null || input === undefined ? '' : String(input)
  for (const [from, to] of SYMBOLS) source = source.split(from).join(to)
  source = source.replace(/[\u00a0\u2009\u202f]/g, ' ')
  // Decimale komma tussen cijfers wordt een punt: 0,5 -> 0.5.
  source = source.replace(/(\d),(\d)/g, '$1.$2')
  return source.replace(/\s+/g, ' ').trim()
}

// Splitst een aaneengesloten reeks letters in de speciale woorden sqrt en pi
// en losse variabeleletters. Zo werkt xy als x*y en 2pir als 2*pi*r.
function splitLetterRun(run, followedByOpenParen) {
  const items = []
  let position = 0
  while (position < run.length) {
    const rest = run.slice(position)
    if (rest === 'sqrt' && followedByOpenParen) {
      items.push({ type: 'function', name: 'sqrt' })
      position += 4
      continue
    }
    if (rest.startsWith('pi')) {
      items.push({ type: 'constant', name: 'pi' })
      position += 2
      continue
    }
    items.push({ type: 'letter', name: run[position], text: run[position] })
    position += 1
  }
  return items
}

function nextNonSpace(source, from) {
  let index = from
  while (index < source.length && /\s/.test(source[index])) index++
  return source[index] ?? ''
}

// Zet de genormaliseerde tekst om in tokens: getallen, losse letters, de
// constante pi, de functie sqrt, bewerkingen, haakjes en een eventueel =.
function tokenize(source) {
  const tokens = []
  let index = 0
  while (index < source.length) {
    const character = source[index]
    if (/\s/.test(character)) {
      index++
      continue
    }
    if (isDigit(character)) {
      const start = index
      while (index < source.length && isDigit(source[index])) index++
      if (source[index] === '.') {
        index++
        const decimalStart = index
        while (index < source.length && isDigit(source[index])) index++
        if (index === decimalStart) {
          throw new AlgebraError('invalid', 'De uitdrukking is niet volledig of ongeldig.')
        }
      }
      if (source[index] === '.') {
        throw new AlgebraError('invalid', 'De uitdrukking is niet volledig of ongeldig.')
      }
      tokens.push({ type: 'number', text: source.slice(start, index) })
      continue
    }
    if (isLetter(character)) {
      const start = index
      while (index < source.length && isLetter(source[index])) index++
      const run = source.slice(start, index)
      const followedByOpenParen = nextNonSpace(source, index) === '('
      if (run === 'sqrt' && !followedByOpenParen) {
        throw new AlgebraError('invalid', 'De uitdrukking is niet volledig of ongeldig.')
      }
      tokens.push(...splitLetterRun(run, followedByOpenParen))
      continue
    }
    if (character === '+' || character === '-' || character === '*' || character === '/' || character === '^') {
      tokens.push({ type: 'operator', text: character })
      index++
      continue
    }
    if (character === '(' || character === ')') {
      tokens.push({ type: character === '(' ? 'lparen' : 'rparen', text: character })
      index++
      continue
    }
    if (character === '=') {
      tokens.push({ type: 'equals', text: '=' })
      index++
      continue
    }
    if (character === '.') {
      throw new AlgebraError('invalid', 'De uitdrukking is niet volledig of ongeldig.')
    }
    throw new AlgebraError('invalid', `Onbekend teken "${character}".`)
  }
  return tokens
}

// Voegt expliciete * toe waar de leerling een impliciet product schrijft:
// 2x, 3(x+1), (x+1)(x-1), xy, x(y+2) en 2sqrt(9).
function needsMultiply(previous, current) {
  if (!previous) return false
  const afterValue = ['number', 'letter', 'constant', 'rparen'].includes(previous.type)
  if (!afterValue) return false
  if (current.type === 'number') {
    if (previous.type === 'number') {
      throw new AlgebraError('invalid', 'De uitdrukking is niet volledig of ongeldig.')
    }
    if (previous.type === 'letter' || previous.type === 'constant') {
      throw new AlgebraError('invalid', 'De uitdrukking is niet volledig of ongeldig.')
    }
    return true
  }
  if (['letter', 'constant', 'lparen', 'function'].includes(current.type)) return true
  return false
}

function tokensToMath(tokens) {
  let source = ''
  let previous = null
  for (const token of tokens) {
    if (token.type === 'function') {
      // sqrt moet op een haakje volgen; de haakjes zelf komen als lparen.
      source += 'sqrt'
      previous = token
      continue
    }
    if (previous?.type === 'function' && token.type !== 'lparen') {
      throw new AlgebraError('invalid', 'De uitdrukking is niet volledig of ongeldig.')
    }
    if (needsMultiply(previous, token)) source += '*'
    if (token.type === 'constant') source += 'pi'
    else source += token.text
    previous = token
  }
  if (previous?.type === 'function') {
    throw new AlgebraError('invalid', 'De uitdrukking is niet volledig of ongeldig.')
  }
  return source
}

function collectLetters(tokens) {
  const letters = []
  for (const token of tokens) {
    if (token.type === 'letter' && !letters.includes(token.name)) letters.push(token.name)
  }
  return letters
}

// Geeft de unieke variabeleletters van een uitdrukking, zonder pi en sqrt.
export function lettersIn(expression) {
  const normalized = normalizeAlgebra(expression)
  if (!normalized) return []
  const letters = []
  let index = 0
  while (index < normalized.length) {
    if (!isLetter(normalized[index])) {
      index++
      continue
    }
    const start = index
    while (index < normalized.length && isLetter(normalized[index])) index++
    const run = normalized.slice(start, index)
    const followedByOpenParen = nextNonSpace(normalized, index) === '('
    if (run === 'sqrt' && !followedByOpenParen) continue
    for (const item of splitLetterRun(run, followedByOpenParen)) {
      if (item.type === 'letter' && !letters.includes(item.name)) letters.push(item.name)
    }
  }
  return letters
}

// Parseert een algebraïsche uitdrukking of vergelijking.
// Standaard is één = toegelaten; bij het controleren van een antwoord niet.
export function parseAlgebra(input, options = {}) {
  const allowEquation = options?.allowEquation !== false
  const normalized = normalizeAlgebra(input)
  if (!normalized) return { kind: 'empty', message: 'Typ een uitdrukking.' }
  try {
    const tokens = tokenize(normalized)
    if (!tokens.length) return { kind: 'empty', message: 'Typ een uitdrukking.' }
    const equalsCount = tokens.filter(token => token.type === 'equals').length
    if (equalsCount > 1) {
      return { kind: 'invalid', message: 'Gebruik hoogstens één "=".' }
    }
    if (equalsCount === 1 && !allowEquation) {
      return { kind: 'invalid', message: 'Typ alleen de uitdrukking, zonder "=".' }
    }
    let leftTokens = tokens
    let rightTokens = null
    if (equalsCount === 1) {
      const equalsIndex = tokens.findIndex(token => token.type === 'equals')
      leftTokens = tokens.slice(0, equalsIndex)
      rightTokens = tokens.slice(equalsIndex + 1)
      if (!leftTokens.length || !rightTokens.length) {
        return { kind: 'invalid', message: 'De uitdrukking is niet volledig of ongeldig.' }
      }
    }
    const left = mathParse(tokensToMath(leftTokens))
    const right = rightTokens ? mathParse(tokensToMath(rightTokens)) : null
    const letters = collectLetters(tokens)
    return {
      kind: 'parsed',
      normalized,
      equation: Boolean(right),
      left,
      right,
      ast: right ? null : left,
      letters,
    }
  } catch (error) {
    if (error instanceof AlgebraError) return { kind: 'invalid', message: error.message }
    // mathjs geeft een foutmelding bij onvolledige of ongeldige syntax.
    return { kind: 'invalid', message: 'De uitdrukking is niet volledig of ongeldig.' }
  }
}

// Maakt de proefwaardecombinaties voor de gegeven variabelen.
function buildProbes(names) {
  if (!names.length) return [{}]
  if (names.length === 1) {
    return PROBE_VALUES_SINGLE.map(value => ({ [names[0]]: value }))
  }
  const probes = [{}]
  for (const name of names) {
    const next = []
    for (const probe of probes) {
      for (const value of PROBE_VALUES_MULTIPLE) {
        if (next.length >= MAX_PROBES) break
        next.push({ ...probe, [name]: value })
      }
    }
    probes.splice(0, probes.length, ...next)
  }
  return probes
}

function evaluateAt(node, scope) {
  try {
    const value = node.evaluate(scope)
    return typeof value === 'number' && Number.isFinite(value) ? value : null
  } catch {
    return null
  }
}

// Controleert of twee algebraïsche uitdrukkingen op proefwaarden dezelfde
// waarden geven. Een constante zoals 21 werkt zonder variabelen.
export function checkAlgebraInput(input, expected, variables) {
  const expectedNormalized = normalizeAlgebra(expected)
  const expectedLetters = lettersIn(expectedNormalized)
  let allowed
  if (variables === undefined || variables === null) {
    allowed = expectedLetters
  } else {
    if (!Array.isArray(variables)
      || !variables.every(letter => typeof letter === 'string' && /^[A-Za-z]$/.test(letter))) {
      return { kind: 'invalid', message: 'De lijst met letters is ongeldig.', expected: expectedNormalized }
    }
    allowed = [...new Set(variables)]
  }
  const expectedParsed = parseAlgebra(expectedNormalized, { allowEquation: false })
  if (expectedParsed.kind === 'empty') {
    return { kind: 'invalid', message: 'De verwachte uitdrukking is ongeldig.', expected: null }
  }
  if (expectedParsed.kind !== 'parsed') {
    return { kind: 'invalid', message: expectedParsed.message, expected: null }
  }
  const unknownExpected = expectedLetters.find(letter => !allowed.includes(letter))
  if (unknownExpected) {
    return { kind: 'invalid', message: `Onbekende letter "${unknownExpected}".`, expected: expectedNormalized }
  }
  const parsed = parseAlgebra(input, { allowEquation: false })
  if (parsed.kind === 'empty') {
    return { kind: 'empty', message: 'Typ een uitdrukking.', expected: expectedNormalized }
  }
  if (parsed.kind !== 'parsed') {
    return { kind: 'invalid', message: parsed.message, expected: expectedNormalized }
  }
  const unknown = parsed.letters.find(letter => !allowed.includes(letter))
  if (unknown) {
    return { kind: 'invalid', message: `Onbekende letter "${unknown}".`, expected: expectedNormalized }
  }
  const probeNames = allowed.length ? allowed : []
  const probes = buildProbes(probeNames)
  let comparable = 0
  for (const probe of probes) {
    const expectedValue = evaluateAt(expectedParsed.left, probe)
    if (expectedValue === null) continue
    const inputValue = evaluateAt(parsed.left, probe)
    if (inputValue === null) continue
    comparable++
    if (Math.abs(expectedValue - inputValue) >= TOLERANCE) {
      return { kind: 'incorrect', message: 'Niet juist.', expected: expectedNormalized }
    }
  }
  const required = probeNames.length === 0 ? 1 : MIN_COMPARABLE
  if (comparable < required) {
    return { kind: 'invalid', message: 'De uitdrukking kan niet gecontroleerd worden bij voldoende waarden.', expected: expectedNormalized }
  }
  return { kind: 'correct', message: 'Juist!', expected: expectedNormalized }
}

function cleanLatex(text) {
  return text
    // mathjs zet letters die met eenheden botsen in \mathrm{}. Haal die klemmen
    // weg, maar houd een spatie na een commando zoals \cdot.
    .replace(/([A-Za-z])\\mathrm\{([A-Za-z])\}/g, '$1 $2')
    .replace(/\\mathrm\{([A-Za-z])\}/g, '$1')
    .replace(/~/g, '')
    .replace(/(\d)\.(\d+)/g, '$1{,}$2')
    .trim()
}

// Zet een algebraïsche uitdrukking of vergelijking om naar LaTeX voor MathText.
// Geeft null als de uitdrukking niet parseert.
export function algebraLatex(expression) {
  const parsed = parseAlgebra(expression)
  if (parsed.kind !== 'parsed') return null
  try {
    const left = cleanLatex(parsed.left.toTex())
    if (!parsed.right) return left
    const right = cleanLatex(parsed.right.toTex())
    return `${left}=${right}`
  } catch {
    return null
  }
}

// Contractcontrole voor een labconfiguratie van het type algebra.
// Dezelfde regels als de lescontrole: 1–4 opgaven, unieke id's, minstens
// context of expression, 1–4 stappen, geldige prompt/expected/hint/explanation.
export function checkAlgebraLab(lab, where = 'lab') {
  const fail = (field, reason) => { throw new Error(`${field}: ${reason}`) }
  const requireText = (value, field) => {
    if (typeof value !== 'string' || !value.trim()) fail(field, 'tekst ontbreekt')
  }
  if (!lab || typeof lab !== 'object' || Array.isArray(lab)) fail(where, 'verwacht een labobject')
  if (!Array.isArray(lab.problems) || lab.problems.length < 1 || lab.problems.length > 4) {
    fail(`${where}.problems`, 'verwacht één tot vier opgaven')
  }
  const ids = new Set()
  lab.problems.forEach((problem, index) => {
    const path = `${where}.problems[${index}]`
    if (!problem || typeof problem !== 'object' || Array.isArray(problem)) fail(path, 'verwacht een opgaveobject')
    requireText(problem.id, `${path}.id`)
    if (ids.has(problem.id)) fail(`${path}.id`, `dubbele waarde "${problem.id}"`)
    ids.add(problem.id)
    for (const key of ['context', 'expression']) {
      if (problem[key] !== undefined) requireText(problem[key], `${path}.${key}`)
    }
    if (problem.context === undefined && problem.expression === undefined) {
      fail(path, 'verwacht minstens context of expression')
    }
    if (problem.expression !== undefined) {
      const parsed = parseAlgebra(problem.expression)
      if (parsed.kind !== 'parsed') fail(`${path}.expression`, `ongeldige uitdrukking (${parsed.message ?? parsed.kind})`)
    }
    let variables
    if (problem.variables !== undefined) {
      if (!Array.isArray(problem.variables)
        || !problem.variables.every(letter => typeof letter === 'string' && /^[A-Za-z]$/.test(letter))) {
        fail(`${path}.variables`, 'verwacht een lijst losse letters')
      }
      if (new Set(problem.variables).size !== problem.variables.length) {
        fail(`${path}.variables`, 'dubbele waarde')
      }
      variables = problem.variables
    }
    if (!Array.isArray(problem.steps) || problem.steps.length < 1 || problem.steps.length > 4) {
      fail(`${path}.steps`, 'verwacht één tot vier stappen')
    }
    problem.steps.forEach((step, stepIndex) => {
      const stepPath = `${path}.steps[${stepIndex}]`
      if (!step || typeof step !== 'object' || Array.isArray(step)) fail(stepPath, 'verwacht een stapobject')
      requireText(step.prompt, `${stepPath}.prompt`)
      requireText(step.expected, `${stepPath}.expected`)
      const checked = checkAlgebraInput(step.expected, step.expected, variables)
      if (checked.kind !== 'correct') fail(`${stepPath}.expected`, `ongeldige uitdrukking (${checked.message})`)
      for (const key of ['hint', 'explanation']) {
        if (step[key] !== undefined) requireText(step[key], `${stepPath}.${key}`)
      }
    })
  })
}
