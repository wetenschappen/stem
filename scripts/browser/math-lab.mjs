import assert from 'node:assert/strict'
import { runBrowser } from '../lib/browser-harness.mjs'
import { createBoardHelpers, isMainModule } from './helpers.mjs'

const LAB_VIEWPORTS = [[320, 410], [640, 360], [390, 844], [1280, 720], [1920, 1080]]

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
              plane: (() => {
                const el = panel.querySelector('.coordinate-plane')
                if (!el || !el.getClientRects().length) return null
                return rect(el)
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
    assert.deepEqual(await evaluate(`[...document.querySelectorAll('.lesson-card')].map(card => card.href)`), [mathUrl])
    await hit('.lesson-card')
    await at(mathUrl, '.agenda h1')
    assert.equal(await evaluate('document.querySelectorAll(".agenda .tile").length'), 6)
    assert.deepEqual(await evaluate(`[...document.querySelectorAll('.tile')].map(tile => tile.id)`), [
      'abc-card-voorspel', 'abc-card-uitleg', 'abc-card-schets', 'abc-card-lab', 'abc-card-exit', 'abc-card-terugblik',
    ])
    assert.ok(await evaluate(`[...document.querySelectorAll('.tile-copy strong')]
      .every(label => label.textContent.trim().length > 0)`), 'Elke kaart heeft een zichtbaar label')
    assert.ok(await evaluate(`document.querySelector('#abc-card-lab .tile-copy strong').textContent.trim() === 'Leerlab'`))
    const overviewPaper = await boardPaper()
    for (const [width, height] of [[320, 410], [640, 360], [390, 844], [1280, 720], [1920, 1080]]) {
      await resize(width, height)
      assert.equal(await evaluate('document.documentElement.scrollWidth <= document.documentElement.clientWidth'),
        true, `Wiskundebord past bij ${width} px`)
    }
    await resize(1280, 720)

    // Doelen: hetzelfde venster vanuit het bord.
    await click('Doelen')
    await waitFor(() => evaluate('!!document.querySelector(".board-goals-dialog:modal .goal-card")'), 'doelen')
    assert.equal(await evaluate('document.querySelectorAll(".goal-card").length'), 3)
    await click('Sluit doelen')

    // Instap: de functiefiguur verschijnt; de inhoudelijke ticketcontrole loopt mee in de ticketproef.
    await hit('#abc-card-voorspel')
    await waitFor(() => evaluate('!!document.querySelector(".function-figure .coordinate-plane")'), 'instap met functiefiguur')
    assert.deepEqual(await boardPaper(), overviewPaper)
    await checkPhase('A Instap')
    assert.ok((await text('.ticket h1')).length > 0)
    await hit('.toolbar .board-back')
    await at(mathUrl, '.agenda h1')

    // Presentatie: openen en met Escape terugkeren.
    await hit('#abc-card-uitleg')
    await waitFor(() => evaluate('!!document.querySelector(".ppt-stage")'), 'presentatie')
    await press('Escape', 27)
    await waitFor(() => evaluate('!document.querySelector(".ppt-stage") && !!document.querySelector(".agenda h1")'), 'terug naar overzicht')

    // Schriftopdracht en daarna het leerlab.
    await hit('#abc-card-schets')
    await waitFor(() => evaluate('!!document.querySelector(".activity-title")'), 'schriftopdracht')
    await checkPhase('B Verwerken')
    assert.ok(await evaluate('document.querySelectorAll(".tasks li").length >= 4'))
    assert.equal(await evaluate('!!document.querySelector(".volume-comparison")'), false)

    await hit('.stepnav > button:last-child')
    await waitFor(() => evaluate('!!document.querySelector(".function-lab")'), 'lab vanaf de schriftopdracht')
    assert.deepEqual(await boardPaper(), overviewPaper)
    await checkPhase('B Verwerken')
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

    // Vraag: de oorspronkelijke onderzoeksvraag bij de veranderopdracht.
    await openStep('vraag')
    assert.equal(await text('.activity-title'), 'Onderzoeksvraag')
    assert.match(await text('.lab-prompt'), /Wat gebeurt er met de rechte als je a verandert\?/)
    assert.doesNotMatch(await text('.lab-panel--vraag'), /richtingscoëfficiënt|Waardentabel/)

    // Kenmerken: eigen kop en alleen de observaties, zonder opdracht voor de afwezige regelaars.
    await openStep('kenmerken')
    assert.equal(await text('.activity-title'), 'Kenmerken van de rechte')
    assert.equal(await evaluate(`document.querySelector('.lab-panel--kenmerken .lab-prompt')`), null)
    assert.doesNotMatch(await text('.lab-panel--kenmerken'), /Wat gebeurt er met de rechte/)
    assert.match(await text('.lab-trend'), /De rechte stijgt\./)
    assert.match(await text('.lab-intercept'), /S\(0;\s*[−-]3\)/)
    assert.match(await text('.lab-zero'), /x\s*=\s*1,5/)
    assert.match(await text('.lab-sign'), /Links van het nulpunt: f\(x\) < 0\. Rechts: f\(x\) > 0\./)

    // Waardentabel in een eigen stap.
    await openStep('tabel')
    assert.equal(await text('.activity-title'), 'Waardentabel')
    assert.deepEqual(await evaluate(`[...document.querySelectorAll('.value-table td')].map(cell => cell.textContent.trim().replace('−', '-'))`),
      ['-2', '-1', '0', '1', '2', '-7', '-5', '-3', '-1', '1'])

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

    // Ook de gewijzigde formule, waarden en teksten passen en kloppen op 320×410.
    await resize(320, 410)
    await openStep('grafiek')
    await evaluate('new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))')
    assert.equal(await evaluate(`document.querySelector('.parameter-control[data-parameter="a"] input[type=range]').value`), '-0.5')
    assert.equal(await evaluate(`document.querySelector('.parameter-control[data-parameter="b"] input[type=range]').value`), '-2.5')
    assert.match(await formula(), /f\(x\)=[−-]0,5x[−-]2,5/)
    assert.match(await evaluate(`document.querySelector('.coordinate-plane').getAttribute('aria-label')`), /f\(x\) = -0,5x - 2,5/)
    assert.equal(await evaluate(`document.querySelector('.lab-panel--grafiek .lab-prompt')`), null)
    await openStep('vraag')
    assert.equal(await text('.activity-title'), 'Onderzoeksvraag')
    assert.match(await text('.lab-prompt'), /Wat gebeurt er met de rechte als je a verandert\?/)
    assert.equal(await evaluate(`document.querySelector('.lab-panel--vraag .parameter-control')`), null)
    await openStep('kenmerken')
    assert.equal(await text('.activity-title'), 'Kenmerken van de rechte')
    assert.match(await text('.lab-trend'), /De rechte daalt\./)
    assert.match(await text('.lab-zero'), /x\s*=\s*-5/)
    assert.match(await text('.lab-sign'), /Links van het nulpunt: f\(x\) > 0\. Rechts: f\(x\) < 0\./)
    await openStep('tabel')
    assert.equal(await text('.activity-title'), 'Waardentabel')
    assert.deepEqual(await evaluate(`[...document.querySelectorAll('.value-table td')].map(cell => cell.textContent.trim().replace('−', '-'))`),
      ['-2', '-1', '0', '1', '2', '-1,5', '-2', '-2,5', '-3', '-3,5'])
    assert.ok(await evaluate(`(() => {
      const doc = document.documentElement
      return doc.scrollWidth <= doc.clientWidth && doc.scrollHeight <= doc.clientHeight
    })()`), 'Gewijzigde waarden en tekst passen zonder scrollen op 320×410')
    await resize(1280, 720)

    // Geen overloop of afgekapte inhoud op alle afgesproken formaten in elke stap.
    await checkLabFit('wiskundelab', ['grafiek', 'vraag', 'kenmerken', 'tabel'])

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

    // Een gewijzigd volume werkt en past ook op 320×410.
    await resize(320, 410)
    await evaluate(`document.querySelector('.parameter-control[data-parameter="V"] input[type=range]').focus()`)
    await press('ArrowRight', 39)
    await waitFor(async () => /V\s*=\s*100\s*mL/.test(await text('.lab-current')), 'gewijzigd volume op 320×410')
    assert.match(await text('.lab-current'), /p\s*=\s*108\s*kPa/)
    assert.ok(await evaluate(`(() => {
      const doc = document.documentElement
      return doc.scrollWidth <= doc.clientWidth && doc.scrollHeight <= doc.clientHeight
    })()`), 'Gewijzigd volume en druk passen zonder scrollen op 320×410')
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
    assert.deepEqual(exceptions, [])
  })
}

if (isMainModule(import.meta.url)) await run()
