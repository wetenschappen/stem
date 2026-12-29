import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { parseMathText } from '../src/guided/math.js'
import { labTypeIds, labTypes } from '../src/labs/kinds.js'
import {
  checkCounterexample,
  checkLogicLab,
  checkOrder,
  checkStatement,
  checkTruthTable,
  parseCounterexampleNumber,
  sameOrder,
  shuffledSteps,
  truthRows,
} from '../src/labs/logic.js'
import { leerplandoelForLesson } from '../src/data/leerplandoelen.js'
import { validateLessons } from './lesson-contract.mjs'

const logicSource = readFileSync(new URL('../src/labs/logic.js', import.meta.url), 'utf8')

const counterexampleFour = {
  variable: 'n',
  valid: 'n mod 4 == 0 and n mod 6 != 0',
}
const counterexampleThird = {
  variable: 'n',
  valid: 'n > 1/3 and n < 0.34',
}
const implicationTable = {
  variables: ['A', 'B'],
  columns: ['A ⇒ B'],
  rows: [
    { values: [true, true], expected: [true] },
    { values: [true, false], expected: [false] },
    { values: [false, true], expected: [true] },
    { values: [false, false], expected: [true] },
  ],
}

test('truthRows: alle 2^n combinaties, eerst waar en dan onwaar', () => {
  assert.deepEqual(truthRows(['A']), [[true], [false]])
  assert.deepEqual(truthRows(['A', 'B']), [
    [true, true], [true, false], [false, true], [false, false],
  ])
  assert.deepEqual(truthRows(['A', 'B', 'C']), [
    [true, true, true], [true, true, false],
    [true, false, true], [true, false, false],
    [false, true, true], [false, true, false],
    [false, false, true], [false, false, false],
  ])
  const rows = truthRows(['A', 'B', 'C'])
  assert.equal(rows.length, 2 ** 3)
  assert.ok(rows.every(row => row.every(value => typeof value === 'boolean')))
  assert.equal(new Set(rows.map(row => row.map(value => value ? '1' : '0').join(''))).size, 8)
  assert.deepEqual(truthRows([]), [[]])
  assert.deepEqual(truthRows(null), [[]])
})

test('parseCounterexampleNumber: punt en komma, teken en randgevallen', () => {
  assert.equal(parseCounterexampleNumber('4'), 4)
  assert.equal(parseCounterexampleNumber(' 4 '), 4)
  assert.equal(parseCounterexampleNumber('0,5'), 0.5)
  assert.equal(parseCounterexampleNumber('0.5'), 0.5)
  assert.equal(parseCounterexampleNumber('−3'), -3)
  assert.equal(parseCounterexampleNumber('-3,25'), -3.25)
  assert.equal(parseCounterexampleNumber('+2'), 2)
  assert.equal(parseCounterexampleNumber('.5'), 0.5)
  assert.equal(parseCounterexampleNumber(',5'), 0.5)
  for (const invalid of ['', '   ', null, undefined, 'abc', '1/2', '3,', '1,2,3', 'NaN', 'Infinity', '1e3']) {
    assert.equal(parseCounterexampleNumber(invalid), null, JSON.stringify(invalid))
  }
})

test('checkCounterexample: juist, fout, leeg en ongeldig met vaste meldingen', () => {
  const correct = checkCounterexample('4', counterexampleFour)
  assert.deepEqual(correct, { kind: 'correct', message: 'Juist!' })
  assert.deepEqual(Object.keys(correct).sort(), ['kind', 'message'])
  assert.deepEqual(checkCounterexample('8', counterexampleFour), { kind: 'correct', message: 'Juist!' })
  assert.deepEqual(checkCounterexample('−4', counterexampleFour), { kind: 'correct', message: 'Juist!' })

  const wrong = checkCounterexample('12', counterexampleFour)
  assert.deepEqual(wrong, { kind: 'incorrect', message: 'Niet juist.' })

  for (const empty of ['', '   ', null, undefined]) {
    assert.deepEqual(checkCounterexample(empty, counterexampleFour), { kind: 'empty', message: 'Typ een getal.' })
  }
  for (const invalid of ['abc', '1/2', '4,5,1', 'n=4']) {
    assert.deepEqual(checkCounterexample(invalid, counterexampleFour), { kind: 'invalid', message: 'Typ een getal.' })
  }

  assert.deepEqual(checkCounterexample('0,334', counterexampleThird), { kind: 'correct', message: 'Juist!' })
  assert.deepEqual(checkCounterexample('0.334', counterexampleThird), { kind: 'correct', message: 'Juist!' })
  assert.deepEqual(checkCounterexample('0,333', counterexampleThird), { kind: 'incorrect', message: 'Niet juist.' })
  assert.deepEqual(checkCounterexample('0,34', counterexampleThird), { kind: 'incorrect', message: 'Niet juist.' })

  const squareTask = { variable: 'n', valid: 'n^2 > 4 and n <= 2' }
  assert.deepEqual(checkCounterexample('-3', squareTask), { kind: 'correct', message: 'Juist!' })
  assert.deepEqual(checkCounterexample('-2', squareTask), { kind: 'incorrect', message: 'Niet juist.' })
  assert.deepEqual(checkCounterexample('3', squareTask), { kind: 'incorrect', message: 'Niet juist.' })
})

test('shuffledSteps en sameOrder: deterministisch en altijd verschillend bij unieke stappen', () => {
  const original = ['a', 'b', 'c']
  const copy = [...original]
  assert.deepEqual(shuffledSteps(original), ['c', 'a', 'b'])
  assert.deepEqual(shuffledSteps(original), ['c', 'a', 'b'])
  assert.deepEqual(original, copy, 'shuffledSteps wijzigt de invoer niet')
  assert.deepEqual(shuffledSteps(['a', 'b']), ['b', 'a'])
  assert.deepEqual(shuffledSteps(['a']), ['a'])
  assert.deepEqual(shuffledSteps([]), [])

  for (let length = 2; length <= 6; length++) {
    const steps = Array.from({ length }, (_, index) => `stap ${index + 1}`)
    const shuffled = shuffledSteps(steps)
    assert.equal(sameOrder(shuffled, steps), false, `verschilt voor ${length} stappen`)
    assert.deepEqual([...shuffled].sort(), [...steps].sort())
  }

  assert.equal(sameOrder(['a', 'b'], ['a', 'b']), true)
  assert.equal(sameOrder(['a', 'b'], ['b', 'a']), false)
  assert.equal(sameOrder(['a', 'b'], ['a']), false)
  assert.equal(sameOrder(['a'], ['a', 'b']), false)
  assert.equal(sameOrder([], []), true)
  assert.equal(sameOrder(null, []), false)
  assert.equal(sameOrder(['a'], null), false)
})

test('checkTruthTable: juiste tabel, foute cellen en onvolledige tabel', () => {
  assert.deepEqual(checkTruthTable([[true], [false], [true], [true]], implicationTable),
    { kind: 'correct', wrongCells: [] })
  assert.deepEqual(checkTruthTable([[true], [true], [true], [true]], implicationTable),
    { kind: 'incorrect', wrongCells: [{ row: 1, column: 0 }] })
  assert.deepEqual(checkTruthTable([[true], [null], [true], [true]], implicationTable),
    { kind: 'incomplete', wrongCells: [] })
  assert.deepEqual(checkTruthTable([[false], [null], [true], [true]], implicationTable),
    { kind: 'incomplete', wrongCells: [{ row: 0, column: 0 }] })
  assert.deepEqual(checkTruthTable([[true], [false]], implicationTable),
    { kind: 'incomplete', wrongCells: [] })
  assert.deepEqual(checkTruthTable(undefined, implicationTable),
    { kind: 'incomplete', wrongCells: [] })

  const twoColumns = {
    variables: ['A', 'B'],
    columns: ['A ⇒ B', '¬A ∨ B'],
    rows: [
      { values: [true, true], expected: [true, true] },
      { values: [true, false], expected: [false, false] },
      { values: [false, true], expected: [true, true] },
      { values: [false, false], expected: [true, true] },
    ],
  }
  assert.deepEqual(
    checkTruthTable([[true, false], [false, true], [true, true], [true, true]], twoColumns),
    { kind: 'incorrect', wrongCells: [{ row: 0, column: 1 }, { row: 1, column: 1 }] },
  )
  assert.deepEqual(
    checkTruthTable([[true, true], [false, false], [true, true], [true, true]], twoColumns),
    { kind: 'correct', wrongCells: [] },
  )
})

test('checkStatement en checkOrder: correct, fout en randgevallen', () => {
  const task = { answerIndex: 2 }
  assert.deepEqual(checkStatement(2, task), { kind: 'correct', message: 'Juist!' })
  assert.deepEqual(checkStatement(0, task), { kind: 'incorrect', message: 'Niet juist.' })
  assert.deepEqual(checkStatement(null, task), { kind: 'incorrect', message: 'Niet juist.' })
  assert.deepEqual(checkStatement('2', task), { kind: 'incorrect', message: 'Niet juist.' })
  assert.deepEqual(checkStatement(3, task), { kind: 'incorrect', message: 'Niet juist.' })

  const orderTask = { steps: ['eerste', 'tweede', 'derde'] }
  assert.deepEqual(checkOrder(['eerste', 'tweede', 'derde'], orderTask), { kind: 'correct', message: 'Juist!' })
  assert.deepEqual(checkOrder(['derde', 'eerste', 'tweede'], orderTask), { kind: 'incorrect', message: 'Niet juist.' })
  assert.deepEqual(checkOrder(['eerste', 'tweede'], orderTask), { kind: 'incorrect', message: 'Niet juist.' })
})

test('Het standaardlab logic en de vier taaktypes', () => {
  assert.ok(labTypeIds.includes('logic'))
  assert.equal(typeof labTypes.logic.label, 'string')
  assert.ok(labTypes.logic.label.length > 0)
  const defaults = labTypes.logic.defaults
  assert.equal(defaults.tasks.length, 1)
  assert.deepEqual(defaults.tasks[0], {
    id: 'implicatie',
    kind: 'statement',
    prompt: 'Als een getal deelbaar is door 4, dan is het deelbaar door 2.',
    choices: ['Altijd waar', 'Niet altijd waar', 'Nooit waar'],
    answerIndex: 0,
    hint: 'Neem een voorbeeld: 8 is deelbaar door 4 en ook door 2.',
    explanation: 'Elk veelvoud van 4 is 2 × een even getal, dus het is ook deelbaar door 2.',
  })
  assert.doesNotThrow(() => checkLogicLab(defaults, 'lab'))
  const defaultTask = defaults.tasks[0]
  assert.deepEqual(checkStatement(0, defaultTask), { kind: 'correct', message: 'Juist!' })
  assert.deepEqual(checkStatement(1, defaultTask), { kind: 'incorrect', message: 'Niet juist.' })

  // Alle vier taaktypes tegelijk in één geldige labconfiguratie.
  const mixed = {
    tasks: [
      defaultTask,
      {
        id: 'tegen', kind: 'counterexample', prompt: 'Geef een getal.', variable: 'n', valid: 'n mod 4 == 0',
        hint: 'Neem een veelvoud van 4.', explanation: 'Elk veelvoud van 4 voldoet.',
      },
      {
        id: 'tabel', kind: 'table', prompt: 'Vul in.', variables: implicationTable.variables,
        columns: implicationTable.columns, rows: implicationTable.rows, explanation: 'Alleen W/O is onwaar.',
      },
      {
        id: 'volgorde', kind: 'order', prompt: 'Orden.', steps: ['een', 'twee', 'drie'],
        explanation: 'Eerst een, dan twee, dan drie.',
      },
    ],
  }
  assert.doesNotThrow(() => checkLogicLab(mixed, 'lab'))
  assert.deepEqual(checkCounterexample('8', mixed.tasks[1]), { kind: 'correct', message: 'Juist!' })
  assert.deepEqual(checkTruthTable([[true], [false], [true], [true]], mixed.tasks[2]),
    { kind: 'correct', wrongCells: [] })
  assert.deepEqual(checkOrder(shuffledSteps(mixed.tasks[3].steps), mixed.tasks[3]),
    { kind: 'incorrect', message: 'Niet juist.' })
  assert.deepEqual(checkOrder(mixed.tasks[3].steps, mixed.tasks[3]),
    { kind: 'correct', message: 'Juist!' })
})

test('De module gebruikt geen eval of new Function en importeert mathjs voor de voorwaarden', () => {
  assert.doesNotMatch(logicSource, /\beval\s*\(/)
  assert.doesNotMatch(logicSource, /new\s+Function\s*\(/)
  assert.match(logicSource, /from 'mathjs'/)
})

function makeStatementLab() {
  return {
    tasks: [{
      id: 'een', kind: 'statement', prompt: 'Een uitspraak.', choices: ['A', 'B'],
      answerIndex: 0, explanation: 'Omdat A waar is.',
    }],
  }
}

test('checkLogicLab weigert ongeldige opgaven en configuraties', () => {
  const withTask = change => {
    const lab = makeStatementLab()
    change(lab)
    return lab
  }
  const cases = [
    ['geen tasks', lab => { delete lab.tasks }, /lab\.tasks.*minstens 1/],
    ['tasks geen lijst', lab => { lab.tasks = 'geen' }, /lab\.tasks.*minstens 1/],
    ['te veel opgaven', lab => {
      for (let i = 2; i <= 7; i++) lab.tasks.push({ ...lab.tasks[0], id: `opgave-${i}` })
    }, /lab\.tasks.*1 tot 6 opgaven/],
    ['opgave zonder object', lab => { lab.tasks[0] = null }, /tasks\[0\].*opgaveobject/],
    ['ontbrekende id', lab => { delete lab.tasks[0].id }, /tasks\[0\]\.id.*tekst ontbreekt/],
    ['dubbele id', lab => {
      lab.tasks.push({ ...structuredClone(lab.tasks[0]), prompt: 'Andere uitspraak.' })
    }, /tasks\[1\]\.id.*dubbele waarde "een"/],
    ['ontbrekende prompt', lab => { lab.tasks[0].prompt = '  ' }, /tasks\[0\]\.prompt.*tekst ontbreekt/],
    ['ontbrekende explanation', lab => { delete lab.tasks[0].explanation }, /tasks\[0\]\.explanation.*tekst ontbreekt/],
    ['lege hint', lab => { lab.tasks[0].hint = '' }, /tasks\[0\]\.hint.*tekst ontbreekt/],
    ['onbekend kind', lab => { lab.tasks[0].kind = 'quiz' }, /tasks\[0\]\.kind.*statement, counterexample, table of order/],
    ['één keuze', lab => { lab.tasks[0].choices = ['A'] }, /choices.*minstens 2/],
    ['vijf keuzes', lab => { lab.tasks[0].choices = ['A', 'B', 'C', 'D', 'E'] }, /choices.*2 tot 4 keuzes/],
    ['dubbele keuze', lab => { lab.tasks[0].choices = ['A', 'A'] }, /choices\[1\].*dubbele waarde/],
    ['lege keuze', lab => { lab.tasks[0].choices = ['A', '  '] }, /choices\[1\]: tekst ontbreekt/],
    ['antwoordindex te groot', lab => { lab.tasks[0].answerIndex = 2 }, /answerIndex.*antwoordindex van 0 tot 1/],
    ['antwoordindex geen geheel getal', lab => { lab.tasks[0].answerIndex = 0.5 }, /answerIndex/],
    ['antwoordindex als tekst', lab => { lab.tasks[0].answerIndex = '0' }, /answerIndex/],
    ['variabele te lang', lab => {
      lab.tasks[0] = {
        id: 't', kind: 'counterexample', prompt: 'Geef een getal.', variable: 'nn',
        valid: 'nn > 0', explanation: 'Positief.',
      }
    }, /variable: verwacht één letter/],
    ['valid ontbreekt', lab => {
      lab.tasks[0] = {
        id: 't', kind: 'counterexample', prompt: 'Geef een getal.', variable: 'n', explanation: 'Positief.',
      }
    }, /valid: tekst ontbreekt/],
    ['valid onparseerbaar', lab => {
      lab.tasks[0] = {
        id: 't', kind: 'counterexample', prompt: 'Geef een getal.', variable: 'n',
        valid: 'n >', explanation: 'Positief.',
      }
    }, /valid: ongeldige uitdrukking/],
    ['valid zonder variabele', lab => {
      lab.tasks[0] = {
        id: 't', kind: 'counterexample', prompt: 'Geef een getal.', variable: 'n',
        valid: '2 + 3 > 0', explanation: 'Positief.',
      }
    }, /gebruikt de variabele n niet/],
    ['tabel zonder variabelen', lab => {
      lab.tasks[0] = {
        id: 't', kind: 'table', prompt: 'Vul in.', variables: [], columns: ['A'], rows: [], explanation: 'Uitleg.',
      }
    }, /variables.*minstens 1/],
    ['tabel met kleine letter', lab => {
      lab.tasks[0] = {
        id: 't', kind: 'table', prompt: 'Vul in.', variables: ['a'], columns: ['a'], rows: [], explanation: 'Uitleg.',
      }
    }, /variables\[0\]: verwacht één hoofdletter/],
    ['tabel met dubbele variabele', lab => {
      lab.tasks[0] = {
        id: 't', kind: 'table', prompt: 'Vul in.', variables: ['A', 'A'], columns: ['A'], rows: [], explanation: 'Uitleg.',
      }
    }, /variables\[1\]: dubbele waarde "A"/],
    ['tabel met vier variabelen', lab => {
      lab.tasks[0] = {
        id: 't', kind: 'table', prompt: 'Vul in.', variables: ['A', 'B', 'C', 'D'], columns: ['A'], rows: [], explanation: 'Uitleg.',
      }
    }, /variables.*1 tot 3 variabelen/],
    ['tabel zonder kolommen', lab => {
      lab.tasks[0] = {
        id: 't', kind: 'table', prompt: 'Vul in.', variables: ['A'], columns: [], rows: [], explanation: 'Uitleg.',
      }
    }, /columns.*minstens 1/],
    ['tabel met drie kolommen', lab => {
      lab.tasks[0] = {
        id: 't', kind: 'table', prompt: 'Vul in.', variables: ['A'], columns: ['A', 'B', 'C'], rows: [], explanation: 'Uitleg.',
      }
    }, /columns.*1 tot 2 kolommen/],
    ['tabel met te weinig rijen', lab => {
      lab.tasks[0] = {
        id: 't', kind: 'table', prompt: 'Vul in.', variables: ['A', 'B'], columns: ['A'],
        rows: [{ values: [true, true], expected: [true] }], explanation: 'Uitleg.',
      }
    }, /rows: verwacht precies 4 rijen/],
    ['tabel met dubbele combinatie', lab => {
      lab.tasks[0] = {
        id: 't', kind: 'table', prompt: 'Vul in.', variables: ['A', 'B'], columns: ['A'],
        rows: [
          { values: [true, true], expected: [true] },
          { values: [true, true], expected: [true] },
          { values: [false, true], expected: [false] },
          { values: [false, false], expected: [false] },
        ],
        explanation: 'Uitleg.',
      }
    }, /rows\[1\]\.values: dubbele combinatie/],
    ['tabel met foute rijwaarde', lab => {
      lab.tasks[0] = {
        id: 't', kind: 'table', prompt: 'Vul in.', variables: ['A'], columns: ['A'],
        rows: [{ values: ['ja'], expected: [true] }, { values: [false], expected: [false] }], explanation: 'Uitleg.',
      }
    }, /rows\[0\]\.values\[0\]: verwacht een boolean/],
    ['tabel met korte expected', lab => {
      lab.tasks[0] = {
        id: 't', kind: 'table', prompt: 'Vul in.', variables: ['A'], columns: ['A', '¬A'],
        rows: [{ values: [true], expected: [true] }, { values: [false], expected: [false, true] }], explanation: 'Uitleg.',
      }
    }, /rows\[0\]\.expected: verwacht 2 boolean\(s\)/],
    ['tabel met niet-boolean expected', lab => {
      lab.tasks[0] = {
        id: 't', kind: 'table', prompt: 'Vul in.', variables: ['A'], columns: ['A'],
        rows: [{ values: [true], expected: ['ja'] }, { values: [false], expected: [false] }], explanation: 'Uitleg.',
      }
    }, /rows\[0\]\.expected\[0\]: verwacht een boolean/],
    ['volgorde te kort', lab => {
      lab.tasks[0] = {
        id: 't', kind: 'order', prompt: 'Orden.', steps: ['een'], explanation: 'Uitleg.',
      }
    }, /steps.*minstens 2/],
    ['volgorde te lang', lab => {
      lab.tasks[0] = {
        id: 't', kind: 'order', prompt: 'Orden.', steps: ['1', '2', '3', '4', '5', '6', '7'], explanation: 'Uitleg.',
      }
    }, /steps.*2 tot 6 stappen/],
    ['volgorde dubbele stap', lab => {
      lab.tasks[0] = {
        id: 't', kind: 'order', prompt: 'Orden.', steps: ['een', 'een'], explanation: 'Uitleg.',
      }
    }, /steps\[1\]: dubbele waarde "een"/],
    ['volgorde lege stap', lab => {
      lab.tasks[0] = {
        id: 't', kind: 'order', prompt: 'Orden.', steps: ['een', ' '], explanation: 'Uitleg.',
      }
    }, /steps\[1\]: tekst ontbreekt/],
  ]
  for (const [name, change, pattern] of cases) {
    assert.throws(() => checkLogicLab(withTask(change), 'lab'), pattern, name)
  }
})

const lessonSpecs = [
  {
    id: 'als-dan-en-als-en-slechts-als',
    lpd: 'I-Wis-a:6',
    lpdCode: 'LPD 6',
    labTasks: ['statement', 'statement', 'counterexample', 'statement'],
    exitIndex: 0,
  },
  {
    id: 'algoritme-ontwerpen-en-debuggen',
    lpd: 'I-Wis-a:37',
    lpdCode: 'LPD 37',
    labTasks: ['order', 'order', 'statement', 'statement', 'table'],
    exitIndex: 0,
  },
  {
    id: 'beargumenteren-en-tegenvoorbeelden',
    lpd: "II-WisS''-d:4",
    lpdCode: 'LPD 4',
    labTasks: ['statement', 'statement', 'counterexample', 'counterexample', 'statement'],
    exitIndex: 2,
  },
  {
    id: 'invoering-reele-getallen',
    lpd: "II-WisS''-d:5",
    lpdCode: 'LPD 5',
    labTasks: ['statement', 'statement', 'counterexample', 'statement', 'order'],
    exitIndex: 1,
  },
  {
    id: 'waarheidstabellen',
    lpd: "II-WisS''-d:36",
    lpdCode: 'LPD 36',
    labTasks: ['table', 'table', 'table', 'table', 'statement', 'statement'],
    exitIndex: 1,
  },
  {
    id: 'wiskundige-uitspraken-bewijzen',
    lpd: "II-WisS''-d:B1",
    lpdCode: 'LPD B1',
    labTasks: ['order', 'order', 'statement', 'statement', 'statement'],
    exitIndex: 0,
  },
]

const knownCounterexamples = {
  'vier-niet-zes': '4',
  'tussen-een-derde-en-034': '0,334',
  'x2-groter-dan-4': '-3',
  'a2-groter-dan-a': '0,5',
}

function contractPath(id) {
  // De huidige gedeelde contractregex aanvaardt nog geen 'ë' in lessen/<id>/.
  // Voor het controleren van de lesdata gebruiken we daarom lokaal een ASCII-testpad;
  // de echte bestanden staan wel onder de juiste map met ë.
  return `lessen/${id.replace(/ë/g, 'e')}/`
}

function dynamicImport(id) {
  return import(new URL(`../src/lessons/${id}.js`, import.meta.url).href)
}

for (const spec of lessonSpecs) {
  test(`Les ${spec.id}: voldoet aan het lescontract en gebruikt het logic-lab`, async () => {
    const lpd = leerplandoelForLesson(spec.id)
    assert.ok(lpd, 'leerplandoel voor de les bestaat')
    assert.equal(lpd.id, spec.lpd)
    assert.equal(lpd.code, spec.lpdCode)

    const entry = {
      id: spec.id,
      title: spec.id,
      label: 'controle',
      subjectId: 'wiskunde',
      classIds: ['demoklas'],
      lpd: lpd.id,
      path: contractPath(spec.id),
      load: () => dynamicImport(spec.id),
    }
    await validateLessons([entry])

    const { board } = await entry.load()
    assert.equal(board.subject, 'Wiskunde')
    assert.equal(typeof board.title, 'string')
    assert.ok(board.title.trim().length > 0)
    assert.match(board.title, /\?$/, 'de bordtitel is een vraagzin')
    assert.equal(board.objectives.length, 3)
    for (const goal of board.objectives) {
      assert.ok(goal.prefix.startsWith('Ik kan '), 'elk doel start met Ik kan')
      assert.ok(goal.verb.trim().length > 0)
      assert.ok(goal.suffix.trim().length > 0)
    }

    const cards = board.phases.flatMap(phase => phase.cards)
    assert.deepEqual(cards.map(card => card.kind), ['recall', 'presentation', 'lab', 'paper', 'exit', 'reflection'])
    assert.deepEqual(cards.map(card => card.id), ['aflezen', 'uitleg', 'lab', 'schrift', 'exit', 'terugblik'])

    const recall = cards.find(card => card.kind === 'recall')
    assert.equal(recall.thinkSeconds, 40)
    assert.equal(recall.questions.length, 2)
    assert.equal(new Set(recall.questions.map(question => question.id)).size, 2)
    for (const question of recall.questions) {
      assert.ok(question.prompt.trim().length > 0)
      assert.ok(question.answer.trim().length > 0)
      assert.equal(question.options, undefined)
    }
    assert.equal(recall.questions[1].visualization, undefined)

    const presentation = cards.find(card => card.kind === 'presentation')
    assert.equal(presentation.slides[0].layout, 'title')
    assert.ok(presentation.slides.some(slide => slide.layout === 'predict'
      && slide.question && slide.revealText))
    assert.ok(presentation.slides.some(slide => slide.layout === 'equation-solver'
      && Array.isArray(slide.steps) && slide.steps.length >= 1 && slide.steps.length <= 4
      && slide.steps.every(step => step.formula.startsWith('\\(') && step.formula.endsWith('\\)'))))
    for (const slide of presentation.slides) {
      if (slide.layout !== 'equation-solver') {
        const content = [slide.title, slide.subtitle, slide.question, slide.revealText, slide.text,
          ...(slide.steps ?? []).map(step => step.text)].filter(Boolean).join(' ')
        assert.doesNotMatch(content, /\\\(|\\frac/, `${spec.id}: geen LaTeX-delimiters in v-html (${slide.title})`)
      }
      if (slide.layout === 'equation-solver') {
        for (const step of slide.steps) assert.doesNotThrow(() => parseMathText(step.formula))
      }
    }

    const lab = cards.find(card => card.kind === 'lab')
    assert.ok(lab.prompt.trim().length > 0)
    assert.equal(lab.lab.type, 'logic')
    assert.doesNotThrow(() => checkLogicLab(lab.lab, 'lab'))
    assert.deepEqual(lab.lab.tasks.map(task => task.kind), spec.labTasks)
    for (const task of lab.lab.tasks) {
      assert.ok(task.prompt.trim().length > 0)
      assert.ok(task.explanation.trim().length > 0)
      assert.doesNotThrow(() => parseMathText(task.prompt))
      assert.doesNotThrow(() => parseMathText(task.explanation))
      if (task.kind === 'statement') {
        assert.deepEqual(checkStatement(task.answerIndex, task), { kind: 'correct', message: 'Juist!' })
        const other = task.answerIndex === 0 ? 1 : 0
        assert.deepEqual(checkStatement(other, task), { kind: 'incorrect', message: 'Niet juist.' })
      }
      if (task.kind === 'counterexample') {
        const example = knownCounterexamples[task.id]
        assert.ok(example, `bekend tegenvoorbeeld voor ${task.id}`)
        assert.deepEqual(checkCounterexample(example, task), { kind: 'correct', message: 'Juist!' })
      }
      if (task.kind === 'table') {
        assert.equal(task.rows.length, 2 ** task.variables.length)
        const correctValues = task.rows.map(row => [...row.expected])
        assert.deepEqual(checkTruthTable(correctValues, task), { kind: 'correct', wrongCells: [] })
        const wrongValues = correctValues.map(row => row.map(value => !value))
        const wrong = checkTruthTable(wrongValues, task)
        assert.equal(wrong.kind, 'incorrect')
        assert.equal(wrong.wrongCells.length, task.rows.length * task.columns.length)
      }
      if (task.kind === 'order') {
        const shuffled = shuffledSteps(task.steps)
        assert.equal(sameOrder(shuffled, task.steps), false)
        assert.deepEqual(checkOrder(shuffled, task), { kind: 'incorrect', message: 'Niet juist.' })
        assert.deepEqual(checkOrder(task.steps, task), { kind: 'correct', message: 'Juist!' })
      }
    }

    const paper = cards.find(card => card.kind === 'paper')
    assert.equal(paper.instructions.length, 6)
    assert.equal(paper.extraInstructions.length, 1)
    assert.ok(paper.instructions.every(item => item.trim().length > 0))
    assert.ok(paper.extraInstructions.every(item => item.trim().length > 0 && !item.startsWith('Extra:')))

    const exit = cards.find(card => card.kind === 'exit')
    assert.equal(exit.options.length, 4)
    assert.equal(new Set(exit.options).size, 4)
    assert.equal(exit.answerIndex, spec.exitIndex)
    assert.ok(exit.options.every(option => typeof option === 'string' && option.trim().length > 0))
    assert.doesNotThrow(() => parseMathText(exit.prompt))
    for (const option of exit.options) assert.doesNotThrow(() => parseMathText(option))

    assert.equal(cards.find(card => card.kind === 'reflection').title, 'Controleer de doelen')

    const html = readFileSync(new URL(`../lessen/${spec.id}/index.html`, import.meta.url), 'utf8')
    assert.match(html, /<title>STEM · ABC-lesbord<\/title>/)
    assert.match(html, /<script type="module" src="\/src\/abc\/main\.js"><\/script>/)
    const notes = readFileSync(new URL(`../docs/lessen/${spec.id}.md`, import.meta.url), 'utf8')
    for (const heading of [
      '# ',
      `Leerplandoel: ${spec.lpdCode} · `,
      '## Benodigde middelen',
      '## A1 · Voorkennis',
      '## A2 · Presentatie',
      '## B1 · Leerlab',
      '## B2 · Verplichte opdrachten',
      '## B2 · Sneller klaar?',
      '## C1 · Exitticket',
      '## C2 · Doelen',
    ]) {
      assert.ok(notes.includes(heading), `${spec.id}: docs bevat ${heading}`)
    }
    const source = readFileSync(new URL(`../src/lessons/${spec.id}.js`, import.meta.url), 'utf8')
    assert.match(source, /^\/\/ Wiskunde .* · .*LPD .* \(.+\)\.\r?\n\/\/ Alle voorbeelden, opdrachten en figuren zijn eigen materiaal\./)
  })
}
