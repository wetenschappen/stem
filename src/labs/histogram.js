// Pure wiskunde voor gegroepeerde numerieke gegevens en een histogram.
// Een klasse is een halfopen interval [ondergrens, bovengrens[: de ondergrens
// hoort erbij, de bovengrens niet.
// Geen Vue-imports: de lescontrole en Node-tests lezen dit bestand rechtstreeks in.
import { formatDecimal, tickStep } from './plot.js'

export function classWidth(item) {
  return item.upper - item.lower
}

export function classMidpoint(item) {
  return (item.lower + item.upper) / 2
}

// Nette y-as voor het histogram: de hoogste staaf past altijd, ook boven 10.
export function histogramAxis(maxFrequency) {
  const top = Number.isFinite(maxFrequency) && maxFrequency > 0 ? Math.ceil(maxFrequency) : 1
  const step = top <= 10 ? 1 : tickStep(0, top)
  const max = Math.ceil(top / step) * step
  const ticks = []
  for (let value = 0; value <= max + 1e-9; value += step) ticks.push(value)
  return { step, max, ticks }
}

// Vlaamse notatie met open haak rechts: [20, 30[
export function formatClass(item) {
  return `[${formatDecimal(item.lower)}, ${formatDecimal(item.upper)}[`
}

// Het nummer van de klasse waarin een waarde valt, of −1 buiten alle klassen.
// De ondergrens hoort erbij, de bovengrens niet: [lower, upper[.
export function classIndex(classes, value) {
  if (!Array.isArray(classes) || typeof value !== 'number' || !Number.isFinite(value)) return -1
  for (let index = 0; index < classes.length; index++) {
    const { lower, upper } = classes[index]
    if (value >= lower && value < upper) return index
  }
  return -1
}

// Absolute frequenties per klasse.
export function classFrequencies(classes, values) {
  const frequencies = (classes ?? []).map(() => 0)
  for (const value of values ?? []) {
    const index = classIndex(classes, value)
    if (index >= 0) frequencies[index]++
  }
  return frequencies
}

// Cumulatieve absolute frequenties: hoeveel metingen er tot en met die klasse zijn.
export function cumulativeFrequencies(frequencies) {
  let total = 0
  return (frequencies ?? []).map(frequency => {
    total += frequency
    return total
  })
}

// De modale klasse: de klasse met de grootste absolute frequentie.
export function modalClassIndex(frequencies) {
  let best = -1
  ;(frequencies ?? []).forEach((frequency, index) => {
    if (frequency > 0 && (best < 0 || frequency > frequencies[best])) best = index
  })
  return best
}

// Betekenis van een klasse in woorden, zoals in Nando 3 M16.
export function classMeaning(item) {
  return `minstens ${formatDecimal(item.lower)} en minder dan ${formatDecimal(item.upper)}`
}

// Aantal metingen kleiner dan een grens op basis van de klassen.
export function countBelow(classes, frequencies, boundary) {
  return (classes ?? []).reduce((total, item, index) => item.upper <= boundary ? total + frequencies[index] : total, 0)
}

// Aantal metingen van een grens tot en met een andere grens.
export function countBetween(classes, frequencies, from, to) {
  return countBelow(classes, frequencies, to) - countBelow(classes, frequencies, from)
}

// Feedback bij het plaatsen van een meting in een klasse. Een meting op een
// klassengrens krijgt een gerichte uitleg over de ondergrens en de bovengrens.
export function classChoiceFeedback(classes, value, chosenIndex) {
  const correctIndex = classIndex(classes, value)
  if (correctIndex < 0) return { kind: 'invalid', message: 'Deze meting valt buiten alle klassen.' }
  const correct = classes[correctIndex]
  const number = formatDecimal(value)
  if (chosenIndex === correctIndex) {
    return { kind: 'correct', message: `Juist: ${number} hoort bij ${formatClass(correct)}.` }
  }
  const chosen = classes[chosenIndex]
  if (!chosen) {
    return { kind: 'incorrect', message: `Nog niet. ${number} hoort bij ${formatClass(correct)}.` }
  }
  const boundary = value === chosen.upper && correctIndex === chosenIndex + 1
    ? `${number} is de bovengrens van ${formatClass(chosen)}: die bovengrens hoort er niet meer bij. `
    : ''
  return {
    kind: 'incorrect',
    message: `Nog niet. ${boundary}${number} hoort bij ${formatClass(correct)}: de ondergrens hoort erbij en de bovengrens niet.`,
  }
}

// Getal voor een vraag bij het histogram: een geheel, niet-negatief getal.
export function parseCountInput(input) {
  const raw = input === null || input === undefined ? '' : String(input)
  const text = raw.replace(/\u00a0/g, ' ').trim()
  if (!text) return { kind: 'empty', message: 'Typ een getal, bijvoorbeeld 4.' }
  if (!/^\d+$/.test(text)) return { kind: 'invalid', message: 'Typ een geheel getal zonder eenheid, bijvoorbeeld 4.' }
  return { kind: 'value', value: Number(text) }
}

export function checkCountInput(input, expected) {
  if (!Number.isSafeInteger(expected) || expected < 0) {
    return { kind: 'invalid', message: 'Het verwachte aantal is ongeldig.', expected: null }
  }
  const parsed = parseCountInput(input)
  if (parsed.kind !== 'value') return { ...parsed, expected }
  const correct = parsed.value === expected
  return {
    kind: correct ? 'correct' : 'incorrect',
    value: parsed.value,
    expected,
    message: correct ? 'Juist!' : 'Nog niet.',
  }
}

// Tekstalternatief voor de figuur.
export function histogramDescription(classes, frequencies, { xLabel = '', yLabel = 'frequentie' } = {}) {
  const parts = (classes ?? []).map((item, index) => `${formatClass(item)}: ${frequencies[index]}`)
  const horizontal = xLabel ? ` op de horizontale as: ${xLabel}` : ''
  return `Histogram${horizontal} met op de verticale as ${yLabel}. Frequentie per klasse: ${parts.join('; ')}.`
}
