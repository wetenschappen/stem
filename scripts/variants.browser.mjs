import assert from 'node:assert/strict'
import { runBrowser } from './lib/browser-harness.mjs'
import { demoPickerPassword } from '../src/data/demo-roster.js'
import { secondLesson } from './fixtures/second-lesson.js'

await runBrowser('stem-varianten', async ({ origin, command, evaluate, action, click, waitFor, exceptions }) => {
  const view = async (name, selector) => {
    await command('Page.navigate', { url: origin + 'scripts/fixtures/?view=' + name })
    await waitFor(() => evaluate(`!!document.querySelector(${JSON.stringify(selector)})`), name)
  }
  const hit = selector => action(`document.querySelector(${JSON.stringify(selector)}).click()`)
  const text = selector => evaluate(`document.querySelector(${JSON.stringify(selector)}).innerText`)
  const key = value => action(`document.activeElement.dispatchEvent(new KeyboardEvent('keydown', { key: ${JSON.stringify(value)}, bubbles: true }))`)
  const resize = (width, height) => command('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false })
  const reducedMotion = { name: 'prefers-reduced-motion', value: 'reduce' }
  await command('Emulation.setEmulatedMedia', { features: [reducedMotion] })
  await resize(320, 410)
  await view('dialoog', 'button')
  await evaluate("document.querySelector('#typveld').focus()")
  await key('n')
  assert.equal(await evaluate('!!document.querySelector("dialog:modal")'), false)
  await evaluate('document.querySelector("button").focus()')
  await click('Toolbox')
  assert.equal(await text('.toolbox-dialog:modal .toolbox-scroll'), '', 'De lokale les zonder hulpmiddelen toont een leeg leesvlak')
  assert.equal(await evaluate('document.querySelectorAll(".toolbox-dialog:modal a").length'), 0)
  await command('Emulation.setEmulatedMedia', { features: [reducedMotion, { name: 'forced-colors', value: 'active' }] })
  for (const type of ['keyDown', 'keyUp']) {
    await command('Input.dispatchKeyEvent', { type, key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 })
  }
  assert.ok(await evaluate(`(() => {
    const region = document.activeElement
    const style = getComputedStyle(region)
    return matchMedia('(forced-colors: active)').matches && region.matches('.toolbox-scroll:focus-visible')
      && style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) >= 2
  })()`), 'De focusrand van het scrollvlak blijft zichtbaar bij geforceerde systeemkleuren')
  await command('Emulation.setEmulatedMedia', { features: [reducedMotion] })
  await key('n')
  await action(`const field = document.querySelector('#picker-pass'); field.value = ${JSON.stringify(demoPickerPassword)}; field.dispatchEvent(new Event('input'))`)
  await click('Ontgrendel naamkiezer')
  assert.equal(await text('.picked-name'), 'Geen namen beschikbaar.')
  assert.equal(await evaluate('document.activeElement.innerText'), 'Sluiten')
  await key('Escape')
  assert.equal(await evaluate('!!document.querySelector(".toolbox-dialog:modal")'), true)
  await key('Escape')
  assert.equal(await evaluate('!!document.querySelector(".toolbox-dialog:modal")'), false)
  assert.equal(await evaluate('document.activeElement.innerText'), 'Toolbox', 'Lege Toolbox sluit met focusherstel')

  await view('tekst', '#formule')
  assert.equal(await text('#formule strong'), 'druk')
  assert.equal(await evaluate(`document.querySelectorAll('#formule math').length`), 1)
  assert.equal(await evaluate(`!!document.querySelector('#formule [role=alert]')`), false)
  assert.match(await text('.volume-comparison[role=alert]'), /halvering.*100 mL.*75 mL/)
  assert.equal(await evaluate(`!!document.querySelector('.volume-comparison svg')`), false)

  const { board } = await secondLesson.load()
  const cards = board.phases.flatMap(phase => phase.cards)
  const openCard = kind => hit(`#abc-card-${cards.find(card => card.kind === kind).id}`)
  await resize(1280, 720)
  await view('bord', '.agenda h1')
  assert.equal(await text('.agenda h1'), board.title)
  await openCard('recall')
  assert.equal(await evaluate(`!!document.querySelector('.volume-comparison, .feedback-answer')`), false)
  assert.ok(await evaluate(`(() => {
    const layout = document.querySelector('.ticket-layout')
    return layout.querySelector('.ticket-copy').getBoundingClientRect().width > layout.clientWidth * .6
  })()`), 'Een opdracht zonder illustratie houdt geen lege halve kolom vrij')
  await click('Toon antwoord')
  assert.ok(await text('.feedback-answer'))
  await hit('.board-back')
  await openCard('recall')
  await click('Start denktijd')
  await waitFor(async () => await text('.think-digits') !== '0:30', 'denktijd loopt in de testles')
  await click('Presentatie')
  await waitFor(() => evaluate('document.querySelector(".ppt-stage h3")?.textContent === "Afspraken"'), 'tuchtslide vanuit de instap')
  assert.equal(await text('.think-digits'), '0:30', 'De presentatie stopt de lopende denktijd')
  assert.equal(await text('.think-status'), 'Denktijd')
  await key('Escape')
  await waitFor(() => evaluate('!document.querySelector(".ppt-stage") && !!document.querySelector(".agenda h1")'), 'terug naar het overzicht')
  await openCard('guided')
  assert.equal(await evaluate(`document.querySelector('.guided-launch a').href`), origin + secondLesson.guidedPath)

  await resize(320, 410)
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
