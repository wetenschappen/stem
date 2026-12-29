import assert from 'node:assert/strict'
import test from 'node:test'
import { lessons } from '../src/data/catalog.js'
import {
  formatInverseFormula, formatInverseProduct, inverseDirection, inverseSigns, inverseTableRows, inverseValue,
} from '../src/labs/inverse-proportion.js'
import { validateLessons } from './lesson-contract.mjs'

test('Hyperbool f(x) = c/x: beide takken, pool 0, tekens en verloop', () => {
  assert.equal(inverseValue(4, 2), 2)
  assert.equal(inverseValue(4, -2), -2)
  assert.equal(inverseValue(-4, 2), -2)
  assert.equal(inverseValue(-4, -2), 2)
  assert.ok(Number.isNaN(inverseValue(4, 0)))
  assert.deepEqual(inverseTableRows(-4, [-2, 0, 2]), [
    { x: -2, y: 2 },
    { x: 0, y: '|' },
    { x: 2, y: -2 },
  ])
  assert.equal(inverseDirection(4), 'dalend')
  assert.equal(inverseDirection(-4), 'stijgend')
  assert.equal(inverseDirection(0), '')
  assert.deepEqual(inverseSigns(4), { left: '-', right: '+' })
  assert.deepEqual(inverseSigns(-4), { left: '+', right: '-' })
  assert.equal(inverseSigns(0), null)
  assert.equal(formatInverseFormula(-8), 'y = -8/x')
  assert.equal(formatInverseProduct(-8), 'x · y = -8')
})

test('De twee Nando 4 M13-lessen gebruiken beide hyperbooltakken met eigen wiskundewerk', async () => {
  for (const [id, title, c, options, tableValues, exitIndex, promptParts] of [
    ['hyperbool-c-over-x', 'De hyperbool f(x) = c/x', 4, [4, -4], [-4, -2, -1, 0, 1, 2, 4], 1, ['c = 4', 'c = −4', 'x = 0']],
    ['symmetrie-hyperbool', 'Symmetrie bij f(x) = c/x', -6, [-6, 6], [-6, -3, -1, 0, 1, 3, 6], 0, ['c = −6', 'c = 6', 'x = 3', 'x = −3']],
  ]) {
    const entry = lessons.find(lesson => lesson.id === id)
    assert.ok(entry, id)
    assert.equal(entry.title, title)
    assert.equal(entry.subjectId, 'wiskunde')
    assert.equal(entry.label, '4e jaar · Functies')
    await validateLessons([entry])
    const { board } = await entry.load()
    assert.equal(board.objectives.length, 3)
    assert.ok(board.objectives.every(goal => goal.prefix.startsWith('Ik kan ')))
    const cards = board.phases.flatMap(phase => phase.cards)
    assert.deepEqual(cards.map(card => card.kind), ['recall', 'presentation', 'lab', 'paper', 'exit', 'reflection'])
    const recall = cards.find(card => card.kind === 'recall')
    assert.equal(recall.thinkSeconds, 40)
    assert.equal(recall.questions.length, 2)
    assert.ok(recall.questions.every(question => question.prompt && question.answer))
    const presentation = cards.find(card => card.kind === 'presentation')
    assert.ok(presentation.slides.some(slide => slide.layout === 'value-table'))
    assert.ok(presentation.slides.some(slide => slide.layout === 'equation-solver'))
    assert.ok(presentation.slides.some(slide => slide.layout === 'predict'))
    for (const slide of presentation.slides) {
      if (['title', 'predict', 'steps', 'value-table'].includes(slide.layout)) {
        const content = [slide.subtitle, slide.question, slide.revealText, slide.formula, slide.note,
          ...(slide.steps ?? []).map(step => step.text), ...(slide.rows ?? []).flatMap(row => [row.x, row.y])].filter(Boolean).join(' ')
        assert.doesNotMatch(content, /\\\(|\\frac/, `${id}: geen platte LaTeX in v-html`)
      }
    }
    const labCard = cards.find(card => card.kind === 'lab')
    assert.equal(labCard.lab.type, 'inverse-proportion')
    assert.equal(labCard.lab.bothBranches, true)
    assert.equal(labCard.lab.c, c)
    assert.deepEqual(labCard.lab.cOptions, options)
    assert.deepEqual(labCard.lab.tableValues, tableValues)
    assert.equal(labCard.lab.xMin, -labCard.lab.xMax, 'de schuifregelaar loopt langs beide kanten van 0')
    assert.deepEqual(labCard.lab.domain, [-labCard.lab.xMax, labCard.lab.xMax])
    assert.deepEqual(labCard.lab.range, [-labCard.lab.xMax, labCard.lab.xMax])
    assert.ok(labCard.lab.tableValues.includes(0), 'de pool staat in de waardentabel')
    assert.ok(labCard.lab.tableValues.every(value => value >= labCard.lab.domain[0] && value <= labCard.lab.domain[1]))
    for (const part of promptParts) assert.ok(labCard.prompt.includes(part), `${id}: prompt noemt ${part}`)
    const paper = cards.find(card => card.kind === 'paper')
    assert.equal(paper.instructions.length, 6)
    assert.equal(paper.extraInstructions.length, 1)
    const exit = cards.find(card => card.kind === 'exit')
    assert.equal(exit.options.length, 4)
    assert.equal(new Set(exit.options).size, 4)
    assert.equal(exit.answerIndex, exitIndex)
  }
})

test('Lescontrole bewaakt de hyperbool met beide takken en de pool', async () => {
  const entry = lessons.find(lesson => lesson.id === 'hyperbool-c-over-x')
  const { board } = await entry.load()
  const original = structuredClone(board)
  const withLab = change => {
    const data = { board: structuredClone(original) }
    change(data.board.phases[1].cards.find(card => card.kind === 'lab').lab)
    return validateLessons([{ ...entry, load: async () => data }])
  }
  await validateLessons([{ ...entry, load: async () => ({ board: original }) }])

  for (const [change, error] of [
    [lab => { lab.c = 0 }, /constante verschillend van 0/],
    [lab => { lab.xMin = 1 }, /beide kanten van 0/],
    [lab => { lab.domain = [0, 8] }, /positieve en negatieve waarden/],
    [lab => { lab.range = [0, 8] }, /positieve en negatieve waarden/],
    [lab => { lab.cOptions = [4, 8] }, /positieve en één negatieve constante/],
    [lab => { lab.cOptions = [8, -8] }, /beginwaarde van c/],
    [lab => { lab.cOptions = [4, 0] }, /constante verschillend van 0/],
    [lab => { lab.cOptions = [] }, /minstens 1/],
    [lab => { lab.cOptions = [4] }, /positieve en één negatieve constante/],
    [lab => { lab.tableValues = [-4, -2, -1, 1, 2, 4] }, /pool x = 0/],
    [lab => { lab.tableValues = [-4, -2, -1, 0, 1, 2, 12] }, /valt buiten het domein/],
    [lab => { lab.x = 0 }, /startwaarde van x mag niet 0 zijn/],
    [lab => { lab.bothBranches = 'ja' }, /verwacht een boolean/],
  ]) {
    await assert.rejects(withLab(change), error)
  }
})
