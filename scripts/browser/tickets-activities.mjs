import assert from 'node:assert/strict'
import { runBrowser } from '../lib/browser-harness.mjs'
import { createBoardHelpers, isMainModule } from './helpers.mjs'

export async function run() {
  await runBrowser('stem-demo-tickets-activities', async ctx => {
    const {
      origin, command, evaluate, click, waitFor, screenshot,
      boardUrl, resize, text, hit, key, press, pickerOpen,
      open, at, boardPaper, paperTabStyle, reviewImages, ticketImages,
      checkPhase, checkProjectedText, checkActivityHeader, overviewAfterPresentation,
      visiblePicker, unlockPicker, exceptions,
    } = createBoardHelpers(ctx)
    const goals = [
      'Ik kan voorspellen wat er met de druk gebeurt als ik gas samendruk.',
      'Ik kan met een tekening van de deeltjes uitleggen waarom de druk verandert.',
      'Ik kan de nieuwe druk berekenen.',
    ]

    await resize(1280, 720)
    await open('lessen/druk-en-volume/')
    await at(boardUrl, '.agenda h1')
    const overviewPaper = await boardPaper()
    const normalPaperTab = await paperTabStyle()
    const cardIcon = await evaluate("document.querySelector('#abc-card-voorspel .tile-symbol').innerHTML")
    // Twee eerdere trekkingen op hetzelfde lesbord voor de controle op ontdubbeling.
    await visiblePicker()
    const firstName = await unlockPicker()
    await click('Andere naam')
    const secondName = await text('.picked-name')
    assert.notEqual(secondName, firstName)
    await key('Escape')
    assert.equal(await pickerOpen(), false)

    // Instap: openen vanaf het ABC-overzicht.
    await evaluate("window.proefKopbalk = document.querySelector('.toolbar')")
    await evaluate("document.querySelector('#abc-card-voorspel').focus()")
    await press('Tab', 9)
    await press('Tab', 9, 8)
    assert.ok(await evaluate(`document.activeElement.matches('#abc-card-voorspel:focus-visible') &&
      parseFloat(getComputedStyle(document.activeElement).outlineWidth) >= 2`))
    await press('Enter', 13)
    assert.deepEqual(await boardPaper(), overviewPaper, 'De instap houdt hetzelfde papier en dezelfde vezels')
    assert.ok(await evaluate(`window.proefKopbalk === document.querySelector('.toolbar') && !document.querySelector('.phases')`))
    assert.equal(await text('.board-back span'), 'ABC-overzicht')
    await checkPhase('A Instap')
    assert.equal(await evaluate('document.querySelectorAll(".ticket h1").length'), 1)
    assert.equal(await text('.ticket h1'), 'Wat gebeurt er met de druk?')
    assert.equal(await evaluate('document.activeElement.matches(".ticket h1")'), true)
    assert.doesNotMatch(await text('.ticket'), /Voorspel de druk|A\s*Instap/)
    assert.match(await text('.recall-situation'), /De temperatuur blijft gelijk/)
    assert.ok(await evaluate('!!document.querySelector(".volume-comparison")'), 'Instap toont de vergelijking uit haar lesdata')
    assert.equal(await evaluate(`document.querySelector('.volume-comparison__states').innerText.replace(/\\s+/g, ' ').trim()`), 'Vóór 100 mL → Na 50 mL')
    assert.match(await text('.volume-comparison__notes'), /Evenveel deeltjes.*Temperatuur gelijk/s)
    assert.equal(await evaluate('document.querySelector(".volume-comparison__heat") === null'), true, 'De instap toont geen warmtestreepjes')
    assert.equal(await evaluate(`document.querySelector('.ticket .situation-icon[aria-hidden=true]').innerHTML`), cardIcon)
    assert.equal(await evaluate(`document.querySelector('.ticket h1 svg') === null`), true)
    assert.equal(await evaluate(`document.querySelector('.activity-sheet .recall-cue') === null`), true)
    assert.deepEqual(await paperTabStyle(), normalPaperTab, 'De terugknop behoudt kleur en vorm van de papiertab')
    assert.equal(await evaluate(`!!document.querySelector('.board-current')`), false)
    for (const [width, height] of [[1280, 720], [768, 768], [761, 768], [760, 768], [641, 768], [640, 768], [481, 768], [480, 768], [390, 844], [320, 700]]) {
      await resize(width, height)
      await checkActivityHeader(width)
      if ([1280, 390, 320].includes(width)) await screenshot(`04-activiteit-${width}`)
    }
    assert.ok(await evaluate(`(() => {
      const content = document.querySelector('.ticket')
      const prompt = content.querySelector('h1').getBoundingClientRect()
      const situation = content.querySelector('.recall-situation').getBoundingClientRect()
      const icon = content.querySelector('.situation-icon').getBoundingClientRect()
      const subject = document.querySelector('.board-subject')
      const style = getComputedStyle(content)
      return style.backgroundColor === 'rgba(0, 0, 0, 0)' && style.borderInlineStartWidth === '0px'
        && prompt.left === subject.getBoundingClientRect().left && icon.left === prompt.left
        && situation.left >= icon.right && situation.bottom <= prompt.top + 1
    })()`), 'De situatieschets staat vóór de hoofdvraag; alleen de situatieschets springt in')
    assert.ok(await evaluate(`(() => {
      const question = document.querySelector('.ticket-question')
      const key = question.querySelector('.activity-emphasis')
      const figure = document.querySelector('.volume-comparison')
      const description = figure.querySelector('.volume-comparison__sr-only').textContent
      return parseFloat(getComputedStyle(question).fontSize) >= 34
        && Number(getComputedStyle(key).fontWeight) >= 700
        && getComputedStyle(key).color !== getComputedStyle(question).color
        && description.includes('acht deeltjes')
        && !/druk|verdubbelt/i.test([...figure.querySelectorAll('.volume-comparison__states, .volume-comparison__notes')]
          .map(element => element.innerText).join(' '))
    })()`), 'Instapvraag krijgt typografische nadruk; het schema toont volume en aantal deeltjes, niet het drukantwoord')
    await visiblePicker()
    assert.ok(![firstName, secondName].includes(await unlockPicker()), 'Dezelfde trekking loopt door binnen het lesbord')
    await hit('.name-picker [aria-label="Sluit naamkiezer"]')
    await hit('.toolbar .board-back')
    await waitFor(() => evaluate('!!document.querySelector(".agenda h1")'), 'terug op het ABC-bord')

    // Instap: denktimer en antwoord.
    await resize(320, 410)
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
    assert.match(await text('.feedback-answer'), /ideale gasmodel verdubbelt de absolute druk/)
    await command('Emulation.clearDeviceMetricsOverride')
    await command('Page.bringToFront')
    await hit('.toolbar .board-back')
    await waitFor(() => evaluate('!!document.querySelector(".agenda h1")'), 'ABC-overzicht na de instap')

    // Schriftopdracht, leerlinglink en exitticket.
    await hit('#abc-card-schets')
    await waitFor(() => evaluate('!!document.querySelector(".activity-title")'), 'schriftopdracht vanaf het ABC-overzicht')
    assert.match(await text('.activity-title'), /je schrift.*even brede cilinders/)
    assert.equal(await evaluate('!!document.querySelector(".volume-comparison")'), false, 'De schriftopdracht toont alleen figuren die haar lesdata opgeeft')
    assert.ok(await evaluate(`(() => {
      const heading = document.querySelector('.activity-title')
      const icon = heading.querySelector('.activity-icon-paper')
      return icon?.closest('h1') === heading && !document.querySelector('.tasks .activity-icon')
        && getComputedStyle(heading).display === 'grid'
    })()`), 'Het schrifticoon staat bij de kop, niet naast opdracht 1')
    await click('Terug')
    await waitFor(() => evaluate('!!document.querySelector(".ppt-stage h2")'), 'Terug opent direct de presentatie')
    assert.ok(await evaluate('document.querySelector(".abc-board").inert'))
    assert.doesNotMatch(await text('.abc-board'), /Verklaar het met het deeltjesmodel|Open presentatie/)
    await press('Escape', 27)
    await overviewAfterPresentation('Terug sluit zonder presentatietussenscherm')
    await waitFor(() => evaluate('!document.fullscreenElement'), 'fullscreen na Terug-presentatie verlaten')

    await hit('#abc-card-schets')
    assert.deepEqual(await boardPaper(), overviewPaper)
    await checkPhase('B Verwerken')
    for (const width of [320, 390, 481, 640, 760, 761, 768, 1280]) {
      await resize(width, 720)
      await checkActivityHeader(width)
    }
    assert.equal(await evaluate(`getComputedStyle(document.querySelector('.tasks')).listStyleType`), 'decimal')
    assert.ok(await evaluate(`(() => {
      const heading = document.querySelector('.activity-title')
      const headingKey = heading.querySelector('.activity-emphasis')
      const rows = [...document.querySelectorAll('.tasks li')]
      const taskKeys = [...document.querySelectorAll('.tasks .activity-emphasis')]
      return document.activeElement === heading
        && parseFloat(getComputedStyle(heading).fontSize) >= 38
        && Number(getComputedStyle(headingKey).fontWeight) >= 700
        && getComputedStyle(headingKey).color !== getComputedStyle(heading).color
        && rows.length === 3 && rows.every(row => parseFloat(getComputedStyle(row).fontSize) >= 24)
        && taskKeys.length >= 4 && taskKeys.every(key => Number(getComputedStyle(key).fontWeight) >= 700)
    })()`), 'De schriftopdracht heeft één grote kernhandeling en drie genummerde stappen met gekleurde sleutelwoorden')
    await reviewImages('W2-schrift', true)
    await checkProjectedText('.tasks li')
    assert.match(await text('.activity-title'), /je schrift.*even brede cilinders/)
    assert.match(await text('.tasks'), /half zo hoog.*evenveel stippen/s)
    await click('Oefen stap voor stap')
    assert.deepEqual(await boardPaper(), overviewPaper)
    await checkPhase('B Verwerken')
    assert.equal(await evaluate('!!document.querySelector(".volume-comparison")'), false, 'Het leerpadscherm voegt geen niet-opgegeven gasfiguur toe')
    assert.ok(await evaluate(`document.querySelector('.actions a.btn-primary') && document.querySelector('.actions button.btn-ghost')`))
    assert.ok(await evaluate(`(() => {
      const heading = document.querySelector('.activity-title')
      const layout = document.querySelector('.guided-layout')
      const reading = document.querySelector('.guided-reading').getBoundingClientRect()
      const launch = document.querySelector('.guided-launch').getBoundingClientRect()
      const actions = document.querySelector('.guided-launch .actions')
      const open = actions.querySelector('a.btn-primary')
      const copy = actions.querySelector('button.btn-ghost')
      const columns = getComputedStyle(layout).gridTemplateColumns.split(' ').length
      return document.activeElement === heading && columns === 2
        && reading.left < launch.left && reading.right <= launch.left
        && open && copy && open.parentElement === copy.parentElement
        && open.getBoundingClientRect().height >= 54 && copy.getBoundingClientRect().height >= 54
        && document.querySelector('.guided-launch h2').textContent.includes('leerpad')
    })()`), 'Het leerpad en de twee deelacties staan als één duidelijk gegroepeerde bediening naast de opdracht')
    await reviewImages('W2-leerlinglink', true)
    await checkProjectedText('.path-prompt, .path-address')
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
    await resize(320, 410)
    await click('Beantwoord het exitticket')
    assert.deepEqual(await boardPaper(), overviewPaper)
    await checkPhase('C Afsluiting')
    assert.equal(await text('.ticket h1'), 'Volgt uit de wet van Boyle dat de druk precies verdubbelt?')
    assert.doesNotMatch(await text('.ticket'), /Beantwoord het exitticket|C\s*Afsluiting|Juist/)
    assert.equal(await evaluate(`document.querySelector('.ticket .recall-cue, .ticket input') === null`), true)
    assert.deepEqual(await evaluate(`[...document.querySelectorAll('.choices li > b')].map(e => e.textContent.trim())`), ['1', '2'])
    assert.match(await text('.volume-comparison__notes'), /Evenveel deeltjes.*Gas warmt op/s)
    assert.doesNotMatch(await evaluate(`[...document.querySelectorAll('.volume-comparison__states, .volume-comparison__notes')]
      .map(element => element.innerText).join(' ')`), /druk|verdubbelt|stijgt/i)
    assert.ok(await evaluate(`(() => {
      const heat = document.querySelector('.volume-comparison__heat')
      return heat?.getAttribute('aria-hidden') === 'true' && heat.querySelectorAll('path').length === 3
    })()`), 'Het exitticket toont drie warmtestreepjes bij de opwarmende cilinder')
    await ticketImages('exit')
    assert.equal(await evaluate('!!document.querySelector(".choice-correct")'), false)
    await click('Toon antwoord')
    assert.match(await text('.choice-correct'), /Nee.*Juist/s)
    await click('Terug naar de doelen')
    assert.deepEqual(await evaluate(`[...document.querySelectorAll('.goal-card .goal-sentence')]
      .map(sentence => sentence.innerText.replace(/\\s+/g, ' ').trim())`), goals)
    await click('Sluit doelen')
    assert.ok(await evaluate('!!document.querySelector(".agenda")'))
    assert.equal(await evaluate('document.activeElement.id'), 'abc-card-terugblik')
    assert.deepEqual(exceptions, [])
  })
}

if (isMainModule(import.meta.url)) await run()
