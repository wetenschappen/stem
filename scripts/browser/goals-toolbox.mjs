import assert from 'node:assert/strict'
import { runBrowser } from '../lib/browser-harness.mjs'
import { createBoardHelpers, isMainModule } from './helpers.mjs'

export async function run() {
  await runBrowser('stem-demo-goals-toolbox', async ctx => {
    const {
      origin, command, evaluate, click, waitFor, screenshot,
      boardUrl, resize, text, key, press, pickerOpen,
      open, at, sameModalPaper, hasBlurredBackdrop, checkContrast,
      reviewImages, checkGoalsLayout,
      visiblePicker, enterPassword, unlockPicker, exceptions,
    } = createBoardHelpers(ctx)

    async function checkGoalColors() {
      assert.ok(await evaluate(`[...document.querySelectorAll('.goal-card')].every(goal => {
        const color = selector => getComputedStyle(goal.querySelector(selector)).color
        return color('.goal-action') === color('.goal-sentence')
          && color('.goal-number') !== color('.goal-sentence')
      })`), 'Alleen de nummers hebben een accentkleur; de werkwoorden blijven in dezelfde inkt als de doeltekst')
    }

    async function checkToolboxLayout(width) {
      const metrics = await evaluate(`(() => {
        const rect = element => {
          const r = element.getBoundingClientRect()
          return { left: r.left, top: r.top, right: r.right, bottom: r.bottom, width: r.width, height: r.height }
        }
        const dialog = document.querySelector('.toolbox-dialog:modal')
        const scroll = document.querySelector('.toolbox-scroll')
        const links = [...document.querySelectorAll('.tool-link')].map(link => {
          const title = link.querySelector('.tool-link-title')
          const label = link.querySelector('.tool-link-label')
          const instruction = link.querySelector('.tool-link-instruction')
          const item = link.closest('.tool-item')
          const url = new URL(link.href)
          return {
            tag: link.tagName, title: title?.innerText.trim() ?? null,
            label: label?.innerText.trim(), labelSize: label && parseFloat(getComputedStyle(label).fontSize),
            instruction: instruction?.innerText.trim() ?? '', describedBy: link.getAttribute('aria-describedby'),
            itemBackground: getComputedStyle(item).backgroundColor, itemBorder: getComputedStyle(item).borderTopWidth,
            linkBackground: getComputedStyle(link).backgroundColor,
            rect: rect(link), href: url.href, protocol: url.protocol, host: url.hostname,
            target: link.getAttribute('target'), rel: link.rel,
          }
        })
        const close = document.querySelector('.toolbox-dialog .board-dialog-close')
        const closeStyle = getComputedStyle(close)
        return {
          viewport: { width: innerWidth, height: innerHeight }, dialog: rect(dialog),
          dialogOverflow: getComputedStyle(dialog).overflowY,
          dialogWidth: { client: dialog.clientWidth, content: dialog.scrollWidth },
          bodyOverflow: getComputedStyle(document.body).overflowY,
          root: { client: document.documentElement.clientWidth, content: document.documentElement.scrollWidth },
          scroll: { width: scroll.clientWidth, content: scroll.scrollWidth, height: scroll.clientHeight,
            contentHeight: scroll.scrollHeight, top: scroll.scrollTop, overflowX: getComputedStyle(scroll).overflowX,
            overflowY: getComputedStyle(scroll).overflowY, background: getComputedStyle(scroll).backgroundColor,
            color: getComputedStyle(scroll).color },
          links,
          disclosureCount: dialog.querySelectorAll('details, summary, .tool-disclosure').length,
          close: { ...rect(close), size: parseFloat(closeStyle.fontSize), family: closeStyle.fontFamily,
            background: closeStyle.backgroundColor, border: closeStyle.borderTopWidth },
        }
      })()`)
      assert.ok(metrics.dialog.width <= 576 + 1 && (width < 1280 || metrics.dialog.width < metrics.viewport.width / 2),
        `Toolbox blijft compact op ${width}px: ${JSON.stringify(metrics.dialog)}`)
      assert.ok(Math.abs((metrics.dialog.left + metrics.dialog.right) / 2 - metrics.viewport.width / 2) <= (width >= 1280 ? 1 : 16),
        `Toolbox staat gecentreerd bij ${width}px: ${JSON.stringify(metrics.dialog)}`)
      assert.ok(metrics.dialog.height <= metrics.viewport.height - 31, `Toolbox blijft binnen de viewport bij ${width}px`)
      assert.ok(metrics.close.height >= 54 && metrics.close.size >= 20 && metrics.close.size <= 24
        && metrics.close.family.includes('Kalam') && metrics.close.background === 'rgba(0, 0, 0, 0)'
        && metrics.close.border === '0px', `De sluitknop blijft ruim en handgetekend: ${JSON.stringify(metrics.close)}`)
      assert.equal(metrics.dialogOverflow, 'hidden', 'De dialog zelf krijgt geen tweede scrollbalk')
      assert.equal(metrics.bodyOverflow, 'hidden', 'De pagina achter de Toolbox scrollt niet mee')
      assert.ok(metrics.root.content <= metrics.root.client + 1 && metrics.dialogWidth.content <= metrics.dialogWidth.client + 1
        && metrics.scroll.content <= metrics.scroll.width + 1,
      `Geen horizontale overloop bij ${width}px: ${JSON.stringify({ root: metrics.root, dialog: metrics.dialogWidth, scroll: metrics.scroll })}`)
      assert.ok(metrics.scroll.overflowX === 'hidden' && metrics.scroll.overflowY === 'auto' && metrics.scroll.height > 0,
        `Toolbox heeft alleen een eigen verticale scroll: ${JSON.stringify(metrics.scroll)}`)
      assert.equal(metrics.scroll.background, 'rgba(0, 0, 0, 0)', 'De links staan rechtstreeks op het papier van het venster')
      assert.equal(metrics.scroll.color, 'rgb(23, 37, 43)', 'De directe links gebruiken donkere inkt')
      assert.deepEqual(metrics.links.map(link => link.label), ['GeoGebra', 'Desmos'],
        `De les toont alleen de directe hulpmiddellinks: ${JSON.stringify(metrics.links)}`)
      assert.equal(metrics.disclosureCount, 0, 'De Toolbox bevat geen uitklap- of disclosurebediening')
      assert.ok(metrics.links.every(link => link.tag === 'A' && link.rect.height >= 44
        && link.labelSize >= 21 && link.title === null && link.instruction === '' && link.describedBy === null
        && link.itemBackground === 'rgba(0, 0, 0, 0)' && link.itemBorder === '0px'
        && link.linkBackground === 'rgba(0, 0, 0, 0)'),
       `Elk hulpmiddel is enkel een directe merklink, zonder kaartvlak of beschrijving: ${JSON.stringify(metrics.links)}`)
      assert.ok(metrics.links.every(link => link.protocol === 'https:' && link.target === '_blank'
        && link.rel.split(/\s+/).includes('noopener') && link.rel.split(/\s+/).includes('noreferrer')),
      `Externe leslinks openen veilig in een nieuw tabblad: ${JSON.stringify(metrics.links.map(({ href, target, rel }) => ({ href, target, rel })))}`)
      assert.ok(metrics.links.every(link => link.label === 'GeoGebra'
        ? /(?:^|\.)geogebra\.org$/i.test(link.host)
        : /(?:^|\.)desmos\.com$/i.test(link.host)),
      `Elk merklabel verwijst naar het bijbehorende echte domein: ${JSON.stringify(metrics.links.map(({ label, host }) => ({ label, host })))}`)
    }

    async function checkMathGoalsLayout(width, height) {
      await resize(width, height)
      await evaluate('new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve(true))))')
      const metrics = await evaluate(`(() => {
        const rect = element => {
          const r = element.getBoundingClientRect()
          return { left: r.left, top: r.top, right: r.right, bottom: r.bottom, width: r.width, height: r.height }
        }
        const scroll = document.querySelector('.board-goals-scroll')
        const textInfo = element => ({ ...rect(element),
          clientWidth: element.clientWidth, scrollWidth: element.scrollWidth,
          clientHeight: element.clientHeight, scrollHeight: element.scrollHeight })
        const goals = [...document.querySelectorAll('.goal-card')]
        return {
          viewport: { width: innerWidth, height: innerHeight },
          conditionCount: document.querySelectorAll('.goal-condition').length,
          scroll: { ...rect(scroll), width: scroll.clientWidth, contentWidth: scroll.scrollWidth,
            height: scroll.clientHeight, contentHeight: scroll.scrollHeight },
          goals: goals.map(goal => ({ ...rect(goal), sentence: textInfo(goal.querySelector('.goal-sentence')) })),
          root: { client: document.documentElement.clientWidth, content: document.documentElement.scrollWidth },
        }
      })()`)
      assert.deepEqual(metrics.viewport, { width, height })
      assert.equal(metrics.conditionCount, 0, 'De wiskundedoelen hebben geen inleidende zin')
      assert.equal(metrics.goals.length, 3, 'Er blijven precies drie doelen zichtbaar')
      assert.ok(metrics.goals[0].top <= metrics.scroll.top + 24, 'De doelen beginnen direct bovenaan het leesvlak')
      assert.ok(metrics.scroll.contentWidth <= metrics.scroll.width + 1 && metrics.root.content <= metrics.root.client + 1,
        `Geen horizontale doelenoverloop bij ${width}×${height}: ${JSON.stringify(metrics)}`)
      assert.ok(metrics.scroll.contentHeight <= metrics.scroll.height + 1,
        `De drie doelen passen zonder scroll bij ${width}×${height}: ${JSON.stringify(metrics.scroll)}`)
      const text = metrics.goals.map(goal => goal.sentence)
      assert.ok(text.every(item => item.scrollWidth <= item.clientWidth + 1 && item.scrollHeight <= item.clientHeight + 2
        && item.left >= metrics.scroll.left - 1 && item.right <= metrics.scroll.right + 1
        && item.top >= metrics.scroll.top - 1 && item.bottom <= metrics.scroll.bottom + 1),
      `De doelen blijven volledig leesbaar binnen het vaste leesvlak: ${JSON.stringify(text)}`)
      assert.ok(metrics.goals.every((goal, index) => goal.top >= metrics.scroll.top - 1
        && goal.bottom <= metrics.scroll.bottom + 1
        && (index === 0 || goal.top > metrics.goals[index - 1].bottom)),
      `De drie doelen staan in volgorde en zonder scroll in beeld: ${JSON.stringify(metrics.goals)}`)
      if (width >= 1280 && height >= 720) {
        const minGap = Math.min(120, Math.max(48, height * .1))
        assert.ok(metrics.goals.slice(1).every((goal, index) => goal.top - metrics.goals[index].bottom >= minGap - 1),
          `Ook wiskundedoelen staan minimaal ${minGap}px uit elkaar op projectie: ${JSON.stringify(metrics.goals)}`)
      }
      await checkContrast('.goal-sentence', '.board-goals-sheet', `Wiskundedoelen op ${width}×${height}`)
    }

    // Doelen.
    await resize(1280, 720)
    await open('lessen/druk-en-volume/')
    await at(boardUrl, '.agenda h1')
    await evaluate("document.querySelector('.board-tools button').focus()")
    await press('Enter', 13)
    await waitFor(() => evaluate('document.activeElement.id === "goals-title"'), 'focus op de kop van de doelen')
    assert.equal(await text('#goals-title'), 'Onze lesdoelen')
    assert.ok(await evaluate('document.activeElement.tagName === "H2" && document.activeElement.getAttribute("tabindex") === "-1"'), 'Doelen openen met focus op de kop')
    assert.ok(await evaluate(`getComputedStyle(document.activeElement).boxShadow === 'none'
      && getComputedStyle(document.activeElement).outlineStyle === 'none'`), 'De gefocuste kop krijgt geen knopkader')
    assert.equal(await evaluate('document.querySelectorAll(".board-goals-dialog .board-dialog-head .marker-rule").length'), 0,
      'De doelenkop heeft geen decoratief krijtstreepje')
    assert.ok(await evaluate(`(() => {
      const line = getComputedStyle(document.querySelector('.board-goals-dialog .board-dialog-close'), '::after')
      return line.content !== 'none' && parseFloat(line.height) >= 3
    })()`), 'Het krijtstreepje blijft bij de sluitknop')
    await press('Tab', 9)
    assert.equal(await evaluate('document.activeElement.innerText'), 'Sluiten', 'Tab gaat van de kop naar Sluiten')
    assert.ok(await evaluate(`document.activeElement.matches('.board-dialog-close:focus-visible')
      && parseFloat(getComputedStyle(document.activeElement).outlineWidth) >= 3`), 'Sluiten heeft zichtbare toetsenbordfocus')
    await press('n', 78)
    await waitFor(pickerOpen, 'naamkiezer boven de doelen openen')
    assert.equal(await evaluate('document.activeElement.id'), 'picker-pass')
    await press('Escape', 27)
    assert.equal(await evaluate('document.activeElement.innerText'), 'Sluiten', 'Escape van de naamkiezer herstelt de doelenfocus')
    assert.equal(await evaluate('document.querySelector(".board-goals-dialog").classList.contains("lesson-paper")'), false)
    assert.ok(await sameModalPaper('.board-goals-sheet'), 'De binnenste sheet draagt hetzelfde papier als het ABC-bord')
    assert.ok(await hasBlurredBackdrop('.board-goals-dialog:modal'), 'De doelen behouden de donkere backdrop met blur(14px)')
    assert.ok(await evaluate(`(() => {
      const shell = document.querySelector('.board-goals-dialog:modal')
      const style = getComputedStyle(shell)
      return style.backgroundColor === 'rgba(0, 0, 0, 0)' && style.backgroundImage === 'none'
        && style.borderTopWidth === '0px' && style.boxShadow === 'none'
    })()`), 'De doelen-shell zelf is transparant en heeft geen paneelrand of schaduw')
    await checkContrast('.goal-condition', '.board-goals-sheet', 'Gezamenlijke voorwaarde op papier')
    await checkContrast('.goal-card .goal-sentence', '.board-goals-sheet', 'Ik-doel op papier')
    await checkContrast('.goal-card .goal-action', '.board-goals-sheet', 'Donker werkwoordaccent op papier')
    await checkContrast('.goal-card .goal-number', '.board-goals-sheet', 'Stiftcijfer op papier')
    await checkContrast('.board-dialog-title h2', '.board-goals-sheet', 'Marker op papier')
    await checkContrast('.board-dialog-close', '.board-goals-sheet', 'Ghost-knop op papier')
    await evaluate("document.querySelector('#goals-title').focus({ preventScroll: true })")
    await reviewImages('W3-doelen', false, checkGoalsLayout)
    const goals = await evaluate(`[...document.querySelectorAll('.goal-card .goal-sentence')]
      .map(sentence => sentence.innerText.replace(/\\s+/g, ' ').trim())`)
    assert.deepEqual(goals, [
      'Ik kan voorspellen wat er met de druk gebeurt als ik gas samendruk.',
      'Ik kan met een tekening van de deeltjes uitleggen waarom de druk verandert.',
      'Ik kan de nieuwe druk berekenen.',
    ])
    assert.equal(await text('.goal-condition'), 'De hoeveelheid gas en de temperatuur blijven gelijk.')
    assert.equal(await evaluate('document.querySelectorAll(".goal-card h3, .goal-card .goal-description, .goal-card .goal-evidence").length'), 0)
    assert.doesNotMatch(goals.join(' '), /verdubbelt|halveert|180\s*kPa|90\s*mL|120\s*kPa|p₂\s*=/i)
    for (const [width, height] of [[901, 600], [1024, 768], [1280, 640], [1366, 620], [1600, 700]]) {
      await resize(width, height)
      await evaluate('new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve(true))))')
      await checkGoalsLayout(width)
    }
    await resize(901, 600)
    await evaluate(`(() => {
      const scroll = document.querySelector('.board-goals-scroll')
      const spacer = document.createElement('div')
      spacer.id = 'goals-scroll-test-spacer'
      spacer.style.height = '700px'
      scroll.prepend(spacer)
      scroll.scrollTop = 0
    })()`)
    await checkGoalsLayout(901, { allowVerticalScroll: true })
    await evaluate("document.getElementById('goals-scroll-test-spacer')?.remove(); document.querySelector('.board-goals-scroll').scrollTop = 0")
    await evaluate("document.querySelector('.board-dialog-close').focus()")
    assert.ok(await evaluate(`(() => {
      const close = document.querySelector('.board-dialog-close').getBoundingClientRect()
      return document.activeElement.matches('.board-dialog-close')
        && close.left >= 0 && close.right <= innerWidth && close.top >= 0 && close.bottom <= innerHeight
    })()`), 'De sluitknop blijft bereikbaar bovenaan het doelenvenster')
    await resize(1024, 768)
    await command('Emulation.setPageScaleFactor', { pageScaleFactor: 2 })
    assert.equal(await evaluate('visualViewport.scale'), 2)
    await evaluate("document.querySelector('.board-dialog-close').focus()")
    assert.ok(await evaluate(`(() => {
      const close = document.querySelector('.board-dialog-close').getBoundingClientRect()
      return document.activeElement.matches('.board-dialog-close')
        && close.height >= 54 && close.left >= 0 && close.right <= innerWidth
        && close.top >= 0 && close.bottom <= innerHeight
    })()`), 'Sluiten blijft bij 200% zoom bereikbaar in de vaste kop')
    await command('Emulation.setPageScaleFactor', { pageScaleFactor: 1 })
    await evaluate('document.querySelector(".board-goals-scroll").scrollTop = 0')
    await press('Escape', 27)
    assert.equal(await evaluate("document.activeElement.innerText"), 'Doelen', 'Sluiten herstelt focus naar de oproepknop')
    const goalsCard = '#abc-card-terugblik'
    await evaluate(`document.querySelector('${goalsCard}').focus()`)
    await press('Enter', 13)
    await waitFor(() => evaluate('document.activeElement.id === "goals-title"'), 'focus op de kop vanuit Terugblik')
    assert.equal(await text('#goals-title'), 'Doelen bereikt?')
    await checkGoalsLayout(1024)
    assert.deepEqual(await evaluate(`[...document.querySelectorAll('.goal-card .goal-sentence')]
      .map(sentence => sentence.innerText.replace(/\\s+/g, ' ').trim())`), goals)
    assert.ok(await evaluate('!!document.querySelector(".agenda")'))
    await press('Escape', 27)
    assert.equal(await evaluate('document.activeElement.id'), 'abc-card-terugblik')
    await click('Doelen')
    assert.equal(await text('#goals-title'), 'Onze lesdoelen', 'De kopbalk houdt zijn eigen doelentitel na C2')
    await click('Sluiten')

    // Toolbox: alleen direct bruikbare leslinks, geen uitklapbediening of leerlingstappen.
    async function checkToolboxForCurrentLesson(label) {
      await evaluate("[...document.querySelectorAll('.board-tools button')].find(button => button.innerText === 'Toolbox').focus()")
      await press('Enter', 13)
      await waitFor(() => evaluate('!!document.querySelector(".toolbox-dialog:modal")'), `${label}: Toolbox openen`)
      assert.equal(await evaluate('document.activeElement.innerText'), 'Sluiten', 'Toolbox opent met focus op de sluitknop')
      assert.equal(await evaluate('document.querySelectorAll(".toolbox-dialog .board-dialog-head .marker-rule").length'), 0,
        'De Toolboxkop heeft geen decoratief krijtstreepje')
      assert.ok(await evaluate(`(() => {
        const line = getComputedStyle(document.querySelector('.toolbox-dialog .board-dialog-close'), '::after')
        return line.content !== 'none' && parseFloat(line.height) >= 3
      })()`), 'Het krijtstreepje blijft bij de sluitknop')
      assert.ok(await sameModalPaper('.toolbox-dialog:modal'))
      assert.ok(await hasBlurredBackdrop('.toolbox-dialog:modal'), 'Toolbox behoudt de donkere backdrop met blur(14px)')
      assert.ok(await evaluate(`(() => {
        const dialog = document.querySelector('.toolbox-dialog:modal')
        const style = getComputedStyle(dialog)
        const rect = dialog.getBoundingClientRect()
        return dialog.classList.contains('lesson-paper') && style.backgroundImage !== 'none'
          && Math.abs((rect.left + rect.right) / 2 - innerWidth / 2) <= 16
      })()`), 'Toolbox blijft gecentreerd op papier')
      await reviewImages(`W3-toolbox-${label}`, false, checkToolboxLayout)
      for (const [width, height] of [[901, 600], [1024, 768]]) {
        await resize(width, height)
        await checkToolboxLayout(width)
        await screenshot(`W3-toolbox-${label}-${width}x${height}`)
      }
      await resize(901, 600)
      const scrollReachable = await evaluate(`(() => {
        const pane = document.querySelector('.toolbox-scroll')
        const header = document.querySelector('.toolbox-dialog .board-dialog-head')
        const close = document.querySelector('.toolbox-dialog .board-dialog-close')
        const lastLink = document.querySelector('.tool-item:last-child .tool-link')
        const spacer = document.createElement('div')
        spacer.id = 'toolbox-scroll-test-spacer'
        spacer.style.height = '700px'
        pane.prepend(spacer)
        const before = header.getBoundingClientRect()
        pane.scrollTop = pane.scrollHeight
        const after = header.getBoundingClientRect()
        const closeRect = close.getBoundingClientRect()
        const paneRect = pane.getBoundingClientRect()
        const lastRect = lastLink.getBoundingClientRect()
        const result = {
          scrolled: pane.scrollTop > 0,
          headerFixed: Math.abs(before.top - after.top) < 1 && Math.abs(before.bottom - after.bottom) < 1,
          closeVisible: closeRect.top >= 0 && closeRect.bottom <= innerHeight,
          lastLinkReachable: lastRect.bottom > paneRect.top && lastRect.top < paneRect.bottom,
        }
        spacer.remove()
        pane.scrollTop = 0
        return result
      })()`)
      assert.ok(scrollReachable.scrolled && scrollReachable.headerFixed && scrollReachable.closeVisible && scrollReachable.lastLinkReachable,
        `Op 901×600 blijven de kop en laatste link bereikbaar in de interne scroll: ${JSON.stringify(scrollReachable)}`)
      await checkContrast('.tool-link-label', '.toolbox-dialog', 'Directe hulpmiddellink op papier')
      await checkContrast('.toolbox-dialog .board-dialog-close', '.toolbox-dialog', 'Toolbox-sluitknop op papier')
      await press('Tab', 9)
      assert.ok(await evaluate(`document.activeElement.matches(".toolbox-scroll:focus-visible")
        && parseFloat(getComputedStyle(document.activeElement).outlineWidth) >= 3`),
      'De interne scrollregio is toetsenbordbedienbaar met zichtbare focus')
      await press('Tab', 9)
      assert.ok(await evaluate(`document.activeElement.matches(".tool-link:focus-visible")
        && document.activeElement.querySelector(".tool-link-label").innerText === "GeoGebra"
        && parseFloat(getComputedStyle(document.activeElement).outlineWidth) >= 3`),
      'De eerste directe link krijgt toetsenbordfocus zonder disclosure')
      await press('Tab', 9)
      assert.ok(await evaluate(`document.activeElement.matches(".tool-link:focus-visible")
        && document.activeElement.querySelector(".tool-link-label").innerText === "Desmos"
        && parseFloat(getComputedStyle(document.activeElement).outlineWidth) >= 3`),
      'De tweede directe link krijgt toetsenbordfocus zonder extra bediening')
      await press('Escape', 27)
      assert.equal(await evaluate('!!document.querySelector(".toolbox-dialog:modal")'), false)
      assert.equal(await evaluate('document.activeElement.innerText'), 'Toolbox', 'Escape herstelt focus naar de Toolbox-knop')
      assert.ok(await evaluate('!!document.querySelector(".agenda, .activity-sheet")'), 'Na sluiten blijft de les zichtbaar')
      await click('Toolbox')
      await waitFor(() => evaluate('!!document.querySelector(".toolbox-dialog:modal")'), 'Toolbox opnieuw openen')
      assert.equal(await evaluate('document.activeElement.innerText'), 'Sluiten')
      await resize(1024, 768)
      await command('Emulation.setPageScaleFactor', { pageScaleFactor: 2 })
      assert.equal(await evaluate('visualViewport.scale'), 2)
      assert.ok(await evaluate(`(() => {
        const close = document.querySelector('.toolbox-dialog .board-dialog-close').getBoundingClientRect()
        return close.height >= 54 && close.left >= 0 && close.right <= innerWidth
          && close.top >= 0 && close.bottom <= innerHeight
      })()`), 'De sluitknop blijft op 200% vergroting bereikbaar')
      await command('Emulation.setPageScaleFactor', { pageScaleFactor: 1 })
      await click('Sluiten')
      assert.equal(await evaluate('document.activeElement.innerText'), 'Toolbox', 'Sluiten herstelt focus naar de oproepknop')
    }

    await checkToolboxForCurrentLesson('fysica')
    await open('lessen/eerstegraadsfuncties/')
    await at(origin + 'lessen/eerstegraadsfuncties/', '.agenda h1')
    await checkToolboxForCurrentLesson('wiskunde')

    // Naamkiezer.
    await visiblePicker()
    assert.equal(await evaluate(`getComputedStyle(document.querySelector('.name-picker:modal')).backgroundImage`), 'none')
    await reviewImages('W3-naamkiezer')
    await enterPassword('verkeerd')
    await click('Ontgrendel naamkiezer')
    assert.equal(await text('.name-picker [role=alert]'), 'Onjuist wachtwoord.')
    assert.equal(await evaluate('!!document.querySelector(".picked-name")'), false)
    const firstName = await unlockPicker()
    await click('Andere naam')
    const secondName = await text('.picked-name')
    assert.notEqual(secondName, firstName)
    await key('Escape')
    assert.equal(await pickerOpen(), false)

    // De wiskundedoelen beginnen direct onder de kop en passen zonder scroll.
    await open('lessen/eerstegraadsfuncties/')
    await at(origin + 'lessen/eerstegraadsfuncties/', '.agenda h1')
    await evaluate("document.querySelector('.board-tools button').focus()")
    await press('Enter', 13)
    await waitFor(() => evaluate('!!document.querySelector(".board-goals-dialog:modal .goal-card")'), 'wiskundedoelen')
    await checkGoalColors()
    for (const [width, height] of [[901, 600], [1024, 768], [1280, 720], [1920, 1080]]) {
      await checkMathGoalsLayout(width, height)
      await ctx.screenshot(`W3-wiskundedoelen-${width}`)
    }
    await click('Sluiten')
    assert.equal(await evaluate('document.activeElement.innerText'), 'Doelen', 'Wiskundedoelen sluiten en focus keert terug')
    await click('Doelen bereikt?')
    for (const [width, height] of [[901, 600], [1024, 768]]) await checkMathGoalsLayout(width, height)
    await click('Sluiten')
    assert.deepEqual(exceptions, [])
  })

  // De openbare lessen hebben directe links; de lokale fixture heeft er geen.
  await runBrowser('stem-demo-toolbox-empty', async ctx => {
    const { origin, command, evaluate, click, waitFor, exceptions } = createBoardHelpers(ctx)
    await command('Emulation.setDeviceMetricsOverride', { width: 1280, height: 720, deviceScaleFactor: 1, mobile: false })
    await command('Page.navigate', { url: origin + 'scripts/fixtures/?view=dialoog' })
    await waitFor(() => evaluate("!!document.querySelector('#typveld')"), 'Fixture voor lege Toolbox')
    await click('Toolbox')
    await waitFor(() => evaluate('!!document.querySelector(".toolbox-dialog:modal")'), 'Toolbox zonder hulpmiddellinks')
    assert.equal(await evaluate('document.querySelectorAll(".toolbox-dialog details, .toolbox-dialog summary, .tool-link").length'), 0)
    assert.equal(await evaluate('document.querySelector(".toolbox-scroll").innerText.trim()'), '')
    assert.equal(await evaluate('getComputedStyle(document.querySelector(".toolbox-scroll")).backgroundColor'), 'rgba(0, 0, 0, 0)')
    await click('Sluiten')
    assert.deepEqual(exceptions, [])
  }, { dev: true })
}

if (isMainModule(import.meta.url)) await run()
