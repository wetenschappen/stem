import assert from 'node:assert/strict'
import test from 'node:test'
import { lessons } from '../src/data/catalog.js'
import {
  insideGrid, pointInTriangle, segmentLength, signedDoubleArea, transformPoint,
} from '../src/labs/transformations.js'
import { validateLessons } from './lesson-contract.mjs'

test('Rotatie en puntspiegeling geven exacte roostercoördinaten', () => {
  const center = [5, 5]
  const turn90 = { kind: 'rotation', angle: 90, center }
  const turn180 = { kind: 'rotation', angle: 180, center }
  const turn270 = { kind: 'rotation', angle: 270, center }
  assert.deepEqual(transformPoint([3, 2], turn90), [8, 3])
  assert.deepEqual(transformPoint([6, 2], turn90), [8, 6])
  assert.deepEqual(transformPoint([5, 4], turn90), [6, 5])
  assert.deepEqual(transformPoint([3, 2], turn180), [7, 8])
  assert.deepEqual(transformPoint([3, 2], turn270), [2, 7])
  assert.deepEqual(transformPoint([5, 5], turn90), [5, 5], 'het centrum is een dekpunt')
  assert.deepEqual(transformPoint([2, 1], { kind: 'rotation', angle: 90, center: [0, 0] }), [-1, 2])
  assert.deepEqual(transformPoint([5, 2], { kind: 'rotation', angle: 90, center: [3, 3] }), [4, 5])
  assert.deepEqual(transformPoint([3, 2], { kind: 'point-reflection', center: [7, 3] }), [11, 4])
  assert.deepEqual(transformPoint([6, 2], { kind: 'point-reflection', center: [7, 3] }), [8, 4])
  assert.deepEqual(transformPoint([5, 4], { kind: 'point-reflection', center: [7, 3] }), [9, 2])
  assert.deepEqual(transformPoint([2, 5], { kind: 'point-reflection', center: [4, 3] }), [6, 1])
  assert.throws(() => transformPoint([1, 1], { kind: 'rotation', angle: 45, center: [0, 0] }), /Onbekende draaihoek/)
  assert.throws(() => transformPoint([1, 1], { kind: 'onbekend' }), /Onbekende transformatie/)
})

test('Rotatie en puntspiegeling bewaren lengtes en omloopzin', () => {
  const original = [[3, 2], [6, 2], [5, 4]]
  for (const rule of [
    { kind: 'rotation', angle: 90, center: [5, 5] },
    { kind: 'rotation', angle: 180, center: [5, 5] },
    { kind: 'point-reflection', center: [7, 3] },
  ]) {
    const image = original.map(point => transformPoint(point, rule))
    for (const [a, b] of [[0, 1], [0, 2], [1, 2]]) {
      assert.equal(segmentLength(original[a], original[b]), segmentLength(image[a], image[b]))
    }
    assert.equal(signedDoubleArea(image), signedDoubleArea(original), 'de omloopzin blijft gelijk')
    assert.ok(image.every(point => insideGrid(point, [14, 9], 1)))
  }
  assert.equal(pointInTriangle([5, 5], [[3, 2], [6, 2], [5, 4]]), false)
  assert.equal(pointInTriangle([4, 3], [[3, 2], [6, 2], [5, 4]]), true)
  assert.equal(pointInTriangle([5, 2], [[3, 2], [6, 2], [5, 4]]), true, 'op de rand telt als binnen')
})

test('De twee nieuwe meetkundelessen gebruiken hetzelfde transformatielab', async () => {
  for (const [id, title, kind, slideImages, exitImage] of [
    ['draaien-om-een-centrum', 'Draaien om een centrum', 'rotation', [[9, 2], [9, 4], [7, 3]], [10, 2]],
    ['puntspiegeling', 'Puntspiegeling', 'point-reflection', [[11, 4], [8, 4], [9, 2]], [12, 8]],
  ]) {
    const entry = lessons.find(lesson => lesson.id === id)
    assert.ok(entry, id)
    assert.equal(entry.title, title)
    assert.equal(entry.label, '2e jaar · Meetkunde')
    assert.equal(entry.subjectId, 'wiskunde')
    await validateLessons([entry])
    const { board } = await entry.load()
    assert.equal(board.objectives.length, 3)
    assert.ok(board.objectives.every(goal => goal.prefix.startsWith('Ik kan ')))
    const cards = board.phases.flatMap(phase => phase.cards)
    assert.deepEqual(cards.map(card => card.kind), ['recall', 'presentation', 'lab', 'paper', 'exit', 'reflection'])
    const recall = cards.find(card => card.kind === 'recall')
    assert.equal(recall.thinkSeconds, 40)
    assert.equal(recall.questions.length, 2)
    assert.equal(recall.questions[1].visualization.type, 'triangle-figure')
    const presentation = cards.find(card => card.kind === 'presentation')
    const figureSlide = presentation.slides.find(slide => slide.layout === 'triangle-figure')
    assert.equal(figureSlide.figure.rule.kind, kind)
    assert.deepEqual(figureSlide.figure.points.map(point => transformPoint(point, figureSlide.figure.rule)), slideImages)
    assert.ok(presentation.slides.some(slide => slide.layout === 'predict'))
    assert.ok(presentation.slides.some(slide => slide.layout === 'equation-solver'))
    for (const slide of presentation.slides) {
      if (slide.layout === 'predict' || slide.layout === 'steps') {
        const content = [slide.question, slide.revealText, ...(slide.steps ?? []).map(step => step.text)].join(' ')
        assert.doesNotMatch(content, /\\\(|\\frac/, `${id}: geen platte LaTeX in v-html`)
      }
    }
    const labCard = cards.find(card => card.kind === 'lab')
    assert.equal(labCard.lab.type, 'transformations')
    assert.equal(labCard.lab.rules.length, 1)
    assert.equal(labCard.lab.rules[0].kind, kind)
    const paper = cards.find(card => card.kind === 'paper')
    assert.equal(paper.instructions.length, 6)
    assert.equal(paper.extraInstructions.length, 1)
    const exit = cards.find(card => card.kind === 'exit')
    assert.equal(exit.options.length, 4)
    assert.equal(new Set(exit.options).size, 4)
    assert.equal(exit.answerIndex, 0)
    assert.equal(exit.options[0], `(${exitImage.join('; ')})`)
    assert.equal(exit.visualization.showImage, false, 'het beeld wordt niet weggegeven in het exitticket')
    assert.deepEqual(transformPoint(exit.visualization.points[0], exit.visualization.rule), exitImage)
    assert.notDeepEqual(exit.visualization.points, figureSlide.figure.points, 'het exitticket gebruikt een nieuw geval')
  }
})

test('Lescontrole bewaakt draaihoek, centrum en beeld buiten het rooster', async () => {
  const entry = lessons.find(lesson => lesson.id === 'draaien-om-een-centrum')
  const { board } = await entry.load()
  const original = structuredClone(board)
  const withBoard = change => {
    const data = { board: structuredClone(original) }
    change(data.board)
    return validateLessons([{ ...entry, load: async () => data }])
  }
  const labOf = data => data.phases[1].cards.find(card => card.kind === 'lab').lab
  const exitOf = data => data.phases[2].cards.find(card => card.kind === 'exit')

  for (const [change, error] of [
    [data => { labOf(data).rules[0].angle = 45 }, /draaihoek van 90, 180 of 270/],
    [data => { labOf(data).rules[0].center = [4, 3] }, /centrum mag niet binnen of op de driehoek/],
    [data => { labOf(data).rules[0].center = [0, 5] }, /minstens één vakje van de rand/],
    [data => { labOf(data).rules[0].kind = 'spiegel' }, /rotatie of puntspiegeling/],
    [data => { labOf(data).points = [[3, 2], [3, 2], [5, 4]] }, /niet ontaard/],
    [data => { labOf(data).rules = [{ ...labOf(data).rules[0] }, { ...labOf(data).rules[0] }] }, /dubbele waarde/],
    [data => {
      data.phases[0].cards[1].slides.find(slide => slide.layout === 'triangle-figure').figure.rule =
        { kind: 'rotation', angle: 90, center: [10, 6] }
    }, /beeldpunt/],
    [data => { exitOf(data).visualization.rule = { kind: 'rotation', angle: 90, center: [5, 3] } },
      /centrum mag niet binnen of op de driehoek/],
  ]) {
    await assert.rejects(withBoard(change), error)
  }
})
