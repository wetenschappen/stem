import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { leerplandoelForLesson } from '../src/data/leerplandoelen.js'
import { parseMathText } from '../src/guided/math.js'
import {
  DATA_FIGURE_TYPES, axisDomain, barAxis, boxplotSummary, checkChoice, checkNumberInput,
  clipTrendLine, cumulativeFrequencies, figureDescription, frequencyTable,
  leastSquares, mean, median, modes, pearsonCorrelation, pieSectors, quartiles, rangeOf,
  standardDeviationPopulation, validateDataFigure, validateDataLab, variancePopulation,
} from '../src/labs/data.js'
import { labTypes } from '../src/labs/kinds.js'
import { board as tabellenBoard } from '../src/lessons/tabellen-en-diagrammen.js'
import { board as centrumBoard } from '../src/lessons/centrum-en-spreidingsmaten.js'
import { board as analyseBoard } from '../src/lessons/statistische-gegevens-analyseren.js'
import { board as spreidingBoard } from '../src/lessons/spreidingsdiagrammen.js'
import { validateLessons } from './lesson-contract.mjs'

const boards = {
  'tabellen-en-diagrammen': tabellenBoard,
  'centrum-en-spreidingsmaten': centrumBoard,
  'statistische-gegevens-analyseren': analyseBoard,
  spreidingsdiagrammen: spreidingBoard,
}

const cardsOf = board => board.phases.flatMap(phase => phase.cards)
const labOf = board => cardsOf(board).find(card => card.kind === 'lab').lab
const exitOf = board => cardsOf(board).find(card => card.kind === 'exit')
const paperOf = board => cardsOf(board).find(card => card.kind === 'paper')

function entryFor(id) {
  return {
    id,
    title: id,
    label: 'controle',
    subjectId: 'wiskunde',
    classIds: ['demoklas'],
    lpd: leerplandoelForLesson(id)?.id,
    path: `lessen/${id}/`,
    load: async () => ({ board: boards[id] }),
  }
}

function closeTo(actual, expected, epsilon = 1e-9) {
  assert.ok(Math.abs(actual - expected) <= epsilon, `verwacht ${actual} ≈ ${expected}`)
}

function allStrings(value, output = []) {
  if (typeof value === 'string') output.push(value)
  else if (Array.isArray(value)) value.forEach(item => allStrings(item, output))
  else if (value && typeof value === 'object') Object.values(value).forEach(item => allStrings(item, output))
  return output
}

// ---------------------------------------------------------------------------
// Pure functies
// ---------------------------------------------------------------------------

test('frequencyTable: gesorteerd, met absolute en relatieve frequentie', () => {
  assert.deepEqual(frequencyTable([3, 1, 3, 2, 3]), [
    { value: 1, frequency: 1, relative: 0.2 },
    { value: 2, frequency: 1, relative: 0.2 },
    { value: 3, frequency: 3, relative: 0.6 },
  ])
  assert.deepEqual(frequencyTable([]), [])
  assert.deepEqual(frequencyTable(null), [])
  assert.deepEqual(frequencyTable([2, Number.NaN, 2]), [{ value: 2, frequency: 2, relative: 1 }])
})

test('mean, median, modes en rangeOf: gewone gevallen, lege lijst en randgevallen', () => {
  assert.equal(mean([2, 3, 3, 4, 8]), 4)
  assert.equal(mean([5]), 5)
  assert.ok(Number.isNaN(mean([])))
  assert.ok(Number.isNaN(mean(null)))

  assert.equal(median([4, 6, 6, 8, 9, 12]), 7)
  assert.equal(median([12, 4, 9, 6, 8, 6]), 7)
  assert.equal(median([10, 2, 8]), 8)
  assert.equal(median([1, 2, 3, 4]), 2.5)
  assert.equal(median([5]), 5)
  assert.ok(Number.isNaN(median([])))

  assert.deepEqual(modes([4, 6, 6, 8, 9, 12]), [6])
  assert.deepEqual(modes([5, 5, 5, 9, 9, 9]), [5, 9])
  assert.deepEqual(modes([3, 1, 3, 1]), [1, 3])
  assert.deepEqual(modes([]), [])

  assert.equal(rangeOf([4, 6, 6, 8, 9, 12]), 8)
  assert.equal(rangeOf([7]), 0)
  assert.ok(Number.isNaN(rangeOf([])))
})

test('quartiles: afspraak met onderste en bovenste helft voor verschillende lengtes', () => {
  const empty = quartiles([])
  assert.ok(Number.isNaN(empty.q1) && Number.isNaN(empty.median) && Number.isNaN(empty.q3) && Number.isNaN(empty.iqr))

  const one = quartiles([5])
  assert.ok(Number.isNaN(one.q1))
  assert.equal(one.median, 5)
  assert.ok(Number.isNaN(one.q3))
  assert.ok(Number.isNaN(one.iqr))

  assert.deepEqual(quartiles([1, 2]), { q1: 1, median: 1.5, q3: 2, iqr: 1 })
  assert.deepEqual(quartiles([1, 2, 3]), { q1: 1, median: 2, q3: 3, iqr: 2 })
  assert.deepEqual(quartiles([1, 2, 3, 4]), { q1: 1.5, median: 2.5, q3: 3.5, iqr: 2 })
  assert.deepEqual(quartiles([4, 6, 6, 8, 9, 12]), { q1: 6, median: 7, q3: 9, iqr: 3 })
  assert.deepEqual(quartiles([1, 2, 3, 4, 5, 6, 7]), { q1: 2, median: 4, q3: 6, iqr: 4 })
  assert.deepEqual(quartiles([2, 4, 4, 5, 8, 9, 9, 13]), { q1: 4, median: 6.5, q3: 9, iqr: 5 })
})

test('variancePopulation en standardDeviationPopulation: deel door N, niet door N − 1', () => {
  assert.equal(variancePopulation([5, 5, 5, 9, 9, 9]), 4)
  assert.equal(standardDeviationPopulation([5, 5, 5, 9, 9, 9]), 2)
  assert.equal(variancePopulation([2, 4, 4, 5, 7, 8]), 4)
  assert.equal(standardDeviationPopulation([2, 4, 4, 5, 7, 8]), 2)
  assert.equal(variancePopulation([1, 2, 3, 4, 5]), 2)
  assert.equal(variancePopulation([4]), 0)
  assert.equal(standardDeviationPopulation([4]), 0)
  closeTo(standardDeviationPopulation([1, 2, 3, 4]), Math.sqrt(1.25))
  assert.ok(Number.isNaN(variancePopulation([])))
  assert.ok(Number.isNaN(standardDeviationPopulation([])))
})

test('cumulativeFrequencies: bovengrens en cumulatief totaal per klasse', () => {
  const classes = [
    { lower: 0, upper: 10, frequency: 4 },
    { lower: 10, upper: 20, frequency: 6 },
    { lower: 20, upper: 30, frequency: 2 },
  ]
  assert.deepEqual(cumulativeFrequencies(classes), [
    { upper: 10, cumulative: 4 },
    { upper: 20, cumulative: 10 },
    { upper: 30, cumulative: 12 },
  ])
  assert.deepEqual(cumulativeFrequencies([]), [])
  assert.deepEqual(cumulativeFrequencies(null), [])
  assert.deepEqual(cumulativeFrequencies([{ upper: 5, frequency: 0 }, { upper: 10, frequency: 3 }]), [
    { upper: 5, cumulative: 0 },
    { upper: 10, cumulative: 3 },
  ])
})

test('pearsonCorrelation: positief, negatief, perfect, geen noemer en niet-lineair', () => {
  closeTo(pearsonCorrelation([[1, 2], [2, 4], [3, 6], [4, 8]]), 1)
  closeTo(pearsonCorrelation([[1, 8], [2, 6], [3, 4], [4, 2]]), -1)
  assert.equal(pearsonCorrelation([[1, 5], [2, 5], [3, 5]]), 0)
  assert.equal(pearsonCorrelation([[2, 1], [2, 4], [2, 7]]), 0)
  assert.equal(pearsonCorrelation([]), 0)
  assert.equal(pearsonCorrelation([[1, 1]]), 0)
  assert.equal(pearsonCorrelation([[-2, 4], [-1, 1], [0, 0], [1, 1], [2, 4]]), 0)
  closeTo(pearsonCorrelation([[0, 3], [1, 6], [2, 6], [3, 8], [4, 12]]), 0.9534625892455924)
  closeTo(pearsonCorrelation([[1, 13], [2, 10], [3, 10], [4, 9], [5, 8], [6, 3]]), -0.9200332263818236)
})

test('leastSquares: rechte y = ax + b, ook voor randgevallen', () => {
  assert.deepEqual(leastSquares([[1, 2], [2, 4], [3, 6], [4, 8]]), { a: 2, b: 0 })
  assert.deepEqual(leastSquares([[1, 8], [2, 6], [3, 4], [4, 2]]), { a: -2, b: 10 })
  assert.deepEqual(leastSquares([[1, 5], [2, 5], [3, 5]]), { a: 0, b: 5 })
  assert.deepEqual(leastSquares([[0, 3], [1, 6], [2, 6], [3, 8], [4, 12]]), { a: 2, b: 3 })
  assert.deepEqual(leastSquares([[0, 2], [1, 2], [2, 5], [3, 6], [4, 5], [5, 7]]), { a: 1, b: 2 })
  closeTo(leastSquares([[-2, 4], [-1, 1], [0, 0], [1, 1], [2, 4]]).a, 0)
  assert.equal(leastSquares([[-2, 4], [-1, 1], [0, 0], [1, 1], [2, 4]]).b, 2)
  const vertical = leastSquares([[2, 1], [2, 4], [2, 7]])
  assert.ok(Number.isNaN(vertical.a) && Number.isNaN(vertical.b))
  const empty = leastSquares([])
  assert.ok(Number.isNaN(empty.a) && Number.isNaN(empty.b))
})

test('checkNumberInput zonder tolerantie: exacte waarden, uitdrukkingen, breuken en fouten', () => {
  assert.deepEqual(checkNumberInput('4', '4'), { kind: 'correct', message: 'Juist!' })
  assert.deepEqual(checkNumberInput('45/6', '7,5'), { kind: 'correct', message: 'Juist!' })
  assert.deepEqual(checkNumberInput('47 - 12', '35'), { kind: 'correct', message: 'Juist!' })
  assert.deepEqual(checkNumberInput('−3', '-3'), { kind: 'correct', message: 'Juist!' })
  assert.deepEqual(checkNumberInput('4.8', '4'), { kind: 'incorrect', message: 'Niet juist.' })
  assert.deepEqual(checkNumberInput('', '4'), { kind: 'empty', message: 'Typ een getal.' })
  assert.deepEqual(checkNumberInput('   ', '4'), { kind: 'empty', message: 'Typ een getal.' })
  assert.deepEqual(checkNumberInput('abc', '4'), { kind: 'invalid', message: 'Typ een getal.' })
  assert.deepEqual(checkNumberInput('1/0', '4'), { kind: 'division-by-zero', message: 'Delen door nul kan niet.' })
})

test('checkNumberInput met tolerantie: komma of punt, marge en ongeldige invoer', () => {
  assert.equal(checkNumberInput('2', '2', 0.01).kind, 'correct')
  assert.equal(checkNumberInput('2,01', '2', 0.01).kind, 'correct')
  assert.equal(checkNumberInput('2.01', '2', 0.01).kind, 'correct')
  assert.equal(checkNumberInput('−2', '-2', 0.01).kind, 'correct')
  assert.equal(checkNumberInput('1,99', '2', 0.01).kind, 'correct')
  assert.equal(checkNumberInput('2,02', '2', 0.01).kind, 'incorrect')
  assert.equal(checkNumberInput('2,02', '2', 0.01).message, 'Niet juist.')
  assert.equal(checkNumberInput('4,8', '4', 0.01).kind, 'incorrect')
  assert.equal(checkNumberInput('', '4', 0.01).kind, 'empty')
  assert.equal(checkNumberInput('', '4', 0.01).message, 'Typ een getal.')
  assert.equal(checkNumberInput('abc', '4', 0.01).kind, 'invalid')
  assert.equal(checkNumberInput('abc', '4', 0.01).message, 'Typ een getal.')
  assert.equal(checkNumberInput('2', '2', 0).kind, 'correct')
  assert.equal(checkNumberInput('2,001', '2', 0).kind, 'incorrect')
  assert.equal(checkNumberInput('2', '2', -0.1).kind, 'invalid')
  assert.equal(checkNumberInput('2', '2', '0,01').kind, 'invalid')
  assert.equal(checkNumberInput('2', 'x', 0.01).kind, 'invalid')
})

test('checkChoice: juiste keuze, foute keuze en ontbrekende of ongeldige keuze', () => {
  assert.deepEqual(checkChoice(0, 0), { kind: 'correct', message: 'Juist!', expected: 0 })
  assert.deepEqual(checkChoice(1, 0), { kind: 'incorrect', message: 'Niet juist.', expected: 0 })
  assert.equal(checkChoice(null, 0).kind, 'empty')
  assert.equal(checkChoice(null, 0).message, 'Kies een antwoord.')
  assert.equal(checkChoice(undefined, 0).kind, 'empty')
  assert.equal(checkChoice('0', 0).kind, 'invalid')
  assert.equal(checkChoice(0, undefined).kind, 'invalid')
})

test('Figuurhulpen: sectoren, boxplot, trendlijn, as en beschrijvingen', () => {
  const sectors = pieSectors([10, 15, 5])
  closeTo(sectors[0].percent, 100 / 3)
  assert.equal(sectors[1].percent, 50)
  closeTo(sectors[2].percent, 100 / 6)
  assert.equal(sectors[0].startAngle, -90)
  assert.equal(sectors[0].endAngle, 30)
  assert.equal(sectors[1].startAngle, 30)
  assert.equal(sectors[1].endAngle, 210)
  assert.equal(sectors[2].endAngle, 270)
  assert.deepEqual(pieSectors([]), [])
  assert.equal(pieSectors([0, 0])[0].fraction, 0)

  assert.deepEqual(boxplotSummary([4, 6, 7, 8, 9, 12, 15]), {
    min: 4, q1: 6, median: 8, q3: 12, max: 15, iqr: 6,
  })
  assert.ok(Number.isNaN(boxplotSummary([]).median))

  assert.deepEqual(clipTrendLine({ a: 2, b: 3 }, [0, 5], [0, 14]), { from: [0, 3], to: [5, 13] })
  assert.equal(clipTrendLine({ a: 2, b: 3 }, [0, 5], [0, 2]), null)
  assert.deepEqual(clipTrendLine({ a: 0, b: 4 }, [0, 5], [0, 10]), { from: [0, 4], to: [5, 4] })
  assert.equal(clipTrendLine({ a: Number.NaN, b: 1 }, [0, 5], [0, 10]), null)

  const bar = barAxis({ type: 'bar', categories: ['A', 'B', 'C'], values: [94, 96, 98], baseline: 90, yMax: 100 })
  assert.equal(bar.baseline, 90)
  assert.equal(bar.yMax, 100)
  assert.equal(bar.ticks[0], 90)
  assert.equal(bar.ticks.at(-1), 100)
  const autoBar = barAxis({ values: [12, 7, 9] })
  assert.equal(autoBar.baseline, 0)
  assert.ok(autoBar.yMax > 12)

  const domain = axisDomain([2, 3, 3, 4, 8], { includeZero: true })
  assert.deepEqual([domain.min, domain.max, domain.step], [0, 8, 1])
  assert.deepEqual(domain.ticks, [0, 1, 2, 3, 4, 5, 6, 7, 8])
  assert.deepEqual(axisDomain([5, 5, 5]).ticks, [4, 5, 6])

  assert.match(figureDescription({ type: 'dotplot', values: [2, 3, 3, 4, 8], axisLabel: 'wachttijd (min)' }),
    /Puntenstrook met 5 waarnemingen.*2; 3; 3; 4; 8/)
  assert.match(figureDescription({ type: 'bar', categories: ['A', 'B'], values: [94, 98], baseline: 90, yMax: 100 }),
    /verticale as loopt van 90 tot 100/)
  assert.match(figureDescription({ type: 'pie', categories: ['Bus', 'Fiets'], values: [10, 15], showPercentages: true }),
    /Bus: 10 \(40 %\); Fiets: 15 \(60 %\)/)
  assert.match(figureDescription({ type: 'line', labels: ['Jan', 'Feb'], values: [4, 6], unit: '°C' }), /Jan: 4 °C; Feb: 6 °C/)
  assert.match(figureDescription({ type: 'boxplot', values: [4, 6, 7, 8, 9, 12, 15], unit: 'cm' }),
    /minimum 4, eerste kwartiel 6, mediaan 8, derde kwartiel 12 en maximum 15 \(cm\)/)
  assert.match(figureDescription({ type: 'ogive', classes: [{ lower: 0, upper: 10, frequency: 4 }, { lower: 10, upper: 20, frequency: 6 }] }),
    /10 → 4; 20 → 10/)
  assert.match(figureDescription({ type: 'scatter', points: [[1, 2], [2, 4], [3, 6]], xLabel: 'x', yLabel: 'y', trendLine: true }),
    /Spreidingsdiagram.*\(1; 2\); \(2; 4\); \(3; 6\).*trendlijn is getekend/)
  assert.match(figureDescription({ type: 'table', headers: ['Halte', 'Tijd'], rows: [['Gent', '08:12']] }),
    /Tabel.*Gent \| 08:12/)
  assert.equal(figureDescription({ type: 'onbekend' }), 'Onbekende figuur.')
})

// ---------------------------------------------------------------------------
// Labconfiguratie en standaardwaarden
// ---------------------------------------------------------------------------

test('kinds.js: de standaardwaarden van het data-lab uit de opdracht', () => {
  assert.equal(labTypes.data.label, 'Lezen en berekenen bij een dataset')
  const tasks = labTypes.data.defaults.tasks
  assert.equal(tasks.length, 1)
  assert.deepEqual(tasks[0], {
    id: 'gemiddelde',
    kind: 'number',
    prompt: 'Bereken het rekenkundig gemiddelde van de metingen.',
    figure: { type: 'dotplot', values: [2, 3, 3, 4, 8], axisLabel: 'wachttijd (min)' },
    expected: '4',
    hint: 'Tel alle waarden op en deel door het aantal metingen.',
    explanation: 'De som is 2 + 3 + 3 + 4 + 8 = 20 en er zijn 5 metingen: 20 : 5 = 4.',
  })
  assert.doesNotThrow(() => validateDataLab(labTypes.data.defaults))
  assert.equal(mean([2, 3, 3, 4, 8]), 4)
  assert.equal(checkNumberInput('4', tasks[0].expected).kind, 'correct')
})

test('validateDataLab aanvaardt een geldig lab en weigert elke vorm van ongeldige configuratie', () => {
  const baseTask = {
    id: 'proef',
    kind: 'number',
    prompt: 'Bereken het gemiddelde.',
    figure: { type: 'dotplot', values: [1, 2, 3], axisLabel: 'waarde' },
    expected: '2',
    tolerance: 0.01,
    hint: 'Tel op en deel.',
    explanation: 'De som is 6 en er zijn 3 waarden: 6 : 3 = 2.',
  }
  const makeLab = () => ({ tasks: [structuredClone(baseTask)] })
  assert.equal(validateDataLab(makeLab()), true)
  assert.equal(validateDataFigure({ type: 'dotplot', values: [1, 2], axisLabel: 'x' }, 'figuur'), undefined)
  assert.throws(() => validateDataFigure({ type: 'dotplot', values: [1], axisLabel: 'x' }, 'figuur'),
    /figuur\.values: verwacht twee tot twaalf getallen/)
  assert.deepEqual(DATA_FIGURE_TYPES, ['table', 'bar', 'pie', 'line', 'dotplot', 'boxplot', 'ogive', 'scatter'])

  const rejects = (change, pattern) => {
    const lab = makeLab()
    change(lab)
    assert.throws(() => validateDataLab(lab), pattern)
  }

  rejects(lab => { lab.tasks = [] }, /één tot zes/)
  rejects(lab => { lab.tasks = Array.from({ length: 7 }, (_, i) => ({ ...structuredClone(baseTask), id: `t${i}` })) }, /één tot zes/)
  rejects(lab => { lab.tasks[0].id = ' ' }, /id: tekst ontbreekt/)
  rejects(lab => { lab.tasks = [lab.tasks[0], { ...structuredClone(baseTask), id: 'proef' }] }, /dubbele waarde/)
  rejects(lab => { lab.tasks[0].kind = 'text' }, /number of choice/)
  rejects(lab => { lab.tasks[0].prompt = ' ' }, /prompt: tekst ontbreekt/)
  rejects(lab => { lab.tasks[0].explanation = '' }, /explanation: tekst ontbreekt/)
  rejects(lab => { lab.tasks[0].hint = ' ' }, /hint: tekst ontbreekt/)
  rejects(lab => { delete lab.tasks[0].figure }, /figuur ontbreekt/)
  rejects(lab => { lab.tasks[0].figure.type = 'onbekend' }, /onbekend figuurtype/)
  rejects(lab => { lab.tasks[0].figure.title = ' ' }, /figure\.title: tekst ontbreekt/)
  rejects(lab => { lab.tasks[0].expected = ' ' }, /expected: tekst ontbreekt/)
  rejects(lab => { lab.tasks[0].expected = 'abc' }, /expected: ongeldige uitdrukking/)
  rejects(lab => { lab.tasks[0].tolerance = -0.01 }, /tolerance/)

  // Figuur table
  rejects(lab => {
    lab.tasks[0].figure = { type: 'table', headers: [], rows: [['a']] }
  }, /headers/)
  rejects(lab => {
    lab.tasks[0].figure = { type: 'table', headers: Array(7).fill('H'), rows: [['a']] }
  }, /headers/)
  rejects(lab => {
    lab.tasks[0].figure = { type: 'table', headers: [' '], rows: [['a']] }
  }, /headers\[0\]/)
  rejects(lab => {
    lab.tasks[0].figure = { type: 'table', headers: ['A'], rows: [] }
  }, /rows/)
  rejects(lab => {
    lab.tasks[0].figure = { type: 'table', headers: ['A'], rows: Array.from({ length: 13 }, () => ['a']) }
  }, /rows/)
  rejects(lab => {
    lab.tasks[0].figure = { type: 'table', headers: ['A', 'B'], rows: [['a']] }
  }, /evenveel cellen/)
  rejects(lab => {
    lab.tasks[0].figure = { type: 'table', headers: ['A'], rows: [[null]] }
  }, /tekst of een getal/)
  rejects(lab => {
    lab.tasks[0].figure = { type: 'table', headers: ['A'], rows: [['a']], caption: ' ' }
  }, /caption/)

  // Figuur bar
  rejects(lab => {
    lab.tasks[0].figure = { type: 'bar', categories: [], values: [] }
  }, /categorieën/)
  rejects(lab => {
    lab.tasks[0].figure = { type: 'bar', categories: Array(11).fill('A'), values: Array(11).fill(1) }
  }, /categorieën/)
  rejects(lab => {
    lab.tasks[0].figure = { type: 'bar', categories: ['A', 'B'], values: [1] }
  }, /één getal per categorie/)
  rejects(lab => {
    lab.tasks[0].figure = { type: 'bar', categories: ['A'], values: [-1] }
  }, /groter dan of gelijk aan 0/)
  rejects(lab => {
    lab.tasks[0].figure = { type: 'bar', categories: ['A'], values: [5], baseline: -1 }
  }, /baseline/)
  rejects(lab => {
    lab.tasks[0].figure = { type: 'bar', categories: ['A', 'B'], values: [94, 98], baseline: 98 }
  }, /baseline/)
  rejects(lab => {
    lab.tasks[0].figure = { type: 'bar', categories: ['A', 'B'], values: [94, 98], baseline: 90, yMax: 98 }
  }, /yMax/)
  rejects(lab => {
    lab.tasks[0].figure = { type: 'bar', categories: ['A'], values: [5], unit: 3 }
  }, /unit/)

  // Figuur pie
  rejects(lab => {
    lab.tasks[0].figure = { type: 'pie', categories: ['A', 'B'], values: [5, 0] }
  }, /groter dan 0/)
  rejects(lab => {
    lab.tasks[0].figure = { type: 'pie', categories: ['A'], values: [5], showPercentages: 'ja' }
  }, /showPercentages/)
  rejects(lab => {
    lab.tasks[0].figure = { type: 'pie', categories: ['A', 'B'], values: [5] }
  }, /één getal per categorie/)

  // Figuur line
  rejects(lab => {
    lab.tasks[0].figure = { type: 'line', labels: ['A', 'B'], values: [1] }
  }, /één getal per label/)
  rejects(lab => {
    lab.tasks[0].figure = { type: 'line', labels: ['A'], values: ['1'] }
  }, /verwacht een getal/)
  rejects(lab => {
    lab.tasks[0].figure = { type: 'line', labels: Array(11).fill('A'), values: Array(11).fill(1) }
  }, /labels/)

  // Figuur dotplot
  rejects(lab => {
    lab.tasks[0].figure = { type: 'dotplot', values: [1], axisLabel: 'x' }
  }, /dotplot|twee tot twaalf/)
  rejects(lab => {
    lab.tasks[0].figure = { type: 'dotplot', values: Array.from({ length: 13 }, (_, i) => i), axisLabel: 'x' }
  }, /twee tot twaalf/)
  rejects(lab => {
    lab.tasks[0].figure = { type: 'dotplot', values: [1, 2], axisLabel: ' ' }
  }, /axisLabel/)

  // Figuur boxplot
  rejects(lab => {
    lab.tasks[0].figure = { type: 'boxplot', values: [1, 2] }
  }, /drie tot twaalf/)
  rejects(lab => {
    lab.tasks[0].figure = { type: 'boxplot', values: Array.from({ length: 13 }, (_, i) => i) }
  }, /drie tot twaalf/)

  // Figuur ogive
  rejects(lab => {
    lab.tasks[0].figure = { type: 'ogive', classes: [{ lower: 0, upper: 10, frequency: 2 }] }
  }, /twee tot zes/)
  rejects(lab => {
    lab.tasks[0].figure = { type: 'ogive', classes: [{ lower: 10, upper: 10, frequency: 2 }, { lower: 10, upper: 20, frequency: 2 }] }
  }, /lower < upper/)
  rejects(lab => {
    lab.tasks[0].figure = { type: 'ogive', classes: [{ lower: 0, upper: 10, frequency: -1 }, { lower: 10, upper: 20, frequency: 2 }] }
  }, /frequency/)
  rejects(lab => {
    lab.tasks[0].figure = {
      type: 'ogive',
      classes: Array.from({ length: 7 }, (_, i) => ({ lower: i * 10, upper: i * 10 + 10, frequency: 1 })),
    }
  }, /twee tot zes/)

  // Figuur scatter
  rejects(lab => {
    lab.tasks[0].figure = { type: 'scatter', points: [[1, 1], [2, 2]], xLabel: 'x', yLabel: 'y' }
  }, /drie tot twintig/)
  rejects(lab => {
    lab.tasks[0].figure = {
      type: 'scatter',
      points: Array.from({ length: 21 }, (_, i) => [i, i]),
      xLabel: 'x', yLabel: 'y',
    }
  }, /drie tot twintig/)
  rejects(lab => {
    lab.tasks[0].figure = { type: 'scatter', points: [[1, 1], [2], [3, 3]], xLabel: 'x', yLabel: 'y' }
  }, /punt \[x, y\]/)
  rejects(lab => {
    lab.tasks[0].figure = { type: 'scatter', points: [[1, 1], [2, 2], [3, 3]], xLabel: ' ', yLabel: 'y' }
  }, /xLabel/)
  rejects(lab => {
    lab.tasks[0].figure = { type: 'scatter', points: [[1, 1], [2, 2], [3, 3]], xLabel: 'x', yLabel: ' ' }
  }, /yLabel/)
  rejects(lab => {
    lab.tasks[0].figure = { type: 'scatter', points: [[1, 1], [2, 2], [3, 3]], xLabel: 'x', yLabel: 'y', trendLine: 'ja' }
  }, /trendLine/)
  rejects(lab => {
    lab.tasks[0].figure = { type: 'scatter', points: [[1, 1], [2, 2], [3, 3]], xLabel: 'x', yLabel: 'y', xRange: [2, 2] }
  }, /xRange/)

  // Keuze-opgaven
  rejects(lab => {
    lab.tasks[0] = {
      id: 'kies', kind: 'choice', prompt: 'Kies.', figure: { type: 'dotplot', values: [1, 2], axisLabel: 'x' },
      choices: ['A'], answerIndex: 0, explanation: 'Omdat.',
    }
  }, /twee tot vier keuzes/)
  rejects(lab => {
    lab.tasks[0] = {
      id: 'kies', kind: 'choice', prompt: 'Kies.', figure: { type: 'dotplot', values: [1, 2], axisLabel: 'x' },
      choices: ['A', 'B', 'C', 'D', 'E'], answerIndex: 0, explanation: 'Omdat.',
    }
  }, /twee tot vier keuzes/)
  rejects(lab => {
    lab.tasks[0] = {
      id: 'kies', kind: 'choice', prompt: 'Kies.', figure: { type: 'dotplot', values: [1, 2], axisLabel: 'x' },
      choices: ['A', 'A'], answerIndex: 0, explanation: 'Omdat.',
    }
  }, /dubbele keuze/)
  rejects(lab => {
    lab.tasks[0] = {
      id: 'kies', kind: 'choice', prompt: 'Kies.', figure: { type: 'dotplot', values: [1, 2], axisLabel: 'x' },
      choices: ['A', 'B'], answerIndex: 2, explanation: 'Omdat.',
    }
  }, /answerIndex/)
  rejects(lab => {
    lab.tasks[0] = {
      id: 'kies', kind: 'choice', prompt: 'Kies.', figure: { type: 'dotplot', values: [1, 2], axisLabel: 'x' },
      choices: ['A', 'B'], answerIndex: 0.5, explanation: 'Omdat.',
    }
  }, /answerIndex/)
})

// ---------------------------------------------------------------------------
// De vier lessen
// ---------------------------------------------------------------------------

const lessonSpecs = [
  {
    id: 'tabellen-en-diagrammen',
    title: 'Hoe lees en bereken je gegevens uit tabellen en diagrammen?',
    lpd: 'I-Wis-a:35',
    taskIds: ['treintijd', 'prijslijst', 'hoogste-sport', 'fiets-percentage', 'temperatuur-verandering', 'beste-voorstelling'],
    exitIndex: 2,
  },
  {
    id: 'centrum-en-spreidingsmaten',
    title: 'Hoe beschrijf je een reeks met centrum- en spreidingsmaten?',
    lpd: "II-WisS''-d:38",
    taskIds: ['gemiddelde', 'mediaan', 'modus', 'variatiebreedte', 'iqr', 'variantie'],
    exitIndex: 1,
  },
  {
    id: 'statistische-gegevens-analyseren',
    title: 'Hoe herken je misleidende diagrammen en statistische gegevens?',
    lpd: "II-WisS''-d:39",
    taskIds: ['afgeknotte-as', 'gemiddelde', 'mediaan', 'welke-maat', 'scheve-verdeling', 'ontbrekende-info'],
    exitIndex: 0,
  },
  {
    id: 'spreidingsdiagrammen',
    title: 'Hoe onderzoek je het verband tussen twee grootheden met een spreidingsdiagram?',
    lpd: "II-WisS''-d:40",
    taskIds: ['voorspel-trendlijn', 'teken-correlatie', 'sterkte-correlatie', 'uitschieter', 'niet-lineair', 'tweede-trendlijn'],
    exitIndex: 0,
  },
]

test('De vier lessen voldoen aan het lescontract en aan de vaste ABC-structuur', async () => {
  const allowedVisualizations = [
    'arithmetic', 'number-line', 'linear-function', 'quadratic-function', 'linear-system',
    'triangle-figure', 'angle-figure', 'histogram', 'dot-plot', 'equation-figure',
  ]
  for (const spec of lessonSpecs) {
    const lpd = leerplandoelForLesson(spec.id)
    assert.ok(lpd, spec.id)
    assert.equal(lpd.id, spec.lpd)
    await validateLessons([entryFor(spec.id)])
    const board = boards[spec.id]
    assert.equal(board.subject, 'Wiskunde')
    assert.equal(board.title, spec.title)
    assert.equal(board.objectives.length, 3)
    for (const goal of board.objectives) {
      assert.ok(goal.prefix.startsWith('Ik kan '), `${spec.id}: doel begint met Ik kan`)
      assert.ok(goal.verb.trim().length > 0)
      assert.ok(goal.suffix.trim().length > 0)
    }
    assert.deepEqual(board.phases.map(phase => phase.id), ['A', 'B', 'C'])
    const cards = cardsOf(board)
    assert.deepEqual(cards.map(card => card.id), ['aflezen', 'uitleg', 'lab', 'schrift', 'exit', 'terugblik'])
    assert.deepEqual(cards.map(card => card.kind), ['recall', 'presentation', 'lab', 'paper', 'exit', 'reflection'])

    const recall = cards.find(card => card.kind === 'recall')
    assert.equal(recall.thinkSeconds, 40)
    assert.equal(recall.questions.length, 2)
    assert.equal(new Set(recall.questions.map(question => question.id)).size, 2)
    for (const [index, question] of recall.questions.entries()) {
      assert.ok(question.prompt.trim())
      assert.ok(question.answer.trim())
      assert.equal(question.options, undefined)
      if (index > 0) assert.equal(question.visualization, undefined)
      if (question.visualization) assert.ok(allowedVisualizations.includes(question.visualization.type))
    }

    const presentation = cards.find(card => card.kind === 'presentation')
    assert.equal(presentation.slides[0].layout, 'title')
    assert.ok(presentation.slides.some(slide => slide.layout === 'predict'
      && slide.question.trim() && slide.revealText.trim()))
    assert.ok(presentation.slides.some(slide => slide.layout === 'equation-solver'
      || (slide.layout === 'steps' && slide.steps?.length)))
    for (const slide of presentation.slides) {
      if (slide.layout === 'equation-solver') {
        assert.ok(slide.steps.length >= 1 && slide.steps.length <= 4)
        for (const step of slide.steps) {
          assert.ok(step.formula.startsWith('\\(') && step.formula.endsWith('\\)'))
        }
      }
    }
    // v-html-dia's bevatten geen platte LaTeX.
    for (const slide of presentation.slides) {
      if (['predict', 'steps', 'summary', 'value-table', 'definition', 'properties', 'comparison'].includes(slide.layout)) {
        const content = allStrings(slide).join(' ')
        assert.doesNotMatch(content, /\\\(|\\frac/, `${spec.id}: geen platte LaTeX in ${slide.layout}`)
      }
    }

    const lab = labOf(board)
    assert.equal(lab.type, 'data')
    assert.equal(validateDataLab(lab), true)
    assert.deepEqual(lab.tasks.map(task => task.id), spec.taskIds)
    for (const task of lab.tasks) {
      assert.ok(task.prompt.trim())
      assert.ok(task.explanation.trim())
      assert.ok(task.figure && DATA_FIGURE_TYPES.includes(task.figure.type))
      for (const text of [task.prompt, task.explanation, task.hint ?? '', ...(task.choices ?? [])]) {
        assert.doesNotThrow(() => parseMathText(text), `${spec.id}/${task.id}: ongeldige formule`)
      }
      if (task.kind === 'number') {
        assert.equal(checkNumberInput(task.expected, task.expected, task.tolerance).kind, 'correct')
      } else {
        assert.ok(task.answerIndex >= 0 && task.answerIndex < task.choices.length)
      }
    }

    const paper = cards.find(card => card.kind === 'paper')
    assert.equal(paper.instructions.length, 6)
    assert.equal(paper.extraInstructions.length, 1)
    assert.ok(paper.instructions.every(item => !item.startsWith('Extra:')))
    assert.ok(paper.extraInstructions.every(item => !item.startsWith('Extra:')))

    const exit = cards.find(card => card.kind === 'exit')
    assert.ok(exit.prompt.trim())
    assert.equal(exit.options.length, 4)
    assert.equal(new Set(exit.options).size, 4)
    assert.equal(exit.answerIndex, spec.exitIndex)
    if (exit.visualization) assert.ok(allowedVisualizations.includes(exit.visualization.type))

    const reflection = cards.find(card => card.kind === 'reflection')
    assert.deepEqual(reflection, { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' })

    // Elke tekst is geldige wiskundetekst voor parseMathText (card en lab).
    for (const text of allStrings(board)) assert.doesNotThrow(() => parseMathText(text))
    // Geen verwijzing naar Nando-materiaal in de leerlinggerichte lesdata.
    assert.doesNotMatch(JSON.stringify(board), /Nando/)

    // De lespagina en de leerkrachtnotities bestaan met de verplichte koppen.
    const html = readFileSync(new URL(`../lessen/${spec.id}/index.html`, import.meta.url), 'utf8')
    assert.match(html, /<title>STEM · ABC-lesbord<\/title>/)
    assert.match(html, /src="\/src\/abc\/main\.js"/)
    const doc = readFileSync(new URL(`../docs/lessen/${spec.id}.md`, import.meta.url), 'utf8')
    for (const heading of [
      'Leerplandoel:', '## Benodigde middelen', '## A1 · Voorkennis', '## A2 · Presentatie',
      '## B1 · Leerlab', '## B2 · Verplichte opdrachten', '## B2 · Sneller klaar?',
      '## C1 · Exitticket', '## C2 · Doelen',
    ]) {
      assert.ok(doc.includes(heading), `${spec.id}: ontbreekt ${heading}`)
    }
  }
})

// ---------------------------------------------------------------------------
// Getallen in de lessen, gecontroleerd met de pure module
// ---------------------------------------------------------------------------

test('Les 1 · tabellen-en-diagrammen: alle getallen uit de opgaven kloppen', () => {
  const board = boards['tabellen-en-diagrammen']
  const tasks = labOf(board).tasks
  assert.deepEqual(tasks.map(task => task.figure.type),
    ['table', 'table', 'bar', 'pie', 'line', 'table'])

  // Tabel: 08:12 → 08:47
  assert.equal(tasks[0].expected, String(47 - 12))
  assert.equal(checkNumberInput('35', tasks[0].expected).kind, 'correct')
  assert.deepEqual(tasks[0].figure.rows, [['Gent', '08:12'], ['Brugge', '08:47']])

  // Prijslijst: 3 × € 2,40
  closeTo(3 * 2.4, Number(tasks[1].expected.replace(',', '.')))
  assert.equal(checkNumberInput('7,2', tasks[1].expected).kind, 'correct')
  assert.equal(checkNumberInput('7.20', tasks[1].expected).kind, 'correct')

  // Staafdiagram: hoogste aantal
  const bar = tasks[2].figure
  const highest = bar.values.indexOf(Math.max(...bar.values))
  assert.equal(highest, tasks[2].answerIndex)
  assert.equal(bar.values[highest], 12)
  assert.equal(bar.baseline, 0)

  // Cirkeldiagram: 15 van 30 = 50 %
  const pie = tasks[3].figure
  const totalPie = pie.values.reduce((sum, value) => sum + value, 0)
  assert.equal(totalPie, 30)
  const sectors = pieSectors(pie.values)
  assert.equal(sectors[1].percent, Number(tasks[3].expected))
  assert.equal(sectors[1].percent, 50)

  // Lijndiagram: 15 − 18 = −3
  const line = tasks[4].figure
  const feb = line.values[line.labels.indexOf('Feb')]
  const mar = line.values[line.labels.indexOf('Mrt')]
  assert.equal(feb, 18)
  assert.equal(mar, 15)
  assert.equal(mar - feb, Number(tasks[4].expected))
  assert.equal(tasks[4].expected, '-3')

  // Juiste voorstelling: lijndiagram voor een verloop in de tijd
  assert.equal(tasks[5].answerIndex, 1)
  assert.match(tasks[5].choices[1], /lijndiagram/i)
  assert.equal(tasks[5].figure.rows.length, 6)

  // Exitticket: 3 van 8 = 37,5 %
  const exit = exitOf(board)
  const values = exit.visualization.values
  assert.equal(values.length, 8)
  const percent = values.filter(value => value === 3).length / values.length * 100
  assert.equal(percent, 37.5)
  assert.match(exit.options[exit.answerIndex], /37,5/)
})

test('Les 2 · centrum-en-spreidingsmaten: alle maten kloppen exact', () => {
  const board = boards['centrum-en-spreidingsmaten']
  const tasks = labOf(board).tasks
  const series = [4, 6, 6, 8, 9, 12]
  assert.equal(mean(series), 7.5)
  assert.equal(median(series), 7)
  assert.deepEqual(modes(series), [6])
  assert.equal(rangeOf(series), 8)
  assert.deepEqual(quartiles(series), { q1: 6, median: 7, q3: 9, iqr: 3 })
  assert.deepEqual(tasks[0].figure.values, series)
  assert.equal(tasks[0].expected, '7,5')
  assert.equal(checkNumberInput(tasks[0].expected, String(mean(series))).kind, 'correct')
  assert.equal(tasks[1].expected, String(median(series)))
  assert.equal(tasks[2].expected, String(modes(series)[0]))
  assert.equal(tasks[3].expected, String(rangeOf(series)))
  assert.equal(tasks[4].figure.type, 'boxplot')
  assert.equal(tasks[4].expected, String(quartiles(series).iqr))
  assert.equal(boxplotSummary(series).q1, 6)
  assert.equal(boxplotSummary(series).q3, 9)

  const scores = [5, 5, 5, 9, 9, 9]
  assert.equal(mean(scores), 7)
  assert.equal(variancePopulation(scores), 4)
  assert.equal(standardDeviationPopulation(scores), 2)
  assert.equal(tasks[5].expected, '4')
  assert.equal(tasks[5].tolerance, 0.01)
  assert.equal(checkNumberInput('4', tasks[5].expected, tasks[5].tolerance).kind, 'correct')
  assert.equal(checkNumberInput('4,005', tasks[5].expected, tasks[5].tolerance).kind, 'correct')
  assert.equal(checkNumberInput('4,8', tasks[5].expected, tasks[5].tolerance).kind, 'incorrect')
  assert.equal(checkNumberInput('4,02', tasks[5].expected, tasks[5].tolerance).kind, 'incorrect')

  // A2-voorbeeldreeks 2, 4, 4, 5, 7, 8 (met de vervanging 8 → 18).
  const les = [2, 4, 4, 5, 7, 8]
  assert.equal(mean(les), 5)
  assert.equal(median(les), 4.5)
  assert.deepEqual(modes(les), [4])
  assert.equal(rangeOf(les), 6)
  assert.deepEqual(quartiles(les), { q1: 4, median: 4.5, q3: 7, iqr: 3 })
  assert.equal(variancePopulation(les), 4)
  assert.equal(standardDeviationPopulation(les), 2)
  const lesGewijzigd = [2, 4, 4, 5, 7, 18]
  closeTo(mean(lesGewijzigd), 40 / 6)
  assert.equal(median(lesGewijzigd), 4.5)

  // B2-reeks 6, 8, 8, 11, 12, 15 en de variant met 40 als uitschieter.
  const b2 = [6, 8, 8, 11, 12, 15]
  assert.equal(mean(b2), 10)
  assert.equal(median(b2), 9.5)
  assert.deepEqual(modes(b2), [8])
  assert.equal(rangeOf(b2), 9)
  assert.deepEqual(quartiles(b2), { q1: 8, median: 9.5, q3: 12, iqr: 4 })
  assert.equal(variancePopulation(b2), 9)
  assert.equal(standardDeviationPopulation(b2), 3)
  const b2Outlier = [6, 8, 8, 11, 12, 40]
  closeTo(mean(b2Outlier), 85 / 6)
  assert.equal(median(b2Outlier), 9.5)
  assert.deepEqual(quartiles(b2Outlier), { q1: 8, median: 9.5, q3: 12, iqr: 4 })
  closeTo(variancePopulation(b2Outlier), 137.47222222222223, 1e-9)
  closeTo(standardDeviationPopulation(b2Outlier), 11.724854891307706, 1e-9)

  // Extra: 6, 8, 8, 10, 11, 12, 15.
  const extra = [6, 8, 8, 10, 11, 12, 15]
  assert.equal(mean(extra), 10)
  assert.equal(median(extra), 10)
  closeTo(variancePopulation(extra), 54 / 7)
  closeTo(standardDeviationPopulation(extra), Math.sqrt(54 / 7))

  // Exitticket: Q1 = 4, Q3 = 9, IQR = 5.
  const exit = exitOf(board)
  const exitSeries = exit.visualization.values
  assert.deepEqual(exitSeries, [2, 4, 4, 5, 8, 9, 9, 13])
  assert.deepEqual(quartiles(exitSeries), { q1: 4, median: 6.5, q3: 9, iqr: 5 })
  assert.equal(exit.options[exit.answerIndex], '5')
})

test('Les 3 · statistische-gegevens-analyseren: misleidingen en maten kloppen', () => {
  const board = boards['statistische-gegevens-analyseren']
  const tasks = labOf(board).tasks

  // Staafdiagram met afgeknotte y-as.
  const bar = tasks[0].figure
  assert.equal(bar.baseline, 90)
  assert.equal(bar.yMax, 100)
  assert.equal(Math.max(...bar.values), 98)
  assert.ok(bar.baseline < Math.min(...bar.values))
  assert.equal(tasks[0].answerIndex, 0)

  // Reeks 4, 5, 5, 6, 30.
  const wachten = [4, 5, 5, 6, 30]
  assert.equal(mean(wachten), 10)
  assert.equal(median(wachten), 5)
  assert.deepEqual(modes(wachten), [5])
  assert.equal(rangeOf(wachten), 26)
  assert.equal(tasks[1].expected, String(mean(wachten)))
  assert.equal(tasks[2].expected, String(median(wachten)))
  assert.equal(tasks[3].answerIndex, 0)

  // Scheef naar rechts: 1, 2, 2, 3, 3, 3, 4, 4, 5, 9.
  const scheef = tasks[4].figure.values
  assert.equal(mean(scheef), 3.6)
  assert.equal(median(scheef), 3)
  assert.ok(mean(scheef) > median(scheef))
  assert.deepEqual(quartiles(scheef), { q1: 2, median: 3, q3: 4, iqr: 2 })
  assert.equal(tasks[4].answerIndex, 1)

  // Percentagestellling: 35 + 25 + 20 + 15 = 95.
  const table = tasks[5].figure
  const percentages = table.rows.map(row => Number(row[1].replace(',', '.').replace(' %', '')))
  assert.equal(percentages.reduce((sum, value) => sum + value, 0), 95)
  assert.equal(tasks[5].answerIndex, 0)

  // Instapreeks 3, 4, 4, 5, 20.
  assert.equal(mean([3, 4, 4, 5, 20]), 7.2)
  assert.equal(median([3, 4, 4, 5, 20]), 4)

  // B2-reeks 4, 5, 5, 6, 8, 30.
  const b2 = [4, 5, 5, 6, 8, 30]
  closeTo(mean(b2), 58 / 6)
  assert.equal(median(b2), 5.5)
  assert.deepEqual(quartiles(b2), { q1: 5, median: 5.5, q3: 8, iqr: 3 })
  assert.equal(rangeOf(b2), 26)

  // B2-reeks 2, 3, 3, 3, 4, 4, 5, 5, 6, 15.
  const vorm = [2, 3, 3, 3, 4, 4, 5, 5, 6, 15]
  assert.equal(mean(vorm), 5)
  assert.equal(median(vorm), 4)
  assert.deepEqual(quartiles(vorm), { q1: 3, median: 4, q3: 5, iqr: 2 })

  // Extra: 4, 5, 5, 6, 8.
  const extra = [4, 5, 5, 6, 8]
  assert.equal(mean(extra), 5.6)
  assert.equal(median(extra), 5)

  // Exitticket: 3, 4, 4, 4, 5, 5, 6, 20.
  const exit = exitOf(board)
  const exitSeries = exit.visualization.values
  assert.deepEqual(exitSeries, [3, 4, 4, 4, 5, 5, 6, 20])
  assert.equal(mean(exitSeries), 6.375)
  assert.equal(median(exitSeries), 4.5)
  assert.ok(mean(exitSeries) > median(exitSeries))
  assert.equal(exit.answerIndex, 0)
})

test('Les 4 · spreidingsdiagrammen: trendlijnen, correlaties en r kloppen', () => {
  const board = boards.spreidingsdiagrammen
  const tasks = labOf(board).tasks

  // Opgave 1: punten rond y = 2x + 3, trendlijn voorspelt 11 bij x = 4.
  const first = tasks[0]
  const firstLine = leastSquares(first.figure.points)
  assert.deepEqual(firstLine, { a: 2, b: 3 })
  assert.equal(firstLine.a * 4 + firstLine.b, 11)
  assert.equal(first.expected, '11')
  closeTo(pearsonCorrelation(first.figure.points), 0.9534625892455924)

  // Opgave 2: dalende puntenwolk → negatief.
  const negative = tasks[1]
  assert.ok(leastSquares(negative.figure.points).a < 0)
  assert.ok(pearsonCorrelation(negative.figure.points) < 0)
  closeTo(pearsonCorrelation(negative.figure.points), -0.9933992677987828)
  assert.equal(negative.answerIndex, 1)

  // Opgave 3: r = −0,92 → sterk negatief; de figuur heeft r ≈ −0,92.
  const strength = tasks[2]
  closeTo(pearsonCorrelation(strength.figure.points), -0.9200332263818236)
  assert.ok(Math.abs(pearsonCorrelation(strength.figure.points) - (-0.92)) < 0.001)
  assert.match(strength.prompt, /−0,92/)
  assert.equal(strength.answerIndex, 0)

  // Opgave 4: uitschieter (6; 18).
  const outlier = tasks[3]
  assert.ok(outlier.figure.points.some(([x, y]) => x === 6 && y === 18))
  assert.equal(outlier.choices[outlier.answerIndex], '(6; 18)')

  // Opgave 5: parabool y = x² → r = 0, hoewel er een verband is.
  const parabola = tasks[4]
  assert.deepEqual(leastSquares(parabola.figure.points), { a: 0, b: 2 })
  assert.equal(pearsonCorrelation(parabola.figure.points), 0)
  assert.equal(parabola.answerIndex, 1)

  // Opgave 6: tweede trendlijn y = x + 2 → 8 bij x = 6.
  const second = tasks[5]
  assert.deepEqual(leastSquares(second.figure.points), { a: 1, b: 2 })
  assert.equal(leastSquares(second.figure.points).a * 6 + leastSquares(second.figure.points).b, 8)
  assert.equal(second.expected, '8')

  // A2: trendlijn y = 1,5x + 2 bij x = 4, en r van vier punten.
  assert.equal(1.5 * 4 + 2, 8)
  assert.equal(1.5 * 0 + 2, 2)
  const four = [[1, 2], [2, 4], [3, 5], [4, 7]]
  closeTo(pearsonCorrelation(four), 8 / Math.sqrt(65))
  assert.deepEqual(leastSquares(four), { a: 1.6, b: 0.5 })

  // B2 opgave 1: uren studie en punten.
  const study = [[1, 10], [2, 11], [3, 10], [4, 14], [5, 13], [6, 16]]
  closeTo(pearsonCorrelation(study), 0.8827348295047496)
  closeTo(leastSquares(study).a, 8 / 7)
  closeTo(leastSquares(study).b, 25 / 3)

  // Extra: (0;1), (1;2), (2;3), (3;4) → (3;10).
  const original = [[0, 1], [1, 2], [2, 3], [3, 4]]
  assert.deepEqual(leastSquares(original), { a: 1, b: 1 })
  closeTo(pearsonCorrelation(original), 1)
  const replaced = [[0, 1], [1, 2], [2, 3], [3, 10]]
  const replacedLine = leastSquares(replaced)
  closeTo(replacedLine.a, 2.8)
  closeTo(replacedLine.b, -0.2)
  closeTo(pearsonCorrelation(replaced), 14 / Math.sqrt(250))

  // Exitticket: r = 0,12 → zwak positief, toch het spreidingsdiagram bekijken.
  const exit = exitOf(board)
  assert.match(exit.prompt, /0,12/)
  assert.equal(exit.answerIndex, 0)
  assert.match(exit.options[exit.answerIndex], /zwak positief/i)
})
