// Rekenmodel voor een kleine reeks niet-gegroepeerde, numerieke gegevens.
// Bewaar de volgorde van de invoer: de index identificeert de meting die wijzigt.
import { formatDecimal } from './plot.js'

export const MAX_SAMPLE_SIZE = 8

export function describeSample(values) {
  const sorted = [...values].sort((a, b) => a - b)
  const count = sorted.length
  const sum = sorted.reduce((total, value) => total + value, 0)
  const middle = Math.floor(count / 2)
  const middleValues = !count ? [] : sorted.slice(count % 2 ? middle : middle - 1, middle + 1)
  const frequencies = new Map()
  for (const value of sorted) frequencies.set(value, (frequencies.get(value) ?? 0) + 1)
  return {
    sorted, count, sum, middleValues,
    mean: count ? sum / count : null,
    median: count ? middleValues.reduce((total, value) => total + value, 0) / middleValues.length : null,
    frequencies: [...frequencies].map(([value, frequency]) => ({ value, frequency })),
  }
}

export function dotPlotLayout(values, [min, max]) {
  const stacks = new Map()
  const points = values.map((value, index) => {
    const row = stacks.get(value) ?? 0
    stacks.set(value, row + 1)
    return { index, value, row, position: 100 * (value - min) / (max - min) }
  })
  const ticks = Array.from({ length: 5 }, (_, i) => ({
    value: min + i * (max - min) / 4,
    position: i * 25,
  }))
  const span = max - min
  // Op een korte geheeltallige as kan een leerling ook tussen twee labels
  // exact aflezen, zonder alle streepjes van cijfers te voorzien.
  const minorTicks = Number.isInteger(min) && span > 0 && span % 4 === 0 && span <= 24
    ? Array.from({ length: span - 1 }, (_, i) => i + 1)
      .filter(offset => offset % (span / 4) !== 0)
      .map(offset => 100 * offset / span)
    : []
  return { points, ticks, minorTicks, rows: Math.max(1, ...stacks.values()) }
}

export function formatStatistic(value) {
  if (value === null) return '—'
  const label = formatDecimal(value)
  const rounded = Number(label.replace(',', '.'))
  return Math.abs(value - rounded) < 1e-10 ? label : `≈ ${label}`
}

export function formatValueList(values) {
  const items = values.map(value => formatDecimal(value))
  if (items.length <= 1) return items.join('')
  return `${items.slice(0, -1).join(', ')} en ${items.at(-1)}`
}

// Toegankelijke omschrijving van de puntenstrook: as, schaal en alle
// meetwaarden, zonder het antwoord op een leesvraag al te formuleren.
export function dotPlotDescription(values, [min, max], axisLabel) {
  const sorted = [...values].sort((a, b) => a - b)
  const dots = sorted.length ? `De stippen staan op ${formatValueList(sorted)}.` : 'Er zijn geen stippen.'
  return `Puntenstrook: ${axisLabel}. De as loopt van ${formatDecimal(min)} tot ${formatDecimal(max)}. Elke stip is één meting; gelijke metingen staan boven elkaar. ${dots}`
}

// Eén meting wordt vervangen; de volgorde en het aantal metingen blijven.
export function statisticsChange(values, changeIndex, replacement) {
  const changed = values.map((value, index) => index === changeIndex ? replacement : value)
  return { values: changed, before: describeSample(values), after: describeSample(changed) }
}

// De laatste opgegeven vervangwaarde is de proefwaarde voor de voorspelling.
export function statisticsPrediction(values, changeIndex, alternatives) {
  const original = values[changeIndex]
  const target = alternatives.at(-1)
  const { before, after } = statisticsChange(values, changeIndex, target)
  const direction = target > original ? 'stijgt' : 'daalt'
  const plural = target > original ? 'stijgen' : 'dalen'
  const medianChanges = before.median !== after.median
  return {
    originalValue: original,
    targetValue: target,
    question: `Vervang ${formatDecimal(original)} door ${formatDecimal(target)}. Wat ${direction}?`,
    choices: [
      `Alleen het gemiddelde ${direction}.`,
      `Alleen de mediaan ${direction}.`,
      `Beide ${plural}.`,
      `Geen van beide ${direction}.`,
    ],
    answer: medianChanges ? 2 : 0,
  }
}

// Kort rekenverslag van één vervanging, met beide centrummaten en de ordening.
export function changeExplanation(values, changeIndex, replacement) {
  const { before, after } = statisticsChange(values, changeIndex, replacement)
  if (!after.count) return 'Er zijn geen metingen.'
  const mean = before.mean === after.mean
    ? `Gemiddelde blijft ${formatStatistic(after.mean)}`
    : `Gemiddelde ${formatStatistic(before.mean)} → ${formatStatistic(after.mean)}`
  const sum = before.sum === after.sum
    ? `som blijft ${formatDecimal(after.sum)}`
    : `som ${formatDecimal(before.sum)} → ${formatDecimal(after.sum)}`
  const median = before.median === after.median
    ? `Mediaan blijft ${formatStatistic(after.median)}`
    : `Mediaan ${formatStatistic(before.median)} → ${formatStatistic(after.median)}`
  const middle = after.count % 2 === 1
    ? `het middelste getal is ${formatStatistic(after.median)}`
    : `de twee middelste getallen zijn ${formatDecimal(after.middleValues[0])} en ${formatDecimal(after.middleValues[1])}`
  return `${mean} (${sum}, gedeeld door ${after.count}). ${median}: geordend ${formatValueList(after.sorted)}; ${middle}.`
}
