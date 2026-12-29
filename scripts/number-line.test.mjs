import assert from 'node:assert/strict'
import test from 'node:test'
import { lessons } from '../src/data/catalog.js'
import { clampTick, lineTicks, relation, tickAt, tickPosition } from '../src/labs/number-line.js'
import { fraction, numberLatex } from '../src/guided/rational.js'
import { validateLessons } from './lesson-contract.mjs'

const entry = lessons.find(lesson => lesson.id === 'getallenas')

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

test('Streepjes zijn gelijk verdeeld en wijzen bij klikken terug naar dezelfde exacte breuk', () => {
  for (const [domain, divisions] of [[[-2, 2], 4], [[-1, 1], 3], [[-3, 3], 1], [[-3, 1], 2]]) {
    const ticks = lineTicks(domain, divisions)
    assert.equal(ticks.length, (domain[1] - domain[0]) * divisions + 1)
    assert.equal(tickAt(-0.2, domain, divisions), ticks[0])
    assert.equal(tickAt(1.2, domain, divisions), ticks.at(-1))
    for (const tick of ticks) assert.equal(tickAt(tickPosition(tick, domain, divisions), domain, divisions), tick)
  }
  assert.equal(clampTick(-0.25, [-2, 2], 4), 0)
  assert.equal(numberLatex(fraction(-2, 4)), String.raw`-\frac{1}{2}`)
  assert.equal(numberLatex(fraction(-2, 3)), String.raw`-\frac{2}{3}`)
  assert.equal(relation(-2, -3), '>')
  assert.equal(relation(-3, -2), '<')
})

test('De figuurbeschrijvingen geven de af te lezen waarde niet weg', async () => {
  const { recall, slides, exit } = await lessonData()
  const a1 = recall.questions[0].visualization.description
  assert.match(a1, /Getallenas van −3 tot 3/)
  assert.match(a1, /P staat links van nul/)
  assert.doesNotMatch(a1, /−2|twee streepjes|twee eenheden/)
  const breuk = slides.find(slide => slide.layout === 'number-line' && /breuk/i.test(slide.title)).figure.description
  assert.match(breuk, /vier gelijke stukken per eenheid/)
  assert.doesNotMatch(breuk, /−\\frac\{3\}\{4\}|−3\/4|drie kleine streepjes|drie stukjes/)
  assert.match(exit.visualization.description, /drie gelijke stukken per eenheid/)
  assert.doesNotMatch(exit.visualization.description, /−2\/3|−\\frac\{2\}\{3\}|twee kleine streepjes|twee streepjes/)
})

test('Elk doel heeft concreet leerlingwerk in B of C', async () => {
  const { board, lab, paper, exit } = await lessonData()
  assert.equal(board.objectives.length, 3)
  assert.match(exit.prompt, /Welk getal hoort bij Q/)
  assert.ok(lab.lab.tasks.some(task => task.kind === 'place' && task.divisions === 4 && task.target === -3),
    'breuken plaatsen in het lab')
  assert.ok(lab.lab.tasks.some(task => task.kind === 'compare'), 'twee getallen vergelijken in het lab')
  assert.ok(paper.instructions.some(line => /Plaats/.test(line) && /-\\frac\{5\}\{4\}/.test(line)))
  assert.ok(paper.instructions.some(line => /Zet.*<.*>.*tussen/.test(line)))
})

test('Lescontrole bewaakt plaatsbare doelen, afstanden tussen letters en vaste assen', async () => {
  await validateLessons([entry])
  for (const [change, error] of [
    [({ tasks }) => { tasks[0].target = -4 }, /tasks\[0\]\.target/],
    [({ tasks }) => { tasks[0].target = 0 }, /staat al op het antwoord/],
    [({ tasks }) => { tasks[1].divisions = 5 }, /tasks\[1\]\.divisions/],
    [({ tasks }) => { tasks[2].a = tasks[2].b }, /afstand tussen de puntletters/],
    [({ exit }) => { exit.visualization.cursor = -1 }, /visualization\.cursor/],
    [({ slide }) => { slide.figure.marks[0].tick = 1.5 }, /figure\.marks\[0\]\.tick/],
  ]) {
    const { board } = await entry.load()
    const data = { board: structuredClone(board) }
    const cards = data.board.phases.flatMap(phase => phase.cards)
    change({ tasks: cards.find(card => card.kind === 'lab').lab.tasks, slide: cards.find(card => card.kind === 'presentation').slides[1], exit: cards.find(card => card.kind === 'exit') })
    await assert.rejects(validateLessons([{ ...entry, load: async () => data }]), error)
  }
})
