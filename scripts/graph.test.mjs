import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import test from 'node:test'
import { leerplandoelForLesson } from '../src/data/leerplandoelen.js'
import { labTypeIds, labTypes } from '../src/labs/kinds.js'
import {
  GRAPH_LIMITS, checkChoice, checkGraphLab, checkGraphModel, checkNumberInput, checkTextInput,
  connectedComponents, degree, degrees, describeGraph, eulerInfo, isConnected,
  minimumSpanningTree, neighbors, normalizeGraph, normalizeTextAnswer, shortestPath,
} from '../src/labs/graph.js'
import { board as modelBoard } from '../src/lessons/grafen-als-model.js'
import { board as solveBoard } from '../src/lessons/grafen-om-problemen-op-te-lossen.js'
import { validateLessons } from './lesson-contract.mjs'

const source = readFileSync(new URL('../src/labs/graph.js', import.meta.url), 'utf8')

const square = {
  nodes: [
    { id: 'A', x: 1, y: 1 },
    { id: 'B', x: 3, y: 1 },
    { id: 'C', x: 3, y: 3 },
    { id: 'D', x: 1, y: 3 },
  ],
  edges: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A']],
}

test('normalizeGraph: eenheden, labels, objectbogen en ongeldige bogen', () => {
  assert.deepEqual(normalizeGraph({}), { nodes: [], edges: [] })
  assert.deepEqual(normalizeGraph(null), { nodes: [], edges: [] })
  const normalized = normalizeGraph({
    nodes: [
      { id: 'A', x: 1, y: 2 },
      { id: 'B', x: 3, y: 4, label: 'Beta' },
      { id: 'A', x: 9, y: 9 },
      { id: 'C', x: '5', y: '6' },
    ],
    edges: [
      ['A', 'B'],
      ['B', 'C', 4],
      ['C', 'B', 7],
      ['A', 'A', 2],
      ['A', 'X', 2],
      { from: 'C', to: 'A', weight: '2,5' },
      ['C', 'A'],
      ['C', 'A', -3],
      ['B', 'A', 0],
    ],
  })
  assert.deepEqual(normalized.nodes, [
    { id: 'A', x: 1, y: 2, label: 'A' },
    { id: 'B', x: 3, y: 4, label: 'Beta' },
    { id: 'C', x: 5, y: 6, label: 'C' },
  ])
  assert.deepEqual(normalized.edges, [
    { from: 'A', to: 'B', weight: 1 },
    { from: 'B', to: 'C', weight: 4 },
    { from: 'C', to: 'A', weight: 2.5 },
  ])
})

test('neighbors en degree(s): volgorde van de knopen, onbekende knopen en geïsoleerde knopen', () => {
  assert.deepEqual(neighbors(square, 'A'), ['B', 'D'])
  assert.deepEqual(neighbors(square, 'C'), ['B', 'D'])
  assert.deepEqual(neighbors(square, 'Z'), [])
  assert.equal(degree(square, 'A'), 2)
  assert.equal(degree(square, 'Z'), 0)
  assert.deepEqual(degrees(square), { A: 2, B: 2, C: 2, D: 2 })

  const withIsolated = {
    nodes: [{ id: 'C', x: 1, y: 1 }, { id: 'A', x: 2, y: 2 }, { id: 'B', x: 3, y: 1 }, { id: 'Z', x: 5, y: 5 }],
    edges: [['B', 'A'], ['A', 'C']],
  }
  assert.deepEqual(neighbors(withIsolated, 'A'), ['C', 'B'])
  assert.deepEqual(degrees(withIsolated), { C: 1, A: 2, B: 1, Z: 0 })
  assert.equal(degree(withIsolated, 'Z'), 0)
})

test('connectedComponents en isConnected', () => {
  assert.deepEqual(connectedComponents({}), [])
  assert.equal(isConnected({}), false)
  assert.deepEqual(connectedComponents(square), [['A', 'B', 'C', 'D']])
  assert.equal(isConnected(square), true)

  const split = {
    nodes: [{ id: 'A', x: 1, y: 1 }, { id: 'B', x: 2, y: 1 }, { id: 'C', x: 4, y: 1 }, { id: 'D', x: 5, y: 1 }, { id: 'E', x: 8, y: 4 }],
    edges: [['A', 'B'], ['C', 'D']],
  }
  assert.deepEqual(connectedComponents(split), [['A', 'B'], ['C', 'D'], ['E']])
  assert.equal(isConnected(split), false)
  assert.equal(isConnected({ nodes: [{ id: 'A', x: 1, y: 1 }], edges: [] }), true)
})

test('shortestPath: Dijkstra met gewichten, geen pad en begin = einde', () => {
  const weighted = {
    nodes: [{ id: 'A', x: 1, y: 1 }, { id: 'B', x: 2, y: 2 }, { id: 'C', x: 3, y: 1 }, { id: 'D', x: 4, y: 2 }],
    edges: [['A', 'B', 1], ['B', 'D', 2], ['A', 'C', 2], ['C', 'D', 10], ['B', 'C', 1]],
  }
  assert.deepEqual(shortestPath(weighted, 'A', 'D'), { distance: 3, path: ['A', 'B', 'D'] })
  assert.deepEqual(shortestPath(weighted, 'A', 'C'), { distance: 2, path: ['A', 'C'] })
  assert.deepEqual(shortestPath(weighted, 'D', 'A'), { distance: 3, path: ['D', 'B', 'A'] })
  assert.deepEqual(shortestPath(weighted, 'A', 'A'), { distance: 0, path: ['A'] })
  assert.equal(shortestPath(weighted, 'A', 'Z'), null)
  assert.equal(shortestPath(weighted, 'Z', 'A'), null)

  const disconnected = {
    nodes: [{ id: 'A', x: 1, y: 1 }, { id: 'B', x: 2, y: 1 }, { id: 'C', x: 4, y: 1 }],
    edges: [['A', 'B', 3]],
  }
  assert.equal(shortestPath(disconnected, 'A', 'C'), null)
  assert.deepEqual(shortestPath(square, 'A', 'C'), { distance: 2, path: ['A', 'B', 'C'] })
})

test('eulerInfo: circuit, spoor, geen van beide en niet-samenhangend', () => {
  assert.deepEqual(eulerInfo(square), { odd: [], hasEulerCircuit: true, hasEulerTrail: false })
  const trail = { nodes: square.nodes, edges: [['A', 'B'], ['B', 'C'], ['C', 'D']] }
  assert.deepEqual(eulerInfo(trail), { odd: ['A', 'D'], hasEulerCircuit: false, hasEulerTrail: true })
  const star = {
    nodes: [{ id: 'A', x: 1, y: 1 }, { id: 'B', x: 2, y: 1 }, { id: 'C', x: 3, y: 1 }, { id: 'D', x: 2, y: 2 }],
    edges: [['A', 'B'], ['A', 'C'], ['A', 'D']],
  }
  assert.deepEqual(eulerInfo(star), { odd: ['A', 'B', 'C', 'D'], hasEulerCircuit: false, hasEulerTrail: false })

  const disconnectedOdd = {
    nodes: [{ id: 'A', x: 1, y: 1 }, { id: 'B', x: 2, y: 1 }, { id: 'C', x: 3, y: 1 }, { id: 'D', x: 4, y: 1 }, { id: 'E', x: 5, y: 1 }, { id: 'F', x: 6, y: 1 }],
    edges: [['A', 'B'], ['B', 'C'], ['C', 'A'], ['D', 'E'], ['E', 'F']],
  }
  assert.deepEqual(eulerInfo(disconnectedOdd).odd, ['D', 'F'])
  assert.equal(eulerInfo(disconnectedOdd).hasEulerTrail, false, 'niet samenhangend')
  assert.equal(eulerInfo(disconnectedOdd).hasEulerCircuit, false)
  assert.deepEqual(eulerInfo({}), { odd: [], hasEulerCircuit: false, hasEulerTrail: false })
})

test('minimumSpanningTree: Kruskal met gewichten, losse knopen en niet-samenhangend', () => {
  const weighted = {
    nodes: [{ id: 'A', x: 1, y: 1 }, { id: 'B', x: 2, y: 2 }, { id: 'C', x: 3, y: 1 }, { id: 'D', x: 4, y: 2 }],
    edges: [['A', 'B', 4], ['A', 'C', 2], ['B', 'C', 1], ['B', 'D', 5], ['C', 'D', 3]],
  }
  const tree = minimumSpanningTree(weighted)
  assert.equal(tree.weight, 6)
  assert.deepEqual(tree.edges, [
    { from: 'B', to: 'C', weight: 1 },
    { from: 'A', to: 'C', weight: 2 },
    { from: 'C', to: 'D', weight: 3 },
  ])
  assert.equal(minimumSpanningTree(square).weight, 3)
  assert.deepEqual(minimumSpanningTree({ nodes: [{ id: 'A', x: 1, y: 1 }], edges: [] }), { weight: 0, edges: [] })
  const disconnected = { nodes: weighted.nodes, edges: [['A', 'B', 1], ['C', 'D', 1]] }
  assert.equal(minimumSpanningTree(disconnected), null)
  assert.equal(minimumSpanningTree({}), null)

  const withTie = {
    nodes: weighted.nodes,
    edges: [['A', 'B', 1], ['A', 'C', 1], ['B', 'C', 1], ['C', 'D', 1]],
  }
  assert.deepEqual(minimumSpanningTree(withTie).edges, [
    { from: 'A', to: 'B', weight: 1 },
    { from: 'A', to: 'C', weight: 1 },
    { from: 'C', to: 'D', weight: 1 },
  ])
})

test('describeGraph: korte tekst voor de figuur', () => {
  assert.equal(describeGraph({}), 'Lege graaf zonder knopen.')
  assert.equal(describeGraph({ nodes: [{ id: 'A', x: 1, y: 1 }], edges: [] }), 'Graaf met 1 knoop (A) en geen bogen.')
  assert.equal(describeGraph(square), 'Graaf met 4 knopen (A, B, C, D) en 4 bogen: A-B, B-C, C-D, D-A.')
  const weighted = {
    nodes: [{ id: 'A', x: 1, y: 1 }, { id: 'B', x: 2, y: 2 }],
    edges: [['A', 'B', 2.5]],
  }
  assert.equal(describeGraph(weighted), 'Graaf met 2 knopen (A, B) en 1 boog: A-B (2,5).')
})

test('Tekstantwoorden: normaliseren en controleren', () => {
  assert.equal(normalizeTextAnswer('  A,  C  '), 'a c')
  assert.equal(normalizeTextAnswer('A → C → D'), 'a c d')
  assert.equal(normalizeTextAnswer('A -> C -> D'), 'a c d')
  assert.equal(normalizeTextAnswer('a;c;d'), 'a c d')
  assert.equal(normalizeTextAnswer('A C D.'), 'a c d')
  assert.equal(normalizeTextAnswer(null), '')

  assert.deepEqual(checkTextInput('', 'A, C'), { kind: 'empty', message: 'Typ een antwoord.' })
  assert.deepEqual(checkTextInput('   ', 'A, C'), { kind: 'empty', message: 'Typ een antwoord.' })
  assert.deepEqual(checkTextInput(null, 'A, C'), { kind: 'empty', message: 'Typ een antwoord.' })
  assert.equal(checkTextInput('A, C', 'A, C').kind, 'correct')
  assert.equal(checkTextInput('a c', 'A, C').kind, 'correct')
  assert.equal(checkTextInput('C → A', ['A, C', 'C, A']).kind, 'correct')
  assert.equal(checkTextInput('A -> C -> D', 'A, C, D').kind, 'correct')
  assert.equal(checkTextInput('D, B', 'B, D', ['D, B']).kind, 'correct')
  assert.equal(checkTextInput('A, B', 'A, C').kind, 'incorrect')
  assert.equal(checkTextInput('A, B', 'A, C').message, 'Nog niet.')
  assert.equal(checkTextInput('A, C', 'A, C').message, 'Juist!')
  assert.equal(checkTextInput('???', 'A, C').kind, 'invalid')
  assert.equal(checkTextInput('A, C', '', []).kind, 'invalid')
  assert.equal(checkTextInput('A, C', [], []).kind, 'invalid')
  assert.equal(checkTextInput('A, C', 'A, C', ['']).kind, 'invalid')
})

test('Getal- en keuzecontrole', () => {
  assert.equal(checkNumberInput('3', '3').kind, 'correct')
  assert.equal(checkNumberInput('03', '3').kind, 'correct')
  assert.equal(checkNumberInput('2/4', '0,5').kind, 'correct')
  assert.equal(checkNumberInput('0,5', '1/2').kind, 'correct')
  assert.equal(checkNumberInput('4', '3').kind, 'incorrect')
  assert.equal(checkNumberInput('4', '3').message, 'Nog niet.')
  assert.equal(checkNumberInput('-1', '1').kind, 'incorrect')
  assert.equal(checkNumberInput('', '3').kind, 'empty')
  assert.equal(checkNumberInput('3 +', '3').kind, 'invalid')
  assert.equal(checkNumberInput('1/0', '3').kind, 'division-by-zero')

  assert.equal(checkChoice(0, 0).kind, 'correct')
  assert.equal(checkChoice(0, 0).message, 'Juist!')
  assert.equal(checkChoice(1, 0).kind, 'incorrect')
  assert.equal(checkChoice(1, 0).message, 'Nog niet.')
  assert.equal(checkChoice(null, 0).kind, 'invalid')
  assert.equal(checkChoice(-1, 0).kind, 'invalid')
  assert.equal(checkChoice('0', 0).kind, 'invalid')
  assert.equal(checkChoice(0, -1).kind, 'invalid')
  assert.equal(checkChoice(0, null).kind, 'invalid')
})

test('De pure module gebruikt geen eval, new Function of Vue', () => {
  assert.doesNotMatch(source, /\beval\s*\(/)
  assert.doesNotMatch(source, /new\s+Function\s*\(/)
  assert.doesNotMatch(source, /from\s+['"]vue['"]/)
  assert.doesNotMatch(source, /\.vue['"]/)
  assert.match(source, /from '\.\/arithmetic\.js'/)
  assert.equal(GRAPH_LIMITS.minNodes, 2)
  assert.equal(GRAPH_LIMITS.maxNodes, 8)
  assert.equal(GRAPH_LIMITS.minTasks, 1)
  assert.equal(GRAPH_LIMITS.maxTasks, 6)
})

test('kinds.js bevat de standaardwaarden van het lab graph', () => {
  assert.ok(labTypeIds.includes('graph'))
  assert.equal(labTypes.graph.label, 'Grafen als model en als hulpmiddel')
  const lab = labTypes.graph.defaults
  assert.equal(checkGraphLab(lab, 'lab'), true)
  assert.equal(lab.tasks.length, 1)
  const [task] = lab.tasks
  assert.equal(task.id, 'graden')
  assert.equal(task.kind, 'number')
  assert.deepEqual(task.graph.edges, [['A', 'B'], ['B', 'C'], ['B', 'D'], ['C', 'D']])
  assert.equal(task.expected, '3')
  assert.equal(degree(task.graph, 'B'), 3)
  assert.equal(checkNumberInput('3', task.expected).kind, 'correct')
  assert.deepEqual(neighbors(task.graph, 'B'), ['A', 'C', 'D'])
})

function validLab() {
  return {
    type: 'graph',
    tasks: [{
      id: 'graden',
      kind: 'number',
      prompt: 'Hoeveel graad heeft knoop B?',
      graph: {
        nodes: [{ id: 'A', x: 1, y: 1 }, { id: 'B', x: 2, y: 2 }, { id: 'C', x: 3, y: 1 }],
        edges: [['A', 'B'], ['B', 'C']],
      },
      expected: '2',
      hint: 'Tel de bogen aan B.',
      explanation: 'Aan B hangen twee bogen.',
    }],
  }
}

const invalidLabs = [
  ['ontbrekende taken', lab => { delete lab.tasks }, /lab\.tasks: verwacht één tot zes opgaven/],
  ['lege taken', lab => { lab.tasks = [] }, /lab\.tasks: verwacht één tot zes opgaven/],
  ['te veel taken', lab => {
    for (let i = 0; i < 6; i++) lab.tasks.push({ ...structuredClone(lab.tasks[0]), id: `extra-${i}` })
  }, /lab\.tasks: verwacht één tot zes opgaven/],
  ['taak zonder object', lab => { lab.tasks[0] = null }, /tasks\[0\]: verwacht een opgaveobject/],
  ['ontbrekende id', lab => { delete lab.tasks[0].id }, /tasks\[0\]\.id: tekst ontbreekt/],
  ['dubbele id', lab => { lab.tasks.push({ ...structuredClone(lab.tasks[0]) }) }, /tasks\[1\]\.id: dubbele waarde "graden"/],
  ['lege prompt', lab => { lab.tasks[0].prompt = ' ' }, /tasks\[0\]\.prompt: tekst ontbreekt/],
  ['ontbrekende uitleg', lab => { delete lab.tasks[0].explanation }, /tasks\[0\]\.explanation: tekst ontbreekt/],
  ['hint geen tekst', lab => { lab.tasks[0].hint = 42 }, /tasks\[0\]\.hint: tekst ontbreekt/],
  ['onbekend type', lab => { lab.tasks[0].kind = 'formula' }, /kind: verwacht number, text of choice/],
  ['ontbrekende graaf', lab => { delete lab.tasks[0].graph }, /graph: verwacht een graafobject/],
  ['te weinig knopen', lab => { lab.tasks[0].graph.nodes = [{ id: 'A', x: 1, y: 1 }] }, /nodes: verwacht twee tot acht knopen/],
  ['te veel knopen', lab => {
    lab.tasks[0].graph.nodes = Array.from({ length: 9 }, (_, i) => ({ id: `N${i}`, x: 1, y: 1 }))
  }, /nodes: verwacht twee tot acht knopen/],
  ['dubbele knoop-id', lab => { lab.tasks[0].graph.nodes[1].id = 'A' }, /dubbele knoop-id "A"/],
  ['knoop buiten x', lab => { lab.tasks[0].graph.nodes[0].x = 11 }, /x: verwacht een waarde tussen 0 en 10/],
  ['knoop buiten y', lab => { lab.tasks[0].graph.nodes[0].y = -1 }, /y: verwacht een waarde tussen 0 en 8/],
  ['knoop x geen getal', lab => { lab.tasks[0].graph.nodes[0].x = 'midden' }, /x: verwacht een getal/],
  ['leeg knooplabel', lab => { lab.tasks[0].graph.nodes[0].label = ' ' }, /label: tekst ontbreekt/],
  ['bogen geen lijst', lab => { lab.tasks[0].graph.edges = 'AB' }, /edges: verwacht een lijst met bogen/],
  ['boog te kort', lab => { lab.tasks[0].graph.edges[0] = ['A'] }, /verwacht \[van, na\] of \[van, na, gewicht\]/],
  ['boog naar onbekende knoop', lab => { lab.tasks[0].graph.edges[0] = ['A', 'Z'] }, /verwijst naar een onbekende knoop "Z"/],
  ['lus', lab => { lab.tasks[0].graph.edges[0] = ['A', 'A'] }, /een boog verbindt twee verschillende knopen/],
  ['dubbele ongerichte boog', lab => { lab.tasks[0].graph.edges.push(['B', 'A']) }, /dubbele boog "B-A"/],
  ['gewicht nul', lab => { lab.tasks[0].graph.edges[0] = ['A', 'B', 0] }, /\[2\]: verwacht een positief gewicht/],
  ['gewicht negatief', lab => { lab.tasks[0].graph.edges[0] = ['A', 'B', -3] }, /\[2\]: verwacht een positief gewicht/],
  ['gewicht geen getal', lab => { lab.tasks[0].graph.edges[0] = ['A', 'B', 'vier'] }, /\[2\]: verwacht een getal/],
  ['weighted geen boolean', lab => { lab.tasks[0].graph.weighted = 'ja' }, /weighted: verwacht een boolean/],
  ['lege caption', lab => { lab.tasks[0].graph.caption = ' ' }, /caption: tekst ontbreekt/],
  ['getal zonder expected', lab => { delete lab.tasks[0].expected }, /expected: tekst ontbreekt/],
  ['ongeldige expected', lab => { lab.tasks[0].expected = '2 +' }, /expected: ongeldige uitdrukking/],
  ['deling door nul in expected', lab => { lab.tasks[0].expected = '1/0' }, /expected: delen door nul kan niet/],
  ['tekst lege lijst', lab => { Object.assign(lab.tasks[0], { kind: 'text', expected: [] }) }, /expected: verwacht een tekst of een niet-lege lijst/],
  ['tekst leeg', lab => { Object.assign(lab.tasks[0], { kind: 'text', expected: '' }) }, /expected: tekst ontbreekt/],
  ['tekst zonder string', lab => { Object.assign(lab.tasks[0], { kind: 'text', expected: [42] }) }, /expected\[0\]: tekst ontbreekt/],
  ['alsoAccepted leeg', lab => { Object.assign(lab.tasks[0], { kind: 'text', expected: 'A, C', alsoAccepted: [] }) }, /alsoAccepted: verwacht een niet-lege lijst/],
  ['alsoAccepted zonder string', lab => { Object.assign(lab.tasks[0], { kind: 'text', expected: 'A, C', alsoAccepted: [1] }) }, /alsoAccepted\[0\]: tekst ontbreekt/],
  ['één keuze', lab => { Object.assign(lab.tasks[0], { kind: 'choice', choices: ['Ja'], answerIndex: 0 }) }, /choices: verwacht twee tot vier keuzes/],
  ['vijf keuzes', lab => { Object.assign(lab.tasks[0], { kind: 'choice', choices: ['1', '2', '3', '4', '5'], answerIndex: 0 }) }, /choices: verwacht twee tot vier keuzes/],
  ['dubbele keuze', lab => { Object.assign(lab.tasks[0], { kind: 'choice', choices: ['Ja', 'Ja'], answerIndex: 0 }) }, /dubbele waarde "Ja"/],
  ['lege keuze', lab => { Object.assign(lab.tasks[0], { kind: 'choice', choices: ['', 'Nee'], answerIndex: 0 }) }, /choices\[0\]: tekst ontbreekt/],
  ['answerIndex te groot', lab => { Object.assign(lab.tasks[0], { kind: 'choice', choices: ['Ja', 'Nee'], answerIndex: 2 }) }, /answerIndex: verwacht een antwoordindex van 0 tot 1/],
  ['answerIndex geen geheel getal', lab => { Object.assign(lab.tasks[0], { kind: 'choice', choices: ['Ja', 'Nee'], answerIndex: '0' }) }, /answerIndex: verwacht een antwoordindex van 0 tot 1/],
]

for (const [name, change, diagnosis] of invalidLabs) {
  test(`Graph-contract weigert: ${name}`, () => {
    const lab = validLab()
    change(lab)
    assert.throws(() => checkGraphLab(lab, 'lab'), diagnosis)
  })
}

test('checkGraphModel controleert één graaf afzonderlijk', () => {
  assert.equal(checkGraphModel(square, 'figuur'), square)
  assert.throws(() => checkGraphModel({ nodes: [], edges: [] }, 'figuur'), /figuur\.nodes: verwacht twee tot acht knopen/)
})

function lessonEntry(id, board) {
  return {
    id,
    title: id,
    label: 'controle',
    subjectId: 'wiskunde',
    classIds: ['demoklas'],
    lpd: leerplandoelForLesson(id)?.id,
    path: `lessen/${id}/`,
    load: async () => ({ board }),
  }
}

function lessonCards(board) {
  return board.phases.flatMap(phase => phase.cards)
}

function checkPresentation(board, id) {
  const presentation = lessonCards(board).find(card => card.kind === 'presentation')
  assert.equal(presentation.slides[0].layout, 'title')
  assert.ok(presentation.slides.some(slide => slide.layout === 'predict' && slide.question && slide.revealText))
  assert.ok(presentation.slides.some(slide => slide.layout === 'equation-solver' || slide.layout === 'steps'))
  for (const slide of presentation.slides) {
    if (['predict', 'steps'].includes(slide.layout)) {
      const content = [slide.question, slide.revealText, ...(slide.steps ?? []).map(step => step.text)].join(' ')
      assert.doesNotMatch(content, /\\\(|\\frac/, `${id}: geen platte LaTeX in v-html`)
    }
  }
}

test('Les Grafen als model: contract, graafberekeningen en labantwoorden', async () => {
  const id = 'grafen-als-model'
  const lpd = leerplandoelForLesson(id)
  assert.equal(lpd.code, 'LPD K2')
  assert.equal(lpd.kind, 'keuze')
  await validateLessons([lessonEntry(id, modelBoard)])
  assert.equal(modelBoard.subject, 'Wiskunde')
  assert.equal(modelBoard.objectives.length, 3)
  assert.ok(modelBoard.objectives.every(goal => goal.prefix.startsWith('Ik kan ')))

  const cards = lessonCards(modelBoard)
  assert.deepEqual(cards.map(card => card.id), ['aflezen', 'uitleg', 'lab', 'schrift', 'exit', 'terugblik'])
  assert.deepEqual(cards.map(card => card.kind), ['recall', 'presentation', 'lab', 'paper', 'exit', 'reflection'])
  const recall = cards[0]
  assert.equal(recall.thinkSeconds, 40)
  assert.equal(recall.questions.length, 2)
  assert.ok(recall.questions.every(question => !question.options))
  checkPresentation(modelBoard, id)

  const labCard = cards.find(card => card.kind === 'lab')
  assert.equal(labCard.lab.type, 'graph')
  assert.equal(checkGraphLab(labCard.lab, 'lab'), true)
  const tasks = labCard.lab.tasks
  assert.ok(tasks.length >= 4)
  assert.deepEqual(tasks.map(task => task.kind), ['number', 'text', 'choice', 'text', 'choice'])

  const busGraph = tasks[0].graph
  assert.equal(degree(busGraph, 'B'), 3)
  assert.equal(tasks[0].expected, String(degree(busGraph, 'B')))
  assert.equal(checkNumberInput(tasks[0].expected, String(degree(busGraph, 'B'))).kind, 'correct')
  assert.equal(checkNumberInput('4', tasks[0].expected).kind, 'incorrect')

  assert.deepEqual(neighbors(busGraph, 'C'), ['B', 'D'])
  assert.equal(checkTextInput(tasks[1].expected, neighbors(busGraph, 'C').join(', ')).kind, 'correct')
  assert.equal(checkTextInput('D, B', tasks[1].expected, tasks[1].alsoAccepted).kind, 'correct')
  assert.equal(checkTextInput('B', tasks[1].expected).kind, 'incorrect')

  assert.equal(isConnected(busGraph), false)
  assert.deepEqual(connectedComponents(busGraph), [['A', 'B', 'C', 'D', 'E'], ['F', 'G']])
  assert.equal(tasks[2].answerIndex, 1)
  assert.match(tasks[2].choices[tasks[2].answerIndex], /^Nee/)
  assert.equal(checkChoice(tasks[2].answerIndex, tasks[2].answerIndex).kind, 'correct')

  assert.deepEqual(shortestPath(busGraph, 'A', 'D'), { distance: 3, path: ['A', 'B', 'C', 'D'] })
  assert.equal(checkTextInput(tasks[3].expected, 'A → B → C → D').kind, 'correct')
  assert.equal(checkTextInput(tasks[3].expected, 'A, B, D').kind, 'incorrect')
  assert.equal(tasks[4].answerIndex, 0)
  assert.match(tasks[4].choices[tasks[4].answerIndex], /rechtstreekse buslijn/)

  for (const task of tasks) {
    assert.equal(checkGraphModel(task.graph, 'graaf'), task.graph)
    assert.ok(task.explanation)
  }

  const paper = cards.find(card => card.kind === 'paper')
  assert.equal(paper.instructions.length, 6)
  assert.equal(paper.extraInstructions.length, 1)

  const exit = cards.find(card => card.kind === 'exit')
  assert.equal(exit.options.length, 4)
  assert.equal(new Set(exit.options).size, 4)
  assert.equal(exit.answerIndex, 0)
  const exitGraph = {
    nodes: [{ id: 'K', x: 1, y: 1 }, { id: 'L', x: 2, y: 2 }, { id: 'M', x: 3, y: 1 }, { id: 'N', x: 4, y: 2 }],
    edges: [['K', 'L'], ['L', 'M'], ['M', 'N'], ['K', 'M']],
  }
  assert.deepEqual(degrees(exitGraph), { K: 2, L: 2, M: 3, N: 1 })
  assert.equal(isConnected(exitGraph), true)
  assert.equal(edgeSum(exitGraph), 2 * exitGraph.edges.length)
  assert.match(exit.options[exit.answerIndex], /samenhangend en de graad van M is 3/)
})

function edgeSum(graph) {
  return Object.values(degrees(graph)).reduce((sum, value) => sum + value, 0)
}

test('Les Grafen om problemen op te lossen: contract, Dijkstra, Eulerspoor, Kruskal en kleuring', async () => {
  const id = 'grafen-om-problemen-op-te-lossen'
  const lpd = leerplandoelForLesson(id)
  assert.equal(lpd.code, 'LPD K3')
  assert.equal(lpd.kind, 'keuze')
  await validateLessons([lessonEntry(id, solveBoard)])
  assert.equal(solveBoard.subject, 'Wiskunde')
  assert.equal(solveBoard.objectives.length, 3)
  assert.ok(solveBoard.objectives.every(goal => goal.prefix.startsWith('Ik kan ')))

  const cards = lessonCards(solveBoard)
  assert.deepEqual(cards.map(card => card.id), ['aflezen', 'uitleg', 'lab', 'schrift', 'exit', 'terugblik'])
  const recall = cards[0]
  assert.equal(recall.thinkSeconds, 40)
  assert.equal(recall.questions.length, 2)
  assert.ok(recall.questions.every(question => !question.options))
  checkPresentation(solveBoard, id)

  const labCard = cards.find(card => card.kind === 'lab')
  assert.equal(labCard.lab.type, 'graph')
  assert.equal(checkGraphLab(labCard.lab, 'lab'), true)
  const tasks = labCard.lab.tasks
  assert.equal(tasks.length, 6)
  assert.deepEqual(tasks.map(task => task.kind), ['choice', 'number', 'number', 'text', 'number', 'choice'])

  const graph = tasks[0].graph
  assert.deepEqual(degrees(graph), { A: 2, B: 3, C: 4, D: 3, E: 2 })
  const euler = eulerInfo(graph)
  assert.deepEqual(euler, { odd: ['B', 'D'], hasEulerCircuit: false, hasEulerTrail: true })
  assert.equal(tasks[0].answerIndex, 0)
  assert.match(tasks[0].choices[tasks[0].answerIndex], /precies twee knopen met oneven graad/)
  assert.match(tasks[0].choices[tasks[0].answerIndex], /Eulerspoor/)
  assert.equal(checkChoice(tasks[0].answerIndex, tasks[0].answerIndex).kind, 'correct')

  assert.equal(tasks[1].expected, String(euler.odd.length))
  assert.equal(checkNumberInput(tasks[1].expected, String(euler.odd.length)).kind, 'correct')

  const shortest = shortestPath(graph, 'A', 'E')
  assert.deepEqual(shortest, { distance: 7, path: ['A', 'C', 'D', 'E'] })
  assert.equal(tasks[2].expected, String(shortest.distance))
  assert.equal(checkNumberInput(tasks[2].expected, String(shortest.distance)).kind, 'correct')
  assert.equal(checkTextInput(tasks[3].expected, shortest.path.join(', ')).kind, 'correct')
  assert.equal(checkTextInput(tasks[3].expected, 'A -> C -> D -> E').kind, 'correct')
  assert.equal(checkTextInput(tasks[3].expected, 'A, B, D, E').kind, 'incorrect')

  const mst = minimumSpanningTree(graph)
  assert.equal(mst.weight, 8)
  assert.deepEqual(mst.edges, [
    { from: 'B', to: 'C', weight: 1 },
    { from: 'A', to: 'C', weight: 2 },
    { from: 'D', to: 'E', weight: 2 },
    { from: 'C', to: 'D', weight: 3 },
  ])
  assert.equal(tasks[4].expected, String(mst.weight))
  assert.equal(checkNumberInput(tasks[4].expected, String(mst.weight)).kind, 'correct')

  // Knoopkleuring: A, B en C vormen een driehoek; drie kleuren volstaan.
  assert.ok(neighbors(graph, 'A').includes('B') && neighbors(graph, 'A').includes('C'))
  assert.ok(neighbors(graph, 'B').includes('C'))
  const colors = { A: 1, B: 2, C: 3, D: 1, E: 2 }
  for (const edge of normalizeGraph(graph).edges) {
    assert.notEqual(colors[edge.from], colors[edge.to], `${edge.from}-${edge.to}`)
  }
  assert.equal(tasks[5].choices[tasks[5].answerIndex], '3')

  for (const task of tasks) {
    assert.equal(checkGraphModel(task.graph, 'graaf'), task.graph)
    assert.ok(task.explanation)
  }

  const paper = cards.find(card => card.kind === 'paper')
  assert.equal(paper.instructions.length, 6)
  assert.equal(paper.extraInstructions.length, 1)

  const exit = cards.find(card => card.kind === 'exit')
  assert.equal(exit.options.length, 4)
  assert.equal(new Set(exit.options).size, 4)
  assert.equal(exit.answerIndex, 0)
  const exitGraph = {
    nodes: [{ id: 'K', x: 1, y: 1 }, { id: 'L', x: 2, y: 2 }, { id: 'M', x: 3, y: 1 }, { id: 'N', x: 4, y: 2 }],
    edges: [['K', 'L', 5], ['K', 'M', 2], ['L', 'M', 2], ['M', 'N', 4], ['L', 'N', 9]],
  }
  assert.deepEqual(shortestPath(exitGraph, 'K', 'N'), { distance: 6, path: ['K', 'M', 'N'] })
  assert.match(exit.options[exit.answerIndex], /^6 via K → M → N$/)
})

test('De lesbestanden, routepagina en leerkrachtnotities bestaan', () => {
  for (const id of ['grafen-als-model', 'grafen-om-problemen-op-te-lossen']) {
    assert.ok(existsSync(new URL(`../lessen/${id}/index.html`, import.meta.url)), `lessen/${id}/index.html`)
    assert.ok(existsSync(new URL(`../docs/lessen/${id}.md`, import.meta.url)), `docs/lessen/${id}.md`)
    assert.ok(existsSync(new URL(`../src/lessons/${id}.js`, import.meta.url)), `src/lessons/${id}.js`)
  }
})

test('De graafcomponenten volgen de labafspraken', () => {
  const lab = readFileSync(new URL('../src/labs/GraphLab.vue', import.meta.url), 'utf8')
  const figure = readFileSync(new URL('../src/labs/GraphFigure.vue', import.meta.url), 'utf8')
  assert.match(lab, /defineOptions\(\{ inheritAttrs: false \}\)/)
  assert.match(lab, /labTypes\.graph\.defaults\.tasks/)
  assert.match(lab, /v-if="showPrompt"/)
  assert.match(lab, /<slot name="prompt" \/>/)
  assert.match(lab, /data-progress="task"/)
  assert.match(lab, /class="graph-lab__choice"/)
  assert.match(lab, /:data-choice="choiceIndex"/)
  assert.match(lab, /Jouw antwoord/)
  assert.match(lab, /autocomplete="off"/)
  assert.match(lab, /role="status"/)
  assert.match(lab, /graph-lab__check/)
  assert.match(lab, /graph-lab__next/)
  assert.match(lab, /class="graph-lab"/)
  assert.match(figure, /class="graph-figure"/)
  assert.match(figure, /:data-node="node\.id"/)
  assert.match(figure, /:data-edge="edge\.key"/)
  assert.match(figure, /:aria-label="accessibleDescription"/)
  assert.match(figure, /\(yRange - y\) \/ yRange/)
})
