import assert from 'node:assert/strict'
import test from 'node:test'
import { createProgressSystem } from '../src/guided/progress.js'

const lesson = { id: 'herstel-v1' }
const steps = [
  { id: 'vraag', type: 'quiz', options: ['A', 'B'], answer: 1 },
  { id: 'werk', type: 'work', checks: ['Gemeten', 'Genoteerd'] },
]
const progress = createProgressSystem(lesson, steps, 'stem:fixture:herstel-v1')
const saved = {
  version: lesson.id, current: 2, completed: ['vraag', 'werk'],
  responses: { vraag: { first: 0, last: 0, count: 2, assisted: true } },
  workChecks: { werk: [0, 1] },
}

test('Hervatten: een andere versie of onleesbare opslag begint opnieuw', () => {
  assert.deepEqual(progress.restoreProgress({ ...saved, version: 'herstel-v0' }), progress.freshProgress())
  const damaged = progress.loadProgress({ getItem: () => '{' })
  assert.deepEqual(damaged.state, progress.freshProgress())
  assert.equal(damaged.available, false)
})

test('Hervatten: alleen geldige antwoorden en bevestigde hulp geven toegang tot de volgende stap', () => {
  assert.deepEqual(progress.restoreProgress(saved), saved)
  for (const change of [{ count: 1 }, { count: -1 }, { first: 2 }, { last: null }, { assisted: false }]) {
    const state = progress.restoreProgress({
      ...saved, responses: { vraag: { ...saved.responses.vraag, ...change } },
    })
    assert.equal(state.current, 0)
    assert.deepEqual(state.completed, [])
  }
})

test('Hervatten: ongeldige of dubbele vinkjes ronden een opdracht niet af', () => {
  const state = progress.restoreProgress({ ...saved, current: 99, workChecks: { werk: [0, 0, '1', -1, 2] } })
  assert.deepEqual(state.workChecks.werk, [0])
  assert.deepEqual(state.completed, ['vraag'])
  assert.equal(state.current, 1)
  const complete = progress.setWorkChecks(state, [0, 1])
  assert.deepEqual(progress.advance(complete), saved)
})
