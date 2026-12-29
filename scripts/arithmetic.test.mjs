import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { lessons } from '../src/data/catalog.js'
import { parseMathText } from '../src/guided/math.js'
import { inlineMath } from '../src/guided/rational.js'
import {
  arithmeticLatex, checkArithmeticInput, evaluateArithmetic, formatArithmeticResult, normalizeArithmetic, parseArithmetic,
} from '../src/labs/arithmetic.js'
import { labTypeIds, labTypes } from '../src/labs/kinds.js'
import { validateLessons } from './lesson-contract.mjs'

const source = readFileSync(new URL('../src/labs/arithmetic.js', import.meta.url), 'utf8')

function valueOf(expression) {
  const result = evaluateArithmetic(expression)
  assert.equal(result.kind, 'value', `${JSON.stringify(expression)}: ${result.message ?? result.kind}`)
  return result.value
}

test('Voorrang van bewerkingen, haakjes en unaire tekens', () => {
  assert.deepEqual(valueOf('2 + 3 * 4'), [14, 1])
  assert.deepEqual(valueOf('2 * 3 + 4'), [10, 1])
  assert.deepEqual(valueOf('(2 + 3) * 4'), [20, 1])
  assert.deepEqual(valueOf('20 - 6 / 2'), [17, 1])
  assert.deepEqual(valueOf('2 * 3 / 4'), [3, 2])
  assert.deepEqual(valueOf('8 / 4 / 2'), [1, 1])
  assert.deepEqual(valueOf('10 - 2 - 3'), [5, 1])
  assert.deepEqual(valueOf('6 : 2'), [3, 1])
  assert.deepEqual(valueOf('2 / 3 * 3'), [2, 1])
  assert.deepEqual(valueOf('-3 * ((-2) + 6)'), [-12, 1])
  assert.deepEqual(valueOf('-(3 + 5)'), [-8, 1])
  assert.deepEqual(valueOf('+3 + 2'), [5, 1])
  assert.deepEqual(valueOf('--3'), [3, 1])
  assert.deepEqual(valueOf('-+3'), [-3, 1])
  assert.deepEqual(valueOf('0 - 4'), [-4, 1])
})

test('Negatieve getallen en dubbele tekens: -1 is niet gelijk aan 1', () => {
  assert.deepEqual(valueOf('-1'), [-1, 1])
  assert.deepEqual(valueOf('1'), [1, 1])
  assert.deepEqual(valueOf('-3 - (-5)'), [2, 1])
  assert.deepEqual(valueOf('6 + (-9)'), [-3, 1])
  assert.deepEqual(valueOf('-3 * -4'), [12, 1])
  assert.deepEqual(valueOf('-12 / -4'), [3, 1])
  assert.deepEqual(valueOf('(-12):(-4)'), [3, 1])
  assert.deepEqual(valueOf('(-8) - (-8)'), [0, 1])

  const wrong = checkArithmeticInput('-1', '1')
  assert.equal(wrong.kind, 'incorrect')
  assert.equal(wrong.message, 'Niet juist.')
  assert.deepEqual(wrong.value, [-1, 1])
  assert.deepEqual(wrong.expected, [1, 1])
  assert.equal(checkArithmeticInput('1', '-1').kind, 'incorrect')

  const right = checkArithmeticInput('-1', '-1')
  assert.equal(right.kind, 'correct')
  assert.equal(right.message, 'Juist!')
  assert.deepEqual(right.value, [-1, 1])
  assert.deepEqual(right.expected, [-1, 1])
})

test('Decimalen met komma of punt blijven exact', () => {
  assert.deepEqual(valueOf('0,1 + 0,2'), [3, 10])
  assert.deepEqual(valueOf('0.1 + 0.2'), [3, 10])
  assert.deepEqual(valueOf('0,3'), [3, 10])
  assert.deepEqual(valueOf('1,5 + 0,25'), [7, 4])
  assert.deepEqual(valueOf('1.5 + 0.25'), [7, 4])
  assert.deepEqual(valueOf('2,5 * 4'), [10, 1])
  assert.deepEqual(valueOf('12,5'), [25, 2])
  assert.equal(checkArithmeticInput('0.5', '0,5').kind, 'correct')
  assert.equal(checkArithmeticInput('0,1 + 0,2', '0,3').kind, 'correct')

  assert.deepEqual(evaluateArithmetic('0,'), { kind: 'invalid', message: 'Er ontbreekt een cijfer na de komma.' })
  assert.deepEqual(evaluateArithmetic('0.'), { kind: 'invalid', message: 'Er ontbreekt een cijfer na de punt.' })
  assert.deepEqual(evaluateArithmetic(',5'), { kind: 'invalid', message: 'Er ontbreekt een getal voor de komma of punt.' })
  assert.deepEqual(evaluateArithmetic('1,2,3'), { kind: 'invalid', message: 'Gebruik één decimaalteken per getal.' })
})

test('Breuken en equivalentie: 2/4 en 0,5 zijn dezelfde waarde', () => {
  assert.deepEqual(valueOf('2/4'), [1, 2])
  assert.deepEqual(valueOf('3/6'), [1, 2])
  assert.deepEqual(valueOf('1/3 + 1/6'), [1, 2])
  assert.deepEqual(valueOf('2/3 * 3/4'), [1, 2])
  assert.deepEqual(valueOf('(1/2) / (1/4)'), [2, 1])

  const equivalent = checkArithmeticInput('2/4', '0,5')
  assert.equal(equivalent.kind, 'correct')
  assert.equal(equivalent.message, 'Juist!')
  assert.deepEqual(equivalent.value, [1, 2])
  assert.deepEqual(equivalent.expected, [1, 2])
  assert.equal(checkArithmeticInput('0,5', '2/4').kind, 'correct')
  assert.equal(checkArithmeticInput('-2/4', '-0,5').kind, 'correct')
  assert.equal(checkArithmeticInput('-6', '(-2) * 3').kind, 'correct')
  assert.equal(checkArithmeticInput('6', '(-24) / (-4)').kind, 'correct')

  const rounded = checkArithmeticInput('1/3', '0,333')
  assert.equal(rounded.kind, 'incorrect')
  assert.equal(rounded.message, 'Niet juist.')
})

test('Machten, vierkantswortels, absolute waarde en procenten blijven exact', () => {
  assert.deepEqual(valueOf('2^3'), [8, 1])
  assert.deepEqual(valueOf('(-3)^2'), [9, 1])
  assert.deepEqual(valueOf('-3^2'), [-9, 1], 'de macht gaat voor het minteken')
  assert.deepEqual(valueOf('2^-3'), [1, 8])
  assert.deepEqual(valueOf('2^3^2'), [512, 1], 'machten zijn rechts associatief')
  assert.deepEqual(valueOf('(2/3)^2'), [4, 9])
  assert.deepEqual(valueOf('10^-2'), [1, 100])
  assert.deepEqual(valueOf('2^0'), [1, 1])
  assert.deepEqual(valueOf('sqrt(144)'), [12, 1])
  assert.deepEqual(valueOf('√144'), [12, 1])
  assert.deepEqual(valueOf('sqrt(9/16)'), [3, 4])
  assert.deepEqual(valueOf('sqrt(0)'), [0, 1])
  assert.deepEqual(valueOf('abs(-2/3)'), [2, 3])
  assert.deepEqual(valueOf('abs(5)'), [5, 1])
  assert.deepEqual(valueOf('15%'), [3, 20])
  assert.deepEqual(valueOf('15% * 240'), [36, 1])
  assert.deepEqual(valueOf('3/4 * 100'), [75, 1])
  assert.deepEqual(valueOf('3 + 2^2 * 5'), [23, 1])
  assert.equal(checkArithmeticInput('sqrt(16)', '4').kind, 'correct')
  assert.equal(checkArithmeticInput('2^4', '16').kind, 'correct')
  assert.equal(checkArithmeticInput('2^4', '8').kind, 'incorrect')
  assert.equal(checkArithmeticInput('15% * 80', '12').kind, 'correct')
  assert.equal(checkArithmeticInput('1/2', '2^-1').kind, 'correct')

  assert.deepEqual(evaluateArithmetic('sqrt(20)'),
    { kind: 'invalid', message: 'De vierkantswortel is niet exact.' })
  assert.deepEqual(evaluateArithmetic('sqrt(-4)'),
    { kind: 'invalid', message: 'De vierkantswortel van een negatief getal bestaat niet in de reële getallen.' })
  assert.deepEqual(evaluateArithmetic('2^(1/2)'),
    { kind: 'invalid', message: 'De exponent moet een geheel getal zijn.' })
  assert.deepEqual(evaluateArithmetic('0^0'),
    { kind: 'invalid', message: 'Nul tot de macht nul kan niet.' })
  assert.deepEqual(evaluateArithmetic('0^-1'),
    { kind: 'division-by-zero', message: 'Delen door nul kan niet.' })
  assert.deepEqual(evaluateArithmetic('2^1001'),
    { kind: 'invalid', message: 'De exponent is te groot.' })
  assert.deepEqual(evaluateArithmetic('foo(2)'),
    { kind: 'invalid', message: 'Onbekend teken "foo".' })
  assert.equal(arithmeticLatex('2^3 * sqrt(9) + (-3)^2'),
    String.raw`2^{3} \cdot \sqrt{9} + (-3)^{2}`)
  assert.equal(arithmeticLatex('√9 + abs(-2)'), String.raw`\sqrt{9} + \left|-2\right|`)
  assert.equal(arithmeticLatex('15% * 240'), String.raw`15\% \cdot 240`)
})

test('Deling door nul wordt apart gemeld', () => {
  assert.deepEqual(evaluateArithmetic('1 / 0'), { kind: 'division-by-zero', message: 'Delen door nul kan niet.' })
  assert.deepEqual(evaluateArithmetic('1 : (2 - 2)'), { kind: 'division-by-zero', message: 'Delen door nul kan niet.' })
  assert.deepEqual(evaluateArithmetic('0/0'), { kind: 'division-by-zero', message: 'Delen door nul kan niet.' })
  assert.deepEqual(evaluateArithmetic('1 / -0'), { kind: 'division-by-zero', message: 'Delen door nul kan niet.' })

  const checked = checkArithmeticInput('1/0', '1')
  assert.equal(checked.kind, 'division-by-zero')
  assert.equal(checked.message, 'Delen door nul kan niet.')
  assert.deepEqual(checked.expected, [1, 1])
  assert.equal('value' in checked, false)

  const badExpected = checkArithmeticInput('1', '1/0')
  assert.equal(badExpected.kind, 'invalid')
  assert.equal(badExpected.message, 'De verwachte uitdrukking is ongeldig.')
})

test('Lege en ongeldige invoer leveren korte Nederlandse meldingen', () => {
  for (const empty of ['', '   ', undefined, null]) {
    assert.deepEqual(evaluateArithmetic(empty), { kind: 'empty', message: 'Typ een getal of een uitdrukking.' })
  }
  assert.deepEqual(evaluateArithmetic('2 +'), { kind: 'invalid', message: 'De uitdrukking is niet volledig.' })
  assert.deepEqual(evaluateArithmetic('x + 1'), { kind: 'invalid', message: 'Onbekend teken "x".' })
  assert.deepEqual(evaluateArithmetic('2 3'), { kind: 'invalid', message: 'Tussen twee getallen ontbreekt een bewerkingsteken.' })
  assert.deepEqual(evaluateArithmetic('2(3)'), { kind: 'invalid', message: 'Zet een bewerkingsteken voor de haakjes.' })
  assert.deepEqual(evaluateArithmetic('(2 + 3'), { kind: 'invalid', message: 'Er ontbreekt een sluitend haakje.' })
  assert.deepEqual(evaluateArithmetic('2 + 3)'), { kind: 'invalid', message: 'Er staat een sluitend haakje te veel.' })
  assert.deepEqual(evaluateArithmetic('()'), { kind: 'invalid', message: 'Er ontbreekt een getal tussen de haakjes.' })
  assert.deepEqual(evaluateArithmetic('2 + * 3'), { kind: 'invalid', message: 'Er ontbreekt een getal.' })
  assert.deepEqual(evaluateArithmetic('2 + )'), { kind: 'invalid', message: 'Er ontbreekt een getal voor het haakje.' })
  assert.deepEqual(evaluateArithmetic('2 ** 3'), { kind: 'invalid', message: 'Er ontbreekt een getal.' })
  assert.deepEqual(evaluateArithmetic('99999999999999999999'), { kind: 'invalid', message: 'Het getal is te groot.' })

  const empty = checkArithmeticInput('', '2')
  assert.equal(empty.kind, 'empty')
  assert.equal(empty.message, 'Typ een getal of een uitdrukking.')
  assert.deepEqual(empty.expected, [2, 1])
  assert.equal(checkArithmeticInput('2 +', '2').kind, 'invalid')
  assert.equal(checkArithmeticInput('x', '2').kind, 'invalid')
})

test('U+2212 en de tekens ×, · en ÷ worden genormaliseerd', () => {
  assert.equal(normalizeArithmetic('  −3 × (−5)  '), '-3 * (-5)')
  assert.equal(normalizeArithmetic('6 ÷ 2 · 3'), '6 / 2 * 3')
  assert.equal(evaluateArithmetic('−1').normalized, '-1')
  assert.deepEqual(valueOf('−1'), [-1, 1])
  assert.deepEqual(valueOf('−3 − (−5)'), [2, 1])
  assert.deepEqual(valueOf('−3 × (−5)'), [15, 1])
  assert.deepEqual(valueOf('6 ÷ 2'), [3, 1])
  assert.deepEqual(valueOf('6 · 2'), [12, 1])
  assert.equal(checkArithmeticInput('−1', '-1').kind, 'correct')
  assert.equal(checkArithmeticInput('−3 − (−5)', '2').kind, 'correct')
  assert.equal(checkArithmeticInput('−3 − (−5)', '−2').kind, 'incorrect')
})

test('De parser bewaart de structuur en gebruikt geen eval, new Function of mathjs', () => {
  const parsed = parseArithmetic('2 + 3 * 4')
  assert.equal(parsed.kind, 'parsed')
  assert.equal(parsed.ast.type, 'binary')
  assert.equal(parsed.ast.operator, '+')
  assert.equal(parsed.ast.right.type, 'binary')
  assert.equal(parsed.ast.right.operator, '*')

  const terms = parseArithmetic('-3 - (-5)')
  assert.equal(terms.kind, 'parsed')
  assert.equal(terms.ast.operator, '-')
  assert.equal(terms.ast.left.operator, '-')
  assert.equal(terms.ast.right.operator, '-')
  assert.deepEqual(parseArithmetic(''), { kind: 'empty', message: 'Typ een getal of een uitdrukking.' })

  assert.doesNotMatch(source, /\beval\s*\(/)
  assert.doesNotMatch(source, /new\s+Function\s*\(/)
  assert.doesNotMatch(source, /from\s+['"]mathjs['"]/)
})

test('formatArithmeticResult en arithmeticLatex geven exacte wiskundenotatie', () => {
  assert.equal(formatArithmeticResult([-1, 1]), '−1')
  assert.equal(formatArithmeticResult([1, -2]), '−1/2')
  assert.equal(formatArithmeticResult([2, 4]), '1/2')
  assert.equal(formatArithmeticResult([0, -5]), '0')
  assert.equal(formatArithmeticResult(-3), '−3')
  assert.equal(formatArithmeticResult(3), '3')
  assert.equal(formatArithmeticResult([-3, 1], { latex: true }), '-3')
  assert.equal(formatArithmeticResult([-1, 2], { latex: true }), String.raw`-\frac{1}{2}`)
  assert.equal(formatArithmeticResult([2, 4], { latex: true }), String.raw`\frac{1}{2}`)
  assert.equal(formatArithmeticResult([1, 0]), null)
  assert.equal(formatArithmeticResult([1, 2, 3]), null)
  assert.equal(formatArithmeticResult(1.5), null)
  assert.equal(formatArithmeticResult(null), null)
  assert.equal(formatArithmeticResult(undefined), null)

  assert.equal(arithmeticLatex('-7 + 4'), '-7 + 4')
  assert.equal(arithmeticLatex('-8 + (-2) * 3'), String.raw`-8 + (-2) \cdot 3`)
  assert.equal(arithmeticLatex('(-24) / (-4) - (-5)'), String.raw`\frac{-24}{-4} - (-5)`)
  assert.equal(arithmeticLatex('-3 * ((-2) + 6)'), String.raw`(-3) \cdot (-2 + 6)`)
  assert.equal(arithmeticLatex('0,5 + 1.25'), '0{,}5 + 1{,}25')
  assert.equal(arithmeticLatex('6 : 2'), String.raw`6 \div 2`)
  assert.equal(arithmeticLatex('−5 − (−8)'), '-5 - (-8)')
  assert.equal(arithmeticLatex('2 +'), null)
  assert.equal(arithmeticLatex(''), null)

  const rendered = parseMathText(inlineMath(arithmeticLatex('-3 * ((-2) + 6)')))
  assert.equal(rendered[0].type, 'math')
  assert.match(rendered[0].html, /<math/)
})

test('kinds en registry registreren het labtype arithmetic', () => {
  assert.ok(labTypeIds.includes('arithmetic'))
  assert.equal(typeof labTypes.arithmetic.label, 'string')
  assert.ok(labTypes.arithmetic.label.length > 0)
  assert.equal(typeof labTypes.arithmetic.defaults, 'object')
  assert.ok(Array.isArray(labTypes.arithmetic.defaults.problems))
  assert.ok(labTypes.arithmetic.defaults.problems.length >= 1)

  const registry = readFileSync(new URL('../src/labs/registry.js', import.meta.url), 'utf8')
  assert.match(registry, /import ArithmeticLab from '\.\/ArithmeticLab\.vue'/)
  assert.match(registry, /arithmetic:\s*ArithmeticLab/)
})

function makeBoard() {
  return {
    subject: 'Wiskunde',
    title: 'Rekenen met negatieve getallen',
    objectives: [
      { prefix: 'Ik kan ', verb: 'optellen', suffix: ' met negatieve getallen.' },
      { prefix: 'Ik kan ', verb: 'vermenigvuldigen', suffix: ' met negatieve getallen.' },
      { prefix: 'Ik kan de volgorde ', verb: 'toepassen', suffix: ' bij negatieve getallen.' },
    ],
    phases: [
      {
        id: 'A', title: 'Instap', time: '15 min',
        cards: [
          {
            id: 'aflezen', kind: 'recall', title: 'Reken met wat je kent', thinkSeconds: 40,
            questions: [
              {
                id: 'som', prompt: 'Bereken -7 + 4.',
                visualization: { type: 'arithmetic', expression: '-7 + 4' },
                answer: '-3',
              },
              { id: 'teken', prompt: 'Bereken 6 + (-9).', answer: '-3' },
            ],
          },
          {
            id: 'uitleg', kind: 'presentation', title: 'Werk met de tekens',
            slides: [{ layout: 'title', title: 'Rekenen met negatieve getallen' }],
          },
        ],
      },
      {
        id: 'B', title: 'Verwerken', time: '30 min',
        cards: [
          {
            id: 'lab', kind: 'lab', title: 'Reken uit', heading: 'Reken stap voor stap.',
            prompt: 'Typ na elke stap de uitkomst.',
            lab: {
              type: 'arithmetic',
              problems: [
                {
                  id: 'product-eerst',
                  expression: '-8 + (-2) * 3',
                  steps: [
                    {
                      prompt: 'Bereken eerst (-2) * 3.',
                      expected: '(-2) * 3',
                      hint: 'Negatief × positief = negatief.',
                      explanation: '(-2) * 3 = -6.',
                    },
                    { prompt: 'Bereken -8 + (-6).', expected: '-8 + (-6)' },
                  ],
                },
                {
                  id: 'breuk',
                  expression: '1/2 + 1/4',
                  steps: [{ prompt: 'Bereken 1/2 + 1/4.', expected: '3/4' }],
                },
              ],
            },
          },
          {
            id: 'schrift', kind: 'paper', title: 'Reken in je schrift',
            instructions: ['Bereken -4 * (-6).'],
          },
        ],
      },
      {
        id: 'C', title: 'Afsluiting', time: '5 min',
        cards: [
          {
            id: 'exit', kind: 'exit', title: 'Bereken', prompt: 'Bereken -5 - (-8).',
            visualization: { type: 'arithmetic', expression: '-5 - (-8)' },
            options: ['-13', '-3', '3', '13'], answerIndex: 2,
          },
          { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
        ],
      },
    ],
  }
}

function makeEntry(board = makeBoard()) {
  return {
    id: 'reken-test',
    title: 'Rekenen test',
    label: 'Test',
    subjectId: 'wiskunde',
    classIds: ['demoklas'],
    path: 'lessen/reken-test/',
    load: async () => ({ board }),
  }
}

const labOf = board => board.phases.flatMap(phase => phase.cards).find(card => card.kind === 'lab').lab
const cardOf = (board, kind) => board.phases.flatMap(phase => phase.cards).find(card => card.kind === kind)

test('Het lescontract aanvaardt een geldige rekenles en de standaardconfiguratie', async () => {
  await validateLessons([makeEntry()])

  const board = makeBoard()
  cardOf(board, 'lab').lab = { type: 'arithmetic', ...structuredClone(labTypes.arithmetic.defaults) }
  await validateLessons([makeEntry(board)])
})

test('De les Rekenen met negatieve getallen voldoet aan het lescontract', async () => {
  const entry = lessons.find(item => item.id === 'rekenen-met-negatieve-getallen')
  assert.ok(entry, 'de les Rekenen met negatieve getallen staat in de catalogus')
  await validateLessons([entry])
})

const contractErrors = [
  ['ontbrekende problemenlijst', board => { delete labOf(board).problems }, /lab\.problems.*minstens 1/],
  ['problemen geen lijst', board => { labOf(board).problems = 'rekenen' }, /lab\.problems.*minstens 1/],
  ['te veel opgaven', board => {
    const problems = labOf(board).problems
    for (let i = 0; i < 3; i++) problems.push(structuredClone(problems[0]))
    problems.slice(1).forEach((problem, index) => { problem.id = `extra-${index}` })
  }, /lab\.problems.*één tot vier opgaven/],
  ['opgave zonder object', board => { labOf(board).problems[0] = null }, /problems\[0\].*opgaveobject/],
  ['ontbrekende id', board => { delete labOf(board).problems[0].id }, /problems\[0\]\.id.*tekst ontbreekt/],
  ['dubbele id', board => { labOf(board).problems[1].id = 'product-eerst' }, /problems\[1\]\.id.*dubbele/],
  ['lege uitdrukking', board => { labOf(board).problems[0].expression = '  ' }, /problems\[0\]\.expression.*tekst ontbreekt/],
  ['ongeldige uitdrukking', board => { labOf(board).problems[0].expression = '2 +' }, /problems\[0\]\.expression.*ongeldige uitdrukking/],
  ['onbekend teken in uitdrukking', board => { labOf(board).problems[0].expression = '2 + x' }, /problems\[0\]\.expression.*Onbekend teken/],
  ['deling door nul in uitdrukking', board => { labOf(board).problems[0].expression = '1/0' }, /problems\[0\]\.expression.*delen door nul/],
  ['ontbrekende stappen', board => { delete labOf(board).problems[0].steps }, /problems\[0\]\.steps.*minstens 1/],
  ['lege stappenlijst', board => { labOf(board).problems[0].steps = [] }, /problems\[0\]\.steps.*minstens 1/],
  ['te veel stappen', board => {
    const steps = labOf(board).problems[0].steps
    for (let i = 0; i < 3; i++) steps.push(structuredClone(steps[0]))
  }, /problems\[0\]\.steps.*één tot vier stappen/],
  ['stap zonder object', board => { labOf(board).problems[0].steps[0] = null }, /steps\[0\].*stapobject/],
  ['lege prompt', board => { labOf(board).problems[0].steps[0].prompt = ' ' }, /steps\[0\]\.prompt.*tekst ontbreekt/],
  ['ontbrekende expected', board => { delete labOf(board).problems[0].steps[0].expected }, /steps\[0\]\.expected.*tekst ontbreekt/],
  ['lege expected', board => { labOf(board).problems[0].steps[0].expected = '' }, /steps\[0\]\.expected.*tekst ontbreekt/],
  ['ongeldige expected', board => { labOf(board).problems[0].steps[0].expected = '2 +' }, /steps\[0\]\.expected.*ongeldige uitdrukking/],
  ['deling door nul in expected', board => { labOf(board).problems[0].steps[0].expected = '1 / 0' }, /steps\[0\]\.expected.*delen door nul/],
  ['hint geen tekst', board => { labOf(board).problems[0].steps[0].hint = 42 }, /steps\[0\]\.hint.*tekst ontbreekt/],
  ['lege explanation', board => { labOf(board).problems[0].steps[0].explanation = '  ' }, /steps\[0\]\.explanation.*tekst ontbreekt/],
  ['lege figuuruitdrukking', board => { cardOf(board, 'recall').questions[0].visualization.expression = ' ' }, /questions\[0\]\.visualization\.expression.*tekst ontbreekt/],
  ['ongeldige figuuruitdrukking', board => { cardOf(board, 'recall').questions[0].visualization.expression = '2 +' }, /questions\[0\]\.visualization\.expression.*ongeldige uitdrukking/],
  ['deling door nul in figuur', board => { cardOf(board, 'exit').visualization.expression = '1/0' }, /visualization\.expression.*delen door nul/],
  ['onbekend teken in figuur', board => { cardOf(board, 'exit').visualization.expression = 'x' }, /visualization\.expression.*Onbekend teken/],
]

for (const [name, change, diagnosis] of contractErrors) {
  test(`Lescontrole weigert rekenen: ${name}`, async () => {
    const board = makeBoard()
    change(board)
    await assert.rejects(validateLessons([makeEntry(board)]), error => {
      assert.match(error.message, /Les "reken-test"/)
      assert.match(error.message, diagnosis)
      return true
    })
  })
}
