import assert from 'node:assert/strict'
import { runBrowser } from './lib/browser-harness.mjs'
import { demoNames, demoPickerPassword } from '../src/data/demo-roster.js'

await runBrowser('stem-demo', async ({ origin, command, evaluate, action, click, waitFor, visit, screenshot, exceptions }) => {
  const resize = (width, height) => command('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false })
  const text = selector => evaluate(`document.querySelector(${JSON.stringify(selector)}).innerText`)
  const hit = selector => action(`document.querySelector(${JSON.stringify(selector)}).click()`)
  const key = value => action(`document.activeElement.dispatchEvent(new KeyboardEvent('keydown', { key: ${JSON.stringify(value)}, bubbles: true }))`)
  async function reviewImages(name, fullPage = false) {
    for (const [width, height] of [[320, 410], [390, 844], [1920, 1080], [1280, 720]]) {
      await resize(width, height)
      await evaluate('new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve(true))))')
      const area = await evaluate(`(() => {
        const pane = document.querySelector('dialog:modal') || document.querySelector('.guided-shell') || document.querySelector('.activity-sheet')
        const r = pane.getBoundingClientRect()
        return { width: pane.clientWidth, content: pane.scrollWidth, height: r.height }
      })()`)
      assert.ok(area.content <= area.width + 1 && area.height > 0, `${name} op ${width}px: ${JSON.stringify(area)}`)
      if ([320, 390].includes(width)) {
        const extent = await evaluate('({ client: document.documentElement.clientWidth, content: document.documentElement.scrollWidth })')
        assert.ok(extent.content <= Math.max(320, extent.client))
      }
      if (width === 390) {
        await command('Emulation.setPageScaleFactor', { pageScaleFactor: 2 })
        assert.equal(await evaluate('visualViewport.scale'), 2)
        await command('Emulation.setPageScaleFactor', { pageScaleFactor: 1 })
      }
      if ([390, 1280].includes(width)) await screenshot(`${name}-${width}`, fullPage)
    }
  }
  const pickerOpen = () => evaluate('!!document.querySelector(".name-picker:modal")')
  async function press(key, code, modifiers = 0) {
    for (const type of ['keyDown', 'keyUp']) {
      const text = type === 'keyDown' && key === 'Enter' ? '\r' : undefined
      await command('Input.dispatchKeyEvent', { type, key, windowsVirtualKeyCode: code, modifiers, text })
    }
  }
  async function checkTicketLayout(width) {
    const sizes = await evaluate(`(() => {
      const { clientWidth, scrollWidth } = document.documentElement
      const buttons = [...document.querySelectorAll('.ticket button')]
      return { clientWidth, scrollWidth, fits: buttons.every(button => {
        const r = button.getBoundingClientRect()
        return r.width >= 44 && r.height >= 44 && r.left >= 0 && r.right <= clientWidth
      }) }
    })()`)
    assert.ok(sizes.fits, `Ticketbediening bij ${width}px: ${JSON.stringify(sizes)}`)
    if (width === 320 && sizes.clientWidth < 320) {
      console.log('Klassieke scrollbar bij 320px:', sizes)
      assert.equal(sizes.scrollWidth, 320)
    } else assert.ok(sizes.scrollWidth <= sizes.clientWidth)
    await evaluate("document.querySelector('.stepnav button:last-child').scrollIntoView({block:'end'})")
    assert.ok(await evaluate("document.querySelector('.stepnav button:last-child').getBoundingClientRect().bottom <= innerHeight + 1"))
    await evaluate('window.scrollTo(0,0)')
  }
  async function ticketImages(ticket) {
    assert.equal(await evaluate('!!document.querySelector(".feedback-answer, .choice-correct")'), false)
    for (const [width, height] of [[320, 410], [640, 360], [1920, 1080], [390, 844], [1280, 720]]) {
      await resize(width, height)
      await checkTicketLayout(width)
      if ([390, 1280].includes(width)) await screenshot(`${ticket}-dicht-${width}`, true)
      await click('Toon antwoord')
      await checkTicketLayout(width)
      if ([390, 1280].includes(width)) await screenshot(`${ticket}-open-${width}`, true)
      if (width === 390) {
        await command('Emulation.setPageScaleFactor', { pageScaleFactor: 2 })
        assert.equal(await evaluate('visualViewport.scale'), 2)
        await evaluate("document.querySelector('.feedback-answer').scrollIntoView()")
        assert.ok(await evaluate(`(() => {
          const answer = document.querySelector('.feedback-answer').getBoundingClientRect()
          return answer.bottom > visualViewport.offsetTop &&
            answer.top < visualViewport.offsetTop + visualViewport.height
        })()`))
        await command('Emulation.setPageScaleFactor', { pageScaleFactor: 1 })
        await evaluate('window.scrollTo(0,0)')
      }
      await click('Verberg antwoord')
      assert.equal(await evaluate('!!document.querySelector(".feedback-answer, .choice-correct")'), false)
    }
  }
  const paperTabStyle = () => evaluate(`(() => {
    const paper = getComputedStyle(document.querySelector('.board-context'), '::before')
    return { color: paper.backgroundColor, shape: paper.clipPath }
  })()`)
  const enterPassword = password => action(`(() => {
    const field = document.querySelector('#picker-pass')
    field.value = ${JSON.stringify(password)}
    field.dispatchEvent(new Event('input', { bubbles: true }))
  })()`)
  const unlockPicker = async () => {
    await enterPassword(demoPickerPassword)
    await click('Ontgrendel naamkiezer')
    const name = await text('.picked-name')
    assert.ok(demoNames.includes(name))
    return name
  }
  const visiblePicker = async () => {
    await key('n')
    assert.ok(await pickerOpen(), 'N opent de vergrendelde naamkiezer')
    assert.equal(await evaluate('document.activeElement.id'), 'picker-pass')
    assert.equal(await evaluate('!!document.querySelector(".picked-name")'), false)
  }
  const boardUrl = origin + 'lessen/druk-en-volume/'
  const listUrl = origin + 'lessen/?klas=demoklas&vak=fysica'
  const open = path => command('Page.navigate', { url: origin + path })
  const at = (url, selector) => waitFor(() => evaluate(`location.href === ${JSON.stringify(url)} && !!document.querySelector(${JSON.stringify(selector)})`), url)
  const navLayout = async label => {
    for (const [width, height] of [[320, 410], [390, 844], [760, 768], [1280, 720]]) {
      await resize(width, height)
      assert.ok(await evaluate(`document.documentElement.scrollWidth <= document.documentElement.clientWidth`), `${label} past bij ${width} px zonder horizontaal scrollen`)
      assert.ok(await evaluate(`(() => {
        const page = document.querySelector('.navigation-page')
        const header = page.querySelector('header').getBoundingClientRect()
        const tab = page.querySelector('.navigation-tab').getBoundingClientRect()
        const actions = [...page.querySelectorAll('.navigation-card, .navigation-next')].map(e => e.getBoundingClientRect())
        return tab.top - header.top >= 6 && header.bottom - tab.bottom >= 6
          && actions.every(r => r.height >= 44 && r.left >= 0 && r.right <= document.documentElement.clientWidth)
      })()`), `${label}: papiertab en bediening bij ${width} px`)
      if ([390, 1280].includes(width)) await screenshot(`${label}-${width}`)
    }
  }
  await resize(1280, 720)
  await open('')
  await at(origin, '.choice-fields')
  assert.equal(await text('.navigation-sheet h1'), 'Kies je klas en vak')
  assert.equal(await evaluate(`document.querySelector('[name=klas]:checked').value`), 'demoklas')
  assert.equal(await evaluate(`document.querySelector('[name=vak]:checked').value`), 'fysica')
  await evaluate('document.fonts.ready.then(() => true)')
  await navLayout('00a-Klas-en-vak')
  await visiblePicker()
  await key('Escape')
  await click('Bekijk lessen')
  await at(listUrl, '.lesson-list')
  assert.equal(await text('.navigation-sheet h1'), 'Kies een les')
  assert.equal(await text('.selection-context'), 'Demoklas · Fysica')
  assert.equal(await evaluate(`document.querySelector('.lesson-card').href`), boardUrl)
  assert.equal(await evaluate(`document.querySelectorAll('.lesson-card').length`), 1)
  await evaluate('document.fonts.ready.then(() => true)')
  await navLayout('00b-Leskeuze')
  await hit('.navigation-tab')
  await at(origin + '?klas=demoklas&vak=fysica', '.choice-fields')
  await click('Bekijk lessen')
  await at(listUrl, '.lesson-list')
  await hit('.lesson-card')
  await at(boardUrl, '.agenda h1')
  await action('history.back()')
  await at(listUrl, '.lesson-list')
  await open('lessen/?klas=bestaat-niet&vak=fysica')
  await at(origin + 'lessen/?klas=bestaat-niet&vak=fysica', '.navigation-content')
  assert.equal(await text('.navigation-sheet h1'), 'Kies eerst je klas en vak')
  assert.equal(await evaluate(`!!document.querySelector('.lesson-card')`), false)
  await hit('.navigation-tab')
  await at(origin + '?vak=fysica', '.choice-fields')
  await open('lessen/druk-en-volume/')
  await at(boardUrl, '.agenda h1')
  assert.deepEqual(await evaluate('[...document.querySelectorAll(".phase h2")].map(e => e.textContent.trim().replace(/\\s+/g, " "))'), ['A Instap', 'B Verwerken', 'C Afsluiting'])
  assert.ok(await evaluate(`document.fonts.load('700 36px Kalam').then(fonts => fonts.some(font => font.status === 'loaded'))`), 'Kalam is lokaal geladen')
  assert.ok(await evaluate(`(async () => {
    const bg = getComputedStyle(document.querySelector('.abc-overview')).backgroundImage
    if (!bg.startsWith('url("')) return false
    const image = new Image()
    image.src = bg.slice(5, -2)
    await image.decode()
    return image.naturalWidth > 0
  })()`), 'Papiertextuur is geladen')
  assert.deepEqual(await evaluate(`[...document.querySelectorAll('.phase-time [aria-hidden]')].map(e => e.textContent.trim())`), ['± 5 min', '± 10 min', '± 5 min'])
  assert.ok(await evaluate(`[...document.querySelectorAll('.phasehead')].every(head =>
    getComputedStyle(head.querySelector('.phase-time')).fontFamily.includes('Kalam') && getComputedStyle(head).borderBottomWidth === '0px'
  )`), 'Richttijd blijft een stiftnotitie, zonder scheidingslijn')
  assert.equal(await evaluate(`document.querySelector('.agenda footer') === null`), true, 'De kaarten hebben geen extra legenda nodig')
  assert.deepEqual(await evaluate(`[...new Set([...document.querySelectorAll('.tile')].map(tile =>
    getComputedStyle(tile).borderInlineStartWidth))]`), ['10px'], 'Alle kaarttypes hebben dezelfde dikke kleurstrook')
  assert.doesNotMatch(await text('.agenda-heading'), /Fysica|Voorbeeldles/)
  assert.equal(await text('.subject-title'), 'Fysica')
  assert.equal(await text('.board-current[aria-current=page]'), 'Lesbord')
  const normalPaperTab = await paperTabStyle()
  assert.notEqual(normalPaperTab.shape, 'none', 'De papiertab heeft een afgesneden hoek')
  assert.equal(await evaluate(`document.querySelector('.board-subject').contains(document.querySelector('.board-context'))`), false, 'De tab staat los van de vaknaam')
  assert.ok(await evaluate(`!!document.querySelector('.toolbar .subject-icon[aria-hidden=true]')`), 'Fysica heeft een decoratief vakicoon')
  assert.deepEqual(await evaluate(`[...document.querySelectorAll('.toolbar button')].map(b => b.getAttribute('aria-label') || b.innerText.trim())`), ['Doelen', 'Toolbox', 'Schermvullend'])
  await hit('.toolbar [aria-label="Schermvullend"]')
  await waitFor(() => evaluate(`document.querySelector('.full-toggle')?.getAttribute('aria-pressed') === 'true'`), 'schermvullende modus of CSS-fallback')
  await hit('.toolbar [aria-label="Schermvullend"]')
  for (const [width, height] of [[320, 700], [390, 844], [680, 768], [768, 1024], [1024, 768], [1920, 1080], [1280, 720]]) {
    await resize(width, height)
    assert.equal(await evaluate('document.documentElement.scrollWidth <= innerWidth'), true, `Bord past bij ${width} px`)
    assert.ok(await evaluate(`(() => {
      const toolbar = document.querySelector('.toolbar').getBoundingClientRect()
      const tab = document.querySelector('.board-current').getBoundingClientRect()
      return toolbar.height <= (${width} <= 480 ? 96 : 62)
        && tab.top - toolbar.top >= 6 && toolbar.bottom - tab.bottom >= 6
    })()`), `Compacte kopbalk met donkere ruimte rond de papiertab bij ${width} px`)
    assert.ok(await evaluate(`[...document.querySelectorAll(".toolbar button")].every(b => {
      const r = b.getBoundingClientRect()
      return r.width >= 44 && r.height >= 44 && r.left >= 0 && r.right <= innerWidth
    })`), `Bediening past bij ${width} px`)
    assert.ok(await evaluate(`(() => {
      const [a, b, c] = [...document.querySelectorAll('.phase')].map(p => p.getBoundingClientRect())
      return ${width} <= 760 ? (a.bottom <= b.top && b.bottom <= c.top) : (a.right <= b.left && b.right <= c.left && a.top === b.top && b.top === c.top)
    })()`), `Volgorde A–B–C bij ${width} px`)
    assert.ok(await evaluate(`[...document.querySelectorAll('.phase')].every(phase => {
      const title = phase.querySelector('h2').getBoundingClientRect()
      const note = phase.querySelector('.phase-time').getBoundingClientRect()
      const card = phase.querySelector('.tile').getBoundingClientRect()
      return note.left >= title.right && note.top < title.bottom && Math.abs(note.right - card.right) < 1
    })`), `Richttijd markeert de rechterrand van elke kolom bij ${width} px`)
    if (width > 760) assert.ok(await evaluate(`(() => {
      const rows = [...document.querySelectorAll('.phase')].map(phase => [...phase.querySelectorAll('.tile')].map(tile => tile.getBoundingClientRect().top))
      return rows.every(row => row.every((top, index) => Math.abs(top - rows[0][index]) < 1))
    })()`), `Kaarten blijven per rij uitgelijnd bij ${width} px`)
    if ([390, 768, 1024, 1280].includes(width)) await screenshot(`01-ABC-overzicht-${width}`)
  }
  const sameModalPaper = selector => evaluate(`(() => {
    const board = getComputedStyle(document.querySelector('.abc-board'))
    const dialog = getComputedStyle(document.querySelector(${JSON.stringify(selector)}))
    return dialog.backgroundColor === board.backgroundColor && dialog.backgroundImage === board.backgroundImage
      && dialog.backgroundImage !== 'none'
  })()`)
  await evaluate("document.querySelector('.board-tools button').focus()")
  await press('Enter', 13)
  assert.equal(await evaluate('document.activeElement.innerText'), 'Sluit doelen')
  await press('n', 78)
  await press('Escape', 27)
  assert.equal(await evaluate('document.activeElement.innerText'), 'Sluit doelen')
  assert.ok(await sameModalPaper('.board-goals-dialog:modal'))
  assert.ok(await evaluate(`(() => {
    const goals = [...document.querySelectorAll('.goal-card')]
    return goals.length > 1 && goals.every(item => getComputedStyle(item).backgroundColor === 'rgba(0, 0, 0, 0)')
      && goals[1].getBoundingClientRect().top > goals[0].getBoundingClientRect().bottom
  })()`), 'Doelen staan als twee tekstgroepen op het papier')
  await reviewImages('W3-doelen')
  const goals = await text('dialog[open] .goal-list')
  assert.match(goals, /Zo toon ik het/)
  await press('Escape', 27)
  assert.equal(await evaluate("document.activeElement.innerText"), 'Doelen')
  const goalsCard = '#abc-card-terugblik'
  await evaluate(`document.querySelector('${goalsCard}').focus()`)
  await press('Enter', 13)
  assert.equal(await text('.board-goals-dialog:modal .goal-list'), goals)
  assert.ok(await evaluate('!!document.querySelector(".agenda")'))
  await press('Escape', 27)
  assert.equal(await evaluate('document.activeElement.id'), 'abc-card-terugblik')
  await evaluate("[...document.querySelectorAll('.board-tools button')].find(button => button.innerText === 'Toolbox').focus()")
  await press('Enter', 13)
  assert.equal(await evaluate('document.activeElement.innerText'), 'Sluit toolbox')
  assert.ok(await sameModalPaper('.toolbox-dialog:modal'))
  assert.equal(await evaluate('document.querySelector(".tool-solution").open'), false)
  assert.equal(await evaluate('document.querySelector(".toolbox-dialog a").href'), 'https://www.geogebra.org/graphing')
  await reviewImages('W3-toolbox')
  await hit('.tool-solution summary')
  await reviewImages('W3-correctie')
  assert.ok(await evaluate('document.querySelector(".tool-solution[open] math")'))
  await key('Escape')
  assert.equal(await evaluate('!!document.querySelector(".toolbox-dialog:modal")'), false)
  assert.equal(await evaluate('document.activeElement.innerText'), 'Toolbox')
  await press('Enter', 13)
  assert.equal(await evaluate('document.querySelector(".tool-solution").open'), false, 'De correctie begint bij heropenen weer dicht')
  await click('Sluit toolbox')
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

  const boardPaper = () => evaluate(`(() => {
    const { backgroundColor, backgroundImage } = getComputedStyle(document.querySelector('.abc-board'))
    return { backgroundColor, backgroundImage }
  })()`)
  const overviewPaper = await boardPaper()
  assert.equal(await text('#abc-card-voorspel .tile-foot'), 'Digitaal')
  assert.equal(await text('#abc-card-voorspel .tile-copy strong'), 'Wat weet je nog?')
  const cardIcon = await evaluate("document.querySelector('#abc-card-voorspel .tile-symbol').innerHTML")
  await evaluate("window.proefKopbalk = document.querySelector('.toolbar')")
  await hit('.phase:first-child .tile')
  assert.deepEqual(await boardPaper(), overviewPaper, 'De instap houdt hetzelfde papier en dezelfde vezels')
  assert.ok(await evaluate(`window.proefKopbalk === document.querySelector('.toolbar') && !document.querySelector('.phases')`))
  assert.equal(await text('.board-back span'), 'ABC-overzicht')
  assert.equal((await text('.activity-sheet .location')).replace(/\s+/g, ' '), 'A Instap')
  assert.equal(await text('.activity-sheet h1'), 'Voorspel de druk')
  assert.match(await text('.recall-situation'), /De temperatuur blijft gelijk/)
  assert.equal(await text('.recall-prompt'), 'Wat verwacht je voor de druk?')
  assert.equal(await evaluate(`document.querySelector('.activity-with-icon .situation-icon[aria-hidden=true]').innerHTML`), cardIcon)
  assert.ok(await evaluate(`document.querySelector('.situation-icon').nextElementSibling.matches('.recall-situation')`))
  assert.equal(await evaluate(`document.querySelector('.recall-prompt svg') === null`), true)
  assert.equal(await evaluate(`document.querySelector('.activity-sheet .recall-cue') === null`), true)
  assert.deepEqual(await paperTabStyle(), normalPaperTab, 'De terugknop behoudt kleur en vorm van de papiertab')
  assert.equal(await evaluate(`!!document.querySelector('.board-current')`), false)
  for (const [width, height] of [[1280, 720], [641, 768], [640, 768], [481, 768], [480, 768], [390, 844], [320, 700]]) {
    await resize(width, height)
    assert.ok(await evaluate(`(() => {
      const toolbar = document.querySelector('.toolbar').getBoundingClientRect()
      const buttons = [...document.querySelectorAll('.toolbar button')].map(el => el.getBoundingClientRect())
      const back = buttons[0]
      const subject = document.querySelector('.board-subject').getBoundingClientRect()
      const tools = document.querySelector('.board-tools').getBoundingClientRect()
      return buttons.length === 4 && buttons.every(b => b.width >= 44 && b.height >= 44 && b.right <= toolbar.right)
        && toolbar.height <= (${width} <= 480 ? 104 : 62)
        && back.top - toolbar.top >= 6 && toolbar.bottom - back.bottom >= 6
        && (${width} <= 480 ? back.top >= Math.max(subject.bottom, tools.bottom) : back.left >= subject.right && back.right <= tools.left)
    })()`), `Terugweg en vaknaam overlappen de bediening niet bij ${width} px`)
    if ([1280, 390, 320].includes(width)) await screenshot(`04-activiteit-${width}`)
  }
  assert.ok(await evaluate(`(() => {
    const content = document.querySelector('.recall-card')
    const prompt = content.querySelector('.recall-prompt')
    const situation = content.querySelector('.recall-situation')
    const icon = content.querySelector('.situation-icon')
    const title = document.querySelector('.activity-sheet h1')
    const subject = document.querySelector('.board-subject')
    const style = getComputedStyle(content)
    return style.backgroundColor === 'rgba(0, 0, 0, 0)' && style.borderInlineStartWidth === '0px'
      && title.getBoundingClientRect().left === subject.getBoundingClientRect().left
      && icon.getBoundingClientRect().left === title.getBoundingClientRect().left
      && prompt.getBoundingClientRect().left === title.getBoundingClientRect().left
      && situation.getBoundingClientRect().left >= icon.getBoundingClientRect().right
  })()`), 'Vraag en icoon staan in de linkermarge; alleen de situatie springt in')
  await visiblePicker()
  assert.ok(![firstName, secondName].includes(await unlockPicker()), 'Dezelfde trekking loopt door binnen het lesbord')
  await hit('.name-picker [aria-label="Sluit naamkiezer"]')
  await hit('.toolbar .board-back')
  await waitFor(() => evaluate('!!document.querySelector(".agenda h1")'), 'terug op het ABC-bord')
  await resize(1280, 720)
  await hit('.phase:first-child .tile')
  assert.equal(await text('.think-digits'), '0:40')
  await ticketImages('instap')
  await press('Tab', 9)
  assert.equal(await evaluate('document.activeElement.innerText'), 'Start denktijd')
  assert.equal(await evaluate("document.activeElement.matches(':focus-visible')"), true)
  await press('Enter', 13)
  await waitFor(async () => await text('.think-digits') !== '0:40', 'timer telt af')
  await press(' ', 32)
  assert.equal(await text('.think-status'), 'Denktijd gepauzeerd')
  await press('Tab', 9)
  await press('Tab', 9, 8)
  assert.equal(await evaluate('document.activeElement.innerText'), 'Hervat')
  await press('Enter', 13)
  assert.equal(await text('.think-status'), 'Denktijd loopt')
  // Versnel uitsluitend de wandklok waarvan de timer zijn eindtijd aftrekt.
  await evaluate('window.originalNow = Date.now; Date.now = () => window.originalNow() + 41000')
  await waitFor(async () => await text('.think-digits') === '0:00', 'denktijd voorbij')
  await evaluate('Date.now = window.originalNow; delete window.originalNow')
  assert.equal(await text('.think-status'), 'Denktijd voorbij')
  assert.equal(await pickerOpen(), false)
  assert.equal(await evaluate('!!document.querySelector(".picked-name, .feedback-answer")'), false)
  await click('Opnieuw')
  await click('Reset')
  assert.equal(await text('.think-digits'), '0:40')
  assert.equal(await evaluate('document.activeElement.innerText'), 'Start denktijd')
  await click('Toon antwoord')
  assert.match(await text('.feedback-answer'), /verdubbelt/)
  await command('Emulation.clearDeviceMetricsOverride')
  await command('Page.bringToFront')
  const nativeFullscreen = await command('Runtime.evaluate', {
    expression: 'document.documentElement.requestFullscreen().then(() => true, () => false)',
    userGesture: true, awaitPromise: true, returnByValue: true,
  }).then(response => response.result.value === true)
  await click('Verklaar het met het deeltjesmodel')
  await waitFor(() => evaluate('!!document.querySelector(".ppt-stage h2")'), 'presentatie')
  assert.ok(await evaluate('document.querySelector(".abc-board").inert'))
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
  await key('Escape')
  await waitFor(() => evaluate('!document.querySelector(".ppt-stage")'), 'presentatie gesloten')
  assert.equal(await evaluate('document.activeElement.tagName'), 'H1')
  await click('Open presentatie')
  assert.match(await text('.ppt-stage'), /Druk en volume/)
  await hit('[aria-label="Presentatie"] [aria-label="Sluiten"]')
  if (nativeFullscreen) {
    assert.equal(await evaluate('Boolean(document.fullscreenElement)'), true, 'Naamkiezer en presentatie laten bestaande fullscreen intact')
    await hit('.toolbar [aria-label="Schermvullend"]')
  }
  await click('Teken de twee toestanden')
  assert.deepEqual(await boardPaper(), overviewPaper)
  assert.equal(await evaluate(`getComputedStyle(document.querySelector('.tasks')).listStyleType`), 'decimal')
  await reviewImages('W2-schrift', true)
  assert.match(await text('.tasks'), /je schrift/)
  await click('Oefen stap voor stap')
  assert.deepEqual(await boardPaper(), overviewPaper)
  assert.ok(await evaluate(`document.querySelector('.actions a.btn-primary') && document.querySelector('.actions button.btn-ghost')`))
  await reviewImages('W2-leerlinglink', true)
  const path = await evaluate('document.querySelector(".surface a[target=_blank]").href')
  assert.equal(path, origin + 'leerpaden/boyle/')
  await command('Browser.grantPermissions', { origin: new URL(origin).origin, permissions: ['clipboardReadWrite', 'clipboardSanitizedWrite'] })
  await click('Kopieer leerlinglink')
  assert.equal(await text('.activity-copy [role=status]'), 'Leerlinglink gekopieerd.')
  assert.equal(await evaluate('navigator.clipboard.readText()'), path)
  await evaluate("Object.defineProperty(navigator, 'clipboard', { configurable: true, value: undefined })")
  await click('Kopieer leerlinglink')
  assert.match(await text('.activity-copy [role=status]'), /Kopiëren lukte niet/)
  await evaluate("delete navigator.clipboard")
  await click('Beantwoord het exitticket')
  assert.deepEqual(await boardPaper(), overviewPaper)
  assert.equal(await evaluate(`document.querySelector('.ticket .recall-cue, .ticket input') === null`), true)
  assert.deepEqual(await evaluate(`[...document.querySelectorAll('.choices li > b')].map(e => e.textContent.trim())`), ['1', '2'])
  await ticketImages('exit')
  assert.equal(await evaluate('!!document.querySelector(".choice-correct")'), false)
  await click('Toon antwoord')
  assert.match(await text('.choice-correct'), /Nee.*Juist/s)
  await click('Terug naar de doelen')
  assert.equal(await text('.board-goals-dialog:modal .goal-list'), goals)
  await click('Sluit doelen')
  assert.ok(await evaluate('!!document.querySelector(".agenda")'))
  assert.equal(await evaluate('document.activeElement.id'), 'abc-card-terugblik')

  await resize(320, 700)
  await visit('leerpaden/boyle/')
  const pathPaper = await evaluate(`(() => {
    const { backgroundColor, backgroundImage } = getComputedStyle(document.querySelector('.guided-shell'))
    return { backgroundColor, backgroundImage }
  })()`)
  assert.equal(pathPaper.backgroundColor, overviewPaper.backgroundColor)
  // Vite kan dezelfde kleine vezelasset bij afzonderlijke ingangen anders adresseren.
  assert.notEqual(pathPaper.backgroundImage, 'none')
  assert.equal(await evaluate(`getComputedStyle(document.querySelector('.guided-sheet')).backgroundColor`), 'rgba(0, 0, 0, 0)')
  assert.equal(await evaluate(`!!document.querySelector('.board-tools')`), false)
  await reviewImages('W4-start')
  await resize(320, 410)
  await click('Start het leerpad')
  await visiblePicker()
  await unlockPicker()
  await key('Escape')
  assert.equal(await pickerOpen(), false)
  assert.match(await text('.guided-step-intro h1'), /Zoek wat gelijk blijft/, 'Naamkiezer pauzeert het leerpad niet')
  await command('Emulation.clearDeviceMetricsOverride')
  if (!await evaluate('!!document.fullscreenElement')) {
    await command('Runtime.evaluate', {expression: "document.querySelector('.guided-fs-btn').click()", userGesture: true})
  }
  await waitFor(() => evaluate('!!document.fullscreenElement'), 'leerpad fullscreen')
  await hit('.guided-fs-btn')
  await waitFor(() => evaluate('!document.fullscreenElement'), 'leerpad normaal scherm')
  await reviewImages('W4-model')
  assert.ok(await evaluate('document.querySelector(".guided-sheet math")'))
  await click('Naar de begripsvraag')
  await hit('.guided-option:nth-of-type(1) input')
  await click('Controleer mijn antwoord')
  assert.match(await text('.guided-feedback'), /vier keer zo klein/)
  assert.equal(await evaluate('document.querySelector(".guided-forward button").disabled'), true)
  await resize(320, 700)
  await screenshot('03-leerpad-mobiel')
  assert.match(await text('.guided-feedback'), /Kies opnieuw met het model/)
  assert.equal(await evaluate('!!document.querySelector(".guided-help, .guided-forward .guided-small")'), false)
  await reviewImages('W4-begrip')
  await hit('.guided-option:nth-of-type(3) input')
  await click('Controleer mijn antwoord')
  await click('Verder')
  await click('Pauzeren')
  await command('Page.reload')
  await waitFor(() => evaluate('document.querySelector(".guided-progress-copy")?.innerText.includes("2 / 3")'), 'opgeslagen voortgang')
  await click('Ga verder waar je gebleven was')
  assert.match(await text('.guided-step-intro h1'), /Bereken de einddruk/)
  assert.equal((await text('.guided-source')).toLowerCase(), 'schrift')
  await reviewImages('W4-schrift')
  await hit('.guided-support summary')
  assert.ok(await evaluate('!!document.querySelector(".guided-support[open] math")'))
  await reviewImages('W4-schrift-hulp')
  await hit('.guided-support summary')
  await click('Vorige')
  assert.match(await text('.guided-feedback'), /Juist/)
  await click('Verder')
  await click('Gemaakt, verder')
  assert.match(await text('.guided-sheet'), /niet automatisch nagekeken/)
  await reviewImages('W4-afronding')
  await click('Afronding bewaren en stoppen')
  await click('Opnieuw beginnen')
  assert.equal(await evaluate('document.activeElement.innerText'), 'Annuleren')
  await press('Enter', 13)
  assert.equal(await evaluate('document.activeElement.innerText'), 'Opnieuw beginnen')
  assert.match(await text('.guided-progress-copy'), /3 \/ 3/)
  await click('Opnieuw beginnen')
  await click('Ja, opnieuw beginnen')
  assert.match(await text('.guided-progress-copy'), /0 \/ 3/)
  await click('Naar de begripsvraag')
  const savedProgress = await evaluate("localStorage.getItem('stem:leerpad:boyle-demo-v1')")
  const blocked = await command('Page.addScriptToEvaluateOnNewDocument', { source: `
    Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('Geblokkeerd', 'SecurityError') } })
    Element.prototype.requestFullscreen = () => Promise.reject(new Error('Geweigerd'))
  ` })
  await command('Page.reload')
  await waitFor(() => evaluate('!!document.querySelector(".guided-notice")'), 'opslagwaarschuwing')
  await click('Start het leerpad')
  await click('Naar de begripsvraag')
  assert.equal(await evaluate('!!document.fullscreenElement'), false)
  assert.match(await text('.guided-progress-copy'), /1 \/ 3/)
  await click('Pauzeren')
  await command('Page.removeScriptToEvaluateOnNewDocument', { identifier: blocked.identifier })
  await command('Page.reload')
  await waitFor(() => evaluate('document.querySelector(".guided-progress-copy")?.innerText.includes("1 / 3")'), 'herstel na geblokkeerde opslag')
  assert.equal(await evaluate("localStorage.getItem('stem:leerpad:boyle-demo-v1')"), savedProgress)
  assert.deepEqual(exceptions, [])
})
