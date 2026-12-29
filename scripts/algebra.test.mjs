import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import test from 'node:test'
import { parseMathText } from '../src/guided/math.js'
import { inlineMath } from '../src/guided/rational.js'
import {
  algebraLatex, checkAlgebraInput, checkAlgebraLab, lettersIn, normalizeAlgebra, parseAlgebra,
} from '../src/labs/algebra.js'
import { labTypeIds, labTypes } from '../src/labs/kinds.js'
import { validateLessons } from './lesson-contract.mjs'

const source = readFileSync(new URL('../src/labs/algebra.js', import.meta.url), 'utf8')

const LESSON_IDS = [
  'letters-in-formules',
  'patronen-en-formules',
  'rekenen-met-uitdrukkingen',
  'eerstegraadsvergelijkingen-in-r',
  'formules-omvormen',
  'stelsels-algebraisch',
  'deelbaarheid-bij-veeltermen',
]
const LESSON_TITLES = {
  'letters-in-formules': 'Letters in formules',
  'patronen-en-formules': 'Patronen en formules',
  'rekenen-met-uitdrukkingen': 'Rekenen met uitdrukkingen',
  'eerstegraadsvergelijkingen-in-r': 'Eerstegraadsvergelijkingen in ℝ',
  'formules-omvormen': 'Formules omvormen',
  'stelsels-algebraisch': 'Stelsels algebraisch oplossen',
  'deelbaarheid-bij-veeltermen': 'Deelbaarheid bij veeltermen',
}

async function loadLesson(id) {
  const module = await import(new URL(`../src/lessons/${id}.js`, import.meta.url).href)
  return module.board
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

test('normalizeAlgebra zet Nederlandse en typografische tekens om', () => {
  assert.equal(normalizeAlgebra('  3x  ×  (−2)  ÷  4 · 2²  + 0,5 '), '3x * (-2) / 4 * 2^2 + 0.5')
  assert.equal(normalizeAlgebra('a³ : 2 − 1'), 'a^3 / 2 - 1')
  assert.equal(normalizeAlgebra('2 ⋅ 3 ∗ 4 ⁄ 5'), '2 * 3 * 4 / 5')
  assert.equal(normalizeAlgebra('x\u00a0+\u2009y'), 'x + y')
  assert.equal(normalizeAlgebra('0,25x + 1,5'), '0.25x + 1.5')
  assert.equal(normalizeAlgebra(''), '')
  assert.equal(normalizeAlgebra(null), '')
  assert.equal(normalizeAlgebra(undefined), '')
})

test('lettersIn geeft unieke letters en slaat pi en sqrt over', () => {
  assert.deepEqual(lettersIn('2*(l+b)'), ['l', 'b'])
  assert.deepEqual(lettersIn('3x + 2x - 4'), ['x'])
  assert.deepEqual(lettersIn('sqrt(A/pi)'), ['A'])
  assert.deepEqual(lettersIn('A = l * w'), ['A', 'l', 'w'])
  assert.deepEqual(lettersIn('pi * r^2'), ['r'])
  assert.deepEqual(lettersIn('2pir'), ['r'])
  assert.deepEqual(lettersIn('21'), [])
  assert.deepEqual(lettersIn(''), [])
})

test('parseAlgebra herkent lege, ongeldige en geldige invoer', () => {
  for (const empty of ['', '   ', undefined, null]) {
    assert.deepEqual(parseAlgebra(empty), { kind: 'empty', message: 'Typ een uitdrukking.' })
  }
  assert.deepEqual(parseAlgebra('x ? 2'), { kind: 'invalid', message: 'Onbekend teken "?".' })
  assert.deepEqual(parseAlgebra('x _ 2'), { kind: 'invalid', message: 'Onbekend teken "_".' })
  for (const invalid of ['2 +', '()', '(x + 1', 'x + 1)', '2 3', 'x2', '2.', '1.2.3', '2 + * 3', 'sqrt']) {
    assert.deepEqual(parseAlgebra(invalid),
      { kind: 'invalid', message: 'De uitdrukking is niet volledig of ongeldig.' },
      JSON.stringify(invalid))
  }
  assert.deepEqual(parseAlgebra('x = 2 = 3'), { kind: 'invalid', message: 'Gebruik hoogstens één "=".' })
  assert.deepEqual(parseAlgebra('x = 2', { allowEquation: false }),
    { kind: 'invalid', message: 'Typ alleen de uitdrukking, zonder "=".' })
  assert.equal(parseAlgebra('x = ').kind, 'invalid')
  assert.equal(parseAlgebra('= 2').kind, 'invalid')

  const parsed = parseAlgebra(' 3x + 2x − 4 ')
  assert.equal(parsed.kind, 'parsed')
  assert.equal(parsed.normalized, '3x + 2x - 4')
  assert.equal(parsed.equation, false)
  assert.deepEqual(parsed.letters, ['x'])
  assert.ok(parsed.left)

  const equation = parseAlgebra('(x + 1)/2 + x/3 = 5')
  assert.equal(equation.kind, 'parsed')
  assert.equal(equation.equation, true)
  assert.ok(equation.left)
  assert.ok(equation.right)

  const withRoot = parseAlgebra('sqrt(A / pi) + 2pir')
  assert.equal(withRoot.kind, 'parsed')
  assert.deepEqual(withRoot.letters, ['A', 'r'])
})

test('checkAlgebraInput vergelijkt uitdrukkingen numeriek', () => {
  const equivalent = checkAlgebraInput('(x+1)^2', 'x^2+2x+1', ['x'])
  assert.equal(equivalent.kind, 'correct')
  assert.equal(equivalent.message, 'Juist!')
  assert.equal(equivalent.expected, 'x^2+2x+1')
  assert.equal(checkAlgebraInput('x^2+2x+1', '(x+1)^2', ['x']).kind, 'correct')
  assert.equal(checkAlgebraInput('(x + 1)(x - 1)', 'x^2 - 1', ['x']).kind, 'correct')
  assert.equal(checkAlgebraInput('x^2+1', '(x+1)^2', ['x']).kind, 'incorrect')
  assert.equal(checkAlgebraInput('2x+1', 'x^2+2x+1', ['x']).message, 'Niet juist.')
  assert.equal(checkAlgebraInput('0,5x', 'x/2', ['x']).kind, 'correct')
  assert.equal(checkAlgebraInput('2*(l+b)', '2l + 2b', ['l', 'b']).kind, 'correct')
  assert.equal(checkAlgebraInput('2l+2b', '2*(l+b)', ['l', 'b']).kind, 'correct')
  assert.equal(checkAlgebraInput('l*b*h', 'l*b*h', ['l', 'b', 'h']).kind, 'correct')
  assert.equal(checkAlgebraInput('l*b*h', 'l*b + h', ['l', 'b', 'h']).kind, 'incorrect')
  assert.equal(checkAlgebraInput('−2(x − 3)', '-2x + 6', ['x']).kind, 'correct')
  assert.equal(checkAlgebraInput('x*x + 2x + 1', '(x+1)^2', ['x']).kind, 'correct')
  assert.equal(checkAlgebraInput('x/x', '1', ['x']).kind, 'correct')
  assert.equal(checkAlgebraInput('x + 3', 'x + 3').kind, 'correct')

  // Constante antwoorden werken met en zonder variabelen.
  const constant = checkAlgebraInput('21', '21')
  assert.equal(constant.kind, 'correct')
  assert.equal(constant.message, 'Juist!')
  assert.equal(checkAlgebraInput('22', '21').kind, 'incorrect')
  assert.equal(checkAlgebraInput('7', '7', ['x']).kind, 'correct')
  assert.equal(checkAlgebraInput('x + 5', '7', ['x']).kind, 'incorrect')
  assert.equal(checkAlgebraInput('x + 7 - x', '7', ['x']).kind, 'correct')

  // sqrt en pi als constante, met minstens zes geldige proefwaarden.
  assert.equal(checkAlgebraInput('sqrt(A / pi)', 'sqrt(A/pi)', ['A']).kind, 'correct')
  assert.equal(checkAlgebraInput('sqrt(4*A/pi)', '2*sqrt(A/pi)', ['A']).kind, 'correct')
  assert.equal(checkAlgebraInput('sqrt(x)', 'x', ['x']).kind, 'incorrect')
  assert.equal(checkAlgebraInput('sqrt(x)', 'sqrt(x)', ['x']).kind, 'correct')

  // Domeinfouten: bij te weinig vergelijkbare waarden volgt een melding.
  const undefinedEverywhere = checkAlgebraInput('sqrt(x)', '1/(x-x)', ['x'])
  assert.equal(undefinedEverywhere.kind, 'invalid')
  assert.match(undefinedEverywhere.message, /voldoende waarden/)
  assert.equal(checkAlgebraInput('1/x', '1/x', ['x']).kind, 'correct')
  assert.equal(checkAlgebraInput('1/x', 'x', ['x']).kind, 'incorrect')
})

test('checkAlgebraInput meldt lege, ongeldige en onbekende invoer', () => {
  assert.deepEqual(checkAlgebraInput('', '2x', ['x']),
    { kind: 'empty', message: 'Typ een uitdrukking.', expected: '2x' })
  assert.deepEqual(checkAlgebraInput('   ', '2x', ['x']),
    { kind: 'empty', message: 'Typ een uitdrukking.', expected: '2x' })
  assert.deepEqual(checkAlgebraInput('2y', '2x', ['x']),
    { kind: 'invalid', message: 'Onbekende letter "y".', expected: '2x' })
  assert.deepEqual(checkAlgebraInput('x=2', '2', ['x']),
    { kind: 'invalid', message: 'Typ alleen de uitdrukking, zonder "=".', expected: '2' })
  assert.deepEqual(checkAlgebraInput('2 +', '2', ['x']),
    { kind: 'invalid', message: 'De uitdrukking is niet volledig of ongeldig.', expected: '2' })
  assert.deepEqual(checkAlgebraInput('2 ? 3', '2', ['x']),
    { kind: 'invalid', message: 'Onbekend teken "?".', expected: '2' })
  assert.equal(checkAlgebraInput('7', '', ['x']).kind, 'invalid')
  assert.equal(checkAlgebraInput('7', '7', 'x').kind, 'invalid')
  assert.equal(checkAlgebraInput('7', '7', ['x', 'x']).kind, 'correct')
})

test('algebraLatex geeft LaTeX met decimalen, = en · en null bij fouten', () => {
  assert.equal(algebraLatex('3x + 2x - 4'), String.raw`3\cdot x+2\cdot x-4`)
  assert.equal(algebraLatex('2*(l+b)'), String.raw`2\cdot\left(l+b\right)`)
  assert.equal(algebraLatex('A = l * w'), String.raw`A=l\cdot w`)
  assert.equal(algebraLatex('A = pi * r^2'), String.raw`A=\pi\cdot{ r}^{2}`)
  assert.equal(algebraLatex('0,5x + 1,25'), String.raw`0{,}5\cdot x+1{,}25`)
  assert.equal(algebraLatex('sqrt(A / pi)'), String.raw`\sqrt{\frac{A}{\pi}}`)
  assert.equal(algebraLatex('E / c^2'), String.raw`\frac{ E}{{ c}^{2}}`)
  assert.equal(algebraLatex('(x+1)^2'), String.raw`{\left( x+1\right)}^{2}`)
  assert.equal(algebraLatex(''), null)
  assert.equal(algebraLatex('2 +'), null)
  assert.equal(algebraLatex('x = '), null)
  assert.equal(algebraLatex('x ? 2'), null)
  for (const expression of ['3x + 2x - 4', '2*(l+b)', 'A = pi * r^2', '0,5x + 1,25', 'sqrt(A / pi)']) {
    const latex = algebraLatex(expression)
    assert.doesNotMatch(latex, /\\mathrm/, expression)
    assert.doesNotMatch(latex, /\d\.\d/, expression)
    const rendered = parseMathText(inlineMath(latex))
    assert.equal(rendered[0].type, 'math')
    assert.match(rendered[0].html, /<math/)
  }
})

test('algebra.js gebruikt mathjs maar geen eval of new Function', () => {
  assert.doesNotMatch(source, /\beval\s*\(/)
  assert.doesNotMatch(source, /new\s+Function\s*\(/)
  assert.match(source, /from 'mathjs'/)
})

test('kinds en labTypes bevatten het algebra-lab met de standaardwaarden', () => {
  assert.ok(labTypeIds.includes('algebra'))
  assert.equal(labTypes.algebra.label, 'Uitdrukkingen herleiden en invullen')
  assert.deepEqual(labTypes.algebra.defaults, {
    problems: [{
      id: 'herleiden',
      expression: '3x + 2x - 4',
      variables: ['x'],
      steps: [{
        prompt: 'Herleid de uitdrukking.',
        expected: '5x - 4',
        hint: 'Tel de gelijksoortige termen 3x en 2x op.',
        explanation: '3x + 2x = 5x, dus 3x + 2x - 4 = 5x - 4.',
      }],
    }],
  })
  checkAlgebraLab(labTypes.algebra.defaults, 'labTypes.algebra.defaults')
})

test('checkAlgebraLab aanvaardt een geldige configuratie en weigert fouten', () => {
  const makeLab = () => structuredClone(labTypes.algebra.defaults)
  const invalidCases = [
    ['ontbrekende problems', lab => { delete lab.problems }, /lab\.problems: verwacht één tot vier opgaven/],
    ['lege problems', lab => { lab.problems = [] }, /lab\.problems: verwacht één tot vier opgaven/],
    ['te veel problems', lab => {
      for (let i = 1; i < 5; i++) {
        const copy = structuredClone(lab.problems[0])
        copy.id = `extra-${i}`
        lab.problems.push(copy)
      }
    }, /lab\.problems: verwacht één tot vier opgaven/],
    ['problem geen object', lab => { lab.problems[0] = null }, /lab\.problems\[0\]: verwacht een opgaveobject/],
    ['ontbrekende id', lab => { delete lab.problems[0].id }, /lab\.problems\[0\]\.id: tekst ontbreekt/],
    ['lege id', lab => { lab.problems[0].id = '  ' }, /lab\.problems\[0\]\.id: tekst ontbreekt/],
    ['dubbele id', lab => {
      const copy = structuredClone(lab.problems[0])
      copy.expression = 'x + 1'
      copy.steps = [{ prompt: 'Herleid.', expected: 'x + 1' }]
      lab.problems.push(copy)
    }, /lab\.problems\[1\]\.id: dubbele waarde "herleiden"/],
    ['zonder context en expression', lab => { delete lab.problems[0].expression },
      /lab\.problems\[0\]: verwacht minstens context of expression/],
    ['lege context', lab => { lab.problems[0].context = ' ' }, /lab\.problems\[0\]\.context: tekst ontbreekt/],
    ['ongeldige expression', lab => { lab.problems[0].expression = '2 +' },
      /lab\.problems\[0\]\.expression: ongeldige uitdrukking/],
    ['onbekend teken in expression', lab => { lab.problems[0].expression = 'x ? 2' },
      /lab\.problems\[0\]\.expression: ongeldige uitdrukking \(Onbekend teken "\?"\.\)/],
    ['variables geen letters', lab => { lab.problems[0].variables = ['xy'] },
      /lab\.problems\[0\]\.variables: verwacht een lijst losse letters/],
    ['dubbele variables', lab => { lab.problems[0].variables = ['x', 'x'] },
      /lab\.problems\[0\]\.variables: dubbele waarde/],
    ['expected buiten variables', lab => { lab.problems[0].variables = ['y'] },
      /lab\.problems\[0\]\.steps\[0\]\.expected: ongeldige uitdrukking \(Onbekende letter "x"\.\)/],
    ['ontbrekende steps', lab => { delete lab.problems[0].steps },
      /lab\.problems\[0\]\.steps: verwacht één tot vier stappen/],
    ['lege steps', lab => { lab.problems[0].steps = [] },
      /lab\.problems\[0\]\.steps: verwacht één tot vier stappen/],
    ['te veel steps', lab => {
      const copy = structuredClone(lab.problems[0].steps[0])
      for (let i = 0; i < 4; i++) lab.problems[0].steps.push(copy)
    }, /lab\.problems\[0\]\.steps: verwacht één tot vier stappen/],
    ['step geen object', lab => { lab.problems[0].steps[0] = null },
      /lab\.problems\[0\]\.steps\[0\]: verwacht een stapobject/],
    ['lege prompt', lab => { lab.problems[0].steps[0].prompt = ' ' },
      /steps\[0\]\.prompt: tekst ontbreekt/],
    ['lege expected', lab => { lab.problems[0].steps[0].expected = '' },
      /steps\[0\]\.expected: tekst ontbreekt/],
    ['ongeldige expected', lab => { lab.problems[0].steps[0].expected = '5x -' },
      /steps\[0\]\.expected: ongeldige uitdrukking/],
    ['expected met gelijkheidsteken', lab => { lab.problems[0].steps[0].expected = 'x = 5' },
      /steps\[0\]\.expected: ongeldige uitdrukking \(Typ alleen de uitdrukking, zonder "="\.\)/],
    ['expected niet berekenbaar', lab => { lab.problems[0].steps[0].expected = '1/(x-x)' },
      /steps\[0\]\.expected: ongeldige uitdrukking \(De uitdrukking kan niet gecontroleerd worden bij voldoende waarden\.\)/],
    ['hint geen tekst', lab => { lab.problems[0].steps[0].hint = 42 },
      /steps\[0\]\.hint: tekst ontbreekt/],
    ['lege explanation', lab => { lab.problems[0].steps[0].explanation = ' ' },
      /steps\[0\]\.explanation: tekst ontbreekt/],
  ]
  for (const [name, change, diagnosis] of invalidCases) {
    const lab = makeLab()
    change(lab)
    assert.throws(() => checkAlgebraLab(lab, 'lab'), diagnosis, name)
  }
  const valid = makeLab()
  checkAlgebraLab(valid, 'lab')
})

test('Alle zeven lesbestanden bestaan en hebben de verplichte ABC-opbouw', async () => {
  for (const id of LESSON_IDS) {
    assert.ok(existsSync(new URL(`../lessen/${id}/index.html`, import.meta.url)), `${id}: lessen/${id}/index.html`)
    assert.ok(existsSync(new URL(`../docs/lessen/${id}.md`, import.meta.url)), `${id}: docs/lessen/${id}.md`)
    const lessonSource = readFileSync(new URL(`../src/lessons/${id}.js`, import.meta.url), 'utf8')
    const [firstLine, secondLine] = lessonSource.split(/\r?\n/)
    assert.match(firstLine, /^\/\/ Wiskunde .+ · (I-Wis-a|II-WisS''-d) LPD (29|31|32|18|20|27|B6) \(.+\)\.$/, `${id}: kopregel`)
    assert.equal(secondLine, '// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.')
    assert.equal(lessonSource.includes('Nando'), false, `${id}: geen Nando-verwijzing in het lesbestand`)

    const board = await loadLesson(id)
    assert.equal(board.subject, 'Wiskunde', id)
    assert.ok(typeof board.title === 'string' && board.title.trim().endsWith('?'), `${id}: board.title is een vraagzin`)
    assert.equal(board.objectives.length, 3, `${id}: drie doelen`)
    for (const [index, goal] of board.objectives.entries()) {
      assert.ok(goal.prefix.startsWith('Ik kan '), `${id}: doel ${index + 1} begint met Ik kan`)
      assert.ok(typeof goal.verb === 'string' && goal.verb.trim(), `${id}: doel ${index + 1} heeft een werkwoord`)
      assert.ok(typeof goal.suffix === 'string' && goal.suffix.trim(), `${id}: doel ${index + 1} heeft een slot`)
    }
    assert.deepEqual(board.phases.map(phase => phase.id), ['A', 'B', 'C'], id)
    const cards = board.phases.flatMap(phase => phase.cards)
    assert.deepEqual(cards.map(card => card.kind),
      ['recall', 'presentation', 'lab', 'paper', 'exit', 'reflection'], `${id}: ABC-volgorde`)
    assert.deepEqual(cards.map(card => card.id),
      ['aflezen', 'uitleg', 'lab', 'schrift', 'exit', 'terugblik'], `${id}: kaart-id's`)

    const [recall, presentation, labCard, paper, exit, reflection] = cards
    assert.equal(recall.thinkSeconds, 40, id)
    assert.equal(recall.questions.length, 2, `${id}: twee retrievalvragen`)
    assert.equal(new Set(recall.questions.map(question => question.id)).size, 2)
    for (const [index, question] of recall.questions.entries()) {
      assert.ok(question.prompt.trim() && question.answer.trim(), `${id}: vraag ${index + 1} volledig`)
      assert.equal(question.options, undefined, `${id}: geen antwoordkeuzes in A1`)
      if (index === 1) assert.equal(question.visualization, undefined, `${id}: tweede vraag zonder visualisatie`)
      if (question.visualization) {
        assert.ok(['arithmetic', 'number-line', 'linear-function', 'quadratic-function', 'linear-system',
          'triangle-figure', 'angle-figure', 'histogram', 'dot-plot', 'equation-figure'].includes(question.visualization.type),
        `${id}: bekende visualisatie`)
      }
    }

    assert.equal(presentation.slides[0].layout, 'title', `${id}: eerste dia is titel`)
    assert.ok(presentation.slides[0].title && presentation.slides[0].subtitle, `${id}: titel en ondertitel`)
    assert.ok(presentation.slides.some(slide => slide.layout === 'predict'
      && typeof slide.question === 'string' && slide.question.trim()
      && typeof slide.revealText === 'string' && slide.revealText.trim()),
    `${id}: minstens één predict-dia met onthulling`)
    for (const slide of presentation.slides) {
      if (slide.layout === 'equation-solver') {
        assert.ok(slide.steps.length >= 1 && slide.steps.length <= 4,
          `${id}: equation-solver heeft hoogstens vier regels`)
        for (const step of slide.steps) {
          if (step.formula !== undefined) {
            assert.ok(step.formula.startsWith('\\(') && step.formula.endsWith('\\)'),
              `${id}: formule in equation-solver gebruikt inline-delimiters`)
          }
          if (step.annotation !== undefined) {
            assert.ok(typeof step.annotation === 'string' && step.annotation.trim(),
              `${id}: annotatie in equation-solver is tekst`)
          }
        }
        // Formule en annotatie worden via MathText getoond; de rest van de dia is v-html.
        const rest = slide.steps.map(({ formula, annotation, ...step }) => step)
        walkStrings({ ...slide, steps: rest }, (text, path) => {
          assert.ok(!text.includes('\\('), `${id}: ${path} is v-html en bevat geen MathText-delimiters`)
        })
      } else {
        walkStrings(slide, (text, path) => {
          assert.ok(!text.includes('\\('), `${id}: ${path} is v-html en bevat geen MathText-delimiters`)
        })
      }
    }

    const lab = labCard.lab
    assert.equal(lab.type, 'algebra', `${id}: labtype algebra`)
    checkAlgebraLab(lab, `${id}.lab`)
    assert.ok(lab.problems.length >= 3 && lab.problems.length <= 4, `${id}: drie of vier labopgaven`)
    for (const [problemIndex, problem] of lab.problems.entries()) {
      assert.ok(problem.context || problem.expression,
        `${id}: labopgave ${problemIndex + 1} heeft context of expression`)
      if (problem.expression !== undefined) {
        assert.equal(parseAlgebra(problem.expression).kind, 'parsed',
          `${id}: labopgave ${problemIndex + 1} expression parseert`)
      }
      assert.ok(problem.steps.length >= 1 && problem.steps.length <= 4)
      for (const [stepIndex, step] of problem.steps.entries()) {
        assert.ok(step.prompt.trim(), `${id}: prompt ${problemIndex + 1}.${stepIndex + 1}`)
        assert.ok(step.expected.trim(), `${id}: expected ${problemIndex + 1}.${stepIndex + 1}`)
        assert.ok(step.hint.trim(), `${id}: hint ${problemIndex + 1}.${stepIndex + 1}`)
        assert.ok(step.explanation.trim(), `${id}: explanation ${problemIndex + 1}.${stepIndex + 1}`)
        const checked = checkAlgebraInput(step.expected, step.expected, problem.variables)
        assert.equal(checked.kind, 'correct',
          `${id}: expected ${problemIndex + 1}.${stepIndex + 1} is berekenbaar (${checked.message})`)
      }
    }

    assert.equal(paper.instructions.length, 6, `${id}: zes verplichte opdrachten`)
    assert.equal(paper.extraInstructions.length, 1, `${id}: één extra opdracht`)
    for (const instruction of [...paper.instructions, ...paper.extraInstructions]) {
      assert.ok(instruction.trim(), `${id}: opdracht is niet leeg`)
      assert.doesNotMatch(instruction, /^Extra:/, `${id}: geen voorvoegsel Extra:`)
    }
    assert.match(paper.instructions.join(' '), /leerling|fout|wat gaat er fout|foutenanalyse|verbeter/i,
      `${id}: minstens één foutenanalyse-opdracht`)

    assert.ok(exit.prompt.trim(), `${id}: exitticket heeft een vraag`)
    assert.equal(exit.options.length, 4, `${id}: vier exitticketopties`)
    assert.equal(new Set(exit.options).size, 4, `${id}: unieke exitticketopties`)
    assert.ok(Number.isInteger(exit.answerIndex) && exit.answerIndex >= 0 && exit.answerIndex < 4,
      `${id}: geldige answerIndex`)
    assert.deepEqual({ id: reflection.id, kind: reflection.kind, title: reflection.title },
      { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' })

    // Alle MathText-teksten in de les zijn geldig; geen Nando-verwijzing in leerlingteksten.
    walkStrings(board, (text, path) => {
      try {
        parseMathText(text)
      } catch (error) {
        assert.fail(`${id} · ${path}: ongeldige formule: ${error.message}`)
      }
    })
    assert.doesNotMatch(JSON.stringify(board), /Nando|Willebroek/i, `${id}: eigen materiaal`)
  }
})

test('De zeven lessen passen door de gedeelde lescontrole', async () => {
  const entries = LESSON_IDS.map(id => ({
    id,
    title: LESSON_TITLES[id],
    label: 'controle',
    subjectId: 'wiskunde',
    classIds: ['demoklas'],
    path: `lessen/${id}/`,
    load: async () => ({ board: await loadLesson(id) }),
  }))
  await validateLessons(entries)
})

test('AlgebraLab.vue gebruikt de standaardwaarden, voortgang en feedback', () => {
  const component = readFileSync(new URL('../src/labs/AlgebraLab.vue', import.meta.url), 'utf8')
  assert.match(component, /class="algebra-lab"/)
  assert.match(component, /labTypes\.algebra\.defaults\.problems/)
  assert.match(component, /data-progress="problem"/)
  assert.match(component, /data-progress="step"/)
  assert.match(component, /autocomplete="off"/)
  assert.match(component, /role="status"/)
  assert.match(component, /Controleer/)
  assert.match(component, /Volgende stap/)
  assert.match(component, /Volgende opgave/)
  assert.match(component, /Opnieuw/)
  assert.match(component, /checkAlgebraInput/)
  assert.match(component, /algebraLatex/)
})
