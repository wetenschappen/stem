import assert from 'node:assert/strict'
import test from 'node:test'
import { board, lesson, steps, STORAGE_KEY } from '../src/lessons/boyle.js'
import { classes, subjects, lessons, lessonsFor, readSelection } from '../src/data/catalog.js'
import { createNamePicker } from '../src/teacher/names.js'
import { demoNames, demoPickerPassword } from '../src/data/demo-roster.js'
import { questionFeedback } from '../src/guided/feedback.js'
import { parseMathText } from '../src/guided/math.js'
import { createProgressSystem } from '../src/guided/progress.js'

const progress = createProgressSystem(lesson, steps, STORAGE_KEY)

test('Leskeuze: alleen lessen voor de gekozen klas en het gekozen vak', () => {
  const { group, subject } = readSelection('?klas=demoklas&vak=fysica')
  assert.equal(group.label, 'Demoklas')
  assert.equal(subject.label, board.subject)
  assert.ok(lessonsFor(group.id, subject.id).some(item => item.path === 'lessen/druk-en-volume/'))
  assert.deepEqual(lessonsFor('andere-klas', subject.id), [])
  assert.deepEqual(lessonsFor(group.id, 'ander-vak'), [])
  assert.deepEqual(readSelection('?klas=bestaat-niet'), { group: undefined, subject: undefined })
  assert.deepEqual(readSelection('?vak=fysica'), { group: undefined, subject })
  assert.equal(new Set(lessons.map(item => item.path)).size, lessons.length)
  assert.equal(new Set(lessons.map(item => item.id)).size, lessons.length)
  for (const item of lessons) {
    assert.match(item.path, /^lessen\/[a-z0-9-]+\/$/)
    assert.ok(subjects.some(option => option.id === item.subjectId))
    assert.ok(item.classIds.length && item.classIds.every(id => classes.some(option => option.id === id)))
  }
})

test('ABC: drie fasen met unieke kaarten, een presentatie en een directe leerlingingang', async () => {
  assert.deepEqual(board.phases.map(p => [p.id, p.title]), [['A', 'Instap'], ['B', 'Verwerken'], ['C', 'Afsluiting']])
  const cards = board.phases.flatMap(p => p.cards)
  assert.equal(new Set(cards.map(card => card.id)).size, cards.length)
  assert.deepEqual(cards.map(card => card.kind), ['recall', 'presentation', 'paper', 'guided', 'exit', 'reflection'])
  assert.ok(cards.find(card => card.kind === 'presentation').slides.some(slide => slide.layout === 'steps' && slide.steps.length > 1))
  const path = cards.find(card => card.kind === 'guided').path
  assert.equal(path, 'leerpaden/boyle/')
  assert.equal(board.objectiveCondition, 'De hoeveelheid gas en de temperatuur blijven gelijk.')
  assert.deepEqual(board.objectives.map(({ prefix, verb, suffix }) => [prefix, verb, suffix]), [
    ['Ik kan ', 'voorspellen', ' wat er met de druk gebeurt als ik gas samendruk.'],
    ['Ik kan met een tekening van de deeltjes ', 'uitleggen', ' waarom de druk verandert.'],
    ['Ik kan de nieuwe druk ', 'berekenen', '.'],
  ])
  assert.equal(board.objectives.length, 3)
  assert.ok(board.objectives.every(objective => Object.keys(objective).sort().join(',') === 'prefix,suffix,verb'))
  assert.doesNotMatch(board.objectives.map(({ prefix, verb, suffix }) => prefix + verb + suffix).join(' '), /verdubbelt|halveert|180\s*kPa|90\s*mL|120\s*kPa|p₂\s*=/i)
  assert.equal(board.subject, 'Fysica')
  assert.deepEqual([board.tools.cylinders.title, board.tools.graph.title, board.tools.solution.title], [
    'Vergelijk de cilinders', 'Teken de grafiek', 'Bereken de einddruk',
  ])
  assert.deepEqual(board.tools.cylinders.steps.map(step => step.title), ['Teken', 'Verander', 'Vergelijk'])
  assert.match(board.tools.cylinders.steps.map(step => step.text).join(' '), /even brede.*evenveel deeltjes.*half zo hoog.*botsen.*stukje wand/s)
  assert.equal(board.tools.graph.link.href, 'https://www.geogebra.org/graphing')
  assert.equal(board.tools.graph.link.label, 'Open GeoGebra')
  assert.match(board.tools.graph.instruction, /GeoGebra opent leeg.*y=10800\/x.*x-as.*volume.*y-as.*absolute druk.*Zoom uit/s)
  assert.doesNotMatch(board.tools.graph.instruction, /\(60,\s*180\)|180\s*kPa/)
  assert.deepEqual(board.tools.solution.steps.map(step => step.title), ['Gegeven', 'Voorspel', 'Wet', 'Vul in', 'Antwoord'])
  assert.match(board.tools.solution.steps[0].text, /90.*60.*120 kPa.*gelijk/)
  assert.match(board.tools.solution.steps[4].text, /180.*absoluut.*voorspeld/)
})

test('namen blijven ontdubbeld, zonder herhaling per ronde; opslag is onafhankelijk', () => {
  const draw = createNamePicker(['Test A', 'Test B', ' Test A ', '', 'Test C'], () => 0)
  assert.deepEqual([draw(), draw(), draw(), draw()], ['Test A', 'Test B', 'Test C', 'Test A'])
  assert.equal(createNamePicker([])(), '')
  assert.equal(new Set(demoNames).size, demoNames.length)
  assert.ok(demoPickerPassword)
  assert.equal(STORAGE_KEY, 'stem:leerpad:boyle-demo-v1')
})

test('leerpad: feedback op gekozen misvatting, eerste poging en zelfbevestigd schriftwerk', () => {
  let state = progress.advance(progress.freshProgress())
  const quiz = steps[1]
  assert.equal(progress.advance(state), state)
  state = progress.answerQuestion(state, quiz, 0)
  assert.match(questionFeedback(quiz, state.responses[quiz.id]), /vier keer zo klein/)
  assert.equal(progress.advance(state), state)
  state = progress.answerQuestion(state, quiz, quiz.answer)
  assert.equal(state.responses[quiz.id].first, 0)
  state = progress.advance(state)
  assert.deepEqual(state.completed, ['model', 'begrip'])
  assert.equal(progress.advance(state).current, steps.length)
})

test('leerpad: hervatten, reset en geblokkeerde browseropslag', () => {
  const entries = new Map([['willebroek:test', 'ongewijzigd']])
  const storage = { getItem: key => entries.get(key) ?? null, setItem: (key, value) => entries.set(key, value) }
  const state = progress.advance(progress.freshProgress())
  progress.saveProgress(storage, state)
  assert.deepEqual(progress.loadProgress(storage).state, state)
  progress.saveProgress(storage, progress.freshProgress())
  assert.deepEqual(progress.loadProgress(storage).state, progress.freshProgress())
  assert.equal(entries.get('willebroek:test'), 'ongewijzigd')
  assert.equal(progress.loadProgress(undefined).available, false)
  assert.equal(progress.saveProgress(undefined, state), false)
})

test('geleide tekst: strikte formules leveren MathML, gewone tekst blijft tekst', () => {
  function * strings(data) {
    if (typeof data === 'string') yield data
    else if (data && typeof data === 'object') for (const value of Object.values(data)) yield * strings(value)
  }
  const parts = [...strings({ lesson, steps, tools: board.tools })].flatMap(parseMathText)
  assert.equal(parts.filter(part => part.type === 'math' && part.html.includes('<math')).length, 8)
  assert.deepEqual(parseMathText('<strong>tekst</strong>'), [{ type: 'text', value: '<strong>tekst</strong>' }])
})
