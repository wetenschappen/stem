// Pure logica voor het redeneerlab: waarheidstabellen, uitspraken beoordelen,
// tegenvoorbeelden controleren en stappen ordenen. Geen Vue-imports: de
// lescontrole en Node-tests lezen dit bestand rechtstreeks.
import { parse } from 'mathjs'

const EMPTY_NUMBER = 'Typ een getal.'
const CORRECT = 'Juist!'
const INCORRECT = 'Niet juist.'

const expressionCache = new Map()

function compileExpression(source) {
  const text = String(source ?? '').trim()
  if (!text) throw new Error('De uitdrukking is leeg.')
  if (!expressionCache.has(text)) expressionCache.set(text, parse(text))
  return expressionCache.get(text)
}

// Aantal opgaven, stappen en kolommen: kleine hulpfuncties voor de lescontrole.
function requireField(condition, field, reason) {
  if (!condition) throw new Error(`${field}: ${reason}`)
}

function requireText(value, field) {
  requireField(typeof value === 'string' && value.trim(), field, 'tekst ontbreekt')
}

function requireList(value, field, min = 1) {
  requireField(Array.isArray(value) && value.length >= min, field,
    `verwacht een lijst met minstens ${min} element(en)`)
  return value
}

function requireUniqueText(seen, value, field) {
  requireText(value, field)
  requireField(!seen.has(value), field, `dubbele waarde "${value}"`)
  seen.add(value)
}

// Alle 2^n combinaties van waar/onwaar, met eerst alle true en dan false:
// voor A,B geeft dat TT, TF, FT, FF.
export function truthRows(variables) {
  const names = Array.isArray(variables) ? variables : []
  const rows = []
  for (let mask = 0; mask < (1 << names.length); mask++) {
    rows.push(names.map((_, index) => ((mask >> (names.length - 1 - index)) & 1) === 0))
  }
  return rows
}

// Leest een getal met punt of komma en een optioneel teken. Geeft null bij
// lege of niet-numerieke invoer.
export function parseCounterexampleNumber(input) {
  if (input === null || input === undefined) return null
  const text = String(input).trim().replace(/\u2212/g, '-')
  if (!/^[+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(text)) return null
  const value = Number(text.replace(',', '.'))
  return Number.isFinite(value) ? value : null
}

// Controleert een getal als tegenvoorbeeld tegen task.valid (een mathjs-
// uitdrukking met task.variable, die true/false oplevert).
export function checkCounterexample(input, task) {
  const empty = input === null || input === undefined || String(input).trim() === ''
  const value = parseCounterexampleNumber(input)
  if (value === null) {
    return { kind: empty ? 'empty' : 'invalid', message: EMPTY_NUMBER }
  }
  let result
  try {
    const expression = compileExpression(task?.valid)
    result = expression.evaluate({ [task.variable]: value })
  } catch {
    return { kind: 'incorrect', message: INCORRECT }
  }
  if (typeof result !== 'boolean') return { kind: 'incorrect', message: INCORRECT }
  return result
    ? { kind: 'correct', message: CORRECT }
    : { kind: 'incorrect', message: INCORRECT }
}

// Deterministische schudding die altijd verschilt van de juiste volgorde
// (bij geldige, unieke stappen): bij 2 stappen omwisselen, anders laatste vooraan.
export function shuffledSteps(steps) {
  const list = Array.isArray(steps) ? [...steps] : []
  if (list.length <= 1) return list
  if (list.length === 2) return [list[1], list[0]]
  return [list[list.length - 1], ...list.slice(0, -1)]
}

export function sameOrder(a, b) {
  if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false
  return a.every((item, index) => item === b[index])
}

// Vergelijkt de ingevulde waarheidstabel (values[rij][kolom], null = nog leeg)
// met task.rows[i].expected[j]. Rij- en kolomindices in wrongCells zijn 0-gebaseerd.
export function checkTruthTable(values, task) {
  const rows = Array.isArray(task?.rows) ? task.rows : []
  const wrongCells = []
  let incomplete = false
  rows.forEach((row, rowIndex) => {
    const expected = Array.isArray(row?.expected) ? row.expected : []
    expected.forEach((target, columnIndex) => {
      const value = values?.[rowIndex]?.[columnIndex]
      if (typeof value !== 'boolean') incomplete = true
      else if (value !== Boolean(target)) wrongCells.push({ row: rowIndex, column: columnIndex })
    })
  })
  if (incomplete) return { kind: 'incomplete', wrongCells }
  if (wrongCells.length) return { kind: 'incorrect', wrongCells }
  return { kind: 'correct', wrongCells: [] }
}

export function checkStatement(choice, task) {
  const correct = Number.isInteger(choice) && choice === task?.answerIndex
  return correct
    ? { kind: 'correct', message: CORRECT }
    : { kind: 'incorrect', message: INCORRECT }
}

export function checkOrder(steps, task) {
  return sameOrder(steps, task?.steps)
    ? { kind: 'correct', message: CORRECT }
    : { kind: 'incorrect', message: INCORRECT }
}

function checkStatementTask(task, path) {
  const choices = requireList(task.choices, `${path}.choices`, 2)
  requireField(choices.length <= 4, `${path}.choices`, 'verwacht 2 tot 4 keuzes')
  const seen = new Set()
  choices.forEach((choice, index) => requireUniqueText(seen, choice, `${path}.choices[${index}]`))
  requireField(Number.isInteger(task.answerIndex) && task.answerIndex >= 0 && task.answerIndex < choices.length,
    `${path}.answerIndex`, `verwacht een antwoordindex van 0 tot ${choices.length - 1}`)
}

function checkCounterexampleTask(task, path) {
  requireField(typeof task.variable === 'string' && /^[A-Za-z]$/.test(task.variable),
    `${path}.variable`, 'verwacht één letter')
  requireText(task.valid, `${path}.valid`)
  let node
  try {
    node = parse(task.valid)
  } catch (error) {
    throw new Error(`${path}.valid: ongeldige uitdrukking: ${error.message}`, { cause: error })
  }
  let usesVariable = false
  node.traverse(child => {
    if (child.type === 'SymbolNode' && child.name === task.variable) usesVariable = true
  })
  requireField(usesVariable, `${path}.valid`, `de uitdrukking gebruikt de variabele ${task.variable} niet`)
}

function checkTableTask(task, path) {
  const variables = requireList(task.variables, `${path}.variables`, 1)
  requireField(variables.length <= 3, `${path}.variables`, 'verwacht 1 tot 3 variabelen')
  const seenVariables = new Set()
  variables.forEach((name, index) => {
    requireField(typeof name === 'string' && /^[A-Z]$/.test(name), `${path}.variables[${index}]`,
      'verwacht één hoofdletter')
    requireField(!seenVariables.has(name), `${path}.variables[${index}]`, `dubbele waarde "${name}"`)
    seenVariables.add(name)
  })
  const columns = requireList(task.columns, `${path}.columns`, 1)
  requireField(columns.length <= 2, `${path}.columns`, 'verwacht 1 tot 2 kolommen')
  columns.forEach((column, index) => requireText(column, `${path}.columns[${index}]`))
  const rows = requireList(task.rows, `${path}.rows`, 1)
  const expectedRows = 2 ** variables.length
  requireField(rows.length === expectedRows, `${path}.rows`, `verwacht precies ${expectedRows} rijen`)
  const combinations = new Set()
  rows.forEach((row, rowIndex) => {
    const rowPath = `${path}.rows[${rowIndex}]`
    requireField(row && typeof row === 'object' && !Array.isArray(row), rowPath, 'verwacht een rijobject')
    requireField(Array.isArray(row.values) && row.values.length === variables.length,
      `${rowPath}.values`, `verwacht ${variables.length} boolean(s)`)
    row.values.forEach((value, index) => requireField(typeof value === 'boolean',
      `${rowPath}.values[${index}]`, 'verwacht een boolean'))
    const key = row.values.map(value => value ? '1' : '0').join('')
    requireField(!combinations.has(key), `${rowPath}.values`, 'dubbele combinatie van waarheidswaarden')
    combinations.add(key)
    requireField(Array.isArray(row.expected) && row.expected.length === columns.length,
      `${rowPath}.expected`, `verwacht ${columns.length} boolean(s)`)
    row.expected.forEach((value, index) => requireField(typeof value === 'boolean',
      `${rowPath}.expected[${index}]`, 'verwacht een boolean'))
  })
}

function checkOrderTask(task, path) {
  const steps = requireList(task.steps, `${path}.steps`, 2)
  requireField(steps.length <= 6, `${path}.steps`, 'verwacht 2 tot 6 stappen')
  const seen = new Set()
  steps.forEach((step, index) => requireUniqueText(seen, step, `${path}.steps[${index}]`))
}

// Contractcontrole van card.lab voor type 'logic'. De lescontrole roept deze
// functie aan met het pad `${where}.lab`.
export function checkLogicLab(lab, where = 'lab') {
  requireField(lab && typeof lab === 'object' && !Array.isArray(lab), where, 'verwacht een labobject')
  const tasks = requireList(lab.tasks, `${where}.tasks`, 1)
  requireField(tasks.length <= 6, `${where}.tasks`, 'verwacht 1 tot 6 opgaven')
  const ids = new Set()
  tasks.forEach((task, index) => {
    const path = `${where}.tasks[${index}]`
    requireField(task && typeof task === 'object' && !Array.isArray(task), path, 'verwacht een opgaveobject')
    requireUniqueText(ids, task.id, `${path}.id`)
    requireText(task.prompt, `${path}.prompt`)
    requireText(task.explanation, `${path}.explanation`)
    if (task.hint !== undefined) requireText(task.hint, `${path}.hint`)
    requireField(['statement', 'counterexample', 'table', 'order'].includes(task.kind), `${path}.kind`,
      'verwacht statement, counterexample, table of order')
    if (task.kind === 'statement') checkStatementTask(task, path)
    else if (task.kind === 'counterexample') checkCounterexampleTask(task, path)
    else if (task.kind === 'table') checkTableTask(task, path)
    else checkOrderTask(task, path)
  })
}
