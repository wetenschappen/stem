import assert from 'node:assert/strict'
import test from 'node:test'
import { lessons } from '../src/data/catalog.js'
import { createProgressSystem } from '../src/guided/progress.js'
import { lesson, steps, STORAGE_KEY, secondLesson } from './fixtures/second-lesson.js'
import { validateLessons } from './lesson-contract.mjs'

test('Alle geregistreerde lessen en de lokale oefenles zijn geldig en onafhankelijk', async () => {
  assert.ok(lessons.length)
  await validateLessons([...lessons, secondLesson])
})

test('Een wiskundeles kan de instap, leskaarten of doelen niet inkorten', async () => {
  const entry = lessons.find(lesson => lesson.id === 'eerstegraadsfuncties')
  const { board } = await entry.load()
  for (const [change, diagnosis] of [
    [board => {
      const recall = board.phases[0].cards[0]
      const { prompt, answer } = recall.questions[0]
      Object.assign(recall, { prompt, answer, thinkSeconds: 30 })
      delete recall.questions
    }, /questions.*twee open vragen/],
    [board => { board.phases[1].cards.reverse() }, /fase B\.cards.*lab, paper/],
    [board => { board.phases[2].cards.shift() }, /fase C\.cards.*exit, reflection/],
    [board => { board.objectives.pop() }, /objectives.*drie doelen/],
  ]) {
    const data = { board: structuredClone(board) }
    change(data.board)
    await assert.rejects(validateLessons([{ ...entry, load: async () => data }]), diagnosis)
  }
})

test('Een les zonder leerlingingang heeft geen leerlingdata of opslagsleutel nodig', async () => {
  const { board } = structuredClone(await secondLesson.load())
  board.phases[1].cards = board.phases[1].cards.filter(card => card.kind !== 'guided')
  const entry = { ...secondLesson, guidedPath: undefined, load: async () => ({ board }) }
  await validateLessons([entry])
  await assert.rejects(validateLessons([{ ...entry, guidedPath: secondLesson.guidedPath }]), /guidedPath.*geen bijbehorende/)
})

test('De wiskundefixture heeft twee open recallvragen met 40 seconden denktijd', async () => {
  const { board } = await secondLesson.load()
  const recall = board.phases[0].cards.find(card => card.kind === 'recall')
  assert.equal(recall.thinkSeconds, 40)
  assert.deepEqual(recall.questions.map(question => question.id), ['verschuiving', 'helling'])
  assert.equal(recall.questions[0].prompt, 'Wat gebeurt er met de grafiek van f(x) = x + 2 als je ze 3 eenheden naar boven verschuift?')
  assert.equal(recall.questions[0].answer, 'De rechte schuift 3 naar boven. Het snijpunt met de y-as wordt (0; 5) in plaats van (0; 2).')
  assert.equal(recall.questions[0].visualization, undefined)
  await validateLessons([secondLesson])
})

test('Een nieuw instapticket valideert twee open vragen met een lineaire figuur bij de eerste', async () => {
  const data = structuredClone(await secondLesson.load())
  const recall = data.board.phases[0].cards.find(card => card.kind === 'recall')
  recall.questions[0].visualization = { type: 'linear-function', a: 2, b: 1, domain: [-4, 4], range: [-4, 4] }
  await validateLessons([{ ...secondLesson, load: async () => data }])
})

// Elke afwijking wordt op een verse kopie aangebracht. Controleer ook de diagnose voor de lesauteur.
const errors = [
  ['kaarttype', ({ recall }) => { recall.kind = 'recalll' }, /kaart "voorspel".*kind.*onbekend/],
  ['ontbrekende vraag', ({ recall }) => { recall.questions[0].prompt = ' ' }, /voorspel.*questions\[0\]\.prompt/],
  ['te weinig open retrievalvragen', ({ recall }) => {
    recall.questions = [{ id: 'eerste', prompt: 'Vraag?', answer: 'Antwoord.' }]
  }, /voorspel.*questions.*minstens 2/],
  ['open retrieval zonder volle denktijd', ({ recall }) => {
    recall.thinkSeconds = 30
  }, /voorspel.*thinkSeconds.*40 seconden/],
  ['meerkeuze in open retrieval', ({ recall }) => {
    recall.questions[0].options = ['A', 'B']
  }, /voorspel.*questions\[0\]\.options.*geen antwoordkeuzes/],
  ['extra opdracht buiten schriftwerk', ({ recall }) => { recall.extraInstructions = ['Extra.'] }, /voorspel.*extraInstructions.*schriftopdracht/],
  ['lege extra schriftopdracht', ({ paper }) => { paper.extraInstructions = [' '] }, /schets.*extraInstructions\[0\].*tekst ontbreekt/],
  ['dubbele kaart', ({ paper }) => { paper.id = 'voorspel' }, /voorspel.*id.*dubbele/],
  ['lege opdracht', ({ paper }) => { paper.instructions = [] }, /schets.*instructions/],
  ['volgorde', ({ board }) => board.phases.reverse(), /phases.*A, B, C/],
  ['doelen', ({ board }) => { board.objectives = [] }, /objectives/],
  ['werkwoord', ({ board }) => { delete board.objectives[0].verb }, /objectives\[0\].verb/],
  ['keuze buiten lijst', ({ exit }) => { exit.answerIndex = exit.options.length }, /slotvraag.*answerIndex/],
  ['exitticket zonder vier opties', ({ exit }) => { exit.options.pop() }, /slotvraag.*options.*vier antwoordkeuzes/],
  ['keuze als tekst', ({ exit }) => { exit.answerIndex = '1' }, /slotvraag.*answerIndex/],
  ['quizantwoord', ({ steps }) => { steps[1].answer = -1 }, /controle.*answer/],
  ['ontbrekende feedback', ({ steps }) => {
    delete steps[1].hint
    steps[1].feedbackByOption[0] = null
  }, /controle.*feedbackByOption/],
  ['dubbele stap', ({ steps }) => { steps[1].id = 'model' }, /model.*id.*dubbele/],
  ['formule', ({ recall }) => { recall.questions[0].prompt = String.raw`Lengte \(x` }, /voorspel.*questions\[0\]\.prompt.*formule/],
  ['formule in leerpad', ({ steps }) => { steps[0].instructions[0] = String.raw`Lengte \]` }, /model.*instructions.*formule/],
  ['link in Toolbox', ({ board }) => { board.tools.rekenmachine.link.href = 'ongeldig' }, /rekenmachine.*href.*https/],
  ['link in leerpad', ({ steps }) => { steps[0].links = [{ label: 'Site', url: 'http://example.org/' }] }, /model.*url.*https/],
  ['verkeerde route', ({ guided }) => { guided.path = 'leerpaden/ander/' }, /leerpad.*path.*guidedPath/],
  ['ontbrekende route', ({ entry }) => { delete entry.guidedPath }, /leerpad.*guidedPath.*ontbreekt/],
  ['fout in tweede link', ({ board, guided }) => {
    board.phases[1].cards.push({ ...guided, id: 'extra', path: 'leerpaden/ander/' })
  }, /extra.*guidedPath/],
  ['opslagsleutel', ({ data }) => { data.STORAGE_KEY = 'ander:voorbeeld' }, /STORAGE_KEY.*stem:/],
  ['onbekende figuur', ({ recall }) => { recall.questions[0].visualization = { type: 'onbekend' } }, /voorspel.*questions\[0\]\.visualization\.type/],
  ['ongeldig domein in figuur', ({ recall }) => {
    recall.questions[0].visualization = { type: 'linear-function', a: 2, b: 1, domain: [3, 3] }
  }, /voorspel.*questions\[0\]\.visualization\.domain.*minimum < maximum/],
  ['dotplot met te weinig metingen', ({ recall }) => {
    recall.questions[0].visualization = { type: 'dot-plot', domain: [0, 10], axisLabel: 'tijd', values: [5] }
  }, /voorspel.*questions\[0\]\.visualization\.values.*minstens 2/],
  ['lineaire figuur zonder getal bij exit', ({ exit }) => {
    exit.visualization = { type: 'linear-function', a: 2, b: 'x' }
  }, /slotvraag.*visualization\.b.*getal/],
  ['lab zonder configuratie', ({ lab }) => { delete lab.lab }, /lab.*lab.*verwacht een labobject/],
  ['onbekend labtype', ({ lab }) => { lab.lab.type = 'onbekend' }, /lab.*lab\.type.*onbekend labtype/],
  ['a buiten bereik', ({ lab }) => { lab.lab.a = 9 }, /lab.*lab\.a.*valt buiten aMin\.\.aMax/],
  ['b buiten bereik', ({ lab }) => { lab.lab.b = -99 }, /lab.*lab\.b.*valt buiten bMin\.\.bMax/],
  ['ongeldige labstap', ({ lab }) => { lab.lab.step = 0 }, /lab.*lab\.step.*positieve stap/],
  ['ongeldig domein', ({ lab }) => { lab.lab.domain = [3, 3] }, /lab.*lab\.domain.*minimum < maximum/],
  ['waardentabel buiten domein', ({ lab }) => { lab.lab.tableValues = [99] }, /lab.*lab\.tableValues/],
  ['formule in labtekst', ({ lab }) => { lab.heading = String.raw`Lengte \(x` }, /lab.*heading.*formule/],
  ['linear figuur zonder getal', ({ recall }) => {
    recall.questions[0].visualization = { type: 'linear-function', a: '2', b: 1 }
  }, /voorspel.*questions\[0\]\.visualization\.a.*getal/],
  ['figuur bij lab', ({ lab }) => {
    lab.visualization = { type: 'linear-function', a: 2, b: 1 }
  }, /lab.*visualization\.type.*instap of exitticket/],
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

test('Een geldig omgekeerd evenredig lab wordt aanvaard', async () => {
  const data = structuredClone(await secondLesson.load())
  const lab = data.board.phases[1].cards.find(card => card.kind === 'lab')
  lab.lab = {
    type: 'inverse-proportion',
    c: 12,
    x: 3,
    xMin: 1,
    xMax: 12,
    step: 1,
    domain: [0, 13],
    range: [0, 13],
    symbolX: 'l',
    symbolY: 'b',
    nameX: 'lengte',
    nameY: 'breedte',
    unitX: 'cm',
    unitY: 'cm',
    xLabel: 'l (cm)',
    yLabel: 'b (cm)',
    tableValues: [1, 2, 3, 4, 6, 12],
  }
  await validateLessons([{ ...secondLesson, load: async () => data }])
  for (const change of [
    lab => { lab.c = 0 },
    lab => { lab.xMin = 0 },
    lab => { lab.x = 999 },
    lab => { lab.tableValues = [0, 1, 2] },
  ]) {
    const broken = structuredClone(data)
    change(broken.board.phases[1].cards.find(card => card.kind === 'lab').lab)
    await assert.rejects(validateLessons([{ ...secondLesson, load: async () => broken }]), /lab\./)
  }
})

test('Hervatten en opnieuw beginnen beïnvloeden alleen de eigen les', async () => {
  const values = new Map()
  const storage = { getItem: key => values.get(key) ?? null, setItem: (key, value) => values.set(key, value) }
  const otherLesson = { id: 'andere-les-v1' }
  const otherSteps = [{
    id: 'lees', type: 'read', section: 'Model', title: 'Lees', instructions: ['Lees het model.'],
  }]
  const a = createProgressSystem(otherLesson, otherSteps, 'stem:leerpad:andere-les-v1')
  const b = createProgressSystem(lesson, steps, STORAGE_KEY)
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
