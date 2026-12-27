import assert from 'node:assert/strict'
import { runBrowser } from '../lib/browser-harness.mjs'
import { createBoardHelpers, isMainModule } from './helpers.mjs'

export async function run() {
  await runBrowser('stem-demo-presentation', async ctx => {
    const {
      origin, command, evaluate, action, waitFor, screenshot,
      boardUrl, text, hit, key, press, pickerOpen, open, at, resize,
      visiblePicker, unlockPicker, overviewAfterPresentation, exceptions,
    } = createBoardHelpers(ctx)

    const openingVisible = () => evaluate('document.querySelector(".ppt-stage h3")?.textContent === "Afspraken"')
    const presentationSettled = () => evaluate(`getComputedStyle(document.querySelector('[aria-label="Presentatie"]')).opacity === '1'`)

    await command('Emulation.clearDeviceMetricsOverride')
    await open('lessen/druk-en-volume/')
    await at(boardUrl, '.agenda h1')
    await command('Page.bringToFront')
    const nativeFullscreen = await command('Runtime.evaluate', {
      expression: 'document.documentElement.requestFullscreen().then(() => true, () => false)',
      userGesture: true, awaitPromise: true, returnByValue: true,
    }).then(response => response.result.value === true)
    await hit('#abc-card-uitleg')
    await waitFor(openingVisible, 'tuchtslide vanaf de ABC-tegel')
    assert.ok(await evaluate('document.querySelector(".abc-board").inert'))
    assert.equal(await evaluate('!!document.querySelector(".activity-sheet")'), false, 'De presentatietegel opent geen tussenscherm')
    assert.equal(await evaluate('[...document.querySelectorAll(".abc-board button")].some(button => button.textContent.includes("Open presentatie"))'), false)
    const rules = await evaluate(`[...document.querySelectorAll('.ppt-stage .discipline-column')].map(column => ({
      bullets: [...column.querySelectorAll('ul > li')].map(item => item.innerText),
      icon: !!column.querySelector('.discipline-icon svg'),
      iconLabel: column.querySelector('.discipline-icon')?.getAttribute('aria-label'),
    }))`)
    assert.equal(rules.length, 4)
    assert.ok(rules.every(rule => rule.bullets.length === 2 && rule.icon), 'Elk icoon heeft twee korte bullets')
    assert.match(rules[1].iconLabel, /boek/i)
    assert.match(rules[2].iconLabel, /wijsvinger/i)
    assert.match(rules[0].bullets.join(' '), /stil.*achter je stoel/i)
    assert.match(rules[1].bullets.join(' '), /jas.*cursus op de bank/i)
    assert.match(rules[2].bullets.join(' '), /(?:hand|vinger).*(?:op\b|omhoog)/i)
    assert.match(rules[3].bullets.join(' '), /teken van de leerkracht/i)
    assert.match(await text('.ppt-stage'), /50 min/)
    assert.equal(await evaluate('document.querySelector("[aria-label=\\"Vorige slide\\"]").disabled'), true)
    await waitFor(presentationSettled, 'de openingsdia is volledig zichtbaar')
    await screenshot('02-tuchtslide')
    await visiblePicker()
    await unlockPicker()
    await key('ArrowRight')
    assert.equal(await openingVisible(), true, 'Pijltjes in naamkiezer bedienen de presentatie niet')
    await key('Escape')
    assert.equal(await pickerOpen(), false)
    assert.equal(await openingVisible(), true, 'Escape sluit alleen de naamkiezer')
    await key('ArrowRight')
    await waitFor(() => evaluate('document.querySelector(".ppt-stage h2")?.textContent === "Druk en volume"'), 'lesdia na de tuchtslide')
    await key('ArrowLeft')
    await waitFor(openingVisible, 'teruggaan naar de tuchtslide')
    await key('ArrowRight')
    await key('ArrowRight')
    await waitFor(() => evaluate('[...document.querySelectorAll(".ppt-stage h3")].some(heading => heading.textContent === "Waarom stijgt de druk?")'), 'stappendia')
    assert.doesNotMatch(await text('.ppt-stage'), /aantal deeltjes blijft gelijk/)
    await key(' ')
    assert.match(await text('.ppt-stage'), /aantal deeltjes blijft gelijk/)
    assert.doesNotMatch(await text('.ppt-stage'), /gemiddeld even snel/)
    await key('ArrowLeft')
    assert.doesNotMatch(await text('.ppt-stage'), /aantal deeltjes blijft gelijk/)
    await screenshot('02-presentatie')
    await evaluate(`(() => {
      const spacer = document.createElement('div')
      spacer.id = 'presentation-scroll-test-spacer'
      spacer.style.height = '1600px'
      document.body.append(spacer)
      window.scrollTo(0, spacer.offsetTop)
    })()`)
    assert.ok(await evaluate('window.scrollY > 0'), 'De sluitproef start met een niet-nul scrollpositie')
    await press('Escape', 27)
    await overviewAfterPresentation('Escape sluit de presentatie')
    await evaluate("document.getElementById('presentation-scroll-test-spacer')?.remove()")
    if (!nativeFullscreen) await waitFor(() => evaluate('!document.fullscreenElement'), 'eigen fullscreen na Escape verlaten')

    let xCloseStartsInFullscreen = await evaluate('Boolean(document.fullscreenElement)')
    if (nativeFullscreen && !xCloseStartsInFullscreen) {
      xCloseStartsInFullscreen = await command('Runtime.evaluate', {
        expression: 'document.documentElement.requestFullscreen().then(() => true, () => false)',
        userGesture: true, awaitPromise: true, returnByValue: true,
      }).then(response => response.result.value === true)
    }
    await hit('#abc-card-uitleg')
    await waitFor(openingVisible, 'presentatie opent opnieuw op de tuchtslide')
    await hit('[aria-label="Presentatie"] [aria-label="Sluiten"]')
    await overviewAfterPresentation('X sluit de presentatie')
    if (xCloseStartsInFullscreen) {
      assert.equal(await evaluate('Boolean(document.fullscreenElement)'), true, 'Sluiten laat vooraf bestaande fullscreen intact')
    } else {
      await waitFor(() => evaluate('!document.fullscreenElement'), 'eigen fullscreen na X verlaten')
    }

    await hit('#abc-card-uitleg')
    await waitFor(openingVisible, 'tuchtslide voor fullscreenchange')
    if (await evaluate('Boolean(document.fullscreenElement)')) {
      await evaluate('document.exitFullscreen().then(() => true, () => false)')
    } else {
      await action("document.dispatchEvent(new Event('fullscreenchange'))")
    }
    await overviewAfterPresentation('fullscreenchange sluit de presentatie')
    assert.equal(await evaluate('Boolean(document.fullscreenElement)'), false)

    await open('lessen/eerstegraadsfuncties/')
    await at(origin + 'lessen/eerstegraadsfuncties/', '#abc-card-uitleg')
    await resize(1280, 720)
    await hit('#abc-card-uitleg')
    await waitFor(openingVisible, 'ook wiskunde begint op de tuchtslide')
    await waitFor(presentationSettled, 'de wiskundepresentatie is volledig zichtbaar')
    for (const [width, height] of [[1920, 1080], [1280, 720], [640, 360], [320, 410]]) {
      await resize(width, height)
      await evaluate('new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))')
      assert.ok(await evaluate(`(() => {
        const slide = document.querySelector('.ppt-stage')
        const canvas = slide.getBoundingClientRect()
        return [...slide.querySelectorAll('h3, li, svg')].every(element => {
          const box = element.getBoundingClientRect()
          return box.top >= Math.max(0, canvas.top) - 1
            && box.bottom <= Math.min(innerHeight, canvas.bottom) + 1
            && box.left >= Math.max(0, canvas.left) - 1
            && box.right <= Math.min(innerWidth, canvas.right) + 1
        })
      })()`), `Alle afspraken staan volledig in beeld bij ${width}×${height}`)
      await screenshot(`02-tuchtslide-${width}x${height}`)
    }
    await key('ArrowRight')
    await waitFor(() => evaluate('document.querySelector(".ppt-stage h2")?.textContent === "Eerstegraadsfuncties"'), 'lesdia wiskunde volgt op de tuchtslide')
    assert.deepEqual(exceptions, [])
  })
}

if (isMainModule(import.meta.url)) await run()
