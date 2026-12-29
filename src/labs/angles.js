// Pure wiskunde voor hoeken rond één hoekpunt.
// Een figuur bestaat uit halfrechten, voorgesteld door hun richting in graden
// tegen de klok in vanaf de positieve x-as, en bogen tussen twee halfrechten.
// Geen Vue-imports: de lescontrole en Node-tests lezen dit bestand rechtstreeks in.
import { formatDecimal } from './plot.js'

// Richting terugbrengen tot [0, 360).
export function normalizeDegrees(value) {
  const wrapped = ((value % 360) + 360) % 360
  return wrapped === 0 ? 0 : wrapped
}

// Grootte van de hoek tegen de klok in van `from` naar `to`.
// Geeft 0 wanneer beide halfrechten samenvallen.
export function angleSpan(from, to) {
  return normalizeDegrees(to - from)
}

// Benamingen uit Nando 1 M2 (nulhoek tot volle hoek; daarboven inspringend).
export function angleType(degrees) {
  if (typeof degrees !== 'number' || !Number.isFinite(degrees) || degrees < 0 || degrees > 360) return null
  if (degrees === 0) return { id: 'zero', name: 'nulhoek' }
  if (degrees < 90) return { id: 'acute', name: 'scherpe hoek' }
  if (degrees === 90) return { id: 'right', name: 'rechte hoek' }
  if (degrees < 180) return { id: 'obtuse', name: 'stompe hoek' }
  if (degrees === 180) return { id: 'straight', name: 'gestrekte hoek' }
  if (degrees < 360) return { id: 'reflex', name: 'inspringende hoek' }
  return { id: 'full', name: 'volle hoek' }
}

// Weergave met het typografische minteken en een Nederlandse komma: 48°, 32,5°.
export function formatAngle(degrees) {
  if (typeof degrees !== 'number' || !Number.isFinite(degrees)) return ''
  return `${formatDecimal(degrees)}°`
}

// Leest het aantal graden uit een label zoals "48°" of "1 = 48°".
// Geeft null bij een label zonder graden (bijvoorbeeld "?" of "α").
export function labelDegrees(label) {
  const match = /(-?\d+(?:[.,]\d+)?)\s*°\s*$/.exec(String(label ?? ''))
  return match ? Number(match[1].replace(',', '.')) : null
}

function arcsOverlap(a, b) {
  const eps = 1e-9
  for (const shift of [-360, 0, 360]) {
    const start = b.start + shift
    const end = start + b.span
    if (a.start < end - eps && start < a.start + a.span - eps) return true
  }
  return false
}

// Bepaalt per boog de ligging en de laag: gewone aangrenzende bogen staan
// op dezelfde straal; een boog die een andere omsluit (zoals de volledige hoek
// boven de halve hoeken) wijkt uit naar een ruimere straal.
export function arcLayout(rays, arcs) {
  const items = arcs.map((arc, index) => ({
    index,
    start: normalizeDegrees(rays[arc.from]),
    span: angleSpan(rays[arc.from], rays[arc.to]),
    level: 0,
  }))
  const placed = []
  const order = [...items].sort((a, b) => a.span - b.span || a.index - b.index)
  for (const item of order) {
    let level = 0
    while (placed.some(other => other.level === level && arcsOverlap(other, item))) level++
    item.level = level
    placed.push(item)
  }
  return items.map(item => ({
    ...arcs[item.index],
    start: item.start,
    span: item.span,
    level: item.level,
    mid: normalizeDegrees(item.start + item.span / 2),
  }))
}

const ANGLE_EXAMPLE = 'Typ een hoek in graden, bijvoorbeeld 48°.'

// Parseert de getypte hoek: een getal met komma of punt, optioneel met ° of
// "graden". Geeft een korte Nederlandse melding bij lege of ongeldige invoer.
export function parseAngleInput(input) {
  const raw = input === null || input === undefined ? '' : String(input)
  const text = raw.replace(/\u00a0/g, ' ').replace(/[\u2212\u2013]/g, '-').trim()
  if (!text) return { kind: 'empty', message: ANGLE_EXAMPLE }
  const match = /^([+-]?\d+(?:[.,]\d+)?)\s*(?:°|graden)?$/i.exec(text)
  if (!match) return { kind: 'invalid', message: 'Typ alleen een getal in graden, bijvoorbeeld 48°.' }
  const value = Number(match[1].replace(',', '.'))
  if (!Number.isFinite(value)) return { kind: 'invalid', message: ANGLE_EXAMPLE }
  if (value < 0 || value > 360) return { kind: 'invalid', message: 'Een hoek ligt tussen 0° en 360°.' }
  return { kind: 'value', value }
}

// Vergelijkt de getypte hoek met de verwachte waarde in graden.
export function checkAngleInput(input, expected) {
  if (typeof expected !== 'number' || !Number.isFinite(expected)) {
    return { kind: 'invalid', message: 'De verwachte hoek is ongeldig.', expected: null }
  }
  const parsed = parseAngleInput(input)
  if (parsed.kind !== 'value') return { ...parsed, expected }
  const correct = Math.abs(parsed.value - expected) < 1e-9
  return {
    kind: correct ? 'correct' : 'incorrect',
    value: parsed.value,
    expected,
    message: correct ? 'Juist!' : 'Nog niet.',
  }
}
