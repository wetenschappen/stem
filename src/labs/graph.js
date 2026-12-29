// Pure wiskunde voor grafen: knopen, bogen, buren, graden, samenhang,
// kortste pad (Dijkstra), Eulerspoor/-circuit en minimaal opspannende boom (Kruskal).
// Geen Vue-imports en geen eval/new Function: de lescontrole en Node-tests lezen
// dit bestand rechtstreeks in.
import { checkArithmeticInput, evaluateArithmetic } from './arithmetic.js'
import { formatDecimal } from './plot.js'

export const GRAPH_LIMITS = {
  minNodes: 2,
  maxNodes: 8,
  minX: 0,
  maxX: 10,
  minY: 0,
  maxY: 8,
  minTasks: 1,
  maxTasks: 6,
  minChoices: 2,
  maxChoices: 4,
}

const DEFAULT_WEIGHT = 1

function toFiniteNumber(value, fallback = 0) {
  if (typeof value === 'number') return Number.isFinite(value) ? value : fallback
  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value.replace(',', '.'))
    return Number.isFinite(parsed) ? parsed : fallback
  }
  return fallback
}

function readEdge(raw) {
  if (Array.isArray(raw)) {
    if (raw.length < 2) return null
    return { from: raw[0], to: raw[1], weight: raw.length >= 3 ? raw[2] : undefined }
  }
  if (raw && typeof raw === 'object') {
    return { from: raw.from, to: raw.to, weight: raw.weight }
  }
  return null
}

function undirectedKey(from, to) {
  return from <= to ? `${from}\u0000${to}` : `${to}\u0000${from}`
}

// Normaliseert een graaf naar de vorm die alle rekenfuncties gebruiken:
// { nodes: [{ id, x, y, label }], edges: [{ from, to, weight }] }.
// - Een ontbrekend label wordt de id; ontbrekende coördinaten worden 0.
// - Een ontbrekend of ongeldig gewicht (niet positief) wordt 1.
// - Bogen naar onbekende knopen, lussen (van = na) en dubbele ongerichte bogen
//   (AB na BA) worden weggelaten. De lescontrole weigert zulke invoer.
// De volgorde van knopen en bogen blijft zoals ze is aangeleverd.
export function normalizeGraph(graph) {
  const rawNodes = Array.isArray(graph?.nodes) ? graph.nodes : []
  const nodes = []
  const ids = new Set()
  for (const raw of rawNodes) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) continue
    if (raw.id === null || raw.id === undefined) continue
    const id = String(raw.id).trim()
    if (!id || ids.has(id)) continue
    ids.add(id)
    const label = raw.label === null || raw.label === undefined || String(raw.label).trim() === ''
      ? id
      : String(raw.label)
    nodes.push({ id, x: toFiniteNumber(raw.x, 0), y: toFiniteNumber(raw.y, 0), label })
  }
  const edges = []
  const seen = new Set()
  const rawEdges = Array.isArray(graph?.edges) ? graph.edges : []
  for (const raw of rawEdges) {
    const edge = readEdge(raw)
    if (!edge) continue
    if (edge.from === null || edge.from === undefined || edge.to === null || edge.to === undefined) continue
    const from = String(edge.from).trim()
    const to = String(edge.to).trim()
    if (!ids.has(from) || !ids.has(to) || from === to) continue
    const key = undirectedKey(from, to)
    if (seen.has(key)) continue
    seen.add(key)
    const parsedWeight = toFiniteNumber(edge.weight, DEFAULT_WEIGHT)
    const weight = parsedWeight > 0 ? parsedWeight : DEFAULT_WEIGHT
    edges.push({ from, to, weight })
  }
  return { nodes, edges }
}

// Buren van een knoop: alle knopen die via één boog aan de knoop hangen,
// zonder herhaling en in de volgorde van graph.nodes. Een onbekende knoop heeft
// geen buren.
export function neighbors(graph, id) {
  const normalized = normalizeGraph(graph)
  const target = String(id)
  if (!normalized.nodes.some(node => node.id === target)) return []
  const adjacent = new Set()
  for (const edge of normalized.edges) {
    if (edge.from === target) adjacent.add(edge.to)
    else if (edge.to === target) adjacent.add(edge.from)
  }
  return normalized.nodes.filter(node => adjacent.has(node.id)).map(node => node.id)
}

// Graad van een knoop: het aantal bogen dat aan de knoop hangt. Een onbekende
// knoop heeft graad 0.
export function degree(graph, id) {
  const normalized = normalizeGraph(graph)
  const target = String(id)
  if (!normalized.nodes.some(node => node.id === target)) return 0
  let count = 0
  for (const edge of normalized.edges) {
    if (edge.from === target) count++
    if (edge.to === target) count++
  }
  return count
}

// De graad van elke knoop als object { A: 2, B: 3, ... }, in de volgorde van
// graph.nodes.
export function degrees(graph) {
  const normalized = normalizeGraph(graph)
  const result = {}
  for (const node of normalized.nodes) result[node.id] = 0
  for (const edge of normalized.edges) {
    result[edge.from]++
    result[edge.to]++
  }
  return result
}

// De samenhangende componenten als lijsten van knoop-id's. De componenten staan
// in de volgorde van hun eerste knoop in graph.nodes; binnen een component staan
// de id's in de volgorde van graph.nodes. Een geïsoleerde knoop is een component
// op zichzelf.
export function connectedComponents(graph) {
  const normalized = normalizeGraph(graph)
  const adjacency = new Map(normalized.nodes.map(node => [node.id, []]))
  for (const edge of normalized.edges) {
    adjacency.get(edge.from).push(edge.to)
    adjacency.get(edge.to).push(edge.from)
  }
  const visited = new Set()
  const components = []
  for (const node of normalized.nodes) {
    if (visited.has(node.id)) continue
    const found = new Set([node.id])
    const queue = [node.id]
    visited.add(node.id)
    for (let index = 0; index < queue.length; index++) {
      for (const next of adjacency.get(queue[index])) {
        if (!found.has(next)) {
          found.add(next)
          visited.add(next)
          queue.push(next)
        }
      }
    }
    components.push(normalized.nodes.filter(item => found.has(item.id)).map(item => item.id))
  }
  return components
}

// Een graaf is samenhangend als er precies één samenhangende component is.
// Een lege graaf (zonder knopen) is niet samenhangend.
export function isConnected(graph) {
  const normalized = normalizeGraph(graph)
  return normalized.nodes.length > 0 && connectedComponents(normalized).length === 1
}

// Kortste pad met Dijkstra (gewichten > 0; normalizeGraph maakt ongeldige
// gewichten 1). Geeft { distance, path } of null als er geen pad is of een knoop
// niet bestaat. Bij gelijke afstanden kiest de zoektocht de knoop die eerst in
// graph.nodes voorkomt, zodat de uitkomst voorspelbaar is.
export function shortestPath(graph, from, to) {
  const normalized = normalizeGraph(graph)
  const start = String(from)
  const end = String(to)
  const ids = normalized.nodes.map(node => node.id)
  if (!ids.includes(start) || !ids.includes(end)) return null
  if (start === end) return { distance: 0, path: [start] }

  const adjacency = new Map(ids.map(id => [id, []]))
  for (const edge of normalized.edges) {
    adjacency.get(edge.from).push({ to: edge.to, weight: edge.weight })
    adjacency.get(edge.to).push({ to: edge.from, weight: edge.weight })
  }
  const distance = new Map(ids.map(id => [id, Infinity]))
  const previous = new Map(ids.map(id => [id, null]))
  const visited = new Set()
  distance.set(start, 0)

  while (true) {
    let current = null
    for (const id of ids) {
      if (visited.has(id)) continue
      if (current === null || distance.get(id) < distance.get(current)) current = id
    }
    if (current === null || distance.get(current) === Infinity) break
    if (current === end) break
    visited.add(current)
    for (const edge of adjacency.get(current)) {
      if (visited.has(edge.to)) continue
      const candidate = distance.get(current) + edge.weight
      if (candidate < distance.get(edge.to)) {
        distance.set(edge.to, candidate)
        previous.set(edge.to, current)
      }
    }
  }

  if (distance.get(end) === Infinity) return null
  const path = []
  for (let at = end; at !== null; at = previous.get(at)) path.unshift(at)
  return { distance: distance.get(end), path }
}

// Eulerspoor en Eulercircuit:
// - circuit: alle graden even en de graaf is samenhangend;
// - spoor: precies twee knopen met oneven graad en de graaf is samenhangend.
// `odd` bevat de id's met oneven graad in de volgorde van graph.nodes.
export function eulerInfo(graph) {
  const normalized = normalizeGraph(graph)
  const counts = degrees(normalized)
  const odd = normalized.nodes.filter(node => counts[node.id] % 2 === 1).map(node => node.id)
  const connected = isConnected(normalized)
  return {
    odd,
    hasEulerCircuit: connected && odd.length === 0,
    hasEulerTrail: connected && odd.length === 2,
  }
}

// Minimale opspannende boom met Kruskal: sorteer de bogen van klein naar groot
// gewicht (bij gelijk gewicht in de volgorde van graph.edges) en voeg telkens
// een boog toe die geen cykel sluit. Geeft { weight, edges } of null als de graaf
// niet samenhangend is. De gekozen bogen staan in de volgorde waarin Kruskal ze
// koos.
export function minimumSpanningTree(graph) {
  const normalized = normalizeGraph(graph)
  if (!isConnected(normalized)) return null

  const parent = new Map(normalized.nodes.map(node => [node.id, node.id]))
  function find(id) {
    let root = id
    while (parent.get(root) !== root) root = parent.get(root)
    let at = id
    while (parent.get(at) !== root) {
      const next = parent.get(at)
      parent.set(at, root)
      at = next
    }
    return root
  }

  const sorted = normalized.edges
    .map((edge, index) => ({ ...edge, index }))
    .sort((a, b) => a.weight - b.weight || a.index - b.index)
  const edges = []
  let weight = 0
  for (const edge of sorted) {
    const rootA = find(edge.from)
    const rootB = find(edge.to)
    if (rootA === rootB) continue
    parent.set(rootA, rootB)
    edges.push({ from: edge.from, to: edge.to, weight: edge.weight })
    weight += edge.weight
  }
  return { weight, edges }
}

// Tekstuele beschrijving van de graaf voor de figuur (aria-label).
// Bij gewogen bogen staat het gewicht tussen haakjes: "A-B (4)".
export function describeGraph(graph) {
  const { nodes, edges } = normalizeGraph(graph)
  if (!nodes.length) return 'Lege graaf zonder knopen.'
  const nodeText = `${nodes.length} ${nodes.length === 1 ? 'knoop' : 'knopen'} (${nodes.map(node => node.id).join(', ')})`
  if (!edges.length) return `Graaf met ${nodeText} en geen bogen.`
  const weighted = graph?.weighted === true || edges.some(edge => edge.weight !== 1)
  const edgeText = edges.map(edge => weighted
    ? `${edge.from}-${edge.to} (${formatDecimal(edge.weight)})`
    : `${edge.from}-${edge.to}`).join(', ')
  return `Graaf met ${nodeText} en ${edges.length} ${edges.length === 1 ? 'boog' : 'bogen'}: ${edgeText}.`
}

// Zet een tekstantwoord in een vaste vorm: kleine letters, reeksen spaties
// samen, en komma's, puntkomma's, punten en pijlen (->, =>, →, ⟶, ➜, ⇒) als
// scheiding tussen de delen. "A -> C -> D", "A, C, D" en "a c d" worden dus
// allemaal "a c d".
export function normalizeTextAnswer(input) {
  return String(input ?? '')
    .replace(/->|=>|[\u2192\u27f6\u279c\u21d2\u27a1\u2794>]/g, ',')
    .toLowerCase()
    .split(/[\s,;.]+/)
    .filter(Boolean)
    .join(' ')
}

const TEXT_INPUT_PATTERN = /^[\p{L}\p{N}\s,;.\-–—→⟶➜⇒=+>'"’()]+$/u

// Controleert een tekstantwoord tegen expected (een string of een lijst van
// aanvaarde strings) en optioneel alsoAccepted. Leeg antwoord: "Typ een antwoord."
// De vergelijking gebeurt op de genormaliseerde vorm (zie normalizeTextAnswer).
export function checkTextInput(input, expected, alsoAccepted = []) {
  const rawExpected = [expected, alsoAccepted].flat(Infinity)
  if (!rawExpected.length || rawExpected.some(item => typeof item !== 'string' || !item.trim())) {
    return { kind: 'invalid', message: 'De verwachte antwoorden zijn ongeldig.' }
  }
  const accepted = [...new Set(rawExpected.map(item => normalizeTextAnswer(item)).filter(Boolean))]
  if (!accepted.length) return { kind: 'invalid', message: 'De verwachte antwoorden zijn ongeldig.' }

  const raw = input === null || input === undefined ? '' : String(input).trim()
  if (!raw) return { kind: 'empty', message: 'Typ een antwoord.' }
  const value = normalizeTextAnswer(raw)
  if (!TEXT_INPUT_PATTERN.test(raw) || !value) {
    return { kind: 'invalid', message: "Gebruik alleen letters, cijfers, komma's en pijlen." }
  }
  const correct = accepted.includes(value)
  return {
    kind: correct ? 'correct' : 'incorrect',
    message: correct ? 'Juist!' : 'Nog niet.',
    value,
    expected: accepted,
  }
}

// Exacte getalcontrole met de rekenmodule: 2/4, 0,5 en 0.5 zijn gelijk,
// -1 en 1 niet. De meldingen volgen de rekenmodule; bij een fout antwoord wordt
// dat "Nog niet.", zoals bij de andere graafcontroles.
export function checkNumberInput(input, expected) {
  const result = checkArithmeticInput(input, expected)
  if (result.kind === 'incorrect') return { ...result, message: 'Nog niet.' }
  return result
}

// Controleert een gekozen antwoordindex tegen answerIndex.
export function checkChoice(selected, answerIndex) {
  if (!Number.isInteger(answerIndex) || answerIndex < 0) {
    return { kind: 'invalid', message: 'De juiste keuze is ongeldig.' }
  }
  if (!Number.isInteger(selected) || selected < 0) {
    return { kind: 'invalid', message: 'Kies een antwoord.' }
  }
  const correct = selected === answerIndex
  return {
    kind: correct ? 'correct' : 'incorrect',
    message: correct ? 'Juist!' : 'Nog niet.',
    selected,
    answerIndex,
  }
}

function fail(field, reason) {
  throw new Error(`${field}: ${reason}`)
}

function requireText(value, field) {
  if (typeof value !== 'string' || !value.trim()) fail(field, 'tekst ontbreekt')
  return value
}

function requireNumber(value, field) {
  if (typeof value !== 'number' || !Number.isFinite(value)) fail(field, 'verwacht een getal')
  return value
}

// Controleert één graafobject voor het lab (2–8 knopen, x 0..10, y 0..8,
// geldige bogen). Gooit een foutmelding in de vorm "veld: reden", net als
// scripts/lesson-contract.mjs.
export function checkGraphModel(graph, where = 'graph') {
  if (!graph || typeof graph !== 'object' || Array.isArray(graph)) fail(where, 'verwacht een graafobject')
  const nodes = graph.nodes
  if (!Array.isArray(nodes) || nodes.length < GRAPH_LIMITS.minNodes || nodes.length > GRAPH_LIMITS.maxNodes) {
    fail(`${where}.nodes`, 'verwacht twee tot acht knopen')
  }
  const ids = new Set()
  nodes.forEach((node, index) => {
    const path = `${where}.nodes[${index}]`
    if (!node || typeof node !== 'object' || Array.isArray(node)) fail(path, 'verwacht een knoopobject')
    if (typeof node.id !== 'string' || !node.id.trim()) fail(`${path}.id`, 'tekst ontbreekt')
    const id = node.id.trim()
    if (ids.has(id)) fail(`${path}.id`, `dubbele knoop-id "${node.id}"`)
    ids.add(id)
    const x = requireNumber(node.x, `${path}.x`)
    if (x < GRAPH_LIMITS.minX || x > GRAPH_LIMITS.maxX) fail(`${path}.x`, 'verwacht een waarde tussen 0 en 10')
    const y = requireNumber(node.y, `${path}.y`)
    if (y < GRAPH_LIMITS.minY || y > GRAPH_LIMITS.maxY) fail(`${path}.y`, 'verwacht een waarde tussen 0 en 8')
    if (node.label !== undefined) requireText(node.label, `${path}.label`)
  })

  if (!Array.isArray(graph.edges)) fail(`${where}.edges`, 'verwacht een lijst met bogen')
  const seenEdges = new Set()
  graph.edges.forEach((edge, index) => {
    const path = `${where}.edges[${index}]`
    if (!Array.isArray(edge) || edge.length < 2 || edge.length > 3) {
      fail(path, 'verwacht [van, na] of [van, na, gewicht]')
    }
    for (const position of [0, 1]) {
      if (typeof edge[position] !== 'string' || !edge[position].trim()) {
        fail(`${path}[${position}]`, 'tekst ontbreekt')
      }
      if (!ids.has(edge[position].trim())) {
        fail(`${path}[${position}]`, `verwijst naar een onbekende knoop "${edge[position]}"`)
      }
    }
    const from = edge[0].trim()
    const to = edge[1].trim()
    if (from === to) fail(path, 'een boog verbindt twee verschillende knopen')
    const key = undirectedKey(from, to)
    if (seenEdges.has(key)) fail(path, `dubbele boog "${edge[0]}-${edge[1]}"`)
    seenEdges.add(key)
    if (edge.length === 3) {
      const weight = requireNumber(edge[2], `${path}[2]`)
      if (!(weight > 0)) fail(`${path}[2]`, 'verwacht een positief gewicht')
    }
  })

  if (graph.weighted !== undefined && typeof graph.weighted !== 'boolean') {
    fail(`${where}.weighted`, 'verwacht een boolean')
  }
  for (const key of ['caption', 'description']) {
    if (graph[key] !== undefined) requireText(graph[key], `${where}.${key}`)
  }
  return graph
}

// Contractcontrole voor het labtype 'graph'. De lescontrole roept dit aan na
// `if (lab.type === 'graph') checkGraphLab(lab, `${where}.lab`)`.
// Regels: 1–6 taken met unieke id, prompt, explanation, optionele hint en een
// verplichte graaf; per type:
// - number: expected is een geldige rekenuitdrukking (evaluateArithmetic);
// - text: expected is een tekst of een niet-lege lijst teksten; alsoAccepted
//   is optioneel een lijst teksten;
// - choice: 2–4 unieke keuzes en een geldige answerIndex.
export function checkGraphLab(lab, where = 'lab') {
  if (!lab || typeof lab !== 'object' || Array.isArray(lab)) fail(where, 'verwacht een labobject')
  const tasks = lab.tasks
  if (!Array.isArray(tasks) || tasks.length < GRAPH_LIMITS.minTasks || tasks.length > GRAPH_LIMITS.maxTasks) {
    fail(`${where}.tasks`, 'verwacht één tot zes opgaven')
  }
  const ids = new Set()
  tasks.forEach((task, index) => {
    const path = `${where}.tasks[${index}]`
    if (!task || typeof task !== 'object' || Array.isArray(task)) fail(path, 'verwacht een opgaveobject')
    if (typeof task.id !== 'string' || !task.id.trim()) fail(`${path}.id`, 'tekst ontbreekt')
    const id = task.id.trim()
    if (ids.has(id)) fail(`${path}.id`, `dubbele waarde "${task.id}"`)
    ids.add(id)
    requireText(task.prompt, `${path}.prompt`)
    requireText(task.explanation, `${path}.explanation`)
    if (task.hint !== undefined) requireText(task.hint, `${path}.hint`)
    if (!['number', 'text', 'choice'].includes(task.kind)) {
      fail(`${path}.kind`, 'verwacht number, text of choice')
    }
    checkGraphModel(task.graph, `${path}.graph`)

    if (task.kind === 'number') {
      requireText(task.expected, `${path}.expected`)
      const result = evaluateArithmetic(task.expected)
      if (result.kind === 'division-by-zero') fail(`${path}.expected`, 'delen door nul kan niet')
      if (result.kind !== 'value') fail(`${path}.expected`, `ongeldige uitdrukking (${result.message})`)
    }
    if (task.kind === 'text') {
      const isList = Array.isArray(task.expected)
      const values = isList ? task.expected : [task.expected]
      if (!values.length) fail(`${path}.expected`, 'verwacht een tekst of een niet-lege lijst teksten')
      values.forEach((value, position) => requireText(value, isList ? `${path}.expected[${position}]` : `${path}.expected`))
      if (task.alsoAccepted !== undefined) {
        if (!Array.isArray(task.alsoAccepted) || !task.alsoAccepted.length) {
          fail(`${path}.alsoAccepted`, 'verwacht een niet-lege lijst teksten')
        }
        task.alsoAccepted.forEach((value, position) => requireText(value, `${path}.alsoAccepted[${position}]`))
      }
    }
    if (task.kind === 'choice') {
      const choices = task.choices
      if (!Array.isArray(choices) || choices.length < GRAPH_LIMITS.minChoices || choices.length > GRAPH_LIMITS.maxChoices) {
        fail(`${path}.choices`, 'verwacht twee tot vier keuzes')
      }
      const seenChoices = new Set()
      choices.forEach((choice, position) => {
        requireText(choice, `${path}.choices[${position}]`)
        if (seenChoices.has(choice)) fail(`${path}.choices[${position}]`, `dubbele waarde "${choice}"`)
        seenChoices.add(choice)
      })
      if (!Number.isInteger(task.answerIndex) || task.answerIndex < 0 || task.answerIndex >= choices.length) {
        fail(`${path}.answerIndex`, `verwacht een antwoordindex van 0 tot ${choices.length - 1}`)
      }
    }
  })
  return true
}
