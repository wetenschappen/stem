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

test('De oude recall-fixture blijft enkelvoudig, behoudt haar antwoord en telt 30 seconden', async () => {
  const { board } = await secondLesson.load()
  const recall = board.phases[0].cards.find(card => card.kind === 'recall')
  assert.equal(recall.questions, undefined)
  assert.equal(recall.thinkSeconds, 30)
  assert.equal(recall.prompt, 'Wat gebeurt er met de lengte van de staaf?')
  assert.equal(recall.answer, 'De staaf wordt iets langer. De gemiddelde afstand tussen de deeltjes neemt toe.')
  await validateLessons([secondLesson])
})

test('Een nieuw instapticket valideert twee open vragen met een visualisatie bij de eerste', async () => {
  const data = structuredClone(await secondLesson.load())
  const recall = data.board.phases[0].cards.find(card => card.kind === 'recall')
  delete recall.prompt
  delete recall.answer
  recall.thinkSeconds = 40
  recall.questions = [
    {
      id: 'eerste', prompt: 'Wat zie je?', answer: 'Een rechte lijn.',
      visualization: { type: 'gas-volume', beforeVolume: '100 mL', afterVolume: '50 mL', warmer: false },
    },
    { id: 'tweede', prompt: 'Wat verwacht je?', answer: 'Een gevolg.' },
  ]
  await validateLessons([{ ...secondLesson, load: async () => data }])
})

// Elke afwijking wordt op een verse kopie aangebracht. Controleer ook de diagnose voor de lesauteur.
const errors = [
  ['kaarttype', ({ recall }) => { recall.kind = 'recalll' }, /kaart "voorspel".*kind.*onbekend/],
  ['ontbrekende vraag', ({ recall }) => { recall.prompt = ' ' }, /voorspel.*prompt/],
  ['te weinig open retrievalvragen', ({ recall }) => {
    recall.thinkSeconds = 40
    recall.questions = [{ id: 'eerste', prompt: 'Vraag?', answer: 'Antwoord.' }]
  }, /voorspel.*questions.*minstens 2/],
  ['open retrieval zonder volle denktijd', ({ recall }) => {
    recall.thinkSeconds = 30
    recall.questions = [
      { id: 'eerste', prompt: 'Vraag?', answer: 'Antwoord.' },
      { id: 'tweede', prompt: 'Vraag?', answer: 'Antwoord.' },
    ]
  }, /voorspel.*thinkSeconds.*40 seconden/],
  ['meerkeuze in open retrieval', ({ recall }) => {
    recall.thinkSeconds = 40
    recall.questions = [
      { id: 'eerste', prompt: 'Vraag?', answer: 'Antwoord.', options: ['A', 'B'] },
      { id: 'tweede', prompt: 'Vraag?', answer: 'Antwoord.' },
    ]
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
  ['temperatuurlabel geen boolean', ({ exit }) => {
    exit.visualization = { type: 'gas-volume', beforeVolume: '100 mL', afterVolume: '50 mL', showTemperatureLabel: 'nee' }
  }, /slotvraag.*showTemperatureLabel.*boolean/],
  ['lab zonder configuratie', ({ lab }) => { delete lab.lab }, /lab.*lab.*verwacht een labobject/],
  ['onbekend labtype', ({ lab }) => { lab.lab.type = 'onbekend' }, /lab.*lab\.type.*onbekend labtype/],
  ['a buiten bereik', ({ lab }) => { lab.lab.a = 9 }, /lab.*lab\.a.*valt buiten aMin\.\.aMax/],
  ['b buiten bereik', ({ lab }) => { lab.lab.b = -99 }, /lab.*lab\.b.*valt buiten bMin\.\.bMax/],
  ['ongeldige labstap', ({ lab }) => { lab.lab.step = 0 }, /lab.*lab\.step.*positieve stap/],
  ['ongeldig domein', ({ lab }) => { lab.lab.domain = [3, 3] }, /lab.*lab\.domain.*minimum < maximum/],
  ['waardentabel buiten domein', ({ lab }) => { lab.lab.tableValues = [99] }, /lab.*lab\.tableValues/],
  ['formule in labtekst', ({ lab }) => { lab.heading = String.raw`Lengte \(x` }, /lab.*heading.*formule/],
  ['linear figuur zonder getal', ({ recall }) => {
    recall.visualization = { type: 'linear-function', a: '2', b: 1 }
  }, /voorspel.*visualization\.a.*getal/],
  ['onbekende figuur bij lab', ({ lab }) => {
    lab.visualization = { type: 'gas-volume', beforeVolume: '100 mL', afterVolume: '50 mL' }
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

test('Een geldige omgekeerd evenredige lables wordt aanvaard', async () => {
  const data = structuredClone(await secondLesson.load())
  const lab = data.board.phases[1].cards.find(card => card.kind === 'lab')
  lab.lab = {
    type: 'inverse-proportion',
    c: 10800,
    x: 90,
    xMin: 30,
    xMax: 120,
    step: 10,
    domain: [0, 130],
    range: [0, 380],
    symbolX: 'V',
    symbolY: 'p',
    nameX: 'volume',
    nameY: 'druk',
    unitX: 'mL',
    unitY: 'kPa',
    xLabel: 'V (mL)',
    yLabel: 'p (kPa)',
    tableValues: [30, 60, 90, 120],
  }
  await validateLessons([{ ...secondLesson, load: async () => data }])
  for (const change of [
    lab => { lab.c = 0 },
    lab => { lab.xMin = 0 },
    lab => { lab.x = 999 },
    lab => { lab.tableValues = [0, 30, 60] },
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
