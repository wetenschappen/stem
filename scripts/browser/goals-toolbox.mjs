import assert from 'node:assert/strict'
import { runBrowser } from '../lib/browser-harness.mjs'
import { createBoardHelpers, isMainModule } from './helpers.mjs'

export async function run() {
  await runBrowser('stem-demo-goals-toolbox', async ctx => {
    const {
      command, evaluate, click, waitFor,
      boardUrl, resize, text, key, press, pickerOpen,
      open, at, sameModalPaper, hasBlurredBackdrop, checkContrast,
      reviewImages, checkGoalsLayout, checkToolboxLayout,
      visiblePicker, enterPassword, unlockPicker, exceptions,
    } = createBoardHelpers(ctx)

    // Doelen.
    await resize(1280, 720)
    await open('lessen/druk-en-volume/')
    await at(boardUrl, '.agenda h1')
    await evaluate("document.querySelector('.board-tools button').focus()")
    await press('Enter', 13)
    await waitFor(() => evaluate('document.activeElement.id === "goals-title"'), 'focus op de kop van de doelen')
    assert.ok(await evaluate('document.activeElement.tagName === "H2" && document.activeElement.getAttribute("tabindex") === "-1"'), 'Doelen openen met focus op de kop')
    assert.ok(await evaluate(`getComputedStyle(document.activeElement).boxShadow === 'none'
      && getComputedStyle(document.activeElement).outlineStyle === 'none'`), 'De gefocuste kop krijgt geen knopkader')
    await press('Tab', 9)
    assert.equal(await evaluate('document.activeElement.innerText'), 'Sluit doelen', 'Tab gaat van de kop naar Sluit doelen')
    assert.ok(await evaluate(`document.activeElement.matches('.board-dialog-close:focus-visible')
      && parseFloat(getComputedStyle(document.activeElement).outlineWidth) >= 3`), 'Sluit doelen heeft zichtbare toetsenbordfocus')
    await press('n', 78)
    await waitFor(pickerOpen, 'naamkiezer boven de doelen openen')
    assert.equal(await evaluate('document.activeElement.id'), 'picker-pass')
    await press('Escape', 27)
    assert.equal(await evaluate('document.activeElement.innerText'), 'Sluit doelen', 'Escape van de naamkiezer herstelt de doelenfocus')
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
    await checkContrast('.goal-card .goal-action', '.board-goals-sheet', 'Gekleurd werkwoordaccent op papier')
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
    for (const [width, height] of [[390, 500], [568, 320], [640, 360], [812, 400], [960, 540], [1280, 640], [1366, 620], [1440, 480], [1600, 700]]) {
      await resize(width, height)
      await evaluate('new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve(true))))')
      await checkGoalsLayout(width)
    }
    await resize(160, 205)
    await checkGoalsLayout(160, { allowVerticalScroll: true })
    await evaluate("document.querySelector('.board-dialog-close').focus()")
    assert.ok(await evaluate(`(() => {
      const close = document.querySelector('.board-dialog-close').getBoundingClientRect()
      return document.activeElement.matches('.board-dialog-close')
        && close.left >= 0 && close.right <= innerWidth && close.top >= 0 && close.bottom <= innerHeight
    })()`), 'De sluitknop blijft bereikbaar bij sterke zoom en reflow')
    await resize(320, 410)
    await command('Emulation.setPageScaleFactor', { pageScaleFactor: 2 })
    assert.equal(await evaluate('visualViewport.scale'), 2)
    await evaluate("document.querySelector('.board-dialog-close').focus()")
    assert.ok(await evaluate(`(() => {
      const close = document.querySelector('.board-dialog-close').getBoundingClientRect()
      const view = visualViewport
      return document.activeElement.matches('.board-dialog-close')
        && close.right > view.offsetLeft && close.left < view.offsetLeft + view.width
        && close.bottom > view.offsetTop && close.top < view.offsetTop + view.height
    })()`), 'Sluit doelen blijft bij 200% zoom bereikbaar in de zichtbare kop')
    await command('Emulation.setPageScaleFactor', { pageScaleFactor: 1 })
    await evaluate('document.querySelector(".board-goals-scroll").scrollTop = 0')
    await press('Escape', 27)
    assert.equal(await evaluate("document.activeElement.innerText"), 'Doelen', 'Sluiten herstelt focus naar de oproepknop')
    const goalsCard = '#abc-card-terugblik'
    await evaluate(`document.querySelector('${goalsCard}').focus()`)
    await press('Enter', 13)
    await waitFor(() => evaluate('document.activeElement.id === "goals-title"'), 'focus op de kop vanuit Terugblik')
    assert.deepEqual(await evaluate(`[...document.querySelectorAll('.goal-card .goal-sentence')]
      .map(sentence => sentence.innerText.replace(/\\s+/g, ' ').trim())`), goals)
    assert.ok(await evaluate('!!document.querySelector(".agenda")'))
    await press('Escape', 27)
    assert.equal(await evaluate('document.activeElement.id'), 'abc-card-terugblik')

    // Toolbox.
    await evaluate("[...document.querySelectorAll('.board-tools button')].find(button => button.innerText === 'Toolbox').focus()")
    await press('Enter', 13)
    await waitFor(() => evaluate('!!document.querySelector(".toolbox-dialog:modal")'), 'Toolbox openen')
    assert.equal(await evaluate('document.activeElement.innerText'), 'Sluit toolbox', 'Toolbox opent met focus op de sluitknop')
    assert.ok(await sameModalPaper('.toolbox-dialog:modal'))
    assert.ok(await hasBlurredBackdrop('.toolbox-dialog:modal'), 'Toolbox behoudt de donkere backdrop met blur(14px)')
    assert.ok(await evaluate(`(() => {
      const dialog = document.querySelector('.toolbox-dialog:modal')
      const style = getComputedStyle(dialog)
      const rect = dialog.getBoundingClientRect()
      return dialog.classList.contains('lesson-paper') && style.backgroundImage !== 'none'
        && Math.abs((rect.left + rect.right) / 2 - innerWidth / 2) <= 16
    })()`), 'Toolbox blijft gecentreerd op papier')
    assert.deepEqual(await evaluate(`[...document.querySelectorAll('.tool-disclosure summary')].map(summary => summary.textContent.trim())`),
      ['Vergelijk de cilinders', 'Teken de grafiek', 'Bereken de einddruk'])
    assert.equal(await evaluate('document.querySelectorAll(".tool-disclosure[open]").length'), 0, 'Alle drie de rijen starten dicht')
    assert.equal(await evaluate('new Set([...document.querySelectorAll(".tool-disclosure")].map(section => section.getAttribute("name"))).size'), 1,
      'Native details delen één accordionnaam')
    await reviewImages('W3-toolbox', false, checkToolboxLayout)
    await checkContrast('.tool-cylinders summary', '.tool-cylinders summary', 'Uitklaprij op wit')
    await press('Tab', 9)
    assert.ok(await evaluate('document.activeElement.matches(".toolbox-scroll")'), 'De interne scrollregio is toetsenbordbedienbaar')
    assert.ok(await evaluate(`document.activeElement.matches('.toolbox-scroll:focus-visible')
      && getComputedStyle(document.activeElement).outlineStyle !== 'none'
      && parseFloat(getComputedStyle(document.activeElement).outlineWidth) >= 3`), 'De interne scrollregio toont een zichtbare toetsenbordfocusrand')
    await press('Tab', 9)
    assert.ok(await evaluate(`document.activeElement.matches('.tool-cylinders summary:focus-visible')
      && parseFloat(getComputedStyle(document.activeElement).outlineWidth) >= 3`), 'Eerste uitklaprij toont toetsenbordfocus')
    await press('Tab', 9)
    assert.ok(await evaluate(`document.activeElement.matches('.tool-graph summary:focus-visible')
      && parseFloat(getComputedStyle(document.activeElement).outlineWidth) >= 3`), 'Grafiekrij toont toetsenbordfocus')
    await press('Tab', 9)
    assert.ok(await evaluate(`document.activeElement.matches('.tool-solution summary:focus-visible')
      && parseFloat(getComputedStyle(document.activeElement).outlineWidth) >= 3`), 'Rekenrij toont toetsenbordfocus')
    await press('Enter', 13)
    assert.equal(await evaluate('document.querySelectorAll(".tool-disclosure[open]").length'), 1)
    await reviewImages('W3-correctie', false, checkToolboxLayout)
    assert.equal(await evaluate('document.querySelectorAll(".tool-solution[open] math").length'), 4, 'De uitwerking houdt alle MathML-stappen')
    assert.deepEqual(await evaluate(`[...document.querySelectorAll('.tool-solution strong')].map(label => label.textContent.replace(/:$/, '').trim())`),
      ['Gegeven', 'Voorspel', 'Wet', 'Vul in', 'Antwoord'])
    await evaluate("document.querySelector('.tool-graph summary').focus()")
    await press('Enter', 13)
    assert.equal(await evaluate('document.querySelectorAll(".tool-disclosure[open]").length'), 1, 'Openen sluit de vorige native detailrij')
    assert.equal(await evaluate('document.querySelector(".tool-solution").open'), false)
    await reviewImages('W3-grafiek', false, checkToolboxLayout)
    const graphInstruction = await text('.tool-link-instruction')
    assert.match(graphInstruction, /GeoGebra opent leeg[\s\S]*10800[\s\S]*x[\s\S]*y[\s\S]*Zoom uit/)
    assert.doesNotMatch(graphInstruction, /\(60,\s*180\)|180\s*kPa/, 'De grafiekinstructie verklapt de uitkomst niet')
    assert.ok(await evaluate(`(() => {
      const link = document.querySelector('.tool-graph .tool-link')
      return link.getAttribute('aria-describedby') === document.querySelector('.tool-link-instruction').id
        && link.href === 'https://www.geogebra.org/graphing'
        && link.target === '_blank' && link.rel.includes('noopener') && link.rel.includes('noreferrer')
    })()`), 'GeoGebra blijft veilig gelinkt en krijgt zijn instructie als beschrijving')
    assert.ok(await evaluate('!!document.querySelector(".tool-link-instruction math")'), 'De grafiekinstructie behoudt MathML')
    await checkContrast('.tool-graph .tool-link', '.tool-graph .tool-link', 'GeoGebra-link op wit')
    await checkContrast('.tool-link-instruction', '.tool-disclosure-content', 'GeoGebra-instructie op wit')
    await evaluate("document.querySelector('.tool-cylinders summary').focus()")
    await press('Enter', 13)
    const cylinderHelp = await text('.tool-cylinders')
    assert.match(cylinderHelp, /even brede cilinders.*evenveel deeltjes.*half zo hoog.*botsen.*stukje wand/s)
    assert.doesNotMatch(cylinderHelp, /stippen/)
    assert.equal(await evaluate('document.querySelectorAll(".tool-disclosure[open]").length'), 1)
    await checkContrast('.tool-cylinders p', '.tool-cylinders .tool-disclosure-content', 'Cilinderhulp op wit')
    await checkContrast('.tool-cylinders strong', '.tool-cylinders .tool-disclosure-content', 'Cilinderlabel op wit')
    await evaluate("document.querySelector('.tool-solution summary').focus()")
    await press('Enter', 13)
    assert.equal(await evaluate('document.querySelectorAll(".tool-disclosure[open]").length'), 1)
    assert.ok(await evaluate('document.querySelector(".tool-solution").open && document.querySelectorAll(".tool-solution math").length === 4'))
    await checkContrast('.tool-solution strong', '.tool-solution .tool-disclosure-content', 'Rekenlabel op wit')
    await checkContrast('.toolbox-dialog .board-dialog-close', '.toolbox-dialog', 'Toolbox-sluitknop op papier')
    await evaluate("document.querySelector('.tool-solution summary').focus()")
    await key('Escape')
    assert.equal(await evaluate('!!document.querySelector(".toolbox-dialog:modal")'), false)
    assert.equal(await evaluate('document.activeElement.innerText'), 'Toolbox', 'Escape herstelt focus naar de Toolbox-knop')
    await press('Enter', 13)
    await waitFor(() => evaluate('!!document.querySelector(".toolbox-dialog:modal")'), 'Toolbox heropenen')
    assert.equal(await evaluate('document.activeElement.innerText'), 'Sluit toolbox')
    assert.equal(await evaluate('document.querySelectorAll(".tool-disclosure[open]").length'), 0, 'Alle rijen zijn bij heropenen weer dicht')
    await click('Sluit toolbox')
    assert.equal(await evaluate('document.activeElement.innerText'), 'Toolbox', 'Klikken op sluiten herstelt focus naar de oproepknop')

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
    assert.deepEqual(exceptions, [])
  })
}

if (isMainModule(import.meta.url)) await run()
