import assert from 'node:assert/strict'
import test from 'node:test'
import { lessons } from '../src/data/catalog.js'
import { inverseTable, inverseValue } from '../src/labs/inverse-proportion.js'
import { labTypes } from '../src/labs/kinds.js'
import { validateLessons } from './lesson-contract.mjs'

test('Omgekeerd evenredig: positieve tak rekent exact met constant product', () => {
  assert.equal(inverseValue(12, 3), 4)
  assert.ok(Number.isNaN(inverseValue(12, 0)))
  assert.equal(inverseValue(12, -3), -4)
  assert.deepEqual(inverseTable(12, [1, 2, 3, 4, 6, 12]).map(row => row.y), [12, 6, 4, 3, 2, 1])
  assert.deepEqual(inverseTable(60, [5, 10, 15, 20, 30, 60]).map(row => row.y), [12, 6, 4, 3, 2, 1])
  assert.equal(labTypes['inverse-proportion'].defaults.c, 100)
})

test('De twee lessen omgekeerd evenredig hergebruiken inverse-proportion zonder code te wijzigen', async () => {
  for (const [id, title, c, tableValues, answerIndex] of [
    ['omgekeerd-evenredig-verband', 'Omgekeerd evenredig verband', 12, [1, 2, 3, 4, 6, 12], 1],
    ['snelheid-en-tijd', 'Snelheid en tijd bij vaste afstand', 60, [5, 10, 15, 20, 30, 60], 1],
  ]) {
    const entry = lessons.find(lesson => lesson.id === id)
    assert.ok(entry, id)
    assert.equal(entry.title, title)
    assert.equal(entry.subjectId, 'wiskunde')
    assert.equal(entry.label, '2e jaar · Verhoudingen')
    await validateLessons([entry])
    const { board } = await entry.load()
    assert.equal(board.subject, 'Wiskunde')
    assert.equal(board.objectives.length, 3)
    assert.ok(board.objectives.every(goal => goal.prefix.startsWith('Ik kan ')))
    const cards = board.phases.flatMap(phase => phase.cards)
    assert.deepEqual(cards.map(card => card.kind), ['recall', 'presentation', 'lab', 'paper', 'exit', 'reflection'])
    const recall = cards.find(card => card.kind === 'recall')
    assert.equal(recall.thinkSeconds, 40)
    assert.equal(recall.questions.length, 2)
    assert.ok(recall.questions.every(question => question.visualization === undefined && question.answer))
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
    assert.ok(labCard.prompt, 'de labvraag voor de Vraag-tab')
    assert.equal(labCard.lab.type, 'inverse-proportion')
    assert.equal(labCard.lab.c, c)
    assert.deepEqual(labCard.lab.tableValues, tableValues)
    assert.notEqual(labCard.lab.symbolX, labCard.lab.symbolY)
    assert.equal(labCard.lab.c / labCard.lab.xMin, inverseValue(c, tableValues[0]))
    assert.ok(labCard.lab.domain[0] === 0 && labCard.lab.range[0] === 0)
    assert.equal(labCard.lab.range[1], 13, 'de y-as past zich aan de getoonde functiewaarden aan')
    assert.ok(labCard.lab.tableValues.every(x => inverseValue(c, x) <= labCard.lab.range[1]),
      'alle tabelwaarden passen binnen de y-as')
    const paper = cards.find(card => card.kind === 'paper')
    assert.equal(paper.instructions.length, 7)
    assert.equal(paper.extraInstructions.length, 1)
    const exit = cards.find(card => card.kind === 'exit')
    assert.equal(exit.options.length, 4)
    assert.equal(exit.answerIndex, answerIndex)
    assert.equal(new Set(exit.options).size, 4)
  }
})

test('Beide rekenproeven benoemen hun constante product expliciet', async () => {
  const cases = [
    ['omgekeerd-evenredig-verband', 12],
    ['snelheid-en-tijd', 60],
  ]
  for (const [id, product] of cases) {
    const { board } = await lessons.find(lesson => lesson.id === id).load()
    const cards = board.phases.flatMap(phase => phase.cards)
    const lab = cards.find(card => card.kind === 'lab').lab
    assert.equal(lab.c, product)
    const exit = cards.find(card => card.kind === 'exit')
    assert.match(exit.prompt, /vaste|dezelfde/i)
    assert.equal(exit.options[exit.answerIndex], product === 12 ? '6 cm' : '80 km/h')
  }
})
