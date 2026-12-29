// Pure wiskunde voor het verzamelingenlab en de twee verzamelingenlessen.
// Geen Vue-imports en geen eval/new Function: de lescontrole en de Node-tests
// lezen dit bestand rechtstreeks in.
// Alle resultaten zijn oplopend gesorteerd en bevatten geen dubbele waarden.
import { checkArithmeticInput } from './arithmetic.js'

// Betekenissen (ook vastgelegd in de leerkrachtnotities):
// - intersection: A ∩ B, de getallen die in A én in B zitten.
// - union: A ∪ B, de getallen die in A of in B zitten (elk maar één keer).
// - difference: A \ B, de getallen die in A zitten en niet in B.
export const SET_OPERATIONS = ['intersection', 'union', 'difference']
export const TASK_KINDS = ['membership', 'list', 'subset', 'count', 'tree']
// - count.ask:
//   union: |A ∪ B| = |A| + |B| − |A ∩ B|
//   intersection: |A ∩ B|
//   onlyA: |A \ B| = |A| − |A ∩ B|
//   onlyB: |B \ A| = |B| − |A ∩ B|
//   neither: |(A ∪ B)^c| = total − |A ∪ B|
//   complement: |A^c| = total − |A| (het complement van A binnen het universum)
export const COUNT_ASKS = ['union', 'intersection', 'onlyA', 'onlyB', 'neither', 'complement']

export const OPERATION_LABELS = {
  intersection: 'A ∩ B',
  union: 'A ∪ B',
  difference: 'A \\ B',
}

export const COUNT_ASK_MEANINGS = {
  union: '|A ∪ B|',
  intersection: '|A ∩ B|',
  onlyA: '|A \\ B|',
  onlyB: '|B \\ A|',
  neither: '|(A ∪ B)^c|',
  complement: '|A^c|',
}

const isFiniteNumber = value => typeof value === 'number' && Number.isFinite(value)
const isText = value => typeof value === 'string' && value.trim().length > 0

// Schrijft getallen als een verzameling: oplopend, uniek, zonder dubbele waarden.
function clean(values) {
  if (!Array.isArray(values)) return []
  const unique = [...new Set(values.filter(isFiniteNumber).map(value => value === 0 ? 0 : value))]
  return unique.sort((a, b) => a - b)
}

export function intersection(a, b) {
  const inB = new Set(clean(b))
  return clean(a).filter(value => inB.has(value))
}

export function union(a, b) {
  return clean([...clean(a), ...clean(b)])
}

export function difference(a, b) {
  const inB = new Set(clean(b))
  return clean(a).filter(value => !inB.has(value))
}

export function operationLabel(operation) {
  return OPERATION_LABELS[operation] ?? ''
}

// Bereken de resultaatverzameling van een bewerking op sets.A en sets.B.
export function operationSet(sets, operation) {
  const a = sets?.A
  const b = sets?.B
  if (operation === 'union') return union(a, b)
  if (operation === 'difference') return difference(a, b)
  if (operation === 'intersection') return intersection(a, b)
  return []
}

// Het resultaat van een membership-taak: zit task.element in de gevraagde bewerking?
export function membership(task) {
  if (!task || !isFiniteNumber(task.element)) return false
  return operationSet(task.sets, task.operation).includes(task.element)
}

// Het verwachte antwoord van een list-taak als geordende lijst.
export function operationResult(task) {
  return operationSet(task?.sets, task?.operation)
}

// Een deelverzameling: elk element van subset zit ook in set.
// De lege verzameling is dus een deelverzameling van elke verzameling.
export function isSubset(subset, set) {
  if (!Array.isArray(subset) || !Array.isArray(set)) return false
  const members = new Set(clean(set))
  return clean(subset).every(value => members.has(value))
}

// subsetOf 'A' vraagt "Is A ⊂ B?"; subsetOf 'B' vraagt "Is B ⊂ A?".
export function subsetResult(task) {
  const sets = task?.sets
  if (task?.subsetOf === 'A') return isSubset(sets?.A, sets?.B)
  if (task?.subsetOf === 'B') return isSubset(sets?.B, sets?.A)
  return false
}

// Alle regio's van een venndiagram met twee cirkels in een universum.
// Geeft null als de aantallen ontbreken of geen eindige getallen zijn.
export function countParts(task) {
  const counts = task?.counts
  if (!counts || typeof counts !== 'object') return null
  const { total, A, B, both } = counts
  if (![total, A, B, both].every(isFiniteNumber)) return null
  const onlyA = A - both
  const onlyB = B - both
  const unionCount = onlyA + both + onlyB
  const outside = total - unionCount
  return {
    onlyA,
    both,
    onlyB,
    outside,
    union: unionCount,
    complementA: total - A,
    complementB: total - B,
  }
}

// Het aantal voor één concrete vraag bij een count-taak.
export function countForAsk(task, ask) {
  const parts = countParts(task)
  if (!parts) return null
  switch (ask) {
    case 'union': return parts.union
    case 'intersection': return parts.both
    case 'onlyA': return parts.onlyA
    case 'onlyB': return parts.onlyB
    case 'neither': return parts.outside
    case 'complement': return parts.complementA
    default: return null
  }
}

export function countResult(task) {
  return countForAsk(task, task?.ask)
}

// Het aantal combinaties: het product van de aantallen opties per groep.
export function treeCount(task) {
  const groups = Array.isArray(task?.groups) ? task.groups : []
  if (!groups.length) return 0
  return groups.reduce((product, group) => {
    const options = Array.isArray(group?.options) ? group.options.length : 0
    return product * options
  }, 1)
}

// Alle combinaties van een boomdiagram in de volgorde van de groepen.
export function treeCombinations(task) {
  const groups = Array.isArray(task?.groups) ? task.groups : []
  if (!groups.length) return []
  let combinations = [[]]
  for (const group of groups) {
    const options = Array.isArray(group?.options) ? group.options.map(String) : []
    if (!options.length) return []
    const next = []
    for (const prefix of combinations) {
      for (const option of options) next.push([...prefix, option])
    }
    combinations = next
  }
  return combinations
}

const SET_EXAMPLE = 'Typ getallen gescheiden door komma’s, puntkomma’s of spaties, bijvoorbeeld 2, 4, 6.'

// Leest een verzameling uit tekst: "2, 3, 5", "2; 3; 5" of "{2, 3, 5}".
// Alleen gehele getallen; de volgorde maakt niet uit en dubbele getallen
// worden samengevoegd tot één element.
export function parseSetInput(input) {
  const raw = input === null || input === undefined ? '' : String(input)
  const text = raw.replace(/\u00a0/g, ' ').replace(/[\u2212\u2013]/g, '-').trim()
  if (!text) return { kind: 'empty', message: SET_EXAMPLE }
  let body = text
  const startsBrace = body.startsWith('{')
  const endsBrace = body.endsWith('}')
  if (startsBrace || endsBrace) {
    if (!(startsBrace && endsBrace)) {
      return { kind: 'invalid', message: 'Zet een accolade zowel vooraan als achteraan: {2, 4, 6}.' }
    }
    body = body.slice(1, -1).trim()
  }
  if (body.includes('{') || body.includes('}')) {
    return { kind: 'invalid', message: SET_EXAMPLE }
  }
  if (!body) return { kind: 'parsed', values: [] }
  const tokens = body.split(/[\s,;]+/).filter(Boolean)
  if (!tokens.length) return { kind: 'invalid', message: SET_EXAMPLE }
  const values = []
  for (const token of tokens) {
    if (!/^[+-]?\d+$/.test(token)) {
      return { kind: 'invalid', message: 'Gebruik alleen gehele getallen, bijvoorbeeld 2, 4, 6.' }
    }
    const value = Number(token)
    if (!Number.isSafeInteger(value)) return { kind: 'invalid', message: 'Het getal is te groot.' }
    values.push(value === 0 ? 0 : value)
  }
  return { kind: 'parsed', values: clean(values) }
}

// Vergelijkt de getypte verzameling met de verwachte verzameling.
// Volgorde maakt niet uit en dubbele invoer wordt genegeerd: {2, 2, 4} is gelijk aan {4, 2}.
export function checkSetInput(input, expected) {
  const parsed = parseSetInput(input)
  if (parsed.kind !== 'parsed') return { kind: parsed.kind, message: parsed.message }
  const target = clean(expected)
  const values = parsed.values
  const correct = values.length === target.length && values.every((value, index) => value === target[index])
  return {
    kind: correct ? 'correct' : 'incorrect',
    message: correct ? 'Juist!' : 'Nog niet.',
  }
}

function toBoolean(value) {
  if (typeof value === 'boolean') return value
  if (typeof value === 'string') {
    const text = value.trim().toLowerCase()
    if (text === 'ja' || text === 'true') return true
    if (text === 'nee' || text === 'false') return false
  }
  return null
}

// Vergelijkt een ja/nee-antwoord met de verwachte boolean.
export function checkMembership(answer, expected) {
  if (typeof expected !== 'boolean') return false
  return toBoolean(answer) === expected
}

// Exacte getallencontrole op basis van de bestaande rekenparser.
// Een fout antwoord krijgt de korte melding 'Nog niet.'.
export function checkNumber(input, expected) {
  const result = checkArithmeticInput(input, expected)
  if (result.kind === 'incorrect') return { ...result, message: 'Nog niet.' }
  return result
}

// Korte wiskundenotatie voor een lijst getallen: {2, 4, 6} of ∅.
export function formatSet(values) {
  const sorted = clean(values)
  return sorted.length ? `{${sorted.join(', ')}}` : '∅'
}

// Het verwachte antwoord van een taak, gebruikt door tests en de lescontrole.
export function taskAnswer(task) {
  switch (task?.kind) {
    case 'membership': return membership(task)
    case 'list': return operationResult(task)
    case 'subset': return subsetResult(task)
    case 'count': return countResult(task)
    case 'tree': return treeCount(task)
    default: return null
  }
}

function checkNumberList(value) {
  return Array.isArray(value) && value.length >= 1 && value.length <= 12
    && value.every(isFiniteNumber)
    && new Set(value).size === value.length
}

function checkSets(sets, field, problems) {
  if (!sets || typeof sets !== 'object' || Array.isArray(sets)) {
    problems.push({ field, reason: 'verwacht een object met A en B' })
    return
  }
  for (const key of ['A', 'B']) {
    if (!checkNumberList(sets[key])) {
      problems.push({ field: `${field}.${key}`, reason: 'verwacht 1 tot 12 unieke getallen' })
    }
  }
}

// Controleert een volledige labconfiguratie van het type sets en geeft per
// overtreding het veld en de reden. De lescontrole kan deze functie gebruiken:
//   if (lab.type === 'sets') {
//     const problem = setsLabProblems(lab)[0]
//     if (problem) throw new Error(`${where}.lab.${problem.field}: ${problem.reason}`)
//   }
export function setsLabProblems(lab) {
  const problems = []
  if (!lab || typeof lab !== 'object' || Array.isArray(lab)) {
    return [{ field: '', reason: 'verwacht een labobject' }]
  }
  if (!Array.isArray(lab.tasks)) {
    problems.push({ field: 'tasks', reason: 'verwacht een lijst met 1 tot 4 opgaven' })
    return problems
  }
  if (lab.tasks.length < 1 || lab.tasks.length > 4) {
    problems.push({ field: 'tasks', reason: 'verwacht 1 tot 4 opgaven' })
  }
  const ids = new Set()
  lab.tasks.forEach((task, index) => {
    const where = `tasks[${index}]`
    if (!task || typeof task !== 'object' || Array.isArray(task)) {
      problems.push({ field: where, reason: 'verwacht een opgaveobject' })
      return
    }
    if (!isText(task.id)) problems.push({ field: `${where}.id`, reason: 'tekst ontbreekt' })
    else if (ids.has(task.id)) problems.push({ field: `${where}.id`, reason: `dubbele waarde "${task.id}"` })
    else ids.add(task.id)
    if (!TASK_KINDS.includes(task.kind)) {
      problems.push({ field: `${where}.kind`, reason: `onbekend taaktype "${task.kind}"` })
    }
    for (const key of ['prompt', 'explanation']) {
      if (!isText(task[key])) problems.push({ field: `${where}.${key}`, reason: 'tekst ontbreekt' })
    }
    if (task.hint !== undefined && !isText(task.hint)) {
      problems.push({ field: `${where}.hint`, reason: 'tekst ontbreekt' })
    }

    if (task.kind === 'membership') {
      checkSets(task.sets, `${where}.sets`, problems)
      if (!SET_OPERATIONS.includes(task.operation)) {
        problems.push({ field: `${where}.operation`, reason: `onbekende bewerking "${task.operation}"` })
      }
      if (!isFiniteNumber(task.element)) {
        problems.push({ field: `${where}.element`, reason: 'verwacht een getal' })
      }
      if (typeof task.answer !== 'boolean') {
        problems.push({ field: `${where}.answer`, reason: 'verwacht een boolean' })
      } else if (task.answer !== membership(task)) {
        problems.push({ field: `${where}.answer`, reason: `de berekende waarde is ${membership(task)}` })
      }
    }

    if (task.kind === 'list') {
      checkSets(task.sets, `${where}.sets`, problems)
      if (!SET_OPERATIONS.includes(task.operation)) {
        problems.push({ field: `${where}.operation`, reason: `onbekende bewerking "${task.operation}"` })
      }
      if (!Array.isArray(task.expected) || !task.expected.every(isFiniteNumber)) {
        problems.push({ field: `${where}.expected`, reason: 'verwacht een lijst met getallen' })
      } else if (new Set(task.expected).size !== task.expected.length) {
        problems.push({ field: `${where}.expected`, reason: 'verwacht unieke getallen' })
      } else {
        const computed = operationResult(task)
        const same = task.expected.length === computed.length
          && task.expected.every((value, i) => value === computed[i])
        if (!same) {
          problems.push({ field: `${where}.expected`, reason: `verwacht [${computed.join(', ')}]` })
        }
      }
    }

    if (task.kind === 'subset') {
      checkSets(task.sets, `${where}.sets`, problems)
      if (!['A', 'B'].includes(task.subsetOf)) {
        problems.push({ field: `${where}.subsetOf`, reason: 'verwacht "A" of "B"' })
      }
      if (typeof task.answer !== 'boolean') {
        problems.push({ field: `${where}.answer`, reason: 'verwacht een boolean' })
      } else if (task.answer !== subsetResult(task)) {
        problems.push({ field: `${where}.answer`, reason: `de berekende waarde is ${subsetResult(task)}` })
      }
    }

    if (task.kind === 'count') {
      const counts = task.counts
      const countField = `${where}.counts`
      if (!counts || typeof counts !== 'object' || Array.isArray(counts)) {
        problems.push({ field: countField, reason: 'verwacht een object met total, A, B en both' })
      } else {
        let integers = true
        for (const key of ['total', 'A', 'B', 'both']) {
          if (!Number.isInteger(counts[key]) || counts[key] < 0) {
            problems.push({ field: `${countField}.${key}`, reason: 'verwacht een niet-negatief geheel getal' })
            integers = false
          }
        }
        if (integers) {
          if (counts.both > Math.min(counts.A, counts.B)) {
            problems.push({ field: `${countField}.both`, reason: 'both mag niet groter zijn dan A of B' })
          }
          if (counts.A > counts.total) {
            problems.push({ field: `${countField}.A`, reason: 'A mag niet groter zijn dan total' })
          }
          if (counts.B > counts.total) {
            problems.push({ field: `${countField}.B`, reason: 'B mag niet groter zijn dan total' })
          }
          const parts = countParts(task)
          if (parts && parts.union > counts.total) {
            problems.push({ field: countField, reason: 'de unie mag niet groter zijn dan total' })
          }
        }
      }
      if (!COUNT_ASKS.includes(task.ask)) {
        problems.push({ field: `${where}.ask`, reason: `onbekende vraag "${task.ask}"` })
      }
      if (!Number.isInteger(task.expected)) {
        problems.push({ field: `${where}.expected`, reason: 'verwacht een geheel getal' })
      } else if (task.expected !== countResult(task)) {
        problems.push({ field: `${where}.expected`, reason: `de berekende waarde is ${countResult(task)}` })
      }
    }

    if (task.kind === 'tree') {
      const groups = task.groups
      if (!Array.isArray(groups) || groups.length < 1 || groups.length > 4) {
        problems.push({ field: `${where}.groups`, reason: 'verwacht 1 tot 4 groepen' })
      } else {
        groups.forEach((group, groupIndex) => {
          const groupField = `${where}.groups[${groupIndex}]`
          if (!group || typeof group !== 'object' || Array.isArray(group)) {
            problems.push({ field: groupField, reason: 'verwacht een groepsobject' })
            return
          }
          if (!isText(group.label)) problems.push({ field: `${groupField}.label`, reason: 'tekst ontbreekt' })
          if (!Array.isArray(group.options) || group.options.length < 1 || group.options.length > 8) {
            problems.push({ field: `${groupField}.options`, reason: 'verwacht 1 tot 8 opties' })
          } else if (!group.options.every(isText)) {
            problems.push({ field: `${groupField}.options`, reason: 'elke optie heeft tekst' })
          }
        })
      }
      if (!Number.isInteger(task.expected)) {
        problems.push({ field: `${where}.expected`, reason: 'verwacht een geheel getal' })
      } else if (task.expected !== treeCount(task)) {
        problems.push({ field: `${where}.expected`, reason: `de berekende waarde is ${treeCount(task)}` })
      }
    }
  })
  return problems
}
