import assert from 'node:assert/strict'
import { runBrowser } from './lib/browser-harness.mjs'
import { demoPickerPassword } from '../src/data/demo-roster.js'

await runBrowser('stem-varianten', async ({ origin, command, evaluate, action, click, waitFor, exceptions }) => {
  const view = async (name, selector) => {
    await command('Page.navigate', { url: origin + 'scripts/fixtures/?view=' + name })
    await waitFor(() => evaluate(`!!document.querySelector(${JSON.stringify(selector)})`), name)
  }
  const hit = selector => action(`document.querySelector(${JSON.stringify(selector)}).click()`)
  const text = selector => evaluate(`document.querySelector(${JSON.stringify(selector)}).innerText`)
  const key = value => action(`document.activeElement.dispatchEvent(new KeyboardEvent('keydown', { key: ${JSON.stringify(value)}, bubbles: true }))`)
  const resize = (width, height) => command('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false })
  await command('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] })
  await resize(320, 410)
  await view('dialoog', 'button')
  await evaluate("document.querySelector('#typveld').focus()")
  await key('n')
  assert.equal(await evaluate('!!document.querySelector("dialog:modal")'), false)
  await click('Toolbox')
  assert.match(await text('.toolbox-dialog'), /geen hulpmiddelen/)
  await key('n')
  await action(`const field = document.querySelector('#picker-pass'); field.value = ${JSON.stringify(demoPickerPassword)}; field.dispatchEvent(new Event('input'))`)
  await click('Ontgrendel naamkiezer')
  assert.equal(await text('.picked-name'), 'Geen namen beschikbaar.')
  assert.equal(await evaluate('document.activeElement.innerText'), 'Sluiten')
  await key('Escape')
  assert.equal(await evaluate('!!document.querySelector(".toolbox-dialog:modal")'), true)

  await view('pad', '.guided-shell')
  await click('Start het leerpad')
  const answerWrong = async () => {
    await hit('.guided-option input')
    await click('Controleer mijn antwoord')
  }
  await answerWrong()
  assert.match(await text('.guided-feedback'), /Even opfrissen/)
  assert.equal(await evaluate("['.guided-option', '.guided-feedback', '.guided-question legend'].every(s => document.querySelector(s+' math'))"), true)
  await click('Verder')
  await answerWrong()
  await answerWrong()
  assert.equal(await evaluate('document.querySelector(".guided-help + button").disabled'), true)
  assert.doesNotMatch(await text('.guided-feedback'), /Kies opnieuw/)
  await hit('.guided-help input')
  await click('Verder met hulp mogelijk maken')
  assert.match(await text('.guided-feedback'), /Met hulp verder/)
  await click('Verder')
  assert.match(await text('.guided-sheet-wide'), /Model bij de opdracht/)
  assert.match(await text('.guided-strategy'), /Meet de straal/)
  assert.match(await text('.guided-notice'), /vaste eenheid/)
  assert.equal(await evaluate("document.querySelector('.guided-links a').target"), '_blank')
  await hit('.guided-support summary')
  assert.ok(await evaluate("!!document.querySelector('.guided-support[open] math')"))
  assert.ok(await evaluate(`(() => {
    const math = document.querySelector('.guided-math-block')
    const shell = document.querySelector('.guided-shell')
    return math.scrollWidth > math.clientWidth && shell.scrollWidth === shell.clientWidth
  })()`))
  await hit('.guided-checklist input')
  assert.equal(await evaluate('document.querySelector(".guided-forward button").disabled'), true)
  await hit('.guided-checklist label:last-child input')
  await click('Bekijk mijn afronding')
  assert.match(await text('.guided-sheet'), /met hulp verder/)

  assert.deepEqual(exceptions, [])
}, { dev: true })
