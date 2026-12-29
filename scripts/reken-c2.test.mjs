import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import test from 'node:test'
import { parseMathText } from '../src/guided/math.js'
import { checkArithmeticInput, evaluateArithmetic } from '../src/labs/arithmetic.js'
import { leerplandoelForLesson } from '../src/data/leerplandoelen.js'
import { validateLessons } from './lesson-contract.mjs'

// Zeven lessen uit reeks C2, allemaal met het bestaande arithmetic-lab.
const lessons = [
  { id: 'gelijkvormigheid-bij-driehoeken', lpd: 'LPD 9' },
  { id: 'stelling-van-pythagoras', lpd: 'LPD 10' },
  { id: 'sinusregel-en-cosinusregel', lpd: 'LPD 17' },
  { id: 'afstand-en-hoek-tussen-rechten', lpd: 'LPD B5' },
  { id: 'richtingscoefficient', lpd: 'LPD 22' },
  { id: 'voorschrift-vanuit-een-grafiek', lpd: 'LPD 30' },
  { id: 'tweedegraadsvergelijkingen-oplossen', lpd: 'LPD 33' },
]

// Verwachte exacte waarden [teller, noemer] van het lab, per les en per stap.
const expectedLabs = {
  'gelijkvormigheid-bij-driehoeken': {
    'ontbrekende-zijde': [[8, 1]],
    'factor-1-5': [[12, 1]],
    'factor-bepalen': [[5, 2], [15, 1]],
    'thales': [[20, 3]],
  },
  'stelling-van-pythagoras': {
    'schuine-zijde': [[25, 1], [5, 1]],
    'rechthoekszijde': [[144, 1], [12, 1]],
    'afstand-punten': [[9, 1], [5, 1]],
    'balk': [[5, 1], [13, 1]],
  },
  'sinusregel-en-cosinusregel': {
    'cosinusregel-a2': [[49, 1], [7, 1]],
    'cosinusregel-90': [[25, 1], [5, 1]],
    'sinusregel-30-90': [[10, 1]],
    'sinusregel-30-150': [[6, 1]],
  },
  'afstand-en-hoek-tussen-rechten': {
    'afstand-punt-rechte': [[13, 1], [13, 5]],
    'afstand-oorsprong': [[1, 1]],
    'hoek-tussen-rechten': [[1, 3]],
    'loodrecht': [[-1, 1]],
  },
  'richtingscoefficient': {
    'twee-punten-1': [[2, 1]],
    'twee-punten-2': [[-1, 1]],
    'tabel': [[-2, 1]],
    'verandering': [[-3, 1]],
  },
  'voorschrift-vanuit-een-grafiek': {
    'a-bepalen-1': [[1, 1]],
    'controle-1': [[0, 1]],
    'a-bepalen-2': [[-1, 1]],
    'nulpunten': [[-1, 1]],
  },
  'tweedegraadsvergelijkingen-oplossen': {
    'discriminant-1': [[1, 1], [3, 1], [2, 1]],
    'discriminant-2': [[25, 1], [1, 2], [-2, 1]],
    'factor-afzonderen': [[7, 1], [49, 1], [7, 1]],
    'geen-rele-oplossing': [[-7, 1]],
  },
}

// Juiste keuze van het exitticket en een kenmerk van de juiste optie.
const expectedExits = {
  'gelijkvormigheid-bij-driehoeken': { index: 1, text: '\\(16\\) cm' },
  'stelling-van-pythagoras': { index: 2, text: '\\(17\\) cm' },
  'sinusregel-en-cosinusregel': { index: 0, text: '\\(7\\) cm' },
  'afstand-en-hoek-tussen-rechten': { index: 2, text: '\\(\\frac{3}{5}\\)' },
  'richtingscoefficient': { index: 1, text: '\\(2\\)' },
  'voorschrift-vanuit-een-grafiek': { index: 3, text: '-(x+1)^2 + 2' },
  'tweedegraadsvergelijkingen-oplossen': { index: 0, text: 'x = 4' },
}

const vHtmlLayouts = new Set(['title', 'predict', 'steps', 'definition', 'comparison', 'summary', 'recap', 'worked-example', 'properties', 'big', 'standard'])
const allowedLayouts = new Set([
  'title', 'predict', 'steps', 'equation-solver', 'definition', 'properties', 'comparison', 'multichoice',
  'realworld', 'worked-example', 'value-table', 'sign-table', 'summary', 'recap', 'big', 'equation',
  'exercise', 'theorem-proof', 'split', 'standard', 'angle-figure', 'histogram', 'triangle-figure',
  'number-line', 'linear-function', 'linear-system', 'quadratic-figure',
])

function entryFor({ id }) {
  const lpd = leerplandoelForLesson(id)
  assert.ok(lpd, `leerplandoel voor ${id} ontbreekt`)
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

function collectStrings(value, out = []) {
  if (typeof value === 'string') out.push(value)
  else if (Array.isArray(value)) value.forEach(item => collectStrings(item, out))
  else if (value && typeof value === 'object') Object.values(value).forEach(item => collectStrings(item, out))
  return out
}

for (const lesson of lessons) {
  test(`${lesson.id}: contract, inhoud en rekenwaarden`, async () => {
    const entry = entryFor(lesson)
    const lpd = leerplandoelForLesson(lesson.id)
    assert.equal(lpd.code, lesson.lpd)
    await validateLessons([entry])
    const { board } = await entry.load()

    assert.equal(board.subject, 'Wiskunde')
    assert.match(board.title, /\?$/)
    assert.equal(board.objectives.length, 3)
    assert.ok(board.objectives.every(goal => goal.prefix.startsWith('Ik kan ')))

    const cards = board.phases.flatMap(phase => phase.cards)
    assert.deepEqual(cards.map(card => card.id), ['aflezen', 'uitleg', 'lab', 'schrift', 'exit', 'terugblik'])
    assert.deepEqual(cards.map(card => card.kind), ['recall', 'presentation', 'lab', 'paper', 'exit', 'reflection'])

    // A1: twee open vragen, 40 s denktijd, alleen de eerste met figuur.
    const recall = cards.find(card => card.kind === 'recall')
    assert.equal(recall.thinkSeconds, 40)
    assert.equal(recall.questions.length, 2)
    assert.equal(new Set(recall.questions.map(question => question.id)).size, 2)
    for (const question of recall.questions) {
      assert.ok(question.prompt.trim())
      assert.ok(question.answer.trim())
      assert.equal(question.options, undefined)
    }
    assert.equal(recall.questions[0].visualization.type, 'arithmetic')
    assert.equal(evaluateArithmetic(recall.questions[0].visualization.expression).kind, 'value')
    assert.equal(recall.questions[1].visualization, undefined)

    // A2: titel eerst, minstens één denkvraag met onthulling, een uitgewerkt voorbeeld.
    const presentation = cards.find(card => card.kind === 'presentation')
    assert.equal(presentation.slides[0].layout, 'title')
    assert.ok(presentation.slides[0].title.trim())
    assert.ok(presentation.slides[0].subtitle.trim())
    assert.ok(presentation.slides.every(slide => allowedLayouts.has(slide.layout)))
    const predictSlides = presentation.slides.filter(slide => slide.layout === 'predict')
    assert.ok(predictSlides.length >= 1)
    for (const slide of predictSlides) {
      assert.ok(slide.question.trim())
      assert.ok(slide.revealText.trim())
    }
    const solverSlides = presentation.slides.filter(slide => slide.layout === 'equation-solver')
    assert.ok(solverSlides.length >= 1)
    for (const slide of solverSlides) {
      assert.ok(slide.title.trim())
      assert.ok(slide.steps.length >= 1 && slide.steps.length <= 4)
      for (const step of slide.steps) {
        assert.ok(step.formula.startsWith('\\(') && step.formula.endsWith('\\)'))
        parseMathText(step.formula)
        if (step.annotation) parseMathText(step.annotation)
      }
    }
    for (const slide of presentation.slides) {
      if (!vHtmlLayouts.has(slide.layout)) continue
      for (const text of collectStrings(slide)) {
        assert.doesNotMatch(text, /\\\(|\\frac/, `${lesson.id} · ${slide.title}: geen platte LaTeX in v-html`)
      }
    }
    const allStrings = collectStrings(board)
    assert.ok(allStrings.every(text => !/nando/i.test(text)), `${lesson.id}: geen Nando-verwijzing in leerlingteksten`)
    for (const text of allStrings) parseMathText(text)

    // B1: arithmetic-lab met 4 opgaven en exacte, uitgerekende waarden.
    const labCard = cards.find(card => card.kind === 'lab')
    assert.ok(labCard.title.trim() && labCard.heading.trim() && labCard.prompt.trim())
    assert.equal(labCard.lab.type, 'arithmetic')
    const problems = labCard.lab.problems
    assert.equal(problems.length, 4)
    const expectedForLesson = expectedLabs[lesson.id]
    assert.deepEqual(problems.map(problem => problem.id), Object.keys(expectedForLesson))
    for (const problem of problems) {
      const expressionResult = evaluateArithmetic(problem.expression)
      assert.equal(expressionResult.kind, 'value', `${lesson.id} · ${problem.id}: ${problem.expression}`)
      assert.ok(problem.steps.length >= 1 && problem.steps.length <= 4)
      const values = problem.steps.map(step => {
        assert.ok(step.prompt.trim())
        assert.ok(step.hint?.trim())
        assert.ok(step.explanation?.trim())
        const result = evaluateArithmetic(step.expected)
        assert.equal(result.kind, 'value', `${lesson.id} · ${problem.id}: ${step.expected}`)
        return result.value
      })
      assert.deepEqual(values, expectedForLesson[problem.id], `${lesson.id} · ${problem.id}`)
    }

    // B2: zes verplichte opdrachten + één extra opdracht zonder voorvoegsel.
    const paper = cards.find(card => card.kind === 'paper')
    assert.equal(paper.instructions.length, 6)
    assert.equal(paper.extraInstructions.length, 1)
    assert.doesNotMatch(paper.extraInstructions[0], /^\s*extra\s*:/i)

    // C1: vier unieke keuzes en een geldige index.
    const exit = cards.find(card => card.kind === 'exit')
    assert.equal(exit.options.length, 4)
    assert.equal(new Set(exit.options).size, 4)
    assert.ok(Number.isInteger(exit.answerIndex) && exit.answerIndex >= 0 && exit.answerIndex < 4)
    assert.equal(exit.answerIndex, expectedExits[lesson.id].index)
    assert.ok(exit.options[exit.answerIndex].includes(expectedExits[lesson.id].text))
    if (exit.visualization?.type === 'arithmetic') {
      assert.equal(evaluateArithmetic(exit.visualization.expression).kind, 'value')
    }

    // C2: terugblikkaart.
    const reflection = cards.find(card => card.kind === 'reflection')
    assert.equal(reflection.title, 'Controleer de doelen')

    // Lesbestandskop.
    const source = readFileSync(new URL(`../src/lessons/${lesson.id}.js`, import.meta.url), 'utf8').split(/\r?\n/)
    assert.match(source[0], /^\/\/ Wiskunde .+ · II-WisS''-d LPD .+ \(.+\)\.$/)
    assert.equal(source[1], '// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.')

    // Route en leerkrachtnotities.
    const htmlPath = new URL(`../lessen/${lesson.id}/index.html`, import.meta.url)
    assert.ok(existsSync(htmlPath))
    const html = readFileSync(htmlPath, 'utf8')
    assert.match(html, /<title>STEM · ABC-lesbord<\/title>/)
    assert.match(html, /<script type="module" src="\/src\/abc\/main\.js"><\/script>/)
    const docsPath = new URL(`../docs/lessen/${lesson.id}.md`, import.meta.url)
    assert.ok(existsSync(docsPath))
    const docs = readFileSync(docsPath, 'utf8')
    assert.match(docs, /^# .+/)
    assert.match(docs, new RegExp(`Leerplandoel: ${lesson.lpd} · `))
    for (const heading of ['## Benodigde middelen', '## A1 · Voorkennis', '## A2 · Presentatie', '## B1 · Leerlab', '## B2 · Verplichte opdrachten', '## B2 · Sneller klaar?', '## C1 · Exitticket', '## C2 · Doelen']) {
      assert.ok(docs.includes(heading), `${lesson.id}: ontbrekende kop ${heading}`)
    }
  })
}

test('Exacte invoercontrole: gelijkwaardige vormen slagen, afrondingen en fouten niet', () => {
  assert.equal(checkArithmeticInput('20/3', '4 * 5 / 3').kind, 'correct')
  assert.equal(checkArithmeticInput('6,67', '4 * 5 / 3').kind, 'incorrect')
  assert.equal(checkArithmeticInput('5/2', '10 / 4').kind, 'correct')
  assert.equal(checkArithmeticInput('2,5', '10 / 4').kind, 'correct')
  assert.equal(checkArithmeticInput('0,5', '(-3 + sqrt(25)) / 4').kind, 'correct')
  assert.equal(checkArithmeticInput('13/5', 'abs(3*2 + 4*3 - 5) / sqrt(3^2 + 4^2)').kind, 'correct')
  assert.equal(checkArithmeticInput('2,6', 'abs(3*2 + 4*3 - 5) / sqrt(3^2 + 4^2)').kind, 'correct')
  assert.equal(checkArithmeticInput('13/25', 'abs(3*2 + 4*3 - 5) / sqrt(3^2 + 4^2)').kind, 'incorrect')
  assert.equal(checkArithmeticInput('−1', '-2 * (1/2)').kind, 'correct')
  assert.equal(checkArithmeticInput('1', '-2 * (1/2)').kind, 'incorrect')
  assert.equal(checkArithmeticInput('7', '1^2 - 4*1*2').kind, 'incorrect')
  assert.equal(checkArithmeticInput('-7', '1^2 - 4*1*2').kind, 'correct')

  const expected = '6 * 4 / 3'
  assert.equal(checkArithmeticInput('', expected).kind, 'empty')
  assert.equal(checkArithmeticInput('x', expected).kind, 'invalid')
  assert.equal(checkArithmeticInput('1/0', expected).kind, 'division-by-zero')
  assert.deepEqual(evaluateArithmetic('sqrt(20)'), { kind: 'invalid', message: 'De vierkantswortel is niet exact.' })
})

test('De zeven lessen samen voldoen aan het lescontract', async () => {
  await validateLessons(lessons.map(entryFor))
})
