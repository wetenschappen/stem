import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import test from 'node:test'
import { parseMathText } from '../src/guided/math.js'
import {
  GEOMETRY_FIGURE_TYPES, PARALLEL_ANGLE_KEYS, SOLID_SHAPES,
  checkGeometryFigure, checkGeometryLab, checkGeometryNumber, checkGeometryTask,
  checkMulti, checkTextInput, normalizeText, polygonArea, polygonIsValid,
} from '../src/labs/geometry.js'
import { labTypes } from '../src/labs/kinds.js'
import { validateLessons } from './lesson-contract.mjs'

const source = readFileSync(new URL('../src/labs/geometry.js', import.meta.url), 'utf8')
const labSource = readFileSync(new URL('../src/labs/GeometryLab.vue', import.meta.url), 'utf8')
const figureSource = readFileSync(new URL('../src/labs/GeometryFigure.vue', import.meta.url), 'utf8')

const ROOT_URL = new URL('../', import.meta.url)
const LESSONS = [
  {
    id: 'meetinstrumenten', title: 'Meetinstrumenten', taskCount: 4, exitIndex: 1,
    answers: [
      { kind: 'number', input: '54' },
      { kind: 'number', input: '48' },
      { kind: 'choice', index: 0 },
      { kind: 'choice', index: 2 },
    ],
  },
  {
    id: 'driehoeken-en-vierhoeken-classificeren', title: 'Driehoeken en vierhoeken classificeren', taskCount: 4, exitIndex: 2,
    answers: [
      { kind: 'choice', index: 1 },
      { kind: 'choice', index: 1 },
      { kind: 'text', input: 'vierkant' },
      { kind: 'choice', index: 2 },
    ],
  },
  {
    id: 'evenwijdig-loodrecht-en-symmetrie', title: 'Evenwijdig, loodrecht en symmetrie', taskCount: 4, exitIndex: 0,
    answers: [
      { kind: 'number', input: '115' },
      { kind: 'number', input: '65' },
      { kind: 'choice', index: 0 },
      { kind: 'choice', index: 1 },
    ],
  },
  {
    id: 'construeren-met-passers-en-liniaal', title: 'Construeren met passer en liniaal', taskCount: 5, exitIndex: 2,
    answers: [
      { kind: 'choice', index: 0 },
      { kind: 'choice', index: 1 },
      { kind: 'number', input: '6' },
      { kind: 'choice', index: 0 },
      { kind: 'number', input: '145' },
    ],
  },
  {
    id: 'congruentiekenmerken', title: 'Congruentiekenmerken', taskCount: 4, exitIndex: 2,
    answers: [
      { kind: 'choice', index: 0 },
      { kind: 'choice', index: 1 },
      { kind: 'choice', index: 2 },
      { kind: 'choice', index: 3 },
    ],
  },
  {
    id: 'onderlinge-ligging-in-de-ruimte', title: 'Onderlinge ligging in de ruimte', taskCount: 4, exitIndex: 2,
    answers: [
      { kind: 'choice', index: 2 },
      { kind: 'choice', index: 1 },
      { kind: 'number', input: '3' },
      { kind: 'choice', index: 1 },
    ],
  },
  {
    id: 'eigenschappen-van-de-cirkel', title: 'Eigenschappen van de cirkel', taskCount: 4, exitIndex: 2,
    answers: [
      { kind: 'number', input: '65' },
      { kind: 'number', input: '8' },
      { kind: 'choice', index: 0 },
      { kind: 'number', input: '8' },
    ],
  },
  {
    id: 'sinus-cosinus-tangens', title: 'Sinus, cosinus en tangens', taskCount: 5, exitIndex: 1,
    answers: [
      { kind: 'number', input: '0,6' },
      { kind: 'number', input: '0,8' },
      { kind: 'number', input: '0,75' },
      { kind: 'number', input: '1' },
      { kind: 'choice', index: 2 },
    ],
  },
  {
    id: 'hoekensom-in-driehoeken-en-vierhoeken', title: 'Hoekensom in driehoeken en vierhoeken', taskCount: 4, exitIndex: 1,
    answers: [
      { kind: 'number', input: '60' },
      { kind: 'number', input: '70' },
      { kind: 'number', input: '90' },
      { kind: 'number', input: '65' },
    ],
  },
]

const entryFor = id => ({
  id,
  title: id,
  label: 'controle',
  subjectId: 'wiskunde',
  classIds: ['demoklas'],
  path: `lessen/${id}/`,
  load: async () => import(`../src/lessons/${id}.js`),
})
const cardsOf = board => board.phases.flatMap(phase => phase.cards)
const cardOf = (board, kind) => cardsOf(board).find(card => card.kind === kind)
const labOf = board => cardOf(board, 'lab').lab

test('normalizeText ruimt op en checkTextInput vergelijkt hoofdletterongevoelig en met extra varianten', () => {
  assert.equal(normalizeText('  Gelijkbenige   driehoek  '), 'gelijkbenige driehoek')
  assert.equal(normalizeText('VIERKANT'), 'vierkant')
  assert.equal(normalizeText(null), '')
  assert.equal(normalizeText(undefined), '')
  assert.equal(normalizeText(42), '42')

  assert.deepEqual(checkTextInput('  Gelijkbenige   driehoek ', 'gelijkbenige driehoek'),
    { kind: 'correct', message: 'Juist!' })
  assert.equal(checkTextInput('vierkant', ['vierkant', 'ruit']).kind, 'correct')
  assert.equal(checkTextInput('Ruit ', ['vierkant', 'ruit']).kind, 'correct')
  assert.equal(checkTextInput('een vierkant', 'vierkant', ['een vierkant']).kind, 'correct')
  assert.deepEqual(checkTextInput('ruit', 'vierkant'), { kind: 'incorrect', message: 'Niet juist.' })
  assert.deepEqual(checkTextInput('', 'vierkant'), { kind: 'empty', message: 'Typ een antwoord.' })
  assert.deepEqual(checkTextInput('   ', 'vierkant'), { kind: 'empty', message: 'Typ een antwoord.' })
  assert.equal(checkTextInput(null, 'vierkant').kind, 'empty')
  assert.equal(checkTextInput('X', 'vierkant').kind, 'incorrect')
})

test('checkTextInput weigert lege of ongeldige verwachte antwoorden', () => {
  assert.deepEqual(checkTextInput('vierkant', ''),
    { kind: 'invalid', message: 'Het verwachte antwoord is ongeldig.' })
  assert.deepEqual(checkTextInput('vierkant', []),
    { kind: 'invalid', message: 'Het verwachte antwoord is ongeldig.' })
  assert.equal(checkTextInput('vierkant', ['vierkant', ' ']).kind, 'invalid')
  assert.deepEqual(checkTextInput('vierkant', 'vierkant', 'een vierkant'),
    { kind: 'invalid', message: 'De extra antwoorden zijn ongeldig.' })
  assert.deepEqual(checkTextInput('vierkant', 'vierkant', ['']),
    { kind: 'invalid', message: 'De extra antwoorden zijn ongeldig.' })
})

test('checkGeometryNumber gebruikt de exacte rekencontrole: leeg, ongeldig, fout, juist', () => {
  assert.deepEqual(checkGeometryNumber('54', '5.4 * 10'), { kind: 'correct', message: 'Juist!' })
  assert.equal(checkGeometryNumber('5,4 * 10', '54').kind, 'correct')
  assert.equal(checkGeometryNumber('0,6', '3/5').kind, 'correct')
  assert.equal(checkGeometryNumber('0.75', '3/4').kind, 'correct')
  assert.equal(checkGeometryNumber('180 - 35', '145').kind, 'correct')
  assert.equal(checkGeometryNumber('145', '180 - 35').kind, 'correct')
  assert.equal(checkGeometryNumber('2 * sqrt(5^2 - 3^2)', '8').kind, 'correct')
  assert.deepEqual(checkGeometryNumber('48', '54'), { kind: 'incorrect', message: 'Niet juist.' })
  assert.equal(checkGeometryNumber('37,6', '38').kind, 'incorrect',
    'een niet afgerond antwoord is niet exact gelijk aan 38')
  assert.deepEqual(checkGeometryNumber('', '54'), { kind: 'empty', message: 'Typ een getal of een uitdrukking.' })
  assert.deepEqual(checkGeometryNumber('x', '54'), { kind: 'invalid', message: 'Onbekend teken "x".' })
  assert.deepEqual(checkGeometryNumber('1/0', '54'), { kind: 'division-by-zero', message: 'Delen door nul kan niet.' })
  assert.deepEqual(checkGeometryNumber('54', '1/0'), { kind: 'invalid', message: 'De verwachte uitdrukking is ongeldig.' })
})

test('checkMulti: leeg en onvolledig versus fout en juist', () => {
  const choices = ['a', 'b', 'c', 'd']
  assert.deepEqual(checkMulti([], [0, 2], choices), { kind: 'incomplete', message: 'Kies minstens één antwoord.' })
  assert.equal(checkMulti(null, [0, 2], choices).kind, 'incomplete')
  assert.deepEqual(checkMulti([0], [0, 2], choices),
    { kind: 'incomplete', message: 'Nog niet volledig. Kies alle juiste antwoorden.' })
  assert.deepEqual(checkMulti([0, 2], [0, 2], choices), { kind: 'correct', message: 'Juist!' })
  assert.equal(checkMulti([2, 0], [0, 2], choices).kind, 'correct')
  assert.equal(checkMulti([0, 0, 2], [0, 2], choices).kind, 'correct')
  assert.equal(checkMulti([1], [1], choices).kind, 'correct')
  assert.deepEqual(checkMulti([0, 1], [0, 2], choices), { kind: 'incorrect', message: 'Niet juist.' })
  assert.deepEqual(checkMulti([0, 2, 3], [0, 2], choices), { kind: 'incorrect', message: 'Niet juist.' })
  assert.deepEqual(checkMulti([9], [0, 2], choices),
    { kind: 'incorrect', message: 'Kies alleen antwoorden uit de lijst.' })
  assert.equal(checkMulti([0], [], choices).kind, 'incorrect')
  assert.equal(checkMulti([0], [0, 0], choices).kind, 'incorrect')
  assert.equal(checkMulti([0], [5], choices).kind, 'incorrect')
})

test('polygonArea: schoenveterformule, beide oriëntaties en ongeldige invoer', () => {
  assert.equal(polygonArea([[2, 1], [8, 1], [5, 6]]), 15)
  assert.equal(polygonArea([[2, 1], [7, 1], [8, 5.5]]), 11.25)
  assert.equal(polygonArea([[2, 1], [7, 1], [7, 6], [2, 6]]), 25)
  assert.equal(polygonArea([[0, 0], [0, 4], [3, 0]]), 6, 'de richting van de omloop verandert de oppervlakte niet')
  assert.equal(polygonArea([[0, 0], [1, 1], [2, 2]]), 0)
  assert.equal(polygonArea([]), 0)
  assert.equal(polygonArea([[0, 0], [1, 1]]), 0)
  assert.equal(polygonArea([[0, 0], [1, 'x'], [2, 2]]), 0)
  assert.equal(polygonArea(null), 0)
})

test('polygonIsValid: 3–6 punten in het rooster, niet ontaard', () => {
  assert.equal(polygonIsValid({ vertices: [[2, 1], [8, 1], [5, 6]] }), true)
  assert.equal(polygonIsValid({ vertices: [[0, 0], [10, 0], [10, 8], [0, 8]] }), true)
  assert.equal(polygonIsValid({ vertices: [[1, 1], [5, 1], [9, 2], [8, 5], [4, 7], [1, 5]] }), true)
  assert.equal(polygonIsValid([[2, 1], [8, 1], [5, 6]]), true, 'een lijst punten werkt ook')
  assert.equal(polygonIsValid({ vertices: [[2, 1], [8, 1]] }), false)
  assert.equal(polygonIsValid({ vertices: [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1]] }), false)
  assert.equal(polygonIsValid({ vertices: [[-1, 1], [8, 1], [5, 6]] }), false)
  assert.equal(polygonIsValid({ vertices: [[2, 1], [11, 1], [5, 6]] }), false)
  assert.equal(polygonIsValid({ vertices: [[2, 1], [8, 1], [5, 9]] }), false)
  assert.equal(polygonIsValid({ vertices: [[2, 1], [8, 1], [5, -1]] }), false)
  assert.equal(polygonIsValid({ vertices: [[2, 1], [2, 1], [8, 1], [5, 5]] }), false)
  assert.equal(polygonIsValid({ vertices: [[2, 1], [8, 1], [5, 5], [2, 1]] }), false)
  assert.equal(polygonIsValid({ vertices: [[0, 0], [2, 2], [4, 4]] }), false)
  assert.equal(polygonIsValid({ vertices: [[2, 1], [8, 'a'], [5, 6]] }), false)
  assert.equal(polygonIsValid({ vertices: null }), false)
})

const polygonFigure = {
  type: 'polygon', vertices: [[2, 1], [8, 1], [5, 5]], vertexLabels: ['A', 'B', 'C'],
  sideLabels: ['6 cm', '5 cm', '5 cm'], angleLabels: [{ at: 0, text: '50°' }, { at: 2, text: '?' }],
  rightAngles: [1], equalSides: [[1, 2]], parallelSides: [[0, 2]],
  caption: 'Figuur', description: 'Driehoek ABC.',
}

test('checkGeometryFigure aanvaardt alle vijf figuurtypes', () => {
  assert.deepEqual(GEOMETRY_FIGURE_TYPES, ['polygon', 'solid', 'circle', 'parallel-lines', 'congruence'])
  assert.deepEqual(PARALLEL_ANGLE_KEYS, ['topLeft', 'topRight', 'bottomLeft', 'bottomRight'])
  assert.deepEqual(SOLID_SHAPES, ['cube', 'cuboid', 'pyramid', 'sphere', 'cone', 'cylinder'])
  assert.doesNotThrow(() => checkGeometryFigure(polygonFigure))
  for (const shape of SOLID_SHAPES) {
    assert.doesNotThrow(() => checkGeometryFigure({
      type: 'solid', shape, labels: shape === 'cube' ? ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'] : ['T'],
      dimensions: shape === 'cuboid' ? { length: 6, width: 4, height: 3 } : undefined,
      description: 'Ruimtefiguur.',
    }))
  }
  assert.doesNotThrow(() => checkGeometryFigure({
    type: 'circle', points: [{ angle: 0, label: 'A' }, { angle: 130, label: 'B' }, { angle: 250, label: 'C' }],
    segments: [['O', 'A'], ['O', 'B'], ['C', 'A'], ['C', 'B']],
    angles: [{ vertex: 'O', from: 'A', to: 'B', label: '130°' }, { vertex: 'C', from: 'A', to: 'B', label: '?' }],
    tangentAt: 'A', description: 'Cirkel met middelpunt O.',
  }))
  assert.doesNotThrow(() => checkGeometryFigure({
    type: 'parallel-lines', angles: { topLeft: '65°', topRight: '?', bottomLeft: 'c', bottomRight: 'd' },
    description: 'Twee evenwijdige rechten.',
  }))
  assert.doesNotThrow(() => checkGeometryFigure({
    type: 'congruence',
    triangles: [
      { vertexLabels: ['A', 'B', 'C'], sideLabels: ['5 cm', '6 cm', '7 cm'], angleLabels: [{ at: 0, text: '50°' }], rightAngles: [] },
      { vertexLabels: ['D', 'E', 'F'], sideLabels: ['5 cm', '6 cm', '7 cm'], rightAngles: [1] },
    ],
    description: 'Twee driehoeken.',
  }))
})

test('checkGeometryFigure weigert ongeldige figuren met een duidelijke reden', () => {
  const cases = [
    [{ ...polygonFigure, type: 'prisma' }, /onbekend figuurtype/],
    [{ ...polygonFigure, description: ' ' }, /description: tekst ontbreekt/],
    [{ ...polygonFigure, caption: '' }, /caption: tekst ontbreekt/],
    [{ ...polygonFigure, vertices: [[2, 1], [8, 1]] }, /verwacht 3 tot 6 punten/],
    [{ ...polygonFigure, vertices: [[2, 1], [11, 1], [5, 5]] }, /x tussen 0 en 10 en y tussen 0 en 8/],
    [{ ...polygonFigure, vertices: [[2, 1], [2, 1], [5, 5]] }, /dubbele opeenvolgende punten/],
    [{ ...polygonFigure, vertices: [[0, 0], [2, 2], [4, 4]] }, /oppervlakte mag niet 0 zijn/],
    [{ ...polygonFigure, sideLabels: ['1', '2', '3', '4'] }, /hoogstens één label per zijde/],
    [{ ...polygonFigure, sideLabels: ['1', ''] }, /sideLabels\[1\]: tekst ontbreekt/],
    [{ ...polygonFigure, angleLabels: [{ at: 3, text: '50°' }] }, /angleLabels\[0\]\.at: verwijst niet naar een hoekpunt/],
    [{ ...polygonFigure, rightAngles: [1, 1] }, /rightAngles: dubbele index/],
    [{ ...polygonFigure, equalSides: [[0]] }, /verwacht minstens twee zijden/],
    [{ ...polygonFigure, parallelSides: [[0, 2], [2, 1]] }, /hoort bij hoogstens één groep/],
    [{ type: 'solid', shape: 'prisma', description: 'x' }, /onbekende vorm/],
    [{ type: 'solid', shape: 'cube', dimensions: { length: 'zes' }, description: 'x' }, /dimensions\.length: verwacht een getal/],
    [{ type: 'solid', shape: 'cube', labels: ['A', ''], description: 'x' }, /labels\[1\]: tekst ontbreekt/],
    [{ type: 'circle', points: [{ angle: 0, label: 'A' }], description: 'x' }, /verwacht 2 tot 6 punten op de cirkel/],
    [{ type: 'circle', points: [{ angle: 0, label: 'A' }, { angle: 360, label: 'B' }], description: 'x' }, /hoek tussen 0° en 359°/],
    [{ type: 'circle', points: [{ angle: 0, label: 'O' }, { angle: 90, label: 'B' }], description: 'x' }, /O is het middelpunt/],
    [{ type: 'circle', points: [{ angle: 0, label: 'A' }, { angle: 90, label: 'A' }], description: 'x' }, /dubbele waarde "A"/],
    [{ type: 'circle', points: [{ angle: 0, label: 'A' }, { angle: 90, label: 'B' }], segments: [['O', 'Z']], description: 'x' }, /onbekend punt "Z"/],
    [{ type: 'circle', points: [{ angle: 0, label: 'A' }, { angle: 90, label: 'B' }], segments: [['A', 'A']], description: 'x' }, /twee verschillende eindpunten/],
    [{ type: 'circle', points: [{ angle: 0, label: 'A' }, { angle: 90, label: 'B' }], angles: [{ vertex: 'A', from: 'A', to: 'B', label: '?' }], description: 'x' }, /hoekpunt verschilt van de punten van de hoeken/],
    [{ type: 'circle', points: [{ angle: 0, label: 'A' }, { angle: 90, label: 'B' }], angles: [{ vertex: 'O', from: 'A', to: 'A', label: '?' }], description: 'x' }, /verwacht twee verschillende punten/],
    [{ type: 'circle', points: [{ angle: 0, label: 'A' }, { angle: 90, label: 'B' }], tangentAt: 'Z', description: 'x' }, /onbekend punt "Z"/],
    [{ type: 'parallel-lines', angles: {}, description: 'x' }, /verwacht minstens één hoeklabel/],
    [{ type: 'parallel-lines', angles: { middle: '50°' }, description: 'x' }, /onbekende plaats/],
    [{ type: 'parallel-lines', angles: { topLeft: '' }, description: 'x' }, /angles\.topLeft: tekst ontbreekt/],
    [{ type: 'congruence', triangles: [], description: 'x' }, /verwacht precies twee driehoeken/],
    [{ type: 'congruence', triangles: [{ vertexLabels: ['A', 'B', 'C'], sideLabels: ['1', '2'] }], description: 'x' }, /verwacht precies twee driehoeken/],
    [{ type: 'congruence', triangles: [
      { vertexLabels: ['A', 'B', 'C'], sideLabels: ['1', '2', '3'] },
      { vertexLabels: ['D', 'E', 'F'], sideLabels: ['1', '2'] },
    ], description: 'x' }, /sideLabels: verwacht drie zijdelabels/],
    [{ type: 'congruence', triangles: [
      { vertexLabels: ['A', 'A', 'C'], sideLabels: ['1', '2', '3'] },
      { vertexLabels: ['D', 'E', 'F'], sideLabels: ['1', '2', '3'] },
    ], description: 'x' }, /vertexLabels: dubbele labelwaarde/],
    [{ type: 'congruence', triangles: [
      { vertexLabels: ['A', 'B', 'C'], sideLabels: ['1', '2', '3'], rightAngles: [4] },
      { vertexLabels: ['D', 'E', 'F'], sideLabels: ['1', '2', '3'] },
    ], description: 'x' }, /rightAngles\[0\]: verwijst niet naar een hoekpunt/],
    [null, /verwacht een figuur/],
  ]
  for (const [figure, pattern] of cases) {
    assert.throws(() => checkGeometryFigure(figure), pattern)
  }
})

test('checkGeometryTask en checkGeometryLab bewaken de taakvelden per type', () => {
  const base = {
    id: 'taak-1', kind: 'choice', prompt: 'Welke figuur?', figure: polygonFigure,
    choices: ['Driehoek', 'Vierkant'], answerIndex: 0, hint: 'Kijk naar de zijden.', explanation: 'Het is een driehoek.',
  }
  assert.doesNotThrow(() => checkGeometryTask(base))
  assert.doesNotThrow(() => checkGeometryTask({ ...base, kind: 'number', expected: '54', unit: 'mm' }))
  assert.doesNotThrow(() => checkGeometryTask({ ...base, kind: 'text', expected: 'vierkant', alsoAccepted: ['een vierkant'] }))
  assert.doesNotThrow(() => checkGeometryTask({ ...base, kind: 'multi', choices: ['a', 'b', 'c'], answerIndexes: [0, 2] }))
  assert.doesNotThrow(() => checkGeometryLab({ tasks: [base] }))
  assert.doesNotThrow(() => checkGeometryLab(labTypes.geometry.defaults))

  const cases = [
    [{ ...base, id: '' }, /id: tekst ontbreekt/],
    [{ ...base, kind: 'open' }, /onbekend taaktype/],
    [{ ...base, prompt: '' }, /prompt: tekst ontbreekt/],
    [{ ...base, explanation: ' ' }, /explanation: tekst ontbreekt/],
    [{ ...base, hint: 42 }, /hint: tekst ontbreekt/],
    [{ ...base, figure: undefined }, /figure: verwacht een figuur/],
    [{ ...base, choices: ['alleen'] }, /verwacht 2 tot 5 antwoordkeuzes/],
    [{ ...base, choices: ['a', 'a'] }, /dubbele antwoordkeuze/],
    [{ ...base, choices: ['a', 'a', 'b', 'c', 'd', 'e'] }, /verwacht 2 tot 5 antwoordkeuzes/],
    [{ ...base, answerIndex: 2 }, /answerIndex: verwijst niet naar een antwoordkeuze/],
    [{ ...base, kind: 'number', expected: '2 +' }, /geen geldige uitdrukking/],
    [{ ...base, kind: 'number', expected: '1/0' }, /delen door nul kan niet/],
    [{ ...base, kind: 'number', expected: '2', unit: ' ' }, /unit: tekst ontbreekt/],
    [{ ...base, kind: 'text', expected: '' }, /verwacht tekst of een niet-lege lijst teksten/],
    [{ ...base, kind: 'text', expected: [] }, /verwacht tekst of een niet-lege lijst teksten/],
    [{ ...base, kind: 'text', expected: 'x', alsoAccepted: 'y' }, /alsoAccepted: verwacht een lijst teksten/],
    [{ ...base, kind: 'multi', choices: ['a', 'b'], answerIndexes: [] }, /kies één of meer juiste antwoorden/],
    [{ ...base, kind: 'multi', choices: ['a', 'b'], answerIndexes: [0, 0] }, /dubbele index/],
    [{ ...base, kind: 'multi', choices: ['a', 'b'], answerIndexes: [2] }, /verwijst niet naar een antwoordkeuze/],
  ]
  for (const [task, pattern] of cases) {
    assert.throws(() => checkGeometryTask(task), pattern)
  }

  assert.throws(() => checkGeometryLab(null), /verwacht een labobject/)
  assert.throws(() => checkGeometryLab({ tasks: [] }), /verwacht 1 tot 6 opgaven/)
  assert.throws(() => checkGeometryLab({ tasks: Array.from({ length: 7 }, (_, i) => ({ ...base, id: `t${i}` })) }),
    /verwacht 1 tot 6 opgaven/)
  assert.throws(() => checkGeometryLab({ tasks: [base, { ...base }] }), /dubbele waarde "taak-1"/)
})

test('De standaardwaarden en de bronbestanden van het lab voldoen aan de afspraken', () => {
  assert.equal(labTypes.geometry.label, 'Figuren onderzoeken en beschrijven')
  assert.equal(labTypes.geometry.defaults.tasks.length, 1)
  const task = labTypes.geometry.defaults.tasks[0]
  assert.equal(task.id, 'driehoek-classificatie')
  assert.equal(task.kind, 'choice')
  assert.equal(task.answerIndex, 1)
  assert.equal(task.figure.type, 'polygon')
  assert.equal(polygonIsValid(task.figure), true)
  assert.equal(polygonArea(task.figure.vertices), 15)
  assert.deepEqual(checkTextInput('Gelijkbenige driehoek', task.choices[task.answerIndex]),
    { kind: 'correct', message: 'Juist!' })
  assert.doesNotThrow(() => checkGeometryLab(labTypes.geometry.defaults))

  assert.doesNotMatch(source, /\beval\s*\(/)
  assert.doesNotMatch(source, /new\s+Function\s*\(/)
  assert.doesNotMatch(source, /from\s+['"]vue['"]/)
  assert.doesNotMatch(source, /\.vue['"]/)
  assert.match(labSource, /class="geometry-lab"/)
  assert.match(labSource, /data-progress="task"/)
  assert.match(labSource, /class="geometry-lab__choice"/)
  assert.match(labSource, /autocomplete="off"/)
  assert.match(labSource, /role="status"/)
  assert.match(labSource, /Jouw antwoord/)
  assert.match(labSource, /GeometryFigure/)
  assert.match(figureSource, /class="geometry-figure"/)
  assert.match(figureSource, /role="img"/)
  assert.match(figureSource, /<title>\{\{ figure\.description \}\}<\/title>/)
})

test('Alle negen lesbestanden voldoen aan het lescontract en aan de geometry-labcontroles', async () => {
  const entries = LESSONS.map(lesson => entryFor(lesson.id))
  await validateLessons(entries)

  for (const lesson of LESSONS) {
    const { board } = await import(`../src/lessons/${lesson.id}.js`)
    assert.equal(board.subject, 'Wiskunde', lesson.id)
    assert.equal(board.title, board.title.trim(), lesson.id)
    assert.match(board.title, /\?$/, `${lesson.id}: de titel is een concrete vraagzin`)
    assert.equal(board.objectives.length, 3, lesson.id)
    for (const goal of board.objectives) {
      assert.ok(goal.prefix.startsWith('Ik kan '), `${lesson.id}: doel begint met Ik kan`)
      assert.ok(goal.verb.trim() && goal.suffix.trim(), lesson.id)
    }
    const cards = cardsOf(board)
    assert.deepEqual(cards.map(card => card.kind),
      ['recall', 'presentation', 'lab', 'paper', 'exit', 'reflection'], lesson.id)
    assert.deepEqual(cards.map(card => card.id),
      ['aflezen', 'uitleg', 'lab', 'schrift', 'exit', 'terugblik'], lesson.id)

    const recall = cardOf(board, 'recall')
    assert.equal(recall.thinkSeconds, 40, lesson.id)
    assert.equal(recall.questions.length, 2, lesson.id)
    assert.equal(new Set(recall.questions.map(question => question.id)).size, 2, lesson.id)
    for (const question of recall.questions) {
      assert.ok(question.prompt.trim() && question.answer.trim(), lesson.id)
      assert.equal(question.options, undefined, lesson.id)
      assert.doesNotThrow(() => parseMathText(question.answer), lesson.id)
    }
    assert.equal(recall.questions[1].visualization, undefined,
      `${lesson.id}: de tweede instapvraag heeft geen figuur`)
    if (recall.questions[0].visualization !== undefined) {
      assert.ok(['arithmetic', 'number-line', 'linear-function', 'quadratic-function', 'linear-system',
        'triangle-figure', 'angle-figure', 'histogram', 'dot-plot', 'equation-figure']
        .includes(recall.questions[0].visualization.type), lesson.id)
    }

    const presentation = cardOf(board, 'presentation')
    assert.equal(presentation.slides[0].layout, 'title', lesson.id)
    assert.ok(presentation.slides.some(slide => slide.layout === 'predict'
      && slide.question && slide.revealText), `${lesson.id}: minstens één predict-dia`)
    assert.ok(presentation.slides.some(slide => slide.layout === 'equation-solver'
      && slide.steps.length >= 1 && slide.steps.length <= 4
      && slide.steps.every(step => step.formula.startsWith('\\(') && step.formula.endsWith('\\)'))),
    `${lesson.id}: minstens één uitgewerkt voorbeeld`)
    for (const slide of presentation.slides) {
      if (slide.layout === 'predict' || slide.layout === 'steps') {
        const content = [slide.question, slide.revealText,
          ...(slide.steps ?? []).map(step => step.text)].join(' ')
        assert.doesNotMatch(content, /\\\(|\\frac/, `${lesson.id}: geen platte LaTeX in v-html`)
      }
    }

    const lab = labOf(board)
    assert.equal(lab.type, 'geometry', lesson.id)
    assert.equal(lab.tasks.length, lesson.taskCount, `${lesson.id}: aantal labopgaven`)
    assert.doesNotThrow(() => checkGeometryLab(lab, `${lesson.id}.lab`), lesson.id)
    assert.equal(new Set(lab.tasks.map(task => task.id)).size, lab.tasks.length, lesson.id)
    lab.tasks.forEach((task, index) => {
      assert.ok(task.figure && task.figure.description, `${lesson.id}: taak ${index + 1} heeft een figuur met beschrijving`)
      assert.ok(task.explanation.trim(), `${lesson.id}: taak ${index + 1} heeft uitleg`)
      assert.doesNotThrow(() => parseMathText(task.explanation), `${lesson.id}: uitleg taak ${index + 1}`)
      const answer = lesson.answers[index]
      assert.equal(task.kind, answer.kind, `${lesson.id}: taak ${index + 1} soort`)
      if (task.kind === 'choice') {
        assert.equal(answer.index, task.answerIndex, `${lesson.id}: taak ${index + 1} juiste keuze`)
      } else if (task.kind === 'number') {
        assert.equal(checkGeometryNumber(answer.input, task.expected).kind, 'correct',
          `${lesson.id}: taak ${index + 1} antwoord ${answer.input}`)
        assert.equal(checkGeometryNumber(String(Number(answer.input.replace(',', '.')) + 1), task.expected).kind, 'incorrect',
          `${lesson.id}: taak ${index + 1} fout antwoord`)
      } else if (task.kind === 'text') {
        assert.equal(checkTextInput(answer.input, task.expected, task.alsoAccepted ?? []).kind, 'correct',
          `${lesson.id}: taak ${index + 1} antwoord ${answer.input}`)
        assert.equal(checkTextInput('geen juist antwoord', task.expected, task.alsoAccepted ?? []).kind, 'incorrect')
      }
    })

    const paper = cardOf(board, 'paper')
    assert.equal(paper.instructions.length, 6, lesson.id)
    assert.equal(paper.extraInstructions.length, 1, lesson.id)
    assert.ok(paper.instructions.every(item => item.trim().length > 0), lesson.id)
    assert.ok(paper.extraInstructions.every(item => item.trim().length > 0 && !item.startsWith('Extra:')), lesson.id)
    assert.ok(paper.instructions.some(item => /fout|klopt dat|waarom|oorzaak/i.test(item)),
      `${lesson.id}: minstens één opdracht met foutenanalyse`)

    const exit = cardOf(board, 'exit')
    assert.equal(exit.options.length, 4, lesson.id)
    assert.equal(new Set(exit.options).size, 4, lesson.id)
    assert.equal(exit.answerIndex, lesson.exitIndex, `${lesson.id}: juiste keuze exitticket`)
    assert.ok(exit.prompt.trim(), lesson.id)
    if (exit.visualization !== undefined) {
      assert.ok(['arithmetic', 'number-line', 'linear-function', 'quadratic-function', 'linear-system',
        'triangle-figure', 'angle-figure', 'histogram', 'dot-plot', 'equation-figure']
        .includes(exit.visualization.type), lesson.id)
    }

    const reflection = cardOf(board, 'reflection')
    assert.deepEqual(reflection, { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' })

    assert.ok(existsSync(new URL(`lessen/${lesson.id}/index.html`, ROOT_URL)), `${lesson.id}: lessen/${lesson.id}/index.html`)
    assert.ok(existsSync(new URL(`docs/lessen/${lesson.id}.md`, ROOT_URL)), `${lesson.id}: docs/lessen/${lesson.id}.md`)
  }
})

test('Elke les heeft de verwachte leerkrachtnotities en lesroute', () => {
  const required = [
    '## Benodigde middelen',
    '## A1 · Voorkennis',
    '## A2 · Presentatie',
    '## B1 · Leerlab',
    '## B2 · Verplichte opdrachten',
    '## B2 · Sneller klaar?',
    '## C1 · Exitticket',
    '## C2 · Doelen',
  ]
  for (const lesson of LESSONS) {
    const doc = readFileSync(new URL(`docs/lessen/${lesson.id}.md`, ROOT_URL), 'utf8')
    assert.match(doc, /^# \S/, `${lesson.id}: korte lestitel`)
    assert.match(doc, /^Leerplandoel: /m, `${lesson.id}: leerplandoel`)
    for (const heading of required) {
      assert.ok(doc.includes(heading), `${lesson.id}: ontbrekende sectie ${heading}`)
    }
    const html = readFileSync(new URL(`lessen/${lesson.id}/index.html`, ROOT_URL), 'utf8')
    assert.match(html, /<title>STEM · ABC-lesbord<\/title>/, lesson.id)
    assert.match(html, /<script type="module" src="\/src\/abc\/main\.js"><\/script>/, lesson.id)
  }
})

test('Elke wiskundeles heeft een foutenanalyse-opdracht in B2 en een exitticket met vier unieke keuzes', async () => {
  for (const lesson of LESSONS) {
    const { board } = await import(`../src/lessons/${lesson.id}.js`)
    const paper = cardOf(board, 'paper')
    assert.ok(paper.instructions.some(item => /fout|Fout|klopt dat|waarom/i.test(item)),
      `${lesson.id}: foutenanalyse of verklaring in B2`)
    const exit = cardOf(board, 'exit')
    assert.ok(exit.options.every(option => typeof option === 'string' && option.trim().length > 0), lesson.id)
  }
})

test('De geometry-contractfuncties weigeren kapotte labconfiguraties', async () => {
  const { board } = await import('../src/lessons/meetinstrumenten.js')
  const cases = [
    [lab => { lab.tasks = [] }, /verwacht 1 tot 6 opgaven/],
    [lab => { lab.tasks[0].id = lab.tasks[1].id }, /dubbele waarde/],
    [lab => { delete lab.tasks[0].figure.description }, /description: tekst ontbreekt/],
    [lab => { lab.tasks[0].figure.vertices = [[2, 1], [20, 1], [5, 5]] }, /x tussen 0 en 10/],
    [lab => { lab.tasks[0].figure = { type: 'circle', points: [], description: 'x' } }, /verwacht 2 tot 6 punten op de cirkel/],
    [lab => { lab.tasks[0].expected = '5.4 * x' }, /geen geldige uitdrukking/],
    [lab => { lab.tasks[2].answerIndex = 9 }, /verwijst niet naar een antwoordkeuze/],
    [lab => { lab.tasks[2].choices = ['a'] }, /verwacht 2 tot 5 antwoordkeuzes/],
  ]
  for (const [change, pattern] of cases) {
    const lab = structuredClone(labOf(board))
    change(lab)
    assert.throws(() => checkGeometryLab(lab), pattern)
  }
})
