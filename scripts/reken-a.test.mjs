import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import test from 'node:test'
import { leerplandoelForLesson } from '../src/data/leerplandoelen.js'
import { checkArithmeticInput, evaluateArithmetic } from '../src/labs/arithmetic.js'
import { validateLessons } from './lesson-contract.mjs'

const root = new URL('../', import.meta.url)

const lessonIds = [
  'fenomenen-beschrijven',
  'vraagstukken-oplossen',
  'ict-berekenen-en-tekenen',
  'grootheden-en-eenheden',
  'breuk-decimaal-procent',
  'ggd-en-kgv',
  'handig-rekenen',
]

const labProblemIds = {
  'fenomenen-beschrijven': ['temperatuur', 'aankoop', 'snelheid'],
  'vraagstukken-oplossen': ['wisselgeld', 'gemiddelde-snelheid', 'tuin'],
  'ict-berekenen-en-tekenen': ['vermenigvuldigen', 'delen', 'haakjes'],
  'grootheden-en-eenheden': ['km-naar-m', 'm2-naar-dm2', 'l-naar-ml', 'g-naar-kg'],
  'breuk-decimaal-procent': ['breuk-naar-procent', 'decimaal-naar-procent', 'procent-naar-breuk', 'breuk-naar-decimaal'],
  'ggd-en-kgv': ['ggd-24-36', 'kgv-6-8', 'vereenvoudig-18-24', 'gelijknamig-2-3-en-3-4'],
  'handig-rekenen': ['hergroeperen-optellen', 'hergroeperen-vermenigvuldigen', 'distributiviteit', 'absolute-waarde'],
}

// Exacte verwachte waarden [teller, noemer] voor elke labopgave en elke stap.
const labExpectations = {
  'fenomenen-beschrijven': [
    { expression: [-7, 1], steps: [[5, 1], [-7, 1]] },
    { expression: [46, 1], steps: [[75, 2], [17, 2], [46, 1]] },
    { expression: [90, 1], steps: [[3, 2], [90, 1]] },
  ],
  'vraagstukken-oplossen': [
    { expression: [89, 20], steps: [[111, 20], [89, 20]] },
    { expression: [18, 1], steps: [[18, 1], [45, 1]] },
    { expression: [90, 1], steps: [[90, 1], [6, 1]] },
  ],
  'ict-berekenen-en-tekenen': [
    { expression: [25811, 25], steps: [[25811, 25], [1029, 1]] },
    { expression: [103, 2], steps: [[103, 2], [1236, 1]] },
    { expression: [13, 1], steps: [[13, 4], [13, 1]] },
  ],
  'grootheden-en-eenheden': [
    { expression: [3500, 1], steps: [[3500, 1], [7, 2]] },
    { expression: [250, 1], steps: [[250, 1], [25000, 1]] },
    { expression: [4500, 1], steps: [[4500, 1], [9, 2]] },
    { expression: [5, 2], steps: [[5, 2], [2500, 1]] },
  ],
  'breuk-decimaal-procent': [
    { expression: [3, 4], steps: [[75, 1]] },
    { expression: [7, 20], steps: [[35, 1]] },
    { expression: [1, 8], steps: [[1, 8], [1, 8]] },
    { expression: [2, 5], steps: [[2, 5], [2, 5]] },
  ],
  'ggd-en-kgv': [
    { expression: [12, 1], steps: [[12, 1], [12, 1]] },
    { expression: [24, 1], steps: [[48, 1], [24, 1]] },
    { expression: [3, 4], steps: [[3, 1], [4, 1], [3, 4]] },
    { expression: [8, 1], steps: [[4, 1], [8, 1], [9, 1]] },
  ],
  'handig-rekenen': [
    { expression: [148, 1], steps: [[100, 1], [148, 1]] },
    { expression: [700, 1], steps: [[100, 1], [700, 1]] },
    { expression: [140, 1], steps: [[20, 1], [140, 1]] },
    { expression: [17, 1], steps: [[5, 1], [12, 1], [17, 1]] },
  ],
}

const figureExpectations = {
  'fenomenen-beschrijven': { recall: [5, 1], exit: [45, 1] },
  'vraagstukken-oplossen': { recall: [111, 20], exit: [15, 2] },
  'ict-berekenen-en-tekenen': { recall: [126, 5], exit: [138, 1] },
  'grootheden-en-eenheden': { recall: [10000, 1], exit: [750, 1] },
  'breuk-decimaal-procent': { recall: [3, 4], exit: [7, 8] },
  'ggd-en-kgv': { recall: [5, 1], exit: null },
  'handig-rekenen': { recall: [148, 1], exit: [588, 1] },
}

const exitAnswers = {
  'fenomenen-beschrijven': { index: 1, option: '€ 45' },
  'vraagstukken-oplossen': { index: 2, option: '€ 7,50' },
  'ict-berekenen-en-tekenen': { index: 2, option: '138' },
  'grootheden-en-eenheden': { index: 1, option: '750 cm³' },
  'breuk-decimaal-procent': { index: 2, option: '87,5 %' },
  'ggd-en-kgv': { index: 2, option: '15' },
  'handig-rekenen': { index: 1, option: '588' },
}

function entryFor(id) {
  const lpd = leerplandoelForLesson(id)
  assert.ok(lpd, `${id} heeft een leerplandoel`)
  return {
    id,
    title: id,
    label: 'controle',
    subjectId: 'wiskunde',
    classIds: ['demoklas'],
    lpd: lpd.id,
    path: `lessen/${id}/`,
    load: async () => import(new URL(`../src/lessons/${id}.js`, import.meta.url).href),
  }
}

function valueOf(expression) {
  const result = evaluateArithmetic(expression)
  assert.equal(result.kind, 'value', `${JSON.stringify(expression)}: ${result.message ?? result.kind}`)
  return result.value
}

test('De zeven rekentlessen (reeks A) voldoen aan het lescontract en de ABC-structuur', async () => {
  for (const id of lessonIds) {
    const entry = entryFor(id)
    await validateLessons([entry])
    const { board } = await entry.load()
    assert.equal(board.subject, 'Wiskunde')
    assert.match(board.title, /\?$/, `${id}: de titel is een vraagzin`)
    assert.equal(board.objectives.length, 3)
    assert.ok(board.objectives.every(goal => goal.prefix.startsWith('Ik kan ') && goal.verb && goal.suffix))
    const cards = board.phases.flatMap(phase => phase.cards)
    assert.deepEqual(cards.map(card => card.id), ['aflezen', 'uitleg', 'lab', 'schrift', 'exit', 'terugblik'])
    assert.deepEqual(cards.map(card => card.kind), ['recall', 'presentation', 'lab', 'paper', 'exit', 'reflection'])

    const [recall, presentation, labCard, paper, exit] = cards
    assert.equal(recall.thinkSeconds, 40)
    assert.equal(recall.questions.length, 2)
    assert.equal(recall.questions[0].visualization.type, 'arithmetic')
    assert.equal(recall.questions[1].visualization, undefined)

    assert.equal(presentation.slides[0].layout, 'title')
    assert.ok(presentation.slides.some(slide => slide.layout === 'predict' && slide.question && slide.revealText))
    const solvers = presentation.slides.filter(slide => slide.layout === 'equation-solver')
    assert.ok(solvers.length >= 1)
    assert.ok(solvers.every(slide => slide.steps.length <= 4
      && slide.steps.every(step => step.formula.startsWith('\\(') && step.formula.endsWith('\\)'))))

    assert.equal(labCard.lab.type, 'arithmetic')
    assert.deepEqual(labCard.lab.problems.map(problem => problem.id), labProblemIds[id])
    assert.ok(labCard.lab.problems.every(problem => problem.steps.length >= 1 && problem.steps.length <= 4))

    assert.equal(paper.instructions.length, 6)
    assert.equal(paper.extraInstructions.length, 1)
    assert.ok(paper.instructions.some(text => /Foutenanalyse/i.test(text)), `${id}: foutenanalyse in B2`)
    assert.ok(paper.extraInstructions.every(text => !/^Extra:/i.test(text)))

    assert.equal(exit.options.length, 4)
    assert.equal(new Set(exit.options).size, 4)
    assert.ok(exit.answerIndex >= 0 && exit.answerIndex < 4)

    assert.ok(existsSync(new URL(`lessen/${id}/index.html`, root)))
    assert.ok(existsSync(new URL(`docs/lessen/${id}.md`, root)))
  }
})

test('Elke labberekening geeft de bedoelde exacte waarde', async () => {
  for (const id of lessonIds) {
    const { board } = await entryFor(id).load()
    const lab = board.phases[1].cards.find(card => card.kind === 'lab').lab
    const actual = lab.problems.map(problem => ({
      expression: valueOf(problem.expression),
      steps: problem.steps.map(step => valueOf(step.expected)),
    }))
    assert.deepEqual(actual, labExpectations[id], id)
  }
})

test('Het lab aanvaardt de juiste invoer, weigert een typische fout en meldt lege invoer', async () => {
  for (const id of lessonIds) {
    const { board } = await entryFor(id).load()
    const lab = board.phases[1].cards.find(card => card.kind === 'lab').lab
    for (const problem of lab.problems) {
      for (const step of problem.steps) {
        assert.equal(checkArithmeticInput(step.expected, step.expected).kind, 'correct')
        assert.equal(checkArithmeticInput('0', step.expected).kind, 'incorrect')
        assert.equal(checkArithmeticInput('', step.expected).kind, 'empty')
        assert.equal(checkArithmeticInput('abc', step.expected).kind, 'invalid')
      }
    }
  }
})

test('De figuren bij A1 en C1 rekenen exact en het exitticket heeft het juiste antwoord', async () => {
  for (const id of lessonIds) {
    const { board } = await entryFor(id).load()
    const cards = board.phases.flatMap(phase => phase.cards)
    const recall = cards.find(card => card.kind === 'recall')
    const exit = cards.find(card => card.kind === 'exit')

    assert.deepEqual(valueOf(recall.questions[0].visualization.expression), figureExpectations[id].recall, id)
    if (figureExpectations[id].exit === null) {
      assert.equal(exit.visualization, undefined, id)
    } else {
      assert.equal(exit.visualization.type, 'arithmetic')
      assert.deepEqual(valueOf(exit.visualization.expression), figureExpectations[id].exit, id)
    }

    assert.equal(exit.answerIndex, exitAnswers[id].index, id)
    assert.equal(exit.options[exit.answerIndex], exitAnswers[id].option, id)
  }
})

test('De ICT-les heeft de toolbox-links en de lessen bevatten de verplichte docs-onderdelen', async () => {
  const { board } = await entryFor('ict-berekenen-en-tekenen').load()
  assert.equal(board.tools.geogebra.link.href, 'https://www.geogebra.org/graphing')
  assert.equal(board.tools.desmos.link.href, 'https://www.desmos.com/calculator')
  assert.equal(board.tools.rekenmachine.link.href, 'https://www.geogebra.org/scientific')

  const headings = [
    '## Benodigde middelen',
    '## A1 · Voorkennis',
    '## A2 · Presentatie',
    '## B1 · Leerlab',
    '## B2 · Verplichte opdrachten',
    '## B2 · Sneller klaar?',
    '## C1 · Exitticket',
    '## C2 · Doelen',
  ]
  for (const id of lessonIds) {
    const text = readFileSync(new URL(`docs/lessen/${id}.md`, root), 'utf8')
    assert.match(text, /^# \S/)
    assert.match(text, /Leerplandoel: LPD \d+ · /)
    for (const heading of headings) assert.ok(text.includes(heading), `${id}: ${heading}`)
  }
})

test('Elke lessenpagina is de vaste ABC-ingang', () => {
  const template = `<!doctype html>
<html lang="nl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>STEM · ABC-lesbord</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="/src/abc/main.js"></script>
</body>
</html>
`
  for (const id of lessonIds) {
    assert.equal(readFileSync(new URL(`lessen/${id}/index.html`, root), 'utf8'), template, id)
  }
})
