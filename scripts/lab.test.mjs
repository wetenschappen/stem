import assert from 'node:assert/strict'
import test from 'node:test'
import {
  axisTicks, clamp, formatDecimal, functionPath, tickStep, toSvgX, toSvgY,
} from '../src/labs/plot.js'
import {
  formatLinearCalculation, formatLinearExpression, formatLinearFormula, formatLinearSignTable,
  formatLinearZero, linearProbeValues, linearSign, linearTable, linearTrend, linearValue,
  linearZero, linearZeroInfo, linearZeroPointLabel, linearZeroSentence,
} from '../src/labs/linear-function.js'
import {
  formatInverseFormula, formatInverseProduct, inverseStepTitle, inverseTable, inverseValue,
} from '../src/labs/inverse-proportion.js'
import { labTypeIds, labTypes } from '../src/labs/kinds.js'
import { labSteps } from '../src/labs/steps.js'

test('formatDecimal: Nederlandse komma, geen overbodige nullen en geen -0', () => {
  assert.equal(formatDecimal(1.5), '1,5')
  assert.equal(formatDecimal(2), '2')
  assert.equal(formatDecimal(-3), '-3')
  assert.equal(formatDecimal(0.3333), '0,33')
  assert.equal(formatDecimal(1.005), '1,01')
  assert.equal(formatDecimal(-0), '0')
  assert.equal(formatDecimal(-0.001), '0')
  assert.equal(formatDecimal(1.2345, 3), '1,235')
  assert.equal(formatDecimal(Number.NaN), '')
  assert.equal(clamp(7, 0, 4), 4)
  assert.equal(clamp(-2, 0, 4), 0)
})

test('tickStep: nette stappen voor de assen van beide labs', () => {
  assert.equal(tickStep(-6, 6), 1)
  assert.equal(tickStep(0, 130), 20)
  assert.equal(tickStep(0, 380), 50)
  assert.equal(tickStep(3, 3), 1)
})

test('axisTicks: getallen binnen het bereik, afgerond op de stap', () => {
  assert.deepEqual(axisTicks(-6, 6, 1), [-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6])
  assert.deepEqual(axisTicks(0, 130, 20), [0, 20, 40, 60, 80, 100, 120])
  assert.deepEqual(axisTicks(0, 380, 50), [0, 50, 100, 150, 200, 250, 300, 350])
  assert.deepEqual(axisTicks(0, 1, 0.1), [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1])
  assert.deepEqual(axisTicks(0, 1, 0), [])
})

test('toSvgX en toSvgY: eindpunten liggen op 0 en 600', () => {
  assert.equal(toSvgX(-6, [-6, 6]), 0)
  assert.equal(toSvgX(6, [-6, 6]), 600)
  assert.equal(toSvgX(0, [-6, 6]), 300)
  assert.equal(toSvgY(-6, [-6, 6]), 600)
  assert.equal(toSvgY(6, [-6, 6]), 0)
  assert.equal(toSvgY(0, [-6, 6]), 300)
  assert.equal(toSvgX(0, [0, 130]), 0)
  assert.equal(toSvgX(130, [0, 130]), 600)
  assert.equal(toSvgY(0, [0, 380]), 600)
  assert.equal(toSvgY(380, [0, 380]), 0)
})

test('functionPath: lineaire grafiek levert een geldig M/L-pad zonder NaN', () => {
  const path = functionPath(x => 2 * x + 1, { domain: [-6, 6], range: [-6, 6] })
  assert.match(path, /^M /)
  assert.match(path, / L /)
  assert.doesNotMatch(path, /NaN|Infinity|undefined/)
  const numbers = (path.match(/-?\d+(?:\.\d+)?/g) ?? []).map(Number)
  assert.ok(numbers.length >= 4)
  assert.ok(numbers.every(number => number >= 0 && number <= 600))
})

test('functionPath: y = c/x over [0, 130] en [0, 380] blijft geldig zonder NaN', () => {
  const path = functionPath(value => inverseValue(10800, value), { domain: [0, 130], range: [0, 380] })
  assert.notEqual(path, '')
  assert.match(path, /M /)
  assert.match(path, / L /)
  assert.doesNotMatch(path, /NaN|Infinity|undefined/)
  const numbers = (path.match(/-?\d+(?:\.\d+)?/g) ?? []).map(Number)
  assert.ok(numbers.every(number => number >= 0 && number <= 600))
})

test('functionPath: breekt bij een asymptoot in aparte M-segmenten', () => {
  const path = functionPath(x => 1 / x, { domain: [-1, 1], range: [-5, 5] })
  assert.doesNotMatch(path, /NaN|Infinity|undefined/)
  assert.ok((path.match(/M /g) ?? []).length >= 2)
})

test('formatLinearFormula: alle vormen met a en b', () => {
  const cases = [
    [2, 1, 'f(x) = 2x + 1'],
    [1, -3, 'f(x) = x - 3'],
    [-1, 0, 'f(x) = -x'],
    [0, 4, 'f(x) = 4'],
    [-0.5, 2.5, 'f(x) = -0,5x + 2,5'],
    [3, 0, 'f(x) = 3x'],
    [0, 0, 'f(x) = 0'],
    [0, -3, 'f(x) = -3'],
  ]
  for (const [a, b, expected] of cases) {
    assert.equal(formatLinearFormula(a, b), expected, `a=${a}, b=${b}`)
  }
})

test('linearValue, linearZero en linearTrend', () => {
  assert.equal(linearValue(2, -3, 4), 5)
  assert.equal(linearValue(-0.5, 2.5, 3), 1)
  assert.equal(linearZero(2, -3), 1.5)
  assert.equal(linearZero(-2, 4), 2)
  assert.equal(linearZero(2, 0), 0)
  assert.equal(linearZero(0, 4), null)
  assert.equal(linearTrend(2), 'stijgend')
  assert.equal(linearTrend(-0.5), 'dalend')
  assert.equal(linearTrend(0), 'constant')
})

test('linearTable: waardentabel bij de opgegeven x-waarden', () => {
  assert.deepEqual(linearTable(2, 1, [-1, 0, 1]), [
    { x: -1, y: -1 },
    { x: 0, y: 1 },
    { x: 1, y: 3 },
  ])
  assert.deepEqual(linearTable(2, 1, []), [])
})

test('linearSign: tekens links en rechts van het nulpunt en constante functies', () => {
  assert.deepEqual(linearSign(2, -3), { zero: 1.5, left: '-', right: '+', constant: false })
  assert.deepEqual(linearSign(-2, 4), { zero: 2, left: '+', right: '-', constant: false })
  assert.deepEqual(linearSign(0, 4), { zero: null, left: '+', right: '+', constant: true })
  assert.deepEqual(linearSign(0, -4), { zero: null, left: '-', right: '-', constant: true })
  assert.deepEqual(linearSign(0, 0), { zero: null, left: '0', right: '0', constant: true })
})

test('inverseValue en inverseTable: elke x behalve de pool 0 levert een waarde', () => {
  assert.equal(inverseValue(100, 10), 10)
  assert.equal(inverseValue(10800, 90), 120)
  assert.equal(inverseValue(100, -5), -20)
  assert.equal(inverseValue(-8, 2), -4)
  assert.ok(Number.isNaN(inverseValue(100, 0)))
  assert.ok(Number.isNaN(inverseValue(100, 'a')))
  assert.ok(Number.isNaN(inverseValue(100, undefined)))
  assert.deepEqual(inverseTable(100, [2, 5, 10]), [
    { x: 2, y: 50 },
    { x: 5, y: 20 },
    { x: 10, y: 10 },
  ])
  const invalid = inverseTable(100, [0])
  assert.equal(invalid.length, 1)
  assert.ok(Number.isNaN(invalid[0].y))
})

test('formatInverseFormula en formatInverseProduct', () => {
  assert.equal(formatInverseFormula(100), 'y = 100/x')
  assert.equal(formatInverseFormula(10800, 'V', 'p'), 'p = 10800/V')
  assert.equal(formatInverseFormula(2.5), 'y = 2,5/x')
  assert.equal(formatInverseProduct(100), 'x · y = 100')
  assert.equal(formatInverseProduct(10800, 'V', 'p'), 'V · p = 10800')
  assert.equal(formatInverseProduct(2.5, 'V', 'p'), 'V · p = 2,5')
})

test('labstappen: Vraag alleen met prompt; inverse gebruikt de lesnamen', () => {
  assert.deepEqual(labSteps('linear-function', true).map(step => step.id), [
    'grafiek', 'vraag', 'kenmerken', 'tabel',
  ])
  assert.deepEqual(labSteps('linear-function', false).map(step => step.id), [
    'grafiek', 'kenmerken', 'tabel',
  ])
  assert.deepEqual(labSteps('inverse-proportion', true).map(step => step.label), [
    'Grafiek', 'Vraag', 'Verband', 'Tabel',
  ])
  assert.deepEqual(labSteps('inverse-proportion', false).map(step => step.id), [
    'grafiek', 'verband', 'tabel',
  ])
  assert.equal(inverseStepTitle('verband', { nameX: 'volume', nameY: 'druk' }),
    'Verband tussen druk en volume')
  assert.equal(inverseStepTitle('verband', { nameX: 'temperatuur', nameY: 'lengte' }),
    'Verband tussen lengte en temperatuur')
  assert.equal(inverseStepTitle('verband', {}), 'Verband')
  assert.equal(inverseStepTitle('vraag', {}), 'Onderzoeksvraag')
  assert.equal(inverseStepTitle('tabel', {}), 'Waardentabel')
  assert.equal(inverseStepTitle('grafiek', { heading: 'Verander de parameters.' }), 'Verander de parameters.')
})

test('kinds.js: de labtypes en hun standaardwaarden zijn aanwezig', () => {
  assert.ok(labTypeIds.includes('linear-function'))
  assert.ok(labTypeIds.includes('inverse-proportion'))
  assert.deepEqual(labTypeIds, [
    'linear-function', 'statistics', 'transformations', 'equations', 'number-line', 'quadratic-function',
    'linear-system', 'inverse-proportion', 'arithmetic', 'histogram', 'angles', 'intervals',
    'algebra', 'logic', 'sets', 'geometry', 'vector', 'data', 'trigonometry', 'graph',
  ])
  for (const id of labTypeIds) {
    assert.equal(typeof labTypes[id].label, 'string')
    assert.equal(typeof labTypes[id].defaults, 'object')
  }
  assert.deepEqual(Object.keys(labTypes['linear-function'].defaults).sort(), [
    'a', 'aMax', 'aMin', 'b', 'bMax', 'bMin', 'domain', 'range', 'step', 'tableValues',
  ])
  assert.deepEqual(Object.keys(labTypes['inverse-proportion'].defaults).sort(), [
    'bothBranches', 'c', 'cOptions', 'domain', 'nameX', 'nameY', 'range', 'step', 'symbolX', 'symbolY',
    'tableValues', 'unitX', 'unitY', 'x', 'xLabel', 'xMax', 'xMin', 'yLabel',
  ])
})

test('linearZeroInfo: exacte breuk voor eindige en repeterende nulwaarden', () => {
  assert.deepEqual(linearZeroInfo(2, -3), {
    value: 1.5, numerator: 3, denominator: 2, fraction: '3/2',
    exact: true, decimal: '1,5', text: '1,5',
  })
  const third = linearZeroInfo(3, -1)
  assert.deepEqual(
    [third.numerator, third.denominator, third.fraction, third.exact, third.decimal, third.text],
    [1, 3, '1/3', false, '0,33', '1/3 ≈ 0,33'],
  )
  assert.equal(linearZeroInfo(-3, -1).text, '-1/3 ≈ -0,33')
  assert.equal(linearZeroInfo(1.5, -1).text, '2/3 ≈ 0,67')
  assert.equal(linearZeroInfo(0.5, -1).text, '2')
  assert.equal(linearZeroInfo(2, 0).text, '0')
  assert.equal(linearZeroInfo(0, 4), null)
  assert.equal(linearZeroInfo(Number.NaN, 4), null)
  assert.equal(linearZeroInfo(2, Infinity), null)
  assert.equal(linearZeroInfo(1 / 3, -1), null, 'een niet exact voor te stellen coëfficiënt geeft geen exacte nulwaarde')
  assert.equal(linearZeroInfo(0.3, -0.1).text, '1/3 ≈ 0,33')
  assert.equal(formatLinearZero(2, -3), '1,5')
  assert.equal(formatLinearZero(0, 4), null)
})

test('linearZeroSentence en linearZeroPointLabel: nulwaarde, nulfunctie en constante', () => {
  assert.equal(linearZeroSentence(2, -3), 'De nulwaarde is x = 1,5.')
  assert.equal(linearZeroSentence(3, -1), 'De nulwaarde is x = 1/3 ≈ 0,33.')
  assert.equal(linearZeroSentence(2, 0), 'De nulwaarde is x = 0.')
  assert.equal(linearZeroSentence(0, 0), 'Elke x is een nulpunt.')
  assert.equal(linearZeroSentence(0, 5), 'Er is geen nulpunt: de rechte is evenwijdig met de x-as.')
  assert.equal(linearZeroPointLabel(2, -3), '1,5')
  assert.equal(linearZeroPointLabel(3, -1), '1/3')
  assert.equal(linearZeroPointLabel(0, 4), null)
})

test('formatLinearExpression en formatLinearCalculation: stapsgewijze berekening', () => {
  assert.equal(formatLinearExpression(2, -3), '2x - 3')
  assert.equal(formatLinearExpression(1, 1), 'x + 1')
  assert.equal(formatLinearExpression(-1, 0), '-x')
  assert.equal(formatLinearExpression(0, 4), '4')
  assert.equal(formatLinearExpression(0, 0), '0')
  assert.equal(formatLinearExpression(-0.5, 2.5), '-0,5x + 2,5')
  assert.equal(formatLinearExpression(Number.NaN, 1), null)
  assert.equal(formatLinearFormula(2, Infinity), null)
  assert.match(formatLinearExpression(1 / 3, 0), /≈ 0,33x/)
  assert.match(formatLinearCalculation(1 / 3, -3, 2), /≈ 0,33 · 2 - 3 ≈ -2,33$/)
  assert.equal(formatLinearCalculation(2, -3, Number.NaN), null)
  const calculations = [
    [2, -3, 0, 'f(0) = 2 · 0 - 3 = -3'],
    [2, -3, -2, 'f(-2) = 2 · (-2) - 3 = -7'],
    [2, 3, 1, 'f(1) = 2 · 1 + 3 = 5'],
    [0, -3, 2, 'f(2) = 0 · 2 - 3 = -3'],
    [2, 0, 3, 'f(3) = 2 · 3 = 6'],
    [0.5, -6, -2, 'f(-2) = 0,5 · (-2) - 6 = -7'],
    [2, -3, 0.5, 'f(0,5) = 2 · 0,5 - 3 = -2'],
  ]
  for (const [a, b, x, expected] of calculations) {
    assert.equal(formatLinearCalculation(a, b, x), expected, `a=${a}, b=${b}, x=${x}`)
  }
})

test('formatLinearSignTable en linearProbeValues: tekens en proefwaarden', () => {
  assert.equal(formatLinearSignTable(2, -3), 'x < 1,5: f(x) < 0 · x > 1,5: f(x) > 0')
  assert.equal(formatLinearSignTable(-2, 4), 'x < 2: f(x) > 0 · x > 2: f(x) < 0')
  assert.equal(formatLinearSignTable(3, -1), 'x < 1/3: f(x) < 0 · x > 1/3: f(x) > 0')
  assert.equal(formatLinearSignTable(0, 4), 'Voor elke x is f(x) > 0.')
  assert.equal(formatLinearSignTable(0, -4), 'Voor elke x is f(x) < 0.')
  assert.equal(formatLinearSignTable(0, 0), 'Voor elke x is f(x) = 0.')
  assert.equal(formatLinearSignTable(Number.NaN, 1), null)
  assert.deepEqual(linearProbeValues(-4, 4, -6, 6), { a: [-2, 0, 2], b: [-3, 0, 3] })
  assert.deepEqual(linearProbeValues(0, 1, 0, 1), { a: [0, 1], b: [0, 1] })
  assert.deepEqual(linearProbeValues(-0.5, 0.5, -0.25, 0.25), {
    a: [-0.5, 0, 0.5], b: [-0.25, 0, 0.25],
  })
  assert.deepEqual(linearProbeValues(Number.NaN, Number.NaN, Number.NaN, Number.NaN), {
    a: [-2, 0, 2], b: [-3, 0, 3],
  })
})
