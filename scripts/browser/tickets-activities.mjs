import assert from 'node:assert/strict'
import { runBrowser } from '../lib/browser-harness.mjs'
import { createBoardHelpers, isMainModule } from './helpers.mjs'

export async function run() {
  await runBrowser('stem-demo-tickets-activities', async ctx => {
    const {
      origin, command, evaluate, click, waitFor, screenshot,
      boardUrl, resize, text, hit, key, press, pickerOpen,
      open, at, boardPaper, paperTabStyle, reviewImages, ticketImages, checkTicketLayout,
      checkPhase, checkProjectedText, checkActivityHeader, overviewAfterPresentation,
      visiblePicker, unlockPicker, exceptions,
    } = createBoardHelpers(ctx)
    const goals = [
      'Ik kan voorspellen wat er met de druk gebeurt als ik gas samendruk.',
      'Ik kan met een tekening van de deeltjes uitleggen waarom de druk verandert.',
      'Ik kan de nieuwe druk berekenen.',
    ]
    const openingSlide = () => evaluate('document.querySelector(".ppt-stage h3")?.textContent === "Afspraken"')
    async function finishTimer(label) {
      await evaluate('window.originalNow = Date.now; Date.now = () => window.originalNow() + 41000')
      await waitFor(async () => await text('.think-digits') === '0:00', label)
      await evaluate('Date.now = window.originalNow; delete window.originalNow')
    }

    async function checkRecallFooter() {
      assert.ok(await evaluate(`(() => {
        const bar = document.querySelector('.think-bar')
        const controls = [...bar.querySelectorAll('button')]
        const next = document.querySelector('.stepnav > button:last-child')
        const previousQuestion = document.querySelector('.ticket-previous-question')
        const nextQuestion = document.querySelector('.ticket-next-question')
        const reveal = document.querySelector('.ticket-reveal')
        const clock = bar.querySelector('.think-clock').getBoundingClientRect()
        const barBox = bar.getBoundingClientRect()
        const nextBox = next.getBoundingClientRect()
        return reveal?.matches('.ticket-question-toggle')
          && reveal.closest('.ticket-question')
          && !bar.contains(reveal)
          && (!previousQuestion || (controls.includes(previousQuestion)
            && previousQuestion.getAttribute('aria-label') === 'Vorige vraag'
            && previousQuestion.innerText.trim() === ''
            && previousQuestion.getBoundingClientRect().right <= clock.left))
          && (!nextQuestion || (controls.includes(nextQuestion)
            && nextQuestion.getAttribute('aria-label') === 'Volgende vraag'
            && nextQuestion.innerText.trim() === ''))
          && controls.every(button => button.getBoundingClientRect().right <= nextBox.left)
          && Math.abs(barBox.bottom - nextBox.bottom) <= 1
      })()`), 'De timer en vraagacties delen linksonder één groep, op dezelfde voet als Presentatie rechts')
    }

    async function checkExitChoices(image, figure) {
      const option = number => `.choices li:nth-child(${number}) .exit-option`
      const highlights = () => evaluate(`[...document.querySelectorAll('.exit-option')].map(button =>
        getComputedStyle(button, '::before').backgroundColor.match(/[\\d.]+/g).map(Number))`)
      const transparent = [0, 0, 0, 0]
      const geometry = () => evaluate(`(() => {
        const rect = element => element.getBoundingClientRect().toJSON()
        return [document.querySelector('.ticket-question'), document.querySelector(${JSON.stringify(figure)}),
          ...document.querySelectorAll('.exit-option'), document.querySelector('.stepnav')].map(rect)
      })()`)
      for (const [width, height] of [[901, 600], [1024, 768], [1280, 600], [1280, 720], [1920, 1080]]) {
        await hit('.board-back')
        await waitFor(() => evaluate('!!document.querySelector(".agenda h1")'), 'terug naar ABC voor een nieuw exitticket')
        await resize(width, height)
        await hit('#abc-card-exit')
        await waitFor(() => evaluate('document.activeElement.matches(".ticket-question")'), 'focus op de exitticketvraag')
        assert.ok(await evaluate(`(() => {
          const question = document.querySelector('.ticket-question')
          const options = [...document.querySelectorAll('.exit-option')]
          return !!question.querySelector('.ticket-question-icon')
            && !document.querySelector('.ticket-copy .exit-situation')
            && options.length === 4 && options.every(button => {
              const rect = button.getBoundingClientRect()
              const style = getComputedStyle(button)
              return rect.width >= 44 && rect.height >= 44 && button.getAttribute('aria-pressed') === 'false'
                && style.backgroundColor === 'rgba(0, 0, 0, 0)' && style.borderTopWidth === '0px'
            }) && !document.querySelector('.ticket-reveal, .choice-correct, .choice-incorrect')
            && document.documentElement.scrollWidth <= document.documentElement.clientWidth
        })()`), `${image}: één vraagkop en vier klikbare regels op het papier bij ${width}×${height}`)
        assert.deepEqual(await highlights(), Array(4).fill(transparent), 'Alle opties beginnen zonder markering')
        if (figure === '.volume-comparison') await checkTicketLayout(width)
        const before = await geometry()
        if (width >= 1280) {
          assert.ok(before.every(rect => rect.top >= 0 && rect.bottom <= height + 1),
            `${image}: bij projectie staan vraag, figuur, opties en navigatie tegelijk op het bord`)
          assert.ok(before[2].top - before[0].bottom <= 32,
            `${image}: de opties staan direct onder de vraag, onafhankelijk van de hoogte van de figuur`)
        }
        await evaluate(`document.querySelector('${option(1)}').focus({ preventScroll: true })`)
        await press('Enter', 13)
        assert.equal(await evaluate(`document.querySelector('${option(1)}').getAttribute('aria-pressed')`), 'true')
        assert.equal(await evaluate(`document.querySelector('${option(1)}').classList.contains('choice-incorrect')`), true)
        assert.equal(await evaluate(`document.querySelector('${option(2)}').classList.contains('choice-correct')`), true)
        assert.equal(await evaluate('document.querySelector(".ticket [role=status]").textContent'), 'Keuze 1 is onjuist. Keuze 2 is juist.')
        const [wrong, right, ...unanswered] = await highlights()
        assert.ok(wrong[0] > wrong[1] && right[1] > right[0] && right[1] > right[2],
          'De foute keuze krijgt een rode markering en het juiste antwoord een groene')
        assert.deepEqual(unanswered, [transparent, transparent], 'Onbeantwoorde afleiders blijven neutraal')
        assert.equal(await evaluate('document.querySelectorAll(".exit-option .choice-mark svg").length'), 2,
          'Een kruis en vinkje maken de feedback onafhankelijk van kleur')
        assert.equal(await evaluate('!!document.querySelector(".feedback-answer")'), false)
        assert.deepEqual(await geometry(), before, `${image}: de figuur en opties verschuiven niet bij feedback`)
        if (width === 1280 && height === 720) await screenshot(`${image}-${width}`, true)
        await hit(option(2))
        assert.equal(await evaluate('document.querySelector(".choices button[aria-pressed=true]").classList.contains("choice-correct")'), true)
        assert.equal(await evaluate('!!document.querySelector(".choice-incorrect")'), false)
        assert.deepEqual(await highlights(), [transparent, right, transparent, transparent],
          'Na de juiste keuze blijft alleen het juiste antwoord gemarkeerd')
      }
    }

    await resize(1280, 720)
    await open('lessen/druk-en-volume/')
    await at(boardUrl, '.agenda h1')
    const overviewPaper = await boardPaper()
    const normalPaperTab = await paperTabStyle()
    const physicsLogo = await evaluate("document.querySelector('.board-subject .subject-icon').innerHTML")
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
    assert.equal(await text('.ticket h1'), 'Wat zegt gelijke temperatuur over de gemiddelde snelheid van de gasdeeltjes?')
    assert.equal(await text('.ticket-sequence'), 'Vraag 1 van 2')
    assert.equal(await evaluate('document.activeElement.matches(".ticket h1")'), true)
    assert.doesNotMatch(await text('.ticket'), /Voorspel de druk|A\s*Instap/)
    assert.match(await text('.recall-situation'), /temperatuur gelijk/)
    assert.ok(await evaluate('!!document.querySelector(".volume-comparison")'), 'Instap toont de vergelijking uit haar lesdata')
    assert.equal(await evaluate(`document.querySelector('.volume-comparison__states').innerText.replace(/\\s+/g, ' ').trim()`), 'Vóór 100 mL → Na 50 mL')
    assert.match(await text('.volume-comparison__notes'), /Evenveel deeltjes.*Temperatuur gelijk/s)
    assert.equal(await evaluate('document.querySelector(".volume-comparison__heat") === null'), true, 'De instap toont geen warmtestreepjes')
    assert.equal(await evaluate(`document.querySelector('.ticket h1 .ticket-question-icon[aria-hidden=true]').innerHTML`), cardIcon)
    assert.equal(await evaluate(`document.querySelector('.activity-sheet .recall-cue') === null`), true)
    assert.deepEqual(await paperTabStyle(), normalPaperTab, 'De terugknop behoudt kleur en vorm van de papiertab')
    assert.equal(await evaluate(`!!document.querySelector('.board-current')`), false)
    for (const [width, height] of [[901, 600], [1024, 768], [1280, 720]]) {
      await resize(width, height)
      await checkActivityHeader(width)
      if (width === 1280) await screenshot(`04-activiteit-${width}`)
    }
    assert.ok(await evaluate(`(() => {
      const content = document.querySelector('.ticket')
      const prompt = content.querySelector('h1').getBoundingClientRect()
      const situation = content.querySelector('.recall-situation').getBoundingClientRect()
      const icon = content.querySelector('.ticket-question-icon')
      const iconBox = icon.getBoundingClientRect()
      const questionText = content.querySelector('h1 > span').getBoundingClientRect()
      const subject = document.querySelector('.board-subject')
      const style = getComputedStyle(content)
      return style.backgroundColor === 'rgba(0, 0, 0, 0)' && style.borderInlineStartWidth === '0px'
        && prompt.left === subject.getBoundingClientRect().left && iconBox.left === prompt.left
        && iconBox.right <= questionText.left && situation.bottom <= prompt.top + 1
        && getComputedStyle(icon).color === 'rgb(23, 37, 43)'
    })()`), 'De donkere denkballon staat links naast de hoofdvraag')
    assert.ok(await evaluate(`(() => {
      const question = document.querySelector('.ticket-question')
      const keys = [...document.querySelectorAll('.ticket-copy .activity-emphasis')]
      const figure = document.querySelector('.volume-comparison')
      const description = figure.querySelector('.volume-comparison__sr-only').textContent
      return parseFloat(getComputedStyle(question).fontSize) >= 34
        && keys.length > 0
        && keys.every(key => {
          const text = key.closest('.recall-situation, .ticket-question')
          return Number(getComputedStyle(key).fontWeight) >= 700
            && text && getComputedStyle(key).color === getComputedStyle(text).color
        })
        && description.includes('acht deeltjes')
        && !/druk|verdubbelt/i.test([...figure.querySelectorAll('.volume-comparison__states, .volume-comparison__notes')]
          .map(element => element.innerText).join(' '))
    })()`), 'Instapvraag houdt donkere typografische nadruk; het schema toont volume en aantal deeltjes, niet het drukantwoord')
    await visiblePicker()
    assert.ok(![firstName, secondName].includes(await unlockPicker()), 'Dezelfde trekking loopt door binnen het lesbord')
    await hit('.name-picker [aria-label="Sluit naamkiezer"]')
    await hit('.toolbar .board-back')
    await waitFor(() => evaluate('!!document.querySelector(".agenda h1")'), 'terug op het ABC-bord')

    // Instap: beide open vragen hebben een timer en expliciete antwoordonthulling; die mag de leerkracht overslaan.
    await resize(1024, 768)
    await hit('.phase:first-child .tile')
    assert.equal(await text('.ticket-sequence'), 'Vraag 1 van 2')
    assert.equal(await text('.think-digits'), '0:40')
    assert.equal(await evaluate("document.querySelector('.ticket-reveal').disabled"), false)
    assert.ok(await evaluate(`(() => {
      const toggle = document.querySelector('.ticket-reveal')
      return toggle.matches('.ticket-question-toggle')
        && toggle.closest('.ticket-question') === document.querySelector('.ticket h1')
        && toggle.getAttribute('aria-label') === 'Toon antwoord'
        && toggle.getAttribute('aria-expanded') === 'false'
        && !!toggle.querySelector('.ticket-question-icon[aria-hidden=true]')
    })()`), 'De denkballon naast de vraag toont en verbergt het antwoord')
    assert.equal(await evaluate("document.querySelectorAll('.think-controls button').length"), 0,
      'De timer is de tijdsweergave zelf; de denkballon bedient het antwoord en er zijn geen aparte start- of resetknoppen')
    assert.equal(await evaluate("!!document.querySelector('.think-guidance, #ticket-reveal-guidance')"), false,
      'De denktijd heeft geen extra uitlegtekst onder de knoppen')
    assert.equal(await evaluate("document.querySelector('.ticket-reveal').hasAttribute('aria-describedby')"), false,
      'De antwoordknop kondigt geen niet-gevraagde extra melding aan')
    assert.equal(await evaluate("document.querySelector('.stepnav button:last-child').disabled"), false, 'Presentatie blijft direct vanaf A1 beschikbaar')
    await click('Presentatie')
    await waitFor(openingSlide, 'direct naar de tuchtslide vanaf de eerste A1-vraag')
    assert.equal(await evaluate('!!document.querySelector(".feedback-answer")'), false, 'Naar A2 gaan onthult geen A1-antwoord')
    await press('Escape', 27)
    await overviewAfterPresentation('Directe presentatie vanaf A1')
    await hit('.phase:first-child .tile')
    assert.equal(await text('.think-digits'), '0:40', 'Een nieuwe instap start opnieuw met de volledige denktijd')
    assert.equal(await evaluate("document.querySelector('.ticket-reveal').disabled"), false)
    await press('Tab', 9)
    assert.equal(await evaluate('document.activeElement.matches(".ticket-reveal")'), true,
      'De denkballon bij de vraag is met het toetsenbord bereikbaar')
    assert.equal(await evaluate('document.activeElement.getAttribute("aria-label")'), 'Toon antwoord')
    assert.equal(await evaluate("document.activeElement.matches(':focus-visible')"), true)
    await press('Tab', 9)
    assert.equal(await evaluate('document.activeElement.matches(".think-status")'), true,
      'De status Denktijd is met het toetsenbord bereikbaar om te resetten')
    assert.equal(await text('.think-status'), 'Denktijd')
    await press('Tab', 9)
    assert.equal(await evaluate('document.activeElement.getAttribute("aria-label")'), 'Start denktijd')
    assert.equal(await evaluate("document.activeElement.matches(':focus-visible')"), true)
    await press('Enter', 13)
    await waitFor(async () => await text('.think-digits') !== '0:40', 'timer telt af')
    assert.equal(await evaluate("document.querySelector('.ticket-reveal').disabled"), false, 'De denkballon blijft klikbaar terwijl de denktijd loopt')
    await hit('.think-digits')
    assert.equal(await text('.think-status'), 'Denktijd gepauzeerd', 'Nogmaals op de seconden klikken pauzeert de timer')
    await press('Tab', 9)
    await press('Tab', 9, 8)
    assert.equal(await evaluate('document.activeElement.getAttribute("aria-label")'), 'Hervat denktijd')
    await press('Enter', 13)
    assert.equal(await text('.think-status'), 'Denktijd loopt')
    // Versnel uitsluitend de wandklok waarvan de timer zijn eindtijd aftrekt.
    await finishTimer('denktijd voorbij')
    assert.equal(await text('.think-status'), 'Denktijd voorbij')
    assert.equal(await evaluate("document.querySelector('.think-digits').disabled"), true,
      'Een afgelopen timer is niet opnieuw te starten via de seconden')
    await hit('.think-status')
    assert.equal(await text('.think-digits'), '0:40', 'Opnieuw op Denktijd klikken reset de timer naar de volledige 40 seconden')
    assert.equal(await text('.think-status'), 'Denktijd')
    assert.equal(await evaluate("document.querySelector('.think-digits').disabled"), false)
    await hit('.think-digits')
    await waitFor(async () => await text('.think-digits') !== '0:40', 'timer telt na reset opnieuw af')
    await finishTimer('denktijd na reset voorbij')
    assert.equal(await text('.think-status'), 'Denktijd voorbij')
    assert.equal(await evaluate("document.querySelector('.think-digits').disabled"), true)
    assert.equal(await evaluate("document.querySelector('.ticket-reveal').disabled"), false)
    assert.equal(await evaluate("document.querySelector('.stepnav button:last-child').disabled"), false, 'De leerkracht kan A2 openen zonder het tweede A1-antwoord te onthullen')
    assert.equal(await pickerOpen(), false)
    assert.equal(await evaluate('!!document.querySelector(".picked-name, .feedback-answer")'), false)
    await evaluate("window.scrollTo(0, 0); document.querySelector('.activity-sheet').scrollTop = 0; document.querySelector('.ticket h1').focus({ preventScroll: true })")
    await ticketImages('instap', { expectTimerElapsed: true })
    assert.equal(await evaluate('!!document.querySelector(".feedback-answer")'), false, 'De visuele inspectie laat geen antwoord openstaan')
    await resize(1280, 720)
    const revealPoint = await evaluate(`(() => {
      const button = document.querySelector('.ticket-reveal')
      button.scrollIntoView({ block: 'center', behavior: 'instant' })
      const box = button.getBoundingClientRect()
      return { x: box.left + box.width / 2, y: box.top + box.height / 2 }
    })()`)
    for (const type of ['mousePressed', 'mouseReleased']) {
      await command('Input.dispatchMouseEvent', { type, ...revealPoint, button: 'left', clickCount: 1 })
    }
    await waitFor(() => evaluate(`(() => {
      const answer = document.querySelector('.feedback-answer')?.getBoundingClientRect()
      return answer && answer.top >= 0 && answer.bottom <= innerHeight + 1
    })()`), 'Een klik op de denkballon bij de vraag brengt het hele antwoord in beeld op 1280×720')
    assert.match(await text('.feedback-answer'), /gemiddeld even snel/)
    await resize(1280, 720)
    assert.equal(await evaluate("document.querySelector('.stepnav button:last-child').disabled"), false, 'Presentatie is los van de denktijd beschikbaar')
    assert.equal(await evaluate("document.querySelector('.ticket-next-question').disabled"), false)
    assert.equal(await evaluate("document.querySelector('.ticket-next-question').getAttribute('aria-label')"), 'Volgende vraag')
    await hit('.ticket-next-question')
    assert.equal(await text('.ticket-sequence'), 'Vraag 2 van 2')
    assert.equal(await text('.ticket h1'), 'Bij gelijke temperatuur krijgt hetzelfde gas half zoveel ruimte. Wat gebeurt er met de druk?')
    assert.equal(await evaluate('!!document.querySelector(".recall-situation, .volume-comparison, .feedback-answer")'), false)
    assert.ok(await evaluate("document.querySelector('.ticket-layout').classList.contains('ticket-layout--solo')"))
    assert.equal(await text('.think-digits'), '0:40', 'De tweede vraag krijgt een volledige eigen denktijd')
    assert.equal(await text('.think-status'), 'Denktijd')
    assert.equal(await evaluate("document.querySelector('.ticket-reveal').disabled"), false)
    assert.equal(await evaluate("document.querySelector('.stepnav button:last-child').disabled"), false, 'Presentatie is los van de denktijd beschikbaar')
    assert.equal(await pickerOpen(), false)
    await hit('.think-digits')
    await waitFor(async () => await text('.think-digits') !== '0:40', 'timer tweede vraag telt af')
    await finishTimer('denktijd tweede vraag voorbij')
    assert.equal(await evaluate('!!document.querySelector(".picked-name, .feedback-answer")'), false)
    await hit('.ticket-reveal')
    assert.match(await text('.feedback-answer'), /ideale gasmodel verdubbelt de absolute druk/)
    assert.equal(await evaluate("document.querySelector('.stepnav button:last-child').disabled"), false, 'Presentatie blijft beschikbaar na beide onthulde instapvragen')
    await hit('.ticket-previous-question')
    assert.equal(await text('.ticket-sequence'), 'Vraag 1 van 2')
    assert.match(await text('.feedback-answer'), /gemiddeld even snel/)
    assert.equal(await text('.think-status'), 'Denktijd voorbij')
    assert.equal(await text('.think-digits'), '0:00')
    await hit('.ticket-next-question')
    assert.equal(await text('.ticket-sequence'), 'Vraag 2 van 2')
    assert.match(await text('.feedback-answer'), /ideale gasmodel verdubbelt de absolute druk/)
    await click('Presentatie')
    await waitFor(openingSlide, 'tuchtslide na beide onthulde instapvragen')
    assert.equal(await text('.think-digits'), '0:40', 'ResetTimer herstart de actieve vraag als presentatie opent')
    assert.equal(await text('.think-status'), 'Denktijd')
    assert.equal(await evaluate('!!document.querySelector(".feedback-answer")'), false)
    await press('Escape', 27)
    await overviewAfterPresentation('Instap na presentatie')
    await resize(1280, 720)
    await command('Page.bringToFront')

    // Schriftopdracht, leerlinglink en exitticket.
    await hit('#abc-card-schets')
    await waitFor(() => evaluate('!!document.querySelector(".activity-title")'), 'schriftopdracht vanaf het ABC-overzicht')
    assert.match(await text('.activity-title'), /je schrift.*even brede cilinders/)
    assert.equal(await evaluate('!!document.querySelector(".volume-comparison")'), false, 'De schriftopdracht toont alleen figuren die haar lesdata opgeeft')
    assert.ok(await evaluate(`(() => {
      const heading = document.querySelector('.activity-title')
      const icon = heading.querySelector('.activity-icon')
      return icon?.closest('h1') === heading && !document.querySelector('.tasks .activity-icon')
        && getComputedStyle(heading).display === 'grid'
        && getComputedStyle(icon).color === getComputedStyle(heading).color
    })()`), 'Het schrifticoon staat bij de kop, niet naast opdracht 1')
    await click('Terug')
    await waitFor(() => evaluate('!!document.querySelector(".inverse-proportion-lab")'), 'Terug vanaf Oefeningen opent het leerlab')
    assert.match(await text('.activity-title'), /Verander het volume van het gas\./)
    await click('Terug')
    await waitFor(openingSlide, 'Terug vanaf Leerlab opent direct de tuchtslide')
    assert.ok(await evaluate('document.querySelector(".abc-board").inert'))
    assert.doesNotMatch(await text('.abc-board'), /Verklaar het met het deeltjesmodel|Open presentatie/)
    await press('Escape', 27)
    await overviewAfterPresentation('Terug sluit zonder presentatietussenscherm')
    await waitFor(() => evaluate('!document.fullscreenElement'), 'fullscreen na Terug-presentatie verlaten')

    await hit('#abc-card-schets')
    assert.deepEqual(await boardPaper(), overviewPaper)
    await checkPhase('B Verwerken')
    for (const [width, height] of [[901, 600], [1024, 768], [1280, 720]]) {
      await resize(width, height)
      await checkActivityHeader(width)
    }
    assert.equal(await evaluate(`getComputedStyle(document.querySelector('.paper-reading > .tasks')).listStyleType`), 'decimal')
    assert.ok(await evaluate(`(() => {
      const heading = document.querySelector('.activity-title')
      const headingKey = heading.querySelector('.activity-emphasis')
      const rows = [...document.querySelectorAll('.paper-reading > .tasks li')]
      const taskKeys = [...document.querySelectorAll('.paper-reading > .tasks .activity-emphasis')]
      return document.activeElement === heading
        && parseFloat(getComputedStyle(heading).fontSize) >= 38
        && Number(getComputedStyle(headingKey).fontWeight) >= 700
        && getComputedStyle(headingKey).color === getComputedStyle(heading).color
        && rows.length === 3 && rows.every(row => parseFloat(getComputedStyle(row).fontSize) >= 24)
        && taskKeys.length >= 4 && taskKeys.every(key =>
          Number(getComputedStyle(key).fontWeight) >= 700 && getComputedStyle(key).color === getComputedStyle(rows[0]).color)
        && getComputedStyle(rows[0], '::marker').color === 'rgb(35, 122, 75)'
    })()`), 'De stappen hebben groene nummers en donkere tekst, ook bij nadruk')
    await reviewImages('W2-schrift', true)
    await checkProjectedText('.paper-reading > .tasks li')
    assert.match(await text('.activity-title'), /je schrift.*even brede cilinders/)
    assert.match(await text('.paper-reading > .tasks'), /half zo hoog.*evenveel stippen/s)
    assert.ok(await evaluate(`(() => {
      const toggle = document.querySelector('.paper-extra-toggle')
      const extra = document.querySelector('.paper-extra')
      const list = document.querySelector('.paper-extra-tasks')
      return !!toggle && !!extra && !!list && toggle.textContent.trim() === 'Sneller klaar?'
        && toggle.getAttribute('aria-expanded') === 'false'
        && toggle.matches('.btn.btn-ghost') && getComputedStyle(toggle).fontFamily.includes('Kalam')
        && getComputedStyle(extra).display === 'none' && list.getClientRects().length === 0
    })()`), 'Facultatief extra werk blijft verborgen tot de leerling erom vraagt')
    await click('Sneller klaar?')
    assert.equal(await evaluate("document.querySelector('.paper-extra-toggle').getAttribute('aria-expanded')"), 'true')
    assert.ok(await evaluate("document.querySelector('.paper-extra-tasks').getClientRects().length > 0"))
    assert.match(await text('.paper-extra-tasks'), /Teken nog een toestand/)
    await reviewImages('W2-schrift-extra', true)
    assert.equal(await evaluate('document.querySelector(".stepnav > button:last-child").textContent.trim()'), 'Exitticket',
      'Na Oefeningen volgt het exitticket')
    await click('Terug')
    await waitFor(() => evaluate('!!document.querySelector(".inverse-proportion-lab")'), 'lab voor druk en volume')
    assert.deepEqual(await boardPaper(), overviewPaper)
    await checkPhase('B Verwerken')
    assert.equal(await evaluate('!!document.querySelector(".volume-comparison")'), false, 'Het lab voegt geen niet-opgegeven gasfiguur toe')
    assert.equal(await evaluate('document.activeElement === document.querySelector(".activity-title")'), true)
    await waitFor(async () => /V\s*=\s*90\s*mL/.test(await text('.lab-current')), 'lab toont 90 mL')
    assert.match(await text('.lab-current'), /p\s*=\s*120\s*kPa/)
    assert.match(await text('.lab-product'), /V\s*·\s*p\s*=\s*10800/)
    assert.match(await text('.lab-trend'), /hyperbooltak/)
    assert.deepEqual(await evaluate(`[...document.querySelectorAll('.value-table td')].map(cell => cell.textContent.trim())`),
      ['30', '60', '90', '120', '360', '180', '120', '90'])
    await reviewImages('W2-lab', true)
    await checkProjectedText('.lab-formula, .lab-current')
    const beforeSlider = await evaluate(`document.querySelector('.coordinate-plane').getAttribute('aria-label')`)
    await evaluate(`document.querySelector('.parameter-control[data-parameter="V"] input[type=range]').focus()`)
    await press('ArrowRight', 39)
    await waitFor(async () => /V\s*=\s*100\s*mL/.test(await text('.lab-current')), 'pijltjestoets verandert het volume')
    assert.match(await text('.lab-current'), /p\s*=\s*108\s*kPa/)
    assert.notEqual(await evaluate(`document.querySelector('.coordinate-plane').getAttribute('aria-label')`), beforeSlider)
    await hit('.parameter-control[data-parameter="V"] button[aria-label="V kleiner"]')
    await waitFor(async () => /V\s*=\s*90\s*mL/.test(await text('.lab-current')), 'knop V kleiner')
    await resize(1280, 720)
    assert.equal(await evaluate('document.querySelector(".stepnav > button:last-child").textContent.trim()'), 'Oefeningen',
      'Na Leerlab volgt Oefeningen')
    await click('Oefeningen')
    await waitFor(() => evaluate('!!document.querySelector(".activity-paper")'), 'volgende knop vanaf Leerlab opent Oefeningen')
    assert.equal(await evaluate('document.querySelector(".stepnav > button:last-child").textContent.trim()'), 'Exitticket')
    await click('Exitticket')
    assert.deepEqual(await boardPaper(), overviewPaper)
    await checkPhase('C Afsluiting')
    assert.equal(await text('.ticket h1'), 'Verdubbelt de druk precies?')
    assert.doesNotMatch(await text('.ticket'), /Beantwoord het exitticket|C\s*Afsluiting|Juist/)
    assert.equal(await evaluate(`document.querySelector('.ticket .recall-cue, .ticket input') === null`), true)
    assert.deepEqual(await evaluate(`[...document.querySelectorAll('.choice-number')].map(e => e.textContent.trim())`), ['1', '2', '3', '4'])
    assert.match(await text('.volume-comparison__notes'), /Evenveel deeltjes/)
    assert.doesNotMatch(await text('.volume-comparison__notes'), /Gas warmt op|Temperatuur gelijk/)
    assert.doesNotMatch(await evaluate(`[...document.querySelectorAll('.volume-comparison__states, .volume-comparison__notes')]
      .map(element => element.innerText).join(' ')`), /druk|verdubbelt|stijgt/i)
    assert.ok(await evaluate(`(() => {
      const heat = document.querySelector('.volume-comparison__heat')
      return heat?.getAttribute('aria-hidden') === 'true' && heat.querySelectorAll('path').length === 3
    })()`), 'Het exitticket toont drie warmtestreepjes bij de opwarmende cilinder')
    await checkExitChoices('W1-fysica-exit', '.volume-comparison')
    assert.match(await text('.choice-correct .choice-label'), /^Nee/)
    await click('Doelen bereikt?')
    assert.equal(await text('#goals-title'), 'Doelen bereikt?')
    assert.deepEqual(await evaluate(`[...document.querySelectorAll('.goal-card .goal-sentence')]
      .map(sentence => sentence.innerText.replace(/\\s+/g, ' ').trim())`), goals)
    await click('Sluiten')
    assert.ok(await evaluate('!!document.querySelector(".agenda")'))
    assert.equal(await evaluate('document.activeElement.id'), 'abc-card-terugblik')

    // Wiskunde: dezelfde twee-vragenstroom en een MC-grafiek zonder antwoordlabel.
    await resize(1280, 720)
    await open('lessen/eerstegraadsfuncties/')
    await at(origin + 'lessen/eerstegraadsfuncties/', '.agenda h1')
    const mathLogo = await evaluate(`document.querySelector('.board-subject .subject-icon[aria-hidden=true]').innerHTML`)
    assert.notEqual(mathLogo, physicsLogo, 'Wiskunde heeft een eigen vakicoon naast de vaknaam')
    await hit('#abc-card-voorspel')
    await waitFor(() => evaluate('!!document.querySelector(".ticket .function-figure .coordinate-plane")'), 'wiskundige instapgrafiek')
    await checkPhase('A Instap')
    assert.equal(await text('.ticket-sequence'), 'Vraag 1 van 2')
    assert.equal(await text('.ticket h1'), 'Hoe veranderen de y-waarden als je van links naar rechts langs deze rechte gaat? Hoe zie je dat?')
    assert.ok(await evaluate(`(() => {
      const emphasis = [...document.querySelectorAll('.ticket-copy .activity-emphasis')]
      return emphasis.length > 0 && emphasis.every(item => {
        const text = item.closest('.recall-situation, .ticket-question')
        return text && getComputedStyle(item).color === getComputedStyle(text).color
      })
    })()`), 'Wiskundige A1 behoudt donkere nadruk in de vraagtekst')
    assert.match(await evaluate("document.querySelector('.function-figure__formula').textContent.replace(/\\s+/g, '')"), /f\(x\)=2x\+1/)
    assert.equal(await text('.think-digits'), '0:40')
    assert.equal(await evaluate("document.querySelector('.ticket-reveal').disabled"), false)
    assert.equal(await evaluate("!!document.querySelector('.think-guidance, #ticket-reveal-guidance')"), false,
      'De wiskundige instap voegt geen extra uitleg onder de knoppen toe')
    assert.equal(await evaluate("document.querySelector('.stepnav button:last-child').disabled"), false, 'Presentatie is los van de denktijd beschikbaar')
    await checkRecallFooter()
    for (const [width, height] of [[901, 600], [1024, 768], [1280, 720]]) {
      await resize(width, height)
      await checkActivityHeader(width)
    }
    await reviewImages('W1-wiskunde-instap', true)
    await resize(901, 600)
    await hit('.ticket-reveal')
    assert.equal(await text('.think-digits'), '0:00', 'De denkballon slaat de nog niet gestarte denktijd over')
    assert.equal(await text('.think-status'), 'Denktijd overgeslagen')
    assert.match(await text('.feedback-answer'), /y-waarden worden groter.*rechte naar rechts omhoog/)
    assert.equal(await evaluate("document.querySelector('.ticket-reveal').getAttribute('aria-label')"), 'Verberg antwoord')
    assert.equal(await evaluate("document.querySelector('.think-digits').disabled"), true)
    assert.deepEqual(await evaluate("[...document.querySelectorAll('.think-controls button')].map(button => button.getAttribute('aria-label') || button.innerText.trim())"),
      ['Volgende vraag'])
    assert.equal(await evaluate("document.querySelector('.ticket-next-question').disabled"), false, 'Vroeg onthullen maakt de volgende vraag beschikbaar')
    assert.equal(await evaluate("document.querySelector('.stepnav button:last-child').disabled"), false, 'Presentatie is los van de denktijd beschikbaar')
    await resize(1280, 720)
    await checkRecallFooter()
    await evaluate('window.scrollTo(0, 0)')
    assert.ok(await evaluate(`(() => {
      const selectors = ['.ticket-question', '.function-figure', '.think-bar', '.feedback-answer', '.stepnav']
      const style = getComputedStyle(document.querySelector('.ticket-question'))
      return selectors.every(selector => {
        const box = document.querySelector(selector).getBoundingClientRect()
        return box.top >= 0 && box.bottom <= innerHeight + 1
      }) && window.scrollY === 0 && style.fontFamily.includes('Kalam') && style.color === 'rgb(23, 37, 43)'
    })()`), 'Op 1280×720 blijven Kalam-hoofdvraag, verkleinde grafiek, timer, feedback en nav tegelijk zichtbaar')
    await screenshot('W1-wiskunde-instap-antwoord-1280', true)
    assert.match(await text('.feedback-answer'), /y-waarden worden groter.*rechte naar rechts omhoog/)
    assert.equal(await evaluate("document.querySelector('.stepnav button:last-child').disabled"), false, 'Presentatie is los van de denktijd beschikbaar')
    await hit('.ticket-next-question')
    assert.equal(await text('.ticket-sequence'), 'Vraag 2 van 2')
    assert.equal(await text('.ticket h1'), 'Vergelijk f(x) = x + 1 met g(x) = 3x + 1. Wat verandert er aan de grafiek? Wat blijft gelijk?')
    assert.equal(await evaluate('!!document.querySelector(".function-figure, .recall-situation, .feedback-answer")'), false)
    assert.ok(await evaluate("document.querySelector('.ticket-layout').classList.contains('ticket-layout--solo')"))
    assert.equal(await text('.think-digits'), '0:40')
    assert.equal(await evaluate("document.querySelector('.ticket-reveal').disabled"), false)
    assert.equal(await evaluate("document.querySelector('.ticket-previous-question').getAttribute('aria-label')"), 'Vorige vraag')
    assert.ok(await evaluate(`(() => {
      const previous = document.querySelector('.ticket-previous-question')
      const clock = document.querySelector('.think-clock')
      return previous.innerText.trim() === ''
        && previous.getBoundingClientRect().right <= clock.getBoundingClientRect().left
    })()`), 'De pijl naar de vorige vraag staat links van de timer')
    assert.equal(await evaluate("document.querySelector('.stepnav button:last-child').disabled"), false, 'Presentatie is los van de denktijd beschikbaar')
    await hit('.ticket-previous-question')
    assert.equal(await text('.ticket-sequence'), 'Vraag 1 van 2')
    assert.ok(await evaluate('!!document.querySelector(".function-figure .coordinate-plane")'), 'Terug naar vraag 1 herstelt de grafiek')
    assert.match(await text('.feedback-answer'), /y-waarden worden groter.*rechte naar rechts omhoog/)
    assert.equal(await evaluate("document.querySelector('.ticket-reveal').getAttribute('aria-expanded')"), 'true')
    await hit('.ticket-next-question')
    assert.equal(await text('.ticket-sequence'), 'Vraag 2 van 2')
    assert.equal(await text('.think-digits'), '0:40', 'Een onbeantwoorde eerdere vraag krijgt een nieuwe timer')
    await hit('.think-digits')
    await waitFor(async () => await text('.think-digits') !== '0:40', 'wiskundige tweede timer telt af')
    await hit('.ticket-reveal')
    assert.equal(await text('.think-digits'), '0:00', 'De denkballon stopt ook een lopende denktijd')
    assert.equal(await text('.think-status'), 'Denktijd overgeslagen')
    assert.match(await text('.feedback-answer'), /beide rechten stijgen; g is steiler.*snijden de y-as op dezelfde plaats, in \(0; 1\)/i)
    assert.equal(await evaluate("document.querySelector('.stepnav button:last-child').disabled"), false)
    await hit('.ticket-previous-question')
    assert.equal(await text('.ticket-sequence'), 'Vraag 1 van 2')
    assert.ok(await evaluate('!!document.querySelector(".function-figure .coordinate-plane")'), 'De opgeloste vraag behoudt haar grafiek')
    assert.match(await text('.feedback-answer'), /y-waarden worden groter.*rechte naar rechts omhoog/)
    await hit('.ticket-next-question')
    assert.equal(await text('.ticket-sequence'), 'Vraag 2 van 2')
    assert.match(await text('.feedback-answer'), /beide rechten stijgen; g is steiler.*snijden de y-as op dezelfde plaats, in \(0; 1\)/i)
    await hit('.think-status')
    assert.equal(await text('.think-digits'), '0:40', 'Denktijd opnieuw starten na een overgeslagen vraag')
    assert.equal(await text('.think-status'), 'Denktijd')
    assert.equal(await evaluate('!!document.querySelector(".feedback-answer")'), false)
    assert.equal(await evaluate("document.querySelector('.ticket-reveal').getAttribute('aria-label')"), 'Toon antwoord')
    await hit('.toolbar .board-back')
    await waitFor(() => evaluate('!!document.querySelector(".agenda h1")'), 'wiskundig ABC-overzicht')

    await hit('#abc-card-exit')
    await waitFor(() => evaluate('!!document.querySelector(".ticket .function-figure .coordinate-plane")'), 'wiskundig exitticket met grafiek')
    await checkPhase('C Afsluiting')
    assert.equal(await text('.ticket h1'), 'Waar snijdt de grafiek de x-as?')
    assert.match(await evaluate("document.querySelector('.function-figure__caption').textContent.replace(/\\s+/g, '')"), /f\(x\)=[−-]2x\+4/)
    assert.equal(await evaluate('document.querySelectorAll(".coordinate-plane__point-label").length'), 0)
    assert.equal(await evaluate('document.querySelectorAll(".coordinate-plane__point").length'), 2)
    assert.match(await evaluate('document.querySelector(".coordinate-plane").getAttribute("aria-label")'), /genummerd assenstelsel/)
    assert.doesNotMatch(await evaluate('document.querySelector(".coordinate-plane").getAttribute("aria-label")'), /\(2; 0\)|f\(x\)/)
    await checkExitChoices('W1-wiskunde-exit', '.function-figure')
    assert.match(await text('.choice-correct .choice-label'), /In \(2; 0\)/)
    assert.equal(await evaluate("document.querySelector('.stepnav button:last-child').disabled"), false)
    assert.deepEqual(exceptions, [])
  })
}

if (isMainModule(import.meta.url)) await run()
