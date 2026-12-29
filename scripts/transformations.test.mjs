import assert from 'node:assert/strict'
import test from 'node:test'
import { lessons } from '../src/data/catalog.js'
import { insideGrid, segmentLength, signedDoubleArea, snapPoint, transformPoint } from '../src/labs/transformations.js'
import { validateLessons } from './lesson-contract.mjs'

const entry = lessons.find(lesson => lesson.id === 'transformaties')
const mirror = { kind: 'reflection', axis: 'vertical', at: 7 }
const slide = { kind: 'translation', vector: [7, 1] }

async function lessonData() {
  const { board } = await entry.load()
  const cards = board.phases.flatMap(phase => phase.cards)
  return {
    board,
    cards,
    recall: cards.find(card => card.kind === 'recall'),
    slides: cards.find(card => card.kind === 'presentation').slides,
    lab: cards.find(card => card.kind === 'lab'),
    paper: cards.find(card => card.kind === 'paper'),
    exit: cards.find(card => card.kind === 'exit'),
  }
}

test('As- en vectortransformaties geven de verwachte plaats op het rooster', () => {
  assert.deepEqual(transformPoint([2, 2], mirror), [12, 2])
  assert.deepEqual(transformPoint([7, 2], mirror), [7, 2], 'punt op de spiegelas blijft staan')
  assert.deepEqual(transformPoint([2, 1], { kind: 'reflection', axis: 'horizontal', at: 3 }), [2, 5])
  assert.deepEqual(transformPoint([2, 2], slide), [9, 3])
  assert.deepEqual(transformPoint([3, 5], { kind: 'translation', vector: [-1, -3] }), [2, 2])
})

test('Lengtes blijven gelijk; alleen spiegeling wisselt de omloopzin', () => {
  const original = [[2, 3], [5, 2], [4, 4]]
  const [reflected, translated] = [mirror, slide].map(rule => original.map(point => transformPoint(point, rule)))
  for (const [a, b] of [[0, 1], [0, 2], [1, 2]]) {
    assert.equal(segmentLength(original[a], original[b]), segmentLength(reflected[a], reflected[b]))
    assert.equal(segmentLength(original[a], original[b]), segmentLength(translated[a], translated[b]))
  }
  assert.equal(signedDoubleArea(reflected), -signedDoubleArea(original))
  assert.equal(signedDoubleArea(translated), signedDoubleArea(original))
})

test('Slepen springt naar het rooster en blijft binnen het oefengebied', () => {
  const limits = { x: [1, 3], y: [1, 4] }
  assert.deepEqual(snapPoint([2.62, 1.4], limits), [3, 1])
  assert.deepEqual(snapPoint([-20, 15], limits), [1, 4])
  assert.ok(insideGrid([3, 1], [14, 6], 1))
  assert.equal(insideGrid([0, 4], [14, 6], 1), false)
})

test('De figuurbeschrijvingen geven de voorstelling, niet de conclusie', async () => {
  const { recall, slides, exit } = await lessonData()
  const a1 = recall.questions[0].visualization.description
  assert.match(a1, /A\(2; 2\)/)
  assert.match(a1, /kolom 7/)
  assert.doesNotMatch(a1, /5 vakjes|vijf vakjes|verschillende kanten|gelijk/)
  const spiegel = slides.find(slide => slide.title === 'Spiegelen om een as').figure.description
  assert.match(spiegel, /A′\(12; 2\)/)
  assert.match(spiegel, /A\(2; 2\)/)
  assert.doesNotMatch(spiegel, /gelijke afstand|loodrecht|keert om|gelijk/)
  const verschuif = slides.find(slide => slide.title === 'Verschuiven volgens een pijl').figure.description
  assert.match(verschuif, /A′\(9; 3\)/)
  assert.match(verschuif, /B′\(12; 3\)/)
  assert.doesNotMatch(verschuif, /blijft gelijk|keert om/)
  const ex = exit.visualization.description
  assert.match(ex, /A\(2; 1\)/)
  assert.match(ex, /A′\(12; 1\)/)
  assert.doesNotMatch(ex, /omloopzin|omgekeerd|keert om|rechtsom|linksom/)
})

test('B1 vraagt eerst een voorspelling en elk doel heeft werk in B of C', async () => {
  const { board, lab, paper, exit } = await lessonData()
  assert.equal(board.objectives.length, 3)
  assert.match(lab.heading, /Wat blijft gelijk/)
  assert.match(lab.prompt, /Voorspel/)
  assert.match(lab.prompt, /gelijk blijft/)
  assert.match(lab.prompt, /punt A/)
  assert.equal(lab.lab.rules.length, 2)
  assert.ok(paper.instructions.some(line => /spiegelbeeld/.test(line) && /hoekpunt/.test(line)))
  assert.ok(paper.instructions.some(line => /6 vakjes naar rechts/.test(line) && /omloopzin/.test(line)))
  assert.ok(paper.instructions.some(line => /lengte van AB/.test(line)))
  assert.match(exit.prompt, /omloopzin/)
  assert.equal(exit.options[exit.answerIndex], 'Even groot; de omloopzin keert om.')
})

test('Lescontrole bewaakt rooster, grenzen, projectiefiguur en exitticket', async () => {
  await validateLessons([entry])
  for (const [change, error] of [
    [({ lab }) => { lab.limits.x = [1, 6] }, /lab\.limits/],
    [({ lab }) => { lab.rules[1] = { ...lab.rules[1], vector: [20, 0] } }, /lab\.rules\[1\]/],
    [({ lab }) => { lab.rules[0] = { ...lab.rules[0], axis: 'schuin' } }, /lab\.rules\[0\]\.axis/],
    [({ lab }) => { lab.points = [[2, 2], [5, 2], [4, 2]] }, /lab\.points/],
    [({ slide }) => { slide.figure.description = '' }, /slides\[1\]\.figure\.description/],
    [({ exit }) => { exit.visualization.rule = { ...exit.visualization.rule, at: 12 } }, /visualization\.rule/],
  ]) {
    const { board } = await entry.load()
    const data = { board: structuredClone(board) }
    const cards = data.board.phases.flatMap(phase => phase.cards)
    change({ lab: cards.find(card => card.kind === 'lab').lab, slide: cards.find(card => card.kind === 'presentation').slides[1], exit: cards.find(card => card.kind === 'exit') })
    await assert.rejects(validateLessons([{ ...entry, load: async () => data }]), error)
  }
})
