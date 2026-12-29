// Pure wiskunde en validatie voor het meetkundelab (`geometry`).
// Tekst- en getalantwoorden worden exact nagekeken; de figuur-, taak- en
// labcontroles staan hier zodat de lescontrole en de Node-tests exact dezelfde
// regels gebruiken als het labscherm.
// Geen Vue-imports: de lescontrole en Node-tests lezen dit bestand rechtstreeks in.
import { checkArithmeticInput, evaluateArithmetic } from './arithmetic.js'

export const POLYGON_BOUNDS = { x: [0, 10], y: [0, 8] }
export const GEOMETRY_FIGURE_TYPES = ['polygon', 'solid', 'circle', 'parallel-lines', 'congruence']
export const SOLID_SHAPES = ['cube', 'cuboid', 'pyramid', 'sphere', 'cone', 'cylinder']
export const PARALLEL_ANGLE_KEYS = ['topLeft', 'topRight', 'bottomLeft', 'bottomRight']
export const GEOMETRY_TASK_KINDS = ['choice', 'number', 'text', 'multi']

const EMPTY_TEXT = 'Typ een antwoord.'
const INVALID_TEXT = 'Het verwachte antwoord is ongeldig.'

// Kleine letters, zonder randspaties en met telkens één spatie tussen woorden.
export function normalizeText(input) {
  if (input === null || input === undefined) return ''
  return String(input).trim().toLowerCase().replace(/\s+/g, ' ')
}

// Vergelijkt een getypt tekstantwoord (hoofdletterongevoelig, extra spaties
// tellen niet) met expected (tekst of lijst) en de optionele extra antwoorden.
export function checkTextInput(input, expected, alsoAccepted = []) {
  const normalized = normalizeText(input)
  if (!normalized) return { kind: 'empty', message: EMPTY_TEXT }
  const primary = Array.isArray(expected) ? expected : [expected]
  if (!primary.length || !primary.every(item => typeof item === 'string' && normalizeText(item))) {
    return { kind: 'invalid', message: INVALID_TEXT }
  }
  if (alsoAccepted !== undefined && alsoAccepted !== null && !Array.isArray(alsoAccepted)) {
    return { kind: 'invalid', message: 'De extra antwoorden zijn ongeldig.' }
  }
  const extras = alsoAccepted ?? []
  if (!extras.every(item => typeof item === 'string' && normalizeText(item))) {
    return { kind: 'invalid', message: 'De extra antwoorden zijn ongeldig.' }
  }
  const accepted = [...primary, ...extras].map(normalizeText)
  const correct = accepted.includes(normalized)
  return { kind: correct ? 'correct' : 'incorrect', message: correct ? 'Juist!' : 'Niet juist.' }
}

// Exacte getalcontrole via de rekenparser (breuken, komma's en vierkantswortels
// worden op exacte waarde vergeleken). De meldingen komen uit arithmetic.js.
export function checkGeometryNumber(input, expected) {
  const result = checkArithmeticInput(input, expected)
  return { kind: result.kind, message: result.message }
}

// Meerdere antwoorden kiezen: leeg of een strikte deelverzameling van de juiste
// keuzes is onvolledig; een foute keuze is onjuist; precies alle juiste keuzes is juist.
export function checkMulti(selected, answerIndexes, choices) {
  const choiceCount = Array.isArray(choices) ? choices.length : 0
  const answersOk = Array.isArray(answerIndexes) && answerIndexes.length > 0
    && answerIndexes.every(index => Number.isInteger(index) && index >= 0 && index < choiceCount)
    && new Set(answerIndexes).size === answerIndexes.length
  if (!answersOk) return { kind: 'incorrect', message: 'De juiste antwoorden zijn ongeldig.' }
  if (!Array.isArray(selected)) return { kind: 'incomplete', message: 'Kies minstens één antwoord.' }
  if (selected.some(index => !Number.isInteger(index) || index < 0 || index >= choiceCount)) {
    return { kind: 'incorrect', message: 'Kies alleen antwoorden uit de lijst.' }
  }
  const chosen = new Set(selected)
  if (chosen.size === 0) return { kind: 'incomplete', message: 'Kies minstens één antwoord.' }
  const correctSet = new Set(answerIndexes)
  if (chosen.size === correctSet.size && [...chosen].every(index => correctSet.has(index))) {
    return { kind: 'correct', message: 'Juist!' }
  }
  if ([...chosen].every(index => correctSet.has(index))) {
    return { kind: 'incomplete', message: 'Nog niet volledig. Kies alle juiste antwoorden.' }
  }
  return { kind: 'incorrect', message: 'Niet juist.' }
}

function isPoint(value) {
  return Array.isArray(value) && value.length === 2
    && value.every(item => typeof item === 'number' && Number.isFinite(item))
}

// Oppervlakte van een veelhoek via de schoenveterformule (altijd positief).
// Ongeldige invoer geeft 0.
export function polygonArea(vertices) {
  if (!Array.isArray(vertices) || vertices.length < 3 || !vertices.every(isPoint)) return 0
  let sum = 0
  for (let index = 0; index < vertices.length; index++) {
    const [x1, y1] = vertices[index]
    const [x2, y2] = vertices[(index + 1) % vertices.length]
    sum += x1 * y2 - x2 * y1
  }
  return Math.abs(sum) / 2
}

function polygonVertices(figure) {
  return Array.isArray(figure) ? figure : figure?.vertices
}

function polygonProblem(figure) {
  const vertices = polygonVertices(figure)
  if (!Array.isArray(vertices)) return 'verwacht een lijst punten'
  if (vertices.length < 3 || vertices.length > 6) return 'verwacht 3 tot 6 punten'
  for (const [index, point] of vertices.entries()) {
    if (!isPoint(point)) return `punt ${index + 1}: verwacht een paar getallen [x, y]`
    const [x, y] = point
    if (x < 0 || x > 10 || y < 0 || y > 8) {
      return `punt ${index + 1}: verwacht x tussen 0 en 10 en y tussen 0 en 8`
    }
  }
  for (let index = 0; index < vertices.length; index++) {
    const [x1, y1] = vertices[index]
    const [x2, y2] = vertices[(index + 1) % vertices.length]
    if (x1 === x2 && y1 === y2) return 'dubbele opeenvolgende punten zijn niet toegelaten'
  }
  if (polygonArea(vertices) <= 1e-9) return 'de oppervlakte mag niet 0 zijn'
  return null
}

// Controleert het polygon-figuurtype: 3–6 punten in het rooster 0..10 bij
// 0..8, niet ontaard, en alle labels en indexen geldig.
export function polygonIsValid(figure) {
  return polygonProblem(figure) === null
}

function requireField(condition, field, reason) {
  if (!condition) throw new Error(`${field}: ${reason}`)
}

function nonEmptyText(value) {
  return typeof value === 'string' && value.trim().length > 0
}

function checkPolygonIndexes(value, count, field, flat) {
  requireField(Array.isArray(value), field, 'verwacht een lijst')
  if (flat) {
    value.forEach((index, i) => requireField(Number.isInteger(index) && index >= 0 && index < count,
      `${field}[${i}]`, 'verwijst niet naar een hoekpunt'))
    requireField(new Set(value).size === value.length, field, 'dubbele index')
    return
  }
  const seen = new Set()
  value.forEach((group, i) => {
    const path = `${field}[${i}]`
    requireField(Array.isArray(group) && group.length >= 2, path, 'verwacht minstens twee zijden')
    group.forEach((index, j) => {
      requireField(Number.isInteger(index) && index >= 0 && index < count,
        `${path}[${j}]`, 'verwijst niet naar een zijde')
      requireField(!seen.has(index), `${path}[${j}]`, 'een zijde hoort bij hoogstens één groep')
      seen.add(index)
    })
  })
}

function checkPolygonFigure(figure, where) {
  const problem = polygonProblem(figure)
  requireField(problem === null, `${where}.vertices`, problem ?? 'ongeldige veelhoek')
  const count = figure.vertices.length
  if (figure.vertexLabels !== undefined) {
    requireField(Array.isArray(figure.vertexLabels), `${where}.vertexLabels`, 'verwacht een lijst labels')
    requireField(figure.vertexLabels.length <= count, `${where}.vertexLabels`,
      'verwacht hoogstens één label per hoekpunt')
    figure.vertexLabels.forEach((label, i) => requireField(nonEmptyText(label),
      `${where}.vertexLabels[${i}]`, 'tekst ontbreekt'))
  }
  if (figure.sideLabels !== undefined) {
    requireField(Array.isArray(figure.sideLabels), `${where}.sideLabels`, 'verwacht een lijst labels')
    requireField(figure.sideLabels.length <= count, `${where}.sideLabels`,
      'verwacht hoogstens één label per zijde')
    figure.sideLabels.forEach((label, i) => requireField(nonEmptyText(label),
      `${where}.sideLabels[${i}]`, 'tekst ontbreekt'))
  }
  if (figure.angleLabels !== undefined) {
    requireField(Array.isArray(figure.angleLabels), `${where}.angleLabels`, 'verwacht een lijst')
    figure.angleLabels.forEach((item, i) => {
      const path = `${where}.angleLabels[${i}]`
      requireField(item && typeof item === 'object' && !Array.isArray(item), path, 'verwacht een hoeklabel')
      requireField(Number.isInteger(item.at) && item.at >= 0 && item.at < count,
        `${path}.at`, 'verwijst niet naar een hoekpunt')
      requireField(nonEmptyText(item.text), `${path}.text`, 'tekst ontbreekt')
    })
  }
  if (figure.rightAngles !== undefined) {
    checkPolygonIndexes(figure.rightAngles, count, `${where}.rightAngles`, true)
  }
  for (const key of ['equalSides', 'parallelSides']) {
    if (figure[key] !== undefined) checkPolygonIndexes(figure[key], count, `${where}.${key}`, false)
  }
}

function checkSolidFigure(figure, where) {
  requireField(SOLID_SHAPES.includes(figure.shape), `${where}.shape`,
    `onbekende vorm "${figure.shape ?? ''}": verwacht cube, cuboid, pyramid, sphere, cone of cylinder`)
  if (figure.labels !== undefined) {
    requireField(Array.isArray(figure.labels), `${where}.labels`, 'verwacht een lijst labels')
    figure.labels.forEach((label, i) => requireField(nonEmptyText(label),
      `${where}.labels[${i}]`, 'tekst ontbreekt'))
  }
  if (figure.dimensions !== undefined) {
    requireField(figure.dimensions && typeof figure.dimensions === 'object' && !Array.isArray(figure.dimensions),
      `${where}.dimensions`, 'verwacht een object met getallen')
    for (const [key, value] of Object.entries(figure.dimensions)) {
      requireField(typeof value === 'number' && Number.isFinite(value),
        `${where}.dimensions.${key}`, 'verwacht een getal')
    }
  }
}

function checkCircleFigure(figure, where) {
  const points = figure.points
  requireField(Array.isArray(points) && points.length >= 2 && points.length <= 6,
    `${where}.points`, 'verwacht 2 tot 6 punten op de cirkel')
  const labels = new Set()
  points.forEach((point, i) => {
    const path = `${where}.points[${i}]`
    requireField(point && typeof point === 'object' && !Array.isArray(point), path, 'verwacht een punt')
    requireField(typeof point.angle === 'number' && Number.isFinite(point.angle)
      && point.angle >= 0 && point.angle < 360,
    `${path}.angle`, 'verwacht een hoek tussen 0° en 359°')
    requireField(nonEmptyText(point.label), `${path}.label`, 'tekst ontbreekt')
    requireField(point.label !== 'O', `${path}.label`, 'O is het middelpunt')
    requireField(!labels.has(point.label), `${path}.label`, `dubbele waarde "${point.label}"`)
    labels.add(point.label)
  })
  const validReference = name => typeof name === 'string' && (name === 'O' || labels.has(name))
  if (figure.segments !== undefined) {
    requireField(Array.isArray(figure.segments), `${where}.segments`, 'verwacht een lijst lijnstukken')
    figure.segments.forEach((segment, i) => {
      const path = `${where}.segments[${i}]`
      requireField(Array.isArray(segment) && segment.length === 2, path, 'verwacht een paar punten')
      segment.forEach((name, j) => requireField(validReference(name),
        `${path}[${j}]`, `onbekend punt "${name ?? ''}"`))
      requireField(segment[0] !== segment[1], path, 'een lijnstuk heeft twee verschillende eindpunten')
    })
  }
  if (figure.angles !== undefined) {
    requireField(Array.isArray(figure.angles), `${where}.angles`, 'verwacht een lijst hoeken')
    figure.angles.forEach((angle, i) => {
      const path = `${where}.angles[${i}]`
      requireField(angle && typeof angle === 'object' && !Array.isArray(angle), path, 'verwacht een hoeklabel')
      for (const key of ['vertex', 'from', 'to']) {
        requireField(validReference(angle[key]), `${path}.${key}`, `onbekend punt "${angle[key] ?? ''}"`)
      }
      requireField(angle.from !== angle.to, `${path}.to`, 'verwacht twee verschillende punten')
      requireField(angle.vertex !== angle.from && angle.vertex !== angle.to, `${path}.vertex`,
        'het hoekpunt verschilt van de punten van de hoeken')
      requireField(nonEmptyText(angle.label), `${path}.label`, 'tekst ontbreekt')
    })
  }
  if (figure.tangentAt !== undefined) {
    requireField(typeof figure.tangentAt === 'string' && labels.has(figure.tangentAt),
      `${where}.tangentAt`, `onbekend punt "${figure.tangentAt ?? ''}"`)
  }
}

function checkParallelLinesFigure(figure, where) {
  requireField(figure.angles && typeof figure.angles === 'object' && !Array.isArray(figure.angles),
    `${where}.angles`, 'verwacht een object met hoeklabels')
  const entries = Object.entries(figure.angles)
  requireField(entries.length >= 1, `${where}.angles`, 'verwacht minstens één hoeklabel')
  for (const [key, value] of entries) {
    requireField(PARALLEL_ANGLE_KEYS.includes(key), `${where}.angles.${key}`,
      'onbekende plaats: verwacht topLeft, topRight, bottomLeft of bottomRight')
    requireField(nonEmptyText(value), `${where}.angles.${key}`, 'tekst ontbreekt')
  }
}

function checkCongruenceTriangle(triangle, where) {
  requireField(triangle && typeof triangle === 'object' && !Array.isArray(triangle),
    where, 'verwacht een driehoek')
  requireField(Array.isArray(triangle.vertexLabels) && triangle.vertexLabels.length === 3,
    `${where}.vertexLabels`, 'verwacht drie hoekpuntlabels')
  triangle.vertexLabels.forEach((label, i) => requireField(nonEmptyText(label),
    `${where}.vertexLabels[${i}]`, 'tekst ontbreekt'))
  requireField(new Set(triangle.vertexLabels).size === 3, `${where}.vertexLabels`, 'dubbele labelwaarde')
  requireField(Array.isArray(triangle.sideLabels) && triangle.sideLabels.length === 3,
    `${where}.sideLabels`, 'verwacht drie zijdelabels')
  triangle.sideLabels.forEach((label, i) => requireField(nonEmptyText(label),
    `${where}.sideLabels[${i}]`, 'tekst ontbreekt'))
  if (triangle.angleLabels !== undefined) {
    requireField(Array.isArray(triangle.angleLabels), `${where}.angleLabels`, 'verwacht een lijst')
    triangle.angleLabels.forEach((item, i) => {
      const path = `${where}.angleLabels[${i}]`
      requireField(item && typeof item === 'object' && !Array.isArray(item), path, 'verwacht een hoeklabel')
      requireField(Number.isInteger(item.at) && item.at >= 0 && item.at < 3,
        `${path}.at`, 'verwijst niet naar een hoekpunt')
      requireField(nonEmptyText(item.text), `${path}.text`, 'tekst ontbreekt')
    })
  }
  if (triangle.rightAngles !== undefined) {
    requireField(Array.isArray(triangle.rightAngles), `${where}.rightAngles`, 'verwacht een lijst')
    triangle.rightAngles.forEach((index, i) => requireField(Number.isInteger(index)
      && index >= 0 && index < 3, `${where}.rightAngles[${i}]`, 'verwijst niet naar een hoekpunt'))
    requireField(new Set(triangle.rightAngles).size === triangle.rightAngles.length,
      `${where}.rightAngles`, 'dubbele index')
  }
}

function checkCongruenceFigure(figure, where) {
  requireField(Array.isArray(figure.triangles) && figure.triangles.length === 2,
    `${where}.triangles`, 'verwacht precies twee driehoeken')
  figure.triangles.forEach((triangle, i) => checkCongruenceTriangle(triangle, `${where}.triangles[${i}]`))
}

// Controleert één figuur van het geometry-lab. Geeft bij een fout een Error met
// het exacte veld en de reden.
export function checkGeometryFigure(figure, where = 'figure') {
  requireField(figure && typeof figure === 'object' && !Array.isArray(figure), where,
    'verwacht een figuur')
  requireField(GEOMETRY_FIGURE_TYPES.includes(figure.type), `${where}.type`,
    `onbekend figuurtype "${figure.type ?? ''}": verwacht polygon, solid, circle, parallel-lines of congruence`)
  requireField(nonEmptyText(figure.description), `${where}.description`, 'tekst ontbreekt')
  if (figure.caption !== undefined) {
    requireField(nonEmptyText(figure.caption), `${where}.caption`, 'tekst ontbreekt')
  }
  if (figure.type === 'polygon') checkPolygonFigure(figure, where)
  else if (figure.type === 'solid') checkSolidFigure(figure, where)
  else if (figure.type === 'circle') checkCircleFigure(figure, where)
  else if (figure.type === 'parallel-lines') checkParallelLinesFigure(figure, where)
  else checkCongruenceFigure(figure, where)
}

// Controleert één taak: gemeenschappelijke velden, de figuur en de velden per
// taaktype (choice, number, text of multi).
export function checkGeometryTask(task, where = 'task') {
  requireField(task && typeof task === 'object' && !Array.isArray(task), where,
    'verwacht een opgaveobject')
  requireField(nonEmptyText(task.id), `${where}.id`, 'tekst ontbreekt')
  requireField(GEOMETRY_TASK_KINDS.includes(task.kind), `${where}.kind`,
    `onbekend taaktype "${task.kind ?? ''}": verwacht choice, number, text of multi`)
  requireField(nonEmptyText(task.prompt), `${where}.prompt`, 'tekst ontbreekt')
  requireField(nonEmptyText(task.explanation), `${where}.explanation`, 'tekst ontbreekt')
  if (task.hint !== undefined) requireField(nonEmptyText(task.hint), `${where}.hint`, 'tekst ontbreekt')
  checkGeometryFigure(task.figure, `${where}.figure`)

  if (task.kind === 'choice' || task.kind === 'multi') {
    const choices = task.choices
    requireField(Array.isArray(choices) && choices.length >= 2 && choices.length <= 5,
      `${where}.choices`, 'verwacht 2 tot 5 antwoordkeuzes')
    choices.forEach((choice, index) => requireField(nonEmptyText(choice),
      `${where}.choices[${index}]`, 'tekst ontbreekt'))
    requireField(new Set(choices).size === choices.length, `${where}.choices`,
      'dubbele antwoordkeuze')
    if (task.kind === 'choice') {
      requireField(Number.isInteger(task.answerIndex) && task.answerIndex >= 0
        && task.answerIndex < choices.length, `${where}.answerIndex`,
      'verwijst niet naar een antwoordkeuze')
    } else {
      const indexes = task.answerIndexes
      requireField(Array.isArray(indexes) && indexes.length >= 1 && indexes.length <= choices.length,
        `${where}.answerIndexes`, 'kies één of meer juiste antwoorden')
      indexes.forEach((index, i) => requireField(Number.isInteger(index) && index >= 0
        && index < choices.length, `${where}.answerIndexes[${i}]`, 'verwijst niet naar een antwoordkeuze'))
      requireField(new Set(indexes).size === indexes.length, `${where}.answerIndexes`,
        'dubbele index')
    }
  } else if (task.kind === 'number') {
    requireField(nonEmptyText(task.expected), `${where}.expected`, 'tekst ontbreekt')
    const result = evaluateArithmetic(task.expected)
    requireField(result.kind === 'value', `${where}.expected`,
      result.kind === 'division-by-zero' ? 'delen door nul kan niet' : 'de verwachte waarde is geen geldige uitdrukking')
    if (task.unit !== undefined) {
      requireField(nonEmptyText(task.unit), `${where}.unit`, 'tekst ontbreekt')
    }
  } else {
    const expected = task.expected
    const validExpected = (Array.isArray(expected) && expected.length >= 1 && expected.every(nonEmptyText))
      || nonEmptyText(expected)
    requireField(validExpected, `${where}.expected`, 'verwacht tekst of een niet-lege lijst teksten')
    if (task.alsoAccepted !== undefined) {
      requireField(Array.isArray(task.alsoAccepted) && task.alsoAccepted.every(nonEmptyText),
        `${where}.alsoAccepted`, 'verwacht een lijst teksten')
    }
  }
}

// Controleert de volledige labconfiguratie van het geometry-lab: één tot zes
// taken met unieke id's, elk volledig geldig.
export function checkGeometryLab(lab, where = 'lab') {
  requireField(lab && typeof lab === 'object' && !Array.isArray(lab), where,
    'verwacht een labobject')
  const tasks = lab.tasks
  requireField(Array.isArray(tasks) && tasks.length >= 1 && tasks.length <= 6,
    `${where}.tasks`, 'verwacht 1 tot 6 opgaven')
  const ids = new Set()
  tasks.forEach((task, index) => {
    const path = `${where}.tasks[${index}]`
    checkGeometryTask(task, path)
    requireField(!ids.has(task.id), `${path}.id`, `dubbele waarde "${task.id}"`)
    ids.add(task.id)
  })
}
