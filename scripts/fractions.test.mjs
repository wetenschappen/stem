import assert from 'node:assert/strict'
import test from 'node:test'
import { lessons } from '../src/data/catalog.js'
import { checkArithmeticInput, evaluateArithmetic } from '../src/labs/arithmetic.js'
import { validateLessons } from './lesson-contract.mjs'

const entry = lessons.find(lesson => lesson.id === 'rekenen-met-breuken')

test('Rekenen met breuken hergebruikt het arithmetic-lab voor gelijknamig maken', async () => {
  assert.ok(entry)
  assert.equal(entry.title, 'Rekenen met breuken')
  assert.equal(entry.label, '1e jaar · Breuken')
  assert.equal(entry.subjectId, 'wiskunde')
  assert.equal(entry.path, 'lessen/rekenen-met-breuken/')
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
  assert.deepEqual(recall.questions.map(question => question.id), ['zelfde-noemer', 'gelijkwaardig'])
  assert.equal(recall.questions[0].visualization.type, 'arithmetic')
  assert.equal(evaluateArithmetic(recall.questions[0].visualization.expression).kind, 'value')
  assert.equal(recall.questions[1].visualization, undefined)

  const presentation = cards.find(card => card.kind === 'presentation')
  assert.equal(presentation.slides.filter(slide => slide.layout === 'equation-solver').length, 3)
  for (const slide of presentation.slides) {
    if (slide.layout === 'predict' || slide.layout === 'steps') {
      for (const item of [slide.question, slide.revealText, ...(slide.steps ?? []).map(step => step.text)]) {
        if (item) assert.doesNotMatch(item, /\\\(|\\frac/, `${slide.title}: geen platte LaTeX in v-html`)
      }
    }
  }

  const labCard = cards.find(card => card.kind === 'lab')
  assert.equal(labCard.lab.type, 'arithmetic')
  assert.match(labCard.prompt, /gelijkwaardige schrijfwijze/)
  const { problems } = labCard.lab
  assert.deepEqual(problems.map(problem => [problem.expression, problem.steps.length]), [
    ['1/3 + 1/6', 2],
    ['3/4 - 1/6', 3],
  ])
  const expected = problems.map(problem => problem.steps.map(step => evaluateArithmetic(step.expected).value))
  assert.deepEqual(expected, [
    [[1, 3], [1, 2]],
    [[3, 4], [1, 6], [7, 12]],
  ])
  // De exacte waarde telt: gelijkwaardige vormen slagen, een afgeronde decimaal niet.
  assert.equal(checkArithmeticInput('2/6', problems[0].steps[0].expected).kind, 'correct')
  assert.equal(checkArithmeticInput('0,5', problems[0].steps[1].expected).kind, 'correct')
  assert.equal(checkArithmeticInput('14/24', problems[1].steps[2].expected).kind, 'correct')
  assert.equal(checkArithmeticInput('0,58', problems[1].steps[2].expected).kind, 'incorrect')
  assert.equal(checkArithmeticInput('1/0', problems[1].steps[2].expected).kind, 'division-by-zero')

  const paper = cards.find(card => card.kind === 'paper')
  assert.equal(paper.instructions.length, 6)
  assert.equal(paper.extraInstructions.length, 1)
  assert.match(paper.instructions[0], /0,42/)
  assert.match(paper.instructions[1], /\\frac\{2\}\{15\}/)

  const exit = cards.find(card => card.kind === 'exit')
  assert.equal(exit.visualization.type, 'arithmetic')
  assert.deepEqual(evaluateArithmetic(exit.visualization.expression).value, [17, 12])
  assert.equal(exit.options.length, 4)
  assert.equal(exit.answerIndex, 2)
  const values = exit.options.map(option => {
    const arithmetic = option.replace(/^\\\(|\\\)$/g, '').replace(/\\frac\{(-?\d+)\}\{(\d+)\}/g, '$1/$2')
    return evaluateArithmetic(arithmetic).value
  })
  assert.deepEqual(values, [[5, 7], [11, 12], [17, 12], [5, 12]])
  assert.equal(new Set(values.map(([n, d]) => `${n}/${d}`)).size, 4)
})
