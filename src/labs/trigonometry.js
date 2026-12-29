// Pure goniometrie op de goniometrische cirkel.
// De leerling rekent met exacte waarden; mathjs parseert alleen de toegelaten
// uitdrukkingen (cijfers, rekenbewerkingen, sqrt en pi).
// Geen Vue-imports: de lescontrole en Node-tests lezen dit bestand rechtstreeks.
import { evaluate } from 'mathjs'
import { formatDecimal } from './plot.js'

export const TRIG_FUNCTIONS = ['sin', 'cos', 'tan']
export const TRIG_TOLERANCE = 1e-9

// De zestien speciale hoeken tussen 0° en 360°. Negatieve hoeken en hoeken
// boven 360° geven door de periodiciteit hetzelfde punt op de cirkel.
export const SPECIAL_ANGLES = [
  0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330,
]

// Exacte waarden voor sin, cos en tan. Null betekent: niet gedefinieerd
// (tan 90° en tan 270°).
export const EXACT_TRIG_VALUES = {
  0: { sin: '0', cos: '1', tan: '0' },
  30: { sin: '1/2', cos: 'sqrt(3)/2', tan: 'sqrt(3)/3' },
  45: { sin: 'sqrt(2)/2', cos: 'sqrt(2)/2', tan: '1' },
  60: { sin: 'sqrt(3)/2', cos: '1/2', tan: 'sqrt(3)' },
  90: { sin: '1', cos: '0', tan: null },
  120: { sin: 'sqrt(3)/2', cos: '-1/2', tan: '-sqrt(3)' },
  135: { sin: 'sqrt(2)/2', cos: '-sqrt(2)/2', tan: '-1' },
  150: { sin: '1/2', cos: '-sqrt(3)/2', tan: '-sqrt(3)/3' },
  180: { sin: '0', cos: '-1', tan: '0' },
  210: { sin: '-1/2', cos: '-sqrt(3)/2', tan: 'sqrt(3)/3' },
  225: { sin: '-sqrt(2)/2', cos: '-sqrt(2)/2', tan: '1' },
  240: { sin: '-sqrt(3)/2', cos: '-1/2', tan: 'sqrt(3)' },
  270: { sin: '-1', cos: '0', tan: null },
  300: { sin: '-sqrt(3)/2', cos: '1/2', tan: '-sqrt(3)' },
  315: { sin: '-sqrt(2)/2', cos: 'sqrt(2)/2', tan: '-1' },
  330: { sin: '-1/2', cos: 'sqrt(3)/2', tan: '-sqrt(3)/3' },
}

// Brengt een hoek in graden terug tot [0, 360).
export function normalizeTrigAngle(angle) {
  if (typeof angle !== 'number' || !Number.isFinite(angle)) return null
  const wrapped = ((angle % 360) + 360) % 360
  return wrapped === 0 ? 0 : wrapped
}

// Punt op de eenheidscirkel voor een hoek in graden (tegenwijzerzin positief).
export function unitCirclePoint(angle) {
  if (typeof angle !== 'number' || !Number.isFinite(angle)) return null
  const radians = angle * Math.PI / 180
  return { x: Math.cos(radians), y: Math.sin(radians) }
}

// Exacte tekenreeks voor een speciale hoek, of null als de hoek niet in de
// tabel staat of de functie er niet gedefinieerd is (tan 90° en tan 270°).
export function exactTrig(angle, asked) {
  if (typeof angle !== 'number' || !Number.isInteger(angle)) return null
  if (!TRIG_FUNCTIONS.includes(asked)) return null
  const normalized = normalizeTrigAngle(angle)
  const row = EXACT_TRIG_VALUES[normalized]
  if (!row) return null
  const value = row[asked]
  return value === null || value === undefined ? null : value
}

// Nederlandse notatie met typografisch minteken en graden: 150°, −30°.
export function angleText(angle) {
  if (typeof angle !== 'number' || !Number.isFinite(angle)) return ''
  const text = formatDecimal(angle)
  const signed = text.startsWith('-') ? `\u2212${text.slice(1)}` : text
  return `${signed}°`
}

// Normaliseert getypte invoer: − wordt -, √ wordt sqrt(...), π wordt pi,
// decimale komma wordt punt en spaties en graden-tekens verdwijnen.
export function normalizeTrig(input) {
  let text = input === null || input === undefined ? '' : String(input)
  text = text.replace(/[\u2212\u2013]/g, '-')
  text = text.replace(/[\u00a0\u2009\u202f]/g, ' ')
  text = text.replace(/\u221a\s*(\([^()]*\)|[0-9]+(?:[.,][0-9]+)?)/g,
    (_, body) => (body.startsWith('(') ? `sqrt${body}` : `sqrt(${body})`))
  text = text.replace(/\u221a/g, 'sqrt')
  text = text.replace(/\u03c0/g, 'pi')
  text = text.replace(/\u00b0/g, '')
  text = text.replace(/(\d),(\d)/g, '$1.$2')
  return text.replace(/\s+/g, '')
}

const INVALID_MESSAGE = 'De uitdrukking is niet geldig.'

function onlySqrtAndPi(normalized) {
  // Wanneer de lettercombinaties sqrt en pi weg zijn, mogen alleen cijfers,
  // rekenbewerkingen, haakjes en een decimale punt overblijven.
  const rest = normalized.replace(/sqrt/g, '').replace(/pi/g, '')
  return /^[0-9+\-*/^().]*$/.test(rest)
}

// Parseert en berekent een goniometrische uitdrukking met mathjs.
export function evaluateTrigExpression(input) {
  const normalized = normalizeTrig(input)
  if (!normalized) return { kind: 'empty', message: 'Typ een waarde.' }
  if (!onlySqrtAndPi(normalized)) return { kind: 'invalid', message: INVALID_MESSAGE }
  try {
    const value = evaluate(normalized)
    if (typeof value !== 'number' || !Number.isFinite(value)) {
      return { kind: 'invalid', message: INVALID_MESSAGE }
    }
    return { kind: 'value', value, normalized }
  } catch {
    return { kind: 'invalid', message: INVALID_MESSAGE }
  }
}

// Vergelijkt de getypte waarde met de verwachte waarde. Beide worden met
// mathjs berekend en numeriek vergeleken met tolerantie 1e−9.
export function checkTrigInput(input, expected) {
  const parsed = evaluateTrigExpression(input)
  if (parsed.kind === 'empty') return { kind: 'empty', message: 'Typ een waarde.' }
  if (parsed.kind !== 'value') return { kind: 'invalid', message: INVALID_MESSAGE }
  const target = evaluateTrigExpression(expected)
  if (target.kind !== 'value') {
    return { kind: 'invalid', message: 'De verwachte waarde is niet geldig.' }
  }
  const correct = Math.abs(parsed.value - target.value) <= TRIG_TOLERANCE
  return {
    kind: correct ? 'correct' : 'incorrect',
    value: parsed.value,
    expected: target.value,
    message: correct ? 'Juist!' : 'Niet juist.',
  }
}

// Controleert een gekozen antwoord (index vanaf nul).
export function checkChoice(selected, answerIndex) {
  if (selected === null || selected === undefined || selected === '') {
    return { kind: 'empty', message: 'Kies een antwoord.' }
  }
  if (!Number.isInteger(selected) || selected < 0) {
    return { kind: 'invalid', message: 'Kies een antwoord.' }
  }
  if (!Number.isInteger(answerIndex) || answerIndex < 0) {
    return { kind: 'invalid', message: 'Het juiste antwoord is ongeldig.' }
  }
  const correct = selected === answerIndex
  return { kind: correct ? 'correct' : 'incorrect', message: correct ? 'Juist!' : 'Niet juist.' }
}

function requireField(condition, field, reason) {
  if (!condition) throw new Error(`${field}: ${reason}`)
}

// Contractregels voor één trigonometrie-opgave. De lescontrole roept deze
// functie aan voor elke opgave van het lab.
export function checkTrigonometryTask(task, where = 'task') {
  requireField(task && typeof task === 'object' && !Array.isArray(task), where,
    'verwacht een opgaveobject')
  requireField(typeof task.id === 'string' && task.id.trim(), `${where}.id`, 'tekst ontbreekt')
  requireField(['value', 'choice'].includes(task.kind), `${where}.kind`,
    'verwacht value of choice')
  requireField(typeof task.prompt === 'string' && task.prompt.trim(), `${where}.prompt`,
    'tekst ontbreekt')
  requireField(typeof task.explanation === 'string' && task.explanation.trim(),
    `${where}.explanation`, 'tekst ontbreekt')
  if (task.hint !== undefined) {
    requireField(typeof task.hint === 'string' && task.hint.trim(), `${where}.hint`,
      'tekst ontbreekt')
  }
  requireField(Number.isInteger(task.angle) && task.angle >= -360 && task.angle <= 360,
    `${where}.angle`, 'verwacht een geheel aantal graden van −360 tot 360')
  if (task.referenceAngle !== undefined) {
    requireField(Number.isInteger(task.referenceAngle)
      && task.referenceAngle >= -360 && task.referenceAngle <= 360,
    `${where}.referenceAngle`, 'verwacht een geheel aantal graden van −360 tot 360')
  }
  if (task.kind === 'value') {
    requireField(TRIG_FUNCTIONS.includes(task.asked), `${where}.asked`,
      'verwacht sin, cos of tan')
    const exact = exactTrig(task.angle, task.asked)
    requireField(exact !== null, `${where}.expected`,
      `${task.asked} ${angleText(task.angle)} heeft geen exacte waarde in de tabel of is niet gedefinieerd`)
    const expected = evaluateTrigExpression(task.expected)
    requireField(expected.kind === 'value', `${where}.expected`,
      'de verwachte waarde is geen geldige uitdrukking')
    const exactValue = evaluateTrigExpression(exact)
    requireField(exactValue.kind === 'value'
      && Math.abs(expected.value - exactValue.value) <= TRIG_TOLERANCE,
    `${where}.expected`, `stemt niet overeen met exactTrig(${task.angle}, '${task.asked}')`)
  } else {
    const choices = task.choices
    requireField(Array.isArray(choices) && choices.length >= 2 && choices.length <= 4,
      `${where}.choices`, 'verwacht twee tot vier antwoordkeuzes')
    choices.forEach((choice, index) => {
      requireField(typeof choice === 'string' && choice.trim(),
        `${where}.choices[${index}]`, 'tekst ontbreekt')
    })
    requireField(new Set(choices).size === choices.length, `${where}.choices`,
      'dubbele antwoordkeuze')
    requireField(Number.isInteger(task.answerIndex) && task.answerIndex >= 0
      && task.answerIndex < choices.length,
    `${where}.answerIndex`, 'verwijst niet naar een antwoordkeuze')
  }
}

// Contractregels voor het volledige lab: één tot zes opgaven met unieke id's.
export function checkTrigonometryLab(lab, where = 'lab') {
  requireField(lab && typeof lab === 'object' && !Array.isArray(lab), where,
    'verwacht een labobject')
  const tasks = lab.tasks
  requireField(Array.isArray(tasks) && tasks.length >= 1 && tasks.length <= 6,
    `${where}.tasks`, 'verwacht één tot zes opgaven')
  const ids = new Set()
  tasks.forEach((task, index) => {
    const path = `${where}.tasks[${index}]`
    checkTrigonometryTask(task, path)
    requireField(!ids.has(task.id), `${path}.id`, `dubbele waarde "${task.id}"`)
    ids.add(task.id)
  })
}
