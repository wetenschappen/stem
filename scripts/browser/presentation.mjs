import assert from 'node:assert/strict'
import { runBrowser } from '../lib/browser-harness.mjs'
import { createBoardHelpers, isMainModule } from './helpers.mjs'

export async function run() {
  await runBrowser('stem-demo-presentation', async ctx => {
    const {
      origin, command, evaluate, action, click, waitFor, screenshot,
      boardUrl, text, hit, key, press, pickerOpen, open, at, resize,
      visiblePicker, unlockPicker, overviewAfterPresentation, exceptions,
    } = createBoardHelpers(ctx)

    const openingVisible = () => evaluate('document.querySelector(".ppt-stage h3")?.textContent === "Afspraken"')
    const presentationSettled = () => evaluate(`getComputedStyle(document.querySelector('[aria-label="Presentatie"]')).opacity === '1'`)
    async function userClick(selector) {
      const response = await command('Runtime.evaluate', {
        expression: `(() => {
          const element = document.querySelector(${JSON.stringify(selector)})
          if (!element) throw Error('Niet gevonden: ' + ${JSON.stringify(selector)})
          element.click()
        })()`,
        userGesture: true, awaitPromise: true, returnByValue: true,
      })
      if (response.exceptionDetails) throw Error(response.exceptionDetails.exception?.description || response.exceptionDetails.text)
    }
    const expectFullscreen = (enabled, label) => waitFor(() => evaluate(`
      document.fullscreenElement === ${enabled ? 'document.documentElement' : 'null'}
        && document.querySelector('.full-toggle')?.getAttribute('aria-pressed') === '${enabled}'
        && !document.querySelector('.abc-focus')
    `), label)

    await resize(1280, 720)
    await open('lessen/eerstegraadsfuncties/')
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
      bullets: [...column.querySelectorAll('.discipline-keyword')].map(item => item.innerText),
      icon: !!column.querySelector('.discipline-icon svg'),
      iconLabel: column.querySelector('.discipline-icon')?.getAttribute('aria-label'),
    }))`)
    assert.equal(rules.length, 4)
    assert.ok(rules.every(rule => rule.bullets.length === 2 && rule.icon), 'Elk icoon heeft twee korte trefwoorden')
    assert.match(rules[1].iconLabel, /boek/i)
    assert.match(rules[2].iconLabel, /wijsvinger/i)
    assert.deepEqual(rules.map(rule => rule.bullets), [
      ['Stil binnen', 'Achter je stoel'],
      ['Jassen uit', 'Cursus op tafel'],
      ['Vinger omhoog', 'Beurt afwachten'],
      ['Teken leerkracht', 'Daarna opruimen'],
    ])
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
    await waitFor(() => evaluate('document.querySelector(".ppt-stage h2")?.textContent === "Eerstegraadsfuncties"'), 'lesdia na de tuchtslide')
    await key('ArrowLeft')
    await waitFor(openingVisible, 'teruggaan naar de tuchtslide')
    await key('ArrowRight')
    await waitFor(() => evaluate('document.querySelector(".ppt-stage h2")?.textContent === "Eerstegraadsfuncties"'), 'terug naar de lesdia')
    await key('ArrowRight')
    await waitFor(() => evaluate('[...document.querySelectorAll(".ppt-stage h3")].some(heading => heading.textContent === "Wat doen a en b?")'), 'stappendia')
    assert.doesNotMatch(await text('.ppt-stage'), /richtingscoëfficiënt/)
    await key(' ')
    assert.match(await text('.ppt-stage'), /a is de richtingscoëfficiënt/)
    assert.doesNotMatch(await text('.ppt-stage'), /b is de y-waarde/)
    await key('ArrowLeft')
    assert.doesNotMatch(await text('.ppt-stage'), /richtingscoëfficiënt/)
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

    // Regressie: handmatige fullscreen vanuit Wat weet je nog? → presentatie → sluiten
    // blijft op het ABC-bord staan, tot de leerkracht ze zelf uitschakelt.
    await command('Page.bringToFront')
    assert.equal(await evaluate('Boolean(document.fullscreenElement)'), false)
    await hit('#abc-card-voorspel')
    await waitFor(() => evaluate('!!document.querySelector(".ticket h1")'), 'Wat weet je nog? opent vanaf het ABC-overzicht')
    await userClick('.toolbar [aria-label="Schermvullend"]')
    await expectFullscreen(true, 'handmatige browserfullscreen vanuit Wat weet je nog?')
    await userClick('.ticket .stepnav button:last-child')
    await waitFor(openingVisible, 'presentatie vanaf Wat weet je nog?')
    assert.equal(await evaluate('document.fullscreenElement === document.documentElement'), true,
      'De presentatie start in de bestaande handmatige fullscreen')
    await hit('[aria-label="Presentatie"] [aria-label="Sluiten"]')
    await overviewAfterPresentation('sluiten vanuit Wat weet je nog? behoudt fullscreen')
    await expectFullscreen(true, 'ABC blijft schermvullend na het sluiten van de presentatie')
    await hit('#abc-card-voorspel')
    await waitFor(() => evaluate('!!document.querySelector(".ticket h1")'), 'Wat weet je nog? opent opnieuw in handmatige fullscreen')
    await click('Presentatie')
    await waitFor(openingVisible, 'presentatie opnieuw in handmatige fullscreen')
    await press('Escape', 27)
    await overviewAfterPresentation('Escape sluit de presentatie vanuit Wat weet je nog?')
    await expectFullscreen(true, 'ABC blijft schermvullend na Escape in de presentatie')
    await userClick('.toolbar [aria-label="Schermvullend"]')
    await expectFullscreen(false, 'de leerkracht schakelt schermvullend zelf uit')

    // Regressie: startte de presentatie zelf de browserfullscreen vanaf een
    // gewoon bord, dan sluit ze die bij het sluiten ook weer.
    await hit('#abc-card-voorspel')
    await waitFor(() => evaluate('!!document.querySelector(".ticket h1")'), 'Wat weet je nog? opent vanaf het gewone bord')
    assert.equal(await evaluate('Boolean(document.fullscreenElement)'), false)
    await userClick('.ticket .stepnav button:last-child')
    await waitFor(openingVisible, 'presentatie vanaf Wat weet je nog? op het gewone bord')
    await expectFullscreen(true, 'de presentatie start zelf browserfullscreen vanaf een gewoon bord')
    await hit('[aria-label="Presentatie"] [aria-label="Sluiten"]')
    await overviewAfterPresentation('X sluit de eigen fullscreen van de presentatie')
    await expectFullscreen(false, 'de eigen fullscreen van de presentatie sluit terug naar een gewoon bord')

    await open('lessen/eerstegraadsfuncties/')
    await at(origin + 'lessen/eerstegraadsfuncties/', '#abc-card-uitleg')
    await resize(1280, 720)
    await hit('#abc-card-uitleg')
    await waitFor(openingVisible, 'ook wiskunde begint op de tuchtslide')
    await waitFor(presentationSettled, 'de wiskundepresentatie is volledig zichtbaar')
    assert.ok(await evaluate(`(() => {
      const slide = document.querySelector('.ppt-stage')
      const width = slide.getBoundingClientRect().width
      const icons = [...slide.querySelectorAll('.discipline-symbol')].map(icon => icon.getBoundingClientRect())
      return icons.length === 4 && icons.every(icon =>
        icon.width >= width * .10 && Math.abs(icon.top - icons[0].top) < 1)
        && [...slide.querySelectorAll('.discipline-column li')].every(item =>
          item.offsetHeight <= Math.ceil(parseFloat(getComputedStyle(item).lineHeight)))
    })()`), 'Vier grote iconen op dezelfde hoogte, met één regel per afspraak')
    for (const [width, height] of [[1920, 1080], [1280, 720], [1024, 768], [901, 600]]) {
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
    await hit('[aria-label="Presentatie"] [aria-label="Sluiten"]')
    await overviewAfterPresentation('wiskundepresentatie gesloten')
    await waitFor(() => evaluate('!document.fullscreenElement'), 'eigen fullscreen van de wiskundepresentatie verlaten')

    // Regressie: de vaknaam op het wiskundebord is een link naar de STEM-startpagina.
    const subjectLink = await evaluate(`(() => {
      const link = document.querySelector('.toolbar .board-subject')
      return link ? {
        tag: link.tagName,
        href: link.href,
        accessibleName: link.getAttribute('aria-label') || link.innerText.trim(),
        text: link.textContent.trim(),
      } : null
    })()`)
    assert.equal(subjectLink?.tag, 'A', 'De vaknaam is een echte link')
    assert.equal(subjectLink.href, origin, 'De vaknaam linkt naar /stem/')
    assert.ok(subjectLink.accessibleName.startsWith('Wiskunde'),
      `De toegankelijke naam van de vaknaamlink begint met Wiskunde: ${JSON.stringify(subjectLink)}`)
    assert.equal(subjectLink.text, 'Wiskunde')
    await hit('.toolbar .board-subject')
    await at(origin, '.choice-fields')
    assert.deepEqual(exceptions, [])
  })
}

if (isMainModule(import.meta.url)) await run()
