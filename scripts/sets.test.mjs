import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { leerplandoelForLesson } from '../src/data/leerplandoelen.js'
import { parseMathText } from '../src/guided/math.js'
import { labTypeIds, labTypes } from '../src/labs/kinds.js'
import {
  COUNT_ASKS, COUNT_ASK_MEANINGS, SET_OPERATIONS, TASK_KINDS,
  checkMembership, checkNumber, checkSetInput, countForAsk, countParts, countResult,
  difference, formatSet, intersection, isSubset, membership, operationLabel, operationResult,
  parseSetInput, setsLabProblems, subsetResult, taskAnswer, treeCombinations, treeCount, union,
} from '../src/labs/sets.js'
import { validateLessons } from './lesson-contract.mjs'
import * as setsLesson from '../src/lessons/verzamelingen-en-venndiagrammen.js'
import * as countingLesson from '../src/lessons/telproblemen.js'

const source = readFileSync(new URL('../src/labs/sets.js', import.meta.url), 'utf8')

test('Verzamelingen bewerken: gesorteerd, uniek en met negatieve getallen', () => {
  assert.deepEqual(intersection([2, 4, 6, 8], [3, 6, 9]), [6])
  assert.deepEqual(union([2, 4, 6, 8], [3, 6, 9]), [2, 3, 4, 6, 8, 9])
  assert.deepEqual(difference([2, 4, 6, 8], [3, 6, 9]), [2, 4, 8])

  assert.deepEqual(intersection([8, 2, 6, 2], [9, 6, 3, 6]), [6])
  assert.deepEqual(union([], [3, 1, 1]), [1, 3])
  assert.deepEqual(union([-3, 1], [-1, 0]), [-3, -1, 0, 1])
  assert.deepEqual(difference([5, 5, 1], [1]), [5])
  assert.deepEqual(intersection([], [1]), [])
  assert.deepEqual(difference([1, 2], []), [1, 2])
  assert.deepEqual(difference([1, 2], [1, 2]), [])
  assert.deepEqual(difference([1, 2], [3]), [1, 2])
  assert.deepEqual(union([1, 'x', null], [2]), [1, 2])

  assert.deepEqual(SET_OPERATIONS, ['intersection', 'union', 'difference'])
  assert.equal(operationLabel('intersection'), 'A ∩ B')
  assert.equal(operationLabel('union'), 'A ∪ B')
  assert.equal(operationLabel('difference'), 'A \\ B')
  assert.equal(operationLabel('onbekend'), '')
})

test('membership en operationResult berekenen het resultaat uit sets, bewerking en element', () => {
  const task = { sets: { A: [2, 4, 6, 8], B: [3, 6, 9] }, operation: 'intersection', element: 6 }
  assert.equal(membership(task), true)
  assert.equal(membership({ ...task, element: 4 }), false)
  assert.equal(membership({ ...task, operation: 'union', element: 9 }), true)
  assert.equal(membership({ ...task, operation: 'difference', element: 6 }), false)
  assert.equal(membership({ ...task, operation: 'difference', element: 8 }), true)
  assert.equal(membership({ ...task, element: undefined }), false)
  assert.equal(membership({ ...task, operation: 'onbekend', element: 6 }), false)

  assert.deepEqual(operationResult(task), [6])
  assert.deepEqual(operationResult({ ...task, operation: 'union' }), [2, 3, 4, 6, 8, 9])
  assert.deepEqual(operationResult({ ...task, operation: 'difference' }), [2, 4, 8])
  assert.deepEqual(operationResult({ ...task, operation: 'onbekend' }), [])

  assert.equal(taskAnswer({ ...task, kind: 'membership' }), true)
  assert.deepEqual(taskAnswer({ ...task, kind: 'list' }), [6])
})

test('isSubset en subsetResult: elk element van de eerste verzameling zit in de tweede', () => {
  assert.equal(isSubset([2, 4], [2, 4, 6, 8]), true)
  assert.equal(isSubset([2, 5], [2, 4, 6, 8]), false)
  assert.equal(isSubset([], [1, 2]), true)
  assert.equal(isSubset([1], []), false)
  assert.equal(isSubset(null, [1]), false)
  assert.equal(isSubset([1], null), false)

  assert.equal(subsetResult({ sets: { A: [2, 4], B: [2, 4, 6, 8] }, subsetOf: 'A' }), true)
  assert.equal(subsetResult({ sets: { A: [2, 4], B: [2, 4, 6, 8] }, subsetOf: 'B' }), false)
  assert.equal(subsetResult({ sets: { A: [2, 4, 6, 8], B: [2, 4] }, subsetOf: 'B' }), true)
  assert.equal(subsetResult({ sets: { A: [2, 4], B: [2, 4] }, subsetOf: 'A' }), true)
  assert.equal(subsetResult({ sets: { A: [1], B: [2] }, subsetOf: 'C' }), false)
  assert.equal(taskAnswer({ kind: 'subset', sets: { A: [2, 4], B: [2, 4, 6, 8] }, subsetOf: 'A' }), true)
})

test('countParts en countResult: unie, doorsnede, regio’s en de twee complementbetekenissen', () => {
  const counts = { total: 30, A: 18, B: 12, both: 5 }
  const task = (ask, c = counts) => ({ kind: 'count', counts: c, ask })

  assert.deepEqual(countParts({ counts }), {
    onlyA: 13,
    both: 5,
    onlyB: 7,
    outside: 5,
    union: 25,
    complementA: 12,
    complementB: 18,
  })
  assert.equal(counts.A + counts.B - counts.both, 25, '|A ∪ B| = |A| + |B| − |A ∩ B|')
  assert.equal(counts.total - (counts.A + counts.B - counts.both), 5)

  assert.deepEqual(COUNT_ASKS, ['union', 'intersection', 'onlyA', 'onlyB', 'neither', 'complement'])
  assert.equal(COUNT_ASK_MEANINGS.union, '|A ∪ B|')
  assert.equal(COUNT_ASK_MEANINGS.complement, '|A^c|')
  assert.equal(countResult(task('union')), 25)
  assert.equal(countResult(task('intersection')), 5)
  assert.equal(countResult(task('onlyA')), 13)
  assert.equal(countResult(task('onlyB')), 7)
  assert.equal(countResult(task('neither')), 5)
  assert.equal(countResult(task('complement')), 12)
  // complement = |A^c| = total − A, dus niet hetzelfde als “buiten A en B” (neither).
  assert.equal(countResult(task('complement')), counts.total - counts.A)
  assert.notEqual(countResult(task('complement')), countResult(task('neither')))
  assert.equal(countForAsk({ counts }, 'onlyA'), 13)
  assert.equal(countResult(task('onbekend')), null)
  assert.equal(countResult({ kind: 'count', counts: { total: 1 }, ask: 'union' }), null)
  assert.equal(countParts(null), null)

  // Randgevallen: lege doorsnede, alles in beide, niets in A of B.
  assert.equal(countResult(task('union', { total: 25, A: 10, B: 8, both: 0 })), 18)
  assert.equal(countResult(task('neither', { total: 25, A: 10, B: 8, both: 0 })), 7)
  assert.equal(countResult(task('union', { total: 20, A: 8, B: 8, both: 8 })), 8)
  assert.equal(countResult(task('neither', { total: 20, A: 8, B: 8, both: 8 })), 12)
  assert.equal(countResult(task('onlyA', { total: 20, A: 8, B: 8, both: 8 })), 0)
  assert.equal(countResult(task('neither', { total: 10, A: 0, B: 0, both: 0 })), 10)
  assert.equal(countResult(task('complement', { total: 10, A: 0, B: 0, both: 0 })), 10)
})

test('treeCount en treeCombinations: productregel en volledige combinaties', () => {
  const tree = {
    kind: 'tree',
    groups: [
      { label: 'broodjes', options: ['kaas', 'ham', 'ei'] },
      { label: 'dranken', options: ['water', 'melk'] },
    ],
  }
  assert.equal(treeCount(tree), 6)
  assert.equal(treeCombinations(tree).length, 6)
  assert.deepEqual(treeCombinations(tree)[0], ['kaas', 'water'])
  assert.deepEqual(treeCombinations(tree).at(-1), ['ei', 'melk'])

  assert.equal(treeCount({
    groups: [
      { label: 'a', options: [1, 2] },
      { label: 'b', options: [1, 2, 3] },
      { label: 'c', options: [1, 2] },
    ],
  }), 12)
  assert.equal(treeCount({ groups: [{ label: 'a', options: ['x'] }] }), 1)
  assert.equal(treeCount({ groups: [] }), 0)
  assert.equal(treeCount({ groups: [{ label: 'a', options: [] }] }), 0)
  assert.equal(treeCount(null), 0)
  assert.deepEqual(treeCombinations({ groups: [] }), [])
  assert.deepEqual(treeCombinations({ groups: [{ label: 'a', options: [] }] }), [])
})

test('parseSetInput: komma’s, puntkomma’s, spaties en accolades; lege en ongeldige invoer', () => {
  assert.deepEqual(parseSetInput('2, 3, 5'), { kind: 'parsed', values: [2, 3, 5] })
  assert.deepEqual(parseSetInput('2; 3; 5'), { kind: 'parsed', values: [2, 3, 5] })
  assert.deepEqual(parseSetInput('{2, 3, 5}'), { kind: 'parsed', values: [2, 3, 5] })
  assert.deepEqual(parseSetInput(' 5  2 3 '), { kind: 'parsed', values: [2, 3, 5] })
  assert.deepEqual(parseSetInput('5, 2, 5'), { kind: 'parsed', values: [2, 5] })
  assert.deepEqual(parseSetInput('−2; 0; 4'), { kind: 'parsed', values: [-2, 0, 4] })
  assert.deepEqual(parseSetInput('{}'), { kind: 'parsed', values: [] })
  assert.deepEqual(parseSetInput('{ }'), { kind: 'parsed', values: [] })

  for (const empty of ['', '   ', null, undefined]) {
    const result = parseSetInput(empty)
    assert.equal(result.kind, 'empty')
    assert.match(result.message, /2, 4, 6/)
  }
  for (const bad of ['2, x', '2.5', '{2, 4', '2, 4}', '[2, 4]', ',,,']) {
    const result = parseSetInput(bad)
    assert.equal(result.kind, 'invalid', bad)
    assert.ok(result.message)
  }
})

test('checkSetInput: volgorde maakt niet uit en dubbele invoer wordt genegeerd', () => {
  assert.deepEqual(checkSetInput('2, 4, 6', [2, 4, 6]), { kind: 'correct', message: 'Juist!' })
  assert.deepEqual(checkSetInput('6, 2, 4', [2, 4, 6]), { kind: 'correct', message: 'Juist!' })
  assert.deepEqual(checkSetInput('{6; 2; 4}', [2, 4, 6]), { kind: 'correct', message: 'Juist!' })
  assert.deepEqual(checkSetInput('2, 2, 4, 6', [2, 4, 6]), { kind: 'correct', message: 'Juist!' })
  assert.deepEqual(checkSetInput('2, 4', [2, 4, 6]), { kind: 'incorrect', message: 'Nog niet.' })
  assert.deepEqual(checkSetInput('2, 4, 8', [2, 4, 6]), { kind: 'incorrect', message: 'Nog niet.' })
  assert.deepEqual(checkSetInput('{}', []), { kind: 'correct', message: 'Juist!' })
  assert.equal(checkSetInput('', [2]).kind, 'empty')
  assert.equal(checkSetInput('x', [2]).kind, 'invalid')
})

test('checkMembership en checkNumber vergelijken exact', () => {
  assert.equal(checkMembership(true, true), true)
  assert.equal(checkMembership(false, true), false)
  assert.equal(checkMembership(false, false), true)
  assert.equal(checkMembership('ja', true), true)
  assert.equal(checkMembership('nee', false), true)
  assert.equal(checkMembership('ja', false), false)
  assert.equal(checkMembership(null, false), false)
  assert.equal(checkMembership(true, null), false)

  const right = checkNumber('25', 25)
  assert.equal(right.kind, 'correct')
  assert.equal(right.message, 'Juist!')
  const wrong = checkNumber('24', 25)
  assert.equal(wrong.kind, 'incorrect')
  assert.equal(wrong.message, 'Nog niet.')
  assert.equal(checkNumber('6,0', 6).kind, 'correct')
  assert.equal(checkNumber(' 6 ', 6).kind, 'correct')
  assert.equal(checkNumber('', 6).kind, 'empty')
  assert.equal(checkNumber('x', 6).kind, 'invalid')
  assert.equal(checkNumber('25,5', 25).kind, 'incorrect')
  assert.equal(checkNumber('1/0', 25).kind, 'division-by-zero')
})

test('formatSet en taskAnswer vatten alle taaktypes samen', () => {
  assert.equal(formatSet([4, 2, 2]), '{2, 4}')
  assert.equal(formatSet([]), '∅')
  assert.equal(formatSet(null), '∅')
  assert.equal(taskAnswer({ kind: 'membership', sets: { A: [1, 2], B: [2, 3] }, operation: 'intersection', element: 2 }), true)
  assert.deepEqual(taskAnswer({ kind: 'list', sets: { A: [1, 2], B: [2, 3] }, operation: 'union' }), [1, 2, 3])
  assert.equal(taskAnswer({ kind: 'subset', sets: { A: [1], B: [1, 2] }, subsetOf: 'A' }), true)
  assert.equal(taskAnswer({ kind: 'count', counts: { total: 10, A: 6, B: 5, both: 2 }, ask: 'union' }), 9)
  assert.equal(taskAnswer({ kind: 'tree', groups: [{ label: 'a', options: ['x', 'y'] }] }), 2)
  assert.equal(taskAnswer({ kind: 'onbekend' }), null)
  assert.deepEqual(TASK_KINDS, ['membership', 'list', 'subset', 'count', 'tree'])
})

test('De bron gebruikt geen Vue, eval of new Function en werkt met exacte getallen', () => {
  assert.doesNotMatch(source, /from\s+['"]vue['"]/)
  assert.doesNotMatch(source, /\beval\s*\(/)
  assert.doesNotMatch(source, /new\s+Function\s*\(/)
  assert.match(source, /import \{ checkArithmeticInput \} from '\.\/arithmetic\.js'/)
})

test('kinds.js en de labcomponenten: standaardwaarden, klassen en toegankelijkheid', () => {
  assert.ok(labTypeIds.includes('sets'))
  assert.equal(labTypes.sets.label, 'Werken met verzamelingen en venndiagrammen')
  const defaults = labTypes.sets.defaults
  assert.equal(defaults.tasks.length, 1)
  const task = defaults.tasks[0]
  assert.deepEqual(
    {
      id: task.id,
      kind: task.kind,
      prompt: task.prompt,
      sets: task.sets,
      operation: task.operation,
      element: task.element,
      answer: task.answer,
      hint: task.hint,
      explanation: task.explanation,
    },
    {
      id: 'doorsnede',
      kind: 'membership',
      prompt: 'Zit 6 in A ∩ B?',
      sets: { A: [2, 4, 6, 8], B: [3, 6, 9] },
      operation: 'intersection',
      element: 6,
      answer: true,
      hint: 'Zoek de getallen die in A én in B zitten.',
      explanation: '6 zit in A en in B, dus 6 ∈ A ∩ B. Het antwoord is ja.',
    },
  )
  assert.equal(membership(task), true)
  assert.deepEqual(setsLabProblems(defaults), [])

  const labSource = readFileSync(new URL('../src/labs/SetsLab.vue', import.meta.url), 'utf8')
  for (const pattern of [
    /class="sets-lab"/, /data-progress="task"/, /class="sets-lab__choice"/,
    /data-choice="ja"/, /data-choice="nee"/, /readonly/, /role="status"/,
    /Jouw antwoord/, /bv\. 2, 4, 6/, /Volgende/, /Opnieuw/,
  ]) {
    assert.match(labSource, pattern)
  }

  const figureSource = readFileSync(new URL('../src/labs/VennFigure.vue', import.meta.url), 'utf8')
  for (const pattern of [
    /class="venn-figure"/, /data-region/, /<title>/, /aria-label|:aria-label/,
    /venn-figure__universe/, /circle/,
  ]) {
    assert.match(figureSource, pattern)
  }
})

test('Contractregels van het sets-lab: geldige configuraties en geweigerde afwijkingen', () => {
  const tasks = {
    membership: {
      id: 'doorsnede', kind: 'membership', prompt: 'Zit 6 in A ∩ B?',
      sets: { A: [2, 4, 6, 8], B: [3, 6, 9] }, operation: 'intersection', element: 6,
      answer: true, hint: 'hint', explanation: 'uitleg',
    },
    list: {
      id: 'unie', kind: 'list', prompt: 'Schrijf A ∪ B.',
      sets: { A: [2, 4, 6, 8], B: [3, 6, 9] }, operation: 'union', expected: [2, 3, 4, 6, 8, 9],
      hint: 'hint', explanation: 'uitleg',
    },
    subset: {
      id: 'deel', kind: 'subset', prompt: 'Is B ⊂ A?',
      sets: { A: [2, 4, 6, 8], B: [2, 4] }, subsetOf: 'B', answer: true,
      hint: 'hint', explanation: 'uitleg',
    },
    count: {
      id: 'tel', kind: 'count', prompt: 'Hoeveel minstens één sport?',
      counts: { total: 30, A: 18, B: 12, both: 5 }, ask: 'union', expected: 25,
      hint: 'hint', explanation: 'uitleg',
    },
    tree: {
      id: 'boom', kind: 'tree', prompt: 'Hoeveel menu’s?',
      groups: [
        { label: 'broodjes', options: ['kaas', 'ham', 'ei'] },
        { label: 'dranken', options: ['water', 'melk'] },
      ],
      expected: 6, hint: 'hint', explanation: 'uitleg',
    },
  }
  const labWith = task => ({ tasks: [structuredClone(task)] })
  for (const [kind, task] of Object.entries(tasks)) {
    assert.deepEqual(setsLabProblems(labWith(task)), [], kind)
  }
  assert.deepEqual(setsLabProblems(labWith(tasks.membership)), [])

  const cases = [
    ['geen takenlijst', lab => { delete lab.tasks }, 'tasks', /1 tot 4 opgaven/],
    ['te veel taken', lab => {
      lab.tasks = Array.from({ length: 5 }, (_, i) => ({ ...structuredClone(tasks.membership), id: `t${i}` }))
    }, 'tasks', /1 tot 4 opgaven/],
    ['taak zonder object', lab => { lab.tasks[0] = null }, 'tasks[0]', /opgaveobject/],
    ['taak zonder id', lab => { delete lab.tasks[0].id }, 'tasks[0].id', /tekst ontbreekt/],
    ['dubbele id', lab => { lab.tasks.push({ ...structuredClone(tasks.list), id: 'doorsnede' }) }, 'tasks[1].id', /dubbele waarde/],
    ['onbekend kind', lab => { lab.tasks[0].kind = 'onbekend' }, 'tasks[0].kind', /onbekend taaktype/],
    ['lege prompt', lab => { lab.tasks[0].prompt = ' ' }, 'tasks[0].prompt', /tekst ontbreekt/],
    ['lege explanation', lab => { lab.tasks[0].explanation = '' }, 'tasks[0].explanation', /tekst ontbreekt/],
    ['lege hint', lab => { lab.tasks[0].hint = ' ' }, 'tasks[0].hint', /tekst ontbreekt/],
    ['sets ontbreken', lab => { delete lab.tasks[0].sets }, 'tasks[0].sets', /object met A en B/],
    ['lege A', lab => { lab.tasks[0].sets.A = [] }, 'tasks[0].sets.A', /1 tot 12 unieke getallen/],
    ['te veel elementen in B', lab => { lab.tasks[0].sets.B = Array.from({ length: 13 }, (_, i) => i) }, 'tasks[0].sets.B', /1 tot 12 unieke getallen/],
    ['dubbele waarde in A', lab => { lab.tasks[0].sets.A = [2, 2, 4] }, 'tasks[0].sets.A', /1 tot 12 unieke getallen/],
    ['onbekende bewerking', lab => { lab.tasks[0].operation = 'verschil' }, 'tasks[0].operation', /onbekende bewerking/],
    ['element geen getal', lab => { lab.tasks[0].element = '6' }, 'tasks[0].element', /verwacht een getal/],
    ['answer geen boolean', lab => { lab.tasks[0].answer = 'ja' }, 'tasks[0].answer', /verwacht een boolean/],
    ['answer stemt niet overeen', lab => { lab.tasks[0].answer = false }, 'tasks[0].answer', /de berekende waarde is true/],
    ['list zonder expected', lab => { lab.tasks[0] = structuredClone(tasks.list); delete lab.tasks[0].expected }, 'tasks[0].expected', /lijst met getallen/],
    ['list met dubbele expected', lab => { lab.tasks[0] = structuredClone(tasks.list); lab.tasks[0].expected = [2, 2, 4] }, 'tasks[0].expected', /unieke getallen/],
    ['list met foute expected', lab => { lab.tasks[0] = structuredClone(tasks.list); lab.tasks[0].expected = [2, 4, 6, 8] }, 'tasks[0].expected', /verwacht \[2, 3, 4, 6, 8, 9\]/],
    ['subsetOf ongeldig', lab => { lab.tasks[0] = structuredClone(tasks.subset); lab.tasks[0].subsetOf = 'C' }, 'tasks[0].subsetOf', /"A" of "B"/],
    ['subset answer fout', lab => { lab.tasks[0] = structuredClone(tasks.subset); lab.tasks[0].answer = false }, 'tasks[0].answer', /de berekende waarde is true/],
    ['counts ontbreken', lab => { lab.tasks[0] = structuredClone(tasks.count); delete lab.tasks[0].counts }, 'tasks[0].counts', /object met total, A, B en both/],
    ['counts negatief', lab => { lab.tasks[0] = structuredClone(tasks.count); lab.tasks[0].counts.total = -1 }, 'tasks[0].counts.total', /niet-negatief geheel getal/],
    ['counts niet geheel', lab => { lab.tasks[0] = structuredClone(tasks.count); lab.tasks[0].counts.A = 18.5 }, 'tasks[0].counts.A', /niet-negatief geheel getal/],
    ['both groter dan min(A, B)', lab => {
      lab.tasks[0] = structuredClone(tasks.count); lab.tasks[0].counts = { total: 30, A: 10, B: 8, both: 9 }
    }, 'tasks[0].counts.both', /both mag niet groter zijn dan A of B/],
    ['A groter dan total', lab => {
      lab.tasks[0] = structuredClone(tasks.count); lab.tasks[0].counts = { total: 10, A: 11, B: 5, both: 1 }
    }, 'tasks[0].counts.A', /A mag niet groter zijn dan total/],
    ['B groter dan total', lab => {
      lab.tasks[0] = structuredClone(tasks.count); lab.tasks[0].counts = { total: 10, A: 5, B: 11, both: 1 }
    }, 'tasks[0].counts.B', /B mag niet groter zijn dan total/],
    ['unie groter dan total', lab => {
      lab.tasks[0] = structuredClone(tasks.count); lab.tasks[0].counts = { total: 10, A: 8, B: 8, both: 1 }
    }, 'tasks[0].counts', /de unie mag niet groter zijn dan total/],
    ['onbekende count-vraag', lab => { lab.tasks[0] = structuredClone(tasks.count); lab.tasks[0].ask = 'buiten' }, 'tasks[0].ask', /onbekende vraag/],
    ['count expected fout', lab => { lab.tasks[0] = structuredClone(tasks.count); lab.tasks[0].expected = 30 }, 'tasks[0].expected', /de berekende waarde is 25/],
    ['tree zonder groepen', lab => { lab.tasks[0] = structuredClone(tasks.tree); lab.tasks[0].groups = [] }, 'tasks[0].groups', /1 tot 4 groepen/],
    ['tree met te veel groepen', lab => {
      lab.tasks[0] = structuredClone(tasks.tree)
      lab.tasks[0].groups = Array.from({ length: 5 }, (_, i) => ({ label: `g${i}`, options: ['a'] }))
    }, 'tasks[0].groups', /1 tot 4 groepen/],
    ['tree groep zonder label', lab => { lab.tasks[0] = structuredClone(tasks.tree); lab.tasks[0].groups[0].label = '' }, 'tasks[0].groups[0].label', /tekst ontbreekt/],
    ['tree groep zonder opties', lab => { lab.tasks[0] = structuredClone(tasks.tree); lab.tasks[0].groups[0].options = [] }, 'tasks[0].groups[0].options', /1 tot 8 opties/],
    ['tree groep met 9 opties', lab => {
      lab.tasks[0] = structuredClone(tasks.tree)
      lab.tasks[0].groups[0].options = ['1', '2', '3', '4', '5', '6', '7', '8', '9']
    }, 'tasks[0].groups[0].options', /1 tot 8 opties/],
    ['tree lege optietekst', lab => { lab.tasks[0] = structuredClone(tasks.tree); lab.tasks[0].groups[0].options[0] = ' ' }, 'tasks[0].groups[0].options', /elke optie heeft tekst/],
    ['tree expected fout', lab => { lab.tasks[0] = structuredClone(tasks.tree); lab.tasks[0].expected = 5 }, 'tasks[0].expected', /de berekende waarde is 6/],
  ]

  for (const [name, change, field, reason] of cases) {
    // Voor elke afwijking beginnen we van een schone basis: de eerste taak is standaard membership.
    const lab = { tasks: [structuredClone(tasks.membership)] }
    change(lab)
    const problems = setsLabProblems(lab)
    assert.ok(problems.length >= 1, `${name}: verwacht een contractfout`)
    assert.equal(problems[0].field, field, `${name}: veld`)
    assert.match(problems[0].reason, reason, `${name}: reden`)
  }
})

function entryFor(id, module) {
  const lpd = leerplandoelForLesson(id)
  assert.ok(lpd, `leerplandoel voor ${id}`)
  return {
    id,
    title: id,
    label: 'controle',
    subjectId: 'wiskunde',
    classIds: ['demoklas'],
    lpd: lpd.id,
    path: `lessen/${id}/`,
    load: async () => module,
  }
}

const lessonCases = [
  { id: 'verzamelingen-en-venndiagrammen', module: setsLesson, exitIndex: 2 },
  { id: 'telproblemen', module: countingLesson, exitIndex: 2 },
]

test('De twee lessen voldoen aan het lescontract en hebben een volledige ABC-structuur', async () => {
  for (const { id, module, exitIndex } of lessonCases) {
    const entry = entryFor(id, module)
    await validateLessons([entry])
    const { board } = module
    assert.equal(board.subject, 'Wiskunde')
    assert.match(board.title, /\?$/, `${id}: titel is een vraagzin`)
    assert.equal(board.objectives.length, 3)
    assert.ok(board.objectives.every(goal => goal.prefix.startsWith('Ik kan ')))
    assert.ok(board.objectives.every(goal => goal.verb && goal.suffix))
    assert.equal(board.objectiveCondition, undefined)

    assert.deepEqual(board.phases.map(phase => [phase.id, phase.title, phase.time]), [
      ['A', 'Instap', '15 min'],
      ['B', 'Verwerken', '30 min'],
      ['C', 'Afsluiting', '5 min'],
    ])
    const cards = board.phases.flatMap(phase => phase.cards)
    assert.deepEqual(cards.map(card => card.kind), ['recall', 'presentation', 'lab', 'paper', 'exit', 'reflection'])
    assert.deepEqual(cards.map(card => card.id), ['aflezen', 'uitleg', 'lab', 'schrift', 'exit', 'terugblik'])

    const recall = cards.find(card => card.kind === 'recall')
    assert.equal(recall.thinkSeconds, 40)
    assert.equal(recall.questions.length, 2)
    assert.equal(new Set(recall.questions.map(question => question.id)).size, 2)
    for (const question of recall.questions) {
      assert.ok(question.prompt && question.answer)
      assert.equal(question.options, undefined)
      assert.doesNotThrow(() => parseMathText(question.prompt))
      assert.doesNotThrow(() => parseMathText(question.answer))
    }
    assert.equal(recall.questions[1].visualization, undefined)
    if (recall.questions[0].visualization) {
      assert.ok(['arithmetic', 'number-line', 'linear-function', 'quadratic-function', 'linear-system',
        'triangle-figure', 'angle-figure', 'histogram', 'dot-plot', 'equation-figure']
        .includes(recall.questions[0].visualization.type))
    }

    const presentation = cards.find(card => card.kind === 'presentation')
    assert.equal(presentation.slides[0].layout, 'title')
    assert.ok(presentation.slides.some(slide => slide.layout === 'predict' && slide.question && slide.revealText))
    const solver = presentation.slides.find(slide => slide.layout === 'equation-solver')
    assert.ok(solver, `${id}: uitgewerkt voorbeeld`)
    assert.ok(solver.steps.length >= 1 && solver.steps.length <= 4)
    for (const step of solver.steps) {
      assert.match(step.formula, /^\\\(/)
      assert.match(step.formula, /\\\)$/)
    }
    assert.ok(presentation.slides.some(slide => slide.layout === 'steps' && slide.steps.length >= 2))
    for (const slide of presentation.slides) {
      if (['predict', 'steps', 'definition', 'comparison', 'summary'].includes(slide.layout)) {
        const raw = JSON.stringify(slide)
        assert.doesNotMatch(raw, /\\\\\(|\\\\frac/, `${id}: geen platte LaTeX in een v-html-dia`)
      }
    }

    const lab = cards.find(card => card.kind === 'lab')
    assert.equal(lab.lab.type, 'sets')
    assert.deepEqual(setsLabProblems(lab.lab), [], `${id}: lab voldoet aan de sets-contractregels`)
    assert.equal(lab.lab.tasks.length, 4)
    assert.equal(new Set(lab.lab.tasks.map(task => task.id)).size, 4)
    for (const task of lab.lab.tasks) {
      assert.ok(task.hint, `${id}: ${task.id} heeft een hint`)
      assert.ok(task.explanation, `${id}: ${task.id} heeft uitleg`)
      assert.doesNotThrow(() => parseMathText(task.prompt))
      assert.doesNotThrow(() => parseMathText(task.explanation))
      assert.deepEqual(taskAnswer(task), task.expected ?? task.answer, `${id}: ${task.id} antwoord`)
      if (task.kind === 'count') {
        const { total, A, B, both } = task.counts
        assert.equal(countResult({ ...task, ask: 'union' }), A + B - both)
        assert.equal(countResult({ ...task, ask: 'intersection' }), both)
        assert.equal(countResult({ ...task, ask: 'onlyA' }), A - both)
        assert.equal(countResult({ ...task, ask: 'onlyB' }), B - both)
        assert.equal(countResult({ ...task, ask: 'neither' }), total - (A + B - both))
        assert.equal(countResult({ ...task, ask: 'complement' }), total - A)
      }
    }

    const paper = cards.find(card => card.kind === 'paper')
    assert.equal(paper.instructions.length, 6)
    assert.equal(paper.extraInstructions.length, 1)
    assert.ok(paper.extraInstructions.every(instruction => !instruction.startsWith('Extra:')))
    assert.ok(paper.instructions.some(instruction => /leerling|klas|sport|club/.test(instruction)),
      `${id}: minstens één contextopgave`)

    const exit = cards.find(card => card.kind === 'exit')
    assert.equal(exit.options.length, 4)
    assert.equal(new Set(exit.options).size, 4)
    assert.equal(exit.answerIndex, exitIndex)
    for (const option of exit.options) assert.doesNotThrow(() => parseMathText(option))
    assert.doesNotThrow(() => parseMathText(exit.prompt))

    assert.equal(cards.find(card => card.kind === 'reflection').id, 'terugblik')
  }
})

test('Les verzamelingen-en-venndiagrammen: LPD 7, concrete labtaken en exit over het verschil', async () => {
  const sourceLesson = readFileSync(new URL('../src/lessons/verzamelingen-en-venndiagrammen.js', import.meta.url), 'utf8')
  const lines = sourceLesson.split(/\r?\n/)
  assert.match(lines[0], /^\/\/ Wiskunde .*I-Wis-a LPD 7 \(verzamelingen en venndiagrammen\)\.$/)
  assert.equal(lines[1], '// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.')

  const { board } = setsLesson
  const cards = board.phases.flatMap(phase => phase.cards)
  const lab = cards.find(card => card.kind === 'lab').lab
  assert.deepEqual(lab.tasks.map(task => task.kind), ['membership', 'list', 'list', 'subset'])
  assert.equal(lab.tasks[0].id, 'doorsnede')
  assert.equal(membership(lab.tasks[0]), true)
  assert.equal(lab.tasks[0].answer, true)
  assert.deepEqual(lab.tasks[1].expected, [2, 3, 4, 6, 8, 9])
  assert.equal(lab.tasks[1].operation, 'union')
  assert.equal(lab.tasks[2].operation, 'difference')
  assert.deepEqual(lab.tasks[2].expected, [2, 4, 8])
  assert.equal(lab.tasks[3].subsetOf, 'B')
  assert.equal(subsetResult(lab.tasks[3]), true)
  assert.equal(lab.tasks[3].answer, true)

  const exit = cards.find(card => card.kind === 'exit')
  assert.equal(exit.answerIndex, 2)
  assert.match(exit.options[exit.answerIndex], /1, 7, 9/)
  const paper = cards.find(card => card.kind === 'paper')
  assert.ok(paper.instructions.some(instruction => /sportclub/.test(instruction)), 'contextopgave over sporters')
  assert.ok(paper.instructions.some(instruction => /fout|Fout/.test(instruction)), 'foutenanalyse')
})

test('Les telproblemen: LPD 35, boomdiagram, venndiagram en complementregel', async () => {
  const sourceLesson = readFileSync(new URL('../src/lessons/telproblemen.js', import.meta.url), 'utf8')
  const lines = sourceLesson.split(/\r?\n/)
  assert.match(lines[0], /^\/\/ Wiskunde .*II-WisS''-d LPD 35 \(telproblemen\)\.$/)
  assert.equal(lines[1], '// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.')

  const { board } = countingLesson
  const cards = board.phases.flatMap(phase => phase.cards)
  const lab = cards.find(card => card.kind === 'lab').lab
  assert.deepEqual(lab.tasks.map(task => task.kind), ['tree', 'count', 'count', 'count'])
  assert.equal(lab.tasks[0].id, 'menu')
  assert.equal(treeCount(lab.tasks[0]), 6)
  assert.equal(lab.tasks[0].expected, 6)
  assert.equal(treeCombinations(lab.tasks[0]).length, 6)
  assert.deepEqual(lab.tasks.slice(1).map(task => task.ask), ['union', 'neither', 'onlyA'])
  assert.deepEqual(lab.tasks.slice(1).map(task => task.expected), [25, 5, 13])
  for (const task of lab.tasks.slice(1)) {
    assert.deepEqual(task.counts, { total: 30, A: 18, B: 12, both: 5 })
  }
  assert.equal(countResult({ ...lab.tasks[1], ask: 'union' }), 18 + 12 - 5)
  assert.equal(countResult({ ...lab.tasks[2], ask: 'neither' }), 30 - 25)
  assert.equal(countResult({ ...lab.tasks[3], ask: 'onlyA' }), 18 - 5)

  const presentation = cards.find(card => card.kind === 'presentation')
  const solver = presentation.slides.find(slide => slide.layout === 'equation-solver')
  assert.match(solver.steps[1].formula, /18 \+ 12 - 5 = 25/)
  assert.match(solver.steps[2].formula, /30 - 25 = 5/)

  const exit = cards.find(card => card.kind === 'exit')
  assert.equal(exit.answerIndex, 2)
  assert.equal(exit.options[2], '6')
  assert.equal(countResult({ counts: { total: 50, A: 30, B: 22, both: 8 }, ask: 'neither' }), 6)

  const paper = cards.find(card => card.kind === 'paper')
  assert.ok(paper.instructions.some(instruction => /voorgerechten/.test(instruction) && /desserts/.test(instruction)),
    'opgave met drie groepen')
  assert.ok(paper.instructions.some(instruction => /niet deelbaar door 4/.test(instruction)),
    'opgave met de complementregel')
  assert.ok(paper.instructions.some(instruction => /fout|Fout/.test(instruction)), 'foutenanalyse')
})
