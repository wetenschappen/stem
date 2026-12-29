import { cardKinds } from '../src/abc/card-kinds.js'
import { isHalfVolume } from '../src/abc/gas-volume.js'
import { classes, subjects } from '../src/data/catalog.js'
import { parseMathText } from '../src/guided/math.js'
import { labTypeIds } from '../src/labs/kinds.js'
import { linearZeroInfo } from '../src/labs/linear-function.js'
import { MAX_SAMPLE_SIZE } from '../src/labs/statistics.js'
import { insideGrid, pointInTriangle, signedDoubleArea, transformPoint } from '../src/labs/transformations.js'
import { equationRun } from '../src/labs/equations.js'
import { lineParts, linearSystemSliderRange, linearSystemSolution, sameLine, solutionInWindow } from '../src/labs/linear-system.js'
import { evaluateArithmetic } from '../src/labs/arithmetic.js'
import { angleSpan, labelDegrees } from '../src/labs/angles.js'
import { classFrequencies, classIndex, classWidth } from '../src/labs/histogram.js'
import { sameInterval } from '../src/labs/intervals.js'
import { checkGraphLab } from '../src/labs/graph.js'
import { checkTrigonometryLab } from '../src/labs/trigonometry.js'
import { checkAlgebraLab } from '../src/labs/algebra.js'
import { setsLabProblems } from '../src/labs/sets.js'
import { validateDataLab } from '../src/labs/data.js'
import { checkVectorLab } from '../src/labs/vector.js'
import { checkLogicLab } from '../src/labs/logic.js'
import { checkGeometryLab } from '../src/labs/geometry.js'

// Deze controles draaien uitsluitend in Node. De locatie gaat mee tot in de foutmelding.
function requireField(condition, field, reason) {
  if (!condition) throw new Error(`${field}: ${reason}`)
}

function text(value, field) {
  requireField(typeof value === 'string' && value.trim(), field, 'tekst ontbreekt')
}

function fields(value, where, keys) {
  for (const key of keys) text(value?.[key], `${where}.${key}`)
}

function list(value, field, min = 1) {
  requireField(Array.isArray(value) && value.length >= min, field, `verwacht een lijst met minstens ${min} element(en)`)
  return value
}

function texts(value, field, min) {
  list(value, field, min).forEach((item, index) => text(item, `${field}[${index}]`))
}

function unique(seen, value, field) {
  text(value, field)
  requireField(!seen.has(value), field, `dubbele waarde "${value}"`)
  seen.add(value)
}

function checkMath(value, field) {
  if (typeof value === 'string') {
    try { parseMathText(value) } catch (error) {
      throw new Error(`${field}: ongeldige formule: ${error.message}`, { cause: error })
    }
  } else if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) checkMath(child, `${field}.${key}`)
  }
}

function checkLink(link, key, where) {
  text(link?.label, `${where}.label`)
  const url = link[key]
  requireField(typeof url === 'string' && /^https:\/\/\S+$/.test(url) && URL.canParse(url),
    `${where}.${key}`, 'verwacht een geldige https-URL')
}

function checkChoices(item, key, where) {
  texts(item.options, `${where}.options`, 2)
  requireField(new Set(item.options).size === item.options.length, `${where}.options`, 'dubbele antwoordkeuze')
  const index = item[key]
  requireField(Number.isInteger(index) && index >= 0 && index < item.options.length,
    `${where}.${key}`, `verwacht een antwoordindex van 0 tot ${item.options.length - 1}`)
}

function number(value, field) {
  requireField(typeof value === 'number' && Number.isFinite(value), field, 'verwacht een getal')
}

function checkSpan(value, field, [min, max] = [-1000, 1000]) {
  requireField(Array.isArray(value) && value.length === 2 && value.every(item => typeof item === 'number' && Number.isFinite(item))
    && value[0] < value[1], field, 'verwacht [minimum, maximum] met minimum < maximum')
  requireField(value[0] >= min && value[1] <= max, field, `verwacht waarden tussen ${min} en ${max}`)
}

function checkNumbers(value, field, min = 2, max = 12) {
  requireField(Array.isArray(value) && value.length >= min && value.length <= max
    && value.every(item => typeof item === 'number' && Number.isFinite(item)),
  field, `verwacht ${min} tot ${max} getallen`)
  requireField(new Set(value).size === value.length, field, 'dubbele waarde')
}

function checkDotPlot(figure, where) {
  checkSpan(figure.domain, `${where}.domain`)
  requireField(figure.domain[1] - figure.domain[0] >= 1, `${where}.domain`, 'verwacht een as met een bereik van minstens 1')
  text(figure.axisLabel, `${where}.axisLabel`)
  const values = list(figure.values, `${where}.values`, 2)
  requireField(values.length <= MAX_SAMPLE_SIZE, `${where}.values`, `verwacht hoogstens ${MAX_SAMPLE_SIZE} metingen`)
  values.forEach((value, i) => checkObservation(value, figure.domain, `${where}.values[${i}]`))
}

function checkObservation(value, [min, max], field) {
  number(value, field)
  requireField(value >= min && value <= max, field, 'valt buiten de as')
  requireField(Math.abs(value - Math.round(value * 100) / 100) < 1e-10, field, 'verwacht hoogstens twee decimalen')
}

function checkIntegerPair(value, field) {
  requireField(Array.isArray(value) && value.length === 2 && value.every(Number.isSafeInteger), field, 'verwacht twee gehele getallen')
}

function checkTriangle({ grid, points }, where) {
  checkIntegerPair(grid, `${where}.grid`)
  requireField(grid[0] >= 6 && grid[0] <= 18 && grid[1] >= 4 && grid[1] <= 10,
    `${where}.grid`, 'verwacht 6–18 kolommen en 4–10 rijen')
  requireField(Array.isArray(points) && points.length === 3, `${where}.points`, 'verwacht drie hoekpunten')
  points.forEach((point, index) => {
    const path = `${where}.points[${index}]`
    checkIntegerPair(point, path)
    requireField(insideGrid(point, grid, 1), path, 'houd één vakje afstand van de rand')
  })
  requireField(signedDoubleArea(points) !== 0, `${where}.points`, 'de driehoek mag niet ontaard zijn')
}

function checkTransformation(rule, grid, vertices, where) {
  requireField(rule && typeof rule === 'object', where, 'verwacht een transformatie')
  requireField(['reflection', 'translation', 'rotation', 'point-reflection'].includes(rule.kind),
    `${where}.kind`, 'verwacht spiegeling, translatie, rotatie of puntspiegeling')
  if (rule.kind === 'reflection') {
    requireField(['vertical', 'horizontal'].includes(rule.axis), `${where}.axis`, 'verwacht een verticale of horizontale as')
    const dimension = rule.axis === 'vertical' ? grid[0] : grid[1]
    requireField(Number.isInteger(rule.at) && rule.at > 0 && rule.at < dimension, `${where}.at`, 'de spiegelas moet op een roosterlijn binnen het rooster liggen')
  } else if (rule.kind === 'translation') {
    checkIntegerPair(rule.vector, `${where}.vector`)
    requireField(rule.vector.some(value => value !== 0), `${where}.vector`, 'verschuif minstens één vakje')
  } else {
    checkIntegerPair(rule.center, `${where}.center`)
    requireField(insideGrid(rule.center, grid, 1), `${where}.center`, 'het centrum moet minstens één vakje van de rand liggen')
    if (rule.kind === 'rotation') {
      requireField([90, 180, 270].includes(rule.angle), `${where}.angle`, 'verwacht een draaihoek van 90, 180 of 270 graden')
    }
  }
  requireField(vertices.every(point => insideGrid(transformPoint(point, rule), grid, 1)), where, 'een beeldpunt komt te dicht bij de roosterrand of valt erbuiten')
}

function checkTriangleFigure(figure, where) {
  requireField(figure && typeof figure === 'object', where, 'verwacht een figuur')
  checkTriangle(figure, where)
  text(figure.description, `${where}.description`)
  for (const key of ['showImage', 'showGuide']) {
    if (figure[key] !== undefined) requireField(typeof figure[key] === 'boolean', `${where}.${key}`, 'verwacht een boolean')
  }
  requireField(figure.movable === undefined, `${where}.movable`, 'een vaste figuur kan niet worden versleept')
  checkTransformation(figure.rule, figure.grid, figure.showImage === false ? [] : figure.points, `${where}.rule`)
  if (figure.rule.center) {
    requireField(!pointInTriangle(figure.rule.center, figure.points), `${where}.rule.center`,
      'het centrum mag niet binnen of op de driehoek liggen')
  }
}

function checkTransformationLab(lab, where) {
  checkTriangle(lab, where)
  for (const [i, key] of ['x', 'y'].entries()) {
    const bounds = lab.limits?.[key]
    checkIntegerPair(bounds, `${where}.limits.${key}`)
    const start = lab.points[0][i]
    requireField(bounds[0] >= 1 && bounds[0] <= start && bounds[1] >= start && bounds[1] < lab.grid[i],
      `${where}.limits.${key}`, 'verwacht grenzen binnen het rooster die de startpositie bevatten')
  }
  const corners = lab.limits.x.flatMap(x => lab.limits.y.map(y => [x, y]))
  const orientation = Math.sign(signedDoubleArea(lab.points))
  requireField(corners.every(point => Math.sign(signedDoubleArea([point, ...lab.points.slice(1)])) === orientation),
    `${where}.limits`, 'het beweegbare hoekpunt mag de overstaande rechte niet kruisen of raken')

  const ids = new Set()
  list(lab.rules, `${where}.rules`).forEach((rule, index) => {
    const path = `${where}.rules[${index}]`
    checkTransformation(rule, lab.grid, [...corners, ...lab.points.slice(1)], path)
    if (rule.center) {
      requireField(corners.every(corner => !pointInTriangle(rule.center, [corner, ...lab.points.slice(1)])),
        `${path}.center`, 'het centrum mag niet binnen of op de driehoek liggen')
    }
    unique(ids, rule.kind, `${path}.kind`)
  })
}

function checkEquation(equation, where) {
  for (const side of ['left', 'right']) {
    const path = `${where}.${side}`
    const terms = equation?.[side]
    checkIntegerPair(terms, path)
    requireField(terms.every(value => Math.abs(value) <= 20), path, 'gebruik coëfficiënten en constanten tussen −20 en 20')
  }
}

function checkNumberLine({ domain, divisions }, where) {
  checkSpan(domain, `${where}.domain`, [-6, 6])
  requireField(domain.every(Number.isInteger) && domain[1] - domain[0] <= 6,
    `${where}.domain`, 'verwacht gehele asgrenzen op maximaal zes eenheden afstand')
  requireField(Number.isInteger(divisions) && divisions >= 1 && divisions <= 4,
    `${where}.divisions`, 'verwacht één tot vier gelijke stukken per eenheid')
}

function checkLineTick(tick, { domain, divisions }, field) {
  requireField(Number.isInteger(tick) && tick >= domain[0] * divisions && tick <= domain[1] * divisions,
    field, 'verwacht een geheel aantal streepjes vanaf nul binnen de as')
}

function checkLineSeparation(ticks, { domain, divisions }, field) {
  const sorted = [...ticks].sort((a, b) => a - b)
  const minSpacing = divisions * (domain[1] - domain[0]) / 16
  requireField(sorted.every((tick, i) => i === 0 || tick - sorted[i - 1] >= minSpacing), field, 'houd voldoende afstand tussen de puntletters')
}

function checkInterval(interval, line, where) {
  requireField(interval && typeof interval === 'object' && !Array.isArray(interval), where, 'verwacht een interval')
  const { lower, upper } = interval
  for (const [side, included] of [['lower', 'includeLower'], ['upper', 'includeUpper']]) {
    const tick = interval[side]
    const field = `${where}.${side}`
    requireField(interval[included] === undefined || typeof interval[included] === 'boolean',
      `${where}.${included}`, 'verwacht een boolean')
    if (tick === null) {
      requireField(!interval[included], `${where}.${included}`, 'oneindig is altijd open')
      continue
    }
    checkLineTick(tick, line, field)
    const [min, max] = line.domain.map(value => value * line.divisions)
    requireField(tick > min && tick < max, field, 'de grens moet strikt binnen de as liggen')
  }
  requireField(lower !== null || upper !== null, where, 'verwacht minstens één eindige grens')
  requireField(lower === null || upper === null || lower < upper, where, 'de ondergrens moet kleiner zijn dan de bovengrens')
}

function checkIntervalLab(lab, where) {
  const tasks = list(lab.tasks, `${where}.tasks`)
  requireField(tasks.length <= 4, `${where}.tasks`, 'verwacht hoogstens vier opgaven')
  tasks.forEach((task, i) => {
    const path = `${where}.tasks[${i}]`
    fields(task, path, ['prompt', 'explanation'])
    if (task.hint !== undefined) text(task.hint, `${path}.hint`)
    checkNumberLine(task, path)
    const choices = list(task.choices, `${path}.choices`, 3)
    requireField(choices.length <= 4, `${path}.choices`, 'verwacht drie of vier intervallen')
    choices.forEach((choice, j) => {
      const field = `${path}.choices[${j}]`
      checkInterval(choice, task, field)
      requireField(!choices.slice(0, j).some(other => sameInterval(choice, other)), field, 'dubbel interval')
    })
    requireField(Number.isInteger(task.answerIndex) && task.answerIndex >= 0 && task.answerIndex < choices.length,
      `${path}.answerIndex`, 'verwijst niet naar een intervalkeuze')
  })
}

function checkNumberLineFigure(figure, where) {
  requireField(figure && typeof figure === 'object', where, 'verwacht een figuur')
  checkNumberLine(figure, where)
  text(figure.description, `${where}.description`)
  const hasInterval = figure.interval !== undefined
  if (hasInterval) checkInterval(figure.interval, figure, `${where}.interval`)
  const marks = list(figure.marks, `${where}.marks`, hasInterval ? 0 : 1)
  requireField(marks.length <= 3, `${where}.marks`, 'verwacht hoogstens drie punten')
  requireField(figure.cursor === undefined, `${where}.cursor`, 'een vaste figuur heeft geen verplaatsbaar punt')
  const labels = new Set()
  marks.forEach((mark, i) => {
    const path = `${where}.marks[${i}]`
    unique(labels, mark?.label, `${path}.label`)
    requireField(/^[A-Z]$/.test(mark.label), `${path}.label`, 'verwacht één hoofdletter')
    checkLineTick(mark.tick, figure, `${path}.tick`)
    if (mark.alternate !== undefined) requireField(typeof mark.alternate === 'boolean', `${path}.alternate`, 'verwacht een boolean')
  })
  checkLineSeparation(marks.map(mark => mark.tick), figure, `${where}.marks`)
}

function checkNumberLineLab(lab, where) {
  const tasks = list(lab.tasks, `${where}.tasks`)
  requireField(tasks.length <= 4, `${where}.tasks`, 'verwacht hoogstens vier opgaven')
  tasks.forEach((task, i) => {
    const path = `${where}.tasks[${i}]`
    requireField(['place', 'compare'].includes(task?.kind), `${path}.kind`, 'verwacht place of compare')
    checkNumberLine(task, path)
    if (task.kind === 'place') {
      checkLineTick(task.start, task, `${path}.start`)
      checkLineTick(task.target, task, `${path}.target`)
      requireField(task.start !== task.target, `${path}.start`, 'het punt staat al op het antwoord')
    } else {
      checkLineTick(task.a, task, `${path}.a`)
      checkLineTick(task.b, task, `${path}.b`)
      checkLineSeparation([task.a, task.b], task, path)
    }
  })
}

function checkQuadraticWindow(model, where) {
  requireField(model && typeof model === 'object', where, 'verwacht een grafiekmodel')
  checkSpan(model.domain, `${where}.domain`, [-10, 10])
  checkSpan(model.range, `${where}.range`, [-10, 10])
  for (const [key, span, margin] of [['p', model.domain, 2], ['q', model.range, 2.5]]) {
    const value = model[key]
    requireField(Number.isInteger(value) && value >= span[0] + margin && value <= span[1] - margin,
      `${where}.${key}`, 'verwacht een gehele topcoördinaat met tekenruimte rondom')
  }
  const ratio = (model.domain[1] - model.domain[0]) / (model.range[1] - model.range[0])
  requireField(ratio >= 0.9 && ratio <= 1.8, where, 'kies asbereiken met een breedte-hoogteverhouding van 0,9 tot 1,8')
}

function checkQuadraticFigure(figure, where) {
  checkQuadraticWindow(figure, where)
  for (const key of ['a', 'reference']) {
    if (key === 'reference' && figure[key] === undefined) continue
    const value = figure[key]
    requireField(Number.isInteger(value * 2) && Math.abs(value) <= 2 && typeof value === 'number',
      `${where}.${key}`, 'verwacht een coëfficiënt tussen −2 en 2 in stappen van 0,5')
  }
  requireField(figure.reference === undefined || figure.reference !== figure.a, `${where}.reference`, 'de streeplijn valt samen met de volle lijn')
}

function checkLinearLine(line, where) {
  requireField(line && typeof line === 'object' && !Array.isArray(line), where, 'verwacht een rechte')
  for (const key of ['a', 'b']) number(line[key], `${where}.${key}`)
  requireField(Math.abs(line.a) <= 10, `${where}.a`, 'gebruik een helling tussen −10 en 10')
  requireField(Math.abs(line.b) <= 20, `${where}.b`, 'gebruik een y-snijpunt tussen −20 en 20')
  requireField(lineParts(line) !== null, where, 'gebruik hoogstens zes decimalen')
}

function checkLinearSystemFigure(figure, where) {
  requireField(figure && typeof figure === 'object' && !Array.isArray(figure), where, 'verwacht een stelsel')
  checkLinearLine(figure.first, `${where}.first`)
  checkLinearLine(figure.second, `${where}.second`)
  requireField(!sameLine(figure.first, figure.second), `${where}.second`, 'de twee rechten mogen niet samenvallen')
  checkSpan(figure.domain, `${where}.domain`, [-10, 10])
  checkSpan(figure.range, `${where}.range`, [-10, 10])
  const ratio = (figure.domain[1] - figure.domain[0]) / (figure.range[1] - figure.range[0])
  requireField(ratio >= 0.9 && ratio <= 1.8, where, 'kies asbereiken met een breedte-hoogteverhouding van 0,9 tot 1,8')
  const solution = linearSystemSolution(figure.first, figure.second)
  if (solution.kind === 'one') {
    requireField(solutionInWindow(solution, figure.domain, figure.range), where,
      'het snijpunt van de twee rechten moet binnen de asbereiken liggen')
  }
}

function checkLinearSystemLab(lab, where) {
  const path = `${where}.lab`
  checkLinearSystemFigure(lab, path)
  const solution = linearSystemSolution(lab.first, lab.second)
  requireField(solution.kind === 'one', `${path}.first`, 'de beginstand moet precies één snijpunt hebben')
  requireField(lab.first.b !== lab.second.b, `${path}.second.b`, 'de y-snijpunten moeten verschillen voor de proef')
  number(lab.step, `${path}.step`)
  requireField(lab.step > 0 && lab.step <= 1, `${path}.step`, 'verwacht een stap groter dan 0 en hoogstens 1')
  for (const parameter of ['a', 'b']) {
    const { min } = linearSystemSliderRange(lab.first, lab.second, parameter)
    for (const value of [lab.first[parameter], lab.second[parameter]]) {
      const steps = (value - min) / lab.step
      requireField(Math.abs(steps - Math.round(steps)) < 1e-9, `${path}.step`,
        `de waarden van ${parameter} moeten precies op de stapgrootte liggen`)
    }
  }
}

function checkArithmeticExpression(value, field) {
  text(value, field)
  const result = evaluateArithmetic(value)
  if (result.kind === 'division-by-zero') {
    throw new Error(`${field}: delen door nul kan niet`)
  }
  if (result.kind !== 'value') {
    throw new Error(`${field}: ongeldige uitdrukking (${result.message})`)
  }
}

function checkArithmeticLab(lab, where) {
  const path = `${where}.lab.problems`
  const problems = list(lab.problems, path)
  requireField(problems.length <= 4, path, 'verwacht één tot vier opgaven')
  const ids = new Set()
  problems.forEach((problem, index) => {
    const location = `${path}[${index}]`
    requireField(problem && typeof problem === 'object' && !Array.isArray(problem), location, 'verwacht een opgaveobject')
    unique(ids, problem.id, `${location}.id`)
    checkArithmeticExpression(problem.expression, `${location}.expression`)
    const steps = list(problem.steps, `${location}.steps`)
    requireField(steps.length <= 4, `${location}.steps`, 'verwacht één tot vier stappen')
    steps.forEach((step, stepIndex) => {
      const stepPath = `${location}.steps[${stepIndex}]`
      requireField(step && typeof step === 'object' && !Array.isArray(step), stepPath, 'verwacht een stapobject')
      text(step.prompt, `${stepPath}.prompt`)
      checkArithmeticExpression(step.expected, `${stepPath}.expected`)
      for (const key of ['hint', 'explanation']) {
        if (step[key] !== undefined) text(step[key], `${stepPath}.${key}`)
      }
    })
  })
}

function checkAngleRays(rays, where) {
  requireField(Array.isArray(rays) && rays.length >= 2 && rays.length <= 8, where, 'verwacht twee tot acht halfrechten')
  rays.forEach((angle, index) => {
    number(angle, `${where}[${index}]`)
    requireField(angle >= 0 && angle < 360, `${where}[${index}]`, 'verwacht een richting van 0° tot minder dan 360°')
  })
  for (let i = 1; i < rays.length; i++) {
    requireField(rays[i] > rays[i - 1], where, 'zet de halfrechten in stijgende volgorde zonder dubbele richtingen')
  }
}

function checkAngleArcs(arcs, rays, where) {
  const items = list(arcs, where, 1)
  requireField(items.length <= 8, where, 'verwacht hoogstens acht bogen')
  items.forEach((arc, index) => {
    const path = `${where}[${index}]`
    requireField(arc && typeof arc === 'object' && !Array.isArray(arc), path, 'verwacht een boogobject')
    for (const key of ['from', 'to']) {
      requireField(Number.isSafeInteger(arc[key]) && arc[key] >= 0 && arc[key] < rays.length,
        `${path}.${key}`, 'verwijst niet naar een halfrechte')
    }
    requireField(arc.from !== arc.to, `${path}.to`, 'een boog loopt tussen twee verschillende halfrechten')
    for (const key of ['unknown', 'square']) {
      if (arc[key] !== undefined) requireField(typeof arc[key] === 'boolean', `${path}.${key}`, 'verwacht een boolean')
    }
    requireField(typeof arc.label === 'string', `${path}.label`, 'tekst ontbreekt')
    if (!(arc.square && arc.label === '')) text(arc.label, `${path}.label`)
    const span = angleSpan(rays[arc.from], rays[arc.to])
    if (arc.square) requireField(span === 90, `${path}.square`, 'een rechtehoekteken hoort bij een hoek van 90°')
    if (arc.unknown) {
      requireField(!arc.square, `${path}.square`, 'een te berekenen hoek is geen rechtehoekteken')
      requireField(arc.label === '?', `${path}.label`, 'een te berekenen hoek krijgt het label ?')
    } else if (arc.label !== '') {
      const degrees = labelDegrees(arc.label)
      if (degrees !== null) {
        requireField(Math.abs(degrees - span) < 1e-9, `${path}.label`, 'het label stemt niet overeen met de getekende hoek')
      }
    }
  })
}

function checkRayLabels(rayLabels, rays, where) {
  if (rayLabels === undefined) return
  list(rayLabels, where, 1).forEach((item, index) => {
    const path = `${where}[${index}]`
    requireField(item && typeof item === 'object' && !Array.isArray(item), path, 'verwacht een labelobject')
    requireField(Number.isSafeInteger(item.ray) && item.ray >= 0 && item.ray < rays.length,
      `${path}.ray`, 'verwijst niet naar een halfrechte')
    text(item.label, `${path}.label`)
  })
}

function checkAngleFigure(figure, where, { requireDescription = true } = {}) {
  requireField(figure && typeof figure === 'object' && !Array.isArray(figure), where, 'verwacht een hoekfiguur')
  checkAngleRays(figure.rays, `${where}.rays`)
  checkAngleArcs(figure.arcs, figure.rays, `${where}.arcs`)
  checkRayLabels(figure.rayLabels, figure.rays, `${where}.rayLabels`)
  if (requireDescription) text(figure.description, `${where}.description`)
  if (figure.showArrows !== undefined) {
    requireField(typeof figure.showArrows === 'boolean', `${where}.showArrows`, 'verwacht een boolean')
  }
}

function checkAngleLab(lab, where) {
  const tasks = list(lab.tasks, `${where}.tasks`)
  requireField(tasks.length <= 4, `${where}.tasks`, 'verwacht hoogstens vier opgaven')
  tasks.forEach((task, index) => {
    const path = `${where}.tasks[${index}]`
    fields(task, path, ['prompt', 'explanation'])
    for (const key of ['hint', 'description']) if (task[key] !== undefined) text(task[key], `${path}.${key}`)
    number(task.answer, `${path}.answer`)
    requireField(task.answer > 0 && task.answer < 360, `${path}.answer`, 'verwacht een hoek tussen 0° en 360°')
    checkAngleFigure(task, path, { requireDescription: false })
    const unknowns = task.arcs.filter(arc => arc.unknown === true)
    requireField(unknowns.length === 1, `${path}.arcs`, 'verwacht precies één te berekenen hoek met unknown: true')
    const [unknown] = unknowns
    const span = angleSpan(task.rays[unknown.from], task.rays[unknown.to])
    requireField(Math.abs(span - task.answer) < 1e-9, `${path}.answer`,
      `de verwachte hoek ${task.answer}° verschilt van de getekende hoek ${span}°`)
  })
}

function checkHistogramClasses(classes, where) {
  const items = list(classes, where, 2)
  requireField(items.length <= 8, where, 'verwacht twee tot acht klassen')
  items.forEach((item, index) => {
    const path = `${where}[${index}]`
    requireField(item && typeof item === 'object' && !Array.isArray(item), path, 'verwacht een klasseobject')
    number(item.lower, `${path}.lower`)
    number(item.upper, `${path}.upper`)
    requireField(item.lower < item.upper, path, 'verwacht lower < upper')
    requireField(item.lower >= -1000 && item.upper <= 1000, path, 'verwacht grenzen tussen −1000 en 1000')
    if (index > 0) {
      requireField(Math.abs(item.lower - items[index - 1].upper) < 1e-9, `${path}.lower`,
        'de klassen moeten op elkaar aansluiten')
    }
    requireField(Math.abs(classWidth(item) - classWidth(items[0])) < 1e-9, `${path}.upper`,
      'verwacht klassen met dezelfde breedte')
  })
}

function checkHistogramFigure(figure, where, { requireDescription = true } = {}) {
  requireField(figure && typeof figure === 'object' && !Array.isArray(figure), where, 'verwacht een histogram')
  checkHistogramClasses(figure.classes, `${where}.classes`)
  const frequencies = list(figure.frequencies, `${where}.frequencies`, 2)
  requireField(frequencies.length === figure.classes.length, `${where}.frequencies`,
    'verwacht één frequentie per klasse')
  frequencies.forEach((value, index) => {
    requireField(Number.isSafeInteger(value) && value >= 0, `${where}.frequencies[${index}]`,
      'verwacht een geheel aantal metingen')
  })
  requireField(frequencies.some(value => value > 0), `${where}.frequencies`, 'verwacht minstens één meting')
  for (const key of ['xLabel', 'yLabel']) {
    if (figure[key] !== undefined) text(figure[key], `${where}.${key}`)
  }
  if (requireDescription) text(figure.description, `${where}.description`)
  for (const key of ['showValues', 'showClasses', 'showPolygon']) {
    if (figure[key] !== undefined) {
      requireField(typeof figure[key] === 'boolean', `${where}.${key}`, 'verwacht een boolean')
    }
  }
  if (figure.highlightIndex !== undefined) {
    requireField(Number.isSafeInteger(figure.highlightIndex) && figure.highlightIndex >= 0
      && figure.highlightIndex < figure.classes.length, `${where}.highlightIndex`, 'verwijst niet naar een klasse')
  }
}

function checkHistogramLab(lab, where) {
  checkHistogramClasses(lab.classes, `${where}.classes`)
  const values = list(lab.values, `${where}.values`, 2)
  requireField(values.length <= 24, `${where}.values`, 'verwacht hoogstens 24 metingen')
  values.forEach((value, index) => {
    number(value, `${where}.values[${index}]`)
    requireField(classIndex(lab.classes, value) >= 0, `${where}.values[${index}]`, 'valt buiten de klassen')
  })
  requireField(classFrequencies(lab.classes, values).every(frequency => frequency > 0),
    `${where}.values`, 'elke klasse moet minstens één meting bevatten')
  for (const key of ['xLabel', 'yLabel']) {
    if (lab[key] !== undefined) text(lab[key], `${where}.${key}`)
  }
  if (lab.questions !== undefined) {
    const questions = list(lab.questions, `${where}.questions`, 0)
    requireField(questions.length <= 4, `${where}.questions`, 'verwacht hoogstens vier vragen')
    questions.forEach((question, index) => {
      const location = `${where}.questions[${index}]`
      fields(question, location, ['prompt', 'explanation'])
      if (question.hint !== undefined) text(question.hint, `${location}.hint`)
      requireField(Number.isSafeInteger(question.answer) && question.answer >= 0, `${location}.answer`,
        'verwacht een geheel getal')
    })
  }
}

function checkLab(card, where) {
  const lab = card.lab
  requireField(lab && typeof lab === 'object' && !Array.isArray(lab), `${where}.lab`, 'verwacht een labobject')
  requireField(labTypeIds.includes(lab.type), `${where}.lab.type`, `onbekend labtype "${lab.type}"`)
  if (lab.type === 'linear-function') {
    for (const key of ['a', 'b', 'aMin', 'aMax', 'bMin', 'bMax', 'step']) number(lab[key], `${where}.lab.${key}`)
    requireField(lab.aMin < lab.aMax, `${where}.lab.aMin`, 'verwacht aMin < aMax')
    requireField(lab.bMin < lab.bMax, `${where}.lab.bMin`, 'verwacht bMin < bMax')
    requireField(lab.a >= lab.aMin && lab.a <= lab.aMax, `${where}.lab.a`, 'valt buiten aMin..aMax')
    requireField(lab.b >= lab.bMin && lab.b <= lab.bMax, `${where}.lab.b`, 'valt buiten bMin..bMax')
    requireField(lab.step > 0, `${where}.lab.step`, 'verwacht een positieve stap')
    checkSpan(lab.domain, `${where}.lab.domain`)
    checkSpan(lab.range, `${where}.lab.range`)
    checkNumbers(lab.tableValues, `${where}.lab.tableValues`)
    requireField(lab.tableValues.every(value => value >= lab.domain[0] && value <= lab.domain[1]),
      `${where}.lab.tableValues`, 'valt buiten het domein')
  }
  if (lab.type === 'statistics') {
    const path = `${where}.lab`
    checkDotPlot(lab, path)
    requireField(Number.isInteger(lab.changeIndex) && lab.changeIndex >= 0 && lab.changeIndex < lab.values.length,
      `${path}.changeIndex`, 'verwijst niet naar een meting')
    const alternatives = list(lab.alternatives, `${path}.alternatives`)
    requireField(alternatives.length <= 2 && new Set([lab.values[lab.changeIndex], ...alternatives]).size === alternatives.length + 1,
      `${path}.alternatives`, 'verwacht één of twee verschillende vervangwaarden, niet de beginwaarde')
    alternatives.forEach((value, i) => checkObservation(value, lab.domain, `${path}.alternatives[${i}]`))
  }
  if (lab.type === 'transformations') checkTransformationLab(lab, `${where}.lab`)
  if (lab.type === 'number-line') checkNumberLineLab(lab, `${where}.lab`)
  if (lab.type === 'intervals') checkIntervalLab(lab, `${where}.lab`)
  if (lab.type === 'quadratic-function') checkQuadraticWindow(lab, `${where}.lab`)
  if (lab.type === 'linear-system') checkLinearSystemLab(lab, where)
  if (lab.type === 'angles') checkAngleLab(lab, `${where}.lab`)
  if (lab.type === 'histogram') checkHistogramLab(lab, `${where}.lab`)
  if (lab.type === 'graph') checkGraphLab(lab, `${where}.lab`)
  if (lab.type === 'trigonometry') checkTrigonometryLab(lab, `${where}.lab`)
  if (lab.type === 'algebra') checkAlgebraLab(lab, `${where}.lab`)
  if (lab.type === 'sets') {
    const problem = setsLabProblems(lab)[0]
    if (problem) throw new Error(`${where}.lab.${problem.field}: ${problem.reason}`)
  }
  if (lab.type === 'data') validateDataLab(lab, `${where}.lab`)
  if (lab.type === 'vector') checkVectorLab(lab, `${where}.lab`)
  if (lab.type === 'logic') checkLogicLab(lab, `${where}.lab`)
  if (lab.type === 'geometry') checkGeometryLab(lab, `${where}.lab`)
  if (lab.type === 'equations') {
    const path = `${where}.lab.problems`
    const problems = list(lab.problems, path)
    requireField(problems.length <= 3, path, 'verwacht één tot drie vergelijkingen')
    problems.forEach((equation, index) => {
      const location = `${path}[${index}]`
      checkEquation(equation, location)
      requireField(equation.left[0] !== equation.right[0], location, 'de vergelijking moet precies één oplossing hebben')
      requireField(equationRun(equation).steps.length, location, 'x staat al alleen')
    })
  }
  if (lab.type === 'arithmetic') checkArithmeticLab(lab, where)
  if (lab.type === 'inverse-proportion') {
    const path = `${where}.lab`
    if (lab.bothBranches !== undefined) {
      requireField(typeof lab.bothBranches === 'boolean', `${path}.bothBranches`, 'verwacht een boolean')
    }
    const both = lab.bothBranches === true
    for (const key of ['c', 'x', 'xMin', 'xMax', 'step']) number(lab[key], `${path}.${key}`)
    requireField(lab.c !== 0, `${path}.c`, 'verwacht een constante verschillend van 0')
    if (!both) requireField(lab.c > 0, `${path}.c`, 'verwacht een positieve constante')
    requireField(lab.xMin < lab.xMax, `${path}.xMin`, 'verwacht xMin < xMax')
    if (both) {
      requireField(lab.xMin < 0 && lab.xMax > 0, `${path}.xMin`, 'verwacht een x-bereik aan beide kanten van 0')
      checkSpan(lab.domain, `${path}.domain`, [-1000, 1000])
      requireField(lab.domain[0] < 0 && lab.domain[1] > 0, `${path}.domain`, 'verwacht een as met positieve en negatieve waarden')
      checkSpan(lab.range, `${path}.range`, [-1000, 1000])
      requireField(lab.range[0] < 0 && lab.range[1] > 0, `${path}.range`, 'verwacht een as met positieve en negatieve waarden')
    } else {
      requireField(lab.xMin > 0, `${path}.xMin`, 'verwacht 0 < xMin < xMax')
      checkSpan(lab.domain, `${path}.domain`, [0, 1000])
      checkSpan(lab.range, `${path}.range`, [0, 1000])
    }
    requireField(lab.x >= lab.xMin && lab.x <= lab.xMax, `${path}.x`, 'valt buiten xMin..xMax')
    requireField(lab.x !== 0, `${path}.x`, 'de startwaarde van x mag niet 0 zijn')
    requireField(lab.step > 0, `${path}.step`, 'verwacht een positieve stap')
    if (lab.cOptions !== undefined) {
      const options = list(lab.cOptions, `${path}.cOptions`, 1)
      requireField(options.length <= 4, `${path}.cOptions`, 'verwacht hoogstens vier waarden')
      options.forEach((value, i) => {
        number(value, `${path}.cOptions[${i}]`)
        requireField(value !== 0, `${path}.cOptions[${i}]`, 'verwacht een constante verschillend van 0')
      })
      requireField(new Set(options).size === options.length, `${path}.cOptions`, 'dubbele waarde')
      requireField(options.some(value => Math.abs(value - lab.c) < 1e-9), `${path}.cOptions`,
        'verwacht de beginwaarde van c erbij')
      if (both) {
        requireField(options.some(value => value > 0) && options.some(value => value < 0),
          `${path}.cOptions`, 'verwacht minstens één positieve en één negatieve constante')
      } else {
        requireField(options.every(value => value > 0), `${path}.cOptions`, 'verwacht positieve constanten')
      }
    }
    checkNumbers(lab.tableValues, `${path}.tableValues`)
    if (both) {
      requireField(lab.tableValues.every(value => value >= lab.domain[0] && value <= lab.domain[1]),
        `${path}.tableValues`, 'valt buiten het domein')
      requireField(lab.tableValues.some(value => value === 0),
        `${path}.tableValues`, 'verwacht de pool x = 0 in de tabel')
    } else {
      requireField(lab.tableValues.every(value => value > 0 && value >= lab.domain[0] && value <= lab.domain[1]),
        `${path}.tableValues`, 'valt buiten het domein of is niet positief')
    }
    for (const key of ['symbolX', 'symbolY', 'nameX', 'nameY', 'xLabel', 'yLabel']) text(lab[key], `${path}.${key}`)
    for (const key of ['unitX', 'unitY']) {
      if (lab[key] !== undefined) requireField(typeof lab[key] === 'string', `${path}.${key}`, 'verwacht tekst')
    }
  }
}

function checkLinearFunctionFigure(figure, where) {
  number(figure?.a, `${where}.a`)
  number(figure.b, `${where}.b`)
  if (figure.domain !== undefined) checkSpan(figure.domain, `${where}.domain`)
  if (figure.range !== undefined) checkSpan(figure.range, `${where}.range`)
}

function checkVisualization(card, where) {
  const figure = card.visualization
  requireField(['recall', 'exit'].includes(card.kind), `${where}.visualization.type`, 'illustratie hoort bij instap of exitticket')
  if (figure?.type === 'gas-volume') {
    requireField(isHalfVolume(figure.beforeVolume, figure.afterVolume), `${where}.visualization.afterVolume`,
      'verwacht de helft van beforeVolume in dezelfde volume-eenheid')
    if (figure.warmer !== undefined) requireField(typeof figure.warmer === 'boolean', `${where}.visualization.warmer`, 'verwacht een boolean')
    if (figure.showTemperatureLabel !== undefined) {
      requireField(typeof figure.showTemperatureLabel === 'boolean', `${where}.visualization.showTemperatureLabel`, 'verwacht een boolean')
    }
    return
  }
  if (figure?.type === 'dot-plot') {
    checkDotPlot(figure, `${where}.visualization`)
    return
  }
  if (figure?.type === 'triangle-figure') {
    checkTriangleFigure(figure, `${where}.visualization`)
    return
  }
  if (figure?.type === 'number-line') {
    checkNumberLineFigure(figure, `${where}.visualization`)
    return
  }
  if (figure?.type === 'equation-figure') {
    checkEquation(figure.equation, `${where}.visualization.equation`)
    return
  }
  if (figure?.type === 'quadratic-function') {
    checkQuadraticFigure(figure, `${where}.visualization`)
    text(figure.description, `${where}.visualization.description`)
    return
  }
  if (figure?.type === 'linear-system') {
    checkLinearSystemFigure(figure, `${where}.visualization`)
    text(figure.description, `${where}.visualization.description`)
    return
  }
  if (figure?.type === 'linear-function') {
    checkLinearFunctionFigure(figure, `${where}.visualization`)
    return
  }
  if (figure?.type === 'arithmetic') {
    checkArithmeticExpression(figure.expression, `${where}.visualization.expression`)
    return
  }
  if (figure?.type === 'angle-figure') {
    checkAngleFigure(figure, `${where}.visualization`)
    return
  }
  if (figure?.type === 'histogram') {
    checkHistogramFigure(figure, `${where}.visualization`)
    return
  }
  throw new Error(`${where}.visualization.type: onbekende of ongeschikte illustratie`)
}

function checkRecallQuestions(card, where) {
  const questions = list(card.questions, `${where}.questions`, 2)
  requireField(questions.length === 2, `${where}.questions`, 'verwacht precies twee open vragen')
  requireField(card.thinkSeconds === 40, `${where}.thinkSeconds`, 'verwacht 40 seconden per open vraag')
  const ids = new Set()
  questions.forEach((question, index) => {
    const location = `${where}.questions[${index}]`
    requireField(question && typeof question === 'object' && !Array.isArray(question), location, 'verwacht een vraagobject')
    unique(ids, question.id, `${location}.id`)
    fields(question, location, ['prompt', 'answer'])
    requireField(question.options === undefined, `${location}.options`, 'een open vraag heeft geen antwoordkeuzes')
    for (const key of ['situation', 'cue']) {
      if (question[key] !== undefined) text(question[key], `${location}.${key}`)
    }
    if (question.visualization !== undefined) {
      checkVisualization({ kind: 'recall', visualization: question.visualization }, location)
    }
    for (const key of ['situation', 'prompt']) {
      if (question[`${key}Emphasis`] !== undefined) texts(question[`${key}Emphasis`], `${location}.${key}Emphasis`, 0)
    }
    checkMath(question, location)
  })
}

function checkCard(card, where) {
  requireField(card && typeof card === 'object', where, 'verwacht een kaartobject')
  fields(card, where, ['title', 'kind'])
  requireField(cardKinds.includes(card.kind), `${where}.kind`, `onbekend kaarttype "${card.kind}"`)
  if (card.questions !== undefined) {
    requireField(card.kind === 'recall', `${where}.questions`, 'open vraagreeks hoort bij een instapticket')
    checkRecallQuestions(card, where)
  } else if (card.kind === 'recall') {
    fields(card, where, ['prompt', 'answer'])
  }
  if (card.kind === 'exit') {
    fields(card, where, ['prompt'])
    checkChoices(card, 'answerIndex', where)
    requireField(card.options.length === 4, `${where}.options`, 'verwacht vier antwoordkeuzes')
  }
  if ((card.kind === 'recall' || card.kind === 'exit') && card.thinkSeconds !== undefined) {
    requireField(Number.isInteger(card.thinkSeconds) && card.thinkSeconds > 0, `${where}.thinkSeconds`, 'verwacht positieve hele seconden')
  }
  if (card.visualization !== undefined) checkVisualization(card, where)
  if (card.kind === 'paper') texts(card.instructions, `${where}.instructions`)
  if (card.extraInstructions !== undefined) {
    requireField(card.kind === 'paper', `${where}.extraInstructions`, 'extra opdracht hoort bij een schriftopdracht')
    texts(card.extraInstructions, `${where}.extraInstructions`)
  }
  if (card.kind === 'lab') checkLab(card, where)
  if (card.kind === 'guided') fields(card, where, ['path', 'prompt'])
  if (card.kind === 'presentation') {
    list(card.slides, `${where}.slides`).forEach((slide, i) => {
      const location = `${where}.slides[${i}]`
      fields(slide, location, ['layout'])
      if (slide.layout === 'title') text(slide.title, `${location}.title`)
      if (slide.layout === 'triangle-figure') {
        fields(slide, location, ['title', 'caption'])
        checkTriangleFigure(slide.figure, `${location}.figure`)
      }
      if (slide.layout === 'number-line') {
        fields(slide, location, ['title', 'caption'])
        checkNumberLineFigure(slide.figure, `${location}.figure`)
      }
      if (slide.layout === 'angle-figure') {
        fields(slide, location, ['title', 'caption'])
        checkAngleFigure(slide.figure, `${location}.figure`)
      }
      if (slide.layout === 'histogram') {
        fields(slide, location, ['title', 'caption'])
        checkHistogramFigure(slide.figure, `${location}.figure`)
      }
      if (slide.layout === 'quadratic-figure') {
        fields(slide, location, ['title', 'caption'])
        checkQuadraticFigure(slide.figure, `${location}.figure`)
      }
      if (slide.layout === 'linear-system') {
        fields(slide, location, ['title', 'caption'])
        checkLinearSystemFigure(slide.figure, `${location}.figure`)
      }
      if (slide.layout === 'linear-function') {
        text(slide.title, `${location}.title`)
        checkLinearFunctionFigure(slide.figure, `${location}.figure`)
        if (slide.caption !== undefined) text(slide.caption, `${location}.caption`)
        if (slide.observations !== undefined) texts(slide.observations, `${location}.observations`)
      }
      if (slide.layout === 'sign-table') {
        text(slide.title, `${location}.title`)
        number(slide.a, `${location}.a`)
        number(slide.b, `${location}.b`)
        requireField(linearZeroInfo(slide.a, slide.b) !== null, location, 'verwacht een lineaire functie met één exact bepaalbare nulwaarde')
        if (slide.caption !== undefined) text(slide.caption, `${location}.caption`)
        if (slide.note !== undefined) text(slide.note, `${location}.note`)
      }
      if (slide.layout === 'equation-solver' && Array.isArray(slide.steps) && slide.steps.some(step => step?.formula !== undefined)) {
        text(slide.title, `${location}.title`)
        requireField(slide.steps.length <= 4, `${location}.steps`, 'verwacht hoogstens vier regels op deze dia')
        slide.steps.forEach((step, j) => {
          const path = `${location}.steps[${j}]`
          text(step?.formula, `${path}.formula`)
          requireField(step.formula.startsWith('\\(') && step.formula.endsWith('\\)'), `${path}.formula`, 'gebruik een inlineformule met expliciete delimiters')
          if (step.annotation !== undefined) text(step.annotation, `${path}.annotation`)
        })
      }
      if (slide.layout === 'steps') {
        list(slide.steps, `${location}.steps`).forEach((step, j) => {
          text(step?.text || step?.title || step?.content, `${location}.steps[${j}].text`)
        })
      }
      if (slide.layout === 'predict') {
        text(slide.question, `${location}.question`)
        text(slide.revealText ?? slide.answer, `${location}.revealText`)
      }
    })
  }
  for (const key of ['heading', 'situation', 'prompt']) {
    if (card[`${key}Emphasis`] !== undefined) texts(card[`${key}Emphasis`], `${where}.${key}Emphasis`, 0)
  }
  if (card.instructionEmphasis !== undefined) {
    list(card.instructionEmphasis, `${where}.instructionEmphasis`, 0)
      .forEach((terms, i) => texts(terms, `${where}.instructionEmphasis[${i}]`, 0))
  }
  checkMath(card, where)
}

function checkBoard(board, entry) {
  requireField(board && typeof board === 'object', 'board', 'verwacht een bordobject')
  fields(board, 'board', ['subject', 'title'])
  requireField(board.subject === subjects.find(subject => subject.id === entry.subjectId)?.label,
    'board.subject', 'verschilt van het vak in de catalogus')
  if (board.objectiveCondition !== undefined) text(board.objectiveCondition, 'board.objectiveCondition')
  const objectives = list(board.objectives, 'board.objectives')
  const mathCards = entry.subjectId === 'wiskunde' ? {
    A: ['recall', 'presentation'],
    B: ['lab', 'paper'],
    C: ['exit', 'reflection'],
  } : null
  if (mathCards) requireField(objectives.length === 3, 'board.objectives', 'verwacht drie doelen voor de wiskundeles')
  objectives.forEach((goal, i) => fields(goal, `board.objectives[${i}]`, ['prefix', 'verb', 'suffix']))
  if (board.tools !== undefined) requireField(board.tools && typeof board.tools === 'object' && !Array.isArray(board.tools), 'board.tools', 'verwacht een object')
  for (const [key, tool] of Object.entries(board.tools ?? {})) {
    const where = `board.tools.${key}`
    text(tool?.title, `${where}.title`)
    if (tool.link !== undefined) checkLink(tool.link, 'href', `${where}.link`)
    if (tool.instruction !== undefined) text(tool.instruction, `${where}.instruction`)
    if (tool.steps !== undefined) {
      list(tool.steps, `${where}.steps`).forEach((step, i) => fields(step, `${where}.steps[${i}]`, ['title', 'text']))
    }
    checkMath(tool, where)
  }
  const phases = list(board.phases, 'board.phases')
  requireField(phases.length === 3 && phases.every((phase, i) => phase?.id === 'ABC'[i]), 'board.phases', 'verwacht A, B, C in die volgorde')
  const ids = new Set()
  let hasLink = false
  for (const phase of phases) {
    fields(phase, `fase ${phase.id}`, ['title', 'time'])
    const cards = list(phase.cards, `fase ${phase.id}.cards`)
    for (const card of cards) {
      const where = `fase ${phase.id} · kaart "${card?.id ?? '?'}"`
      unique(ids, card?.id, `${where}.id`)
      if (mathCards && card.kind === 'recall') {
        requireField(card.questions !== undefined, `${where}.questions`, 'verwacht twee open vragen voor de wiskundeles')
      }
      checkCard(card, where)
      if (card.kind === 'guided') {
        hasLink = true
        requireField(card.path === entry.guidedPath, `${where}.path`, `verschilt van guidedPath: ${entry.guidedPath ?? 'ontbreekt'}`)
      }
    }
    if (mathCards) {
      const expected = mathCards[phase.id].join(', ')
      const actual = cards.filter(card => card.kind !== 'guided').map(card => card.kind).join(', ')
      requireField(actual === expected, `fase ${phase.id}.cards`, `verwacht ${expected} in die volgorde`)
    }
  }
  requireField(!entry.guidedPath || hasLink, 'guidedPath', 'geen bijbehorende leerpadkaart')
}

function checkGuided({ lesson, steps }) {
  requireField(lesson && typeof lesson === 'object', 'lesson', 'verwacht een lesobject')
  fields(lesson, 'lesson', ['id', 'title', 'headerTitle', 'headerContext', 'subtitle', 'duration', 'homeDescription', 'reference', 'homeFinished'])
  fields(lesson.completion, 'lesson.completion', ['eyebrow', 'title', 'intro', 'work', 'nextTitle'])
  texts(lesson.completion.next, 'lesson.completion.next')
  checkMath(lesson, 'lesson')
  const ids = new Set()
  for (const step of list(steps, 'steps')) {
    const where = `stap "${step?.id ?? '?'}"`
    unique(ids, step?.id, `${where}.id`)
    fields(step, where, ['title', 'section'])
    requireField(['read', 'quiz', 'work'].includes(step.type), `${where}.type`, 'onbekend staptype')
    if (step.type === 'quiz') {
      fields(step, where, ['question', 'correct'])
      checkChoices(step, 'answer', where)
      if (step.hint !== undefined) text(step.hint, `${where}.hint`)
      if (step.feedbackByOption !== undefined) {
        const feedback = list(step.feedbackByOption, `${where}.feedbackByOption`)
        requireField(feedback.length === step.options.length, `${where}.feedbackByOption`, 'verwacht één item per antwoordkeuze')
        feedback.forEach((value, i) => { if (value !== null) text(value, `${where}.feedbackByOption[${i}]`) })
      }
      step.options.forEach((_, i) => {
        if (i !== step.answer) text(step.feedbackByOption?.[i] || step.hint, `${where}.feedbackByOption[${i}]`)
      })
      for (const key of ['diagnostic', 'final']) {
        if (step[key] !== undefined) requireField(typeof step[key] === 'boolean', `${where}.${key}`, 'verwacht een boolean')
      }
    } else {
      texts(step.instructions, `${where}.instructions`)
      if (step.type === 'work' && step.completion !== 'button') {
        requireField(step.completion === undefined, `${where}.completion`, 'onbekende afronding')
        texts(step.checks, `${where}.checks`)
      }
    }
    for (const key of ['support', 'strategy']) {
      if (step[key] !== undefined) texts(step[key], `${where}.${key}`)
    }
    if (step.links !== undefined) {
      list(step.links, `${where}.links`).forEach((link, i) => checkLink(link, 'url', `${where}.links[${i}]`))
    }
    checkMath(step, where)
  }
}

export async function validateLessons(entries) {
  const ids = new Set(), paths = new Set(), versions = new Set(), keys = new Set()
  for (const entry of list(entries, 'catalogus')) {
    try {
      unique(ids, entry?.id, 'id')
      fields(entry, 'catalogus', ['title', 'label', 'subjectId', 'path'])
      requireField(subjects.some(s => s.id === entry.subjectId), 'subjectId', 'onbekend vak')
      const groups = list(entry.classIds, 'classIds')
      requireField(groups.every(id => classes.some(group => group.id === id)), 'classIds', 'onbekende klas')
      requireField(new Set(groups).size === groups.length, 'classIds', 'dubbele klas')
      unique(paths, entry.path, 'path')
      requireField(/^lessen\/[a-z0-9-]+\/$/.test(entry.path), 'path', 'verwacht lessen/<id>/')
      if (entry.guidedPath !== undefined) {
        unique(paths, entry.guidedPath, 'guidedPath')
        requireField(/^leerpaden\/[a-z0-9-]+\/$/.test(entry.guidedPath), 'guidedPath', 'verwacht leerpaden/<id>/')
      }
      requireField(typeof entry.load === 'function', 'load', 'verwacht een functie')
      const data = await entry.load()
      checkBoard(data?.board, entry)
      if (entry.guidedPath) {
        checkGuided(data)
        unique(versions, data.lesson.id, 'lesson.id')
        unique(keys, data.STORAGE_KEY, 'STORAGE_KEY')
        requireField(/^stem:\S+$/.test(data.STORAGE_KEY), 'STORAGE_KEY', 'verwacht een sleutel onder stem:')
      }
    } catch (error) {
      throw new Error(`Les "${entry?.id ?? '?'}" · ${error.message}`, { cause: error })
    }
  }
}
