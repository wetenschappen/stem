import assert from 'node:assert/strict'
import test from 'node:test'
import { lessons } from '../src/data/catalog.js'
import { inlineMath } from '../src/guided/rational.js'
import { parseMathText } from '../src/guided/math.js'
import { intervalLatex, sameInterval } from '../src/labs/intervals.js'
import { validateLessons } from './lesson-contract.mjs'

test('Intervalnotatie behoudt de exacte grens, de open of gesloten haken en oneindig', () => {
  const bounded = { lower: -3, upper: 4, includeUpper: true }
  const leftRay = { lower: null, upper: -3, includeUpper: true }
  const rightRay = { lower: 1, upper: null }
  assert.match(intervalLatex(bounded, 2), /]-\\frac\{3\}\{2\}.*2]/)
  assert.match(intervalLatex(leftRay, 2), /]-\\infty.*-\\frac\{3\}\{2\}]/)
  assert.match(intervalLatex(rightRay, 2), /]\\frac\{1\}\{2\}.*\+\\infty\[/)
  assert.ok(sameInterval(bounded, { ...bounded, includeLower: false }))
  assert.ok(!sameInterval(bounded, { ...bounded, includeLower: true }))
  assert.ok(!sameInterval(bounded, { ...bounded, upper: 5 }))
  for (const interval of [bounded, leftRay, rightRay]) {
    assert.doesNotThrow(() => parseMathText(inlineMath(intervalLatex(interval, 2))))
  }
})

test('De twee intervallessen gebruiken dezelfde bouwsteen met eigen wiskundewerk', async () => {
  for (const [id, title, expectedAnswers, exitValue] of [
    ['intervallen-op-de-getallenas', 'Intervallen op de getallenas', [2, 1, 3], [1, 3, true, false]],
    ['lineaire-ongelijkheden', 'Lineaire ongelijkheden', [1, 2, 3], [-1, null, true, false]],
  ]) {
    const entry = lessons.find(lesson => lesson.id === id)
    assert.ok(entry, id)
    assert.equal(entry.title, title)
    assert.equal(entry.subjectId, 'wiskunde')
    await validateLessons([entry])
    const { board } = await entry.load()
    assert.equal(board.objectives.length, 3)
    assert.ok(board.objectives.every(goal => goal.prefix.startsWith('Ik kan ')))
    const cards = board.phases.flatMap(phase => phase.cards)
    assert.deepEqual(cards.map(card => card.kind), ['recall', 'presentation', 'lab', 'paper', 'exit', 'reflection'])
    const recall = cards.find(card => card.kind === 'recall')
    assert.equal(recall.thinkSeconds, 40)
    assert.equal(recall.questions.length, 2)
    const recallFigure = recall.questions.find(question => question.visualization)
    assert.equal(recallFigure.visualization.type, 'number-line')
    assert.equal(recallFigure.visualization.interval !== undefined, true)
    const lab = cards.find(card => card.kind === 'lab').lab
    assert.equal(lab.type, 'intervals')
    assert.deepEqual(lab.tasks.map(task => task.answerIndex), expectedAnswers)
    for (const task of lab.tasks) {
      assert.ok(task.choices.length === 3 || task.choices.length === 4)
      for (let i = 0; i < task.choices.length; i++) {
        for (let j = i + 1; j < task.choices.length; j++) {
          assert.ok(!sameInterval(task.choices[i], task.choices[j]), `${id}: dubbele keuze`)
        }
      }
    }
    const exit = cards.find(card => card.kind === 'exit')
    assert.equal(exit.options.length, 4)
    assert.deepEqual([
      exit.visualization.interval.lower,
      exit.visualization.interval.upper,
      Boolean(exit.visualization.interval.includeLower),
      Boolean(exit.visualization.interval.includeUpper),
    ], exitValue)
    const presentation = cards.find(card => card.kind === 'presentation')
    assert.ok(presentation.slides.some(slide => slide.layout === 'number-line'))
    for (const slide of presentation.slides) {
      if (slide.layout === 'predict' || slide.layout === 'steps') {
        const content = [slide.question, slide.revealText, ...(slide.steps ?? []).map(step => step.text)].join(' ')
        assert.doesNotMatch(content, /\\\(|\\frac/, `${id}: geen platte LaTeX in v-html`)
      }
    }
  }
})

test('Lescontrole bewaakt eindpunten, oneindig en verschillende intervalkeuzes', async () => {
  const entry = lessons.find(lesson => lesson.id === 'intervallen-op-de-getallenas')
  const { board } = await entry.load()

  for (const [invalid, error] of [
    [{ lower: null, upper: null }, /minstens één eindige grens/],
    [{ lower: null, upper: 0, includeLower: true }, /oneindig is altijd open/],
    [{ lower: 0, upper: null, includeLower: 'gesloten' }, /verwacht een boolean/],
    [{ lower: 0, upper: 0, includeUpper: true }, /ondergrens moet kleiner/],
    [{ lower: 1.5, upper: null }, /geheel aantal streepjes/],
    [{ lower: -3, upper: 2 }, /strikt binnen de as/],
  ]) {
    const data = { board: structuredClone(board) }
    const [task] = data.board.phases[1].cards.find(card => card.kind === 'lab').lab.tasks
    task.domain = [-3, 3]
    task.divisions = 1
    task.choices[0] = invalid
    await assert.rejects(validateLessons([{ ...entry, load: async () => data }]), error)
  }

  const data = { board: structuredClone(board) }
  const [{ choices }] = data.board.phases[1].cards.find(card => card.kind === 'lab').lab.tasks
  choices[1] = {
    ...choices[0],
    includeLower: choices[0].includeLower ?? false,
    includeUpper: choices[0].includeUpper ?? false,
  }
  await assert.rejects(validateLessons([{ ...entry, load: async () => data }]), /dubbel interval/)
})
