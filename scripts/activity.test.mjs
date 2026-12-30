import assert from 'node:assert/strict'
import test from 'node:test'
import { parseMathText } from '../src/guided/math.js'
import { splitActivityText } from '../src/abc/activity-text.js'

test('ActivityText: nadruk splitst nooit binnen een expliciete KaTeX-formule', () => {
  const text = String.raw`Bereken de oppervlakte \(A_2\).`
  assert.deepEqual(splitActivityText(text, ['A']), [{ text, emphasis: false }])

  const single = splitActivityText(text, ['oppervlakte'])
  assert.deepEqual(single, [
    { text: 'Bereken de ', emphasis: false },
    { text: 'oppervlakte', emphasis: true },
    { text: String.raw` \(A_2\).`, emphasis: false },
  ])

  for (const parts of [splitActivityText(text, ['A']), single]) {
    assert.equal(parts.map(part => part.text).join(''), text)
    const parsed = parts.flatMap(part => parseMathText(part.text))
    assert.ok(parsed.every(part => part.type !== 'error'))
    const math = parsed.filter(part => part.type === 'math')
    assert.equal(math.length, 1)
    assert.equal(math[0].formula, 'A_2')
    assert.match(math[0].html, /<math/)
  }
})

test('ActivityText: meerdere formules blijven intact; nadruk geldt alleen buiten formules', () => {
  const text = String.raw`Gebruik \(A = l \cdot b\) en \(b = 4\,\mathrm{cm}\). Bij dubbele lengte verdubbelt de oppervlakte van \(A\) naar \(2A\).`
  const parts = splitActivityText(text, ['A', '2A', 'lengte', 'oppervlakte'])
  assert.equal(parts.map(part => part.text).join(''), text)
  assert.deepEqual(parts.filter(part => part.emphasis).map(part => part.text), ['lengte', 'oppervlakte'])

  const parsed = parts.flatMap(part => parseMathText(part.text))
  assert.ok(parsed.every(part => part.type !== 'error'))
  const math = parsed.filter(part => part.type === 'math')
  assert.equal(math.length, 4)
  assert.ok(math.every(part => part.html.includes('<math')))
})

test('ActivityText: overlappende termen kiezen de vroegste en langste match zonder tekstverlies', () => {
  const text = 'De oppervlakte precies verdubbelt; de oppervlakte halveert.'
  const parts = splitActivityText(text, ['oppervlakte', 'precies', 'oppervlakte precies verdubbelt', 'oppervlakte halveert', 'halveert'])
  assert.equal(parts.map(part => part.text).join(''), text)
  assert.deepEqual(parts, [
    { text: 'De ', emphasis: false },
    { text: 'oppervlakte precies verdubbelt', emphasis: true },
    { text: '; de ', emphasis: false },
    { text: 'oppervlakte halveert', emphasis: true },
    { text: '.', emphasis: false },
  ])

  const overlap = splitActivityText('ababc', ['abc', 'bc', 'ab'])
  assert.equal(overlap.map(part => part.text).join(''), 'ababc')
  assert.deepEqual(overlap.filter(part => part.emphasis).map(part => part.text), ['ab', 'abc'])

  assert.deepEqual(splitActivityText('', ['oppervlakte']), [])
  assert.deepEqual(splitActivityText('oppervlakte', ['', null, 42, 'oppervlakte', 'oppervlakte']), [{ text: 'oppervlakte', emphasis: true }])
  assert.deepEqual(splitActivityText(String.raw`\(A\) is oppervlakte`, ['A', 'oppervlakte']), [
    { text: String.raw`\(A\) is `, emphasis: false },
    { text: 'oppervlakte', emphasis: true },
  ])
})

test('ActivityText: displayformules en onvolledige formules blijven ongemoeid', () => {
  const display = String.raw`Bereken \[A_2 = \frac{l_1}{l_2} A_1\] met oppervlakte.`
  const parts = splitActivityText(display, ['A', 'oppervlakte'])
  assert.equal(parts.map(part => part.text).join(''), display)
  assert.deepEqual(parts.filter(part => part.emphasis).map(part => part.text), ['oppervlakte'])
  const math = parts.flatMap(part => parseMathText(part.text)).find(part => part.type === 'math')
  assert.equal(math.display, true)
  assert.match(math.html, /<math/)

  const broken = String.raw`Bereken \(A_2.`
  assert.deepEqual(splitActivityText(broken, ['A']), [{ text: broken, emphasis: false }])
  assert.throws(() => parseMathText(broken), /sluitteken/)
})
