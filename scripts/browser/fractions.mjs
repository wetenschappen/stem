import assert from 'node:assert/strict'
import { runBrowser } from '../lib/browser-harness.mjs'
import { createBoardHelpers, isMainModule } from './helpers.mjs'
import { board } from '../../src/lessons/rekenen-met-breuken.js'

const path = 'lessen/rekenen-met-breuken/'
const slideViewports = [[901, 600], [1280, 720], [1920, 1080]]
const labViewports = [...slideViewports, [901, 560]]

export async function run() {
  await runBrowser('stem-breuken', async context => {
    const { evaluate, waitFor, resize, open, hit, press, key, overviewAfterPresentation, exceptions } = createBoardHelpers(context)
    const overview = () => hit('.toolbar .board-back')
    const settle = () => evaluate('document.fonts.ready.then(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))')
    const count = selector => evaluate(`document.querySelectorAll(${JSON.stringify(selector)}).length`)
    const text = selector => evaluate(`document.querySelector(${JSON.stringify(selector)})?.innerText.trim() ?? ''`)
    const input = '.arithmetic-lab__input'
    const next = '.arithmetic-lab__next'
    const status = () => text('.arithmetic-lab__feedback')
    const progress = kind => text(`.arithmetic-lab__progress [data-progress="${kind}"]`)
    const inputValue = () => evaluate(`document.querySelector(${JSON.stringify(input)})?.value ?? null`)
    const expression = () => evaluate(`document.querySelector(".arithmetic-lab__expression annotation")?.textContent.replace(/\\s+/g, '') ?? ''`)
    const waitFocus = selector => waitFor(() => evaluate(`document.activeElement?.matches(${JSON.stringify(selector)})`), `focus op ${selector}`)

    const slideSettled = async () => {
      await settle()
      await waitFor(() => evaluate(`!document.querySelector('.ppt-stage .slide-enter-active, .ppt-stage .slide-leave-active, .ppt-stage .slide-back-enter-active, .ppt-stage .slide-back-leave-active')`), 'dia staat stil')
    }

    async function fitSlide(label) {
      await slideSettled()
      const errors = await evaluate(`(() => {
        const pane = document.querySelector('.ppt-stage .slide-copy')
        const bounds = pane.getBoundingClientRect()
        const width = document.documentElement.clientWidth
        const errors = []
        if (document.documentElement.scrollWidth > width + 1) errors.push('horizontale overloop op de pagina')
        if (bounds.left < -1 || bounds.right > width + 1 || bounds.top < -1 || bounds.bottom > innerHeight + 1) errors.push('dia buiten het scherm: ' + JSON.stringify(bounds))
        if (pane.scrollWidth > pane.clientWidth + 1) errors.push('horizontale overloop in de dia')
        if (pane.scrollHeight > pane.clientHeight + 1) errors.push('dia te hoog: ' + JSON.stringify({ client: pane.clientHeight, content: pane.scrollHeight }))
        if (pane.querySelector('.guided-math-error')) errors.push('formule kon niet gerenderd worden')
        for (const el of pane.querySelectorAll('.solver-rows li, .solver-equation, .solver-equation .katex-html')) {
          if (!el.getClientRects().length) continue
          const box = el.getBoundingClientRect()
          if (box.left < bounds.left - 1 || box.right > bounds.right + 1 || box.top < bounds.top - 1 || box.bottom > bounds.bottom + 1) errors.push(el.className + ': ' + JSON.stringify(box))
        }
        return errors
      })()`)
      assert.deepEqual(errors, [], label)
    }

    async function fitLab(label) {
      await settle()
      const errors = await evaluate(`(() => {
        const pane = document.querySelector('.activity-sheet')
        const bounds = pane.getBoundingClientRect()
        const width = document.documentElement.clientWidth
        const top = document.querySelector('.toolbar').getBoundingClientRect().bottom
        const errors = []
        if (pane.scrollWidth > pane.clientWidth + 1 || document.documentElement.scrollWidth > width + 1) errors.push('horizontale overloop')
        if (bounds.bottom > innerHeight + 1 || pane.scrollHeight > pane.clientHeight + 1) errors.push('lab te hoog: ' + JSON.stringify(bounds))
        if (pane.querySelector('.guided-math-error')) errors.push('formule kon niet gerenderd worden')
        const relevant = 'h1, .feedback-answer, .arithmetic-lab p, .arithmetic-lab input, .arithmetic-lab button, .stepnav button, .choices button, .arithmetic-figure, .katex-html'
        const navigationTop = pane.querySelector('.stepnav').getBoundingClientRect().top
        for (const el of pane.querySelectorAll(relevant)) {
          if (!el.getClientRects().length || getComputedStyle(el).visibility === 'hidden') continue
          const box = el.getBoundingClientRect()
          if (box.left < -1 || box.right > width + 1 || box.top < top - 1 || box.bottom > Math.min(bounds.bottom, innerHeight) + 1) errors.push(el.className + ': ' + JSON.stringify(box))
          if (el.matches('button, input') && (box.width < 44 || box.height < 44)) errors.push('raakvlak te klein: ' + el.className + ' ' + JSON.stringify(box))
          if (el.closest('.arithmetic-lab') && box.bottom > navigationTop + 1) errors.push('lab overlapt lesnavigatie: ' + el.className)
        }
        return errors
      })()`)
      assert.deepEqual(errors, [], label)
    }

    async function submit(value) {
      await evaluate(`(() => {
        const field = document.querySelector(${JSON.stringify(input)})
        field.focus()
        field.value = ${JSON.stringify(value)}
        field.dispatchEvent(new Event('input', { bubbles: true }))
      })()`)
      await waitFocus(input)
      await press('Enter', 13)
      await settle()
    }

    async function advance() {
      await hit(next)
      await settle()
      await waitFocus('.lab-title')
      assert.equal(await inputValue(), '')
      assert.equal(await status(), '')
    }

    async function backToOverview(label) {
      await overview()
      await waitFor(() => evaluate('!!document.querySelector(".agenda h1") && document.activeElement?.matches(".agenda h1")'), label)
      await overviewAfterPresentation(label)
    }

    await resize(1280, 720)
    await open(path)
    await waitFor(() => evaluate('!!document.querySelector("#abc-card-lab")'), 'breukenbord')

    // A2: doorloop de uitleg en onthul de tussenstappen.
    await hit('#abc-card-uitleg')
    await waitFor(() => evaluate('!!document.querySelector(".ppt-stage .discipline-column")'), 'Afspraken')
    const slides = board.phases[0].cards.find(card => card.kind === 'presentation').slides
    for (const slide of slides) {
      await slideSettled()
      await key('ArrowRight')
      await slideSettled()
      assert.equal(await text('.ppt-stage h2, .ppt-stage h3'), slide.title)
      const stepCount = slide.steps?.length ?? 0
      const reveals = slide.layout === 'equation-solver' ? stepCount - 1
        : slide.layout === 'predict' ? 1 : stepCount
      for (let step = 0; step < reveals; step++) {
        await key('ArrowRight')
        await slideSettled()
      }
      if (slide.layout === 'title') continue
      if (slide.layout === 'equation-solver') {
        assert.equal(await count('.ppt-stage .solver-equation .katex-html'), stepCount)
        assert.ok(await count('.ppt-stage .solver-equation .mfrac') >= stepCount)
      } else {
        assert.doesNotMatch(await text('.ppt-stage .slide-copy'), /\\\(|\\frac/, 'geen platte LaTeX op de dia')
      }
      for (const [w, h] of slideViewports) {
        await resize(w, h)
        await fitSlide(`${slide.title} bij ${w}×${h}`)
      }
    }
    await hit('[aria-label="Presentatie"] [aria-label="Sluiten"]')
    await waitFor(() => evaluate('!!document.querySelector("#abc-card-lab")'), 'terug op het breukenbord')
    await overviewAfterPresentation('breukpresentatie gesloten')

    // B1: exacte breukwaarden, lege/ongeldige invoer, deling door nul en Enter.
    await resize(1280, 720)
    await hit('#abc-card-lab')
    await waitFor(() => evaluate('!!document.querySelector(".arithmetic-lab")'), 'rekenlab met breuken')
    await settle()
    assert.equal(await progress('problem'), 'Opgave 1 van 2')
    assert.equal(await progress('step'), 'Stap 1 van 2')
    assert.match(await expression(), /\\frac\{1\}\{3\}\+\\frac\{1\}\{6\}/)
    assert.match(await text('.arithmetic-lab > .lab-prompt'), /gelijkwaardige schrijfwijze wordt ook als juist aanvaard/)
    assert.match(await text('.arithmetic-lab__prompt'), /gelijkwaardige schrijfwijze wordt ook aanvaard/)

    await submit('')
    assert.match(await status(), /Typ een getal of een uitdrukking\./)
    assert.equal(await count(next), 0)
    await waitFocus(input)

    await submit('x')
    assert.match(await status(), /Onbekend teken "x"\./)
    assert.equal(await inputValue(), 'x')
    assert.equal(await count(next), 0)

    await submit('1/0')
    assert.match(await status(), /Delen door nul kan niet\./)
    assert.equal(await inputValue(), '1/0')
    assert.equal(await count(next), 0)

    await submit('1/4')
    assert.match(await status(), /Niet juist\./)
    assert.ok(await text('.arithmetic-lab__hint'), 'een fout antwoord toont een hint')
    assert.equal(await inputValue(), '1/4', 'een fout antwoord blijft staan')
    assert.equal(await evaluate(`document.querySelector(${JSON.stringify(input)}).getAttribute('aria-invalid')`), 'true')
    assert.equal(await count(next), 0)
    await waitFocus(input)

    // 2/6 is dezelfde exacte waarde als 1/3: geslaagde verbetering.
    await submit('2/6')
    assert.match(await status(), /Juist!/)
    assert.equal(await text(next), 'Volgende stap')
    await waitFocus(next)
    assert.equal(await evaluate(`document.querySelector(${JSON.stringify(input)}).readOnly`), true)
    await advance()

    // 0,5 is dezelfde exacte waarde als 1/2: juiste eerste poging.
    assert.match(await text('.arithmetic-lab__prompt'), /in je schrift.*Typ de exacte uitkomst/s)
    await submit('0,5')
    assert.match(await status(), /Juist!/)
    assert.equal(await text(next), 'Volgende opgave')
    await waitFocus(next)
    await advance()

    assert.equal(await progress('problem'), 'Opgave 2 van 2')
    assert.equal(await progress('step'), 'Stap 1 van 3')
    assert.match(await expression(), /\\frac\{3\}\{4\}-\\frac\{1\}\{6\}/)

    await submit('9/12')
    assert.match(await status(), /Juist!/)
    assert.equal(await text(next), 'Volgende stap')
    await advance()

    assert.equal(await progress('step'), 'Stap 2 van 3')
    await submit('2/12')
    assert.match(await status(), /Juist!/)
    assert.equal(await text(next), 'Volgende stap')
    await advance()

    assert.equal(await progress('step'), 'Stap 3 van 3')
    await submit('0,58')
    assert.match(await status(), /Niet juist\./)
    assert.ok(await text('.arithmetic-lab__hint'), '0,58 is niet gelijk aan 7/12 en toont de hint')
    assert.equal(await inputValue(), '0,58', '0,58 blijft in het invoerveld staan')
    assert.equal(await count(next), 0)
    await waitFocus(input)
    await fitLab('fout antwoord 0,58 op de laatste stap')

    // 14/24 is dezelfde exacte waarde als 7/12: geslaagde verbetering.
    await submit('14/24')
    assert.match(await status(), /Juist!/)
    assert.equal(await inputValue(), '14/24')
    assert.equal(await text(next), 'Opnieuw')
    assert.equal(await text('.arithmetic-lab__summary'), 'Je hebt alle 2 opgaven (5 stappen) afgerond.')
    await waitFocus(next)

    for (const [w, h] of labViewports) {
      await resize(w, h)
      await fitLab(`eindstand breuklab ${w}×${h}`)
    }
    await resize(1280, 720)
    await advance()
    assert.equal(await progress('problem'), 'Opgave 1 van 2')
    assert.equal(await progress('step'), 'Stap 1 van 2')
    assert.equal(await count('.arithmetic-lab__summary'), 0)
    await backToOverview('vlotte terugkeer van rekenlab naar het ABC-overzicht')

    // B1 op elk ondersteunend formaat, zonder de hele les te herhalen.
    for (const [w, h] of labViewports) {
      await resize(w, h)
      await hit('#abc-card-lab')
      await waitFor(() => evaluate('!!document.querySelector(".arithmetic-lab")'), `rekenlab ${w}×${h}`)
      await fitLab(`rekenlab begin ${w}×${h}`)
      await submit('1/4')
      assert.match(await status(), /Niet juist\./)
      await fitLab(`rekenlab fout met hint ${w}×${h}`)
      await submit('2/6')
      assert.match(await status(), /Juist!/)
      await fitLab(`rekenlab juist ${w}×${h}`)
      await backToOverview(`vlotte terugkeer van rekenlab bij ${w}×${h}`)
    }

    assert.deepEqual(exceptions, [])
  })
}

if (isMainModule(import.meta.url)) await run()
