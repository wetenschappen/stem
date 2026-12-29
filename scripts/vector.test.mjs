import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { leerplandoelForLesson } from '../src/data/leerplandoelen.js'
import { parseMathText } from '../src/guided/math.js'
import { evaluateArithmetic } from '../src/labs/arithmetic.js'
import { labTypeIds, labTypes } from '../src/labs/kinds.js'
import {
  addVectors, checkChoice, checkComponents, checkVectorFigure, checkVectorLab, checkVectorNumber,
  checkVectorTask, dotProduct, formatCoordinate, isDirectionMultiple, norm, normSquared, parseComponent,
  scaleVector, subtractVectors, toPair, vectorText, visibleLineSegment,
} from '../src/labs/vector.js'
import { validateLessons } from './lesson-contract.mjs'

const LESSON_IDS = [
  'coordinaten-in-het-vlak',
  'vectoren-tekenen',
  'rekenen-met-vectoren',
  'inproduct',
  'vergelijkingen-van-rechten',
  'ligging-van-twee-rechten',
  'grafisch-oplossen-eerstegraads',
]

const EXPECTED_LPD = {
  'coordinaten-in-het-vlak': { plan: 'I-Wis-a', code: 'LPD 28', title: 'Coördinaten in het vlak' },
  'vectoren-tekenen': { plan: "II-WisS''-d", code: 'LPD 13', title: 'Vectoren tekenen' },
  'rekenen-met-vectoren': { plan: "II-WisS''-d", code: 'LPD 14', title: 'Rekenen met vectoren' },
  inproduct: { plan: "II-WisS''-d", code: 'LPD B2', title: 'Inproduct van vectoren' },
  'vergelijkingen-van-rechten': { plan: "II-WisS''-d", code: 'LPD B3', title: 'Vergelijkingen van rechten opstellen' },
  'ligging-van-twee-rechten': { plan: "II-WisS''-d", code: 'LPD B4', title: 'Ligging van twee rechten' },
  'grafisch-oplossen-eerstegraads': { plan: "II-WisS''-d", code: 'LPD 25', title: 'Vergelijkingen en ongelijkheden grafisch oplossen' },
}

function evalNumber(expression) {
  const result = evaluateArithmetic(expression)
  assert.equal(result.kind, 'value', `${JSON.stringify(expression)}: ${result.message ?? result.kind}`)
  return result.value[0] / result.value[1]
}

function parseVectorOption(text) {
  const match = /\(\s*([−\-]?\d+(?:[.,]\d+)?)\s*,\s*([−\-]?\d+(?:[.,]\d+)?)\s*\)/.exec(String(text))
  if (!match) return null
  const parse = raw => Number(raw.replace('−', '-').replace(',', '.'))
  return [parse(match[1]), parse(match[2])]
}

function collectStrings(value, out = []) {
  if (typeof value === 'string') out.push(value)
  else if (Array.isArray(value)) value.forEach(item => collectStrings(item, out))
  else if (value && typeof value === 'object') Object.values(value).forEach(item => collectStrings(item, out))
  return out
}

function collectFigures(value, out = []) {
  if (!value || typeof value !== 'object') return out
  if (Array.isArray(value)) {
    value.forEach(item => collectFigures(item, out))
    return out
  }
  if (value.range && Array.isArray(value.range.x) && Array.isArray(value.range.y)
    && ('points' in value || 'vectors' in value || 'lines' in value)) {
    out.push(value)
  }
  Object.values(value).forEach(item => collectFigures(item, out))
  return out
}

function cardOf(board, kind) {
  return board.phases.flatMap(phase => phase.cards).find(card => card.kind === kind)
}
const labOf = board => cardOf(board, 'lab').lab
const exitOf = board => cardOf(board, 'exit')

function entryFor(id, board) {
  const lpd = leerplandoelForLesson(id)
  return {
    id,
    title: id,
    label: 'controle',
    subjectId: 'wiskunde',
    classIds: ['demoklas'],
    lpd: lpd?.id,
    path: `lessen/${id}/`,
    load: async () => ({ board }),
  }
}

test('Vectoren optellen, aftrekken, scalair vermenigvuldigen, inproduct en norm', () => {
  assert.deepEqual(addVectors([3, 2], [-1, 4]), [2, 6])
  assert.deepEqual(addVectors({ x: 1, y: 2 }, { x: 3, y: -4 }), [4, -2])
  assert.deepEqual(subtractVectors([3, 2], [-1, 4]), [4, -2])
  assert.deepEqual(scaleVector([3, 2], -3), [-9, -6])
  assert.deepEqual(scaleVector([3, 2], 0), [0, 0])
  assert.deepEqual(scaleVector([3, 2], 0.5), [1.5, 1])
  assert.equal(dotProduct([3, -2], [4, 5]), 2)
  assert.equal(dotProduct([2, 3], [3, -2]), 0)
  assert.equal(normSquared([3, 4]), 25)
  assert.equal(normSquared([5, -2]), 29)
  assert.equal(norm([3, 4]), 5)
  assert.equal(norm([6, 8]), 10)
  // Exacte breuken: 0,1 + 0,2 = 0,3 en geen binaire afrondingsruis.
  assert.deepEqual(addVectors([0.1, 0.2], [0.2, 0.1]), [0.3, 0.3])
  assert.deepEqual(subtractVectors([0.3, 0.1], [0.1, 0.2]), [0.2, -0.1])

  assert.equal(addVectors([1, 2], null), null)
  assert.equal(addVectors('x', [1, 2]), null)
  assert.equal(subtractVectors([1], [1, 2]), null)
  assert.equal(scaleVector([1, 2], '2'), null)
  assert.equal(dotProduct([1, 2], [3]), null)
  assert.equal(normSquared(null), null)
  assert.equal(norm(null), null)
  assert.equal(toPair([1, 2])?.join(','), '1,2')
  assert.equal(toPair({ x: 4, y: 5 })?.join(','), '4,5')
  assert.equal(toPair('1,2'), null)
})

test('vectorText en formatCoordinate gebruiken een komma en het minteken −', () => {
  assert.equal(vectorText([3, 2]), '(3, 2)')
  assert.equal(vectorText([-3, 2]), '(−3, 2)')
  assert.equal(vectorText({ x: 1.5, y: -0.5 }), '(1,5, −0,5)')
  assert.equal(vectorText([0, 0]), '(0, 0)')
  assert.equal(vectorText([1]), '')
  assert.equal(vectorText(null), '')
  assert.equal(formatCoordinate(-0), '0')
  assert.equal(formatCoordinate(2.5), '2,5')
  assert.equal(formatCoordinate(Number.NaN), '')
})

test('isDirectionMultiple werkt exact met breuken en keurt de nulvector af', () => {
  for (const candidate of [[3, 4], [6, 8], [-3, -4], [1.5, 2], [0.3, 0.4]]) {
    assert.equal(isDirectionMultiple(candidate, [3, 4]), true, JSON.stringify(candidate))
  }
  assert.equal(isDirectionMultiple({ x: -6, y: -8 }, { x: 3, y: 4 }), true)
  assert.equal(isDirectionMultiple([0.1, 0.2], [1, 2]), true)
  assert.equal(isDirectionMultiple([1.5, -1], [3, -2]), true)
  assert.equal(isDirectionMultiple([0, 0], [3, 4]), false)
  assert.equal(isDirectionMultiple([0, 0], [0, 0]), false)
  assert.equal(isDirectionMultiple([-3, 4], [3, 4]), false)
  assert.equal(isDirectionMultiple([4, 3], [3, 4]), false)
  assert.equal(isDirectionMultiple([1, 1], [0, 0]), false)
  assert.equal(isDirectionMultiple([1, 2], [4]), false)
  assert.equal(isDirectionMultiple('3,4', [3, 4]), false)
})

test('parseComponent leest exacte getallen, breuken en komma’s en meldt lege invoer', () => {
  assert.deepEqual(parseComponent(''), { kind: 'empty', message: 'Typ een getal.' })
  assert.deepEqual(parseComponent('   '), { kind: 'empty', message: 'Typ een getal.' })
  assert.deepEqual(parseComponent(null), { kind: 'empty', message: 'Typ een getal.' })
  assert.deepEqual(parseComponent(undefined), { kind: 'empty', message: 'Typ een getal.' })
  assert.deepEqual(parseComponent('3').value, [3, 1])
  assert.deepEqual(parseComponent('1,5').value, [3, 2])
  assert.deepEqual(parseComponent('1.5').value, [3, 2])
  assert.deepEqual(parseComponent('-2/4').value, [-1, 2])
  assert.deepEqual(parseComponent('−3').value, [-3, 1])
  assert.deepEqual(parseComponent('sqrt(9)').value, [3, 1])
  assert.equal(parseComponent('x').kind, 'invalid')
  assert.equal(parseComponent('2 +').kind, 'invalid')
  assert.equal(parseComponent('1/0').kind, 'division-by-zero')
})

test('checkComponents controleert exact en aanvaardt bij direction elk niet-nul veelvoud', () => {
  assert.deepEqual(checkComponents('2', '6', [2, 6]), { kind: 'correct', message: 'Juist!' })
  assert.equal(checkComponents('2,0', '12/2', [2, 6]).kind, 'correct')
  assert.equal(checkComponents('−3', '4', [-3, 4]).kind, 'correct')
  assert.deepEqual(checkComponents('6', '2', [2, 6]), { kind: 'incorrect', message: 'Niet juist.' })
  assert.equal(checkComponents('', '6', [2, 6]).kind, 'empty')
  assert.equal(checkComponents('2', '', [2, 6]).message, 'Typ een getal.')
  assert.equal(checkComponents('x', '6', [2, 6]).kind, 'invalid')
  assert.equal(checkComponents('2', '2 +', [2, 6]).kind, 'invalid')
  assert.equal(checkComponents('6', '8', [3, 4]).kind, 'incorrect')

  for (const [x, y] of [['3', '4'], ['6', '8'], ['-3', '-4'], ['1,5', '2'], ['-1/2', '-2/3']]) {
    assert.equal(checkComponents(x, y, [3, 4], { direction: true }).kind, 'correct', `${x}, ${y}`)
  }
  assert.equal(checkComponents('0', '0', [3, 4], { direction: true }).kind, 'incorrect')
  assert.equal(checkComponents('4', '3', [3, 4], { direction: true }).kind, 'incorrect')
  assert.equal(checkComponents('3', '4', [0, 0], { direction: true }).kind, 'incorrect')
  assert.equal(checkComponents('', '4', [3, 4], { direction: true }).kind, 'empty')
  assert.equal(checkComponents('abc', '4', [3, 4], { direction: true }).kind, 'invalid')
})

test('checkVectorNumber controleert exact of binnen een tolerantie', () => {
  assert.equal(checkVectorNumber('5', 'sqrt(3^2 + 4^2)').kind, 'correct')
  assert.equal(checkVectorNumber('5,0', 'sqrt(3^2 + 4^2)').kind, 'correct')
  assert.equal(checkVectorNumber('25', 'sqrt(3^2 + 4^2)').kind, 'incorrect')
  assert.equal(checkVectorNumber('3/4', '0,75').kind, 'correct')
  assert.equal(checkVectorNumber('12', '5 * 4 * 3/5').kind, 'correct')
  assert.equal(checkVectorNumber('12', 'sqrt(13^2 - 5^2)').kind, 'correct')
  assert.equal(checkVectorNumber('0,33', '1/3').kind, 'incorrect')
  assert.equal(checkVectorNumber('', '5').kind, 'empty')
  assert.match(checkVectorNumber('', '5').message, /Typ een getal/)
  assert.equal(checkVectorNumber('', '5', 0.01).kind, 'empty')
  assert.equal(checkVectorNumber('x', '5').kind, 'invalid')

  assert.equal(checkVectorNumber('0,34', '1/3', 0.01).kind, 'correct')
  assert.equal(checkVectorNumber('0,33', '1/3', 0.01).kind, 'correct')
  assert.equal(checkVectorNumber('0,35', '1/3', 0.01).kind, 'incorrect')
  assert.equal(checkVectorNumber('12,01', '12', 0.01).kind, 'correct')
  assert.equal(checkVectorNumber('12,02', '12', 0.01).kind, 'incorrect')
  assert.equal(checkVectorNumber('11,99', '12', 0.01).kind, 'correct')
  assert.equal(checkVectorNumber('12', '5*4*3/5', 0.001).kind, 'correct')
  assert.equal(checkVectorNumber('11,99', '12', 0.01).message, 'Juist!')
  assert.equal(checkVectorNumber('12,02', '12', 0.01).message, 'Niet juist.')
  assert.equal(checkVectorNumber('5', '5', -1).kind, 'invalid')
  assert.equal(checkVectorNumber('5', '5', '0,1').kind, 'invalid')
})

test('checkChoice beoordeelt keuzes en meldt lege of ongeldige invoer', () => {
  assert.deepEqual(checkChoice(2, 2), { kind: 'correct', message: 'Juist!' })
  assert.deepEqual(checkChoice(1, 2), { kind: 'incorrect', message: 'Niet juist.' })
  assert.equal(checkChoice(null, 2).kind, 'empty')
  assert.equal(checkChoice(null, 2).message, 'Kies een antwoord.')
  assert.equal(checkChoice(undefined, 2).kind, 'empty')
  assert.equal(checkChoice('2', 2).kind, 'invalid')
  assert.equal(checkChoice(2, -1).kind, 'invalid')
})

test('visibleLineSegment snijdt een rechte met het zichtbare venster', () => {
  assert.deepEqual(visibleLineSegment([0, 0], [1, 0], { x: [-2, 2], y: [-1, 1] }),
    { from: [-2, 0], to: [2, 0] })
  assert.deepEqual(visibleLineSegment([0, 0], [1, 1], { x: [-2, 2], y: [-1, 1] }),
    { from: [-1, -1], to: [1, 1] })
  assert.equal(visibleLineSegment([0, 0], [0, 0], { x: [-2, 2], y: [-1, 1] }), null)
  assert.equal(visibleLineSegment([0, 3], [1, 0], { x: [-2, 2], y: [-1, 1] }), null)
  assert.equal(visibleLineSegment([5, 0], [0, 1], { x: [-2, 2], y: [-1, 1] }), null)
  assert.equal(visibleLineSegment(null, [1, 1], { x: [-2, 2], y: [-1, 1] }), null)
})

test('Het labtype vector en zijn standaardwaarden zijn geldig', () => {
  assert.ok(labTypeIds.includes('vector'))
  const definition = labTypes.vector
  assert.equal(typeof definition.label, 'string')
  assert.ok(definition.label.length > 0)
  assert.ok(Array.isArray(definition.defaults.tasks))
  assert.equal(definition.defaults.tasks.length, 1)
  const defaults = structuredClone(definition.defaults)
  assert.equal(defaults.tasks[0].id, 'som')
  assert.equal(defaults.tasks[0].kind, 'components')
  assert.deepEqual(defaults.tasks[0].expected, [2, 6])
  assert.deepEqual(defaults.tasks[0].figure.vectors.map(item => item.name), ['u', 'v'])
  // De standaardfiguur heeft de verplichte figuurbeschrijving nodig.
  defaults.tasks[0].figure.description = 'Assenstelsel met de vectoren u en v.'
  checkVectorLab(defaults)
  delete defaults.tasks[0].figure.description
  assert.throws(() => checkVectorLab(defaults), /figure\.description: tekst ontbreekt/)
})

test('De bron van vector.js gebruikt geen eval, new Function, mathjs of Vue-imports', () => {
  const source = readFileSync(new URL('../src/labs/vector.js', import.meta.url), 'utf8')
  assert.doesNotMatch(source, /\beval\s*\(/)
  assert.doesNotMatch(source, /new\s+Function\s*\(/)
  assert.doesNotMatch(source, /from\s+['"]mathjs['"]/)
  assert.doesNotMatch(source, /from\s+['"][^'"]*\.vue['"]/)
  const vueSource = readFileSync(new URL('../src/labs/VectorLab.vue', import.meta.url), 'utf8')
  assert.match(vueSource, /class="vector-lab"/)
  assert.match(vueSource, /data-progress="task"/)
  assert.match(vueSource, /vector-lab__x/)
  assert.match(vueSource, /vector-lab__y/)
  assert.match(vueSource, /vector-lab__choice/)
  const figureSource = readFileSync(new URL('../src/labs/VectorFigure.vue', import.meta.url), 'utf8')
  assert.match(figureSource, /class="vector-figure"/)
})

const baseTask = () => ({
  id: 'opgave',
  kind: 'components',
  prompt: 'Bepaal de componenten van u + v.',
  figure: {
    range: { x: [-2, 6], y: [-1, 6] },
    points: [{ at: [1, 2], label: 'P' }],
    vectors: [{ name: 'u', from: [0, 0], to: [3, 2] }, { name: 'v', from: [0, 0], to: [-1, 4] }],
    lines: [{ p: [1, 1], d: [2, 1], label: 'a' }],
    description: 'Assenstelsel met de vectoren u en v, het punt P en de rechte a.',
  },
  expected: [2, 6],
  hint: 'Tel de x-componenten op en daarna de y-componenten.',
  explanation: 'u + v = (3 + (−1), 2 + 4) = (2, 6).',
})
const validLab = () => ({ tasks: [baseTask()] })

test('checkVectorLab aanvaardt geldige configuraties en weigert fouten met een diagnose', () => {
  checkVectorLab(validLab())
  checkVectorLab({ tasks: [{ ...baseTask(), kind: 'point', expected: [1, 2] }] })
  checkVectorLab({ tasks: [{ ...baseTask(), kind: 'components', direction: true }] })
  checkVectorLab({ tasks: [{ ...baseTask(), kind: 'number', expected: 'sqrt(3^2 + 4^2)', tolerance: 0.01, unit: '°' }] })
  checkVectorLab({ tasks: [{ ...baseTask(), kind: 'choice', choices: ['A', 'B'], answerIndex: 1 }] })

  const cases = [
    ['geen taken', lab => { lab.tasks = [] }, /tasks: verwacht één tot zes opgaven/],
    ['te veel taken', lab => {
      lab.tasks = Array.from({ length: 7 }, (_, index) => ({ ...baseTask(), id: `t${index}` }))
    }, /tasks: verwacht één tot zes opgaven/],
    ['dubbele id', lab => { lab.tasks.push({ ...baseTask(), id: 'opgave' }) },
      /tasks\[1\]\.id: dubbele waarde "opgave"/],
    ['onbekend type', lab => { lab.tasks[0].kind = 'vector' },
      /tasks\[0\]\.kind: verwacht point, components, number of choice/],
    ['lege prompt', lab => { lab.tasks[0].prompt = ' ' }, /tasks\[0\]\.prompt: tekst ontbreekt/],
    ['lege explanation', lab => { lab.tasks[0].explanation = '' },
      /tasks\[0\]\.explanation: tekst ontbreekt/],
    ['hint geen tekst', lab => { lab.tasks[0].hint = 5 }, /tasks\[0\]\.hint: tekst ontbreekt/],
    ['figuur zonder bereik', lab => { delete lab.tasks[0].figure.range },
      /figure\.range: verwacht een bereik/],
    ['figuur niet geheel', lab => { lab.tasks[0].figure.range.x = [-2.5, 6] },
      /range\.x: verwacht twee gehele grenzen/],
    ['figuur buiten −10..10', lab => { lab.tasks[0].figure.range.y = [-11, 6] },
      /range\.y: verwacht grenzen tussen −10 en 10/],
    ['figuur te smal', lab => { lab.tasks[0].figure.range.x = [0, 1] },
      /range\.x: verwacht minstens 2 eenheden/],
    ['figuur zonder description', lab => { delete lab.tasks[0].figure.description },
      /figure\.description: tekst ontbreekt/],
    ['punt op kwart', lab => { lab.tasks[0].figure.points[0].at = [1.25, 2] },
      /points\[0\]\.at: verwacht coördinaten als gehele getallen of halve getallen/],
    ['punt buiten range', lab => { lab.tasks[0].figure.points[0].at = [7, 2] },
      /points\[0\]\.at: valt buiten het bereik/],
    ['punt zonder label', lab => { lab.tasks[0].figure.points[0].label = '' },
      /points\[0\]\.label: tekst ontbreekt/],
    ['punt showCoordinates geen boolean',
      lab => { lab.tasks[0].figure.points[0].showCoordinates = 'ja' },
      /points\[0\]\.showCoordinates: verwacht een boolean/],
    ['vector zonder naam', lab => { lab.tasks[0].figure.vectors[0].name = '' },
      /vectors\[0\]\.name: tekst ontbreekt/],
    ['vector dubbele naam', lab => { lab.tasks[0].figure.vectors[1].name = 'u' },
      /vectors\[1\]\.name: dubbele waarde/],
    ['vector zonder to', lab => { delete lab.tasks[0].figure.vectors[0].to },
      /vectors\[0\]\.to: verwacht coördinaten als gehele getallen of halve getallen/],
    ['vector buiten range', lab => { lab.tasks[0].figure.vectors[0].to = [9, 2] },
      /vectors\[0\]\.to: valt buiten het bereik/],
    ['rechte zonder label', lab => { lab.tasks[0].figure.lines[0].label = '' },
      /lines\[0\]\.label: tekst ontbreekt/],
    ['rechte zonder punt', lab => { lab.tasks[0].figure.lines[0].p = [9, 9] },
      /lines\[0\]\.p: valt buiten het bereik/],
    ['rechte nulrichting', lab => { lab.tasks[0].figure.lines[0].d = [0, 0] },
      /lines\[0\]\.d: de richting mag niet \(0, 0\) zijn/],
    ['rechte labelAt', lab => { lab.tasks[0].figure.lines[0].labelAt = 2 },
      /lines\[0\]\.labelAt: verwacht een getal tussen 0 en 1/],
    ['point expected ontbreekt', lab => {
      lab.tasks[0].kind = 'point'
      delete lab.tasks[0].expected
    }, /tasks\[0\]\.expected: verwacht een paar getallen/],
    ['direction geen boolean', lab => { lab.tasks[0].direction = 'ja' },
      /tasks\[0\]\.direction: verwacht een boolean/],
    ['direction nulvector', lab => {
      lab.tasks[0].expected = [0, 0]
      lab.tasks[0].direction = true
    }, /tasks\[0\]\.expected: een richtingsvector mag niet \(0, 0\) zijn/],
    ['point met richting', lab => {
      lab.tasks[0].kind = 'point'
      lab.tasks[0].direction = true
    }, /tasks\[0\]\.direction: een punt heeft geen richting/],
    ['number ongeldige expected', lab => {
      lab.tasks[0].kind = 'number'
      lab.tasks[0].expected = '2 +'
    }, /tasks\[0\]\.expected: de verwachte waarde is geen geldige uitdrukking/],
    ['number negatieve tolerantie', lab => {
      lab.tasks[0].kind = 'number'
      lab.tasks[0].expected = '5'
      lab.tasks[0].tolerance = -1
    }, /tasks\[0\]\.tolerance: verwacht een getal groter dan of gelijk aan 0/],
    ['choice te weinig keuzes', lab => {
      lab.tasks[0].kind = 'choice'
      lab.tasks[0].choices = ['A']
      lab.tasks[0].answerIndex = 0
    }, /tasks\[0\]\.choices: verwacht twee tot vier antwoordkeuzes/],
    ['choice dubbele keuze', lab => {
      lab.tasks[0].kind = 'choice'
      lab.tasks[0].choices = ['A', 'A']
      lab.tasks[0].answerIndex = 0
    }, /tasks\[0\]\.choices: dubbele antwoordkeuze/],
    ['choice ongeldige answerIndex', lab => {
      lab.tasks[0].kind = 'choice'
      lab.tasks[0].choices = ['A', 'B']
      lab.tasks[0].answerIndex = 2
    }, /tasks\[0\]\.answerIndex: verwijst niet naar een antwoordkeuze/],
  ]
  for (const [name, change, pattern] of cases) {
    const lab = validLab()
    change(lab)
    assert.throws(() => checkVectorLab(lab), pattern, name)
  }
})

test('checkVectorFigure en checkVectorTask werken ook rechtstreeks', () => {
  const figure = baseTask().figure
  checkVectorFigure(figure)
  assert.throws(() => checkVectorFigure(null), /verwacht een figuur/)
  assert.throws(() => checkVectorFigure({ ...figure, points: 'x' }), /points: verwacht een lijst/)
  assert.throws(() => checkVectorFigure({ ...figure, lines: [{ p: [1, 1], d: [2, 1] }] }),
    /lines\[0\]\.label: tekst ontbreekt/)
  checkVectorTask(baseTask())
  assert.throws(() => checkVectorTask({ ...baseTask(), id: '' }, 'mijn.taak'),
    /mijn\.taak\.id: tekst ontbreekt$/)
})

const expectedIndexHtml = `<!doctype html>
<html lang="nl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>STEM · ABC-lesbord</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="/src/abc/main.js"></script>
</body>
</html>
`

test('De zeven vectorlessen voldoen aan het lescontract, de labcontrole en de bestandsafspraken', async () => {
  for (const id of LESSON_IDS) {
    const { board } = await import(`../src/lessons/${id}.js`)
    await validateLessons([entryFor(id, board)])

    const lpd = leerplandoelForLesson(id)
    assert.ok(lpd, `${id}: leerplandoel ontbreekt`)
    assert.equal(lpd.plan, EXPECTED_LPD[id].plan, id)
    assert.equal(lpd.code, EXPECTED_LPD[id].code, id)
    assert.equal(lpd.title, EXPECTED_LPD[id].title, id)

    assert.equal(board.subject, 'Wiskunde', id)
    assert.match(board.title, /\?$/, `${id}: de titel is een concrete vraagzin`)
    assert.equal(board.objectives.length, 3, id)
    for (const goal of board.objectives) {
      assert.ok(goal.prefix.startsWith('Ik kan '), `${id}: doel begint met Ik kan`)
      assert.ok(goal.verb.trim().length > 0 && goal.suffix.trim().length > 0, id)
    }

    assert.deepEqual(board.phases.map(phase => phase.id), ['A', 'B', 'C'], id)
    assert.deepEqual(board.phases.map(phase => phase.time), ['15 min', '30 min', '5 min'], id)
    const cards = board.phases.flatMap(phase => phase.cards)
    assert.deepEqual(cards.map(card => card.id),
      ['aflezen', 'uitleg', 'lab', 'schrift', 'exit', 'terugblik'], id)
    assert.deepEqual(cards.map(card => card.kind),
      ['recall', 'presentation', 'lab', 'paper', 'exit', 'reflection'], id)

    const recall = cardOf(board, 'recall')
    assert.equal(recall.thinkSeconds, 40, id)
    assert.equal(recall.questions.length, 2, id)
    assert.equal(new Set(recall.questions.map(question => question.id)).size, 2, id)
    recall.questions.forEach((question, index) => {
      assert.ok(question.prompt.trim() && question.answer.trim(), id)
      assert.equal(question.options, undefined, id)
      if (index > 0) assert.equal(question.visualization, undefined, id)
    })

    const slides = cardOf(board, 'presentation').slides
    assert.equal(slides[0].layout, 'title', id)
    assert.ok(slides.some(slide => slide.layout === 'predict' && slide.question && slide.revealText), id)
    assert.ok(slides.some(slide => slide.layout === 'equation-solver'
      && Array.isArray(slide.steps) && slide.steps.length >= 1 && slide.steps.length <= 4
      && slide.steps.every(step => step.formula?.startsWith('\\(') && step.formula?.endsWith('\\)'))), id)
    const htmlSlideLayouts = new Set([
      'title', 'predict', 'steps', 'definition', 'properties', 'realworld', 'comparison', 'summary',
      'big', 'standard', 'recap', 'worked-example', 'multichoice', 'exercise', 'equation',
      'theorem-proof', 'split',
    ])
    for (const slide of slides) {
      if (!htmlSlideLayouts.has(slide.layout)) continue
      for (const text of collectStrings(slide)) {
        assert.doesNotMatch(text, /\\\(|\\\[|\\frac|\\sqrt/,
          `${id}: ruwe LaTeX in de ${slide.layout}-dia: ${text}`)
      }
    }

    const lab = labOf(board)
    assert.equal(lab.type, 'vector', id)
    checkVectorLab(lab, `${id}.lab`)
    assert.ok(lab.tasks.length >= 4 && lab.tasks.length <= 6, id)
    assert.equal(new Set(lab.tasks.map(task => task.id)).size, lab.tasks.length, id)

    const paper = cardOf(board, 'paper')
    assert.equal(paper.instructions.length, 6, id)
    assert.equal(paper.extraInstructions.length, 1, id)
    assert.ok(paper.extraInstructions.every(item => !item.startsWith('Extra:')), id)

    const exit = exitOf(board)
    assert.equal(exit.options.length, 4, id)
    assert.equal(new Set(exit.options).size, 4, id)
    assert.ok(Number.isInteger(exit.answerIndex) && exit.answerIndex >= 0
      && exit.answerIndex < exit.options.length, id)

    for (const figure of collectFigures(board)) checkVectorFigure(figure, `${id}.figure`)
    for (const text of collectStrings(board)) {
      assert.doesNotThrow(() => parseMathText(text), `${id}: ongeldige formule: ${text}`)
    }

    const indexHtml = readFileSync(new URL(`../lessen/${id}/index.html`, import.meta.url), 'utf8')
      .replace(/\r\n/g, '\n').trim()
    assert.equal(indexHtml, expectedIndexHtml.trim(), `${id}: index.html`)

    const doc = readFileSync(new URL(`../docs/lessen/${id}.md`, import.meta.url), 'utf8')
    assert.match(doc, /^# .+/m, `${id}: korte lestitel`)
    assert.match(doc, /Leerplandoel: LPD /, `${id}: leerplandoel`)
    for (const heading of [
      '## Benodigde middelen', '## A1 · Voorkennis', '## A2 · Presentatie', '## B1 · Leerlab',
      '## B2 · Verplichte opdrachten', '## B2 · Sneller klaar?', '## C1 · Exitticket', '## C2 · Doelen',
    ]) {
      assert.ok(doc.includes(heading), `${id}: ontbrekende sectie ${heading}`)
    }
    for (const option of exit.options) {
      const plain = option.replace(/\.$/, '')
      assert.ok(doc.includes(plain), `${id}: exitticketkeuze niet uitgelegd: ${option}`)
    }

    const source = readFileSync(new URL(`../src/lessons/${id}.js`, import.meta.url), 'utf8').split(/\r?\n/)
    assert.match(source[0], /^\/\/ Wiskunde .+ · .+ LPD .+ \(.+\)\.$/, `${id}: kopregel`)
    assert.equal(source[1], '// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.', `${id}: tweede kopregel`)
  }
})

test('De wiskunde van de zeven lessen klopt en de figuren kloppen met de antwoorden', async () => {
  // 1 · Coördinaten in het vlak
  {
    const board = (await import('../src/lessons/coordinaten-in-het-vlak.js')).board
    const tasks = labOf(board).tasks
    assert.deepEqual(tasks.map(task => task.kind), ['point', 'point', 'choice', 'point'])
    assert.deepEqual(tasks[0].expected, [3, 2])
    assert.deepEqual(tasks[0].figure.points[0].at, [3, 2])
    assert.deepEqual(tasks[1].expected, [-2, -1])
    assert.deepEqual(tasks[1].figure.points[0].at, [-2, -1])
    assert.equal(tasks[2].choices[tasks[2].answerIndex], 'Tweede kwadrant')
    assert.deepEqual(tasks[3].expected, [-3, 0])
    assert.equal(tasks[3].figure.points[0].at[1], 0, 'S ligt op de x-as')
    const exit = exitOf(board)
    assert.equal(exit.options[exit.answerIndex], '(−4; −3)')
  }

  // 2 · Vectoren tekenen
  {
    const board = (await import('../src/lessons/vectoren-tekenen.js')).board
    const tasks = labOf(board).tasks
    const figure = tasks[0].figure
    const u = figure.vectors.find(item => item.name === 'u')
    const v = figure.vectors.find(item => item.name === 'v')
    const uComponent = subtractVectors(u.to, u.from)
    const vComponent = subtractVectors(v.to, v.from)
    assert.deepEqual(uComponent, [3, 1])
    assert.deepEqual(vComponent, [1, 2])
    assert.deepEqual(addVectors(uComponent, vComponent), tasks[0].expected)
    assert.deepEqual(scaleVector(uComponent, 2), tasks[1].expected)
    assert.deepEqual(subtractVectors(uComponent, vComponent), tasks[2].expected)
    const chain = tasks[3].figure
    const chainU = chain.vectors.find(item => item.name === 'u')
    const chainV = chain.vectors.find(item => item.name === 'v')
    assert.deepEqual(chainU.to, chainV.from, 'v begint waar u eindigt')
    const total = addVectors(subtractVectors(chainU.to, chainU.from), subtractVectors(chainV.to, chainV.from))
    const answerPoint = chain.points.find(point => point.label === tasks[3].choices[tasks[3].answerIndex])
    assert.deepEqual(addVectors(chainU.from, total), answerPoint.at)
    const exit = exitOf(board)
    assert.deepEqual(parseVectorOption(exit.options[exit.answerIndex]),
      addVectors([4, -1], [-2, 5]))
  }

  // 3 · Rekenen met vectoren
  {
    const board = (await import('../src/lessons/rekenen-met-vectoren.js')).board
    const tasks = labOf(board).tasks
    assert.equal(evalNumber(tasks[0].expected), 5)
    assert.deepEqual(tasks[0].figure.vectors[0].to, [3, 4])
    assert.equal(norm(tasks[0].figure.vectors[0].to), 5)
    assert.deepEqual(tasks[1].figure.points.map(point => point.at), [[2, 1], [6, 5]])
    assert.deepEqual(tasks[1].expected, [4, 3])
    assert.deepEqual(tasks[1].expected, [
      ((2 + 6) / 2),
      ((1 + 5) / 2),
    ])
    assert.deepEqual(tasks[2].expected, subtractVectors([5, -2], [1, 3]))
    assert.equal(evalNumber(tasks[3].expected), 12)
    assert.equal(13 ** 2 - 5 ** 2, 12 ** 2)
    const exit = exitOf(board)
    assert.equal(exit.options[exit.answerIndex], '17')
    assert.equal(Math.hypot(9 - 1, 17 - 2), 17)
  }

  // 4 · Inproduct
  {
    const board = (await import('../src/lessons/inproduct.js')).board
    const tasks = labOf(board).tasks
    assert.equal(evalNumber(tasks[0].expected), 2)
    const u = subtractVectors(tasks[0].figure.vectors[0].to, tasks[0].figure.vectors[0].from)
    const v = subtractVectors(tasks[0].figure.vectors[1].to, tasks[0].figure.vectors[1].from)
    assert.deepEqual(u, [3, -2])
    assert.deepEqual(v, [4, 5])
    assert.equal(dotProduct(u, v), 2)
    assert.equal(evalNumber(tasks[1].expected), 29)
    assert.equal(normSquared([5, -2]), 29)
    assert.deepEqual(tasks[2].expected, [3, -2])
    assert.equal(dotProduct([2, 3], tasks[2].expected), 0)
    assert.equal(evalNumber(tasks[3].expected), 12)
    assert.equal(5 * 4 * (3 / 5), 12)
    const exit = exitOf(board)
    assert.equal(exit.options[exit.answerIndex], 'a · b = −7 en de hoek is stomp.')
    assert.equal(4 * 2 + (-3) * 5, -7)
  }

  // 5 · Vergelijkingen van rechten
  {
    const board = (await import('../src/lessons/vergelijkingen-van-rechten.js')).board
    const tasks = labOf(board).tasks
    assert.equal(tasks[0].direction, true)
    const p = tasks[0].figure.points.find(point => point.label === 'P').at
    const q = tasks[0].figure.points.find(point => point.label === 'Q').at
    assert.deepEqual(subtractVectors(q, p), tasks[0].expected)
    assert.equal(isDirectionMultiple([6, 8], tasks[0].expected), true)
    assert.equal(tasks[1].direction, true)
    assert.equal(2 * tasks[1].expected[0] + 3 * tasks[1].expected[1], 0)
    assert.equal(isDirectionMultiple([-3, 2], tasks[1].expected), true)
    assert.equal(isDirectionMultiple([2, 3], tasks[1].expected), false)
    assert.equal(tasks[0].figure.lines[0].p[1] - p[1], 0)
    assert.equal(isDirectionMultiple(tasks[0].figure.lines[0].d, tasks[0].expected), true)
    assert.deepEqual(tasks[2].expected, [-4, 0])
    assert.equal(tasks[2].expected[0] - 2 * tasks[2].expected[1] + 4, 0)
    const choice = tasks[3]
    assert.equal(choice.choices[choice.answerIndex], 'x + 2y − 6 = 0')
    assert.equal(1 * 0 + 2 * 3 - 6, 0)
    assert.equal(1 * 2 + 2 * (-1), 0)
    const exit = exitOf(board)
    assert.equal(exit.options[exit.answerIndex], 'x − 3y − 5 = 0')
    assert.equal(2 - 3 * (-1) - 5, 0)
    assert.equal(1 * 3 + (-3) * 1, 0)
  }

  // 6 · Ligging van twee rechten
  {
    const board = (await import('../src/lessons/ligging-van-twee-rechten.js')).board
    const tasks = labOf(board).tasks
    assert.equal(tasks[0].choices[tasks[0].answerIndex], 'Evenwijdig (verschillend)')
    assert.equal(tasks[1].choices[tasks[1].answerIndex], 'Samenvallend')
    assert.equal(tasks[2].choices[tasks[2].answerIndex], 'Loodrecht')
    // 2x + 3y = 6: de punten (3, 0) en (0, 2) liggen op dezelfde rechte.
    assert.equal(2 * 3 + 3 * 0, 6)
    assert.equal(2 * 0 + 3 * 2, 6)
    // Taak 3: richtingen (1, 2) en (2, −1) zijn loodrecht; de hellingen zijn 2 en −1/2.
    assert.equal(dotProduct([1, 2], [2, -1]), 0)
    assert.equal(2 * (-0.5), -1)
    // De punten van de loodrechte rechten liggen op hun rechte.
    assert.equal(tasks[2].figure.lines[0].p[1], 2 * tasks[2].figure.lines[0].p[0] + 1)
    assert.equal(tasks[2].figure.lines[1].p[1], -0.5 * tasks[2].figure.lines[1].p[0] + 4)
    assert.deepEqual(tasks[3].expected, [1, 3])
    assert.equal(tasks[3].expected[1], tasks[3].expected[0] + 2)
    assert.equal(tasks[3].expected[1], -2 * tasks[3].expected[0] + 5)
    assert.equal(isDirectionMultiple(tasks[4].expected, [1, 1]), true)
    const exit = exitOf(board)
    assert.equal(exit.options[exit.answerIndex], 'Loodrecht')
    assert.equal(exit.visualization.first.a * exit.visualization.second.a, -1)
  }

  // 7 · Grafisch oplossen
  {
    const board = (await import('../src/lessons/grafisch-oplossen-eerstegraads.js')).board
    const tasks = labOf(board).tasks
    assert.deepEqual(tasks[0].expected, [2, 3])
    assert.equal(2 + 1, 3)
    assert.equal(2 * (-1) + 5, 3)
    assert.equal(evalNumber(tasks[1].expected), 3)
    assert.equal(-3 + 2, 3 - 4)
    assert.equal(tasks[2].choices[tasks[2].answerIndex], 'x > 2')
    assert.equal(3 + 1 > -3 + 5, true)
    assert.equal(tasks[3].choices[tasks[3].answerIndex], 'f(x) ≤ g(x)')
    const exit = exitOf(board)
    assert.equal(exit.options[exit.answerIndex], 'x > 2')
    assert.equal(exit.visualization.type, 'linear-system')
    assert.equal(2 - 1, 1)
    assert.equal(-2 * 2 + 5, 1)
    assert.equal(0 - 1 > -2 * 0 + 5, false)
    assert.equal(3 - 1 > -2 * 3 + 5, true)
  }
})

test('De testlessen met de vectorconfiguratie werken ook via de contractfuncties', async () => {
  const { board } = await import('../src/lessons/vectoren-tekenen.js')
  const copy = structuredClone(board)
  const lab = copy.phases[1].cards.find(card => card.kind === 'lab')
  lab.lab = { type: 'vector', ...structuredClone(labTypes.vector.defaults) }
  lab.lab.tasks[0].figure.description = 'Assenstelsel met de vectoren u en v.'
  await validateLessons([entryFor('vectoren-tekenen', copy)])
  checkVectorLab(lab.lab)
})
