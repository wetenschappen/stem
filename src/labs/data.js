// Pure wiskunde voor het data-lab: frequentietabellen, centrum- en
// spreidingsmaten, cumulatieve frequenties, correlatie, de kleinste-kwadraten-
// rechte en de figuren van DataFigure.vue.
// Geen Vue-imports en geen eval: de lescontrole en Node-tests lezen dit bestand
// rechtstreeks in. Getallen worden exact gecontroleerd via arithmetic.js.
import { checkArithmeticInput, evaluateArithmetic } from './arithmetic.js'
import { axisTicks, formatDecimal, tickStep } from './plot.js'

export const DATA_FIGURE_TYPES = ['table', 'bar', 'pie', 'line', 'dotplot', 'boxplot', 'ogive', 'scatter']

function isFiniteNumber(value) {
  return typeof value === 'number' && Number.isFinite(value)
}

// Alleen eindige getallen tellen als waarneming. Ongeldige invoer levert een
// lege lijst op, zodat alle berekeningen voorspelbaar NaN of leeg teruggeven.
export function finiteValues(values) {
  if (!Array.isArray(values)) return []
  return values.filter(isFiniteNumber)
}

// Unieke waarden met absolute frequentie en relatieve frequentie (deel van n).
export function frequencyTable(values) {
  const items = finiteValues(values)
  if (!items.length) return []
  const counts = new Map()
  for (const value of items) counts.set(value, (counts.get(value) ?? 0) + 1)
  return [...counts.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([value, frequency]) => ({ value, frequency, relative: frequency / items.length }))
}

// Rekenkundig gemiddelde. Lege lijst geeft NaN.
export function mean(values) {
  const items = finiteValues(values)
  if (!items.length) return Number.NaN
  return items.reduce((sum, value) => sum + value, 0) / items.length
}

// Mediaan: middelste waarde na het ordenen, of het gemiddelde van de twee
// middelste waarden bij een even aantal. Lege lijst geeft NaN.
export function median(values) {
  const items = finiteValues(values).sort((a, b) => a - b)
  const count = items.length
  if (!count) return Number.NaN
  const middle = Math.floor(count / 2)
  return count % 2 === 1 ? items[middle] : (items[middle - 1] + items[middle]) / 2
}

// Alle modale waarden (hoogste frequentie), in stijgende volgorde.
// Lege lijst geeft []; komen alle waarden even vaak voor, dan staan ze allemaal
// in de lijst.
export function modes(values) {
  const table = frequencyTable(values)
  if (!table.length) return []
  const highest = Math.max(...table.map(row => row.frequency))
  return table.filter(row => row.frequency === highest).map(row => row.value)
}

// Variatiebreedte: grootste waarde min kleinste waarde. Lege lijst geeft NaN.
export function rangeOf(values) {
  const items = finiteValues(values)
  if (!items.length) return Number.NaN
  return Math.max(...items) - Math.min(...items)
}

// Kwartielen met de afspraak van dit lab:
// - sorteer de waarden;
// - de onderste helft is sorted.slice(0, Math.floor(n / 2));
// - de bovenste helft is sorted.slice(Math.ceil(n / 2));
// - q1 = median(onderste helft), q3 = median(bovenste helft);
// - de mediaan is median van alle waarden en iqr = q3 − q1.
// Bij n = 1 zijn q1, q3 en iqr NaN; bij n = 2 is q1 de kleinste en q3 de grootste.
export function quartiles(values) {
  const sorted = finiteValues(values).sort((a, b) => a - b)
  const count = sorted.length
  if (!count) return { q1: Number.NaN, median: Number.NaN, q3: Number.NaN, iqr: Number.NaN }
  const lower = sorted.slice(0, Math.floor(count / 2))
  const upper = sorted.slice(Math.ceil(count / 2))
  const q1 = median(lower)
  const middle = median(sorted)
  const q3 = median(upper)
  return { q1, median: middle, q3, iqr: q3 - q1 }
}

// Populatievariantie: het gemiddelde van de gekwadrateerde afwijkingen.
// De som wordt gedeeld door N (het aantal waarden), niet door N − 1.
export function variancePopulation(values) {
  const items = finiteValues(values)
  if (!items.length) return Number.NaN
  const average = mean(items)
  const total = items.reduce((sum, value) => sum + (value - average) ** 2, 0)
  return total / items.length
}

// Populatiestandaardafwijking: de vierkantswortel van de populatievariantie.
export function standardDeviationPopulation(values) {
  return Math.sqrt(variancePopulation(values))
}

// Cumulatieve frequenties per klasse: telkens de bovengrens en het aantal
// waarnemingen tot en met die klasse.
export function cumulativeFrequencies(classes) {
  if (!Array.isArray(classes)) return []
  let total = 0
  const points = []
  for (const item of classes) {
    if (!item || typeof item !== 'object' || !isFiniteNumber(item.upper)) continue
    const frequency = isFiniteNumber(item.frequency) ? item.frequency : 0
    total += frequency
    points.push({ upper: item.upper, cumulative: total })
  }
  return points
}

export function finitePoints(points) {
  if (!Array.isArray(points)) return []
  return points
    .filter(point => Array.isArray(point) && point.length >= 2 && isFiniteNumber(point[0]) && isFiniteNumber(point[1]))
    .map(([x, y]) => [x, y])
}

// Pearson-correlatiecoëfficiënt r. Geeft 0 als de noemer 0 is (minder dan twee
// verschillende punten of alle x- of y-waarden gelijk).
export function pearsonCorrelation(points) {
  const items = finitePoints(points)
  if (!items.length) return 0
  const xMean = mean(items.map(point => point[0]))
  const yMean = mean(items.map(point => point[1]))
  let sxy = 0
  let sxx = 0
  let syy = 0
  for (const [x, y] of items) {
    const dx = x - xMean
    const dy = y - yMean
    sxy += dx * dy
    sxx += dx * dx
    syy += dy * dy
  }
  const denominator = Math.sqrt(sxx * syy)
  if (!(denominator > 0)) return 0
  return sxy / denominator
}

// Rechte van de kleinste kwadraten y = a x + b. Geeft NaN als de rechte niet
// bepaald is: minder dan twee geldige punten of alle x-waarden gelijk (Sxx = 0).
export function leastSquares(points) {
  const items = finitePoints(points)
  if (items.length < 2) return { a: Number.NaN, b: Number.NaN }
  const xMean = mean(items.map(point => point[0]))
  const yMean = mean(items.map(point => point[1]))
  let sxy = 0
  let sxx = 0
  for (const [x, y] of items) {
    const dx = x - xMean
    sxy += dx * (y - yMean)
    sxx += dx * dx
  }
  if (!(sxx > 0)) return { a: Number.NaN, b: Number.NaN }
  const a = sxy / sxx
  return { a, b: yMean - a * xMean }
}

function emptyNumberInput(input) {
  const raw = input === null || input === undefined ? '' : String(input)
  return raw.replace(/\u00a0/g, ' ').trim() === ''
}

function parsePlainNumber(value) {
  if (isFiniteNumber(value)) return value
  const raw = value === null || value === undefined ? '' : String(value)
  const text = raw.replace(/\u00a0/g, ' ').replace(/\u2212/g, '-').trim()
  if (!text || !/^[+-]?\d+(?:[.,]\d+)?$/.test(text)) return null
  const number = Number(text.replace(',', '.'))
  return Number.isFinite(number) ? number : null
}

// Controle van een getypt getal.
// - Zonder tolerance: exact via checkArithmeticInput (breuken en uitdrukkingen
//   zoals 45/6 of 47 - 12 mogen).
// - Met tolerance: invoer en verwachting worden als getal met komma of punt
//   geparseerd en vergeleken met |waarde − verwacht| ≤ tolerance.
// Een kleine marge van 1e-9 vangt de binaire afronding van kommagetallen op.
export function checkNumberInput(input, expected, tolerance) {
  if (tolerance === undefined || tolerance === null) {
    const result = checkArithmeticInput(input, expected)
    if (result.kind === 'correct') return { kind: 'correct', message: 'Juist!' }
    if (result.kind === 'incorrect') return { kind: 'incorrect', message: 'Niet juist.' }
    if (result.kind === 'division-by-zero') return { kind: 'division-by-zero', message: 'Delen door nul kan niet.' }
    return { kind: result.kind === 'empty' ? 'empty' : 'invalid', message: 'Typ een getal.' }
  }
  if (!isFiniteNumber(tolerance) || tolerance < 0) {
    return { kind: 'invalid', message: 'De tolerantie is ongeldig.', expected: null }
  }
  const expectedValue = parsePlainNumber(expected)
  if (expectedValue === null) {
    return { kind: 'invalid', message: 'De verwachte waarde is ongeldig.', expected: null }
  }
  if (emptyNumberInput(input)) {
    return { kind: 'empty', message: 'Typ een getal.', expected: expectedValue }
  }
  const value = parsePlainNumber(input)
  if (value === null) {
    return { kind: 'invalid', message: 'Typ een getal.', expected: expectedValue }
  }
  const correct = Math.abs(value - expectedValue) <= tolerance + 1e-9
  return {
    kind: correct ? 'correct' : 'incorrect',
    message: correct ? 'Juist!' : 'Niet juist.',
    value,
    expected: expectedValue,
  }
}

// Controle van een gekozen antwoord (index in de lijst van keuzes).
export function checkChoice(selected, answerIndex) {
  if (selected === null || selected === undefined || selected === '') {
    return { kind: 'empty', message: 'Kies een antwoord.' }
  }
  if (!Number.isInteger(selected) || !Number.isInteger(answerIndex)) {
    return { kind: 'invalid', message: 'Kies een antwoord.' }
  }
  const correct = selected === answerIndex
  return {
    kind: correct ? 'correct' : 'incorrect',
    message: correct ? 'Juist!' : 'Niet juist.',
    expected: answerIndex,
  }
}

// Vijfgrenzen van een boxplot: min, Q1, mediaan, Q3, max en IQR.
export function boxplotSummary(values) {
  const items = finiteValues(values)
  if (!items.length) {
    return {
      min: Number.NaN, q1: Number.NaN, median: Number.NaN,
      q3: Number.NaN, max: Number.NaN, iqr: Number.NaN,
    }
  }
  const sorted = [...items].sort((a, b) => a - b)
  const { q1, median: middle, q3, iqr } = quartiles(sorted)
  return { min: sorted[0], q1, median: middle, q3, max: sorted.at(-1), iqr }
}

// Sectoren van een cirkeldiagram, beginnend bovenaan (−90°) en met de klok mee.
// De hoeken zijn in graden; de som is 360° als de som van de waarden > 0 is.
export function pieSectors(values) {
  const items = finiteValues(values)
  const amounts = items.map(value => Math.max(0, value))
  const total = amounts.reduce((sum, value) => sum + value, 0)
  let angle = -90
  return amounts.map((value, index) => {
    const fraction = total > 0 ? value / total : 0
    const startAngle = angle
    const endAngle = angle + fraction * 360
    angle = endAngle
    return {
      index,
      value,
      fraction,
      percent: fraction * 100,
      startAngle,
      endAngle,
    }
  })
}

// Nette bovengrens voor de y-as van een staafdiagram: boven de grootste waarde.
function niceUpperBound(max) {
  if (!isFiniteNumber(max) || max <= 0) return 1
  const step = tickStep(0, max * 1.1)
  if (!(step > 0)) return max + 1
  const top = Math.ceil(max / step) * step
  return Number((top > max ? top : top + step).toPrecision(12))
}

// Schaal van een staafdiagram: de baseline is 0 tenzij opgegeven; een baseline
// groter dan 0 en kleiner dan alle waarden geeft een afgeknotte y-as.
export function barAxis(figure) {
  const values = finiteValues(figure?.values)
  const baseline = isFiniteNumber(figure?.baseline) ? figure.baseline : 0
  const maxValue = values.length ? Math.max(...values) : baseline + 1
  const yMax = isFiniteNumber(figure?.yMax) && figure.yMax > maxValue
    ? figure.yMax
    : niceUpperBound(maxValue)
  const step = tickStep(baseline, yMax)
  return { baseline, yMax, step, ticks: axisTicks(baseline, yMax, step) }
}

// Nette as met ronde grenzen en tussenstappen voor lijndiagram, boxplot,
// puntenstrook en spreidingsdiagram.
export function axisDomain(values, { includeZero = false } = {}) {
  const items = finiteValues(values)
  if (!items.length) return { min: 0, max: 1, step: 1, ticks: [0, 1] }
  let low = Math.min(...items)
  let high = Math.max(...items)
  if (includeZero) {
    low = Math.min(low, 0)
    high = Math.max(high, 0)
  }
  if (low === high) {
    low -= 1
    high += 1
  }
  const rawStep = tickStep(low, high)
  // Bij kleine gehele bereiken blijft de stap een geheel getal, zodat de as
  // 0, 1, 2, … toont in plaats van 0; 0,2; 0,4; …
  const step = Number.isInteger(low) && Number.isInteger(high) && high - low <= 20
    ? Math.max(1, rawStep)
    : rawStep
  const min = Number((Math.floor(low / step) * step).toPrecision(12))
  const max = Number((Math.ceil(high / step) * step).toPrecision(12))
  return { min, max, step, ticks: axisTicks(min, max, step) }
}

// Het stuk van de rechte y = a x + b dat binnen het zichtbare venster ligt.
export function clipTrendLine(line, xRange, yRange) {
  const a = line?.a
  const b = line?.b
  if (!isFiniteNumber(a) || !isFiniteNumber(b)) return null
  if (!Array.isArray(xRange) || !Array.isArray(yRange)) return null
  const [xMin, xMax] = xRange
  const [yMin, yMax] = yRange
  if (![xMin, xMax, yMin, yMax].every(isFiniteNumber) || xMin >= xMax || yMin >= yMax) return null
  let low = xMin
  let high = xMax
  if (Math.abs(a) < 1e-12) {
    if (b < yMin || b > yMax) return null
  } else {
    const x1 = (yMin - b) / a
    const x2 = (yMax - b) / a
    low = Math.max(xMin, Math.min(x1, x2))
    high = Math.min(xMax, Math.max(x1, x2))
    if (low > high) return null
  }
  return { from: [low, a * low + b], to: [high, a * high + b] }
}

function figureTitle(figure) {
  return typeof figure?.title === 'string' && figure.title.trim() ? ` (${figure.title.trim()})` : ''
}

function numberText(value) {
  return formatDecimal(value)
}

// Tekstalternatief voor een figuur (gebruikt als aria-label van de SVG).
export function figureDescription(figure) {
  if (!figure || typeof figure !== 'object') return 'Geen figuur beschikbaar.'
  const title = figureTitle(figure)
  const values = finiteValues(figure.values)
  switch (figure.type) {
    case 'table': {
      const headers = Array.isArray(figure.headers) ? figure.headers : []
      const rows = Array.isArray(figure.rows) ? figure.rows : []
      return `Tabel${title} met kolommen ${headers.join(', ')} en ${rows.length} rijen: ${rows.map(row => row.join(' | ')).join('; ')}.`
    }
    case 'bar': {
      const categories = Array.isArray(figure.categories) ? figure.categories : []
      const { baseline, yMax } = barAxis(figure)
      const unit = typeof figure.unit === 'string' && figure.unit.trim() ? ` (${figure.unit.trim()})` : ''
      const parts = categories.map((category, index) => `${category}: ${numberText(values[index] ?? 0)}`)
      return `Staafdiagram${title} met categorieën ${categories.join(', ')}. Waarden: ${parts.join('; ')}. De verticale as loopt van ${numberText(baseline)} tot ${numberText(yMax)}${unit}.`
    }
    case 'pie': {
      const categories = Array.isArray(figure.categories) ? figure.categories : []
      const slices = pieSectors(values)
      const parts = categories.map((category, index) => {
        const slice = slices[index]
        if (!slice) return category
        const percent = figure.showPercentages ? ` (${formatDecimal(slice.percent, 1)} %)` : ''
        return `${category}: ${numberText(slice.value)}${percent}`
      })
      return `Cirkeldiagram${title}: ${parts.join('; ')}.`
    }
    case 'line': {
      const labels = Array.isArray(figure.labels) ? figure.labels : []
      const unit = typeof figure.unit === 'string' && figure.unit.trim() ? ` ${figure.unit.trim()}` : ''
      const parts = labels.map((label, index) => `${label}: ${numberText(values[index] ?? 0)}${unit}`)
      return `Lijndiagram${title}: ${parts.join('; ')}.`
    }
    case 'dotplot': {
      const sorted = [...values].sort((a, b) => a - b)
      const axis = typeof figure.axisLabel === 'string' ? figure.axisLabel : ''
      return `Puntenstrook${title} met ${sorted.length} waarnemingen op de as "${axis}": ${sorted.map(numberText).join('; ')}.`
    }
    case 'boxplot': {
      const summary = boxplotSummary(values)
      const unit = typeof figure.unit === 'string' && figure.unit.trim() ? ` (${figure.unit.trim()})` : ''
      return `Boxplot${title} met minimum ${numberText(summary.min)}, eerste kwartiel ${numberText(summary.q1)}, mediaan ${numberText(summary.median)}, derde kwartiel ${numberText(summary.q3)} en maximum ${numberText(summary.max)}${unit}.`
    }
    case 'ogive': {
      const points = cumulativeFrequencies(figure.classes)
      const x = typeof figure.xLabel === 'string' && figure.xLabel.trim() ? figure.xLabel.trim() : 'x'
      const y = typeof figure.yLabel === 'string' && figure.yLabel.trim() ? figure.yLabel.trim() : 'cumulatieve frequentie'
      const parts = points.map(point => `${numberText(point.upper)} → ${numberText(point.cumulative)}`)
      return `Cumulatieve frequentiekromme${title}: ${x} en ${y}. Punten: ${parts.join('; ')}.`
    }
    case 'scatter': {
      const points = finitePoints(figure.points)
      const xLabel = typeof figure.xLabel === 'string' ? figure.xLabel : 'x'
      const yLabel = typeof figure.yLabel === 'string' ? figure.yLabel : 'y'
      const parts = points.map(([x, y]) => `(${numberText(x)}; ${numberText(y)})`)
      const line = figure.trendLine ? ' De trendlijn is getekend.' : ''
      return `Spreidingsdiagram${title} met ${points.length} punten (${xLabel}; ${yLabel}): ${parts.join('; ')}.${line}`
    }
    default:
      return 'Onbekende figuur.'
  }
}

function requireData(condition, field, reason) {
  if (!condition) throw new Error(`${field}: ${reason}`)
}

function requireDataText(value, field) {
  requireData(typeof value === 'string' && value.trim().length > 0, field, 'tekst ontbreekt')
}

function requireList(value, field, min, max, reason) {
  requireData(Array.isArray(value) && value.length >= min && value.length <= max, field, reason)
  return value
}

// Controle van één figuur volgens de regels van het data-lab.
export function validateDataFigure(figure, where = 'figuur') {
  requireData(figure && typeof figure === 'object' && !Array.isArray(figure), where, 'verwacht een figuur')
  requireData(DATA_FIGURE_TYPES.includes(figure.type), `${where}.type`, `onbekend figuurtype "${figure?.type}"`)
  if (figure.title !== undefined) requireDataText(figure.title, `${where}.title`)

  if (figure.type === 'table') {
    const headers = requireList(figure.headers, `${where}.headers`, 1, 6, 'verwacht één tot zes koppen')
    headers.forEach((header, i) => requireDataText(header, `${where}.headers[${i}]`))
    const rows = requireList(figure.rows, `${where}.rows`, 1, 12, 'verwacht één tot twaalf rijen')
    rows.forEach((row, r) => {
      requireData(Array.isArray(row) && row.length === headers.length, `${where}.rows[${r}]`,
        'verwacht evenveel cellen als koppen')
      row.forEach((cell, c) => {
        const ok = (typeof cell === 'string' && cell.trim().length > 0) || isFiniteNumber(cell)
        requireData(ok, `${where}.rows[${r}][${c}]`, 'verwacht tekst of een getal')
      })
    })
    if (figure.caption !== undefined) requireDataText(figure.caption, `${where}.caption`)
    return
  }

  if (figure.type === 'bar') {
    const categories = requireList(figure.categories, `${where}.categories`, 1, 10, 'verwacht één tot tien categorieën')
    categories.forEach((category, i) => requireDataText(category, `${where}.categories[${i}]`))
    requireData(Array.isArray(figure.values) && figure.values.length === categories.length,
      `${where}.values`, 'verwacht één getal per categorie')
    figure.values.forEach((value, i) => {
      requireData(isFiniteNumber(value) && value >= 0, `${where}.values[${i}]`,
        'verwacht een getal groter dan of gelijk aan 0')
    })
    const baseline = figure.baseline ?? 0
    requireData(isFiniteNumber(baseline) && baseline >= 0, `${where}.baseline`,
      'verwacht een getal groter dan of gelijk aan 0')
    const maxValue = Math.max(...figure.values)
    requireData(baseline < maxValue, `${where}.baseline`,
      'de baseline moet kleiner zijn dan de grootste waarde')
    if (figure.yMax !== undefined) {
      requireData(isFiniteNumber(figure.yMax) && figure.yMax > maxValue, `${where}.yMax`,
        'verwacht een getal groter dan de grootste waarde')
    }
    if (figure.unit !== undefined) requireData(typeof figure.unit === 'string', `${where}.unit`, 'verwacht tekst')
    return
  }

  if (figure.type === 'pie') {
    const categories = requireList(figure.categories, `${where}.categories`, 1, 10, 'verwacht één tot tien categorieën')
    categories.forEach((category, i) => requireDataText(category, `${where}.categories[${i}]`))
    requireData(Array.isArray(figure.values) && figure.values.length === categories.length,
      `${where}.values`, 'verwacht één getal per categorie')
    figure.values.forEach((value, i) => {
      requireData(isFiniteNumber(value) && value > 0, `${where}.values[${i}]`,
        'verwacht een getal groter dan 0')
    })
    if (figure.showPercentages !== undefined) {
      requireData(typeof figure.showPercentages === 'boolean', `${where}.showPercentages`, 'verwacht een boolean')
    }
    return
  }

  if (figure.type === 'line') {
    const labels = requireList(figure.labels, `${where}.labels`, 1, 10, 'verwacht één tot tien labels')
    labels.forEach((label, i) => requireDataText(label, `${where}.labels[${i}]`))
    requireData(Array.isArray(figure.values) && figure.values.length === labels.length,
      `${where}.values`, 'verwacht één getal per label')
    figure.values.forEach((value, i) => requireData(isFiniteNumber(value), `${where}.values[${i}]`, 'verwacht een getal'))
    if (figure.unit !== undefined) requireData(typeof figure.unit === 'string', `${where}.unit`, 'verwacht tekst')
    return
  }

  if (figure.type === 'dotplot') {
    const values = requireList(figure.values, `${where}.values`, 2, 12, 'verwacht twee tot twaalf getallen')
    values.forEach((value, i) => requireData(isFiniteNumber(value), `${where}.values[${i}]`, 'verwacht een getal'))
    requireDataText(figure.axisLabel, `${where}.axisLabel`)
    return
  }

  if (figure.type === 'boxplot') {
    const values = requireList(figure.values, `${where}.values`, 3, 12, 'verwacht drie tot twaalf getallen')
    values.forEach((value, i) => requireData(isFiniteNumber(value), `${where}.values[${i}]`, 'verwacht een getal'))
    if (figure.unit !== undefined) requireData(typeof figure.unit === 'string', `${where}.unit`, 'verwacht tekst')
    return
  }

  if (figure.type === 'ogive') {
    const classes = requireList(figure.classes, `${where}.classes`, 2, 6, 'verwacht twee tot zes klassen')
    classes.forEach((item, i) => {
      const path = `${where}.classes[${i}]`
      requireData(item && typeof item === 'object' && !Array.isArray(item), path, 'verwacht een klasseobject')
      requireData(isFiniteNumber(item.lower), `${path}.lower`, 'verwacht een getal')
      requireData(isFiniteNumber(item.upper), `${path}.upper`, 'verwacht een getal')
      requireData(item.lower < item.upper, `${path}.upper`, 'verwacht lower < upper')
      requireData(isFiniteNumber(item.frequency) && item.frequency >= 0, `${path}.frequency`,
        'verwacht een getal groter dan of gelijk aan 0')
    })
    for (const key of ['xLabel', 'yLabel']) {
      if (figure[key] !== undefined) requireDataText(figure[key], `${where}.${key}`)
    }
    return
  }

  if (figure.type === 'scatter') {
    const points = requireList(figure.points, `${where}.points`, 3, 20, 'verwacht drie tot twintig punten')
    points.forEach((point, i) => {
      requireData(Array.isArray(point) && point.length === 2
        && isFiniteNumber(point[0]) && isFiniteNumber(point[1]),
      `${where}.points[${i}]`, 'verwacht een punt [x, y] met twee getallen')
    })
    requireDataText(figure.xLabel, `${where}.xLabel`)
    requireDataText(figure.yLabel, `${where}.yLabel`)
    if (figure.trendLine !== undefined) {
      requireData(typeof figure.trendLine === 'boolean', `${where}.trendLine`, 'verwacht een boolean')
    }
    for (const key of ['xRange', 'yRange']) {
      if (figure[key] === undefined) continue
      const range = figure[key]
      requireData(Array.isArray(range) && range.length === 2
        && isFiniteNumber(range[0]) && isFiniteNumber(range[1]) && range[0] < range[1],
      `${where}.${key}`, 'verwacht [minimum, maximum] met minimum < maximum')
    }
    return
  }
}

// Volledige controle van de labconfiguratie van het data-lab. De hoofdagent kan
// deze functie ook vanuit scripts/lesson-contract.mjs aanroepen.
export function validateDataLab(lab, where = 'lab') {
  requireData(lab && typeof lab === 'object' && !Array.isArray(lab), where, 'verwacht een labobject')
  const tasks = requireList(lab.tasks, `${where}.tasks`, 1, 6, 'verwacht één tot zes opgaven')
  const ids = new Set()
  tasks.forEach((task, index) => {
    const path = `${where}.tasks[${index}]`
    requireData(task && typeof task === 'object' && !Array.isArray(task), path, 'verwacht een opgaveobject')
    requireDataText(task.id, `${path}.id`)
    requireData(!ids.has(task.id), `${path}.id`, `dubbele waarde "${task.id}"`)
    ids.add(task.id)
    requireData(task.kind === 'number' || task.kind === 'choice', `${path}.kind`, 'verwacht number of choice')
    requireDataText(task.prompt, `${path}.prompt`)
    requireDataText(task.explanation, `${path}.explanation`)
    if (task.hint !== undefined) requireDataText(task.hint, `${path}.hint`)
    requireData(task.figure !== undefined && task.figure !== null, `${path}.figure`, 'figuur ontbreekt')
    validateDataFigure(task.figure, `${path}.figure`)

    if (task.kind === 'number') {
      requireData(task.expected !== undefined && task.expected !== null
        && String(task.expected).trim().length > 0, `${path}.expected`, 'tekst ontbreekt')
      const evaluated = evaluateArithmetic(String(task.expected))
      requireData(evaluated.kind === 'value', `${path}.expected`,
        `ongeldige uitdrukking (${evaluated.message ?? evaluated.kind})`)
      if (task.tolerance !== undefined) {
        requireData(isFiniteNumber(task.tolerance) && task.tolerance >= 0, `${path}.tolerance`,
          'verwacht een getal groter dan of gelijk aan 0')
      }
      if (task.unit !== undefined) requireData(typeof task.unit === 'string', `${path}.unit`, 'verwacht tekst')
    } else {
      const choices = requireList(task.choices, `${path}.choices`, 2, 4, 'verwacht twee tot vier keuzes')
      choices.forEach((choice, i) => requireDataText(choice, `${path}.choices[${i}]`))
      requireData(new Set(choices).size === choices.length, `${path}.choices`, 'dubbele keuze')
      requireData(Number.isInteger(task.answerIndex) && task.answerIndex >= 0
        && task.answerIndex < choices.length, `${path}.answerIndex`, 'verwijst niet naar een keuze')
    }
  })
  return true
}
