import assert from 'node:assert/strict'
import { runBrowser } from '../lib/browser-harness.mjs'
import { createBoardHelpers, isMainModule } from './helpers.mjs'

const LAB_VIEWPORTS = [[901, 600], [1024, 768], [1280, 720], [1920, 1080]]

export async function run() {
  await runBrowser('stem-demo-math-lab', async ctx => {
    const {
      origin, command, evaluate, action, click, waitFor,
      resize, text, hit, press,
      open, at, boardPaper,
      checkPhase, exceptions,
    } = createBoardHelpers(ctx)

    const mathUrl = origin + 'lessen/eerstegraadsfuncties/'
    const mathListUrl = origin + 'lessen/?klas=demoklas&vak=wiskunde'

    const openStep = async id => {
      await hit(`.lab-step[data-step="${id}"]`)
      await waitFor(() => evaluate(`(() => {
        const tab = document.querySelector('.lab-step[data-step="${id}"]')
        const panel = tab && document.getElementById(tab.getAttribute('aria-controls'))
        return tab?.getAttribute('aria-selected') === 'true' && panel && getComputedStyle(panel).display !== 'none'
      })()`), `labstap ${id}`)
    }

    const checkLabFit = async (name, stepIds) => {
      for (const [width, height] of LAB_VIEWPORTS) {
        await resize(width, height)
        for (const stepId of stepIds) {
          await openStep(stepId)
          await evaluate('new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))')
          const metrics = await evaluate(`(() => {
            const rect = element => {
              const r = element.getBoundingClientRect()
              return { top: r.top, bottom: r.bottom, left: r.left, right: r.right, width: r.width, height: r.height }
            }
            const tab = document.querySelector('.lab-step[aria-selected="true"]')
            const panel = document.getElementById(tab.getAttribute('aria-controls'))
            const sheet = document.querySelector('.activity-sheet')
            const nav = document.querySelector('.stepnav')
            const activeChildren = [...panel.children].filter(el => getComputedStyle(el).display !== 'none' && el.getClientRects().length)
            const descendants = [...panel.querySelectorAll('*')].filter(el => getComputedStyle(el).display !== 'none' && el.getClientRects().length)
            return {
              doc: {
                clientWidth: document.documentElement.clientWidth,
                scrollWidth: document.documentElement.scrollWidth,
                clientHeight: document.documentElement.clientHeight,
                scrollHeight: document.documentElement.scrollHeight,
              },
              sheet: rect(sheet),
              nav: rect(nav),
              panel: rect(panel),
              panelScroll: {
                clientWidth: panel.clientWidth, scrollWidth: panel.scrollWidth,
                clientHeight: panel.clientHeight, scrollHeight: panel.scrollHeight,
              },
              tabs: [...document.querySelectorAll('.lab-step')].map(rect),
              controls: [...document.querySelectorAll('.parameter-control')]
                .filter(el => el.getClientRects().length).map(el => ({
                  ...rect(el),
                  buttons: [...el.querySelectorAll('button')].map(rect),
                })),
              stepButtons: [...panel.querySelectorAll('.lab-probe__button, .lab-feature, .lab-x-choice')]
                .filter(el => el.getClientRects().length).map(rect),
              functionLab: Boolean(document.querySelector('.function-lab')),
              formulaInBar: Boolean(document.querySelector('.lab-cockpit__bar .lab-formula')),
              formula: (() => {
                const el = panel.querySelector('.function-scene .lab-formula')
                if (!el || !el.getClientRects().length) return null
                return { ...rect(el), text: el.textContent.replace(/\\s+/g, '') }
              })(),
              plane: (() => {
                const el = panel.querySelector('.coordinate-plane')
                if (!el || !el.getClientRects().length) return null
                const [, , width, height] = el.getAttribute('viewBox').split(/\\s+/).map(Number)
                return { ...rect(el), viewWidth: width, viewHeight: height }
              })(),
              table: (() => {
                const el = panel.querySelector('.value-table-wrap')
                return el ? { clientWidth: el.clientWidth, scrollWidth: el.scrollWidth } : null
              })(),
              childrenInside: activeChildren.every(el => {
                const r = el.getBoundingClientRect()
                const p = panel.getBoundingClientRect()
                return r.top >= p.top - 1 && r.bottom <= p.bottom + 1
                  && r.left >= p.left - 1 && r.right <= p.right + 1
              }),
              descendantsInsideViewport: descendants.every(el => {
                const r = el.getBoundingClientRect()
                return r.width === 0 || (r.top >= -1 && r.left >= -1
                  && r.bottom <= innerHeight + 1 && r.right <= innerWidth + 1)
              }),
            }
          })()`)
          const label = `${name} bij ${width}×${height}, stap ${stepId}`
          assert.ok(metrics.doc.scrollWidth <= metrics.doc.clientWidth,
            `${label}: geen horizontale documentoverloop ${JSON.stringify(metrics.doc)}`)
          assert.ok(metrics.doc.scrollHeight <= metrics.doc.clientHeight + 1,
            `${label}: alles past zonder verticaal scrollen ${JSON.stringify(metrics.doc)}`)
          assert.ok(metrics.sheet.right <= width + 1 && metrics.sheet.bottom <= height + 1,
            `${label}: lesblad blijft binnen het scherm ${JSON.stringify(metrics.sheet)}`)
          assert.ok(metrics.nav.top >= 0 && metrics.nav.bottom <= height + 1,
            `${label}: lesnavigatie blijft zichtbaar ${JSON.stringify(metrics.nav)}`)
          assert.ok(metrics.panel.bottom <= metrics.nav.top + 1,
            `${label}: lab blijft boven de lesnavigatie ${JSON.stringify({ panel: metrics.panel, nav: metrics.nav })}`)
          assert.ok(metrics.panelScroll.scrollWidth <= metrics.panelScroll.clientWidth + 1
            && metrics.panelScroll.scrollHeight <= metrics.panelScroll.clientHeight + 1,
          `${label}: actieve labstap heeft geen eigen overloop ${JSON.stringify(metrics.panelScroll)}`)
          assert.ok(metrics.childrenInside, `${label}: alle onderdelen vallen binnen het actieve paneel`)
          assert.ok(metrics.descendantsInsideViewport, `${label}: alle zichtbare labonderdelen blijven binnen het scherm`)
          assert.ok(metrics.tabs.every(tab => tab.width >= 44 && tab.height >= 44
            && tab.left >= -1 && tab.right <= width + 1 && tab.top >= -1 && tab.bottom <= height + 1),
          `${label}: stappentabs zijn minstens 44 × 44 px en zichtbaar ${JSON.stringify(metrics.tabs)}`)
          assert.ok(metrics.stepButtons.every(button => button.width >= 44 && button.height >= 44
            && button.left >= metrics.panel.left - 1 && button.right <= metrics.panel.right + 1
            && button.top >= metrics.panel.top - 1 && button.bottom <= metrics.panel.bottom + 1),
          `${label}: labknoppen zijn minstens 44 × 44 px en staan binnen het paneel ${JSON.stringify(metrics.stepButtons)}`)
          if (metrics.functionLab) {
            if (stepId === 'vraag') assert.equal(metrics.stepButtons.length, 6, `${label}: zes proefknoppen`)
            if (stepId === 'kenmerken') assert.equal(metrics.stepButtons.length, 4, `${label}: vier kenmerken`)
            if (stepId === 'tabel') assert.equal(metrics.stepButtons.length, 5, `${label}: vijf x-knoppen`)
            assert.equal(metrics.formulaInBar, false, `${label}: de formule staat niet meer in de losse kopbalk van het lab`)
            assert.ok(metrics.plane, `${label}: de figuur is zichtbaar`)
            assert.ok(metrics.formula && metrics.formula.text.startsWith('f(x)='),
              `${label}: de formule staat zichtbaar bij de grafiek`)
            assert.ok(metrics.formula.top >= metrics.plane.top - 1
              && metrics.formula.left >= metrics.plane.left - 1
              && metrics.formula.right <= metrics.plane.right + 1
              && metrics.formula.bottom <= metrics.plane.bottom + 1,
            `${label}: de formule staat binnen de grafiek ${JSON.stringify({ formula: metrics.formula, plane: metrics.plane })}`)
            assert.ok(Math.abs(metrics.plane.viewWidth / metrics.plane.viewHeight
              - metrics.plane.width / metrics.plane.height) < .05,
            `${label}: de grafiek vult het beschikbare vlak ${JSON.stringify(metrics.plane)}`)
          }
          if (stepId === 'grafiek') {
            assert.ok(metrics.plane && metrics.plane.width > 60 && metrics.plane.height > 60
              && metrics.plane.bottom <= metrics.panel.bottom + 1 && metrics.plane.right <= metrics.panel.right + 1,
            `${label}: de grafiek is zichtbaar binnen het paneel ${JSON.stringify(metrics.plane)}`)
            assert.ok(metrics.controls.length >= 1 && metrics.controls.every(control =>
              control.bottom <= metrics.panel.bottom + 1 && control.right <= metrics.panel.right + 1
              && control.buttons.length >= 2
              && control.buttons.every(button => button.width >= 44 && button.height >= 44)),
            `${label}: de schuifregelaars zijn zichtbaar met knoppen van minstens 44 × 44 px ${JSON.stringify(metrics.controls)}`)
          }
          if (metrics.table) {
            assert.ok(metrics.table.scrollWidth <= metrics.table.clientWidth + 1,
              `${label}: de waardentabel past zonder horizontaal scrollen ${JSON.stringify(metrics.table)}`)
          }
        }
      }
      await resize(1280, 720)
    }

    // Start → Wiskunde → Eerstegraadsfuncties.
    await resize(1280, 720)
    await open('')
    await at(origin, '.choice-fields')
    await action(`document.querySelector('[name=vak][value="wiskunde"]').click()`)
    await click('Bekijk lessen')
    await at(mathListUrl, '.lesson-list')
    assert.equal(await text('.selection-context'), 'Demoklas · Wiskunde')
    const mathLink = `.lesson-card[href="${new URL(mathUrl).pathname}"]`
    assert.equal(await evaluate(`document.querySelector(${JSON.stringify(mathLink)})?.href`), mathUrl)
    await hit(mathLink)
    await at(mathUrl, '.agenda h1')
    assert.equal(await evaluate('document.querySelectorAll(".agenda .tile").length'), 6)
    assert.deepEqual(await evaluate(`[...document.querySelectorAll('.tile')].map(tile => tile.id)`), [
      'abc-card-voorspel', 'abc-card-uitleg', 'abc-card-lab', 'abc-card-schets', 'abc-card-exit', 'abc-card-terugblik',
    ])
    assert.ok(await evaluate(`[...document.querySelectorAll('.tile-copy strong')]
      .every(label => label.textContent.trim().length > 0)`), 'Elke kaart heeft een zichtbaar label')
    assert.ok(await evaluate(`document.querySelector('#abc-card-lab .tile-copy strong').textContent.trim() === 'Leerlab'`))
    const overviewPaper = await boardPaper()
    for (const [width, height] of LAB_VIEWPORTS) {
      await resize(width, height)
      assert.equal(await evaluate('document.documentElement.scrollWidth <= document.documentElement.clientWidth'),
        true, `Wiskundebord past bij ${width} px`)
    }
    await resize(1280, 720)

    // Doelen: hetzelfde venster vanuit het bord.
    await click('Doelen')
    await waitFor(() => evaluate('!!document.querySelector(".board-goals-dialog:modal .goal-card")'), 'doelen')
    assert.equal(await evaluate('document.querySelectorAll(".goal-card").length'), 3)
    await click('Sluiten')

    // Instap: de functiefiguur verschijnt; de inhoudelijke ticketcontrole loopt mee in de ticketproef.
    await hit('#abc-card-voorspel')
    await waitFor(() => evaluate('!!document.querySelector(".function-figure .coordinate-plane")'), 'instap met functiefiguur')
    assert.deepEqual(await boardPaper(), overviewPaper)
    await checkPhase('A Instap')
    assert.ok((await text('.ticket h1')).length > 0)
    await hit('.toolbar .board-back')
    await at(mathUrl, '.agenda h1')

    // Presentatie: het uitgewerkte voorbeeld met grafiek, waardentabel,
    // nulwaardeberekening en tekentabel stap voor stap controleren.
    await hit('#abc-card-uitleg')
    await waitFor(() => evaluate('!!document.querySelector(".ppt-stage")'), 'presentatie')
    const slideTitle = () => evaluate(`document.querySelector('.ppt-stage h3')?.textContent ?? ''`)
    const settleSlide = async () => {
      await evaluate('document.fonts.ready.then(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))')
      await waitFor(() => evaluate('!document.querySelector(".ppt-stage .slide-enter-active, .ppt-stage .slide-leave-active")'), 'dia staat stil')
    }
    const advanceToSlide = async title => {
      for (let attempt = 0; attempt < 20; attempt++) {
        if (await slideTitle() === title) return
        await press('ArrowRight', 39)
        await settleSlide()
      }
      assert.equal(await slideTitle(), title, `dia ${title}`)
    }
    const assertSlideFits = async label => {
      for (const [width, height] of LAB_VIEWPORTS) {
        await resize(width, height)
        await settleSlide()
        const problems = await evaluate(`(() => {
          const pane = document.querySelector('.ppt-stage .slide-copy')
          const issues = []
          if (pane.scrollWidth > pane.clientWidth + 1 || pane.scrollHeight > pane.clientHeight + 1) issues.push('overloop dia')
          if (pane.querySelector('.guided-math-error')) issues.push('onleesbare formule')
          const plot = pane.querySelector('.coordinate-plane')
          if (!plot) return issues
          const bounds = plot.getBoundingClientRect()
          const labels = [...plot.querySelectorAll('text')].filter(el => el.getClientRects().length)
          const boxes = labels.map(el => el.getBoundingClientRect())
          for (const [index, a] of boxes.entries()) {
            if (a.left < bounds.left - 1 || a.right > bounds.right + 1 || a.top < bounds.top - 1 || a.bottom > bounds.bottom + 1) {
              issues.push('afgesneden label: ' + labels[index].textContent)
            }
            const overlap = boxes.findIndex((b, other) => other > index
              && Math.min(a.right, b.right) - Math.max(a.left, b.left) > 2
              && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 2)
            if (overlap !== -1) issues.push('overlap: ' + labels[index].textContent + ' en ' + labels[overlap].textContent)
          }
          return issues
        })()`)
        assert.deepEqual(problems, [], `${label} bij ${width}×${height}`)
      }
      await resize(1280, 720)
    }

    await advanceToSlide('Lees de rechte af')
    assert.equal(await evaluate('document.querySelectorAll(".ppt-stage .linear-function-slide .coordinate-plane__curve").length'), 1)
    assert.deepEqual(await evaluate(`[...document.querySelectorAll('.ppt-stage .linear-function-slide .coordinate-plane__point-label')].map(label => label.textContent.trim())`),
      ['(0; -1)', '(0,5; 0)'])
    assert.equal(await evaluate(`document.querySelector('.ppt-stage .linear-function-slide .coordinate-plane').getAttribute('aria-label')`),
      'De grafiek van f(x) = 2x - 1 met het snijpunt met de y-as in (0; -1) en nulpunt (0,5; 0).')
    assert.match(await text('.ppt-stage .linear-function-slide'), /snijdt de y-as/)
    await assertSlideFits('Lees de rechte af')

    await advanceToSlide('Waardentabel van f(x) = 2x − 1')
    assert.deepEqual(await evaluate(`[...document.querySelectorAll('.ppt-stage .slide-copy table thead th')].map(cell => cell.textContent.trim())`),
      ['x', '−1', '0', '1', '2'])
    assert.deepEqual(await evaluate(`[...document.querySelectorAll('.ppt-stage .slide-copy table tbody td')].map(cell => cell.textContent.trim())`),
      ['f(x)', '−3', '−1', '1', '3'])
    assert.equal(await evaluate(`document.querySelector('.ppt-stage .value-table-calculation').textContent.replace(/\\s+/g, ' ').trim()`),
      'Berekening: f(1) = 2 · 1 − 1 = 1')
    await assertSlideFits('Waardentabel')

    await advanceToSlide('Bereken de nulwaarde')
    assert.equal(await evaluate('document.querySelectorAll(".ppt-stage .solver-rows li").length'), 1,
      'De nulwaardeberekening onthult eerst alleen de beginvergelijking')
    for (let step = 0; step < 3; step++) {
      await press('ArrowRight', 39)
      await settleSlide()
    }
    assert.equal(await evaluate('document.querySelectorAll(".ppt-stage .solver-rows li").length'), 4)
    assert.match(await text('.ppt-stage .solver-rows li:nth-child(3)'), /De nulwaarde is x = 1\/2 = 0,5\./)
    assert.match(await text('.ppt-stage .solver-rows li:nth-child(4)'), /Controle: het nulpunt is \(1\/2; 0\)\./)
    assert.equal(await evaluate('document.querySelectorAll(".ppt-stage .solver-equation .katex").length'), 4)
    await assertSlideFits('Bereken de nulwaarde')

    await advanceToSlide('Tekentabel van f(x) = 2x − 1')
    assert.deepEqual(await evaluate(`[...document.querySelectorAll('.ppt-stage .sign-table-slide thead th')].map(cell => cell.textContent.trim())`),
      ['x', 'x < 1/2', 'x = 1/2', 'x > 1/2'])
    assert.deepEqual(await evaluate(`[...document.querySelectorAll('.ppt-stage .sign-table-slide tbody td')].map(cell => [cell.dataset.sign, cell.textContent.trim()])`),
      [['-', '−'], ['0', '0'], ['+', '+']])
    const signSlideText = await text('.ppt-stage .sign-table-slide')
    assert.match(signSlideText, /Links van de nulwaarde/)
    assert.match(signSlideText, /f\(x\)\s*<\s*0/)
    assert.match(signSlideText, /Rechts/)
    assert.match(signSlideText, /f\(x\)\s*>\s*0/)
    assert.match(signSlideText, /Controle met de waardentabel/)
    assert.ok(await evaluate('document.querySelectorAll(".ppt-stage .sign-table-slide .katex").length >= 6'),
      'De tekentabel verklaart de tekens met formules')
    await assertSlideFits('Tekentabel')

    await press('Escape', 27)
    await waitFor(() => evaluate('!document.querySelector(".ppt-stage") && !!document.querySelector(".agenda h1")'), 'terug naar overzicht')

    // Leerlab en Oefeningen: de onderste lesnavigatie volgt de volgorde in kolom B.
    await hit('#abc-card-lab')
    await waitFor(() => evaluate('!!document.querySelector(".function-lab")'), 'leerlab')
    assert.deepEqual(await boardPaper(), overviewPaper)
    await checkPhase('B Verwerken')
    assert.equal(await evaluate('document.activeElement === document.querySelector(".activity-title")'), true)
    assert.match(await text('.activity-title'), /Verander a en b/)
    assert.equal(await evaluate('document.querySelector(".stepnav > button:last-child").textContent.trim()'), 'Oefeningen')
    await click('Oefeningen')
    await waitFor(() => evaluate('!!document.querySelector(".activity-title")'), 'schriftopdracht vanaf het leerlab')
    await checkPhase('B Verwerken')
    assert.ok(await evaluate('document.querySelectorAll(".tasks li").length >= 4'))
    assert.match(await text('.paper-reading > .tasks'), /Stel de tekentabel van f\(x\) = 2x − 3 op/)
    assert.match(await text('.paper-reading > .tasks'), /tekens links en rechts van de nulwaarde verschillen/)
    assert.equal(await evaluate('!!document.querySelector(".volume-comparison")'), false)
    assert.equal(await evaluate('document.querySelector(".stepnav > button:last-child").textContent.trim()'), 'Exitticket')
    await click('Terug')
    await waitFor(() => evaluate('!!document.querySelector(".function-lab")'), 'terug naar het leerlab')
    assert.equal(await evaluate('document.activeElement === document.querySelector(".activity-title")'), true)
    assert.match(await text('.activity-title'), /Verander a en b/)
    assert.equal(await evaluate(`getComputedStyle(document.querySelector('.lab-panel--vraag')).display`), 'none')

    const formula = async () => evaluate(`document.querySelector('.lab-formula').textContent.replace(/\\s+/g, '')`)
    assert.match(await formula(), /f\(x\)=2x[−-]3/)
    assert.equal(await evaluate(`document.querySelector('.lab-step[data-step="grafiek"]').getAttribute('aria-selected')`), 'true')
    assert.equal(await evaluate(`document.querySelector('.parameter-control[data-parameter="a"] input[type=range]').value`), '2')
    assert.equal(await evaluate(`document.querySelector('.parameter-control[data-parameter="b"] input[type=range]').value`), '-3')
    const firstLabel = await evaluate(`document.querySelector('.coordinate-plane').getAttribute('aria-label')`)
    assert.match(firstLabel, /De grafiek van f\(x\) = 2x - 3/)
    assert.ok(await evaluate(`(() => {
      const visual = document.querySelector('.lab-panel--grafiek .lab-visual')
      const plane = visual.querySelector('.coordinate-plane')
      const formula = visual.querySelector('.lab-formula')
      const bar = document.querySelector('.lab-cockpit__bar')
      if (!formula || !bar || bar.contains(formula)) return false
      const planeBox = plane.getBoundingClientRect()
      const visualBox = visual.getBoundingClientRect()
      const formulaBox = formula.getBoundingClientRect()
      return Math.abs(planeBox.width - visualBox.width) <= 1
        && Math.abs(planeBox.height - visualBox.height) <= 1
        && formulaBox.left >= planeBox.left - 1 && formulaBox.top >= planeBox.top - 1
        && formulaBox.right <= planeBox.right + 1 && formulaBox.bottom <= planeBox.bottom + 1
    })()`), 'De functie staat in de grafiek en de grafiek vult het beschikbare vlak')
    assert.ok(await evaluate(`(() => {
      const title = document.querySelector('.activity-title').getBoundingClientRect()
      const tabs = document.querySelector('.lab-steps').getBoundingClientRect()
      const panel = document.querySelector('.lab-panel--grafiek').getBoundingClientRect()
      return tabs.left >= title.right - 1 && tabs.top < title.bottom && tabs.bottom > title.top
        && panel.top >= tabs.bottom
    })()`), 'De stappentabs staan naast de leskop; de grafiek begint eronder')

    // Vraag: de oorspronkelijke onderzoeksvraag bij de veranderopdracht.
    await openStep('vraag')
    assert.equal(await text('.activity-title'), 'Verander één parameter.')
    assert.match(await text('.lab-prompt'), /Wat gebeurt er met de rechte als je a verandert\?/)
    assert.doesNotMatch(await text('.lab-panel--vraag'), /richtingscoëfficiënt|Waardentabel/)

    // Kenmerken: eigen kop en alleen de observaties, zonder opdracht voor de afwezige regelaars.
    await openStep('kenmerken')
    assert.equal(await text('.activity-title'), 'Kies een kenmerk en verklaar het.')
    assert.equal(await evaluate(`document.querySelector('.lab-panel--kenmerken .lab-prompt')`), null)
    assert.doesNotMatch(await text('.lab-panel--kenmerken'), /Wat gebeurt er met de rechte/)
    assert.match(await text('.lab-trend'), /De rechte stijgt\./)
    assert.match(await text('.lab-intercept'), /S\(0;\s*[−-]3\)/)
    assert.match(await text('.lab-zero'), /x\s*=\s*1,5/)
    assert.match(await text('.lab-sign'), /Links van het nulpunt: f\(x\) < 0\. Rechts: f\(x\) > 0\./)
    assert.ok(await evaluate(`(() => {
      const buttons = [...document.querySelectorAll('.lab-feature')]
      const active = document.querySelector('.lab-feature[aria-pressed="true"]')
      const transparent = 'rgba(0, 0, 0, 0)'
      return buttons.length === 4 && buttons.every(button => {
        const style = getComputedStyle(button)
        return style.borderTopWidth === '0px' && style.borderRightWidth === '0px'
          && style.borderBottomWidth === '0px' && style.borderLeftWidth === '0px'
          && style.backgroundColor === transparent
      }) && active
        && getComputedStyle(active, '::before').backgroundColor !== transparent
        && buttons.filter(button => button !== active)
          .every(button => getComputedStyle(button, '::before').backgroundColor === transparent)
    })()`), 'De kenmerken staan als losse regels op het papier, met een markeerstreek achter het actieve kenmerk')

    // Waardentabel in een eigen stap.
    await openStep('tabel')
    assert.equal(await text('.activity-title'), 'Kies x en volg de berekening.')
    assert.deepEqual(await evaluate(`[...document.querySelectorAll('.value-table td')].map(cell => cell.textContent.trim().replace('−', '-'))`),
      ['-2', '-1', '0', '1', '2', '-7', '-5', '-3', '-1', '1'])
    await hit('.value-table .lab-x-choice[data-x="-1"]')
    assert.equal(await evaluate(`document.querySelector('.lab-calculation').textContent.trim()`),
      'f(-1) = 2 · (-1) - 3 = -5')
    assert.match(await evaluate(`document.querySelector('.lab-table-note').textContent.trim()`), /\(-1; -5\)/)
    assert.equal(await evaluate(`document.querySelector('.lab-table-note').classList.contains('lab-table-note--outside')`), false)
    assert.deepEqual(await evaluate(`[...document.querySelectorAll('.lab-panel--tabel .coordinate-plane__point-label')].map(label => label.textContent.trim())`),
      ['(-1; -5)'])
    await hit('.value-table .lab-x-choice[data-x="0"]')

    // Volledige toetsenbordbediening van de stappentabs.
    await openStep('grafiek')
    await evaluate(`document.querySelector('.lab-step[data-step="grafiek"]').focus()`)
    await press('ArrowRight', 39)
    await waitFor(() => evaluate(`document.querySelector('.lab-step[data-step="vraag"]').getAttribute('aria-selected') === 'true'
      && document.activeElement === document.querySelector('.lab-step[data-step="vraag"]')`), 'pijltje rechts wisselt naar Vraag')
    await press('End', 35)
    await waitFor(() => evaluate(`document.querySelector('.lab-step[data-step="tabel"]').getAttribute('aria-selected') === 'true'
      && document.activeElement === document.querySelector('.lab-step[data-step="tabel"]')`), 'End wisselt naar Tabel')
    await press('ArrowRight', 39)
    await waitFor(() => evaluate(`document.querySelector('.lab-step[data-step="grafiek"]').getAttribute('aria-selected') === 'true'
      && document.activeElement === document.querySelector('.lab-step[data-step="grafiek"]')`), 'pijl wikkelt terug naar Grafiek')
    await press('Tab', 9)
    assert.ok(await evaluate(`document.activeElement === document.querySelector('.parameter-control[data-parameter="a"] button[aria-label="a kleiner"]')`),
      'Tab vanaf de actieve tab gaat naar de eerste knop van de regelaar')
    await press('Tab', 9, 8)
    assert.ok(await evaluate(`document.activeElement === document.querySelector('.lab-step[data-step="grafiek"]')`),
      'Shift+Tab keert terug naar de actieve tab')

    // Pas daarna veranderen de leerlingen de parameters.
    await evaluate(`document.querySelector('.parameter-control[data-parameter="a"] input[type=range]').focus()`)
    for (let stepIndex = 0; stepIndex < 4; stepIndex++) await press('ArrowLeft', 37)
    await waitFor(async () => /constante functie/.test(await text('.lab-trend')), 'a = 0 geeft een constante functie')
    await openStep('kenmerken')
    assert.match(await text('.lab-trend'), /De grafiek is een constante functie\./)
    assert.match(await text('.lab-zero'), /geen nulpunt/)
    assert.notEqual(await evaluate(`document.querySelector('.coordinate-plane').getAttribute('aria-label')`), firstLabel)
    await openStep('grafiek')
    await evaluate(`document.querySelector('.parameter-control[data-parameter="a"] input[type=range]').focus()`)
    await press('ArrowLeft', 37)
    await waitFor(async () => /De rechte daalt\./.test(await text('.lab-trend')), 'a < 0 laat de rechte dalen')
    await hit('.parameter-control[data-parameter="b"] button[aria-label="b groter"]')
    await waitFor(async () => /S\(0;\s*[−-]2,5\)/.test(await text('.lab-intercept')), 'b verhogen verschuift het snijpunt')
    assert.match(await formula(), /f\(x\)=[−-]0,5x[−-]2,5/)
    await openStep('kenmerken')
    assert.match(await text('.lab-trend'), /De rechte daalt\./)
    assert.match(await text('.lab-zero'), /x\s*=\s*-5/)
    assert.match(await text('.lab-sign'), /Links van het nulpunt: f\(x\) > 0\. Rechts: f\(x\) < 0\./)

    // Ook de gewijzigde formule, waarden en teksten passen en kloppen op 901×600.
    await resize(901, 600)
    await openStep('grafiek')
    await evaluate('new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))')
    assert.equal(await evaluate(`document.querySelector('.parameter-control[data-parameter="a"] input[type=range]').value`), '-0.5')
    assert.equal(await evaluate(`document.querySelector('.parameter-control[data-parameter="b"] input[type=range]').value`), '-2.5')
    assert.match(await formula(), /f\(x\)=[−-]0,5x[−-]2,5/)
    assert.match(await evaluate(`document.querySelector('.coordinate-plane').getAttribute('aria-label')`), /f\(x\) = -0,5x - 2,5/)
    assert.equal(await evaluate(`document.querySelector('.lab-panel--grafiek .lab-prompt')`), null)
    await openStep('vraag')
    assert.equal(await text('.activity-title'), 'Verander één parameter.')
    assert.match(await text('.lab-prompt'), /Wat gebeurt er met de rechte als je a verandert\?/)
    assert.equal(await evaluate(`document.querySelector('.lab-panel--vraag .parameter-control')`), null)
    await openStep('kenmerken')
    assert.equal(await text('.activity-title'), 'Kies een kenmerk en verklaar het.')
    assert.match(await text('.lab-trend'), /De rechte daalt\./)
    assert.match(await text('.lab-zero'), /x\s*=\s*-5/)
    assert.match(await text('.lab-sign'), /Links van het nulpunt: f\(x\) > 0\. Rechts: f\(x\) < 0\./)
    await openStep('tabel')
    assert.equal(await text('.activity-title'), 'Kies x en volg de berekening.')
    assert.deepEqual(await evaluate(`[...document.querySelectorAll('.value-table td')].map(cell => cell.textContent.trim().replace('−', '-'))`),
      ['-2', '-1', '0', '1', '2', '-1,5', '-2', '-2,5', '-3', '-3,5'])
    assert.ok(await evaluate(`(() => {
      const doc = document.documentElement
      return doc.scrollWidth <= doc.clientWidth && doc.scrollHeight <= doc.clientHeight
    })()`), 'Gewijzigde waarden en tekst passen zonder scrollen op 901×600')
    await resize(1280, 720)

    // Geen overloop of afgekapte inhoud op alle afgesproken formaten in elke stap.
    await checkLabFit('wiskundelab', ['grafiek', 'vraag', 'kenmerken', 'tabel'])

    // De nieuwe stappen echt gebruiken: proeven in Vraag, kenmerken kiezen en x volgen in de tabel.
    const setRange = async (symbol, value) => {
      await action(`(() => {
        const input = document.querySelector('.parameter-control[data-parameter="${symbol}"] input[type=range]')
        input.value = ${JSON.stringify(String(value))}
        input.dispatchEvent(new Event('input', { bubbles: true }))
      })()`)
      await waitFor(() => evaluate(
        `document.querySelector('.parameter-control[data-parameter="${symbol}"] input[type=range]').value === ${JSON.stringify(String(value))}`
      ), `${symbol} = ${value}`)
    }
    const scene = step => evaluate(`(() => {
      const panel = document.querySelector('.lab-panel--${step}')
      const plane = panel.querySelector('.coordinate-plane')
      const [, , width, height] = plane.getAttribute('viewBox').split(/\\s+/).map(Number)
      const round = value => Math.round(value * 1000) / 1000
      return {
        aria: plane.getAttribute('aria-label') ?? '',
        curves: [...panel.querySelectorAll('.coordinate-plane__curve')].map(curve => ({
          dashed: curve.classList.contains('coordinate-plane__curve--dashed'),
          dasharray: curve.getAttribute('stroke-dasharray'),
        })),
        points: [...panel.querySelectorAll('.coordinate-plane__point')].map(point => [
          round(Number(point.getAttribute('cx')) / width), round(Number(point.getAttribute('cy')) / height),
        ]),
        labels: [...panel.querySelectorAll('.coordinate-plane__point-label')].map(label => label.textContent.trim()),
        segments: [...panel.querySelectorAll('.coordinate-plane__segment')].map(segment => ({
          x1: round(Number(segment.getAttribute('x1')) / width),
          x2: round(Number(segment.getAttribute('x2')) / width),
          y1: round(Number(segment.getAttribute('y1')) / height),
          dasharray: segment.getAttribute('stroke-dasharray'),
          stroke: segment.style.stroke,
        })),
      }
    })()`)
    const probeState = () => evaluate(`(() => {
      const probe = id => {
        const group = document.querySelector('.lab-probe[data-probe="' + id + '"]')
        return {
          label: group.querySelector('.lab-probe__buttons').getAttribute('aria-label'),
          buttons: [...group.querySelectorAll('.lab-probe__button')].map(button => ({
            value: button.dataset.probeValue, label: button.getAttribute('aria-label'),
            text: button.textContent.trim(), pressed: button.getAttribute('aria-pressed'),
          })),
          status: group.querySelector('.lab-probe__status').textContent.trim(),
        }
      }
      return {
        a: probe('a'),
        b: probe('b'),
        reference: document.querySelector('.lab-reference-note')?.textContent.trim() ?? null,
      }
    })()`)
    const featureState = () => evaluate(`(() => {
      const buttons = [...document.querySelectorAll('.lab-feature')]
      return {
        buttons: buttons.map(button => ({
          id: button.dataset.feature,
          text: button.innerText.trim(),
          pressed: button.getAttribute('aria-pressed'),
        })),
        pressed: buttons.filter(button => button.getAttribute('aria-pressed') === 'true')
          .map(button => button.dataset.feature),
        detail: document.querySelector('.lab-feature-detail').textContent.trim(),
        detailVisible: (() => {
          const detail = document.querySelector('.lab-feature-detail')
          return Boolean(detail) && getComputedStyle(detail).display !== 'none'
        })(),
        signTable: (() => {
          const table = document.querySelector('.lab-sign-table')
          if (!table) return null
          return {
            visible: table.getClientRects().length > 0,
            label: table.getAttribute('aria-label'),
            headers: [...table.querySelectorAll('thead th')].map(cell => cell.textContent.trim()),
            cells: [...table.querySelectorAll('tbody td')].map(cell => ({
              sign: cell.dataset.sign, text: cell.textContent.trim(),
            })),
          }
        })(),
      }
    })()`)
    const tableState = () => evaluate(`(() => {
      const panel = document.querySelector('.lab-panel--tabel')
      return {
        choices: [...panel.querySelectorAll('.lab-x-choice')].map(button => ({
          x: button.dataset.x,
          label: button.getAttribute('aria-label'),
          text: button.textContent.trim(),
          pressed: button.getAttribute('aria-pressed'),
        })),
        highlight: [...panel.querySelectorAll('.value-table__cell--highlight')].map(cell => cell.textContent.trim()),
        calculation: panel.querySelector('.lab-calculation').textContent.trim(),
        note: panel.querySelector('.lab-table-note').textContent.trim(),
        outside: panel.querySelector('.lab-table-note').classList.contains('lab-table-note--outside'),
        aria: panel.querySelector('.coordinate-plane')?.getAttribute('aria-label') ?? '',
      }
    })()`)

    // Vraag: kies a en b, zie de status, de streeplijn en de doorwerking in de andere stappen.
    await openStep('grafiek')
    await setRange('a', 2)
    await setRange('b', -3)
    await openStep('vraag')
    assert.equal(await text('.activity-title'), 'Verander één parameter.')
    let probes = await probeState()
    assert.deepEqual(probes.a.buttons.map(button => [button.value, button.label, button.text, button.pressed]), [
      ['-2', 'a = -2', '-2', 'false'],
      ['0', 'a = 0', '0', 'false'],
      ['2', 'a = 2', '2', 'true'],
    ])
    assert.deepEqual(probes.b.buttons.map(button => [button.value, button.label, button.text, button.pressed]), [
      ['-3', 'b = -3', '-3', 'true'],
      ['0', 'b = 0', '0', 'false'],
      ['3', 'b = 3', '3', 'false'],
    ])
    assert.equal(probes.a.label, 'Kies een waarde voor a')
    assert.equal(probes.b.label, 'Kies een waarde voor b')
    assert.match(probes.a.status, /^a = 2\b.*stijgt/)
    assert.match(probes.b.status, /^b = -3\b.*snijdt de y-as in \(0; -3\)/)
    assert.equal(probes.reference, null)

    await evaluate(`document.querySelector('.lab-probe[data-probe="a"] [data-probe-value="-2"]').focus()`)
    await press('Enter', 13)
    await waitFor(() => evaluate(
      `document.querySelector('.lab-probe[data-probe="a"] [data-probe-value="-2"]').getAttribute('aria-pressed') === 'true'`
    ), 'proef a = -2 via Enter')
    probes = await probeState()
    assert.match(probes.reference, /f\(x\)\s*=\s*2x\s*-\s*3/)
    assert.match(probes.reference, /blijft gelijk/)
    assert.deepEqual(probes.b.buttons.filter(button => button.pressed === 'true').map(button => button.value), ['-3'],
      'Een klik op a laat b ongemoeid')
    assert.ok(await evaluate(`(() => {
      const element = document.activeElement
      const style = getComputedStyle(element)
      return element.matches('.lab-probe__button') && element.matches(':focus-visible')
        && style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) >= 2
    })()`), 'Een proefknop is met het toetsenbord te bedienen en toont een focusring')
    await hit('.lab-probe[data-probe="b"] [data-probe-value="3"]')
    await waitFor(() => evaluate(
      `document.querySelector('.lab-probe[data-probe="b"] [data-probe-value="3"]').getAttribute('aria-pressed') === 'true'`
    ), 'proef b = 3')
    probes = await probeState()
    assert.deepEqual(probes.a.buttons.filter(button => button.pressed === 'true').map(button => button.value), ['-2'])
    assert.deepEqual(probes.b.buttons.filter(button => button.pressed === 'true').map(button => button.value), ['3'])
    assert.match(probes.a.status, /^a = -2\b.*daalt/)
    assert.match(probes.b.status, /^b = 3\b.*snijdt de y-as in \(0; 3\)/)
    assert.ok(probes.reference?.startsWith('Streeplijn:'), 'De streeplijn van het vorige voorschrift is zichtbaar')
    assert.match(probes.reference.replace(/−/g, '-'), /f\(x\)\s*=\s*-2x\s*-\s*3/)
    assert.match(probes.reference, /Zelfde helling/)
    assert.match(await formula(), /^f\(x\)=[−-]2x\+3/)
    let view = await scene('vraag')
    assert.deepEqual(view.curves, [
      { dashed: false, dasharray: null },
      { dashed: true, dasharray: '12 10' },
    ])
    assert.match(view.aria, /a = -2\b.*daalt/)
    assert.match(view.aria, /b = 3\b.*snijdt de y-as in \(0; 3\)/)
    assert.match(view.aria.replace(/−/g, '-'), /f\(x\)\s*=\s*-2x\s*-\s*3/)

    for (const [width, height] of LAB_VIEWPORTS) {
      await resize(width, height)
      assert.ok(await evaluate(`getComputedStyle(document.querySelector('.lab-panel--vraag .lab-visual--vraag')).display !== 'none'
        && getComputedStyle(document.querySelector('.lab-reference-note')).display !== 'none'
        && document.querySelector('.lab-probe__status').getClientRects().length > 0`),
      `De Vraag-figuur, streeplijnverwijzing en statusregels zijn zichtbaar op ${width}×${height}`)
    }
    await resize(1280, 720)

    await openStep('grafiek')
    assert.equal(await evaluate(`document.querySelector('.parameter-control[data-parameter="a"] input[type=range]').value`), '-2')
    assert.equal(await evaluate(`document.querySelector('.parameter-control[data-parameter="b"] input[type=range]').value`), '3')

    // Kenmerken: elk kenmerk is klikbaar en licht op in de grafiek met eigen uitleg.
    await openStep('kenmerken')
    assert.equal(await text('.activity-title'), 'Kies een kenmerk en verklaar het.')
    let features = await featureState()
    assert.deepEqual(features.buttons.map(item => [item.id, item.text]), [
      ['trend', 'De rechte daalt.'],
      ['intercept', 'De grafiek snijdt de y-as in S(0; 3).'],
      ['zero', 'De nulwaarde is x = 1,5.'],
      ['sign', 'Links van het nulpunt: f(x) > 0. Rechts: f(x) < 0.'],
    ])
    assert.deepEqual(features.pressed, ['trend'])
    assert.equal(features.detail, 'a = -2 < 0, dus de rechte daalt.')
    view = await scene('kenmerken')
    assert.deepEqual(view.points, [])
    assert.deepEqual(view.labels, [])
    assert.deepEqual(view.segments, [])
    assert.match(view.aria, /De rechte daalt\./)

    await evaluate(`document.querySelector('.lab-feature[data-feature="intercept"]').focus()`)
    await press(' ', 32)
    await waitFor(() => evaluate(
      `document.querySelector('.lab-feature[data-feature="intercept"]').getAttribute('aria-pressed') === 'true'`
    ), 'kenmerk intercept via spatie')
    features = await featureState()
    assert.deepEqual(features.pressed, ['intercept'])
    assert.equal(features.detail, 'f(0) = -2 · 0 + 3 = 3')
    view = await scene('kenmerken')
    assert.deepEqual(view.points, [[0.5, 0.25]])
    assert.deepEqual(view.labels, ['(0; 3)'])
    assert.deepEqual(view.segments, [])

    await hit('.lab-feature[data-feature="zero"]')
    features = await featureState()
    assert.deepEqual(features.pressed, ['zero'])
    assert.equal(features.detail, '0 = -2x + 3, dus x = 1,5.')
    view = await scene('kenmerken')
    assert.deepEqual(view.points, [[0.625, 0.5]])
    assert.deepEqual(view.labels, ['(1,5; 0)'])

    await hit('.lab-feature[data-feature="sign"]')
    features = await featureState()
    assert.equal(features.detail, 'x < 1,5: f(x) > 0 · x > 1,5: f(x) < 0')
    assert.deepEqual(features.signTable, {
      visible: true,
      label: 'Tekentabel',
      headers: ['x', 'x < 1,5', 'x = 1,5', 'x > 1,5'],
      cells: [
        { sign: '+', text: '+' },
        { sign: '0', text: '0' },
        { sign: '-', text: '−' },
      ],
    })
    view = await scene('kenmerken')
    assert.deepEqual(view.segments, [
      { x1: 0, x2: 0.625, y1: 0.5, dasharray: null, stroke: 'var(--color-workbook)' },
      { x1: 0.625, x2: 1, y1: 0.5, dasharray: null, stroke: 'var(--color-presentation)' },
    ])
    assert.match(view.aria, /Links van het nulpunt: f\(x\) > 0\. Rechts: f\(x\) < 0\./)
    for (const [width, height] of LAB_VIEWPORTS) {
      await resize(width, height)
      features = await featureState()
      assert.ok(features.signTable.visible || features.detailVisible,
        `De tekentoelichting is zichtbaar op ${width}×${height}`)
      if (width >= 1024) {
        assert.equal(features.signTable.visible, true, `De tekentabel is zichtbaar op ${width}×${height}`)
      }
    }
    await resize(1280, 720)

    // Tabel: klik een x-cel in de tabel en volg kolom, berekening, punt en melding.
    await openStep('tabel')
    assert.equal(await text('.activity-title'), 'Kies x en volg de berekening.')
    let table = await tableState()
    assert.equal(await evaluate(`document.querySelector('.lab-x-choices')`), null,
      'De x-knoppen staan in de eerste rij van de waardentabel zelf')
    assert.equal(await evaluate(`document.querySelectorAll('.value-table tbody tr:first-child .lab-x-choice').length`), 5)
    assert.deepEqual(table.choices.map(choice => [choice.x, choice.label, choice.text, choice.pressed]), [
      ['-2', 'x = -2', '-2', 'false'],
      ['-1', 'x = -1', '-1', 'false'],
      ['0', 'x = 0', '0', 'true'],
      ['1', 'x = 1', '1', 'false'],
      ['2', 'x = 2', '2', 'false'],
    ])
    assert.deepEqual(table.highlight, ['0', '3'])
    assert.equal(table.calculation, 'f(0) = -2 · 0 + 3 = 3')
    assert.match(table.note, /\(0; 3\)/)
    assert.equal(table.outside, false)
    assert.ok(table.aria.includes(table.note) && table.aria.includes(table.calculation))

    await openStep('grafiek')
    await setRange('a', 3)
    await setRange('b', -1)
    await openStep('tabel')
    await hit('.value-table .lab-x-choice[data-x="-2"]')
    table = await tableState()
    assert.deepEqual(table.choices.filter(choice => choice.pressed === 'true').map(choice => choice.x), ['-2'])
    assert.deepEqual(table.highlight, ['-2', '-7'])
    assert.equal(table.calculation, 'f(-2) = 3 · (-2) - 1 = -7')
    assert.match(table.note, /\(-2; -7\)/)
    assert.match(table.note, /buiten/)
    assert.equal(table.outside, true)
    assert.ok(table.aria.includes(table.note) && table.aria.includes(table.calculation))
    view = await scene('tabel')
    assert.deepEqual(view.points, [], 'Een punt buiten het bereik wordt niet in de tabelgrafiek getekend')
    assert.deepEqual(view.segments, [])

    await evaluate(`document.querySelector('.value-table .lab-x-choice[data-x="1"]').focus()`)
    await press('Enter', 13)
    await waitFor(() => evaluate(
      `document.querySelector('.value-table .lab-x-choice[data-x="1"]').getAttribute('aria-pressed') === 'true'`
    ), 'x = 1 via Enter')
    table = await tableState()
    assert.deepEqual(table.highlight, ['1', '2'])
    assert.equal(table.calculation, 'f(1) = 3 · 1 - 1 = 2')
    assert.match(table.note, /\(1; 2\)/)
    assert.equal(table.outside, false)
    view = await scene('tabel')
    assert.deepEqual(view.labels, ['(1; 2)'])
    assert.equal(view.segments.length, 2)
    assert.ok(view.segments.every(segment => segment.dasharray === '12 8'))

    // Dezelfde gewijzigde a en b werken door in Kenmerken, met een repeterende breuk.
    await openStep('kenmerken')
    features = await featureState()
    assert.equal(features.buttons.find(item => item.id === 'zero').text, 'De nulwaarde is x = 1/3 ≈ 0,33.')
    await hit('.lab-feature[data-feature="zero"]')
    assert.equal((await featureState()).detail, '0 = 3x - 1, dus x = 1/3 ≈ 0,33.')
    view = await scene('kenmerken')
    assert.deepEqual(view.labels, ['(1/3; 0)'])
    assert.match(view.aria, /De nulwaarde is x = 1\/3 ≈ 0,33\./)
    await hit('.lab-feature[data-feature="sign"]')
    features = await featureState()
    assert.equal(features.detail, 'x < 1/3: f(x) < 0 · x > 1/3: f(x) > 0')
    assert.deepEqual(features.signTable.headers, ['x', 'x < 1/3', 'x = 1/3', 'x > 1/3'])
    assert.deepEqual(features.signTable.cells, [
      { sign: '-', text: '−' },
      { sign: '0', text: '0' },
      { sign: '+', text: '+' },
    ])
    await checkLabFit('wiskundelab met tekenonderzoek', ['grafiek', 'vraag', 'kenmerken', 'tabel'])

    // Nulwaarde buiten het getekende domein: wel tekst, geen punt.
    await openStep('grafiek')
    await setRange('a', 0.5)
    await setRange('b', 6)
    await openStep('kenmerken')
    await hit('.lab-feature[data-feature="zero"]')
    assert.equal((await featureState()).detail, '0 = 0,5x + 6, dus x = -12.')
    view = await scene('kenmerken')
    assert.deepEqual(view.points, [], 'Een nulwaarde buiten het domein wordt niet getekend')
    assert.match(view.aria, /De nulwaarde is x = -12\./)

    // b = 0: y-snijpunt en nulpunt vallen samen en worden één keer getekend.
    await openStep('grafiek')
    await setRange('a', 2)
    await setRange('b', 0)
    view = await scene('grafiek')
    assert.deepEqual(view.labels, ['(0; 0)'])
    await openStep('kenmerken')
    await hit('.lab-feature[data-feature="intercept"]')
    assert.equal((await featureState()).detail,
      'f(0) = 2 · 0 = 0 · Hier snijdt de rechte zowel de y-as als de x-as.')

    // Nulfunctie via de proefknoppen in Vraag, daarna bekeken in Kenmerken en Tabel.
    await openStep('vraag')
    await hit('.lab-probe[data-probe="a"] [data-probe-value="0"]')
    await waitFor(() => evaluate(
      `document.querySelector('.lab-probe[data-probe="a"] [data-probe-value="0"]').getAttribute('aria-pressed') === 'true'`
    ), 'proef a = 0')
    probes = await probeState()
    assert.match(probes.a.status, /^a = 0\b.*constant/)
    assert.match(probes.b.status, /^b = 0\b.*snijdt de y-as in \(0; 0\)/)
    assert.ok(probes.reference?.startsWith('Streeplijn:'))
    assert.match(await formula(), /^f\(x\)=0/)
    await openStep('grafiek')
    assert.deepEqual((await scene('grafiek')).labels, ['(0; 0)'])
    await openStep('kenmerken')
    features = await featureState()
    assert.equal(features.buttons.find(item => item.id === 'trend').text, 'De grafiek is een constante functie.')
    assert.equal(features.buttons.find(item => item.id === 'zero').text, 'Elke x is een nulpunt.')
    assert.equal(features.buttons.find(item => item.id === 'sign').text, 'Voor elke x is f(x) = 0.')
    await hit('.lab-feature[data-feature="zero"]')
    assert.equal((await featureState()).detail, '0 = 0 geldt voor elke x.')
    view = await scene('kenmerken')
    assert.deepEqual(view.points, [], 'De nulfunctie heeft geen apart nulpuntpunt')
    assert.deepEqual(view.labels, [])
    assert.match(view.aria, /Elke x is een nulpunt\./)
    await hit('.lab-feature[data-feature="sign"]')
    assert.equal((await featureState()).detail, 'Voor elke x is f(x) = 0.')
    assert.deepEqual((await scene('kenmerken')).segments, [
      { x1: 0, x2: 1, y1: 0.5, dasharray: null, stroke: 'var(--color-digital)' },
    ])
    await openStep('tabel')
    table = await tableState()
    assert.deepEqual(table.highlight, ['1', '0'])
    assert.equal(table.calculation, 'f(1) = 0 · 1 = 0')
    assert.match(table.note, /f\(x\) = 0/)
    assert.equal(table.outside, false)
    assert.deepEqual((await scene('tabel')).labels, ['(1; 0)'])

    // Constante functie f(x) = -4: geen nulpunt, overal negatief.
    await openStep('grafiek')
    await setRange('b', -4)
    assert.match(await formula(), /^f\(x\)=[−-]4/)
    assert.deepEqual((await scene('grafiek')).labels, ['(0; -4)'])
    await openStep('kenmerken')
    features = await featureState()
    assert.equal(features.buttons.find(item => item.id === 'trend').text, 'De grafiek is een constante functie.')
    assert.equal(features.buttons.find(item => item.id === 'intercept').text, 'De grafiek snijdt de y-as in S(0; -4).')
    assert.equal(features.buttons.find(item => item.id === 'zero').text,
      'Er is geen nulpunt: de rechte is evenwijdig met de x-as.')
    assert.equal(features.buttons.find(item => item.id === 'sign').text, 'Voor elke x is f(x) < 0.')
    await hit('.lab-feature[data-feature="zero"]')
    assert.equal((await featureState()).detail, '0 = -4 heeft geen oplossing.')
    assert.deepEqual((await scene('kenmerken')).points, [])
    await hit('.lab-feature[data-feature="intercept"]')
    assert.equal((await featureState()).detail, 'f(0) = 0 · 0 - 4 = -4')
    await hit('.lab-feature[data-feature="sign"]')
    features = await featureState()
    assert.equal(features.detail, 'Voor elke x is f(x) < 0.')
    assert.equal(features.signTable, null, 'Bij een constante functie blijft de korte tekst zonder tekentabel')
    assert.equal(features.detailVisible, true)
    assert.deepEqual((await scene('kenmerken')).segments, [
      { x1: 0, x2: 1, y1: 0.5, dasharray: null, stroke: 'var(--color-presentation)' },
    ])
    await openStep('tabel')
    table = await tableState()
    assert.equal(table.calculation, 'f(1) = 0 · 1 - 4 = -4')
    assert.match(table.note, /\(1; -4\)/)
    assert.equal(table.outside, false)
    assert.deepEqual(await evaluate(`[...document.querySelectorAll('.value-table td')].map(cell => cell.textContent.trim())`),
      ['-2', '-1', '0', '1', '2', '-4', '-4', '-4', '-4', '-4'])

    // Grenzen van de regelaars: knoppen aan het einde zijn uitgeschakeld.
    await setRange('a', -4)
    await setRange('b', -6)
    assert.equal(await evaluate(`document.querySelector('.parameter-control[data-parameter="a"] button[aria-label="a kleiner"]').disabled`), true)
    assert.equal(await evaluate(`document.querySelector('.parameter-control[data-parameter="b"] button[aria-label="b kleiner"]').disabled`), true)
    assert.match(await formula(), /^f\(x\)=[−-]4x[−-]6/)
    await setRange('a', 4)
    await setRange('b', 6)
    assert.equal(await evaluate(`document.querySelector('.parameter-control[data-parameter="a"] button[aria-label="a groter"]').disabled`), true)
    assert.equal(await evaluate(`document.querySelector('.parameter-control[data-parameter="b"] button[aria-label="b groter"]').disabled`), true)
    assert.match(await formula(), /^f\(x\)=4x\+6/)

    // Fysicalab (wet van Boyle): dezelfde stappentabs en dezelfde compacte cockpit.
    await command('Page.navigate', { url: origin + 'lessen/druk-en-volume/' })
    await waitFor(() => evaluate('!!document.querySelector("#abc-card-lab")'), 'fysicabord')
    await action(`document.querySelector('#abc-card-lab').click()`)
    await waitFor(() => evaluate('!!document.querySelector(".inverse-proportion-lab")'), 'lab voor druk en volume')
    assert.equal(await evaluate('document.activeElement === document.querySelector(".activity-title")'), true)
    assert.match(await text('.activity-title'), /Verander het volume van het gas\./)
    assert.equal(await evaluate(`getComputedStyle(document.querySelector('.lab-panel--vraag')).display`), 'none')
    assert.equal(await evaluate(`document.querySelector('.lab-step[data-step="grafiek"]').getAttribute('aria-selected')`), 'true')
    assert.match(await text('.lab-current'), /V\s*=\s*90\s*mL/)
    assert.match(await text('.lab-current'), /p\s*=\s*120\s*kPa/)
    assert.equal(await evaluate(`document.querySelector('.parameter-control[data-parameter="V"] input[type=range]').value`), '90')
    assert.match(await text('.lab-formula'), /10800/)

    const boyleLabel = await evaluate(`document.querySelector('.coordinate-plane').getAttribute('aria-label')`)
    await evaluate(`document.querySelector('.parameter-control[data-parameter="V"] input[type=range]').focus()`)
    await press('ArrowRight', 39)
    await waitFor(async () => /V\s*=\s*100\s*mL/.test(await text('.lab-current')), 'pijltjestoets verandert het volume')
    assert.match(await text('.lab-current'), /p\s*=\s*108\s*kPa/)
    assert.notEqual(await evaluate(`document.querySelector('.coordinate-plane').getAttribute('aria-label')`), boyleLabel)
    await hit('.parameter-control[data-parameter="V"] button[aria-label="V kleiner"]')
    await waitFor(async () => /V\s*=\s*90\s*mL/.test(await text('.lab-current')), 'knop V kleiner')
    assert.match(await text('.lab-current'), /p\s*=\s*120\s*kPa/)

    // Een gewijzigd volume werkt en past ook op 901×600.
    await resize(901, 600)
    await evaluate(`document.querySelector('.parameter-control[data-parameter="V"] input[type=range]').focus()`)
    await press('ArrowRight', 39)
    await waitFor(async () => /V\s*=\s*100\s*mL/.test(await text('.lab-current')), 'gewijzigd volume op 901×600')
    assert.match(await text('.lab-current'), /p\s*=\s*108\s*kPa/)
    assert.ok(await evaluate(`(() => {
      const doc = document.documentElement
      return doc.scrollWidth <= doc.clientWidth && doc.scrollHeight <= doc.clientHeight
    })()`), 'Gewijzigd volume en druk passen zonder scrollen op 901×600')
    await openStep('verband')
    assert.equal(await text('.activity-title'), 'Verband tussen druk en volume')
    assert.match(await text('.lab-product'), /V\s*·\s*p\s*=\s*10800/)
    await openStep('tabel')
    assert.equal(await text('.activity-title'), 'Waardentabel')
    await openStep('grafiek')
    await hit('.parameter-control[data-parameter="V"] button[aria-label="V kleiner"]')
    await waitFor(async () => /V\s*=\s*90\s*mL/.test(await text('.lab-current')), 'terug naar 90 mL')
    await resize(1280, 720)

    await openStep('vraag')
    assert.equal(await text('.activity-title'), 'Onderzoeksvraag')
    assert.match(await text('.lab-prompt'), /Kijk wat er met de druk gebeurt/)

    await openStep('verband')
    assert.equal(await text('.activity-title'), 'Verband tussen druk en volume')
    assert.equal(await evaluate(`document.querySelector('.lab-panel--verband .lab-prompt')`), null)
    assert.match(await text('.lab-product'), /V\s*·\s*p\s*=\s*10800/)
    assert.match(await text('.lab-trend'), /hyperbooltak/)

    await openStep('tabel')
    assert.equal(await text('.activity-title'), 'Waardentabel')
    assert.deepEqual(await evaluate(`[...document.querySelectorAll('.value-table td')].map(cell => cell.textContent.trim())`),
      ['30', '60', '90', '120', '360', '180', '120', '90'])
    assert.equal(await evaluate(`[...document.querySelectorAll('.value-table__cell--highlight')].map(cell => cell.textContent.trim()).join(',')`),
      '90,120')

    await openStep('grafiek')
    await evaluate(`document.querySelector('.lab-step[data-step="grafiek"]').focus()`)
    await press('ArrowRight', 39)
    await waitFor(() => evaluate(`document.querySelector('.lab-step[data-step="vraag"]').getAttribute('aria-selected') === 'true'
      && document.activeElement === document.querySelector('.lab-step[data-step="vraag"]')`), 'pijltje rechts wisselt Boyle-tab')

    await checkLabFit('fysicalab', ['grafiek', 'vraag', 'verband', 'tabel'])
    await resize(1280, 720)
    assert.deepEqual(exceptions, [])
  })
}

if (isMainModule(import.meta.url)) await run()
