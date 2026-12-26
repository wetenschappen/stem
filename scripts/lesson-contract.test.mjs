import assert from 'node:assert/strict'
import test from 'node:test'
import { lessons } from '../src/data/catalog.js'
import { createProgressSystem } from '../src/guided/progress.js'
import { secondLesson } from './fixtures/second-lesson.js'
import { validateLessons } from './lesson-contract.mjs'

test('Alle geregistreerde lessen en de lokale oefenles zijn geldig en onafhankelijk', async () => {
  assert.ok(lessons.length)
  await validateLessons([...lessons, secondLesson])
})

test('Een les zonder leerlingingang heeft geen leerlingdata of opslagsleutel nodig', async () => {
  const { board } = structuredClone(await secondLesson.load())
  board.phases[1].cards = board.phases[1].cards.filter(card => card.kind !== 'guided')
  const entry = { ...secondLesson, guidedPath: undefined, load: async () => ({ board }) }
  await validateLessons([entry])
  await assert.rejects(validateLessons([{ ...entry, guidedPath: secondLesson.guidedPath }]), /guidedPath.*geen bijbehorende/)
})

// Elke afwijking wordt op een verse kopie aangebracht. Controleer ook de diagnose voor de lesauteur.
const errors = [
  ['kaarttype', ({ recall }) => { recall.kind = 'recalll' }, /kaart "voorspel".*kind.*onbekend/],
  ['ontbrekende vraag', ({ recall }) => { recall.prompt = ' ' }, /voorspel.*prompt/],
  ['dubbele kaart', ({ paper }) => { paper.id = 'voorspel' }, /voorspel.*id.*dubbele/],
  ['lege opdracht', ({ paper }) => { paper.instructions = [] }, /schets.*instructions/],
  ['volgorde', ({ board }) => board.phases.reverse(), /phases.*A, B, C/],
  ['doelen', ({ board }) => { board.objectives = [] }, /objectives/],
  ['werkwoord', ({ board }) => { delete board.objectives[0].verb }, /objectives\[0\].verb/],
  ['keuze buiten lijst', ({ exit }) => { exit.answerIndex = 2 }, /slotvraag.*answerIndex/],
  ['keuze als tekst', ({ exit }) => { exit.answerIndex = '1' }, /slotvraag.*answerIndex/],
  ['quizantwoord', ({ steps }) => { steps[1].answer = -1 }, /controle.*answer/],
  ['ontbrekende feedback', ({ steps }) => {
    delete steps[1].hint
    steps[1].feedbackByOption[0] = null
  }, /controle.*feedbackByOption/],
  ['dubbele stap', ({ steps }) => { steps[1].id = 'model' }, /model.*id.*dubbele/],
  ['formule', ({ recall }) => { recall.prompt = String.raw`Lengte \(x` }, /voorspel.*prompt.*formule/],
  ['formule in leerpad', ({ steps }) => { steps[0].instructions[0] = String.raw`Lengte \]` }, /model.*instructions.*formule/],
  ['link in Toolbox', ({ board }) => { board.tools.rekenmachine.link.href = 'ongeldig' }, /rekenmachine.*href.*https/],
  ['link in leerpad', ({ steps }) => { steps[0].links = [{ label: 'Site', url: 'http://example.org/' }] }, /model.*url.*https/],
  ['verkeerde route', ({ guided }) => { guided.path = 'leerpaden/ander/' }, /leerpad.*path.*guidedPath/],
  ['ontbrekende route', ({ entry }) => { delete entry.guidedPath }, /leerpad.*guidedPath.*ontbreekt/],
  ['fout in tweede link', ({ board, guided }) => {
    board.phases[1].cards.push({ ...guided, id: 'extra', path: 'leerpaden/ander/' })
  }, /extra.*guidedPath/],
  ['opslagsleutel', ({ data }) => { data.STORAGE_KEY = 'ander:voorbeeld' }, /STORAGE_KEY.*stem:/],
  ['onbekende figuur', ({ recall }) => { recall.visualization = { type: 'onbekend' } }, /voorspel.*visualization.type/],
  ['verkeerde verhouding', ({ recall }) => {
    recall.visualization = { type: 'gas-volume', beforeVolume: '100 mL', afterVolume: '75 mL' }
  }, /voorspel.*afterVolume.*helft/],
  ['volume zonder eenheid', ({ recall }) => {
    recall.visualization = { type: 'gas-volume', beforeVolume: 100, afterVolume: 50 }
  }, /voorspel.*volume-eenheid/],
]

for (const [name, change, diagnosis] of errors) {
  test(`Lescontrole weigert: ${name}`, async () => {
    const data = structuredClone(await secondLesson.load())
    const entry = { ...secondLesson, load: async () => data }
    const cards = data.board.phases.flatMap(phase => phase.cards)
    change({ entry, data, ...data, ...Object.fromEntries(cards.map(card => [card.kind, card])) })
    await assert.rejects(validateLessons([entry]), error => {
      assert.match(error.message, /Les "fictieve-tweede-les"/)
      assert.match(error.message, diagnosis)
      return true
    })
  })
}

test('Dubbele routes, les-ID’s en opslagsleutels worden afzonderlijk afgekeurd', async () => {
  for (const key of ['id', 'path', 'guidedPath', 'lesson.id', 'STORAGE_KEY']) {
    const data = structuredClone(await secondLesson.load())
    const copy = { ...secondLesson, id: 'kopie', path: 'lessen/kopie/', guidedPath: 'leerpaden/kopie/', load: async () => data }
    if (key in copy) copy[key] = secondLesson[key]
    data.board.phases[1].cards.find(card => card.kind === 'guided').path = copy.guidedPath
    if (key !== 'lesson.id') data.lesson.id = 'kopie-v1'
    if (key !== 'STORAGE_KEY') data.STORAGE_KEY = 'stem:leerpad:kopie-v1'
    await assert.rejects(validateLessons([secondLesson, copy]), new RegExp(`${key}: dubbele`))
  }
})

test('Hervatten en opnieuw beginnen beïnvloeden alleen de eigen les', async () => {
  const values = new Map()
  const storage = { getItem: key => values.get(key) ?? null, setItem: (key, value) => values.set(key, value) }
  const [a, b] = await Promise.all([lessons.find(item => item.id === 'druk-en-volume'), secondLesson].map(async entry => {
    const { lesson, steps, STORAGE_KEY } = await entry.load()
    return createProgressSystem(lesson, steps, STORAGE_KEY)
  }))
  const savedA = a.advance(a.freshProgress())
  const savedB = b.advance(b.freshProgress())
  a.saveProgress(storage, savedA)
  b.saveProgress(storage, savedB)
  assert.deepEqual(b.loadProgress(storage).state, savedB)
  b.saveProgress(storage, b.freshProgress())
  assert.deepEqual(a.loadProgress(storage).state, savedA)
  assert.deepEqual(b.loadProgress(storage).state, b.freshProgress())
  assert.deepEqual(b.restoreProgress(savedA), b.freshProgress())
  assert.deepEqual(a.restoreProgress(savedB), a.freshProgress())
})
