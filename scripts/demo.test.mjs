import assert from 'node:assert/strict'
import test from 'node:test'
import { board } from '../src/lessons/boyle.js'
import { classes, subjects, lessons, lessonsFor, readSelection } from '../src/data/catalog.js'
import { lesson, steps, STORAGE_KEY } from './fixtures/second-lesson.js'
import { createNamePicker } from '../src/teacher/names.js'
import { demoNames, demoPickerPassword } from '../src/data/demo-roster.js'
import { questionFeedback } from '../src/guided/feedback.js'
import { parseMathText } from '../src/guided/math.js'
import { createProgressSystem } from '../src/guided/progress.js'

const progress = createProgressSystem(lesson, steps, STORAGE_KEY)
const mathEntry = lessons.find(item => item.id === 'eerstegraadsfuncties')

test('Leskeuze: alleen lessen voor de gekozen klas en het gekozen vak', () => {
  assert.deepEqual(subjects.map(item => [item.id, item.label]), [['fysica', 'Fysica'], ['wiskunde', 'Wiskunde']])
  const { group, subject } = readSelection('?klas=demoklas&vak=fysica')
  assert.equal(group.label, 'Demoklas')
  assert.equal(subject.label, board.subject)
  assert.ok(lessonsFor(group.id, subject.id).some(item => item.path === 'lessen/druk-en-volume/'))
  assert.deepEqual(lessonsFor(group.id, 'wiskunde').map(item => [item.id, item.path]), [
    ['eerstegraadsfuncties', 'lessen/eerstegraadsfuncties/'],
  ])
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

test('ABC: drie fasen met unieke kaarten, een presentatie en een lab in plaats van een leerpad', async () => {
  assert.deepEqual(board.phases.map(p => [p.id, p.title]), [['A', 'Instap'], ['B', 'Verwerken'], ['C', 'Afsluiting']])
  const cards = board.phases.flatMap(p => p.cards)
  assert.equal(new Set(cards.map(card => card.id)).size, cards.length)
  assert.deepEqual(cards.map(card => card.kind), ['recall', 'presentation', 'paper', 'lab', 'exit', 'reflection'])
  const recall = cards.find(card => card.kind === 'recall')
  assert.equal(recall.thinkSeconds, 40)
  assert.deepEqual(recall.questions.map(question => question.id), ['temperatuur', 'druk'])
  assert.ok(recall.questions.every(question => question.prompt && question.answer && !question.options))
  assert.match(recall.questions[0].prompt, /gelijke temperatuur.*gemiddelde snelheid/)
  assert.match(recall.questions[1].prompt, /half zoveel ruimte.*druk/)
  assert.equal(recall.questions[0].visualization.type, 'gas-volume')
  assert.equal(recall.questions[1].visualization, undefined, 'De tweede recallvraag opent zonder de eerste visualisatie')
  const paper = cards.find(card => card.kind === 'paper')
  assert.equal(paper.extraInstructions.length, 1)
  assert.ok(paper.extraInstructions.every(instruction => !instruction.startsWith('Extra:')))
  const exit = cards.find(card => card.kind === 'exit')
  assert.equal(exit.options.length, 4)
  assert.equal(exit.answerIndex, 1)
  assert.equal(exit.visualization.showTemperatureLabel, false, 'De warmtelijnen geven een visuele aanwijzing zonder het antwoord te labelen')
  assert.ok(cards.find(card => card.kind === 'presentation').slides.some(slide => slide.layout === 'steps' && slide.steps.length > 1))
  const entry = lessons.find(item => item.id === 'druk-en-volume')
  assert.equal(entry.guidedPath, undefined)
  assert.equal(cards.some(card => card.kind === 'guided'), false)
  const lab = cards.find(card => card.kind === 'lab')
  assert.equal(lab.id, 'lab')
  assert.equal(lab.lab.type, 'inverse-proportion')
  assert.equal(lab.lab.c, 10800)
  assert.equal(lab.lab.x, 90)
  assert.deepEqual([lab.lab.symbolX, lab.lab.symbolY, lab.lab.unitX, lab.lab.unitY], ['V', 'p', 'mL', 'kPa'])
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
  assert.deepEqual(Object.values(board.tools).map(tool => tool.link), [
    { label: 'GeoGebra', href: 'https://www.geogebra.org/graphing' },
    { label: 'Desmos', href: 'https://www.desmos.com/calculator' },
  ])
})

test('Wiskunde: eerstegraadsfuncties met lab, waardentabel en instapfiguur', async () => {
  assert.ok(mathEntry)
  assert.equal(mathEntry.subjectId, 'wiskunde')
  assert.equal(mathEntry.guidedPath, undefined)
  const { board: mathBoard } = await mathEntry.load()
  assert.equal(mathBoard.subject, 'Wiskunde')
  assert.deepEqual(mathBoard.phases.map(p => [p.id, p.title]), [['A', 'Instap'], ['B', 'Verwerken'], ['C', 'Afsluiting']])
  const cards = mathBoard.phases.flatMap(p => p.cards)
  assert.deepEqual(cards.map(card => card.kind), ['recall', 'presentation', 'paper', 'lab', 'exit', 'reflection'])
  assert.equal(new Set(cards.map(card => card.id)).size, cards.length)
  assert.equal(mathBoard.objectiveCondition, undefined)
  assert.equal(mathBoard.objectives.length, 3)
  assert.ok(mathBoard.objectives.every(goal => goal.prefix.startsWith('Ik kan ') && goal.verb && goal.suffix))
  const recall = cards.find(card => card.kind === 'recall')
  assert.equal(recall.thinkSeconds, 40)
  assert.deepEqual(recall.questions.map(question => question.id), ['richting', 'helling'])
  assert.ok(recall.questions.every(question => question.prompt && question.answer && !question.options))
  assert.match(recall.questions[0].prompt, /Hoe veranderen de y-waarden.*Hoe zie je dat/)
  assert.match(recall.questions[1].prompt, /f\(x\) = x \+ 1.*g\(x\) = 3x \+ 1/)
  assert.match(recall.questions[1].answer, /Beide rechten stijgen; g is steiler/)
  assert.deepEqual(recall.questions[0].visualization, { type: 'linear-function', a: 2, b: 1 })
  assert.equal(recall.questions[1].visualization, undefined, 'De tweede recallvraag opent zonder de eerste visualisatie')
  assert.ok(cards.find(card => card.kind === 'presentation').slides.some(slide => slide.layout === 'value-table'))
  const paper = cards.find(card => card.kind === 'paper')
  assert.equal(paper.extraInstructions.length, 1)
  assert.ok(paper.extraInstructions.every(instruction => !instruction.startsWith('Extra:')))
  const lab = cards.find(card => card.kind === 'lab')
  assert.equal(lab.lab.type, 'linear-function')
  assert.deepEqual([lab.lab.a, lab.lab.b, lab.lab.step], [2, -3, 0.5])
  assert.deepEqual(lab.lab.tableValues, [-2, -1, 0, 1, 2])
  const exit = cards.find(card => card.kind === 'exit')
  assert.equal(exit.options.length, 4)
  assert.equal(exit.answerIndex, 1)
  assert.equal(exit.visualization.type, 'linear-function')
})

test('namen blijven ontdubbeld, zonder herhaling per ronde; opslag is onafhankelijk', () => {
  const draw = createNamePicker(['Test A', 'Test B', ' Test A ', '', 'Test C'], () => 0)
  assert.deepEqual([draw(), draw(), draw(), draw()], ['Test A', 'Test B', 'Test C', 'Test A'])
  assert.equal(createNamePicker([])(), '')
  assert.equal(new Set(demoNames).size, demoNames.length)
  assert.ok(demoPickerPassword)
  assert.equal(STORAGE_KEY, 'stem:leerpad:fictieve-tweede-les-v1')
})

test('leerpad: feedback op gekozen misvatting, eerste poging en zelfbevestigd schriftwerk', () => {
  let state = progress.advance(progress.freshProgress())
  const quiz = steps[1]
  assert.equal(progress.advance(state), state)
  state = progress.answerQuestion(state, quiz, 0)
  assert.match(questionFeedback(quiz, state.responses[quiz.id]), /niet korter/)
  assert.equal(progress.advance(state), state)
  state = progress.answerQuestion(state, quiz, quiz.answer)
  assert.equal(state.responses[quiz.id].first, 0)
  state = progress.advance(state)
  assert.deepEqual(state.completed, ['model', 'controle'])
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
  assert.equal(parts.filter(part => part.type === 'math' && part.html.includes('<math')).length, 6)
  assert.deepEqual(parseMathText('<strong>tekst</strong>'), [{ type: 'text', value: '<strong>tekst</strong>' }])
})
