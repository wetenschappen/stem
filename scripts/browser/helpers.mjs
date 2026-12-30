import assert from 'node:assert/strict'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { demoNames, demoPickerPassword } from '../../src/data/demo-roster.js'

export const boardPath = 'lessen/eerstegraadsfuncties/'
export const listPath = 'lessen/?klas=demoklas&vak=wiskunde'

export function isMainModule(metaUrl) {
  return Boolean(process.argv[1]) && pathToFileURL(resolve(process.argv[1])).href === metaUrl
}

export function createBoardHelpers(ctx) {
  const { origin, command, evaluate, action, click, waitFor, screenshot, exceptions, visit } = ctx
  const boardUrl = origin + boardPath
  const listUrl = origin + listPath
  const resize = (width, height) => command('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false })
  const text = selector => evaluate(`document.querySelector(${JSON.stringify(selector)}).innerText`)
  const hit = selector => action(`(() => {
    const element = document.querySelector(${JSON.stringify(selector)})
    if (!element) throw new Error('Element niet gevonden: ' + ${JSON.stringify(selector)})
    element.click()
  })()`)
  const key = value => action(`document.activeElement.dispatchEvent(new KeyboardEvent('keydown', { key: ${JSON.stringify(value)}, bubbles: true }))`)
  async function reviewImages(name, fullPage = false, inspect = null) {
    for (const [width, height] of [[1920, 1080], [1280, 720]]) {
      await resize(width, height)
      await evaluate('new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve(true))))')
      if (inspect) await inspect(width, height)
      const area = await evaluate(`(() => {
        const pane = document.querySelector('dialog:modal') || document.querySelector('.guided-shell') || document.querySelector('.activity-sheet')
        const r = pane.getBoundingClientRect()
        return { width: pane.clientWidth, content: pane.scrollWidth, height: r.height }
      })()`)
      assert.ok(area.content <= area.width + 1 && area.height > 0, `${name} op ${width}px: ${JSON.stringify(area)}`)
      const extent = await evaluate('({ client: document.documentElement.clientWidth, content: document.documentElement.scrollWidth })')
      assert.ok(extent.content <= extent.client, `${name}-${width}: geen horizontale overloop: ${JSON.stringify(extent)}`)
      if (width === 1280 || (width === 1920 && /^W2-/.test(name))) {
        await screenshot(`${name}-${width}`, fullPage)
      }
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
      const figure = document.querySelector('.function-figure')
      const svg = figure?.querySelector('svg[role=img]')
      const caption = figure?.querySelector('.function-figure__caption')
      const formula = figure?.querySelector('.function-figure__formula')
      const curve = svg?.querySelector('.coordinate-plane__curve')
      const viewBox = svg?.viewBox?.baseVal
      const curveBox = curve?.getBBox()
      const points = [...(svg?.querySelectorAll('.coordinate-plane__point') ?? [])].map(point => {
        const cx = Number(point.getAttribute('cx'))
        const cy = Number(point.getAttribute('cy'))
        const radius = Number(point.getAttribute('r'))
        return { cx, cy, radius,
          within: [cx, cy, radius].every(Number.isFinite)
            && cx - radius >= 0 && cx + radius <= viewBox?.width
            && cy - radius >= 0 && cy + radius <= viewBox?.height }
      })
      const question = document.querySelector('.ticket h1').getBoundingClientRect()
      const diagram = figure.getBoundingClientRect()
      const stepnav = document.querySelector('.stepnav')
      const stepnavButtons = [...stepnav.children].filter(child => child.matches('button'))
      const stepnavRight = stepnav.getBoundingClientRect().right
      const lastStepnavButtonRight = stepnavButtons.at(-1)?.getBoundingClientRect().right
      const emphasis = document.querySelector('.ticket-question .activity-emphasis')
      return {
        clientWidth, scrollWidth,
        navigation: { buttonCount: stepnavButtons.length, right: stepnavRight, lastButtonRight: lastStepnavButtonRight },
        fits: buttons.every(button => {
          const r = button.getBoundingClientRect()
          return r.width >= 44 && r.height >= 44 && r.left >= 0 && r.right <= clientWidth
        }),
        diagram: {
          left: diagram.left, right: diagram.right, top: diagram.top, bottom: diagram.bottom,
          role: svg?.getAttribute('role'),
          description: svg?.getAttribute('aria-label') ?? '',
          formula: formula?.textContent.replace(/\\s+/g, ' ').trim() ?? '',
          caption: caption?.textContent.replace(/\\s+/g, ' ').trim() ?? '',
          curve: {
            present: Boolean(curve),
            path: curve?.getAttribute('d') ?? '',
            within: Boolean(curveBox) && curveBox.x >= 0 && curveBox.y >= 0
              && curveBox.x + curveBox.width <= (viewBox?.width ?? 600) + 0.01
              && curveBox.y + curveBox.height <= (viewBox?.height ?? 600) + 0.01,
          },
          points,
          emphasisColor: emphasis && getComputedStyle(emphasis).color,
          emphasisWeight: emphasis && Number(getComputedStyle(emphasis).fontWeight),
        },
        composition: question.right <= diagram.left + 1
          && question.top < diagram.bottom && question.bottom > diagram.top,
      }
    })()`)
    assert.ok(sizes.fits, `Ticketbediening bij ${width}px: ${JSON.stringify(sizes)}`)
    if (sizes.navigation.buttonCount === 1) {
      assert.ok(Math.abs(sizes.navigation.lastButtonRight - sizes.navigation.right) <= 1,
        `${width}px: de enige vervolgstap staat rechts in de navigatie: ${JSON.stringify(sizes.navigation)}`)
    }
    assert.ok(sizes.scrollWidth <= sizes.clientWidth,
      `${width}px: geen horizontale overloop in het ticket: ${JSON.stringify({ clientWidth: sizes.clientWidth, scrollWidth: sizes.scrollWidth })}`)
    assert.ok(sizes.diagram.role === 'img' && sizes.diagram.description.trim().length > 20,
      `${width}px: de figuur heeft een beschrijvende rol en tekstalternatief: ${JSON.stringify(sizes.diagram)}`)
    assert.ok(sizes.diagram.formula.length > 0 && sizes.diagram.caption.includes(sizes.diagram.formula),
      `${width}px: het voorschrift staat als bijschrift bij de figuur: ${JSON.stringify(sizes.diagram)}`)
    assert.ok(sizes.diagram.curve.present && /^M /.test(sizes.diagram.curve.path) && sizes.diagram.curve.path.includes(' L ')
      && !/NaN|Infinity|undefined/.test(sizes.diagram.curve.path) && sizes.diagram.curve.within,
    `${width}px: de rechte is een geldig pad binnen het assenstelsel: ${JSON.stringify(sizes.diagram.curve)}`)
    assert.ok(sizes.diagram.points.length >= 1 && sizes.diagram.points.every(point => point.within),
      `${width}px: de gemarkeerde punten blijven binnen het assenstelsel: ${JSON.stringify(sizes.diagram.points)}`)
    assert.ok(sizes.composition, `${width}px: vraag en figuur volgen de bedoelde leesvolgorde: ${JSON.stringify(sizes)}`)
    assert.ok(sizes.diagram.emphasisColor && sizes.diagram.emphasisWeight >= 700,
      `${width}px: sleutelwoord is nadrukkelijk en gekleurd: ${JSON.stringify(sizes.diagram)}`)
    await evaluate("document.querySelector('.stepnav button:last-child').scrollIntoView({block:'end'})")
    assert.ok(await evaluate("document.querySelector('.stepnav button:last-child').getBoundingClientRect().bottom <= innerHeight + 1"))
    await evaluate('window.scrollTo(0,0)')
  }
  async function checkOpenTicketViewport(ticket, width, height) {
    const layout = await evaluate(`(() => {
      const sheet = document.querySelector('.activity-sheet')
      const tools = document.querySelector('.ticket-tools')
      const answer = document.querySelector('.feedback-answer')
      const navigation = document.querySelector('.stepnav')
      const rect = element => {
        const r = element.getBoundingClientRect()
        return { left: r.left, top: r.top, right: r.right, bottom: r.bottom, width: r.width, height: r.height }
      }
      return {
        scrollY: window.scrollY,
        viewportHeight: innerHeight,
        answerText: answer.innerText,
        sheet: rect(sheet), tools: rect(tools), answer: rect(answer), navigation: rect(navigation),
      }
    })()`)
    assert.ok(layout.scrollY === 0 && layout.answer.top >= 0 && layout.answer.bottom <= layout.viewportHeight + 1
      && layout.navigation.top >= 0 && layout.navigation.bottom <= layout.viewportHeight + 1
      && layout.answer.width >= layout.tools.width * .97 && layout.answer.height > 0
      && layout.answerText.length < 160,
    `${ticket}: antwoord en navigatie passen zonder scroll op ${width}×${height}: ${JSON.stringify(layout)}`)
  }
  async function ticketImages(ticket, { expectTimerElapsed = false } = {}) {
    assert.equal(await evaluate('!!document.querySelector(".feedback-answer, .choice-correct")'), false)
    assert.equal(await evaluate("document.querySelector('.ticket-reveal').getAttribute('aria-expanded')"), 'false')
    if (expectTimerElapsed) {
      assert.equal(await text('.think-digits'), '0:00', `${ticket}: de volledige denktijd is verstreken`)
      assert.equal(await evaluate("document.querySelector('.ticket-reveal').disabled"), false, `${ticket}: na de volledige denktijd blijft de antwoordknop beschikbaar`)
    }
    if (ticket === 'instap') assert.equal(await evaluate("document.querySelectorAll('.stepnav > button').length"), 1)
    assert.ok(await evaluate(`(() => {
      const heading = document.activeElement
      const describedBy = heading.getAttribute('aria-describedby')
      const context = describedBy ? document.getElementById(describedBy) : null
      const situation = document.querySelector('.recall-situation')
      const descriptionOk = situation
        ? context?.matches('.recall-situation') && context.getBoundingClientRect().top >= 0
          && !!(context.compareDocumentPosition(heading) & Node.DOCUMENT_POSITION_FOLLOWING)
        : describedBy === null
      return heading.matches('.ticket h1') && document.querySelectorAll('.ticket h1').length === 1
        && descriptionOk
    })()`), `${ticket}: de gefocuste hoofdvraag verwijst naar de zichtbare voorwaarde wanneer die aanwezig is`)
    for (const [width, height] of [
      [901, 600], [1024, 768], [1152, 648], [1280, 600], [1366, 768],
      [1440, 810], [1536, 864], [1920, 1080], [1280, 720],
    ]) {
      await resize(width, height)
      await checkTicketLayout(width)
      if (await evaluate(`!!document.querySelector('.recall-situation')`)) {
        assert.ok(await evaluate(`document.querySelector('.recall-situation').getBoundingClientRect().bottom
          <= document.querySelector('.ticket h1').getBoundingClientRect().top + 1`))
      }
      if ([1280, 1920].includes(width) && height !== 600) await screenshot(`${ticket}-dicht-${width}`, true)
      if (width === 1280 && height === 600) await screenshot(`${ticket}-kort-1280x600-dicht`, true)
      await hit('.ticket-reveal')
      assert.equal(await evaluate("document.querySelector('.ticket-reveal').getAttribute('aria-expanded')"), 'true')
      if (width >= 1280) {
        assert.ok(await evaluate(`[...document.querySelectorAll('.feedback-answer, .choices li')].every(el => {
          const style = getComputedStyle(el)
          return parseFloat(style.fontSize) >= 24 && style.backgroundColor === 'rgba(0, 0, 0, 0)'
        })`), `${ticket}: keuzes en antwoord zijn groot en staan rechtstreeks op het papier`)
      }
      await checkTicketLayout(width)
      if (width >= 1152) await checkOpenTicketViewport(ticket, width, height)
      if ([1280, 1920].includes(width) && height !== 600) await screenshot(`${ticket}-open-${width}`, true)
      if (width === 1280 && height === 600) await screenshot(`${ticket}-kort-1280x600-open`, true)
      await hit('.ticket-reveal')
      assert.equal(await evaluate("document.querySelector('.ticket-reveal').getAttribute('aria-expanded')"), 'false')
      assert.equal(await evaluate('!!document.querySelector(".feedback-answer, .choice-correct")'), false)
    }
  }
  const boardPaper = () => evaluate(`(() => {
    const { backgroundColor, backgroundImage } = getComputedStyle(document.querySelector('.abc-board'))
    return { backgroundColor, backgroundImage }
  })()`)
  const paperTabStyle = () => evaluate(`(() => {
    const paper = getComputedStyle(document.querySelector('.board-context'), '::before')
    return { color: paper.backgroundColor, shape: paper.clipPath }
  })()`)
  // Een fractionele kolombreedte kan een pixel papier tussen twee lijnen laten.
  // Controleer daarom de gerenderde rechterhoeken, ook in de middelste kolom.
  async function checkFrameCorners() {
    const tiles = await evaluate(`[...document.querySelectorAll('.tile')].map(tile => {
      const { right, top, bottom } = tile.getBoundingClientRect()
      return { id: tile.id, x: Math.round(right) - 12, y: Math.round(top), height: Math.round(bottom) - Math.round(top) }
    })`)
    for (const { id, x, y, height } of tiles) {
      const { data } = await command('Page.captureScreenshot', { format: 'png', clip: { x, y, width: 12, height, scale: 1 } })
      const joins = await evaluate(`(async () => {
        const image = new Image()
        image.src = 'data:image/png;base64,${data}'
        await image.decode()
        const ctx = new OffscreenCanvas(image.width, image.height).getContext('2d')
        ctx.drawImage(image, 0, 0)
        const pixels = ctx.getImageData(0, 0, image.width, image.height).data
        // Het groene kanaal van het papier ligt rond 245; ook lichter krijt is duidelijk donkerder.
        const ink = (x, y) => pixels[4 * (y * image.width + x) + 1] < 195
        return [0, image.height - 1].map((y, i) => {
          const inner = y + (i ? -1 : 1)
          for (let x = 0; x < image.width; x++) {
            if (!ink(x, y) && !ink(x, inner)) return false
          }
          return ink(image.width - 2, inner) && ink(image.width - 1, inner)
        })
      })()`)
      assert.deepEqual(joins, [true, true], `${id}: doorlopende boven- en onderlijn tot aan de rechterrand`)
    }
  }
  async function checkPhase(name) {
    assert.equal((await text('.toolbar [aria-current=step]')).replace(/\s+/g, ' '), name)
    assert.ok(await evaluate(`(() => {
      const phase = document.querySelector('.board-phase')
      return phase.tabIndex < 0 && !phase.closest('button, a, [role=button]')
        && !document.querySelector('.activity-sheet .location, .activity-sheet .board-phase')
    })()`), `${name} staat als context bij de terugweg, zonder extra knop`)
  }
  async function checkProjectedText(selector) {
    const sizes = await evaluate(`[...document.querySelectorAll(${JSON.stringify(selector)})].map(el => {
      const style = getComputedStyle(el)
      return { size: parseFloat(style.fontSize), weight: Number(style.fontWeight) }
    })`)
    assert.ok(sizes.length && sizes.every(({ size, weight }) => size >= 24 && weight >= 500),
      `Klassikale lestekst ${selector} bij 1280 px: ${JSON.stringify(sizes)}`)
  }
  async function checkActivityHeader(width) {
    assert.ok(await evaluate(`(() => {
      const bounds = selector => document.querySelector(selector).getBoundingClientRect()
      const header = bounds('.toolbar')
      const subject = bounds('.board-subject')
      const back = bounds('.board-back')
      const phase = bounds('.board-phase')
      const tools = bounds('.board-tools')
      const buttons = [...document.querySelectorAll('.toolbar button')].map(el => el.getBoundingClientRect())
      const fits = buttons.length === 4 && buttons.every(b =>
        b.width >= 44 && b.height >= 44 && b.left >= 0 && b.right <= document.documentElement.clientWidth)
      const byTab = phase.left > back.right && phase.top >= back.top && phase.bottom <= back.bottom
      const singleRow = back.left >= subject.right && back.right <= tools.left
        && byTab && phase.right <= tools.left && header.height <= 62
      const sameHeight = buttons.every(b => b.height === buttons[0].height)
      const backStyle = getComputedStyle(document.querySelector('.board-back'))
      const actionStyle = getComputedStyle(document.querySelector('.header-action'))
      const sameType = ['fontFamily','fontSize','fontWeight','lineHeight','letterSpacing']
        .every(prop => backStyle[prop] === actionStyle[prop])
      return fits && sameHeight && sameType && phase.right <= document.documentElement.clientWidth && phase.bottom <= header.bottom
        && back.top - header.top >= 6 && header.bottom - back.bottom >= 6
        && singleRow
    })()`), `Vak, terugweg, fase en hulpmiddelen blijven leesbaar en gescheiden bij ${width} px`)
  }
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
  const open = path => command('Page.navigate', { url: origin + path })
  const at = (url, selector) => waitFor(() => evaluate(`location.href === ${JSON.stringify(url)} && !!document.querySelector(${JSON.stringify(selector)})`), url)
  async function overviewAfterPresentation(label) {
    await waitFor(() => evaluate(`!document.querySelector('.ppt-stage, [aria-label="Presentatie"]') && !!document.querySelector('.agenda h1')`), label)
    assert.ok(await evaluate(`(() => {
      const board = document.querySelector('.abc-board')
      return board.classList.contains('abc-overview') && !board.inert
        && !document.querySelector('.activity-sheet')
        && document.activeElement.matches('.agenda h1')
        && window.scrollY === 0 && board.scrollTop === 0
    })()`), `${label}: focus en scroll zijn terug op het ABC-overzicht zonder presentatiestatus`)
  }
  const navLayout = async label => {
    for (const [width, height] of [[901, 600], [1024, 768], [1280, 720], [1920, 1080]]) {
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
      if (width === 1280) await screenshot(`${label}-${width}`)
    }
  }
  const sameModalPaper = selector => evaluate(`(() => {
    const board = getComputedStyle(document.querySelector('.abc-board'))
    const paper = getComputedStyle(document.querySelector(${JSON.stringify(selector)}))
    return paper.backgroundColor === board.backgroundColor && paper.backgroundImage === board.backgroundImage
      && paper.backgroundImage !== 'none'
  })()`)
  const hasBlurredBackdrop = selector => evaluate(`(() => {
    const backdrop = getComputedStyle(document.querySelector(${JSON.stringify(selector)}), '::backdrop')
    return backdrop.backgroundColor !== 'rgba(0, 0, 0, 0)' && backdrop.backdropFilter.includes('14px')
  })()`)
  const contrastRatio = async (foreground, background) => evaluate(`(() => {
    const rgb = color => color.match(/[0-9.]+/g).slice(0, 3).map(Number).map(value => {
      value /= 255
      return value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4
    })
    const luminance = color => {
      const [r, g, b] = rgb(color)
      return .2126 * r + .7152 * g + .0722 * b
    }
    const foreground = getComputedStyle(document.querySelector(${JSON.stringify(foreground)})).color
    const background = getComputedStyle(document.querySelector(${JSON.stringify(background)})).backgroundColor
    const values = [luminance(foreground), luminance(background)].sort((a, b) => b - a)
    return (values[0] + .05) / (values[1] + .05)
  })()`)
  async function checkContrast(foreground, background, label) {
    const ratio = await contrastRatio(foreground, background)
    assert.ok(ratio >= 4.5, `${label}: contrast ${ratio.toFixed(2)}:1`)
  }
  async function checkGoalsLayout(width, { allowVerticalScroll = false } = {}) {
    const metrics = await evaluate(`(() => {
      const rect = element => {
        const r = element.getBoundingClientRect()
        return { left: r.left, top: r.top, right: r.right, bottom: r.bottom, width: r.width, height: r.height }
      }
      const textInfo = element => {
        const style = getComputedStyle(element)
        return { ...rect(element), text: element.innerText, size: parseFloat(style.fontSize), color: style.color,
          display: style.display, clientWidth: element.clientWidth, scrollWidth: element.scrollWidth,
          clientHeight: element.clientHeight, scrollHeight: element.scrollHeight, textOverflow: style.textOverflow }
      }
      const shell = document.querySelector('.board-goals-dialog:modal')
      const sheet = document.querySelector('.board-goals-sheet')
      const header = document.querySelector('.board-dialog-head')
      const title = document.querySelector('#goals-title')
      const scroll = document.querySelector('.board-goals-scroll')
      const list = document.querySelector('.goal-list')
      const condition = document.querySelector('.goal-condition')
      const close = document.querySelector('.board-dialog-close')
      const closeStyle = getComputedStyle(close)
      const listStyle = getComputedStyle(list)
      const canvas = document.createElement('canvas')
      const context = canvas.getContext('2d')
      context.font = listStyle.fontWeight + ' ' + listStyle.fontSize + ' ' + listStyle.fontFamily
      const ch = context.measureText('0').width
      const goals = [...document.querySelectorAll('.goal-card')]
      const sentences = goals.map(goal => goal.querySelector('.goal-sentence'))
      const text = [condition, ...sentences].filter(element => element && getComputedStyle(element).display !== 'none' && element.getClientRects().length)
      return {
        viewport: { width: innerWidth, height: innerHeight },
        shell: rect(shell), shellBackground: getComputedStyle(shell).backgroundColor,
        shellImage: getComputedStyle(shell).backgroundImage, shellBorder: getComputedStyle(shell).borderTopWidth,
        sheet: rect(sheet), sheetBorder: getComputedStyle(sheet).borderTopWidth,
        header: rect(header), title: { ...textInfo(title), focused: document.activeElement === title },
        close: { ...rect(close), size: parseFloat(closeStyle.fontSize), family: closeStyle.fontFamily,
          background: closeStyle.backgroundColor, border: closeStyle.borderTopWidth },
        condition: condition && textInfo(condition), conditionCount: document.querySelectorAll('.goal-condition').length,
        order: list.querySelector('.goal-order')?.tagName,
        legacyContentCount: document.querySelectorAll('.goal-card h3, .goal-card .goal-description, .goal-card .goal-evidence').length,
        actionCount: document.querySelectorAll('.goal-action').length,
        strongCount: document.querySelectorAll('.goal-card .goal-sentence strong').length,
        scroll: { left: rect(scroll).left, top: rect(scroll).top, right: rect(scroll).right, bottom: rect(scroll).bottom,
          width: scroll.clientWidth, content: scroll.scrollWidth, height: scroll.clientHeight,
          contentHeight: scroll.scrollHeight, topOffset: scroll.scrollTop,
          overflowX: getComputedStyle(scroll).overflowX, overflowY: getComputedStyle(scroll).overflowY },
        list: { width: rect(list).width, maxWidth: ch * 72,
          contentWidth: list.scrollWidth },
        goals: goals.map(goal => {
          const number = goal.querySelector('.goal-number')
          const action = goal.querySelector('.goal-action')
          const numberStyle = getComputedStyle(number)
          const actionStyle = getComputedStyle(action)
          return { ...rect(goal), background: getComputedStyle(goal).backgroundColor,
            number: { ...textInfo(number), ariaHidden: number.getAttribute('aria-hidden'),
              weight: Number(numberStyle.fontWeight), family: numberStyle.fontFamily, color: numberStyle.color },
            sentence: textInfo(goal.querySelector('.goal-sentence')),
            action: { ...textInfo(action), weight: Number(actionStyle.fontWeight), color: actionStyle.color } }
        }),
        text: text.map(textInfo),
        root: { client: document.documentElement.clientWidth, content: document.documentElement.scrollWidth },
        bodyOverflow: getComputedStyle(document.body).overflowY,
      }
    })()`)
    assert.ok(Math.abs(metrics.shell.width - metrics.viewport.width) <= 1
      && Math.abs(metrics.shell.height - metrics.viewport.height) <= 1,
    `Doelenshell vult ${width}px × ${metrics.viewport.height}px: ${JSON.stringify(metrics.shell)}`)
    assert.equal(metrics.shellBackground, 'rgba(0, 0, 0, 0)', 'De schermvullende shell blijft transparant')
    assert.equal(metrics.shellImage, 'none', 'De shell draagt geen papiertextuur')
    assert.equal(metrics.shellBorder, '0px', 'De shell heeft geen paneelrand')
    assert.equal(metrics.bodyOverflow, 'hidden', 'Het bord scrollt niet mee onder het doelenvenster')
    assert.ok(metrics.sheet.left >= 7 && metrics.sheet.top >= 7
      && metrics.sheet.right <= metrics.viewport.width - 7 && metrics.sheet.bottom <= metrics.viewport.height - 7,
    `De papieren sheet laat de vervaagde rand rondom zichtbaar: ${JSON.stringify(metrics.sheet)}`)
    assert.equal(metrics.sheetBorder, '1px', 'De sheet heeft een dunne zichtbare rand')
    assert.ok(metrics.title.focused && metrics.title.top >= metrics.header.top - 1
      && metrics.title.bottom <= metrics.header.bottom + 1,
    `De gefocuste kop blijft zichtbaar in de vaste header: ${JSON.stringify(metrics.title)}`)
    assert.ok(metrics.close.left >= 0 && metrics.close.right <= metrics.viewport.width
      && metrics.close.top >= 0 && metrics.close.bottom <= metrics.viewport.height
      && metrics.close.height >= 54 && metrics.close.size >= 20 && metrics.close.size <= 24
      && metrics.close.family.includes('Kalam') && metrics.close.background === 'rgba(0, 0, 0, 0)'
      && metrics.close.border === '0px', `De sluitactie blijft bereikbaar als grote ghost-knop: ${JSON.stringify(metrics.close)}`)
    assert.equal(metrics.goals.length, 3, 'Het doelenvenster toont precies drie doelen')
    assert.equal(metrics.order, 'OL', 'De doelen hebben een herkenbare geordende opsomming')
    assert.equal(metrics.conditionCount, 0, 'De wiskundedoelen tonen geen gezamenlijke voorwaarde')
    assert.equal(metrics.condition, null)
    assert.equal(metrics.legacyContentCount, 0, 'De doelen bevatten geen eigen kop, bewijslabel of bewijsregel')
    assert.equal(metrics.actionCount, 3, 'Elk doel heeft precies één geaccentueerd werkwoord')
    assert.equal(metrics.strongCount, 3, 'Alleen het gekozen werkwoord is vet gezet')
    assert.ok(metrics.goals.every((goal, index) => goal.background === 'rgba(0, 0, 0, 0)'
      && goal.number.text.trim() === String(index + 1) && goal.number.ariaHidden === 'true'
      && goal.number.weight >= 700 && goal.action.weight >= 700
      && goal.number.color !== goal.sentence.color && goal.action.color === goal.sentence.color),
    `De drie doelen hebben blauwe stiftcijfers en één vet werkwoord in donkere inkt: ${JSON.stringify(metrics.goals)}`)
    assert.ok(metrics.goals.slice(1).every((goal, index) => goal.top > metrics.goals[index].bottom), 'De doelen staan in lesvolgorde onder elkaar')
    if (!allowVerticalScroll && width >= 1280 && metrics.viewport.height >= 720) {
      const minGap = Math.min(120, Math.max(48, metrics.viewport.height * .1))
      assert.ok(metrics.goals.slice(1).every((goal, index) => goal.top - metrics.goals[index].bottom >= minGap - 1),
        `Op ruime projectie staan de doelen duidelijk verder uit elkaar (minimaal ${minGap}px): ${JSON.stringify(metrics.goals)}`)
    }
    assert.ok(metrics.scroll.content <= metrics.scroll.width + 1 && metrics.list.contentWidth <= metrics.list.width + 1,
      `Geen horizontale overloop in het doelenvenster: ${JSON.stringify(metrics.scroll)}`)
    assert.equal(metrics.text.length, 3, 'Alle drie ik-zinnen zijn zichtbaar')
    assert.ok(metrics.text.every(text => text.scrollWidth <= text.clientWidth + 1
      && text.scrollHeight <= text.clientHeight + 2 && text.textOverflow !== 'ellipsis'
      && text.left >= metrics.scroll.left - 1 && text.right <= metrics.scroll.right + 1
      && (allowVerticalScroll || (text.top >= metrics.scroll.top - 1 && text.bottom <= metrics.scroll.bottom + 1))),
    `Geen doeltekst wordt afgekapt of verborgen: ${JSON.stringify(metrics.text)}`)
    assert.ok(allowVerticalScroll || metrics.goals.every(goal =>
      goal.top >= metrics.scroll.top - 1 && goal.bottom <= metrics.scroll.bottom + 1),
    `Alle drie doelen blijven tegelijk binnen het leesvlak: ${JSON.stringify(metrics.goals)}`)
    assert.equal(metrics.scroll.overflowX, 'hidden')
    assert.equal(metrics.scroll.overflowY, 'auto')
    assert.ok(metrics.list.width <= metrics.list.maxWidth + 1, `Leesbreedte blijft maximaal 72ch: ${JSON.stringify(metrics.list)}`)
    assert.ok(metrics.root.content <= metrics.root.client, `Geen documentbrede horizontale overloop bij ${width}px: ${JSON.stringify(metrics.root)}`)
    assert.equal(metrics.scroll.topOffset, 0, 'De meting begint bovenaan het eigen doelenleesvlak')
    if (allowVerticalScroll) {
      assert.ok(metrics.scroll.contentHeight > metrics.scroll.height, `Bij overflow blijft het eigen leesvlak scrollbaar: ${JSON.stringify(metrics.scroll)}`)
    } else {
      assert.ok(metrics.scroll.contentHeight <= metrics.scroll.height + 1,
        `Alle drie doelen staan tegelijk in beeld bij ${width}×${metrics.viewport.height}: ${JSON.stringify(metrics.scroll)}`)
    }
    assert.ok(metrics.goals.every(goal => goal.sentence.size >= 32 && goal.sentence.size <= 42),
      `Projectiedoelen blijven 32–42 px: ${JSON.stringify(metrics.goals)}`)
    if (allowVerticalScroll) {
      const reachable = await evaluate(`(() => {
        const scroll = document.querySelector('.board-goals-scroll')
        const header = document.querySelector('.board-dialog-head').getBoundingClientRect()
        const close = document.querySelector('.board-dialog-close').getBoundingClientRect()
        const before = { header: header.toJSON(), close: close.toJSON() }
        const first = document.querySelector('.goal-card:first-child .goal-sentence')
        first.scrollIntoView({ block: 'start' })
        const pane = scroll.getBoundingClientRect()
        const firstBox = first.getBoundingClientRect()
        const firstReachable = firstBox.bottom > pane.top && firstBox.top < pane.bottom
        scroll.scrollTop = scroll.scrollHeight
        const last = document.querySelector('.goal-card:last-child .goal-sentence').getBoundingClientRect()
        const afterHeader = document.querySelector('.board-dialog-head').getBoundingClientRect()
        const afterClose = document.querySelector('.board-dialog-close').getBoundingClientRect()
        const afterPane = scroll.getBoundingClientRect()
        const fixed = (a, b) => Math.abs(a.top - b.top) < 1 && Math.abs(a.bottom - b.bottom) < 1
        return { firstReachable, lastReachable: last.top >= afterPane.top - 1 && last.bottom <= afterPane.bottom + 1,
          scrolled: scroll.scrollTop > 0, headerFixed: fixed(before.header, afterHeader), closeFixed: fixed(before.close, afterClose),
          closeVisible: afterClose.top >= 0 && afterClose.bottom <= innerHeight,
          headerVisible: afterHeader.top >= 0 && afterHeader.bottom <= innerHeight }
      })()`)
      assert.ok(reachable.firstReachable && reachable.lastReachable && reachable.scrolled
        && reachable.headerFixed && reachable.closeFixed && reachable.closeVisible && reachable.headerVisible,
      `Bij overflow blijven begin, laatste doelzin en sluitknop bereikbaar: ${JSON.stringify(reachable)}`)
      await evaluate('document.querySelector(".board-goals-scroll").scrollTop = 0')
    }
  }
  return {
    origin, command, evaluate, action, click, waitFor, screenshot, exceptions, visit,
    boardUrl, listUrl, resize, text, hit, key, press, pickerOpen,
    enterPassword, unlockPicker, visiblePicker, open, at,
    boardPaper, paperTabStyle, sameModalPaper, hasBlurredBackdrop, contrastRatio, checkContrast, reviewImages,
    checkTicketLayout, checkOpenTicketViewport, ticketImages, checkFrameCorners, checkPhase,
    checkProjectedText, checkActivityHeader, overviewAfterPresentation, navLayout,
    checkGoalsLayout,
  }
}
