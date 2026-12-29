// Pure wiskunde voor coördinaten, vectoren en rechten in het vlak.
// Alle berekeningen met componenten gebruiken exacte breuken via
// src/guided/rational.js; invoer wordt exact gecontroleerd via
// src/labs/arithmetic.js.
// Geen Vue-imports: de lescontrole en Node-tests lezen dit bestand rechtstreeks in.
import { checkArithmeticInput, evaluateArithmetic } from './arithmetic.js'
import { fraction } from '../guided/rational.js'

const MINUS = '−'

// Leest een koppel als [x, y] uit een array of een object { x, y }.
export function toPair(value) {
  if (Array.isArray(value) && value.length === 2) return [value[0], value[1]]
  if (value && typeof value === 'object' && !Array.isArray(value)
    && typeof value.x === 'number' && typeof value.y === 'number') {
    return [value.x, value.y]
  }
  return null
}

// Zet een JS-getal om in een exacte breuk [teller, noemer]. Gehele getallen,
// halve getallen en gewone decimale getallen worden exact bewaard.
export function numberToFraction(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return null
  if (Number.isInteger(value)) return fraction(value, 1)
  const text = String(value)
  if (/^-?\d+(?:\.\d+)?$/.test(text)) {
    const negative = text.startsWith('-')
    const [whole, decimals = ''] = text.replace('-', '').split('.')
    const numerator = Number(`${whole}${decimals}`)
    const denominator = 10 ** decimals.length
    if (!Number.isSafeInteger(numerator) || !Number.isSafeInteger(denominator)) return null
    return fraction(negative ? -numerator : numerator, denominator)
  }
  const scaled = Math.round(value * 1e9)
  if (!Number.isSafeInteger(scaled)) return null
  return fraction(scaled, 1e9)
}

function fractionValue([numerator, denominator]) {
  if (numerator === 0) return 0
  return denominator === 1 ? numerator : numerator / denominator
}

function pairWithFractions(pair) {
  if (!pair) return null
  const first = numberToFraction(pair[0])
  const second = numberToFraction(pair[1])
  return first && second ? [first, second] : null
}

function combinePairs(a, b, operation) {
  const left = toPair(a)
  const right = toPair(b)
  if (!left || !right) return null
  const leftFractions = pairWithFractions(left)
  const rightFractions = pairWithFractions(right)
  if (!leftFractions || !rightFractions) return null
  return [0, 1].map(index => {
    const [ln, ld] = leftFractions[index]
    const [rn, rd] = rightFractions[index]
    const numerator = operation === 'subtract' ? ln * rd - rn * ld : ln * rd + rn * ld
    return fractionValue(fraction(numerator, ld * rd))
  })
}

export function addVectors(a, b) {
  return combinePairs(a, b, 'add')
}

export function subtractVectors(a, b) {
  return combinePairs(a, b, 'subtract')
}

export function scaleVector(a, k) {
  const pair = toPair(a)
  const factor = numberToFraction(k)
  if (!pair || !factor) return null
  const fractions = pairWithFractions(pair)
  if (!fractions) return null
  return fractions.map(([numerator, denominator]) => fractionValue(
    fraction(numerator * factor[0], denominator * factor[1])))
}

export function dotProduct(a, b) {
  const left = toPair(a)
  const right = toPair(b)
  if (!left || !right) return null
  const leftFractions = pairWithFractions(left)
  const rightFractions = pairWithFractions(right)
  if (!leftFractions || !rightFractions) return null
  const terms = leftFractions.map(([ln, ld], index) => {
    const [rn, rd] = rightFractions[index]
    return fraction(ln * rn, ld * rd)
  })
  return fractionValue(fraction(terms[0][0] * terms[1][1] + terms[1][0] * terms[0][1],
    terms[0][1] * terms[1][1]))
}

export function normSquared(a) {
  const pair = toPair(a)
  if (!pair) return null
  const fractions = pairWithFractions(pair)
  if (!fractions) return null
  const squares = fractions.map(([numerator, denominator]) =>
    fraction(numerator * numerator, denominator * denominator))
  return fractionValue(fraction(squares[0][0] * squares[1][1] + squares[1][0] * squares[0][1],
    squares[0][1] * squares[1][1]))
}

export function norm(a) {
  const squared = normSquared(a)
  return squared === null ? null : Math.sqrt(squared)
}

// True als input verschillend is van de nulvector en een scalair veelvoud is
// van expected: het uitwendig product input.x * expected.y - input.y * expected.x
// is dan exact nul.
export function isDirectionMultiple(input, expected) {
  const left = toPair(input)
  const right = toPair(expected)
  if (!left || !right) return false
  const leftFractions = pairWithFractions(left)
  const rightFractions = pairWithFractions(right)
  if (!leftFractions || !rightFractions) return false
  const [ax, ay] = leftFractions
  const [ex, ey] = rightFractions
  if (ax[0] === 0 && ay[0] === 0) return false
  if (ex[0] === 0 && ey[0] === 0) return false
  // ax * ey - ay * ex, met noemers vermenigvuldigd in één noemer.
  const crossNumerator = ax[0] * ey[0] * ay[1] * ex[1] - ay[0] * ex[0] * ax[1] * ey[1]
  return crossNumerator === 0
}

export function formatCoordinate(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return ''
  const rounded = Math.round(value * 1e6) / 1e6
  const text = rounded === 0 ? '0' : String(rounded)
  return text.replace('.', ',').replace('-', MINUS)
}

export function vectorText(v) {
  const pair = toPair(v)
  if (!pair || !pair.every(value => typeof value === 'number' && Number.isFinite(value))) return ''
  return `(${formatCoordinate(pair[0])}, ${formatCoordinate(pair[1])})`
}

// Parseert één component. Lege invoer krijgt een vaste korte melding; geldige
// invoer wordt exact als breuk [teller, noemer] bewaard.
export function parseComponent(input) {
  const raw = input === null || input === undefined ? '' : String(input).trim()
  if (!raw) return { kind: 'empty', message: 'Typ een getal.' }
  const result = evaluateArithmetic(input)
  if (result.kind === 'empty') return { kind: 'empty', message: 'Typ een getal.' }
  if (result.kind !== 'value') return { kind: result.kind, message: result.message }
  return { kind: 'value', value: result.value }
}

function fractionEquals(input, expected) {
  return input[0] * expected[1] === expected[0] * input[1]
}

// Controleert twee componenten. Met direction: true wordt elk niet-nul
// scalair veelvoud van expected aanvaard (voor richtingsvectoren).
export function checkComponents(inputX, inputY, expected, options = {}) {
  const x = parseComponent(inputX)
  if (x.kind !== 'value') return { kind: x.kind, message: x.message }
  const y = parseComponent(inputY)
  if (y.kind !== 'value') return { kind: y.kind, message: y.message }
  const target = toPair(expected)
  const targetFractions = target && pairWithFractions(target)
  if (!targetFractions) return { kind: 'invalid', message: 'Het verwachte antwoord is ongeldig.' }
  let correct
  if (options?.direction === true) {
    const [ex, ey] = targetFractions
    if ((x.value[0] === 0 && y.value[0] === 0) || (ex[0] === 0 && ey[0] === 0)) correct = false
    else {
      const crossNumerator = x.value[0] * ey[0] * y.value[1] * ex[1]
        - y.value[0] * ex[0] * x.value[1] * ey[1]
      correct = crossNumerator === 0
    }
  } else {
    correct = fractionEquals(x.value, targetFractions[0]) && fractionEquals(y.value, targetFractions[1])
  }
  return { kind: correct ? 'correct' : 'incorrect', message: correct ? 'Juist!' : 'Niet juist.' }
}

// Controleert een getalantwoord. Zonder tolerance gebeurt de controle exact via
// checkArithmeticInput; met tolerance geldt |waarde - verwacht| <= tolerance.
export function checkVectorNumber(input, expected, tolerance) {
  if (tolerance === undefined || tolerance === null) {
    const expectedText = typeof expected === 'number' ? String(expected) : expected
    return checkArithmeticInput(input, expectedText)
  }
  if (typeof tolerance !== 'number' || !Number.isFinite(tolerance) || tolerance < 0) {
    return { kind: 'invalid', message: 'De tolerantie is ongeldig.' }
  }
  let expectedFraction
  if (typeof expected === 'number') expectedFraction = numberToFraction(expected)
  else {
    const evaluated = evaluateArithmetic(expected)
    if (evaluated.kind !== 'value') return { kind: 'invalid', message: 'Het verwachte antwoord is ongeldig.' }
    expectedFraction = evaluated.value
  }
  if (!expectedFraction) return { kind: 'invalid', message: 'Het verwachte antwoord is ongeldig.' }
  const result = evaluateArithmetic(input)
  if (result.kind !== 'value') return result
  const [actualNumerator, actualDenominator] = result.value
  const [expectedNumerator, expectedDenominator] = expectedFraction
  const difference = fraction(actualNumerator * expectedDenominator - expectedNumerator * actualDenominator,
    actualDenominator * expectedDenominator)
  const absolute = fraction(Math.abs(difference[0]), difference[1])
  const toleranceFraction = numberToFraction(tolerance)
  if (!toleranceFraction) return { kind: 'invalid', message: 'De tolerantie is ongeldig.' }
  const correct = absolute[0] * toleranceFraction[1] <= toleranceFraction[0] * absolute[1]
  return {
    kind: correct ? 'correct' : 'incorrect',
    value: fractionValue(result.value),
    expected: fractionValue(expectedFraction),
    message: correct ? 'Juist!' : 'Niet juist.',
  }
}

export function checkChoice(selected, answerIndex) {
  if (selected === null || selected === undefined || selected === '') {
    return { kind: 'empty', message: 'Kies een antwoord.' }
  }
  if (!Number.isInteger(selected) || selected < 0) {
    return { kind: 'invalid', message: 'Kies een antwoord.' }
  }
  if (!Number.isInteger(answerIndex) || answerIndex < 0) {
    return { kind: 'invalid', message: 'Het juiste antwoord is ongeldig.' }
  }
  const correct = selected === answerIndex
  return { kind: correct ? 'correct' : 'incorrect', message: correct ? 'Juist!' : 'Niet juist.' }
}

// Snijdt de rechte door point met richting direction met het zichtbare venster
// range. Geeft de twee eindpunten van het zichtbare lijnstuk of null.
export function visibleLineSegment(point, direction, range) {
  const p = toPair(point)
  const d = toPair(direction)
  if (!p || !d || !range || !Array.isArray(range.x) || !Array.isArray(range.y)) return null
  const [px, py] = p
  const [dx, dy] = d
  if (![px, py, dx, dy].every(value => typeof value === 'number' && Number.isFinite(value))) return null
  if (dx === 0 && dy === 0) return null
  const xMin = Math.min(range.x[0], range.x[1])
  const xMax = Math.max(range.x[0], range.x[1])
  const yMin = Math.min(range.y[0], range.y[1])
  const yMax = Math.max(range.y[0], range.y[1])
  if (![xMin, xMax, yMin, yMax].every(Number.isFinite)) return null
  let tMin = -Infinity
  let tMax = Infinity
  for (const [start, end, delta, value] of [[xMin, xMax, dx, px], [yMin, yMax, dy, py]]) {
    if (delta === 0) {
      if (value < start || value > end) return null
      continue
    }
    const first = (start - value) / delta
    const second = (end - value) / delta
    tMin = Math.max(tMin, Math.min(first, second))
    tMax = Math.min(tMax, Math.max(first, second))
  }
  if (!(tMin <= tMax)) return null
  return {
    from: [px + tMin * dx, py + tMin * dy],
    to: [px + tMax * dx, py + tMax * dy],
  }
}

function requireField(condition, field, reason) {
  if (!condition) throw new Error(`${field}: ${reason}`)
}

function isHalfGrid(value) {
  return typeof value === 'number' && Number.isFinite(value) && Number.isInteger(value * 2)
}

function isPairOnHalfGrid(value) {
  const pair = toPair(value)
  return Boolean(pair && pair.every(isHalfGrid))
}

function isNumericPair(value) {
  const pair = toPair(value)
  return Boolean(pair && pair.every(item => typeof item === 'number' && Number.isFinite(item)))
}

function insideRange(pair, range) {
  return pair[0] >= range.x[0] && pair[0] <= range.x[1]
    && pair[1] >= range.y[0] && pair[1] <= range.y[1]
}

export function checkVectorRange(range, where = 'figure.range') {
  requireField(range && typeof range === 'object' && !Array.isArray(range), where,
    'verwacht een bereik met x en y')
  for (const axis of ['x', 'y']) {
    const span = range[axis]
    const field = `${where}.${axis}`
    requireField(Array.isArray(span) && span.length === 2 && span.every(Number.isInteger), field,
      'verwacht twee gehele grenzen')
    requireField(span[0] >= -10 && span[1] <= 10, field, 'verwacht grenzen tussen −10 en 10')
    requireField(span[0] < span[1], field, 'verwacht minimum kleiner dan maximum')
    requireField(span[1] - span[0] >= 2, field, 'verwacht minstens 2 eenheden')
  }
}

export function checkVectorFigure(figure, where = 'figure') {
  requireField(figure && typeof figure === 'object' && !Array.isArray(figure), where,
    'verwacht een figuur')
  checkVectorRange(figure.range, `${where}.range`)
  const { range } = figure
  requireField(typeof figure.description === 'string' && figure.description.trim(),
    `${where}.description`, 'tekst ontbreekt')
  for (const key of ['points', 'vectors', 'lines']) {
    if (figure[key] !== undefined) {
      requireField(Array.isArray(figure[key]), `${where}.${key}`, 'verwacht een lijst')
    }
  }

  for (const [index, point] of (figure.points ?? []).entries()) {
    const path = `${where}.points[${index}]`
    requireField(point && typeof point === 'object' && !Array.isArray(point), path,
      'verwacht een puntobject')
    requireField(isPairOnHalfGrid(point.at), `${path}.at`,
      'verwacht coördinaten als gehele getallen of halve getallen')
    requireField(insideRange(toPair(point.at), range), `${path}.at`, 'valt buiten het bereik')
    requireField(typeof point.label === 'string' && point.label.trim(), `${path}.label`,
      'tekst ontbreekt')
    if (point.showCoordinates !== undefined) {
      requireField(typeof point.showCoordinates === 'boolean', `${path}.showCoordinates`,
        'verwacht een boolean')
    }
  }

  const names = new Set()
  for (const [index, vector] of (figure.vectors ?? []).entries()) {
    const path = `${where}.vectors[${index}]`
    requireField(vector && typeof vector === 'object' && !Array.isArray(vector), path,
      'verwacht een vectorobject')
    requireField(typeof vector.name === 'string' && vector.name.trim(), `${path}.name`,
      'tekst ontbreekt')
    requireField(!names.has(vector.name), `${path}.name`, `dubbele waarde "${vector.name}"`)
    names.add(vector.name)
    for (const key of ['from', 'to']) {
      requireField(isPairOnHalfGrid(vector[key]), `${path}.${key}`,
        'verwacht coördinaten als gehele getallen of halve getallen')
      requireField(insideRange(toPair(vector[key]), range), `${path}.${key}`,
        'valt buiten het bereik')
    }
  }

  for (const [index, line] of (figure.lines ?? []).entries()) {
    const path = `${where}.lines[${index}]`
    requireField(line && typeof line === 'object' && !Array.isArray(line), path,
      'verwacht een rechte')
    requireField(typeof line.label === 'string' && line.label.trim(), `${path}.label`,
      'tekst ontbreekt')
    requireField(isPairOnHalfGrid(line.p), `${path}.p`,
      'verwacht coördinaten als gehele getallen of halve getallen')
    requireField(insideRange(toPair(line.p), range), `${path}.p`, 'valt buiten het bereik')
    requireField(isPairOnHalfGrid(line.d), `${path}.d`,
      'verwacht een richting als gehele getallen of halve getallen')
    const direction = toPair(line.d)
    requireField(!(direction[0] === 0 && direction[1] === 0), `${path}.d`,
      'de richting mag niet (0, 0) zijn')
    requireField(visibleLineSegment(toPair(line.p), direction, range) !== null, `${path}.p`,
      'de rechte ligt niet in het zichtbare venster')
    if (line.labelAt !== undefined) {
      requireField(typeof line.labelAt === 'number' && Number.isFinite(line.labelAt)
        && line.labelAt >= 0 && line.labelAt <= 1, `${path}.labelAt`,
      'verwacht een getal tussen 0 en 1')
    }
  }
}

const TASK_KINDS = ['point', 'components', 'number', 'choice']

export function checkVectorTask(task, where = 'task') {
  requireField(task && typeof task === 'object' && !Array.isArray(task), where,
    'verwacht een opgaveobject')
  requireField(typeof task.id === 'string' && task.id.trim(), `${where}.id`, 'tekst ontbreekt')
  requireField(TASK_KINDS.includes(task.kind), `${where}.kind`,
    'verwacht point, components, number of choice')
  requireField(typeof task.prompt === 'string' && task.prompt.trim(), `${where}.prompt`,
    'tekst ontbreekt')
  requireField(typeof task.explanation === 'string' && task.explanation.trim(),
    `${where}.explanation`, 'tekst ontbreekt')
  if (task.hint !== undefined) {
    requireField(typeof task.hint === 'string' && task.hint.trim(), `${where}.hint`,
      'tekst ontbreekt')
  }
  if (task.figure !== undefined) checkVectorFigure(task.figure, `${where}.figure`)

  if (task.kind === 'point' || task.kind === 'components') {
    requireField(isNumericPair(task.expected), `${where}.expected`,
      'verwacht een paar getallen')
    if (task.direction !== undefined) {
      requireField(typeof task.direction === 'boolean', `${where}.direction`,
        'verwacht een boolean')
    }
    if (task.kind === 'components' && task.direction === true) {
      const expected = toPair(task.expected)
      requireField(!(expected[0] === 0 && expected[1] === 0), `${where}.expected`,
        'een richtingsvector mag niet (0, 0) zijn')
    }
    if (task.kind === 'point' && task.direction !== undefined) {
      requireField(task.direction === false, `${where}.direction`,
        'een punt heeft geen richting')
    }
  } else if (task.kind === 'number') {
    requireField(task.expected !== undefined && task.expected !== null, `${where}.expected`,
      'verwacht een uitdrukking')
    const result = evaluateArithmetic(task.expected)
    requireField(result.kind === 'value', `${where}.expected`,
      'de verwachte waarde is geen geldige uitdrukking')
    if (task.tolerance !== undefined) {
      requireField(typeof task.tolerance === 'number' && Number.isFinite(task.tolerance)
        && task.tolerance >= 0, `${where}.tolerance`,
      'verwacht een getal groter dan of gelijk aan 0')
    }
    if (task.unit !== undefined) {
      requireField(typeof task.unit === 'string' && task.unit.trim(), `${where}.unit`,
        'tekst ontbreekt')
    }
  } else if (task.kind === 'choice') {
    const choices = task.choices
    requireField(Array.isArray(choices) && choices.length >= 2 && choices.length <= 4,
      `${where}.choices`, 'verwacht twee tot vier antwoordkeuzes')
    choices.forEach((choice, index) => requireField(typeof choice === 'string' && choice.trim(),
      `${where}.choices[${index}]`, 'tekst ontbreekt'))
    requireField(new Set(choices).size === choices.length, `${where}.choices`,
      'dubbele antwoordkeuze')
    requireField(Number.isInteger(task.answerIndex) && task.answerIndex >= 0
      && task.answerIndex < choices.length, `${where}.answerIndex`,
    'verwijst niet naar een antwoordkeuze')
  }
}

export function checkVectorLab(lab, where = 'lab') {
  requireField(lab && typeof lab === 'object' && !Array.isArray(lab), where,
    'verwacht een labobject')
  const tasks = lab.tasks
  requireField(Array.isArray(tasks) && tasks.length >= 1 && tasks.length <= 6, `${where}.tasks`,
    'verwacht één tot zes opgaven')
  const ids = new Set()
  tasks.forEach((task, index) => {
    const path = `${where}.tasks[${index}]`
    checkVectorTask(task, path)
    requireField(!ids.has(task.id), `${path}.id`, `dubbele waarde "${task.id}"`)
    ids.add(task.id)
  })
}
