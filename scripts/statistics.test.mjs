import assert from 'node:assert/strict'
import test from 'node:test'
import { lessons } from '../src/data/catalog.js'
import {
  changeExplanation, describeSample, dotPlotDescription, dotPlotLayout, formatStatistic,
  formatValueList, statisticsChange, statisticsPrediction,
} from '../src/labs/statistics.js'
import { validateLessons } from './lesson-contract.mjs'

const entry = lessons.find(lesson => lesson.id === 'gemiddelde-en-mediaan')

test('Een meetreeks wordt numeriek gesorteerd zonder de invoer te veranderen', () => {
  const values = [10, 2, 2, -1]
  assert.deepEqual(describeSample(values), {
    sorted: [-1, 2, 2, 10], count: 4, sum: 13, mean: 3.25, median: 2, middleValues: [2, 2],
    frequencies: [{ value: -1, frequency: 1 }, { value: 2, frequency: 2 }, { value: 10, frequency: 1 }],
  })
  assert.deepEqual(values, [10, 2, 2, -1])
  assert.equal(describeSample([1, 4, 2, 3]).median, 2.5)
  assert.equal(describeSample([8, 2, 4]).median, 4)
  assert.equal(describeSample([]).median, null)
  assert.equal(describeSample([]).mean, null)
})

test('Puntenstrook stapelt identieke metingen en houdt een vaste numerieke as', () => {
  const { points, ticks, minorTicks, rows } = dotPlotLayout([3, 3, 8, 0, 20], [0, 20])
  assert.deepEqual(points.map(({ row, position }) => [row, position]), [[0, 15], [1, 15], [0, 40], [0, 0], [0, 100]])
  assert.deepEqual(ticks.map(({ value }) => value), [0, 5, 10, 15, 20])
  assert.equal(rows, 2)
  assert.equal(minorTicks.length, 16)
  assert.ok(minorTicks.includes(15) && !minorTicks.includes(25))
  assert.equal(formatStatistic(2.5), '2,5')
  assert.equal(formatStatistic(2 / 3), '≈ 0,67')
  assert.equal(formatStatistic(null), '—')
})

test('De toegankelijke omschrijving noemt as en meetwaarden zonder het antwoord te formuleren', () => {
  const description = dotPlotDescription([8, 3, 2, 3, 4], [0, 20], 'Wachttijd (min)')
  assert.equal(description,
    'Puntenstrook: Wachttijd (min). De as loopt van 0 tot 20. Elke stip is één meting; gelijke metingen staan boven elkaar. De stippen staan op 2, 3, 3, 4 en 8.')
  assert.doesNotMatch(description, /twee|2 keer/i)
  assert.equal(formatValueList([2.5, -1, 0]), '2,5, -1 en 0')
  assert.equal(formatValueList([4]), '4')
})

test('Een wijziging en haar uitleg houden som, aantal en ordening bij', () => {
  const values = [2, 3, 3, 4, 8]
  const change = statisticsChange(values, 4, 18)
  assert.deepEqual(change.values, [2, 3, 3, 4, 18])
  assert.equal(change.before.mean, 4)
  assert.equal(change.after.mean, 6)
  assert.equal(change.after.median, 3)
  assert.equal(changeExplanation(values, 4, 18),
    'Gemiddelde 4 → 6 (som 20 → 30, gedeeld door 5). Mediaan blijft 3: geordend 2, 3, 3, 4 en 18; het middelste getal is 3.')
  assert.equal(changeExplanation(values, 4, 13),
    'Gemiddelde 4 → 5 (som 20 → 25, gedeeld door 5). Mediaan blijft 3: geordend 2, 3, 3, 4 en 13; het middelste getal is 3.')
  assert.equal(changeExplanation([2, 4, 6, 8], 3, 10),
    'Gemiddelde 5 → 5,5 (som 20 → 22, gedeeld door 4). Mediaan blijft 5: geordend 2, 4, 6 en 10; de twee middelste getallen zijn 4 en 6.')
})

test('De voorspelopdracht gaat over de verandering van 8 naar 18', () => {
  const task = statisticsPrediction([2, 3, 3, 4, 8], 4, [13, 18])
  assert.equal(task.originalValue, 8)
  assert.equal(task.targetValue, 18)
  assert.equal(task.question, 'Vervang 8 door 18. Wat stijgt?')
  assert.deepEqual(task.choices, [
    'Alleen het gemiddelde stijgt.',
    'Alleen de mediaan stijgt.',
    'Beide stijgen.',
    'Geen van beide stijgt.',
  ])
  assert.equal(task.choices[task.answer], 'Alleen het gemiddelde stijgt.')
  const decreasing = statisticsPrediction([2, 4, 8], 1, [9, 3])
  assert.equal(decreasing.targetValue, 3)
  assert.equal(decreasing.question, 'Vervang 4 door 3. Wat daalt?')
  assert.equal(decreasing.choices[decreasing.answer], 'Beide dalen.')
})

test('De demo laat met dezelfde reeks een ander gemiddelde en een gelijke mediaan zien', async () => {
  const { board } = await entry.load()
  const cards = board.phases.flatMap(phase => phase.cards)
  const labCard = cards.find(card => card.kind === 'lab')
  const lab = labCard.lab
  assert.deepEqual(lab.values, cards[0].questions[0].visualization.values)
  assert.doesNotMatch(labCard.prompt, /Hoeveel wachttijden/)
  assert.match(labCard.prompt, /uitschieter/i)
  const runs = [lab.values[lab.changeIndex], ...lab.alternatives].map(replacement =>
    describeSample(lab.values.map((value, i) => i === lab.changeIndex ? replacement : value)))
  assert.deepEqual(runs.map(data => [data.mean, data.median]), [[4, 3], [5, 3], [6, 3]])
  const prediction = statisticsPrediction(lab.values, lab.changeIndex, lab.alternatives)
  assert.equal(prediction.choices[prediction.answer], 'Alleen het gemiddelde stijgt.')
  const exit = cards.find(card => card.kind === 'exit')
  assert.equal(exit.prompt, 'Alleen de 7 wordt vervangen door 17. Wat stijgt?')
  assert.deepEqual(exit.options, ['Alleen de mediaan.', 'Beide.', 'Alleen het gemiddelde.', 'Geen van beide.'])
  assert.equal(exit.options[exit.answerIndex], 'Alleen het gemiddelde.')
  const exitDescription = dotPlotDescription(exit.visualization.values, exit.visualization.domain, exit.visualization.axisLabel)
  assert.match(exitDescription, /De stippen staan op 1, 2, 2, 3 en 7\./)
  assert.doesNotMatch(exitDescription, /17/)
  const paper = cards.find(card => card.kind === 'paper')
  assert.deepEqual(paper.instructions, [
    'Teken een puntenstrook voor deze wachttijden: 9, 4, 3, 5 en 4 minuten.',
    'Bereken het gemiddelde en bepaal de mediaan.',
    'Vervang 9 door 19 minuten. Bepaal beide centrummaten opnieuw.',
    'Welke centrummaat is het minst veranderd? Leg uit waarom.',
  ])
  assert.deepEqual(paper.extraInstructions, [
    'Voeg aan de tweede reeks een wachttijd van 5 minuten toe. Bepaal de mediaan van de zes wachttijden.',
  ])
  await validateLessons([entry])
})

test('Lescontrole wijst ongeldige meetreeksen, wijzigingsposities en assen af', async () => {
  const changes = [
    [data => { data.lab.values = ['3', 3] }, /lab\.values\[0\]/],
    [data => { data.lab.changeIndex = -1 }, /lab\.changeIndex/],
    [data => { data.lab.alternatives = [8] }, /lab\.alternatives/],
    [data => { data.lab.alternatives = [21] }, /lab\.alternatives\[0\]/],
    [data => { data.exit.visualization.domain = [5, 5] }, /visualization\.domain/],
    [data => { data.exit.visualization.values = Array(9).fill(2) }, /visualization\.values/],
    [data => { data.exit.visualization.values = [0.001, 3] }, /visualization\.values\[0\]/],
  ]
  for (const [change, error] of changes) {
    const { board } = await entry.load()
    const data = { board: structuredClone(board) }
    const cards = data.board.phases.flatMap(phase => phase.cards)
    change({ lab: cards.find(card => card.kind === 'lab').lab, exit: cards.find(card => card.kind === 'exit') })
    await assert.rejects(validateLessons([{ ...entry, load: async () => data }]), error)
  }
})
