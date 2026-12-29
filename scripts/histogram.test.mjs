import assert from 'node:assert/strict'
import test from 'node:test'
import { lessons } from '../src/data/catalog.js'
import { parseMathText } from '../src/guided/math.js'
import {
  checkCountInput, classChoiceFeedback, classFrequencies, classIndex, classMeaning,
  classMidpoint, classWidth, countBelow, countBetween, cumulativeFrequencies, formatClass,
  histogramAxis, histogramDescription, modalClassIndex, parseCountInput,
} from '../src/labs/histogram.js'
import { validateLessons } from './lesson-contract.mjs'

const classes = [{ lower: 0, upper: 10 }, { lower: 10, upper: 20 }, { lower: 20, upper: 30 }]

test('Klassen: halfopen intervallen met de ondergrens erbij en de bovengrens niet', () => {
  assert.equal(classWidth({ lower: 10, upper: 20 }), 10)
  assert.equal(classMidpoint({ lower: 20, upper: 30 }), 25)
  assert.equal(formatClass({ lower: 20, upper: 30 }), '[20, 30[')
  assert.equal(classMeaning({ lower: 20, upper: 30 }), 'minstens 20 en minder dan 30')
  assert.equal(classIndex(classes, 0), 0)
  assert.equal(classIndex(classes, 9.5), 0)
  assert.equal(classIndex(classes, 10), 1, 'de ondergrens hoort bij de volgende klasse')
  assert.equal(classIndex(classes, 20), 2)
  assert.equal(classIndex(classes, 30), -1, 'de bovengrens van de laatste klasse hoort er niet bij')
  assert.equal(classIndex(classes, -1), -1)
  assert.equal(classIndex(classes, Number.NaN), -1)
  assert.deepEqual(classFrequencies(classes, [0, 5, 10, 15, 20, 29, 30]), [2, 2, 2])
  assert.deepEqual(classFrequencies(classes, []), [0, 0, 0])
})

test('Y-as van het histogram: de hoogste staaf past altijd', () => {
  assert.deepEqual(histogramAxis(5), { step: 1, max: 5, ticks: [0, 1, 2, 3, 4, 5] })
  assert.deepEqual(histogramAxis(13), { step: 2, max: 14, ticks: [0, 2, 4, 6, 8, 10, 12, 14] })
  assert.deepEqual(histogramAxis(0), { step: 1, max: 1, ticks: [0, 1] })
  assert.deepEqual(histogramAxis(80), { step: 10, max: 80, ticks: [0, 10, 20, 30, 40, 50, 60, 70, 80] })
  assert.ok(histogramAxis(13).max >= 13)
})

test('Frequenties, cumulatieve frequenties en de modale klasse', () => {
  const frequencies = [1, 2, 4, 5]
  assert.deepEqual(cumulativeFrequencies(frequencies), [1, 3, 7, 12])
  assert.equal(modalClassIndex(frequencies), 3)
  assert.equal(modalClassIndex([3, 5, 5, 1]), 1, 'bij een gelijke stand telt de eerste klasse')
  assert.equal(modalClassIndex([0, 0]), -1)
  assert.equal(countBelow([{ lower: 0, upper: 10 }, { lower: 10, upper: 20 }, { lower: 20, upper: 30 }], frequencies.slice(0, 3), 20), 3)
  assert.equal(countBelow(classes, [1, 2, 4], 10), 1)
  assert.equal(countBetween(classes, [1, 2, 4], 10, 30), 6)
  assert.equal(countBetween(classes, [1, 2, 4], 0, 20), 3)
  assert.equal(modalClassIndex([]), -1)
  assert.match(histogramDescription(classes, [1, 2, 4], { xLabel: 'tijd (min)' }), /\[0, 10\[: 1; \[10, 20\[: 2; \[20, 30\[: 4/)
})

test('Plaatsingsfeedback legt de klassengrens uit', () => {
  assert.deepEqual(classChoiceFeedback(classes, 20, 2), { kind: 'correct', message: 'Juist: 20 hoort bij [20, 30[.' })
  const boundary = classChoiceFeedback(classes, 20, 1)
  assert.equal(boundary.kind, 'incorrect')
  assert.match(boundary.message, /20 is de bovengrens van \[10, 20\[/)
  assert.match(boundary.message, /20 hoort bij \[20, 30\[/)
  const generic = classChoiceFeedback(classes, 5, 2)
  assert.equal(generic.kind, 'incorrect')
  assert.match(generic.message, /Nog niet\. 5 hoort bij \[0, 10\[/)
  assert.equal(classChoiceFeedback(classes, 40, 0).kind, 'invalid')
})

test('Getaninvoer voor vragen bij een histogram', () => {
  assert.equal(parseCountInput('').kind, 'empty')
  assert.equal(parseCountInput('x').kind, 'invalid')
  assert.equal(parseCountInput('4,5').kind, 'invalid')
  assert.equal(parseCountInput(' 04 ').value, 4)
  assert.equal(checkCountInput('4', 4).kind, 'correct')
  assert.equal(checkCountInput('5', 4).kind, 'incorrect')
  assert.equal(checkCountInput('', 4).kind, 'empty')
})

test('De twee histogramlessen gebruiken dezelfde bouwsteen met eigen metingen', async () => {
  for (const [id, title, expectedValues, expectedQuestions, exitFrequencies, exitIndex] of [
    ['histogram-en-klassen', 'Histogram en klassen', [1, 2, 4, 5], [10, 4, 3], [4, 6, 7, 3], 0],
    ['metingen-op-een-klassengrens', 'Metingen op een klassengrens', [1, 3, 3, 5], [3, 4, 5], [3, 7, 4, 8], 0],
  ]) {
    const entry = lessons.find(lesson => lesson.id === id)
    assert.ok(entry, id)
    assert.equal(entry.title, title)
    assert.equal(entry.subjectId, 'wiskunde')
    assert.equal(entry.label, '3e jaar · Data en onzekerheid')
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
    assert.ok(presentation.slides.some(slide => slide.layout === 'histogram'))
    assert.ok(presentation.slides.some(slide => slide.layout === 'steps'))
    assert.ok(presentation.slides.some(slide => slide.layout === 'predict'))
    assert.ok(presentation.slides.some(slide => slide.layout === 'equation-solver'))
    const table = presentation.slides.find(slide => slide.layout === 'value-table')
    assert.equal(table.rows.length, 4)
    const figureSlide = presentation.slides.find(slide => slide.layout === 'histogram')
    assert.deepEqual(figureSlide.figure.frequencies, expectedValues)
    const lab = cards.find(card => card.kind === 'lab').lab
    assert.equal(lab.type, 'histogram')
    assert.deepEqual(classFrequencies(lab.classes, lab.values), expectedValues)
    assert.deepEqual(lab.questions.map(question => question.answer), expectedQuestions)
    assert.ok(lab.values.some(value => lab.classes.some(item => item.lower === value)), 'minstens één meting op een klassengrens')
    for (const question of lab.questions) {
      assert.ok(question.hint && question.explanation)
      assert.doesNotThrow(() => parseMathText(question.explanation))
    }
    const paper = cards.find(card => card.kind === 'paper')
    assert.equal(paper.instructions.length, 6)
    assert.equal(paper.extraInstructions.length, 1)
    const exit = cards.find(card => card.kind === 'exit')
    assert.equal(exit.options.length, 4)
    assert.equal(new Set(exit.options).size, 4)
    assert.equal(exit.answerIndex, exitIndex)
    assert.equal(exit.visualization.type, 'histogram')
    assert.deepEqual(exit.visualization.frequencies, exitFrequencies)
    for (const slide of presentation.slides) {
      if (slide.layout === 'predict' || slide.layout === 'steps') {
        const content = [slide.question, slide.revealText, ...(slide.steps ?? []).map(step => step.text)].join(' ')
        assert.doesNotMatch(content, /\\\(|\\frac/, `${id}: geen platte LaTeX in v-html`)
      }
      if (slide.layout === 'value-table') {
        assert.doesNotMatch(slide.note, /\\\(|\\frac/, `${id}: geen platte LaTeX in de tabelnoot`)
      }
    }
  }
})

test('Lescontrole bewaakt klassen, frequenties en metingen buiten de klassen', async () => {
  const entry = lessons.find(lesson => lesson.id === 'histogram-en-klassen')
  const { board } = await entry.load()
  const original = structuredClone(board)
  const withBoard = change => {
    const data = { board: structuredClone(original) }
    change(data.board)
    return validateLessons([{ ...entry, load: async () => data }])
  }
  const labOf = data => data.phases[1].cards.find(card => card.kind === 'lab').lab

  for (const [change, error] of [
    [data => { labOf(data).classes[1].lower = 12 }, /moeten op elkaar aansluiten/],
    [data => { labOf(data).classes[1].upper = 25 }, /dezelfde breedte/],
    [data => { labOf(data).classes[0].upper = 0 }, /lower < upper/],
    [data => { labOf(data).values = [8, 12] }, /elke klasse moet minstens één meting bevatten/],
    [data => { labOf(data).values = [8, 12, 40] }, /valt buiten de klassen/],
    [data => { labOf(data).questions[0].answer = 4.5 }, /verwacht een geheel getal/],
    [data => { labOf(data).questions[0].prompt = ' ' }, /prompt: tekst ontbreekt/],
    [data => { labOf(data).classes = Array.from({ length: 9 }, (_, i) => ({ lower: i * 10, upper: i * 10 + 10 })) }, /twee tot acht klassen/],
    [data => { labOf(data).classes = [{ lower: 0, upper: 10 }] }, /minstens 2 element/],
    [data => {
      data.phases[0].cards[1].slides.find(slide => slide.layout === 'histogram').figure.frequencies = [1, 2, 4]
    }, /één frequentie per klasse/],
    [data => {
      data.phases[0].cards[1].slides.find(slide => slide.layout === 'histogram').figure.frequencies = [1, 2, 4, -1]
    }, /geheel aantal metingen/],
    [data => {
      data.phases[2].cards[0].visualization.frequencies = [0, 0, 0, 0]
    }, /minstens één meting/],
    [data => {
      delete data.phases[2].cards[0].visualization.description
    }, /description: tekst ontbreekt/],
  ]) {
    await assert.rejects(withBoard(change), error)
  }
})
