import assert from 'node:assert/strict'
import test from 'node:test'
import { lessons } from '../src/data/catalog.js'
import { checkArithmeticInput, evaluateArithmetic } from '../src/labs/arithmetic.js'
import { validateLessons } from './lesson-contract.mjs'

const entry = lessons.find(lesson => lesson.id === 'rekenen-met-negatieve-getallen')

test('Rekenen met negatieve getallen: volledige les met exacte invoercontrole', async () => {
  assert.ok(entry)
  assert.equal(entry.title, 'Rekenen met negatieve getallen')
  assert.equal(entry.label, '1e jaar · Gehele getallen')
  assert.equal(entry.subjectId, 'wiskunde')
  assert.equal(entry.path, 'lessen/rekenen-met-negatieve-getallen/')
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
  assert.equal(recall.questions[0].visualization.type, 'arithmetic')
  assert.deepEqual(evaluateArithmetic(recall.questions[0].visualization.expression).value, [-3, 1])
  assert.equal(recall.questions[1].visualization, undefined)
  assert.match(recall.questions[1].answer, /-3|−3/)
  assert.match(recall.questions[1].answer, /negatief/i)

  const presentation = cards.find(card => card.kind === 'presentation')
  const solverSlides = presentation.slides.filter(slide => slide.layout === 'equation-solver')
  assert.equal(solverSlides.length, 2)
  assert.ok(solverSlides.every(slide => slide.steps.length === 4))
  assert.ok(solverSlides.some(slide => slide.title === 'Volgorde van bewerkingen'))

  const lab = cards.find(card => card.kind === 'lab').lab
  assert.equal(lab.type, 'arithmetic')
  assert.equal(lab.problems.length, 3)
  const expected = lab.problems.map(problem => problem.steps.map(step => evaluateArithmetic(step.expected).value))
  assert.deepEqual(expected, [
    [[-6, 1], [-14, 1]],
    [[6, 1], [11, 1]],
    [[4, 1], [-12, 1]],
  ])
  assert.equal(checkArithmeticInput('-6', lab.problems[0].steps[0].expected).kind, 'correct')
  assert.equal(checkArithmeticInput('6', lab.problems[0].steps[0].expected).kind, 'incorrect')
  assert.equal(checkArithmeticInput('−6', lab.problems[0].steps[0].expected).kind, 'correct')

  const paper = cards.find(card => card.kind === 'paper')
  assert.equal(paper.instructions.length, 6)
  assert.equal(paper.extraInstructions.length, 1)
  assert.match(paper.extraInstructions[0], /-24/)
  assert.match(paper.instructions[3], /-10\+4\\cdot\(-3\)/)

  const exit = cards.find(card => card.kind === 'exit')
  assert.equal(exit.visualization.type, 'arithmetic')
  assert.deepEqual(evaluateArithmetic(exit.visualization.expression).value, [3, 1])
  assert.equal(exit.options.length, 4)
  assert.equal(exit.answerIndex, 2)
  assert.equal(exit.options[exit.answerIndex], String.raw`\(3\)`)
  assert.deepEqual(exit.options.map(option => option.replace(/^\\\(|\\\)$/g, '')), ['-13', '-3', '3', '13'])
})
