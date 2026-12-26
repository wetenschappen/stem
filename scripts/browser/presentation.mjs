import assert from 'node:assert/strict'
import { runBrowser } from '../lib/browser-harness.mjs'
import { createBoardHelpers, isMainModule } from './helpers.mjs'

export async function run() {
  await runBrowser('stem-demo-presentation', async ctx => {
    const {
      command, evaluate, action, waitFor, screenshot,
      boardUrl, text, hit, key, press, pickerOpen, open, at,
      visiblePicker, unlockPicker, overviewAfterPresentation, exceptions,
    } = createBoardHelpers(ctx)

    await command('Emulation.clearDeviceMetricsOverride')
    await open('lessen/druk-en-volume/')
    await at(boardUrl, '.agenda h1')
    await command('Page.bringToFront')
    const nativeFullscreen = await command('Runtime.evaluate', {
      expression: 'document.documentElement.requestFullscreen().then(() => true, () => false)',
      userGesture: true, awaitPromise: true, returnByValue: true,
    }).then(response => response.result.value === true)
    await hit('#abc-card-uitleg')
    await waitFor(() => evaluate('!!document.querySelector(".ppt-stage h2")'), 'presentatie vanaf de ABC-tegel')
    assert.ok(await evaluate('document.querySelector(".abc-board").inert'))
    assert.equal(await evaluate('!!document.querySelector(".activity-sheet")'), false, 'De presentatietegel opent geen tussenscherm')
    assert.equal(await evaluate('[...document.querySelectorAll(".abc-board button")].some(button => button.textContent.includes("Open presentatie"))'), false)
    assert.match(await text('.ppt-stage'), /Druk en volume/)
    await visiblePicker()
    await unlockPicker()
    await key('ArrowRight')
    assert.match(await text('.ppt-stage'), /Druk en volume/, 'Pijltjes in naamkiezer bedienen de presentatie niet')
    await key('Escape')
    assert.equal(await pickerOpen(), false)
    assert.match(await text('.ppt-stage'), /Druk en volume/, 'Escape sluit alleen de naamkiezer')
    await key('ArrowRight')
    await waitFor(() => evaluate('!!document.querySelector(".ppt-stage h3")'), 'stappendia')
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
    await waitFor(() => evaluate('!!document.querySelector(".ppt-stage h2")'), 'presentatie opnieuw openen')
    assert.match(await text('.ppt-stage'), /Druk en volume/)
    await hit('[aria-label="Presentatie"] [aria-label="Sluiten"]')
    await overviewAfterPresentation('X sluit de presentatie')
    if (xCloseStartsInFullscreen) {
      assert.equal(await evaluate('Boolean(document.fullscreenElement)'), true, 'Sluiten laat vooraf bestaande fullscreen intact')
    } else {
      await waitFor(() => evaluate('!document.fullscreenElement'), 'eigen fullscreen na X verlaten')
    }

    await hit('#abc-card-uitleg')
    await waitFor(() => evaluate('!!document.querySelector(".ppt-stage h2")'), 'presentatie voor fullscreenchange')
    if (await evaluate('Boolean(document.fullscreenElement)')) {
      await evaluate('document.exitFullscreen().then(() => true, () => false)')
    } else {
      await action("document.dispatchEvent(new Event('fullscreenchange'))")
    }
    await overviewAfterPresentation('fullscreenchange sluit de presentatie')
    assert.equal(await evaluate('Boolean(document.fullscreenElement)'), false)
    assert.deepEqual(exceptions, [])
  })
}

if (isMainModule(import.meta.url)) await run()
