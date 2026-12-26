import assert from 'node:assert/strict'
import test from 'node:test'
import { parseMathText } from '../src/guided/math.js'
import { splitActivityText } from '../src/abc/activity-text.js'
import { isHalfVolume, parseVolume, validateGasVolume } from '../src/abc/gas-volume.js'

test('ActivityText: nadruk splitst nooit binnen een expliciete KaTeX-formule', () => {
  const text = String.raw`Bereken de druk \(p_2\).`
  assert.deepEqual(splitActivityText(text, ['p']), [{ text, emphasis: false }])

  const single = splitActivityText(text, ['druk'])
  assert.deepEqual(single, [
    { text: 'Bereken de ', emphasis: false },
    { text: 'druk', emphasis: true },
    { text: String.raw` \(p_2\).`, emphasis: false },
  ])

  for (const parts of [splitActivityText(text, ['p']), single]) {
    assert.equal(parts.map(part => part.text).join(''), text)
    const parsed = parts.flatMap(part => parseMathText(part.text))
    assert.ok(parsed.every(part => part.type !== 'error'))
    const math = parsed.filter(part => part.type === 'math')
    assert.equal(math.length, 1)
    assert.equal(math[0].formula, 'p_2')
    assert.match(math[0].html, /<math/)
  }
})

test('ActivityText: meerdere formules blijven intact; nadruk geldt alleen buiten formules', () => {
  const text = String.raw`Gebruik \(p_1 V_1 = p_2 V_2\) en \(V_2 = 50\,\mathrm{mL}\). Bij dubbel volume daalt de druk van \(p\) naar \(p/2\).`
  const parts = splitActivityText(text, ['p', 'V', 'V_2', 'volume', 'druk', 'p/2'])
  assert.equal(parts.map(part => part.text).join(''), text)
  assert.deepEqual(parts.filter(part => part.emphasis).map(part => part.text), ['volume', 'druk'])

  const parsed = parts.flatMap(part => parseMathText(part.text))
  assert.ok(parsed.every(part => part.type !== 'error'))
  const math = parsed.filter(part => part.type === 'math')
  assert.equal(math.length, 4)
  assert.ok(math.every(part => part.html.includes('<math')))
})

test('ActivityText: overlappende termen kiezen de vroegste en langste match zonder tekstverlies', () => {
  const text = 'De druk precies verdubbelt; de druk halveert.'
  const parts = splitActivityText(text, ['druk', 'precies', 'druk precies verdubbelt', 'druk halveert', 'halveert'])
  assert.equal(parts.map(part => part.text).join(''), text)
  assert.deepEqual(parts, [
    { text: 'De ', emphasis: false },
    { text: 'druk precies verdubbelt', emphasis: true },
    { text: '; de ', emphasis: false },
    { text: 'druk halveert', emphasis: true },
    { text: '.', emphasis: false },
  ])

  const overlap = splitActivityText('ababc', ['abc', 'bc', 'ab'])
  assert.equal(overlap.map(part => part.text).join(''), 'ababc')
  assert.deepEqual(overlap.filter(part => part.emphasis).map(part => part.text), ['ab', 'abc'])

  assert.deepEqual(splitActivityText('', ['druk']), [])
  assert.deepEqual(splitActivityText('druk', ['', null, 42, 'druk', 'druk']), [{ text: 'druk', emphasis: true }])
  assert.deepEqual(splitActivityText(String.raw`\(p\) is druk`, ['p', 'druk']), [
    { text: String.raw`\(p\) is `, emphasis: false },
    { text: 'druk', emphasis: true },
  ])
})

test('ActivityText: displayformules en onvolledige formules blijven ongemoeid', () => {
  const display = String.raw`Bereken \[p_2 = \frac{V_1}{V_2} p_1\] met druk.`
  const parts = splitActivityText(display, ['p', 'druk'])
  assert.equal(parts.map(part => part.text).join(''), display)
  assert.deepEqual(parts.filter(part => part.emphasis).map(part => part.text), ['druk'])
  const math = parts.flatMap(part => parseMathText(part.text)).find(part => part.type === 'math')
  assert.equal(math.display, true)
  assert.match(math.html, /<math/)

  const broken = String.raw`Bereken \(p_2.`
  assert.deepEqual(splitActivityText(broken, ['p']), [{ text: broken, emphasis: false }])
  assert.throws(() => parseMathText(broken), /sluitteken/)
})

test('Gasvolume: isHalfVolume herkent alleen een echte halvering', () => {
  const halves = [
    ['100 mL', '50 mL'],
    ['100,0 mL', '50,00 mL'],
    ['100.0 mL', '50.0 mL'],
    ['100ml', '50 mL'],
    [' 100 mL ', ' 50 mL '],
    ['1 dm³', '0,5 dm³'],
  ]
  for (const [beforeVolume, afterVolume] of halves) {
    assert.equal(isHalfVolume(beforeVolume, afterVolume), true, `${beforeVolume} → ${afterVolume}`)
  }

  const notHalves = [
    ['100', '50'],
    ['100 mL', '50 ML'],
    ['100 kg', '50 kg'],
    ['100 mL', '100 mL'],
    ['100 mL', '25 mL'],
    ['100 mL', '75 mL'],
    ['100 mL', '200 mL'],
    ['90 mL', '60 mL'],
    ['100 mL', '0,05 L'],
    ['100 mL', '50'],
    ['0 mL', '0 mL'],
    ['-100 mL', '-50 mL'],
    ['100 mL', ''],
    ['', ''],
    ['abc', '50 mL'],
    ['100 mL', 'abc'],
    [undefined, undefined],
    [null, '50 mL'],
    [100, 50],
  ]
  for (const [beforeVolume, afterVolume] of notHalves) {
    assert.equal(isHalfVolume(beforeVolume, afterVolume), false, `${String(beforeVolume)} → ${String(afterVolume)}`)
  }

  assert.deepEqual(parseVolume('100 mL'), { amount: 100, unit: 'mL' })
  assert.equal(parseVolume('geen volume'), null)
})

test('Gasvolume: een andere verhouding geeft een duidelijke melding', () => {
  assert.deepEqual(validateGasVolume('100 mL', '50 mL'), { valid: true, message: '' })
  const invalid = validateGasVolume('100 mL', '60 mL')
  assert.equal(invalid.valid, false)
  assert.match(invalid.message, /halvering/)
  assert.match(invalid.message, /100 mL/)
  assert.match(invalid.message, /60 mL/)
})
