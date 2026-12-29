import assert from 'node:assert/strict'
import test from 'node:test'
import { lessons } from '../src/data/catalog.js'
import { leerplannen, leerplandoelen, leerplandoelById, leerplandoelForLesson } from '../src/data/leerplandoelen.js'

const math = lessons.filter(lesson => lesson.subjectId === 'wiskunde')

test('De register bevat de 86 leerplandoelen uit de twee leerplannen', () => {
  assert.deepEqual(Object.keys(leerplannen), ['I-Wis-a', "II-WisS''-d"])
  const first = leerplandoelen.filter(item => item.plan === 'I-Wis-a')
  const second = leerplandoelen.filter(item => item.plan === "II-WisS''-d")
  assert.equal(first.length, 37)
  assert.equal(second.length, 49)
  assert.equal(leerplandoelen.length, 86)
  assert.equal(new Set(leerplandoelen.map(item => item.id)).size, 86)
  assert.deepEqual(first.map(item => item.code), Array.from({ length: 37 }, (_, i) => `LPD ${i + 1}`))
  const codes = second.map(item => item.code)
  for (const code of ['LPD 1', 'LPD 15+', 'LPD 32+', 'LPD 40', 'LPD B1', 'LPD B6', 'LPD K1', 'LPD K3']) {
    assert.ok(codes.includes(code), code)
  }
  assert.equal(second.filter(item => item.kind === 'differentieel').length, 6)
  assert.deepEqual(second.filter(item => item.kind === 'keuze').map(item => item.code), ['LPD K1', 'LPD K2', 'LPD K3'])
  assert.equal(leerplandoelen.filter(item => item.kind === 'verplicht').length, 77)
})

test('Elk leerplandoel registreert doelcode, leerlingen, titel en officiële doeltekst', () => {
  for (const item of leerplandoelen) {
    assert.match(item.code, /^LPD (?:[BK])?\d+\+?$/, item.id)
    assert.ok(item.title.length > 3, item.id)
    assert.match(item.goal, /^De leerlingen/, item.id)
    assert.ok(item.goal.endsWith('.'), item.id)
    assert.doesNotMatch(item.goal, /Wenk|Duiding|Samenhang/, item.id)
    const plan = leerplannen[item.plan]
    assert.ok(plan, item.id)
    assert.ok(item.audience.startsWith(plan.audience), item.id)
    assert.equal(item.plan, item.id.slice(0, item.id.lastIndexOf(':')))
    assert.equal(item.code, `LPD ${item.id.slice(item.id.lastIndexOf(':') + 1)}`)
    if (item.kind === 'keuze') assert.match(item.audience, /keuzedeel/)
    if (item.kind === 'differentieel') assert.match(item.audience, /differentieel doel/)
  }
  assert.match(leerplannen['I-Wis-a'].title, /1ste graad A-stroom/)
  assert.match(leerplannen["II-WisS''-d"].title, /B\+S'' \(5 uur\)/)
  assert.equal(leerplandoelById('I-Wis-a:8').title, 'Rationale getallen ordenen')
  assert.equal(leerplandoelById('bestaat-niet'), null)
})

test('Elk leerplandoel is gekoppeld aan een bestaande wiskundeles in de catalogus', () => {
  const missing = leerplandoelen.filter(item => !lessons.some(lesson => lesson.id === item.lessonId))
  assert.deepEqual(missing.map(item => `${item.id} → ${item.lessonId}`), [],
    'elk leerplandoel heeft een les in de catalogus')
  for (const item of leerplandoelen) {
    const entry = lessons.find(lesson => lesson.id === item.lessonId)
    assert.equal(entry.subjectId, 'wiskunde', item.id)
    assert.equal(entry.lpd, item.id, `${entry.id} registreert ${item.id}`)
    assert.equal(leerplandoelForLesson(entry.id)?.id, item.id)
    for (const extraId of item.extraLessonIds ?? []) {
      const extra = lessons.find(lesson => lesson.id === extraId)
      assert.ok(extra, `${item.id}: extra les ${extraId} staat in de catalogus`)
      assert.equal(extra.lpd, item.id, `${extraId} hoort bij ${item.id}`)
    }
  }
})

test('Elke wiskundeles registreert een geldig leerplandoel en een eigen route', () => {
  for (const entry of math) {
    assert.ok(entry.lpd, `${entry.id} mist een leerplandoel`)
    const item = leerplandoelById(entry.lpd)
    assert.ok(item, `${entry.id}: onbekend leerplandoel ${entry.lpd}`)
    assert.ok(item.lessonId === entry.id || (item.extraLessonIds ?? []).includes(entry.id),
      `${entry.id} is niet geregistreerd bij ${item.id}`)
    assert.match(entry.path, /^lessen\/[a-z0-9-]+\/$/)
  }
  const fysica = lessons.filter(lesson => lesson.subjectId === 'fysica')
  assert.ok(fysica.every(lesson => lesson.lpd === undefined), 'de fysicademo heeft geen wiskunde-LPD')
  assert.equal(math.length >= 86, true, `${math.length} wiskundelessen`)
  assert.equal(new Set(math.map(entry => entry.lpd)).size, 86, 'elk LPD heeft minstens één eigen les')
})
