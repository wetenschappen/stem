import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { parseMathText } from '../src/guided/math.js'
import { labTypes } from '../src/labs/kinds.js'
import {
  EXACT_TRIG_VALUES, SPECIAL_ANGLES, TRIG_FUNCTIONS, TRIG_TOLERANCE,
  angleText, checkChoice, checkTrigInput, checkTrigonometryLab, checkTrigonometryTask,
  evaluateTrigExpression, exactTrig, normalizeTrig, normalizeTrigAngle, unitCirclePoint,
} from '../src/labs/trigonometry.js'
import { board as goniometrischeCirkel } from '../src/lessons/goniometrische-cirkel.js'
import { board as verwanteHoeken } from '../src/lessons/verwante-hoeken.js'
import { validateLessons } from './lesson-contract.mjs'

const source = readFileSync(new URL('../src/labs/trigonometry.js', import.meta.url), 'utf8')
const lessons = {
  'goniometrische-cirkel': goniometrischeCirkel,
  'verwante-hoeken': verwanteHoeken,
}

function walkStrings(value, visit, path = '$') {
  if (typeof value === 'string') visit(value, path)
  else if (Array.isArray(value)) value.forEach((item, index) => walkStrings(item, visit, `${path}[${index}]`))
  else if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) walkStrings(child, visit, `${path}.${key}`)
  }
}

function cardsOf(board) {
  return board.phases.flatMap(phase => phase.cards)
}

function cardOf(board, kind) {
  return cardsOf(board).find(card => card.kind === kind)
}

test('normalizeTrig zet tekens, wortels, pi, komma en spaties om', () => {
  assert.equal(normalizeTrig('1/2'), '1/2')
  assert.equal(normalizeTrig('  0,5  '), '0.5')
  assert.equal(normalizeTrig('sqrt(3)/2'), 'sqrt(3)/2')
  assert.equal(normalizeTrig('√3/2'), 'sqrt(3)/2')
  assert.equal(normalizeTrig('√(3)/2'), 'sqrt(3)/2')
  assert.equal(normalizeTrig('−√3/2'), '-sqrt(3)/2')
  assert.equal(normalizeTrig('√2/2'), 'sqrt(2)/2')
  assert.equal(normalizeTrig('2√3'), '2sqrt(3)')
  assert.equal(normalizeTrig('π/2'), 'pi/2')
  assert.equal(normalizeTrig('1  /  2'), '1/2')
  assert.equal(normalizeTrig('1/2°'), '1/2')
  assert.equal(normalizeTrig('−1/2°'), '-1/2')
  assert.equal(normalizeTrig(''), '')
  assert.equal(normalizeTrig('   '), '')
  assert.equal(normalizeTrig(null), '')
  assert.equal(normalizeTrig(undefined), '')
  assert.doesNotMatch(source, /\beval\s*\(/)
  assert.doesNotMatch(source, /new\s+Function\s*\(/)
})

test('exactTrig geeft alle speciale hoeken en hun negatieve tegenhangers', () => {
  assert.deepEqual([...SPECIAL_ANGLES], [
    0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330,
  ])
  assert.deepEqual(TRIG_FUNCTIONS, ['sin', 'cos', 'tan'])
  assert.equal(TRIG_TOLERANCE, 1e-9)
  assert.equal(Object.keys(EXACT_TRIG_VALUES).length, 16)

  const expected = {
    0: ['0', '1', '0'],
    30: ['1/2', 'sqrt(3)/2', 'sqrt(3)/3'],
    45: ['sqrt(2)/2', 'sqrt(2)/2', '1'],
    60: ['sqrt(3)/2', '1/2', 'sqrt(3)'],
    90: ['1', '0', null],
    120: ['sqrt(3)/2', '-1/2', '-sqrt(3)'],
    135: ['sqrt(2)/2', '-sqrt(2)/2', '-1'],
    150: ['1/2', '-sqrt(3)/2', '-sqrt(3)/3'],
    180: ['0', '-1', '0'],
    210: ['-1/2', '-sqrt(3)/2', 'sqrt(3)/3'],
    225: ['-sqrt(2)/2', '-sqrt(2)/2', '1'],
    240: ['-sqrt(3)/2', '-1/2', 'sqrt(3)'],
    270: ['-1', '0', null],
    300: ['-sqrt(3)/2', '1/2', '-sqrt(3)'],
    315: ['-sqrt(2)/2', 'sqrt(2)/2', '-1'],
    330: ['-1/2', 'sqrt(3)/2', '-sqrt(3)/3'],
  }
  for (const angle of SPECIAL_ANGLES) {
    for (const [index, asked] of TRIG_FUNCTIONS.entries()) {
      assert.equal(exactTrig(angle, asked), expected[angle][index], `${asked} ${angle}°`)
      assert.equal(EXACT_TRIG_VALUES[angle][asked], expected[angle][index], `${asked} ${angle}°`)
    }
    const point = unitCirclePoint(angle)
    const exactValue = asked => evaluateTrigExpression(exactTrig(angle, asked)).value
    assert.ok(Math.abs(exactValue('sin') - Math.sin(angle * Math.PI / 180)) < 1e-12, `sin ${angle}°`)
    assert.ok(Math.abs(exactValue('cos') - Math.cos(angle * Math.PI / 180)) < 1e-12, `cos ${angle}°`)
    assert.ok(Math.abs(point.x - Math.cos(angle * Math.PI / 180)) < 1e-12)
    assert.ok(Math.abs(point.y - Math.sin(angle * Math.PI / 180)) < 1e-12)
    if (expected[angle][2] !== null) {
      assert.ok(Math.abs(exactValue('tan') - Math.tan(angle * Math.PI / 180)) < 1e-12, `tan ${angle}°`)
    }
  }

  assert.equal(exactTrig(150, 'sin'), '1/2')
  assert.equal(exactTrig(210, 'cos'), '-sqrt(3)/2')
  assert.equal(exactTrig(135, 'tan'), '-1')
  assert.equal(exactTrig(90, 'sin'), '1')
  assert.equal(exactTrig(90, 'cos'), '0')
  assert.equal(exactTrig(330, 'cos'), 'sqrt(3)/2')
  assert.equal(exactTrig(90, 'tan'), null)
  assert.equal(exactTrig(270, 'tan'), null)
  assert.equal(exactTrig(-90, 'tan'), null)
  assert.equal(exactTrig(-270, 'tan'), null)

  for (const angle of SPECIAL_ANGLES) {
    if (angle === 0) continue
    for (const asked of TRIG_FUNCTIONS) {
      assert.equal(exactTrig(-angle, asked), exactTrig(360 - angle, asked), `${asked} -${angle}°`)
    }
  }
  assert.equal(exactTrig(-30, 'sin'), '-1/2')
  assert.equal(exactTrig(-30, 'cos'), 'sqrt(3)/2')
  assert.equal(exactTrig(-135, 'cos'), '-sqrt(2)/2')
  assert.equal(exactTrig(-225, 'tan'), '-1')
  assert.equal(exactTrig(360, 'sin'), '0')
  assert.equal(exactTrig(360, 'cos'), '1')
  assert.equal(exactTrig(-360, 'cos'), '1')
  assert.equal(exactTrig(390, 'sin'), '1/2')
  assert.equal(exactTrig(-390, 'cos'), 'sqrt(3)/2')
  assert.equal(exactTrig(15, 'sin'), null)
  assert.equal(exactTrig(100, 'cos'), null)
  assert.equal(exactTrig(30.5, 'sin'), null)
  assert.equal(exactTrig('30', 'sin'), null)
  assert.equal(exactTrig(30, 'cot'), null)
  assert.equal(exactTrig(30, undefined), null)
})

test('checkTrigInput vergelijkt exacte uitdrukkingen met mathjs', () => {
  assert.equal(checkTrigInput('1/2', '1/2').kind, 'correct')
  assert.equal(checkTrigInput('1/2', '1/2').message, 'Juist!')
  assert.equal(checkTrigInput('0,5', '1/2').kind, 'correct')
  assert.equal(checkTrigInput('sqrt(3)/2', 'sqrt(3)/2').kind, 'correct')
  assert.equal(checkTrigInput('√3/2', 'sqrt(3)/2').kind, 'correct')
  assert.equal(checkTrigInput('√3/2', '0,8660254037844386').kind, 'correct')
  assert.equal(checkTrigInput('−1/2', '-1/2').kind, 'correct')
  assert.equal(checkTrigInput('−√3/2', '-sqrt(3)/2').kind, 'correct')
  assert.equal(checkTrigInput('1/2°', '1/2').kind, 'correct')
  assert.equal(checkTrigInput('1/sqrt(3)', 'sqrt(3)/3').kind, 'correct')
  assert.equal(checkTrigInput('2/4', '1/2').kind, 'correct')
  assert.equal(checkTrigInput('(sqrt(3))/2', 'sqrt(3)/2').kind, 'correct')

  const wrong = checkTrigInput('1/2', '-1/2')
  assert.equal(wrong.kind, 'incorrect')
  assert.equal(wrong.message, 'Niet juist.')
  assert.equal(checkTrigInput('-1/2', '1/2').kind, 'incorrect')
  assert.equal(checkTrigInput('0,866', 'sqrt(3)/2').kind, 'incorrect', 'een afgeronde waarde is niet exact')
  assert.equal(checkTrigInput('1', '1/2').kind, 'incorrect')

  for (const empty of ['', '   ', null, undefined]) {
    const result = checkTrigInput(empty, '1/2')
    assert.equal(result.kind, 'empty')
    assert.equal(result.message, 'Typ een waarde.')
  }
  for (const invalid of ['sin(30)', 'x', '2 +', 'sqrt(3', '√', '1,2,3', 'abc', '1/0', 'sqrt(-1)', '2^']) {
    const result = checkTrigInput(invalid, '1/2')
    assert.equal(result.kind, 'invalid', invalid)
    assert.equal(result.message, 'De uitdrukking is niet geldig.', invalid)
  }
  const badExpected = checkTrigInput('1/2', '')
  assert.equal(badExpected.kind, 'invalid')
  assert.equal(badExpected.message, 'De verwachte waarde is niet geldig.')
  assert.equal(evaluateTrigExpression('sin(30)').kind, 'invalid')
  assert.equal(evaluateTrigExpression(' ').kind, 'empty')
  assert.ok(Math.abs(evaluateTrigExpression('sqrt(2)/2').value - Math.SQRT1_2) < 1e-12)
})

test('De verwante-hoekenformules en de tekens per kwadrant kloppen numeriek', () => {
  const close = (actual, expected, label) => assert.ok(Math.abs(actual - expected) < 1e-12, label)
  for (const alpha of [0, 15, 30, 45, 60, 120, 135, 150, 180, 210, 225, 240, 300, 315, 330]) {
    const rad = alpha * Math.PI / 180
    const sin = Math.sin(rad)
    const cos = Math.cos(rad)
    const tan = Math.tan(rad)
    close(Math.sin(Math.PI - rad), sin, `sin(180° − α) bij ${alpha}°`)
    close(Math.cos(Math.PI - rad), -cos, `cos(180° − α) bij ${alpha}°`)
    close(Math.tan(Math.PI - rad), -tan, `tan(180° − α) bij ${alpha}°`)
    close(Math.sin(-rad), -sin, `sin(−α) bij ${alpha}°`)
    close(Math.cos(-rad), cos, `cos(−α) bij ${alpha}°`)
    close(Math.tan(-rad), -tan, `tan(−α) bij ${alpha}°`)
    close(Math.sin(Math.PI / 2 - rad), cos, `sin(90° − α) bij ${alpha}°`)
    close(Math.cos(Math.PI / 2 - rad), sin, `cos(90° − α) bij ${alpha}°`)
    close(Math.sin(Math.PI + rad), -sin, `sin(α + 180°) bij ${alpha}°`)
    close(Math.cos(Math.PI + rad), -cos, `cos(α + 180°) bij ${alpha}°`)
    close(Math.tan(Math.PI + rad), tan, `tan(α + 180°) bij ${alpha}°`)
  }

  const expectedSigns = {
    1: { sin: 1, cos: 1, tan: 1, angle: 30 },
    2: { sin: 1, cos: -1, tan: -1, angle: 150 },
    3: { sin: -1, cos: -1, tan: 1, angle: 210 },
    4: { sin: -1, cos: 1, tan: -1, angle: 330 },
  }
  for (const [quadrant, signs] of Object.entries(expectedSigns)) {
    const point = unitCirclePoint(signs.angle)
    const sign = value => (Math.abs(value) < 1e-12 ? 0 : Math.sign(value))
    assert.equal(sign(point.y), signs.sin, `kwadrant ${quadrant}: sin`)
    assert.equal(sign(point.x), signs.cos, `kwadrant ${quadrant}: cos`)
    assert.equal(sign(point.y / point.x), signs.tan, `kwadrant ${quadrant}: tan`)
  }
})

test('checkChoice, angleText en de cirkelpunten', () => {
  assert.deepEqual(checkChoice(1, 1), { kind: 'correct', message: 'Juist!' })
  assert.deepEqual(checkChoice(0, 1), { kind: 'incorrect', message: 'Niet juist.' })
  assert.deepEqual(checkChoice(null, 1), { kind: 'empty', message: 'Kies een antwoord.' })
  assert.deepEqual(checkChoice('', 1), { kind: 'empty', message: 'Kies een antwoord.' })
  assert.equal(checkChoice('1', 1).kind, 'invalid')
  assert.equal(checkChoice(-1, 1).kind, 'invalid')
  assert.deepEqual(checkChoice(0, -1), { kind: 'invalid', message: 'Het juiste antwoord is ongeldig.' })

  assert.equal(angleText(150), '150°')
  assert.equal(angleText(-30), '−30°')
  assert.equal(angleText(0), '0°')
  assert.equal(angleText(-0), '0°')
  assert.equal(angleText(32.5), '32,5°')
  assert.equal(angleText(Number.NaN), '')
  assert.equal(angleText(undefined), '')

  assert.equal(normalizeTrigAngle(-30), 330)
  assert.equal(normalizeTrigAngle(360), 0)
  assert.equal(normalizeTrigAngle(-360), 0)
  assert.equal(normalizeTrigAngle(390), 30)
  assert.equal(normalizeTrigAngle(Number.NaN), null)

  const p150 = unitCirclePoint(150)
  assert.ok(Math.abs(p150.x - (-Math.sqrt(3) / 2)) < 1e-12)
  assert.ok(Math.abs(p150.y - 0.5) < 1e-12)
  const p90 = unitCirclePoint(90)
  assert.ok(Math.abs(p90.x) < 1e-12)
  assert.ok(Math.abs(p90.y - 1) < 1e-12)
  assert.equal(unitCirclePoint(Number.NaN), null)
})

const validLab = () => ({
  type: 'trigonometry',
  tasks: [
    {
      id: 'waarde', kind: 'value', prompt: 'Bepaal sin 150°.', angle: 150, asked: 'sin',
      expected: '1/2', explanation: 'sin 150° = 1/2.',
    },
    {
      id: 'keuze', kind: 'choice', prompt: 'Kies de juiste bewering.', angle: 120,
      choices: ['A', 'B'], answerIndex: 0, explanation: 'A is juist.',
    },
  ],
})

test('De standaardconfiguratie en de labconfiguraties van beide lessen voldoen aan het contract', () => {
  assert.doesNotThrow(() => checkTrigonometryLab(labTypes.trigonometry.defaults))
  assert.equal(labTypes.trigonometry.defaults.tasks.length, 1)
  assert.equal(labTypes.trigonometry.defaults.tasks[0].id, 'sinus-150')
  assert.equal(labTypes.trigonometry.defaults.tasks[0].asked, 'sin')
  assert.equal(labTypes.trigonometry.defaults.tasks[0].angle, 150)
  assert.equal(labTypes.trigonometry.defaults.tasks[0].expected, '1/2')
  assert.doesNotThrow(() => checkTrigonometryLab(validLab()))
  for (const [id, board] of Object.entries(lessons)) {
    const lab = cardOf(board, 'lab').lab
    assert.equal(lab.type, 'trigonometry', id)
    assert.doesNotThrow(() => checkTrigonometryLab(lab), id)
  }
})

test('Het trigonometrielabcontract weigert ongeldige opgaven', () => {
  const cases = [
    ['geen opgaven', lab => { lab.tasks = [] }, /lab\.tasks.*één tot zes opgaven/],
    ['te veel opgaven', lab => {
      for (let i = 0; i < 7; i++) lab.tasks.push({
        id: `extra-${i}`, kind: 'value', prompt: 'sin 0°', angle: 0, asked: 'sin',
        expected: '0', explanation: 'u',
      })
    }, /lab\.tasks.*één tot zes opgaven/],
    ['dubbele id', lab => { lab.tasks[1].id = 'waarde' }, /tasks\[1\]\.id.*dubbele waarde "waarde"/],
    ['id ontbreekt', lab => { delete lab.tasks[0].id }, /tasks\[0\]\.id.*tekst ontbreekt/],
    ['prompt ontbreekt', lab => { lab.tasks[0].prompt = ' ' }, /tasks\[0\]\.prompt.*tekst ontbreekt/],
    ['explanation ontbreekt', lab => { delete lab.tasks[0].explanation }, /tasks\[0\]\.explanation.*tekst ontbreekt/],
    ['hint geen tekst', lab => { lab.tasks[0].hint = '   ' }, /tasks\[0\]\.hint.*tekst ontbreekt/],
    ['hint verkeerd type', lab => { lab.tasks[0].hint = 42 }, /tasks\[0\]\.hint.*tekst ontbreekt/],
    ['onbekend kind', lab => { lab.tasks[0].kind = 'text' }, /tasks\[0\]\.kind.*verwacht value of choice/],
    ['hoek te groot', lab => { lab.tasks[0].angle = 400 }, /tasks\[0\]\.angle.*geheel aantal graden/],
    ['hoek te klein', lab => { lab.tasks[0].angle = -361 }, /tasks\[0\]\.angle.*geheel aantal graden/],
    ['hoek geen geheel getal', lab => { lab.tasks[0].angle = 30.5 }, /tasks\[0\]\.angle.*geheel aantal graden/],
    ['hoek als tekst', lab => { lab.tasks[0].angle = '150' }, /tasks\[0\]\.angle.*geheel aantal graden/],
    ['referentiehoek ongeldig', lab => { lab.tasks[0].referenceAngle = 400 }, /tasks\[0\]\.referenceAngle.*geheel aantal graden/],
    ['referentiehoek geen geheel getal', lab => { lab.tasks[0].referenceAngle = 30.5 }, /tasks\[0\]\.referenceAngle.*geheel aantal graden/],
    ['asked ontbreekt', lab => { delete lab.tasks[0].asked }, /tasks\[0\]\.asked.*verwacht sin, cos of tan/],
    ['asked onbekend', lab => { lab.tasks[0].asked = 'cot' }, /tasks\[0\]\.asked.*verwacht sin, cos of tan/],
    ['expected ontbreekt', lab => { delete lab.tasks[0].expected }, /tasks\[0\]\.expected.*geen geldige uitdrukking/],
    ['expected ongeldig', lab => { lab.tasks[0].expected = '1/2 +' }, /tasks\[0\]\.expected.*geen geldige uitdrukking/],
    ['expected met verboden letters', lab => { lab.tasks[0].expected = 'sin(30)' }, /tasks\[0\]\.expected.*geen geldige uitdrukking/],
    ['expected verkeerde waarde', lab => { lab.tasks[0].expected = '-1/2' }, /tasks\[0\]\.expected.*stemt niet overeen/],
    ['tan 90 bestaat niet', lab => {
      lab.tasks[0].angle = 90
      lab.tasks[0].asked = 'tan'
      lab.tasks[0].expected = '1'
    }, /tasks\[0\]\.expected.*(geen exacte waarde|niet gedefinieerd)/],
    ['geen speciale hoek', lab => { lab.tasks[0].angle = 15 }, /tasks\[0\]\.expected.*(geen exacte waarde|niet gedefinieerd)/],
    ['te weinig keuzes', lab => { lab.tasks[1].choices = ['A'] }, /tasks\[1\]\.choices.*twee tot vier antwoordkeuzes/],
    ['te veel keuzes', lab => { lab.tasks[1].choices = ['A', 'B', 'C', 'D', 'E'] }, /tasks\[1\]\.choices.*twee tot vier antwoordkeuzes/],
    ['dubbele keuze', lab => { lab.tasks[1].choices = ['A', 'A'] }, /tasks\[1\]\.choices.*dubbele antwoordkeuze/],
    ['lege keuze', lab => { lab.tasks[1].choices = ['A', '  '] }, /tasks\[1\]\.choices\[1\].*tekst ontbreekt/],
    ['answerIndex te groot', lab => { lab.tasks[1].answerIndex = 2 }, /tasks\[1\]\.answerIndex.*verwijst niet naar een antwoordkeuze/],
    ['answerIndex negatief', lab => { lab.tasks[1].answerIndex = -1 }, /tasks\[1\]\.answerIndex.*verwijst niet naar een antwoordkeuze/],
    ['answerIndex als tekst', lab => { lab.tasks[1].answerIndex = '0' }, /tasks\[1\]\.answerIndex.*verwijst niet naar een antwoordkeuze/],
  ]
  for (const [name, change, diagnosis] of cases) {
    const lab = validLab()
    change(lab)
    assert.throws(() => checkTrigonometryLab(lab), error => {
      assert.match(error.message, diagnosis, name)
      return true
    }, name)
  }
  assert.doesNotThrow(() => checkTrigonometryTask(validLab().tasks[0]))
  assert.doesNotThrow(() => checkTrigonometryTask(validLab().tasks[1]))
})

const lessonSpecs = {
  'goniometrische-cirkel': {
    lpd: 'LPD 15+',
    values: [
      ['sinus-150', 'sin', 150, '1/2'],
      ['cosinus-210', 'cos', 210, '-sqrt(3)/2'],
      ['tangens-135', 'tan', 135, '-1'],
      ['sinus-90', 'sin', 90, '1'],
      ['sinus-min-30', 'sin', -30, '-1/2'],
    ],
    choice: { id: 'kwadrant-ii', answerIndex: 1, options: ['I', 'II', 'III', 'IV'], answer: 'II' },
    exitOption: String.raw`\(\frac{\sqrt{2}}{2}\)`,
    board: goniometrischeCirkel,
  },
  'verwante-hoeken': {
    lpd: 'LPD 16',
    values: [
      ['sinus-150', 'sin', 150, '1/2'],
      ['cosinus-135', 'cos', 135, '-sqrt(2)/2'],
      ['sinus-min-45', 'sin', -45, '-sqrt(2)/2'],
      ['cosinus-120', 'cos', 120, '-1/2'],
      ['tangens-225', 'tan', 225, '1'],
    ],
    choice: {
      id: 'keuze-formule', answerIndex: 0,
      options: [
        String.raw`\(\sin(180^\circ - \alpha) = \sin\alpha\)`,
        String.raw`\(\sin(180^\circ - \alpha) = -\sin\alpha\)`,
        String.raw`\(\cos(180^\circ - \alpha) = \cos\alpha\)`,
        String.raw`\(\tan(-\alpha) = \tan\alpha\)`,
      ],
      answer: 'sin(180° − α) = sin α',
    },
    exitOption: String.raw`\(-2\sin\alpha\)`,
    board: verwanteHoeken,
  },
}

test('Beide lessen volgen de ABC-structuur en het lescontract', async () => {
  for (const [id, spec] of Object.entries(lessonSpecs)) {
    const { board } = { board: spec.board }
    const file = readFileSync(new URL(`../src/lessons/${id}.js`, import.meta.url), 'utf8')
    const lines = file.split(/\r?\n/)
    const lpdPattern = spec.lpd.replace('+', '\\+')
    assert.match(lines[0], new RegExp(`^// Wiskunde .* II-WisS''-d ${lpdPattern} `), `${id}: kopregel`)
    assert.equal(lines[1], '// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.', `${id}: eigen materiaal`)

    assert.equal(board.subject, 'Wiskunde', id)
    assert.match(board.title, /\?$/, id)
    assert.equal(board.objectives.length, 3, id)
    for (const goal of board.objectives) {
      assert.ok(goal.prefix.startsWith('Ik kan '), `${id}: doel begint met Ik kan`)
      assert.ok(goal.verb.trim().length > 0 && goal.suffix.trim().length > 0, `${id}: doelonderdelen`)
    }

    assert.deepEqual(board.phases.map(phase => phase.id), ['A', 'B', 'C'], id)
    assert.deepEqual(cardsOf(board).map(card => card.id), [
      'aflezen', 'uitleg', 'lab', 'schrift', 'exit', 'terugblik',
    ], id)
    assert.deepEqual(cardsOf(board).map(card => card.kind), [
      'recall', 'presentation', 'lab', 'paper', 'exit', 'reflection',
    ], id)

    const recall = cardOf(board, 'recall')
    assert.equal(recall.thinkSeconds, 40, id)
    assert.equal(recall.questions.length, 2, id)
    assert.equal(new Set(recall.questions.map(question => question.id)).size, 2, id)
    for (const question of recall.questions) {
      assert.ok(question.prompt.trim() && question.answer.trim(), `${id}: open vraag`)
      assert.equal(question.options, undefined, `${id}: geen antwoordkeuzes in A1`)
    }
    assert.equal(recall.questions[1].visualization, undefined, `${id}: alleen de eerste vraag mag een figuur hebben`)

    const presentation = cardOf(board, 'presentation')
    assert.equal(presentation.slides[0].layout, 'title', id)
    const predict = presentation.slides.find(slide => slide.layout === 'predict')
    assert.ok(predict?.question?.trim() && predict?.revealText?.trim(), `${id}: predict-dia`)
    const solver = presentation.slides.find(slide => slide.layout === 'equation-solver')
    assert.ok(solver, `${id}: uitgewerkt voorbeeld`)
    assert.ok(solver.steps.length >= 1 && solver.steps.length <= 4, `${id}: hoogstens vier stappen`)
    for (const step of solver.steps) {
      assert.ok(step.formula.startsWith('\\(') && step.formula.endsWith('\\)'), `${id}: formule met delimiters`)
    }
    for (const slide of presentation.slides) {
      if (slide.layout === 'equation-solver') continue
      walkStrings(slide, (text, path) => {
        assert.doesNotMatch(text, /\\\(|\\frac/, `${id}: geen ruwe LaTeX in ${path}`)
      }, 'slide')
    }

    const lab = cardOf(board, 'lab').lab
    assert.equal(lab.type, 'trigonometry', id)
    assert.equal(lab.tasks.length, 6, id)
    assert.doesNotThrow(() => checkTrigonometryLab(lab), id)
    assert.equal(new Set(lab.tasks.map(task => task.id)).size, lab.tasks.length, id)
    const valueTasks = lab.tasks.filter(task => task.kind === 'value')
    assert.deepEqual(valueTasks.map(task => task.id), spec.values.map(item => item[0]), id)
    for (const [index, [taskId, asked, angle, expected]] of spec.values.entries()) {
      const task = valueTasks[index]
      assert.equal(task.asked, asked, `${id}: ${taskId}`)
      assert.equal(task.angle, angle, `${id}: ${taskId}`)
      assert.equal(task.expected, expected, `${id}: ${taskId}`)
      assert.equal(exactTrig(angle, asked), expected, `${id}: exactTrig ${taskId}`)
      assert.equal(checkTrigInput(expected, exactTrig(angle, asked)).kind, 'correct', `${id}: ${taskId}`)
      assert.ok(task.hint?.trim(), `${id}: hint ${taskId}`)
      assert.ok(task.explanation?.trim(), `${id}: uitleg ${taskId}`)
    }
    const choiceTasks = lab.tasks.filter(task => task.kind === 'choice')
    assert.equal(choiceTasks.length, 1, id)
    const choice = choiceTasks[0]
    assert.equal(choice.id, spec.choice.id, id)
    assert.equal(choice.answerIndex, spec.choice.answerIndex, id)
    assert.deepEqual(choice.choices, spec.choice.options, id)
    assert.ok(choice.hint?.trim() && choice.explanation?.trim(), id)
    const referenceTasks = lab.tasks.filter(task => task.referenceAngle !== undefined)
    assert.ok(referenceTasks.length >= 1, `${id}: minstens één streeplijn`)
    if (id === 'verwante-hoeken') {
      assert.equal(lab.tasks[0].referenceAngle, 30, 'sin 150° met referentiehoek 30°')
    }

    const paper = cardOf(board, 'paper')
    assert.equal(paper.instructions.length, 6, id)
    assert.equal(paper.extraInstructions.length, 1, id)
    assert.ok(paper.instructions.every(instruction => !instruction.trim().startsWith('Extra:')), id)

    const exit = cardOf(board, 'exit')
    assert.equal(exit.options.length, 4, id)
    assert.equal(new Set(exit.options).size, 4, id)
    assert.equal(exit.answerIndex, 0, id)
    assert.ok(exit.prompt.trim(), id)
    assert.equal(exit.options[0], spec.exitOption, `${id}: juiste optie`)
    assert.equal(exit.visualization, undefined, `${id}: geen onbekende figuur in C1`)

    walkStrings(board, (text, path) => {
      assert.doesNotThrow(() => parseMathText(text), `${id}: formule in ${path}`)
    })
    assert.doesNotMatch(JSON.stringify(board), /Nando/, `${id}: geen Nando-verwijzing in leerlingtekst`)

    const entry = {
      id, title: id, label: 'controle', subjectId: 'wiskunde', classIds: ['demoklas'],
      lpd: id === 'goniometrische-cirkel' ? "II-WisS''-d:15+" : "II-WisS''-d:16",
      path: `lessen/${id}/`, load: async () => ({ board }),
    }
    await validateLessons([entry])
  }
})

test('De gekozen en getypte antwoorden van het lab zijn consistent', async () => {
  for (const [id, spec] of Object.entries(lessonSpecs)) {
    const lab = cardOf(spec.board, 'lab').lab
    for (const task of lab.tasks) {
      assert.doesNotThrow(() => parseMathText(task.explanation), `${id}: uitleg math`)
      if (task.hint) assert.doesNotThrow(() => parseMathText(task.hint), `${id}: hint math`)
      if (task.kind === 'choice') {
        assert.equal(checkChoice(task.answerIndex, task.answerIndex).kind, 'correct', id)
        assert.equal(checkChoice((task.answerIndex + 1) % task.choices.length, task.answerIndex).kind,
          'incorrect', id)
      }
    }
  }
})

test('De labbestanden, figuur en leerkrachtnotities bestaan en bevatten de afgesproken elementen', () => {
  const labComponent = readFileSync(new URL('../src/labs/TrigonometryLab.vue', import.meta.url), 'utf8')
  assert.match(labComponent, /class="trigonometry-lab"/)
  assert.match(labComponent, /data-progress="task"/)
  assert.match(labComponent, /inputmode="text"/)
  assert.match(labComponent, /autocomplete="off"/)
  assert.match(labComponent, /class="trigonometry-lab__choice"/)
  assert.match(labComponent, /data-choice/)
  assert.match(labComponent, /role="status"/)
  assert.match(labComponent, /import UnitCircleFigure from '\.\/UnitCircleFigure\.vue'/)

  const figure = readFileSync(new URL('../src/labs/UnitCircleFigure.vue', import.meta.url), 'utf8')
  assert.match(figure, /class="unit-circle-figure"/)
  assert.match(figure, /<svg/)
  assert.match(figure, /:aria-label="accessibleDescription"/)
  assert.match(figure, /unit-circle-figure__point-label[^>]*>P<\/text>/)
  assert.match(figure, /α = \$\{angleText\(props\.angle\)\}/)
  assert.match(figure, /unitCirclePoint/)
  for (const label of ['I', 'II', 'III', 'IV']) {
    assert.match(figure, new RegExp(`id: '${label}'`), `kwadrant ${label}`)
  }
  const textLabels = [...figure.matchAll(/>([^<>{}]+)<\/text>/g)].map(match => match[1].trim())
  assert.deepEqual(textLabels, ['x', 'y', 'O', 'P'], 'de figuur toont geen coördinaten van P')

  for (const [id, spec] of Object.entries(lessonSpecs)) {
    const doc = readFileSync(new URL(`../docs/lessen/${id}.md`, import.meta.url), 'utf8')
    assert.match(doc, /^# /)
    assert.match(doc, new RegExp(`Leerplandoel: ${spec.lpd.replace('+', '\\+')} · `))
    assert.match(doc, /2e graad doorstroomfinaliteit · B\+S'' \(5 uur\)/)
    for (const heading of [
      '## Benodigde middelen', '## A1 · Voorkennis', '## A2 · Presentatie', '## B1 · Leerlab',
      '## B2 · Verplichte opdrachten', '## B2 · Sneller klaar?', '## C1 · Exitticket', '## C2 · Doelen',
    ]) {
      assert.ok(doc.includes(heading), `${id}: ${heading}`)
    }
    const html = readFileSync(new URL(`../lessen/${id}/index.html`, import.meta.url), 'utf8')
    assert.match(html, /<title>STEM · ABC-lesbord<\/title>/)
    assert.match(html, /src="\/src\/abc\/main\.js"/)
  }
})
