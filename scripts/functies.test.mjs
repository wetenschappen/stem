import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import test from 'node:test'
import { leerplandoelForLesson } from '../src/data/leerplandoelen.js'
import { checkAlgebraInput, checkAlgebraLab } from '../src/labs/algebra.js'
import { quadraticValue } from '../src/labs/quadratic-function.js'
import { sameInterval } from '../src/labs/intervals.js'
import { parseMathText } from '../src/guided/math.js'
import { validateLessons } from './lesson-contract.mjs'

const LESSONS = [
  'wat-is-een-functie',
  'voorschrift-grafiek-tabel',
  'grafiek-van-een-tweedegraadsfunctie',
  'tweedegraadsvergelijkingen-en-ongelijkheden-grafisch',
  'tweedegraadsongelijkheden',
]

async function loadBoard(id) {
  const module = await import(new URL(`../src/lessons/${id}.js`, import.meta.url).href)
  return module.board
}

function cardsOf(board) {
  return board.phases.flatMap(phase => phase.cards)
}

function walkStrings(value, visit, path = '') {
  if (typeof value === 'string') {
    visit(value, path)
    return
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => walkStrings(item, visit, `${path}[${index}]`))
    return
  }
  if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) walkStrings(child, visit, path ? `${path}.${key}` : key)
  }
}

const close = (a, b) => Math.abs(a - b) < 1e-9
const inInterval = (interval, x, divisions = 1) => {
  const lower = interval.lower === null ? -Infinity : interval.lower / divisions
  const upper = interval.upper === null ? Infinity : interval.upper / divisions
  const lowerOk = interval.includeLower ? x >= lower : x > lower
  const upperOk = interval.includeUpper ? x <= upper : x < upper
  return lowerOk && upperOk
}

// Controleert of de gekozen intervalkeuze precies de tekenset van de polynomiale
// functie beschrijft: elk roosterpunt in het interval voldoet, elk roosterpunt
// erbuiten niet, en de grenzen zelf kloppen met open/gesloten haken.
function assertIntervalSolution(fn, interval, holds, domain, label) {
  for (let x = domain[0] + 0.05; x < domain[1]; x += 0.05) {
    const inside = inInterval(interval, x)
    assert.equal(inside, holds(fn(x)),
      `${label}: x = ${x.toFixed(2)} in interval = ${inside}, voorwaarde = ${holds(fn(x))}`)
  }
}

test('De vijf lesbestanden bestaan en hebben de verplichte ABC-opbouw', async () => {
  for (const id of LESSONS) {
    assert.ok(existsSync(new URL(`../lessen/${id}/index.html`, import.meta.url)), `${id}: lessen/${id}/index.html`)
    assert.ok(existsSync(new URL(`../docs/lessen/${id}.md`, import.meta.url)), `${id}: docs/lessen/${id}.md`)
    const source = readFileSync(new URL(`../src/lessons/${id}.js`, import.meta.url), 'utf8')
    const [firstLine, secondLine] = source.split(/\r?\n/)
    assert.match(firstLine, /^\/\/ Wiskunde .+ · II-WisS''-d LPD (21|23|29|32\+|34) \(.+\)\.$/, `${id}: kopregel`)
    assert.equal(secondLine, '// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.')
    assert.equal(/Nando|Willebroek/i.test(source), false, `${id}: eigen materiaal`)

    const doc = readFileSync(new URL(`../docs/lessen/${id}.md`, import.meta.url), 'utf8')
    for (const heading of ['## Benodigde middelen', '## A1 · Voorkennis', '## A2 · Presentatie', '## B1 · Leerlab',
      '## B2 · Verplichte opdrachten', '## B2 · Sneller klaar?', '## C1 · Exitticket', '## C2 · Doelen']) {
      assert.ok(doc.includes(heading), `${id}: ${heading} ontbreekt in docs/lessen/${id}.md`)
    }

    const board = await loadBoard(id)
    assert.equal(board.subject, 'Wiskunde', id)
    assert.ok(board.title.trim().endsWith('?'), `${id}: board.title is een vraagzin`)
    assert.equal(board.objectives.length, 3, `${id}: drie doelen`)
    for (const goal of board.objectives) {
      assert.ok(goal.prefix.startsWith('Ik kan '), `${id}: doel begint met Ik kan`)
      assert.ok(goal.verb.trim() && goal.suffix.trim(), `${id}: doel heeft werkwoord en slot`)
    }
    const cards = cardsOf(board)
    assert.deepEqual(cards.map(card => card.kind),
      ['recall', 'presentation', 'lab', 'paper', 'exit', 'reflection'], `${id}: ABC-volgorde`)
    assert.deepEqual(cards.map(card => card.id),
      ['aflezen', 'uitleg', 'lab', 'schrift', 'exit', 'terugblik'], `${id}: kaart-id's`)

    const [recall, presentation, , paper, exit, reflection] = cards
    assert.equal(recall.thinkSeconds, 40)
    assert.equal(recall.questions.length, 2)
    assert.equal(new Set(recall.questions.map(question => question.id)).size, 2)
    for (const [index, question] of recall.questions.entries()) {
      assert.ok(question.prompt.trim() && question.answer.trim())
      assert.equal(question.options, undefined)
      if (index === 1) assert.equal(question.visualization, undefined, `${id}: tweede vraag zonder visualisatie`)
    }

    assert.equal(presentation.slides[0].layout, 'title')
    assert.ok(presentation.slides[0].title && presentation.slides[0].subtitle)
    assert.ok(presentation.slides.some(slide => slide.layout === 'predict'
      && typeof slide.question === 'string' && slide.question.trim()
      && typeof slide.revealText === 'string' && slide.revealText.trim()), `${id}: predict-dia`)
    for (const slide of presentation.slides) {
      if (slide.layout === 'equation-solver') {
        assert.ok(slide.steps.length >= 1 && slide.steps.length <= 4, `${id}: equation-solver hoogstens vier regels`)
        for (const step of slide.steps) {
          if (step.formula !== undefined) {
            assert.ok(step.formula.startsWith('\\(') && step.formula.endsWith('\\)'),
              `${id}: formule in equation-solver met inline-delimiters`)
          }
        }
      }
    }

    assert.equal(paper.instructions.length, 6, `${id}: zes verplichte opdrachten`)
    assert.equal(paper.extraInstructions.length, 1, `${id}: één extra opdracht`)
    assert.match(paper.instructions.join(' '), /fout|foutenanalyse|verbeter/i, `${id}: foutenanalyse`)
    assert.equal(exit.options.length, 4)
    assert.equal(new Set(exit.options).size, 4)
    assert.ok(Number.isInteger(exit.answerIndex) && exit.answerIndex >= 0 && exit.answerIndex < 4)
    assert.deepEqual({ id: reflection.id, kind: reflection.kind, title: reflection.title },
      { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' })

    walkStrings(board, (text, path) => {
      try {
        parseMathText(text)
      } catch (error) {
        assert.fail(`${id} · ${path}: ongeldige formule: ${error.message}`)
      }
    })
  }
})

test('De vijf lessen passen door de gedeelde lescontrole', async () => {
  const entries = LESSONS.map(id => ({
    id,
    title: id,
    label: 'controle',
    subjectId: 'wiskunde',
    classIds: ['demoklas'],
    lpd: leerplandoelForLesson(id)?.id,
    path: `lessen/${id}/`,
    load: async () => ({ board: await loadBoard(id) }),
  }))
  await validateLessons(entries)
})

test('Les 1: functiewaarden, tabel en geen functie', async () => {
  const board = await loadBoard('wat-is-een-functie')
  const [recall, , lab] = cardsOf(board)
  const f = x => 2 * x + 1
  assert.equal(f(-2), -3)
  assert.equal(f(-1), -1)
  assert.equal(f(0), 1)
  assert.equal(f(1), 3)
  assert.equal(f(2), 5)
  assert.ok(close(-1 / 2, -0.5))
  const tableSlide = createSlide(board, 'value-table')
  assert.deepEqual(tableSlide.rows.map(row => row.x), ['−2', '−1', '0', '1', '2'])
  assert.deepEqual(tableSlide.rows.map(row => row.y), ['−3', '−1', '1', '3', '5'])
  const recallLine = recall.questions[0].visualization
  assert.equal(recallLine.a, 2)
  assert.equal(recallLine.b, -1)
  assert.equal(2 * 2 - 1, 3)
  const machine = x => 3 * x - 2
  assert.equal(machine(5), 13)
  assert.equal(machine(4), 10)
  assert.equal(lab.lab.type, 'linear-function')
  assert.equal(lab.lab.a, 2)
  assert.equal(lab.lab.b, 1)
  const exit = cardsOf(board).find(card => card.kind === 'exit')
  assert.equal(exit.options[exit.answerIndex], 'x = 1 → y = 4; x = 2 → y = 4; x = 3 → y = 4')
})

function createSlide(board, layout) {
  return cardsOf(board).find(card => card.kind === 'presentation').slides.find(slide => slide.layout === layout)
}

test('Les 2: voorschrift bepalen uit tabel, punt met helling en verwoording', async () => {
  const board = await loadBoard('voorschrift-grafiek-tabel')
  const [, , lab] = cardsOf(board)
  assert.equal(lab.lab.type, 'algebra')
  checkAlgebraLab(lab.lab, 'voorschrift-grafiek-tabel.lab')
  const [first, second, third] = lab.lab.problems
  assert.equal(first.steps[0].expected, '2x + 3')
  assert.equal(first.steps[1].expected, '3')
  assert.equal(second.steps[0].expected, '-3x + 2')
  assert.equal(second.steps[1].expected, '2')
  assert.equal(third.steps[0].expected, '2x + 5')
  assert.equal(third.steps[1].expected, '5')
  // Controleer de opgaven zelf.
  const firstFunction = x => 2 * x + 3
  assert.equal(firstFunction(0), 3)
  assert.equal(firstFunction(2), 7)
  const secondFunction = x => -3 * x + 2
  assert.equal(secondFunction(1), -1)
  assert.equal(secondFunction(0), 2)
  const thirdFunction = x => 2 * x + 5
  assert.equal(thirdFunction(0), 5)
  assert.equal(thirdFunction(3), 11)
  // Exitticket: tabel x = 1 → 5, x = 3 → 11 geeft 3x + 2.
  const exitFunction = x => 3 * x + 2
  assert.equal(exitFunction(1), 5)
  assert.equal(exitFunction(3), 11)
  const exit = cardsOf(board).find(card => card.kind === 'exit')
  assert.equal(exit.options[exit.answerIndex], String.raw`\(f(x) = 3x + 2\)`)
  // De foutieve keuzes zijn typische fouten.
  assert.equal(6 * 1 - 1, 5)
  assert.equal(6 * 3 - 1, 17)
  assert.equal(3 * 1 + 5, 8)
  assert.equal(2 * 3 + 3, 9)
  // Labinvoer met mathjs: gelijkwaardige schrijfwijzen worden aanvaard.
  assert.equal(checkAlgebraInput('3 + 2x', '2x + 3', ['x']).kind, 'correct')
  assert.equal(checkAlgebraInput('2x - 3', '2x + 3', ['x']).kind, 'incorrect')
})

test('Les 3: top en topvorm van tweedegraadsfuncties', async () => {
  const board = await loadBoard('grafiek-van-een-tweedegraadsfunctie')
  const [, , lab] = cardsOf(board)
  assert.equal(lab.lab.type, 'quadratic-function')
  assert.equal(lab.lab.p, 2)
  assert.equal(lab.lab.q, -3)
  assert.equal(lab.lab.domain[1] - lab.lab.domain[0], 11)
  assert.equal(lab.lab.range[1] - lab.lab.range[0], 9)
  const model = (lab.lab.domain[1] - lab.lab.domain[0]) / (lab.lab.range[1] - lab.lab.range[0])
  assert.ok(model > 1.2 && model < 1.25)
  // f(x) = 2x² − 8x + 5 = 2(x − 2)² − 3.
  const f = x => 2 * x ** 2 - 8 * x + 5
  assert.equal(f(2), -3)
  for (const x of [-2, -1, 0, 1, 3, 4, 5]) {
    assert.equal(f(x), quadraticValue(2, 2, -3, x))
  }
  assert.equal(f(0), 5)
  assert.equal(f(4), 5)
  assert.equal(f(1), -1)
  assert.equal(f(3), -1)
  // C1: f(x) = 2x² + 4x − 1.
  const g = x => 2 * x ** 2 + 4 * x - 1
  assert.equal(g(-1), -3)
  assert.equal(g(1), 5)
  assert.equal(2 * (-1) ** 2 + 4 * (-1) + 1, -1)
  assert.equal(2 * (-1) ** 2 - 4 * (-1) - 1, 5)
  // B2 extra: −x² + 8x − 12 = −(x − 4)² + 4, nulwaarden 2 en 6.
  const h = x => -(x ** 2) + 8 * x - 12
  assert.equal(h(4), 4)
  assert.equal(h(2), 0)
  assert.equal(h(6), 0)
  const exit = cardsOf(board).find(card => card.kind === 'exit')
  assert.equal(exit.options[exit.answerIndex], String.raw`\(T(-1; -3)\)`)
})

test('Les 4: grafische oplossingen van tweedegraadsongelijkheden', async () => {
  const board = await loadBoard('tweedegraadsvergelijkingen-en-ongelijkheden-grafisch')
  const [, , lab, , exit] = cardsOf(board)
  assert.equal(lab.lab.type, 'intervals')
  const [task1, task2, task3, task4] = lab.lab.tasks
  const expected = [
    [x => x ** 2 - 2 * x - 3, value => value <= 0, -1, 3, true, true],
    [x => x ** 2 - 6 * x + 5, value => value < 0, 1, 5, false, false],
    [x => -(x ** 2) + 4 * x - 3, value => value >= 0, 1, 3, true, true],
    [x => -(x ** 2) + 2 * x + 3, value => value > 0, -1, 3, false, false],
  ]
  for (const [index, task] of [task1, task2, task3, task4].entries()) {
    const [fn, holds, lower, upper, includeLower, includeUpper] = expected[index]
    const chosen = task.choices[task.answerIndex]
    assert.deepEqual({ lower: chosen.lower, upper: chosen.upper, includeLower: Boolean(chosen.includeLower), includeUpper: Boolean(chosen.includeUpper) },
      { lower, upper, includeLower, includeUpper }, `taak ${index + 1}: juiste keuze`)
    for (const choice of task.choices) {
      assert.ok(choice.lower === null || choice.lower > task.domain[0], `taak ${index + 1}: grens binnen de as`)
      assert.ok(choice.upper === null || choice.upper < task.domain[1], `taak ${index + 1}: grens binnen de as`)
    }
    for (let i = 0; i < task.choices.length; i++) {
      for (let j = i + 1; j < task.choices.length; j++) {
        assert.ok(!sameInterval(task.choices[i], task.choices[j]), `taak ${index + 1}: verschillende keuzes`)
      }
    }
    assertIntervalSolution(fn, chosen, holds, task.domain, `les 4 taak ${index + 1}`)
    assert.equal(fn(lower), 0)
    assert.equal(fn(upper), 0)
  }
  // Foutenanalyse B2: −x² + 6x − 8 < 0.
  const mistake = x => -(x ** 2) + 6 * x - 8
  assert.equal(mistake(2), 0)
  assert.equal(mistake(4), 0)
  assert.equal(mistake(3), 1)
  assert.equal(mistake(0), -8)
  assert.equal(mistake(5), -3)
  // C1: f(x) = −x² − 2x + 3 ≥ 0 geeft [−3, 1].
  const c = x => -(x ** 2) - 2 * x + 3
  assert.equal(c(-3), 0)
  assert.equal(c(1), 0)
  assert.equal(c(0), 3)
  assert.equal(c(-4), -5)
  assert.equal(c(2), -5)
  assert.equal(exit.options[exit.answerIndex], String.raw`\([-3, 1]\)`)
})

test('Les 5: algebraïsche oplossingen van tweedegraadsongelijkheden', async () => {
  const board = await loadBoard('tweedegraadsongelijkheden')
  const [, , lab, , exit] = cardsOf(board)
  assert.equal(lab.lab.type, 'intervals')
  const expected = [
    [x => x ** 2 - 7 * x + 10, value => value <= 0, 2, 5, true, true],
    [x => x ** 2 - 7 * x + 10, value => value < 0, 2, 5, false, false],
    [x => -(x ** 2) + x + 2, value => value >= 0, -1, 2, true, true],
    [x => x ** 2 - 4, value => value < 0, -2, 2, false, false],
  ]
  for (const [index, task] of lab.lab.tasks.entries()) {
    const [fn, holds, lower, upper, includeLower, includeUpper] = expected[index]
    const chosen = task.choices[task.answerIndex]
    assert.deepEqual({ lower: chosen.lower, upper: chosen.upper, includeLower: Boolean(chosen.includeLower), includeUpper: Boolean(chosen.includeUpper) },
      { lower, upper, includeLower, includeUpper }, `taak ${index + 1}: juiste keuze`)
    for (const choice of task.choices) {
      assert.ok(choice.lower === null || choice.lower > task.domain[0], `taak ${index + 1}: grens binnen de as`)
      assert.ok(choice.upper === null || choice.upper < task.domain[1], `taak ${index + 1}: grens binnen de as`)
    }
    for (let i = 0; i < task.choices.length; i++) {
      for (let j = i + 1; j < task.choices.length; j++) {
        assert.ok(!sameInterval(task.choices[i], task.choices[j]), `taak ${index + 1}: verschillende keuzes`)
      }
    }
    assertIntervalSolution(fn, chosen, holds, task.domain, `les 5 taak ${index + 1}`)
    assert.equal(fn(lower), 0)
    assert.equal(fn(upper), 0)
  }
  // A2: x² − 7x + 10 ≤ 0 → [2, 5].
  const a2 = x => x ** 2 - 7 * x + 10
  assert.equal(a2(0), 10)
  assert.equal(a2(3), -2)
  assert.equal(a2(6), 4)
  // B2: 2x² + x − 6 ≥ 0 → ]−∞, −2] ∪ [3/2, +∞[.
  const d = x => 2 * x ** 2 + x - 6
  assert.equal(d(1), -3)
  assert.equal(d(-2), 0)
  assert.equal(d(1.5), 0)
  assert.equal(d(0), -6)
  assert.equal(d(2), 4)
  assert.equal(1 ** 2 - 4 * 2 * (-6), 49)
  // Context: w(x) = −x² + 10x − 16 ≥ 8 → [4, 6].
  const w = x => -(x ** 2) + 10 * x - 16
  assert.equal(w(4), 8)
  assert.equal(w(5), 9)
  assert.equal(w(6), 8)
  assert.equal(w(3), 5)
  assert.equal(w(7), 5)
  // Extra: x² + 2x + 5 > 0, D = −16 < 0.
  const extra = x => x ** 2 + 2 * x + 5
  assert.equal(2 ** 2 - 4 * 1 * 5, -16)
  for (let x = -5; x <= 5; x += 0.25) assert.ok(extra(x) > 0)
  // C1: x² − 3x − 4 > 0 → ]−∞, −1[ ∪ ]4, +∞[.
  const c = x => x ** 2 - 3 * x - 4
  assert.equal(c(-1), 0)
  assert.equal(c(4), 0)
  assert.equal(c(0), -4)
  assert.equal(c(5), 6)
  assert.equal(c(-2), 6)
  assert.equal(exit.options[exit.answerIndex], String.raw`\(]-\infty, -1[ \cup ]4, +\infty[\)`)
})
