import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import test from 'node:test'
import { parseMathText } from '../src/guided/math.js'
import {
  SOLID_SHAPES, checkGeometryLab, checkGeometryNumber, checkMulti,
} from '../src/labs/geometry.js'
import { validateLessons } from './lesson-contract.mjs'

const ROOT_URL = new URL('../', import.meta.url)
const ID = 'ruimtefiguren'
const { board } = await import(`../src/lessons/${ID}.js`)

const cards = board.phases.flatMap(phase => phase.cards)
const cardOf = kind => cards.find(card => card.kind === kind)
const recall = cardOf('recall')
const presentation = cardOf('presentation')
const labCard = cardOf('lab')
const lab = labCard.lab
const paper = cardOf('paper')
const exit = cardOf('exit')
const reflection = cardOf('reflection')

function collectStrings(value, output = []) {
  if (typeof value === 'string') output.push(value)
  else if (Array.isArray(value)) value.forEach(item => collectStrings(item, output))
  else if (value && typeof value === 'object') Object.values(value).forEach(item => collectStrings(item, output))
  return output
}

const entryFor = id => ({
  id,
  title: id,
  label: 'controle',
  subjectId: 'wiskunde',
  classIds: ['demoklas'],
  path: `lessen/${id}/`,
  load: async () => import(`../src/lessons/${id}.js`),
})

test('De les ruimtefiguren heeft de vaste ABC-structuur en geldt voor LPD 26', () => {
  assert.equal(board.subject, 'Wiskunde')
  assert.equal(board.title, board.title.trim())
  assert.match(board.title, /\?$/)
  assert.equal(board.title.endsWith('3D-tekeningen?'), true)
  assert.equal(board.objectives.length, 3)
  for (const goal of board.objectives) {
    assert.ok(goal.prefix.startsWith('Ik kan '), 'elk doel begint met Ik kan')
    assert.ok(goal.verb.trim().length > 0)
    assert.ok(goal.suffix.trim().length > 0)
  }

  assert.deepEqual(board.phases.map(phase => phase.id), ['A', 'B', 'C'])
  assert.deepEqual(cards.map(card => card.kind),
    ['recall', 'presentation', 'lab', 'paper', 'exit', 'reflection'])
  assert.deepEqual(cards.map(card => card.id),
    ['aflezen', 'uitleg', 'lab', 'schrift', 'exit', 'terugblik'])

  assert.equal(recall.thinkSeconds, 40)
  assert.equal(recall.questions.length, 2)
  assert.equal(new Set(recall.questions.map(question => question.id)).size, 2)
  for (const question of recall.questions) {
    assert.ok(question.prompt.trim())
    assert.ok(question.answer.trim())
    assert.equal(question.options, undefined)
  }
  assert.equal(recall.questions[1].visualization, undefined)

  assert.equal(presentation.slides[0].layout, 'title')
  assert.ok(presentation.slides.some(slide => slide.layout === 'predict'
    && slide.question && slide.revealText))
  const solver = presentation.slides.find(slide => slide.layout === 'equation-solver')
  assert.ok(solver, 'minstens één uitgewerkt voorbeeld met equation-solver')
  assert.ok(solver.steps.length >= 1 && solver.steps.length <= 4)
  for (const step of solver.steps) {
    assert.ok(step.formula.startsWith('\\(') && step.formula.endsWith('\\)'))
  }
  assert.ok(presentation.slides.some(slide => slide.layout === 'steps'
    && slide.steps.length === 4))

  assert.equal(paper.instructions.length, 6)
  assert.equal(paper.extraInstructions.length, 1)
  assert.equal(paper.extraInstructions[0].startsWith('Extra:'), false)
  assert.ok(paper.instructions.some(item => /Wat is fout\?/i.test(item)), 'foutenanalyse in B2')
  assert.ok(paper.instructions.some(item => /tent/i.test(item)), 'contextopgave in B2')

  assert.equal(exit.options.length, 4)
  assert.equal(new Set(exit.options).size, 4)
  assert.equal(exit.answerIndex, 0)
  assert.deepEqual(reflection, { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' })
})

test('Alle teksten van de les bevatten geldige wiskunde voor parseMathText', () => {
  for (const text of collectStrings(board)) {
    assert.doesNotThrow(() => parseMathText(text), text)
  }
})

test('De les voldoet aan het lescontract van scripts/lesson-contract.mjs', async () => {
  await validateLessons([entryFor(ID)])
  assert.ok(existsSync(new URL(`lessen/${ID}/index.html`, ROOT_URL)))
  assert.ok(existsSync(new URL(`docs/lessen/${ID}.md`, ROOT_URL)))
  const html = readFileSync(new URL(`lessen/${ID}/index.html`, ROOT_URL), 'utf8')
  assert.match(html, /<title>STEM · ABC-lesbord<\/title>/)
  assert.match(html, /<script type="module" src="\/src\/abc\/main\.js"><\/script>/)
  const doc = readFileSync(new URL(`docs/lessen/${ID}.md`, ROOT_URL), 'utf8')
  for (const heading of [
    '## Benodigde middelen',
    '## A1 · Voorkennis',
    '## A2 · Presentatie',
    '## B1 · Leerlab',
    '## B2 · Verplichte opdrachten',
    '## B2 · Sneller klaar?',
    '## C1 · Exitticket',
    '## C2 · Doelen',
  ]) {
    assert.ok(doc.includes(heading), `ontbrekende sectie ${heading}`)
  }
})

test('Het geometry-lab van ruimtefiguren voldoet aan checkGeometryLab en gebruikt alleen solide figuren', () => {
  assert.equal(lab.type, 'geometry')
  assert.equal(lab.tasks.length, 6)
  assert.equal(new Set(lab.tasks.map(task => task.id)).size, 6)
  assert.doesNotThrow(() => checkGeometryLab(lab, 'ruimtefiguren.lab'))
  for (const task of lab.tasks) {
    assert.equal(task.figure.type, 'solid', task.id)
    assert.ok(SOLID_SHAPES.includes(task.figure.shape), task.id)
    assert.ok(task.figure.description.trim().length > 20, `${task.id}: beschrijving`)
    assert.ok(task.explanation.trim().length > 20, `${task.id}: uitleg`)
    assert.ok(task.hint.trim().length > 0, `${task.id}: hint`)
  }
  assert.deepEqual(lab.tasks.map(task => task.figure.shape),
    ['cuboid', 'cone', 'pyramid', 'cuboid', 'cube', 'cube'])
  assert.deepEqual(lab.tasks.map(task => task.kind),
    ['choice', 'choice', 'number', 'choice', 'choice', 'multi'])
})

test('De figuren en antwoorden van de zes labopgaven kloppen', () => {
  const [herkennenBalk, herkennenKegel, tellenPiramide, aanzichtBalk, kruisend, verlies] = lab.tasks

  // Opgave 1: balk herkennen; de beschrijving verklapt de naam niet.
  assert.equal(herkennenBalk.choices[herkennenBalk.answerIndex], 'Balk')
  assert.equal(herkennenBalk.answerIndex, 1)
  assert.equal(/\bbalk\b/i.test(herkennenBalk.figure.description), false)
  assert.match(herkennenBalk.figure.description, /zes rechthoekige vlakken die geen vierkant zijn/)

  // Opgave 2: kegel herkennen; de beschrijving verklapt de naam niet.
  assert.equal(herkennenKegel.choices[herkennenKegel.answerIndex], 'Kegel')
  assert.equal(herkennenKegel.answerIndex, 0)
  assert.equal(/\bkegel\b/i.test(herkennenKegel.figure.description), false)
  assert.match(herkennenKegel.figure.description, /cirkelvormig grondvlak en één top/)

  // Opgave 3: piramide met vierkant grondvlak: 4 grondribben + 4 opstaande ribben = 8.
  assert.deepEqual(tellenPiramide.figure.labels, ['T'])
  assert.equal(tellenPiramide.expected, '8')
  assert.equal(tellenPiramide.unit, 'ribben')
  assert.equal(checkGeometryNumber('8', tellenPiramide.expected).kind, 'correct')
  assert.equal(checkGeometryNumber('4 + 4', tellenPiramide.expected).kind, 'correct')
  assert.equal(checkGeometryNumber('4', tellenPiramide.expected).kind, 'incorrect')
  assert.equal(checkGeometryNumber('5', tellenPiramide.expected).kind, 'incorrect')
  assert.equal(checkGeometryNumber('', tellenPiramide.expected).kind, 'empty')
  assert.equal(checkGeometryNumber('8 ribben', tellenPiramide.expected).kind, 'invalid')

  // Opgave 4: bovenaanzicht van een balk 6 × 4 × 3 = rechthoek 6 cm bij 4 cm.
  assert.deepEqual(aanzichtBalk.figure.dimensions, { length: 6, width: 4, height: 3 })
  assert.equal(aanzichtBalk.answerIndex, 1)
  assert.equal(aanzichtBalk.choices[1], 'Een rechthoek van 6 cm bij 4 cm')
  assert.equal(aanzichtBalk.choices[0], 'Een rechthoek van 6 cm bij 3 cm')
  assert.equal(aanzichtBalk.choices[2], 'Een rechthoek van 4 cm bij 3 cm')

  // Opgave 5: in de kubus zijn BC en AE kruisend; BC ∥ AD, BC ∥ FG en BC snijdt BF in B.
  assert.deepEqual(kruisend.figure.labels, ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'])
  assert.equal(kruisend.choices[kruisend.answerIndex], 'BC en AE')
  assert.equal(kruisend.answerIndex, 2)
  assert.match(kruisend.figure.description, /ondervlak ABCD en bovenvlak EFGH/)
  assert.match(kruisend.figure.description, /A ligt onder E, B onder F, C onder G en D onder H/)

  // Opgave 6: keuzes 1, 2 en 3 zijn juist; 4 is fout (AB ∥ EF).
  assert.deepEqual(verlies.answerIndexes, [0, 1, 2])
  assert.equal(verlies.choices.length, 4)
  assert.match(verlies.choices[3], /AB en EF zijn kruisend/)
  assert.equal(checkMulti([0, 1, 2], verlies.answerIndexes, verlies.choices).kind, 'correct')
  assert.equal(checkMulti([2, 0, 1], verlies.answerIndexes, verlies.choices).kind, 'correct')
  assert.equal(checkMulti([0, 1], verlies.answerIndexes, verlies.choices).kind, 'incomplete')
  assert.equal(checkMulti([], verlies.answerIndexes, verlies.choices).kind, 'incomplete')
  assert.equal(checkMulti([0, 1, 2, 3], verlies.answerIndexes, verlies.choices).kind, 'incorrect')
  assert.equal(checkMulti([3], verlies.answerIndexes, verlies.choices).kind, 'incorrect')
})

test('De les dekt de zes ruimtefiguren en de verplichte leerplanelementen', () => {
  const all = collectStrings(board).join('\n').toLowerCase()
  for (const word of ['kubus', 'balk', 'piramide', 'bol', 'kegel', 'cilinder']) {
    assert.ok(all.includes(word), `ontbreekt: ${word}`)
  }
  for (const phrase of ['snijdend', 'evenwijdig', 'kruisend', 'verlies van informatie', 'symmetrie']) {
    assert.ok(all.includes(phrase), `ontbreekt: ${phrase}`)
  }
  // De vaste aantallen staan in de presentatie en in de opdrachten.
  for (const fact of ['6 vierkante vlakken', '12 ribben', '8 hoekpunten',
    '5 vlakken', '5 hoekpunten', '1 gebogen oppervlak', '3 vlakken']) {
    assert.ok(all.includes(fact.toLowerCase()), `ontbreekt: ${fact}`)
  }
})

test('Het exitticket is een nieuw geval met vier unieke keuzes en één juist antwoord', () => {
  assert.match(exit.prompt, /cilinder staat rechtop/)
  assert.match(exit.prompt, /diameter van het grondvlak is 8 cm/)
  assert.match(exit.prompt, /hoogte is 12 cm/)
  assert.equal(exit.options.length, 4)
  assert.equal(new Set(exit.options).size, 4)
  assert.equal(exit.answerIndex, 0)
  assert.match(exit.options[0], /Vooraanzicht: een rechthoek van 8 cm bij 12 cm/)
  assert.match(exit.options[0], /bovenaanzicht: een cirkel met diameter 8 cm/)
  assert.match(exit.options[1], /diameter 12 cm/)
  assert.match(exit.options[2], /driehoek/)
  assert.match(exit.options[3], /^Vooraanzicht: een cirkel/)
  assert.equal(exit.visualization, undefined)
})
