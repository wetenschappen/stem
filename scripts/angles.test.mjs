import assert from 'node:assert/strict'
import test from 'node:test'
import { lessons } from '../src/data/catalog.js'
import { parseMathText } from '../src/guided/math.js'
import {
  angleSpan, angleType, arcLayout, checkAngleInput, formatAngle, labelDegrees, normalizeDegrees, parseAngleInput,
} from '../src/labs/angles.js'
import { validateLessons } from './lesson-contract.mjs'

test('Hoekberekeningen lopen tegen de klok in en herkennen de soorten hoeken', () => {
  assert.equal(normalizeDegrees(-30), 330)
  assert.equal(normalizeDegrees(360), 0)
  assert.equal(Object.is(normalizeDegrees(-360), 0), true)
  assert.equal(angleSpan(0, 48), 48)
  assert.equal(angleSpan(232, 0), 128)
  assert.equal(angleSpan(180, 35), 215)
  assert.equal(angleSpan(48, 48), 0)
  assert.deepEqual([0, 30, 90, 120, 180, 270, 360].map(value => angleType(value).name), [
    'nulhoek', 'scherpe hoek', 'rechte hoek', 'stompe hoek', 'gestrekte hoek', 'inspringende hoek', 'volle hoek',
  ])
  assert.equal(angleType(-1), null)
  assert.equal(angleType(361), null)
  assert.equal(formatAngle(48), '48°')
  assert.equal(formatAngle(32.5), '32,5°')
})

test('Labels: graden lezen en bogen verdelen over lagen zonder overlapping', () => {
  assert.equal(labelDegrees('48°'), 48)
  assert.equal(labelDegrees('1 = 48°'), 48)
  assert.equal(labelDegrees('32,5 °'), 32.5)
  assert.equal(labelDegrees('?'), null)
  assert.equal(labelDegrees('α'), null)

  const crossing = arcLayout([0, 48, 180, 228], [
    { from: 0, to: 1, label: '1 = 48°' },
    { from: 1, to: 2, label: '2' },
    { from: 2, to: 3, label: '3' },
    { from: 3, to: 0, label: '4' },
  ])
  assert.deepEqual(crossing.map(arc => arc.span), [48, 132, 48, 132])
  assert.deepEqual(crossing.map(arc => arc.level), [0, 0, 0, 0])
  assert.equal(crossing[3].mid, 294)

  const bisector = arcLayout([0, 27, 54], [
    { from: 0, to: 1, label: '27°' },
    { from: 1, to: 2, label: '27°' },
    { from: 0, to: 2, label: '?', unknown: true },
  ])
  assert.deepEqual(bisector.map(arc => arc.span), [27, 27, 54])
  assert.deepEqual(bisector.map(arc => arc.level), [0, 0, 1], 'de volledige hoek omsluit de halve hoeken')
})

test('Invoer van een hoek: leeg, ongeldig, fout en juist', () => {
  assert.equal(parseAngleInput('').kind, 'empty')
  assert.match(parseAngleInput(' ').message, /48°/)
  assert.equal(parseAngleInput('x').kind, 'invalid')
  assert.equal(parseAngleInput('-10').kind, 'invalid')
  assert.equal(parseAngleInput('400').kind, 'invalid')
  assert.equal(parseAngleInput('48°').value, 48)
  assert.equal(parseAngleInput('48 graden').value, 48)
  assert.equal(parseAngleInput('48,0').value, 48)
  assert.equal(parseAngleInput('132.5').value, 132.5)

  assert.equal(checkAngleInput('48', 48).kind, 'correct')
  assert.equal(checkAngleInput('48°', 48).kind, 'correct')
  assert.equal(checkAngleInput('132', 48).kind, 'incorrect')
  assert.equal(checkAngleInput('132', 48).message, 'Nog niet.')
  assert.equal(checkAngleInput('', 48).kind, 'empty')
  assert.equal(checkAngleInput('48x', 48).kind, 'invalid')
})

test('De twee hoeklessen gebruiken dezelfde bouwsteen met eigen wiskundewerk', async () => {
  for (const [id, title, answers, exitIndex] of [
    ['hoeken-bij-snijdende-rechten', 'Hoeken bij snijdende rechten', [48, 132, 63, 55], 0],
    ['bissectrice', 'De bissectrice van een hoek', [28, 41, 54], 0],
  ]) {
    const entry = lessons.find(lesson => lesson.id === id)
    assert.ok(entry, id)
    assert.equal(entry.title, title)
    assert.equal(entry.subjectId, 'wiskunde')
    assert.equal(entry.path, `lessen/${id}/`)
    await validateLessons([entry])
    const { board } = await entry.load()
    assert.equal(board.objectives.length, 3)
    assert.ok(board.objectives.every(goal => goal.prefix.startsWith('Ik kan ')))
    const cards = board.phases.flatMap(phase => phase.cards)
    assert.deepEqual(cards.map(card => card.kind), ['recall', 'presentation', 'lab', 'paper', 'exit', 'reflection'])
    const recall = cards.find(card => card.kind === 'recall')
    assert.equal(recall.thinkSeconds, 40)
    assert.equal(recall.questions.length, 2)
    const recallFigure = recall.questions.find(question => question.visualization)
    assert.equal(recallFigure.visualization.type, 'angle-figure')
    const lab = cards.find(card => card.kind === 'lab').lab
    assert.equal(lab.type, 'angles')
    assert.deepEqual(lab.tasks.map(task => task.answer), answers)
    for (const task of lab.tasks) {
      const unknown = task.arcs.filter(arc => arc.unknown)
      assert.equal(unknown.length, 1)
      assert.equal(unknown[0].label, '?')
      const span = angleSpan(task.rays[unknown[0].from], task.rays[unknown[0].to])
      assert.equal(span, task.answer, `${id}: figuur en verwachte hoek stemmen overeen`)
      assert.ok(task.hint && task.explanation)
      assert.doesNotThrow(() => parseMathText(task.explanation))
    }
    const exit = cards.find(card => card.kind === 'exit')
    assert.equal(exit.options.length, 4)
    assert.equal(exit.answerIndex, exitIndex)
    assert.equal(exit.visualization.type, 'angle-figure')
    const presentation = cards.find(card => card.kind === 'presentation')
    assert.ok(presentation.slides.some(slide => slide.layout === 'angle-figure'))
    for (const slide of presentation.slides) {
      if (slide.layout === 'angle-figure') {
        assert.ok(slide.figure.rays.length >= 2 && slide.figure.arcs.length >= 2)
        assert.doesNotThrow(() => parseMathText(slide.caption))
      }
      if (slide.layout === 'predict' || slide.layout === 'steps') {
        const content = [slide.question, slide.revealText, ...(slide.steps ?? []).map(step => step.text)].join(' ')
        assert.doesNotMatch(content, /\\\(|\\frac/, `${id}: geen platte LaTeX in v-html`)
      }
    }
  }
})

test('Lescontrole bewaakt richtingen, bogen, labels en de verwachte hoek', async () => {
  const entry = lessons.find(lesson => lesson.id === 'hoeken-bij-snijdende-rechten')
  const { board } = await entry.load()
  const original = structuredClone(board)
  const withLab = change => {
    const data = { board: structuredClone(original) }
    change(data.board.phases[1].cards.find(card => card.kind === 'lab').lab.tasks)
    return validateLessons([{ ...entry, load: async () => data }])
  }

  for (const [change, error] of [
    [tasks => { tasks[0].rays = [0, 0, 180, 228] }, /stijgende volgorde/],
    [tasks => { tasks[0].rays = [0, 48, 180, 360] }, /0° tot minder dan 360/],
    [tasks => { tasks[0].rays = [0] }, /twee tot acht halfrechten/],
    [tasks => { tasks[0].arcs[0].from = 9 }, /verwijst niet naar een halfrechte/],
    [tasks => { tasks[0].arcs[0].to = 0 }, /twee verschillende halfrechten/],
    [tasks => { tasks[0].arcs[0].label = '50°' }, /stemt niet overeen met de getekende hoek/],
    [tasks => { tasks[0].arcs[2].label = '3 = ?' }, /krijgt het label \?/],
    [tasks => { tasks[0].arcs[2].unknown = false }, /precies één te berekenen hoek/],
    [tasks => { tasks[0].arcs[1] = { ...tasks[0].arcs[1], label: '?', unknown: true } }, /precies één te berekenen hoek/],
    [tasks => { tasks[0].answer = 50 }, /verwachte hoek 50° verschilt van de getekende hoek 48°/],
    [tasks => { tasks[0].answer = 0 }, /hoek tussen 0° en 360°/],
    [tasks => { tasks[0].rayLabels = [{ ray: 7, label: 'b' }] }, /verwijst niet naar een halfrechte/],
    [tasks => { tasks[3].arcs[2].square = true; tasks[3].rays = [0, 35, 80] }, /rechtehoekteken/],
  ]) {
    await assert.rejects(withLab(change), error)
  }

  // Een vaste figuur zonder beschrijving of met een te groot number wordt geweigerd.
  const staticBoard = { board: structuredClone(original) }
  delete staticBoard.board.phases[0].cards[0].questions[1].visualization.description
  await assert.rejects(validateLessons([{ ...entry, load: async () => staticBoard }]), /description.*tekst ontbreekt/)
})
