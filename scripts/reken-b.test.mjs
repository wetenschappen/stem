import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import test from 'node:test'
import { leerplandoelForLesson } from '../src/data/leerplandoelen.js'
import { checkArithmeticInput, evaluateArithmetic, formatArithmeticResult } from '../src/labs/arithmetic.js'
import { board as procentberekeningen } from '../src/lessons/procentberekeningen.js'
import { board as machtenEnVierkantswortels } from '../src/lessons/machten-en-vierkantswortels.js'
import { board as rekenregelsVanMachten } from '../src/lessons/rekenregels-van-machten.js'
import { board as volgordeVanBewerkingen } from '../src/lessons/volgorde-van-bewerkingen.js'
import { board as afrondenEnSchatten } from '../src/lessons/afronden-en-schatten.js'
import { board as omtrekEnOppervlakte } from '../src/lessons/omtrek-en-oppervlakte.js'
import { board as oppervlakteEnVolume } from '../src/lessons/oppervlakte-en-volume.js'
import { validateLessons } from './lesson-contract.mjs'

const boards = {
  procentberekeningen,
  'machten-en-vierkantswortels': machtenEnVierkantswortels,
  'rekenregels-van-machten': rekenregelsVanMachten,
  'volgorde-van-bewerkingen': volgordeVanBewerkingen,
  'afronden-en-schatten': afrondenEnSchatten,
  'omtrek-en-oppervlakte': omtrekEnOppervlakte,
  'oppervlakte-en-volume': oppervlakteEnVolume,
}

const lessonIds = Object.keys(boards)

// Elke les: LPD-code, de exacte waarden van de labopgaven en de exitkeuze.
// Een waarde is [teller, noemer] van de vereenvoudigde exacte breuk.
const spec = {
  procentberekeningen: {
    lpd: 'LPD 13',
    lab: [
      { expression: [68, 1], steps: [[17, 1], [68, 1]] },
      { expression: [242, 1], steps: [[42, 1], [242, 1]] },
      { expression: [30, 1], steps: [[3, 10], [30, 1]] },
      { expression: [36, 1], steps: [[3, 20], [36, 1]] },
    ],
    exitExpression: [408, 1],
    exitOption: '€ 408',
    exitIndex: 1,
  },
  'machten-en-vierkantswortels': {
    lpd: 'LPD 14',
    lab: [
      { expression: [32, 1], steps: [[1, 100], [16, 1], [32, 1]] },
      { expression: [9, 1], steps: [[9, 1], [-9, 1]] },
      { expression: [8, 27], steps: [[8, 1], [27, 1], [8, 27]] },
      { expression: [12, 1], steps: [[12, 1], [0, 1], [3, 4]] },
    ],
    exitExpression: [1, 25],
    exitOption: String.raw`\(\frac{1}{25}\)`,
    exitIndex: 2,
  },
  'rekenregels-van-machten': {
    lpd: 'LPD 15',
    lab: [
      { expression: [128, 1], steps: [[8, 1], [16, 1], [128, 1]] },
      { expression: [25, 1], steps: [[9, 16], [1, 8], [25, 1]] },
      { expression: [729, 1], steps: [[9, 1], [729, 1]] },
      { expression: [1000, 1], steps: [[8, 1], [125, 1], [1000, 1]] },
    ],
    exitExpression: [16, 1],
    exitOption: String.raw`\(16\)`,
    exitIndex: 0,
  },
  'volgorde-van-bewerkingen': {
    lpd: 'LPD 16',
    lab: [
      { expression: [-14, 1], steps: [[-6, 1], [-14, 1]] },
      { expression: [24, 1], steps: [[3, 1], [8, 1], [24, 1]] },
      { expression: [17, 1], steps: [[4, 1], [3, 1], [17, 1]] },
      { expression: [-5, 1], steps: [[9, 1], [-5, 1]] },
    ],
    exitExpression: [5, 1],
    exitOption: String.raw`\(5\)`,
    exitIndex: 0,
  },
  'afronden-en-schatten': {
    lpd: 'LPD 17',
    lab: [
      { expression: [8691, 500], steps: [[87, 5]] },
      { expression: [59, 20], steps: [[3, 1]] },
      { expression: [25811, 25], steps: [[1000, 1]] },
      { expression: [25811, 25], steps: [[25811, 25], [1032, 1]] },
    ],
    exitExpression: [2347, 1000],
    exitOption: String.raw`\(2,35\)`,
    exitIndex: 1,
  },
  'omtrek-en-oppervlakte': {
    lpd: 'LPD 25',
    lab: [
      { expression: [26, 1], steps: [[26, 1], [40, 1]] },
      { expression: [20, 1], steps: [[20, 1]] },
      { expression: [32, 1], steps: [[32, 1]] },
      { expression: [1256, 25], steps: [[628, 25], [1256, 25]] },
    ],
    exitExpression: [42, 1],
    exitOption: String.raw`\(42\ \text{cm}^2\)`,
    exitIndex: 1,
  },
  'oppervlakte-en-volume': {
    lpd: 'LPD 27',
    lab: [
      { expression: [27, 1], steps: [[27, 1], [54, 1]] },
      { expression: [60, 1], steps: [[60, 1], [94, 1]] },
      { expression: [314, 5], steps: [[314, 5]] },
      { expression: [314, 5], steps: [[314, 5], [2198, 25]] },
    ],
    exitExpression: [200, 1],
    exitOption: String.raw`\(200\ \text{cm}^3\)`,
    exitIndex: 0,
  },
}

function entryFor(id) {
  return {
    id,
    title: id,
    label: 'controle',
    subjectId: 'wiskunde',
    classIds: ['demoklas'],
    lpd: leerplandoelForLesson(id)?.id,
    path: `lessen/${id}/`,
    load: async () => ({ board: boards[id] }),
  }
}

function valueOf(expression) {
  const result = evaluateArithmetic(expression)
  assert.equal(result.kind, 'value', `${JSON.stringify(expression)}: ${result.message ?? result.kind}`)
  return result.value
}

const cardsOf = board => board.phases.flatMap(phase => phase.cards)
const cardOf = (board, kind) => cardsOf(board).find(card => card.kind === kind)

test('De zeven lessen van reeks B zijn gekoppeld aan het juiste leerplandoel', () => {
  for (const id of lessonIds) {
    const lpd = leerplandoelForLesson(id)
    assert.ok(lpd, `leerplandoel voor ${id}`)
    assert.equal(lpd.plan, 'I-Wis-a')
    assert.equal(lpd.code, spec[id].lpd)
    assert.equal(lpd.audience, '1e graad A-stroom')
  }
})

test('Elke les heeft de juiste bestanden, lesbestandskop en catalogusgegevens', () => {
  for (const id of lessonIds) {
    const source = readFileSync(new URL(`../src/lessons/${id}.js`, import.meta.url), 'utf8')
    const lines = source.split(/\r?\n/)
    assert.match(lines[0], new RegExp(`^// Wiskunde .+ · I-Wis-a ${spec[id].lpd} \\(.+\\)\\.$`), `${id}: kopregel`)
    assert.equal(lines[1], '// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.', `${id}: eigendomsregel`)
    assert.ok(existsSync(new URL(`../lessen/${id}/index.html`, import.meta.url)), `${id}: lessen/${id}/index.html`)
    assert.ok(existsSync(new URL(`../docs/lessen/${id}.md`, import.meta.url)), `${id}: docs/lessen/${id}.md`)

    const html = readFileSync(new URL(`../lessen/${id}/index.html`, import.meta.url), 'utf8')
    assert.equal(html, readFileSync(new URL('../lessen/bissectrice/index.html', import.meta.url), 'utf8'), `${id}: index.html`)

    const doc = readFileSync(new URL(`../docs/lessen/${id}.md`, import.meta.url), 'utf8')
    assert.match(doc, /^# .+/m, `${id}: lestitel`)
    assert.match(doc, new RegExp(`^Leerplandoel: ${spec[id].lpd} · `, 'm'), `${id}: leerplandoel`)
    for (const heading of ['## Benodigde middelen', '## A1 · Voorkennis', '## A2 · Presentatie', '## B1 · Leerlab',
      '## B2 · Verplichte opdrachten', '## B2 · Sneller klaar?', '## C1 · Exitticket', '## C2 · Doelen']) {
      assert.ok(doc.includes(heading), `${id}: ${heading}`)
    }
  }
})

for (const id of lessonIds) {
  test(`${id}: voldoet aan het lescontract en de ABC-structuur`, async () => {
    const entry = entryFor(id)
    assert.equal(entry.lpd, `I-Wis-a:${spec[id].lpd.replace('LPD ', '')}`)
    await validateLessons([entry])

    const board = boards[id]
    assert.equal(board.subject, 'Wiskunde')
    assert.match(board.title, /\?$/)
    assert.equal(board.objectives.length, 3)
    for (const goal of board.objectives) {
      assert.ok(goal.prefix.startsWith('Ik kan '))
      assert.ok(goal.prefix.trim().length > 0 && goal.verb.trim().length > 0 && goal.suffix.trim().length > 0)
    }
    assert.ok(!JSON.stringify(board).includes('Nando'), `${id}: geen verwijzing naar Nando in leerlingteksten`)

    const cards = cardsOf(board)
    assert.deepEqual(cards.map(card => card.kind), ['recall', 'presentation', 'lab', 'paper', 'exit', 'reflection'])
    assert.deepEqual(cards.map(card => card.id), ['aflezen', 'uitleg', 'lab', 'schrift', 'exit', 'terugblik'])

    const recall = cardOf(board, 'recall')
    assert.equal(recall.thinkSeconds, 40)
    assert.equal(recall.questions.length, 2)
    assert.equal(recall.questions[0].visualization.type, 'arithmetic')
    assert.equal(recall.questions[1].visualization, undefined)
    assert.equal(new Set(recall.questions.map(question => question.id)).size, 2)

    const presentation = cardOf(board, 'presentation')
    assert.equal(presentation.slides[0].layout, 'title')
    assert.ok(presentation.slides[0].title && presentation.slides[0].subtitle)
    const predicts = presentation.slides.filter(slide => slide.layout === 'predict')
    assert.ok(predicts.length >= 1)
    assert.ok(predicts.every(slide => slide.question && slide.revealText))
    const solvers = presentation.slides.filter(slide => slide.layout === 'equation-solver')
    assert.ok(solvers.length >= 1)
    for (const slide of solvers) {
      assert.ok(slide.steps.length >= 1 && slide.steps.length <= 4)
      for (const step of slide.steps) {
        assert.ok(step.formula.startsWith('\\(') && step.formula.endsWith('\\)'))
      }
    }

    const lab = cardOf(board, 'lab').lab
    assert.equal(lab.type, 'arithmetic')
    assert.equal(lab.problems.length, 4)
    assert.equal(new Set(lab.problems.map(problem => problem.id)).size, 4)

    const paper = cardOf(board, 'paper')
    assert.equal(paper.instructions.length, 6)
    assert.equal(paper.extraInstructions.length, 1)

    const exit = cardOf(board, 'exit')
    assert.equal(exit.options.length, 4)
    assert.equal(new Set(exit.options).size, 4)
    assert.equal(exit.answerIndex, spec[id].exitIndex)
    assert.equal(exit.options[exit.answerIndex], spec[id].exitOption)
    assert.equal(exit.visualization.type, 'arithmetic')
  })

  test(`${id}: elke labuitdrukking en elke stap levert de verwachte exacte waarde`, () => {
    const board = boards[id]
    const lab = cardOf(board, 'lab').lab
    assert.equal(lab.problems.length, spec[id].lab.length)
    lab.problems.forEach((problem, p) => {
      const expectedProblem = spec[id].lab[p]
      assert.deepEqual(valueOf(problem.expression), expectedProblem.expression, `${id} · ${problem.id} · expression`)
      assert.equal(problem.steps.length, expectedProblem.steps.length, `${id} · ${problem.id} · aantal stappen`)
      problem.steps.forEach((step, s) => {
        const expectedStep = expectedProblem.steps[s]
        assert.deepEqual(valueOf(step.expected), expectedStep, `${id} · ${problem.id} · stap ${s + 1}`)
        // De leerling kan de waarde ook intypen als eenvoudig getal of breuk.
        const typed = formatArithmeticResult(expectedStep)
        assert.equal(checkArithmeticInput(typed, step.expected).kind, 'correct', `${id} · ${problem.id} · stap ${s + 1}: ${typed}`)
        assert.equal(checkArithmeticInput('fout', step.expected).kind, 'invalid', 'ongeldige invoer wordt gemeld')
      })
    })
  })

  test(`${id}: het exitticket en de eerste opname zijn exact en geven het antwoord niet weg`, () => {
    const board = boards[id]
    const exit = cardOf(board, 'exit')
    assert.deepEqual(valueOf(exit.visualization.expression), spec[id].exitExpression)
    assert.ok(!exit.prompt.includes(exit.options[exit.answerIndex]), 'de prompt bevat de juiste keuze niet')
    const wrongOptions = exit.options.filter((_, index) => index !== exit.answerIndex)
    assert.equal(wrongOptions.length, 3)
    for (const option of wrongOptions) {
      assert.notEqual(option, exit.options[exit.answerIndex])
    }

    const recall = cardOf(board, 'recall')
    assert.equal(evaluateArithmetic(recall.questions[0].visualization.expression).kind, 'value')
    assert.ok(recall.questions[0].answer.trim().length > 0)
  })
}

test('Het minteken in een macht: -3^2 en (-3)^2 zijn verschillend', () => {
  const board = boards['machten-en-vierkantswortels']
  const lab = cardOf(board, 'lab').lab
  const problem = lab.problems.find(item => item.id === 'minteken')
  assert.deepEqual(valueOf(problem.steps[0].expected), [9, 1])
  assert.deepEqual(valueOf(problem.steps[1].expected), [-9, 1])
  assert.equal(checkArithmeticInput('9', problem.steps[0].expected).kind, 'correct')
  assert.equal(checkArithmeticInput('9', problem.steps[1].expected).kind, 'incorrect')
  assert.equal(checkArithmeticInput('-9', problem.steps[0].expected).kind, 'incorrect')
  assert.equal(checkArithmeticInput('-9', problem.steps[1].expected).kind, 'correct')
})

test('De labcontrole weigert een niet-exacte vierkantswortel en aanvaardt gelijkwaardige schrijfwijzen', () => {
  assert.equal(evaluateArithmetic('sqrt(50)').kind, 'invalid')
  assert.equal(evaluateArithmetic('sqrt(50)').message, 'De vierkantswortel is niet exact.')
  assert.equal(checkArithmeticInput('0,01', '10^-2').kind, 'correct')
  assert.equal(checkArithmeticInput('1/100', '10^-2').kind, 'correct')
  assert.equal(checkArithmeticInput('0,75', 'sqrt(9/16)').kind, 'correct')
  assert.equal(checkArithmeticInput('0,33', '18 / 60').kind, 'incorrect')
})
