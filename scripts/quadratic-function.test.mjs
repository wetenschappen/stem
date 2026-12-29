import assert from 'node:assert/strict'
import test from 'node:test'
import { lessons } from '../src/data/catalog.js'
import { quadraticFormula, quadraticObservation, quadraticTrials, quadraticValue } from '../src/labs/quadratic-function.js'
import { validateLessons } from './lesson-contract.mjs'

const entry = lessons.find(lesson => lesson.id === 'kwadratische-functies')

async function lessonData() {
  const { board } = await entry.load()
  const cards = board.phases.flatMap(phase => phase.cards)
  return {
    board,
    cards,
    recall: cards.find(card => card.kind === 'recall'),
    slides: cards.find(card => card.kind === 'presentation').slides,
    lab: cards.find(card => card.kind === 'lab'),
    paper: cards.find(card => card.kind === 'paper'),
    exit: cards.find(card => card.kind === 'exit'),
  }
}

test('De topcoördinaten en symmetrie veranderen niet met a; bij nul is de grafiek constant', () => {
  for (const a of [-2, -1, -0.5, 0, 0.5, 1, 2]) {
    assert.equal(quadraticValue(a, 1, -2, 1), -2)
    assert.equal(quadraticValue(a, 1, -2, 0), quadraticValue(a, 1, -2, 2))
    assert.equal(quadraticValue(a, 1, -2, 2) + 2, a)
  }
  assert.equal(quadraticValue(0, 1, -2, 6), -2)
  assert.equal(quadraticObservation(0), 'Horizontale rechte, geen parabool.')
  assert.equal(quadraticObservation(-1), 'Bergparabool, even breed.')
  assert.equal(quadraticObservation(-2), 'Bergparabool, smaller.')
  assert.equal(quadraticObservation(0.5), 'Dalparabool, breder.')
})

test('De topvorm gebruikt een Nederlandse decimale komma en vereenvoudigt 0 en ±1', () => {
  assert.equal(quadraticFormula(0, 1, -2), 'f(x)=-2')
  assert.equal(quadraticFormula(-0.5, 1, -2), 'f(x)=-0{,}5(x-1)^2-2')
  assert.equal(quadraticFormula(-1, -1, -2), 'f(x)=-(x+1)^2-2')
  assert.equal(quadraticFormula(1, 0, 0), 'f(x)=x^2')
  assert.equal(quadraticFormula(2, 1, 3), 'f(x)=2(x-1)^2+3')
})

test('De figuurbeschrijvingen geven de af te lezen top en de conclusies niet weg', async () => {
  const { recall, slides, exit } = await lessonData()
  const a1 = recall.questions[0]
  assert.match(a1.visualization.description, /top is aangeduid met T/)
  assert.doesNotMatch(a1.visualization.description, /T\(1; −2\)|één eenheid rechts|twee eenheden onder|−2/)
  const figureSlides = slides.filter(slide => slide.layout === 'quadratic-figure')
  assert.equal(figureSlides.length, 2)
  for (const slide of figureSlides) {
    assert.match(slide.figure.description, /top T\(1; −2\)/)
    assert.doesNotMatch(slide.figure.description, /Bergparabool|Dalparabool|smaller|breder|even breed/)
  }
  assert.match(exit.visualization.description, /top T\(−1; −1\)/)
  assert.match(exit.visualization.description, /y = −3/)
  assert.match(exit.visualization.description, /y = −2/)
  assert.doesNotMatch(exit.visualization.description, /Bergparabool|Dalparabool|smaller|breder|even breed|twee eenheden lager|één eenheid lager/)
})

test('Elk doel heeft concreet leerlingwerk in B of C', async () => {
  const { board, lab, paper, exit } = await lessonData()
  assert.equal(board.objectives.length, 3)
  assert.equal(lab.lab.type, 'quadratic-function')
  assert.deepEqual(quadraticTrials.map(trial => trial.id), ['richting', 'breedte'])
  assert.ok(quadraticTrials.some(trial => /omhoog|omlaag/i.test(trial.choices.join(' '))), 'openingsrichting voorspellen')
  assert.ok(quadraticTrials.some(trial => /smaller|breder/i.test(trial.choices.join(' '))), 'breedte vergelijken')
  assert.ok(paper.instructions.some(line => /waarom de top op dezelfde plaats blijft/.test(line)), 'top verklaren')
  assert.ok(paper.instructions.some(line => /Welke parabool is smaller/.test(line)), 'breedte')
  assert.match(exit.prompt, /opent/)
  assert.match(exit.prompt, /breed/)
  assert.equal(exit.options[exit.answerIndex], 'Bergparabool, smaller.')
})

test('Lescontrole bewaakt zichtbare toppen, coëfficiënten en onderscheid tussen twee krommen', async () => {
  await validateLessons([entry])
  for (const [change, error] of [
    [({ lab }) => { lab.q = -4 }, /lab\.q.*tekenruimte/],
    [({ lab }) => { lab.domain = [-9, 9] }, /breedte-hoogteverhouding/],
    [({ exit }) => { exit.visualization.reference = -2 }, /reference.*valt samen/],
    [({ slide }) => { slide.figure.a = -2.25 }, /figure\.a.*0,5/],
  ]) {
    const { board } = await entry.load()
    const data = { board: structuredClone(board) }
    const cards = data.board.phases.flatMap(phase => phase.cards)
    change({ lab: cards.find(card => card.kind === 'lab').lab, slide: cards.find(card => card.kind === 'presentation').slides[1], exit: cards.find(card => card.kind === 'exit') })
    await assert.rejects(validateLessons([{ ...entry, load: async () => data }]), error)
  }
})
