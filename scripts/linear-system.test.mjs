import assert from 'node:assert/strict'
import test from 'node:test'
import { lessons } from '../src/data/catalog.js'
import {
  formatCoefficient, formatLineValue, fractionLabel, fractionText, lineFormula, linearSystemSliderRange,
  linearSystemSolution, linearSystemTrials, pointLabel, sameLine, solutionInWindow, solutionSentence,
  systemCheck, systemObservation, visibleLineSegment,
} from '../src/labs/linear-system.js'
import { validateLessons } from './lesson-contract.mjs'

const entry = lessons.find(lesson => lesson.id === 'stelsels-van-vergelijkingen')
const f = { a: 1, b: 1 }
const g = { a: -1, b: 5 }

test('Twee verschillende hellingen geven één exact snijpunt', () => {
  const solution = linearSystemSolution(f, g)
  assert.equal(solution.kind, 'one')
  assert.deepEqual([solution.x, solution.y], [2, 3])
  assert.deepEqual(solution.xParts, [2, 1])
  assert.deepEqual(solution.yParts, [3, 1])
  assert.equal(pointLabel(solution), 'P(2; 3)')
  assert.equal(systemObservation(f, g), 'De rechten snijden elkaar in P(2; 3).')
  assert.equal(solutionSentence(f, g), 'Het stelsel heeft één oplossing: x = 2 en y = 3.')
})

test('Een gebroken snijpunt blijft exact en gebruikt een Nederlandse komma', () => {
  const third = linearSystemSolution({ a: 2, b: 1 }, { a: -1, b: 3 })
  assert.equal(third.kind, 'one')
  assert.deepEqual(third.xParts, [2, 3])
  assert.deepEqual(third.yParts, [7, 3])
  assert.equal(pointLabel(third), 'P(2/3; 7/3)')
  assert.equal(systemObservation({ a: 2, b: 1 }, { a: -1, b: 3 }),
    'De rechten snijden elkaar in P(2/3; 7/3).')
  assert.equal(solutionSentence({ a: 2, b: 1 }, { a: -1, b: 3 }),
    'Het stelsel heeft één oplossing: x = 2/3 ≈ 0,67 en y = 7/3 ≈ 2,33.')
  assert.deepEqual(systemCheck({ a: 2, b: 1 }, { a: -1, b: 3 }, third), [
    { name: 'f', text: 'f(2/3) = 7/3' },
    { name: 'g', text: 'g(2/3) = 7/3' },
  ])
  const half = linearSystemSolution({ a: 1, b: 0.5 }, { a: -0.5, b: 2 })
  assert.equal(pointLabel(half), 'P(1; 1,5)')
  assert.equal(fractionLabel([-3, 1]), '−3')
  assert.equal(fractionLabel([-1, 3]), '−1/3')
  assert.equal(fractionLabel([2, 6]), '1/3', 'breuken worden altijd vereenvoudigd')
  assert.equal(fractionLabel([1, -2]), '−0,5')
  assert.equal(fractionText([1, 3]), '1/3 ≈ 0,33')
  assert.equal(fractionText([-2, 3]), '−2/3 ≈ −0,67')
  assert.equal(fractionText([1, 2048]), '1/2048 ≈ 0,0005')
  assert.equal(fractionText([2, 6]), '1/3 ≈ 0,33')
  assert.equal(fractionText([3, 2]), '1,5')
})

test('Evenwijdige en samenvallende rechten hebben geen of oneindig veel oplossingen', () => {
  const parallel = linearSystemSolution({ a: 1, b: 1 }, { a: 1, b: 5 })
  assert.deepEqual(parallel, { kind: 'none' })
  assert.equal(pointLabel(parallel), '')
  assert.equal(systemObservation({ a: 1, b: 1 }, { a: 1, b: 5 }),
    'De rechten zijn evenwijdig: geen oplossing.')
  assert.equal(solutionSentence({ a: 1, b: 1 }, { a: 1, b: 5 }), 'Het stelsel heeft geen oplossing.')
  assert.deepEqual(systemCheck({ a: 1, b: 1 }, { a: 1, b: 5 }), [])

  const identical = linearSystemSolution({ a: 2, b: -3 }, { a: 2, b: -3 })
  assert.deepEqual(identical, { kind: 'infinite' })
  assert.equal(systemObservation({ a: 2, b: -3 }, { a: 2, b: -3 }),
    'De rechten vallen samen: oneindig veel oplossingen.')
  assert.equal(solutionSentence({ a: 2, b: -3 }, { a: 2, b: -3 }),
    'Het stelsel heeft oneindig veel oplossingen.')
  assert.equal(sameLine({ a: 2, b: -3 }, { a: 2, b: -3 }), true)
  assert.equal(sameLine({ a: 2, b: -3 }, { a: 2, b: 1 }), false)
})

test('Ongeldige invoer levert geen oplossing of formule op', () => {
  assert.deepEqual(linearSystemSolution({ a: Number.NaN, b: 1 }, g), { kind: 'invalid' })
  assert.deepEqual(linearSystemSolution(null, g), { kind: 'invalid' })
  assert.equal(systemObservation({ a: Number.NaN, b: 1 }, g), '')
  assert.equal(solutionSentence({ a: Number.NaN, b: 1 }, g), '')
  assert.equal(lineFormula(null), null)
  assert.equal(formatLineValue('f', { a: 1, b: 1 }, null), null)
})

test('De formules, invulcontrole en zichtbaarheid in het venster kloppen', () => {
  assert.equal(lineFormula(f, 'f'), 'f(x) = x + 1')
  assert.equal(lineFormula(g, 'g'), 'g(x) = -x + 5')
  assert.equal(lineFormula({ a: 0, b: 0 }, 'f'), 'f(x) = 0')
  assert.equal(lineFormula({ a: 2, b: -3 }, 'g'), 'g(x) = 2x - 3')
  const solution = linearSystemSolution(f, g)
  assert.deepEqual(systemCheck(f, g), [
    { name: 'f', text: 'f(2) = 3' },
    { name: 'g', text: 'g(2) = 3' },
  ])
  assert.equal(formatLineValue('f', f, [-1, 1]), 'f(−1) = 0')
  const negative = linearSystemSolution({ a: 1, b: 2 }, { a: -1, b: -4 })
  assert.equal(pointLabel(negative), 'P(−3; −1)')
  assert.deepEqual(systemCheck({ a: 1, b: 2 }, { a: -1, b: -4 }, negative), [
    { name: 'f', text: 'f(−3) = −1' },
    { name: 'g', text: 'g(−3) = −1' },
  ])
  assert.equal(solutionInWindow(solution, [-3, 7], [-2, 6]), true)
  assert.equal(solutionInWindow(solution, [2, 7], [3, 6]), true, 'een punt op de rand telt mee')
  assert.equal(solutionInWindow(solution, [2.001, 7], [3, 6]), false)
  assert.equal(solutionInWindow(solution, [-3, 1], [-2, 6]), false)
  assert.equal(solutionInWindow(solution, [-3, 7], [4, 6]), false)
  assert.equal(solutionInWindow({ kind: 'none' }, [-3, 7], [-2, 6]), false)
  assert.deepEqual(visibleLineSegment({ a: 1, b: 1 }, [-3.75, 8.75], [-2.75, 6.75]), {
    from: { x: -3.75, y: -2.75 },
    to: { x: 5.75, y: 6.75 },
  })
  assert.equal(visibleLineSegment({ a: 0, b: 9 }, [-3, 3], [-2, 6]), null)
})

test('De twee proeven maken g evenwijdig en verplaatsen daarna het snijpunt naar de y-as', () => {
  const trials = linearSystemTrials(f, g)
  assert.deepEqual(trials.map(trial => [trial.id, trial.parameter, trial.target]), [
    ['evenwijdig', 'a', 1],
    ['snijpunt', 'b', 1],
  ])
  const [parallelTrial, pointTrial] = trials
  assert.equal(parallelTrial.question, 'Wat als de helling van g 1 wordt?')
  assert.equal(parallelTrial.choices[parallelTrial.answer], 'Geen snijpunt')
  assert.equal(linearSystemSolution(f, { ...g, a: parallelTrial.target }).kind, 'none')

  assert.equal(pointTrial.question, 'Waar komt het snijpunt als het y-snijpunt van g 1 wordt?')
  assert.equal(pointTrial.choices[pointTrial.answer], 'P(0; 1)')
  const shifted = linearSystemSolution(f, { ...g, b: pointTrial.target })
  assert.equal(pointTrial.choices[pointTrial.answer], pointLabel(shifted))
  assert.deepEqual(pointTrial.choices, ['P(0; 1)', 'P(2; 3)', 'Vallen samen'])
})

test('Hellingen met meer dan twee decimalen blijven exact in de proefteksten', () => {
  assert.equal(formatCoefficient(0.125), '0,125')
  assert.equal(formatCoefficient(1), '1')
  assert.deepEqual(linearSystemSliderRange(f, g, 'a'), { min: -2, max: 2 })
  assert.deepEqual(linearSystemSliderRange(f, g, 'b'), { min: 0, max: 6 })
  const [slopeTrial] = linearSystemTrials({ a: 0.125, b: 1 }, { a: -1, b: 5 })
  assert.equal(slopeTrial.question, 'Wat als de helling van g 0,125 wordt?')
})

test('Lescontrole bewaakt het stelsel, de beginstand en de twee proeven', async () => {
  await validateLessons([entry])
  assert.equal(entry.subjectId, 'wiskunde')
  assert.equal(entry.path, 'lessen/stelsels-van-vergelijkingen/')
  const { board } = await entry.load()
  const cards = board.phases.flatMap(phase => phase.cards)
  assert.deepEqual(cards.map(card => card.kind), ['recall', 'presentation', 'lab', 'paper', 'exit', 'reflection'])
  const recall = cards.find(card => card.kind === 'recall')
  assert.deepEqual(recall.questions.map(question => question.id), ['snijpunt', 'controle'])
  assert.equal(recall.questions[0].visualization.type, 'linear-system')
  assert.equal(recall.questions[1].visualization, undefined)
  const lab = cards.find(card => card.kind === 'lab').lab
  assert.equal(lab.type, 'linear-system')
  assert.deepEqual([lab.first, lab.second, lab.step], [{ a: 1, b: 1 }, { a: -1, b: 5 }, 0.5])
  const exit = cards.find(card => card.kind === 'exit')
  assert.equal(exit.options.length, 4)
  assert.equal(exit.answerIndex, 1)
  const { first, second } = exit.visualization
  const answer = pointLabel(linearSystemSolution(first, second)).slice(1)
  assert.equal(exit.options[exit.answerIndex], answer)
  assert.equal(exit.options.filter(option => option === answer).length, 1)

  for (const [change, error] of [
    [({ lab }) => { lab.second = { a: 1, b: 5 } }, /lab\.first.*precies één snijpunt/],
    [({ lab }) => { lab.second = { a: -1, b: 1 } }, /lab\.second\.b.*verschillen/],
    [({ lab }) => { lab.domain = [-9, 9] }, /breedte-hoogteverhouding/],
    [({ lab }) => { lab.domain = [-2, 2]; lab.range = [-2, 2] }, /snijpunt van de twee rechten moet binnen de asbereiken/],
    [({ lab }) => { lab.step = 0 }, /lab\.step/],
    [({ lab }) => { lab.step = 0.3 }, /lab\.step.*stapgrootte/],
    [({ exit }) => { exit.visualization.second = { a: 2, b: -3 } }, /mogen niet samenvallen/],
    [({ exit }) => { exit.visualization.domain = [-2.5, 1.5]; exit.visualization.range = [-2.5, 1.5] }, /snijpunt van de twee rechten moet binnen de asbereiken/],
    [({ exit }) => { delete exit.visualization.description }, /description/],
    [({ slide }) => { slide.figure.second = { a: 1, b: 1 } }, /mogen niet samenvallen/],
  ]) {
    const { board } = await entry.load()
    const data = { board: structuredClone(board) }
    const cards = data.board.phases.flatMap(phase => phase.cards)
    change({
      lab: cards.find(card => card.kind === 'lab').lab,
      slide: cards.find(card => card.kind === 'presentation').slides[1],
      exit: cards.find(card => card.kind === 'exit'),
    })
    await assert.rejects(validateLessons([{ ...entry, load: async () => data }]), error)
  }
})
