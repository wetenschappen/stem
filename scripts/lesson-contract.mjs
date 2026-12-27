import { cardKinds } from '../src/abc/card-kinds.js'
import { isHalfVolume } from '../src/abc/gas-volume.js'
import { classes, subjects } from '../src/data/catalog.js'
import { parseMathText } from '../src/guided/math.js'
import { labTypeIds } from '../src/labs/kinds.js'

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
  if (lab.type === 'inverse-proportion') {
    for (const key of ['c', 'x', 'xMin', 'xMax', 'step']) number(lab[key], `${where}.lab.${key}`)
    requireField(lab.c > 0, `${where}.lab.c`, 'verwacht een positieve constante')
    requireField(lab.xMin > 0 && lab.xMin < lab.xMax, `${where}.lab.xMin`, 'verwacht 0 < xMin < xMax')
    requireField(lab.x >= lab.xMin && lab.x <= lab.xMax, `${where}.lab.x`, 'valt buiten xMin..xMax')
    requireField(lab.step > 0, `${where}.lab.step`, 'verwacht een positieve stap')
    checkSpan(lab.domain, `${where}.lab.domain`, [0, 1000])
    checkSpan(lab.range, `${where}.lab.range`, [0, 1000])
    checkNumbers(lab.tableValues, `${where}.lab.tableValues`)
    requireField(lab.tableValues.every(value => value > 0 && value >= lab.domain[0] && value <= lab.domain[1]),
      `${where}.lab.tableValues`, 'valt buiten het domein of is niet positief')
    for (const key of ['symbolX', 'symbolY', 'nameX', 'nameY', 'xLabel', 'yLabel']) text(lab[key], `${where}.lab.${key}`)
    for (const key of ['unitX', 'unitY']) {
      if (lab[key] !== undefined) requireField(typeof lab[key] === 'string', `${where}.lab.${key}`, 'verwacht tekst')
    }
  }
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
  if (figure?.type === 'linear-function') {
    number(figure.a, `${where}.visualization.a`)
    number(figure.b, `${where}.visualization.b`)
    if (figure.domain !== undefined) checkSpan(figure.domain, `${where}.visualization.domain`)
    if (figure.range !== undefined) checkSpan(figure.range, `${where}.visualization.range`)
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
  list(board.objectives, 'board.objectives').forEach((goal, i) => fields(goal, `board.objectives[${i}]`, ['prefix', 'verb', 'suffix']))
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
    for (const card of list(phase.cards, `fase ${phase.id}.cards`)) {
      const where = `fase ${phase.id} · kaart "${card?.id ?? '?'}"`
      unique(ids, card?.id, `${where}.id`)
      checkCard(card, where)
      if (card.kind === 'guided') {
        hasLink = true
        requireField(card.path === entry.guidedPath, `${where}.path`, `verschilt van guidedPath: ${entry.guidedPath ?? 'ontbreekt'}`)
      }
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
