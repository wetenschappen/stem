import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import test from 'node:test'
import { leerplandoelForLesson } from '../src/data/leerplandoelen.js'
import { parseMathText } from '../src/guided/math.js'
import { evaluateArithmetic } from '../src/labs/arithmetic.js'
import { validateLessons } from './lesson-contract.mjs'

// Reeks C1: zeven lessen over rekenen en algebra met het bestaande `arithmetic`-lab.
const LESSON_IDS = [
  'getalwaarde-berekenen',
  'fenomenen-beschrijven-2e-graad',
  'vraagstukken-oplossen-2e-graad',
  'ict-berekenen-en-tekenen-2e-graad',
  'reele-getallen-ordenen',
  'rekenen-met-reele-getallen',
  'schaalverandering',
]

// De gedeelde lescontrole (scripts/lesson-contract.mjs) laat momenteel alleen
// ASCII-tekens toe in entry.path (`/^lessen\/[a-z0-9-]+\/$/`). Voor de lessen
// met `ë` in de naam controleren we de inhoud met een ASCII-controlepad; de
// echte bestanden en paden worden hieronder apart gecontroleerd.
const CONTRACT_PATH_OVERRIDES = {
  'reele-getallen-ordenen': 'lessen/reele-getallen-ordenen/',
  'rekenen-met-reele-getallen': 'lessen/rekenen-met-reele-getallen/',
}

// Elke uitdrukking die in een lab of in een A1/C1-illustratie voorkomt, met de
// exacte waarde [teller, noemer] die src/labs/arithmetic.js moet teruggeven.
const EXPRESSION_VALUES = {
  // 1. getalwaarde-berekenen
  '2 + 3 * 4': [14, 1],
  '2 * (-3)^2 + 3 * (-3) - 1': [8, 1],
  '3 * (-2)^2 - 2 * (-2) + 1': [17, 1],
  '(-2)^2': [4, 1],
  '3 * 4': [12, 1],
  '3 * 4 - 2 * (-2) + 1': [17, 1],
  '2 * 4 + 3 * (-5)': [-7, 1],
  '2 * 4': [8, 1],
  '3 * (-5)': [-15, 1],
  '7 * 3,5': [49, 2],
  '3^2 + 2 * 3 + 1': [16, 1],
  '(3 + 1)^2': [16, 1],

  // 2. fenomenen-beschrijven-2e-graad
  '6 * 4 + 15': [39, 1],
  '-0.5 * 4^2 + 4 * 4': [8, 1],
  '2 * 8 + 3': [19, 1],
  '2 * 8': [16, 1],
  '60 / 12': [5, 1],
  '12 * 5': [60, 1],
  '20 * 3 - 5 * 3^2': [15, 1],
  '3^2': [9, 1],
  '20 * 3': [60, 1],
  '240 / 3': [80, 1],
  '80 * 3': [240, 1],

  // 3. vraagstukken-oplossen-2e-graad
  '2 * (8 + 5)': [26, 1],
  '(50 - 2 * 16) / 2': [9, 1],
  '(34 - 2 * 10) / 2': [7, 1],
  '2 * 10': [20, 1],
  '34 - 2 * 10': [14, 1],
  '5^2': [25, 1],
  '3 * 5 + 10': [25, 1],
  '5^2 - (3 * 5 + 10)': [0, 1],
  '800 * 1.02^2': [20808, 25],
  '0.02 * 800': [16, 1],
  '800 * 1.02': [816, 1],
  '375 / (150 / 2)': [5, 1],
  '150 / 2': [75, 1],
  '375 / 75': [5, 1],

  // 4. ict-berekenen-en-tekenen-2e-graad
  '2 * 3 + 1': [7, 1],
  '3^2 + 2 * 3 - 5': [10, 1],
  '3^2 - 2 * 3': [3, 1],
  '2 * 3': [6, 1],
  '2 * (-2) + 1': [-3, 1],
  '2 * (-2)': [-4, 1],
  '3 * 2 - 4': [2, 1],
  '3 * 2': [6, 1],
  '12,5% * 240': [30, 1],
  '240 / 100': [12, 5],

  // 5. reele-getallen-ordenen
  '22/7': [22, 7],
  '1.4^2': [49, 25],
  '1.5^2': [9, 4],
  '6^2': [36, 1],
  '7^2': [49, 1],
  '8^2': [64, 1],
  '4^2': [16, 1],
  '5': [5, 1],
  '8': [8, 1],
  '-4': [-4, 1],

  // 6. rekenen-met-reele-getallen
  '2^3': [8, 1],
  'sqrt(9/25) * sqrt(100)': [6, 1],
  'sqrt(4) * sqrt(9)': [6, 1],
  'sqrt(4)': [2, 1],
  'sqrt(9)': [3, 1],
  'sqrt(144) / sqrt(4)': [6, 1],
  'sqrt(144)': [12, 1],
  'sqrt(9/16) + sqrt(1/16)': [1, 1],
  'sqrt(9/16)': [3, 4],
  'sqrt(1/16)': [1, 4],
  '2^3 * sqrt(25)': [40, 1],
  'sqrt(25)': [5, 1],

  // 7. schaalverandering
  '2.5^2': [25, 4],
  '12^2': [144, 1],
  '4 * 3': [12, 1],
  '4^2 * 3^2': [144, 1],
  '5 * 2.5': [25, 2],
  '3 * 2.5': [15, 2],
  '(5 * 2.5) * (3 * 2.5)': [375, 4],
  'sqrt(9)': [3, 1],
  '3^3': [27, 1],
  '8 * 2^3': [64, 1],
}

// Bijkomende berekeningen uit A2, B2 en de controles van de uitwerkingen.
const EXTRA_VALUES = {
  // getalwaarde-berekenen
  '4 * 5 - 7': [13, 1],
  '4 * (-2) - 7': [-15, 1],
  '(-4)^2 - 3 * (-4)': [28, 1],
  '4 * 2.5 * 3': [30, 1],
  '3 * (-2)^2': [12, 1],
  '(3 + (-5))^2': [4, 1],
  '3^2 + (-5)^2': [34, 1],
  '2.5^2': [25, 4],
  '4 * 2.5': [10, 1],
  '4 * 4': [16, 1],
  '(-3)^2': [9, 1],
  '-3^2': [-9, 1],
  '3 * (-2) + 1': [-5, 1],
  '2 * (-4) + 3 * 3': [1, 1],
  '2 * 3 * (-5)': [-30, 1],
  '4 / 2.5': [8, 5],
  '1.6^2': [64, 25],
  '6.25 * 2.56': [16, 1],
  '18 + 9 - 1': [26, 1],
  '-18 - 9 - 1': [-28, 1],
  '18 - 9 + 1': [10, 1],

  // fenomenen-beschrijven-2e-graad
  '-sqrt(4)': [-2, 1],
  '-0.5': [-1, 2],
  'sqrt(16)': [4, 1],
  '-sqrt(25)': [-5, 1],
  '-sqrt(16)': [-4, 1],
  'sqrt(1)': [1, 1],
  'sqrt((-5)^2)': [5, 1],
  '2^-3': [1, 8],
  '10^-2': [1, 100],
  '3.45 * 10^6': [3450000, 1],
  '7.2 * 10^-5': [9, 125000],
  '4.5 * 10^6': [4500000, 1],
  '3.2 * 10^-4': [1, 3125],
  '7.2 * 10^4': [72000, 1],
  '1.5 * 10^-3': [3, 2000],
  '6.4^2': [1024, 25],
  '6.5^2': [169, 4],
  '3 * 10': [30, 1],
  '2 * 10 + 3': [23, 1],
  '2 * 20 + 3': [43, 1],
  '2 * 100 + 3': [203, 1],
  '1.5 * 10 + 4': [19, 1],
  '1.5 * 14 + 4': [25, 1],
  '72 / 9': [8, 1],
  '72 / 12': [6, 1],
  '72 / 18': [4, 1],
  '45 - 5 * 2^2': [25, 1],
  '45 - 5 * 3^2': [0, 1],
  '18 * 1.04': [468, 25],
  '3 * 2 + 5': [11, 1],
  '3 * 4 + 5': [17, 1],
  '5 * 10 + 25': [75, 1],
  '3 * 10 + 45': [75, 1],
  '0.01 * 40^2': [16, 1],
  '0.01 * 60^2': [36, 1],
  '0.01 * 80^2': [64, 1],
  '24 / 6': [4, 1],
  '24 / 8': [3, 1],
  '(25 - 3) / 2': [11, 1],
  '0.04 * 18': [18, 25],
  '2 * 11': [22, 1],
  '5 * 6 + 25': [55, 1],
  '3 * 6 + 45': [63, 1],
  '5 * 12 + 25': [85, 1],
  '3 * 12 + 45': [81, 1],
  '64 / 16': [4, 1],

  // vraagstukken-oplossen-2e-graad
  '2 * (15 + 8)': [46, 1],
  '12 * 8 / 2': [48, 1],
  '20 + 21': [41, 1],
  '6 * 5': [30, 1],
  '20 + 2 * 5': [30, 1],
  '6 * 6': [36, 1],
  '20 + 2 * 6': [32, 1],
  '1200 * 1.015': [1218, 1],
  '1200 * 1.015^2': [123627, 100],
  '2 * 9 + 5': [23, 1],
  '3 * 9 - 4': [23, 1],
  '40 + 20': [60, 1],
  '10 + 20': [30, 1],
  '2 * 30': [60, 1],
  '2 * (16 + 9)': [50, 1],
  '8 * 5': [40, 1],
  '3 * 5 + 4': [19, 1],
  '2 * (9 + 6)': [30, 1],
  '2 * (12 + 8)': [40, 1],
  '24 + 16': [40, 1],
  '10 * 8 + 6 * 10': [140, 1],
  '2 * 1 + 5': [7, 1],
  '3 * 1 - 4': [-1, 1],
  '50 - 2 * 16': [18, 1],
  '34 / 2': [17, 1],
  '50 - 16': [34, 1],

  // ict-berekenen-en-tekenen-2e-graad
  '(-3)^2 - 4': [5, 1],
  '(-2)^2 - 4': [0, 1],
  '(-1)^2 - 4': [-3, 1],
  '0^2 - 4': [-4, 1],
  '1^2 - 4': [-3, 1],
  '2^2 - 4': [0, 1],
  '3^2 - 4': [5, 1],
  '-0 + 4': [4, 1],
  '-4 + 4': [0, 1],
  '3 * 0 - 5': [-5, 1],
  '3 * 1 - 5': [-2, 1],
  '3 * 2 - 5': [1, 1],
  '3 * 3 - 5': [4, 1],
  '3 * 4 - 5': [7, 1],
  '7.5% * 1250': [375, 4],
  '(-1)^2': [1, 1],
  '-1 + 2': [1, 1],
  '2^2': [4, 1],
  '2 + 2': [4, 1],
  '2^4 + 1': [17, 1],
  '2 * 4 + 1': [9, 1],
  '2^3 + 1': [9, 1],
  '1 * 9': [9, 1],
  '3 * 7': [21, 1],
  '4 * 6': [24, 1],
  '5 * 5': [25, 1],
  '6 * 4': [24, 1],
  '7 * 3': [21, 1],
  '8 * 2': [16, 1],
  '9 * 1': [9, 1],
  '2 * (-1) + 1': [-1, 1],
  '2 * 0 + 1': [1, 1],
  '2 * 1 + 1': [3, 1],
  '2 * 2 + 1': [5, 1],
  '2 * 5 + 1': [11, 1],
  '-1 / 2': [-1, 2],
  '5 + 7': [12, 1],
  '12 / 3': [4, 1],
  '0.1 * 1250': [125, 1],
  '0.025 * 1250': [125, 4],
  '125 - 31.25': [375, 4],
  '9 - 5': [4, 1],
  '9 + 6 + 5': [20, 1],
  '9 - 6 - 5': [-2, 1],
  '1/2': [1, 2],

  // reele-getallen-ordenen
  '12^2': [144, 1],
  '13^2': [169, 1],
  '14^2': [196, 1],
  '1/3': [1, 3],
  '2.6^2': [169, 25],
  '2.7^2': [729, 100],
  '(-5)^2': [25, 1],
  '(-4)^2': [16, 1],
  '7/3': [7, 3],
  '-sqrt(9)': [-3, 1],
  'sqrt(1/4)': [1, 2],
  '-2.5': [-5, 2],

  // rekenen-met-reele-getallen
  '(2^3)^2': [64, 1],
  '2^6': [64, 1],
  'sqrt(36)': [6, 1],
  'sqrt(9) + sqrt(16)': [7, 1],
  'sqrt(9 + 16)': [5, 1],
  'sqrt(36) / sqrt(9)': [2, 1],
  'sqrt(100) * sqrt(4)': [20, 1],
  'sqrt(3^2)': [3, 1],
  'sqrt((-7)^2)': [7, 1],
  '3^-2': [1, 9],
  '(-2)^3': [-8, 1],
  '(2/3)^2': [4, 9],
  '10^0': [1, 1],
  'sqrt(2 * 2)': [2, 1],

  // schaalverandering
  '8 * 5': [40, 1],
  '32 * 20': [640, 1],
  '40 * 16': [640, 1],
  '6 * 3^2': [54, 1],
  '6 * 6^2': [216, 1],
  '54 * 4': [216, 1],
  '27 * 8': [216, 1],
  '1200 / 50': [24, 1],
  '800 / 50': [16, 1],
  '600 / 50': [12, 1],
  '2 * (4 * 3 + 3 * 2 + 2 * 4)': [52, 1],
  '2 * (8 * 6 + 6 * 4 + 4 * 8)': [208, 1],
  '4 * 52': [208, 1],
  '15 * 2.5^2': [375, 4],
  '2.5^3': [125, 8],
  '-2 * 3': [-6, 1],
  '3 * 3': [9, 1],
  '6^3': [216, 1],
  '3^3 * 8': [216, 1],
  '20 * 30': [600, 1],
  '4 * 150': [600, 1],
  '2^2 * 150': [600, 1],
  '10 * 15': [150, 1],
  '10 * 2': [20, 1],
  '15 * 2': [30, 1],
  '8 * 4': [32, 1],
  '5 * 4': [20, 1],
  '6 * 8^2': [384, 1],
  '6 * 2^2': [24, 1],
  '24 * 4^2': [384, 1],
  '8^3': [512, 1],
  '8 * 4^3': [512, 1],
  '2 * 4': [8, 1],
  '1^3': [1, 1],
  '8 * 6 * 4': [192, 1],
  '8 * 24': [192, 1],
  '6 * 6^2': [216, 1],
  '54 * 4': [216, 1],
  '27 * 8': [216, 1],
  '12.5^2': [625, 4],
  '6.25 * 25': [625, 4],
}

const lessonUrl = id => new URL(`../src/lessons/${id}.js`, import.meta.url).href
const loadBoard = async id => (await import(lessonUrl(id))).board

function entryFor(id) {
  return {
    id,
    title: id,
    label: 'controle',
    subjectId: 'wiskunde',
    classIds: ['demoklas'],
    lpd: leerplandoelForLesson(id)?.id,
    path: CONTRACT_PATH_OVERRIDES[id] ?? `lessen/${id}/`,
    load: async () => import(lessonUrl(id)),
  }
}

const cardsOf = board => board.phases.flatMap(phase => phase.cards)
const cardOf = (board, kind) => cardsOf(board).find(card => card.kind === kind)

function valueOf(expression) {
  const result = evaluateArithmetic(expression)
  assert.equal(result.kind, 'value', `${JSON.stringify(expression)}: ${result.message ?? result.kind}`)
  return result.value
}

test('Elke les bestemd voor een bestaand leerplandoel', () => {
  for (const id of LESSON_IDS) {
    const lpd = leerplandoelForLesson(id)
    assert.ok(lpd, `geen leerplandoel voor ${id}`)
    assert.ok(lpd.plan === 'I-Wis-a' || lpd.plan === "II-WisS''-d")
  }
})

test('De zeven rekenlessen voldoen aan de inhoudelijke structuur', async () => {
  for (const id of LESSON_IDS) {
    const board = await loadBoard(id)
    assert.equal(board.subject, 'Wiskunde')
    assert.match(board.title, /\?$/, `${id}: de titel is een vraagzin`)
    assert.equal(board.objectives.length, 3)
    for (const goal of board.objectives) {
      assert.match(goal.prefix, /^Ik kan /)
      assert.ok(goal.verb.trim().length > 0)
      assert.ok(goal.suffix.trim().length > 0)
    }

    const recall = cardOf(board, 'recall')
    assert.ok(recall?.questions, `${id}: A1 heeft vragen`)
    assert.equal(recall.thinkSeconds, 40)
    assert.equal(recall.questions.length, 2)
    assert.ok(recall.questions[0].visualization, `${id}: de eerste vraag heeft een figuur`)
    assert.equal(recall.questions[0].visualization.type, 'arithmetic')
    assert.equal(recall.questions[1].visualization, undefined, `${id}: de tweede vraag heeft geen figuur`)
    for (const question of recall.questions) {
      assert.ok(question.id && question.prompt && question.answer)
      assert.equal(question.options, undefined)
    }

    const slides = cardOf(board, 'presentation').slides
    assert.equal(slides[0].layout, 'title')
    assert.ok(slides[0].title && slides[0].subtitle)
    const predict = slides.filter(slide => slide.layout === 'predict')
    assert.ok(predict.length >= 1 && predict.every(slide => slide.question && slide.revealText))
    const solvers = slides.filter(slide => slide.layout === 'equation-solver')
    assert.ok(solvers.length >= 1, `${id}: A2 heeft een uitgewerkt voorbeeld`)
    for (const solver of solvers) {
      assert.ok(solver.steps.length >= 2 && solver.steps.length <= 4)
      for (const step of solver.steps) {
        assert.ok(step.formula.startsWith('\\(') && step.formula.endsWith('\\)'))
      }
    }

    const lab = cardOf(board, 'lab')
    assert.equal(lab.lab.type, 'arithmetic')
    assert.ok(lab.lab.problems.length >= 3 && lab.lab.problems.length <= 4)
    for (const problem of lab.lab.problems) {
      assert.ok(problem.id && problem.expression)
      assert.ok(problem.steps.length >= 1 && problem.steps.length <= 4)
      for (const step of problem.steps) {
        assert.ok(step.prompt && step.expected)
      }
    }

    const paper = cardOf(board, 'paper')
    assert.equal(paper.instructions.length, 6)
    assert.equal(paper.extraInstructions.length, 1)
    assert.ok(paper.instructions.some(text => /Foutenanalyse/i.test(text)), `${id}: B2 bevat een foutenanalyse`)
    assert.ok(paper.instructions.every(text => !/^Extra:/i.test(text)))

    const exit = cardOf(board, 'exit')
    assert.equal(exit.options.length, 4)
    assert.equal(new Set(exit.options).size, 4)
    assert.ok(Number.isInteger(exit.answerIndex) && exit.answerIndex >= 0 && exit.answerIndex < 4)

    const reflection = cardOf(board, 'reflection')
    assert.deepEqual(reflection, { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' })
    assert.deepEqual(cardsOf(board).map(card => card.id), ['aflezen', 'uitleg', 'lab', 'schrift', 'exit', 'terugblik'])
  }
})

test('Elke les heeft de vereiste kopcommentaar, pagina en leerkrachtnotities', () => {
  for (const id of LESSON_IDS) {
    const source = readFileSync(new URL(`../src/lessons/${id}.js`, import.meta.url), 'utf8')
    assert.match(source,
      /^\/\/ Wiskunde [^\n]+ · (?:I-Wis-a|II-WisS''-d) LPD \d+ \([^)\n]+\)\.\n\/\/ Alle voorbeelden, opdrachten en figuren zijn eigen materiaal\.\n/)
    assert.ok(existsSync(new URL(`../lessen/${id}/index.html`, import.meta.url)), `${id}: lessen/${id}/index.html ontbreekt`)
    const html = readFileSync(new URL(`../lessen/${id}/index.html`, import.meta.url), 'utf8')
    assert.match(html, /<title>STEM · ABC-lesbord<\/title>/)
    assert.match(html, /<script type="module" src="\/src\/abc\/main\.js"><\/script>/)
    assert.ok(existsSync(new URL(`../docs/lessen/${id}.md`, import.meta.url)), `${id}: docs/lessen/${id}.md ontbreekt`)
    const doc = readFileSync(new URL(`../docs/lessen/${id}.md`, import.meta.url), 'utf8')
    for (const heading of [
      'Leerplandoel:', '## Benodigde middelen', '## A1 · Voorkennis', '## A2 · Presentatie',
      '## B1 · Leerlab', '## B2 · Verplichte opdrachten', '## B2 · Sneller klaar?',
      '## C1 · Exitticket', '## C2 · Doelen',
    ]) {
      assert.ok(doc.includes(heading), `${id}: docs/lessen/${id}.md mist "${heading}"`)
    }
  }
})

test('De zeven lessen voldoen aan het lescontract', async () => {
  for (const id of LESSON_IDS) await validateLessons([entryFor(id)])
})

test('Alle labuitdrukkingen en illustraties zijn exact herleid en gecontroleerd met arithmetic.js', async () => {
  const seen = new Set()
  for (const id of LESSON_IDS) {
    const board = await loadBoard(id)
    const lab = cardOf(board, 'lab').lab
    for (const problem of lab.problems) {
      for (const expression of [problem.expression, ...problem.steps.map(step => step.expected)]) {
        assert.ok(Object.hasOwn(EXPRESSION_VALUES, expression),
          `${id}: uitdrukking ${JSON.stringify(expression)} staat niet in de controlelijst`)
        assert.deepEqual(valueOf(expression), EXPRESSION_VALUES[expression], `${id}: ${expression}`)
        seen.add(expression)
      }
    }
    const recallFigure = cardOf(board, 'recall').questions[0].visualization
    const exit = cardOf(board, 'exit')
    for (const figure of [recallFigure, exit.visualization]) {
      if (!figure) continue
      assert.equal(figure.type, 'arithmetic')
      assert.ok(Object.hasOwn(EXPRESSION_VALUES, figure.expression),
        `${id}: illustratie ${JSON.stringify(figure.expression)} staat niet in de controlelijst`)
      assert.deepEqual(valueOf(figure.expression), EXPRESSION_VALUES[figure.expression], `${id}: ${figure.expression}`)
      seen.add(figure.expression)
    }
  }
  const expectedKeys = Object.keys(EXPRESSION_VALUES)
  assert.deepEqual([...seen].sort(), [...expectedKeys].sort(),
    'elke verwachte uitdrukking is in minstens één les gecontroleerd')
})

test('Bijkomende berekeningen uit A2, B2 en de uitwerkingen kloppen exact', () => {
  for (const [expression, expected] of Object.entries(EXTRA_VALUES)) {
    assert.deepEqual(valueOf(expression), expected, expression)
  }
  let count = 0
  for (const id of LESSON_IDS) {
    const doc = readFileSync(new URL(`../docs/lessen/${id}.md`, import.meta.url), 'utf8')
    assert.ok(doc.length > 1500, `${id}: de leerkrachtnotities zijn uitgewerkt`)
    count++
  }
  assert.equal(count, 7)
})

test('De juiste antwoorden van de exittickets kloppen', async () => {
  const expected = {
    'getalwaarde-berekenen': { option: String.raw`\(8\)`, expression: '2 * (-3)^2 + 3 * (-3) - 1' },
    'fenomenen-beschrijven-2e-graad': { option: String.raw`\(8\ \text{m}\)`, expression: '-0.5 * 4^2 + 4 * 4' },
    'vraagstukken-oplossen-2e-graad': { option: String.raw`\(9\ \text{cm}\)`, expression: '(50 - 2 * 16) / 2' },
    'ict-berekenen-en-tekenen-2e-graad': { option: String.raw`\(10\)`, expression: '3^2 + 2 * 3 - 5' },
    'reele-getallen-ordenen': { option: String.raw`Tussen \(-7\) en \(-6\)`, expression: null },
    'rekenen-met-reele-getallen': { option: String.raw`\(6\)`, expression: 'sqrt(9/25) * sqrt(100)' },
    'schaalverandering': { option: String.raw`\(6{,}25\)`, expression: '2.5^2' },
  }
  for (const [id, check] of Object.entries(expected)) {
    const board = await loadBoard(id)
    const exit = cardOf(board, 'exit')
    assert.equal(exit.options[exit.answerIndex], check.option, `${id}: juiste antwoordkeuze`)
    if (check.expression) {
      assert.equal(exit.visualization?.expression, check.expression)
      assert.deepEqual(valueOf(check.expression), EXPRESSION_VALUES[check.expression])
    } else {
      assert.equal(exit.visualization, undefined)
    }
  }
})

test('Elke formule in de lesbestanden wordt door parseMathText aanvaard', async () => {
  for (const id of LESSON_IDS) {
    const board = await loadBoard(id)
    const walk = value => {
      if (typeof value === 'string') {
        parseMathText(value)
      } else if (Array.isArray(value)) {
        value.forEach(walk)
      } else if (value && typeof value === 'object') {
        Object.values(value).forEach(walk)
      }
    }
    walk(board)
  }
})
