import assert from 'node:assert/strict'
import test from 'node:test'
import { lessons } from '../src/data/catalog.js'
import { equationLatex, equationRun, fraction, numberLatex, operationChoices, operationTarget, substitution } from '../src/labs/equations.js'
import { validateLessons } from './lesson-contract.mjs'

const entry = lessons.find(lesson => lesson.id === 'eerstegraadsvergelijkingen')

test('Een stap bewerkt beide leden; een negatieve deler geeft een exacte breuk', () => {
  const original = { left: [2, 3], right: [5, -4] }
  const { steps, solution } = equationRun(original)
  assert.deepEqual(steps.map(({ operation }) => [operation.kind, operation.value]), [['variable', -5], ['constant', -3], ['divide', -3]])
  assert.deepEqual(steps.map(({ after }) => equationLatex(after)), ['-3x+3=-4', '-3x=-7', String.raw`x=\frac{7}{3}`])
  assert.deepEqual(solution, [7, 3])
  assert.deepEqual(original, { left: [2, 3], right: [5, -4] })
  for (const { before, after } of steps) {
    assert.deepEqual(equationRun(before).solution, solution)
    if (!Array.isArray(after.right[1])) assert.deepEqual(equationRun(after).solution, solution)
  }
  assert.deepEqual(equationRun({ left: [0, -2], right: [4, -2] }).solution, 0)
  assert.deepEqual(equationRun({ left: [2, 0], right: [0, -12] }).solution, -6)
  assert.throws(() => equationRun({ left: [2, 3], right: [2, 4] }), /één oplossing/)
})

test('Controle door substitutie rekent exact en houdt het minteken buiten de breuk', () => {
  const value = fraction(14, -6)
  assert.deepEqual(value, [-7, 3])
  assert.equal(numberLatex(value), String.raw`-\frac{7}{3}`)
  assert.deepEqual(substitution([-3, 0], value), { expression: String.raw`-3\cdot (-\frac{7}{3})`, result: [7, 1] })
  assert.deepEqual(substitution([2, 3], [7, 3]).result, [23, 3])
  assert.deepEqual(substitution([5, -4], [7, 3]).result, [23, 3])
  assert.deepEqual(fraction(0, -5), [0, 1])
  assert.throws(() => fraction(1, 0), /nul/)
})

test('Elke begeleide stap onderscheidt een bewerking op één lid van een andere gelijkwaardige stap', () => {
  const operation = { kind: 'constant', value: -3, side: 'links' }
  const choices = operationChoices(operation, 1)
  assert.deepEqual(choices.map(choice => choice.id), ['one', 'opposite', 'both'])
  assert.deepEqual(choices.map(choice => choice.text), [String.raw`\(-3\) alleen links`, String.raw`\(+3\) aan beide leden`, String.raw`\(-3\) aan beide leden`])
  assert.equal(operationTarget(operation), String.raw`Werk \(+3\) links weg.`)
})

test('Lescontrole wijst ongeldige vergelijkingen en ontbrekende diaformules af', async () => {
  await validateLessons([entry])
  for (const [change, error] of [
    [({ lab }) => { lab.problems[0] = { left: [2, 0], right: [2, 1] } }, /lab\.problems\[0\].*precies één/],
    [({ lab }) => { lab.problems[0] = { left: [1, 0], right: [0, 2] } }, /lab\.problems\[0\].*staat al alleen/],
    [({ lab }) => { lab.problems[0].left = [1.5, 1] }, /lab\.problems\[0\]\.left/],
    [({ exit }) => { exit.visualization.equation.right = [0, 32] }, /visualization\.equation\.right/],
    [({ slide }) => { slide.steps[1].formula = '2x = 8' }, /steps\[1\]\.formula/],
  ]) {
    const { board } = await entry.load()
    const data = { board: structuredClone(board) }
    const cards = data.board.phases.flatMap(phase => phase.cards)
    change({ lab: cards.find(card => card.kind === 'lab').lab, slide: cards.find(card => card.kind === 'presentation').slides[1], exit: cards.find(card => card.kind === 'exit') })
    await assert.rejects(validateLessons([{ ...entry, load: async () => data }]), error)
  }
})
