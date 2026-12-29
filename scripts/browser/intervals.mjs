import assert from 'node:assert/strict'
import { runBrowser } from '../lib/browser-harness.mjs'
import { createBoardHelpers, isMainModule } from './helpers.mjs'
import { board as intervalBoard } from '../../src/lessons/intervallen-op-de-getallenas.js'
import { board as inequalityBoard } from '../../src/lessons/lineaire-ongelijkheden.js'

const lessons = [
  {
    id: 'intervallen-op-de-getallenas',
    title: 'Intervallen op de getallenas',
    board: intervalBoard,
    answers: [2, 1, 3],
    exit: { lower: 1, upper: 3, includeLower: true, includeUpper: false },
    a1Figure: { lower: -3, upper: 3, includeLower: false, includeUpper: true },
    paperCount: 6,
  },
  {
    id: 'lineaire-ongelijkheden',
    title: 'Lineaire ongelijkheden',
    board: inequalityBoard,
    answers: [1, 2, 3],
    exit: { lower: -1, upper: null, includeLower: true, includeUpper: false },
    a1Figure: { lower: null, upper: 1, includeLower: false, includeUpper: true },
    paperCount: 6,
  },
]
const labViewports = [[901, 560], [1024, 768], [1280, 720], [1920, 1080]]
const slideViewports = [[901, 600], [1280, 720], [1920, 1080]]

export async function run() {
  await runBrowser('stem-intervallen', async context => {
    const { evaluate, waitFor, resize, open, hit, press, key, exceptions } = createBoardHelpers(context)
    const overview = () => hit('.toolbar .board-back')
    const settle = () => evaluate('document.fonts.ready.then(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))')
    const count = selector => evaluate(`document.querySelectorAll(${JSON.stringify(selector)}).length`)
    const text = selector => evaluate(`document.querySelector(${JSON.stringify(selector)})?.innerText.trim() ?? ''`)
    const attr = (selector, name) => evaluate(`document.querySelector(${JSON.stringify(selector)})?.getAttribute(${JSON.stringify(name)}) ?? null`)
    const feedback = () => text('.interval-lab__feedback')
    const check = () => hit('.interval-lab__check')
    const next = () => hit('.interval-lab__next')
    const waitFocus = selector => waitFor(() => evaluate(`document.activeElement?.matches(${JSON.stringify(selector)})`), `focus op ${selector}`)
    const slideSettled = async () => {
      await settle()
      await waitFor(() => evaluate(`!document.querySelector('.ppt-stage .slide-enter-active, .ppt-stage .slide-leave-active, .ppt-stage .slide-back-enter-active, .ppt-stage .slide-back-leave-active')`), 'dia staat stil')
    }
    const endpoints = () => evaluate(`[...document.querySelectorAll('.number-line-interval__endpoint')].map(el => ({
      boundary: el.dataset.boundary, tick: el.dataset.tick, closed: el.dataset.closed,
    }))`)
    const arrows = () => evaluate(`[...document.querySelectorAll('.number-line-interval__arrow')].map(el => el.dataset.side)`)

    function expectEndpoints(actual, expected, label) {
      const want = []
      if (expected.lower !== null) want.push({ boundary: 'lower', tick: String(expected.lower), closed: String(Boolean(expected.includeLower)) })
      if (expected.upper !== null) want.push({ boundary: 'upper', tick: String(expected.upper), closed: String(Boolean(expected.includeUpper)) })
      assert.deepEqual(actual, want, label)
    }
    async function expectArrows(expected, label) {
      const want = []
      if (expected.lower === null) want.push('left')
      if (expected.upper === null) want.push('right')
      assert.deepEqual(await arrows(), want, label)
    }
    async function fit(label, mode) {
      await settle()
      const errors = await evaluate(`(() => {
        const mode = ${JSON.stringify(mode)}
        const slide = mode === 'slide'
        const paper = mode === 'paper'
        const pane = document.querySelector(slide ? '.ppt-stage .slide-copy' : '.activity-sheet')
        const bounds = pane.getBoundingClientRect()
        const width = document.documentElement.clientWidth
        const top = slide ? bounds.top : document.querySelector('.toolbar').getBoundingClientRect().bottom
        const errors = []
        if (pane.scrollWidth > pane.clientWidth + 1 || document.documentElement.scrollWidth > width + 1) errors.push('horizontale overloop')
        if (slide && pane.scrollHeight > pane.clientHeight + 1) errors.push('dia te hoog')
        if (pane.querySelector('.guided-math-error')) errors.push('formule kon niet gerenderd worden')
        const relevant = 'h1, .lab-prompt, .interval-lab p, .interval-lab button, .stepnav button, .choices button, .number-line-figure, .paper-reading li, .paper-extra-tasks li, .katex-html'
        const navigationTop = slide ? Infinity : pane.querySelector('.stepnav')?.getBoundingClientRect().top ?? innerHeight
        for (const el of pane.querySelectorAll(relevant)) {
          if (!el.getClientRects().length || getComputedStyle(el).visibility === 'hidden') continue
          const box = el.getBoundingClientRect()
          if (box.left < -1 || box.right > width + 1) errors.push(el.className + ': ' + JSON.stringify({ left: box.left, right: box.right }))
          if (!paper && (box.top < top - 1 || box.bottom > Math.min(bounds.bottom, innerHeight) + 1)) {
            errors.push(el.className + ': ' + JSON.stringify({ left: box.left, right: box.right, top: box.top, bottom: box.bottom }))
          }
          if (!paper && el.matches('button') && (box.width < 44 || box.height < 44)) errors.push('raakvlak te klein: ' + el.className + ' ' + JSON.stringify({ width: box.width, height: box.height }))
          if (!slide && !paper && el.closest('.interval-lab') && box.bottom > navigationTop + 1) errors.push('lab overlapt lesnavigatie: ' + el.className)
        }
        return errors
      })()`)
      assert.deepEqual(errors, [], label)
    }

    for (const lesson of lessons) {
      const url = `lessen/${lesson.id}/`
      await resize(1280, 720)
      await open(url)
      await waitFor(() => evaluate('!!document.querySelector("#abc-card-lab")'), `bord ${lesson.id}`)
      assert.equal(await text('.agenda h1'), lesson.board.title)
      assert.equal(await count('.agenda .tile'), 6)

      // A1: twee open vragen, figuur met interval en pas na klik het antwoord.
      await hit('#abc-card-aflezen')
      await waitFor(() => evaluate('!!document.querySelector(".activity-recall .ticket-question")'), 'instap')
      assert.equal(await text('.ticket-sequence'), 'Vraag 1 van 2')
      for (let i = 0; i < 2; i++) {
        assert.equal(await count('.feedback-answer'), 0, 'antwoord nog verborgen')
        if (i === 0 && lesson.id === 'intervallen-op-de-getallenas') {
          assert.equal(await count('.number-line-figure--interval'), 1)
          expectEndpoints(await endpoints(), lesson.a1Figure, 'A1-figuur eerste les')
          await expectArrows(lesson.a1Figure, 'A1 halfrechte')
        }
        if (i === 1 && lesson.id === 'lineaire-ongelijkheden') {
          assert.equal(await count('.number-line-figure--interval'), 1)
          expectEndpoints(await endpoints(), lesson.a1Figure, 'A1-figuur tweede les')
          await expectArrows(lesson.a1Figure, 'A1 halfrechte tweede les')
        }
        await hit('[aria-label="Toon antwoord"]')
        await waitFor(() => evaluate('!!document.querySelector(".feedback-answer")'), 'antwoord zichtbaar')
        if (i === 0) await hit('[aria-label="Volgende vraag"]')
      }
      await hit('[aria-label="Vorige vraag"]')
      assert.equal(await count('.feedback-answer'), 1)
      await overview()
      await waitFor(() => evaluate('!!document.querySelector("#abc-card-uitleg")'), 'terug naar bord')

      // A2: alle dia’s en de opgebouwde stappen worden getoetst.
      await hit('#abc-card-uitleg')
      await waitFor(() => evaluate('!!document.querySelector(".ppt-stage .discipline-column")'), 'Afspraken')
      for (const slide of lesson.board.phases[0].cards.find(card => card.kind === 'presentation').slides) {
        await slideSettled()
        await key('ArrowRight')
        await slideSettled()
        assert.equal(await text('.ppt-stage h2, .ppt-stage h3'), slide.title, 'dia: ' + slide.title)
        const reveals = slide.layout === 'equation-solver' ? slide.steps.length - 1
          : slide.layout === 'predict' ? 1 : slide.steps?.length ?? 0
        for (let step = 0; step < reveals; step++) {
          await key('ArrowRight')
          await slideSettled()
        }
        assert.equal(await count('.ppt-stage .guided-math-error'), 0, 'geen formulefout: ' + slide.title)
        if (slide.layout === 'number-line') {
          assert.equal(await count('.ppt-stage .number-line-figure--interval'), 1, 'intervaldia: ' + slide.title)
          expectEndpoints(await endpoints(), slide.figure.interval, 'dia-eindpunten: ' + slide.title)
          await expectArrows(slide.figure.interval, 'dia-richting: ' + slide.title)
          for (const [w, h] of slideViewports) {
            await resize(w, h)
            await fit(`intervaldia ${slide.title} bij ${w}×${h}`, 'slide')
          }
        }
        if (slide.layout === 'equation-solver') {
          assert.equal(await count('.ppt-stage .solver-equation .katex-html'), slide.steps.length, 'uitgewerkte stappen: ' + slide.title)
        }
      }
      await hit('[aria-label="Presentatie"] [aria-label="Sluiten"]')
      await waitFor(() => evaluate('!!document.querySelector("#abc-card-lab")'), 'terug na presentatie')

      // B1: fout antwoord toont hint en verandert niets; juist antwoord toont uitleg.
      await resize(1280, 720)
      await hit('#abc-card-lab')
      await waitFor(() => evaluate('!!document.querySelector(".interval-lab")'), `interval-lab ${lesson.id}`)
      await settle()
      assert.equal(await text('.interval-lab__progress'), 'Opgave 1 van 3')
      assert.equal(await count('.interval-lab__choice'), 4)
      assert.equal(await count('.interval-lab__next'), 0)
      assert.match(await text('.interval-lab > .lab-prompt'), /papier|interval/)
      const firstWrong = (lesson.answers[0] + 1) % 4
      // Toetsenbord: Enter activeert de keuze.
      await evaluate(`document.querySelector('.interval-lab__choice[data-index="${firstWrong}"]').focus()`)
      await press('Enter', 13)
      await settle()
      assert.equal(await attr(`.interval-lab__choice[data-index="${firstWrong}"]`, 'aria-pressed'), 'true')
      assert.equal(await count('.number-line-figure--interval'), 1)
      await evaluate(`document.querySelector('.interval-lab__check').focus()`)
      await press('Enter', 13)
      await settle()
      assert.match(await feedback(), /Nog niet\./)
      assert.ok(await count('.interval-lab__hint'))
      assert.equal(await count('.interval-lab__next'), 0)
      assert.equal(await text('.interval-lab__progress'), 'Opgave 1 van 3')
      await evaluate(`document.querySelector('.interval-lab__choice[data-index="${lesson.answers[0]}"]').focus()`)
      await press('Enter', 13)
      await settle()
      assert.equal(await attr(`.interval-lab__choice[data-index="${lesson.answers[0]}"]`, 'aria-pressed'), 'true')
      await evaluate(`document.querySelector('.interval-lab__check').focus()`)
      await press('Enter', 13)
      await settle()
      assert.match(await feedback(), /Juist!/)
      assert.ok(await count('.interval-lab__explanation'))
      assert.equal(await text('.interval-lab__next'), 'Volgende')
      await waitFocus('.interval-lab__next')
      await next()
      await settle()
      assert.equal(await text('.interval-lab__progress'), 'Opgave 2 van 3')
      assert.equal(await count('.interval-lab__next'), 0)
      await overview()

      // Op elk ondersteunend formaat past de begin-, fout- en juiste toestand.
      for (const [w, h] of labViewports) {
        await resize(w, h)
        await hit('#abc-card-lab')
        await waitFor(() => evaluate('!!document.querySelector(".interval-lab")'), `interval-lab ${w}×${h}`)
        await settle()
        await fit(`lab begin ${lesson.id} ${w}×${h}`, 'lab')
        await evaluate(`document.querySelector('.interval-lab__choice[data-index="${firstWrong}"]').click()`)
        await settle()
        await fit(`lab keuze ${lesson.id} ${w}×${h}`, 'lab')
        await hit('.interval-lab__check')
        await settle()
        assert.match(await feedback(), /Nog niet\./)
        await fit(`lab fout ${lesson.id} ${w}×${h}`, 'lab')
        await evaluate(`document.querySelector('.interval-lab__choice[data-index="${lesson.answers[0]}"]').click()`)
        await settle()
        await hit('.interval-lab__check')
        await settle()
        assert.match(await feedback(), /Juist!/)
        await fit(`lab juist ${lesson.id} ${w}×${h}`, 'lab')
        await overview()
        await waitFor(() => evaluate('!!document.querySelector(".agenda h1")'), 'terug naar bord na lab')
      }

      // Werk alle opgaven af na een schone start.
      await resize(1280, 720)
      await hit('#abc-card-lab')
      await waitFor(() => evaluate('!!document.querySelector(".interval-lab")'), 'lab opnieuw')
      await settle()
      for (let task = 0; task < 3; task++) {
        assert.equal(await text('.interval-lab__progress'), `Opgave ${task + 1} van 3`)
        await evaluate(`document.querySelector('.interval-lab__choice[data-index="${lesson.answers[task]}"]').click()`)
        await settle()
        assert.equal(await count('.number-line-figure--interval'), 1)
        await hit('.interval-lab__check')
        await settle()
        assert.match(await feedback(), /Juist!/)
        if (task < 2) await next()
        else assert.equal(await text('.interval-lab__next'), 'Opnieuw')
      }
      await next()
      await settle()
      assert.equal(await text('.interval-lab__progress'), 'Opgave 1 van 3')
      assert.equal(await feedback(), 'Kies een interval.')
      await overview()

      // B2: opgaven en fascultatieve differentiatie.
      await hit('#abc-card-schrift')
      await waitFor(() => evaluate('!!document.querySelector(".activity-paper .tasks")'), 'oefeningen')
      assert.equal(await count('.paper-reading > .tasks li'), lesson.paperCount)
      const visibleExtra = () => evaluate(`[...document.querySelectorAll('.paper-extra-tasks li')].filter(el => el.getClientRects().length).length`)
      assert.equal(await visibleExtra(), 0)
      await hit('.paper-extra-toggle')
      assert.equal(await visibleExtra(), 1)
      for (const [w, h] of [[901, 600], [1280, 720], [1920, 1080]]) {
        await resize(w, h)
        await fit(`oefeningen ${lesson.id} ${w}×${h}`, 'paper')
      }
      await overview()

      // C1: figuur met exact open/gesloten grenzen, foute en juiste keuze.
      for (const [w, h] of [[901, 600], [1280, 720], [1920, 1080]]) {
        await resize(w, h)
        await hit('#abc-card-exit')
        await waitFor(() => evaluate('!!document.querySelector(".activity-exit .choices")'), 'exitticket')
        assert.equal(await count('.exit-option'), 4)
        assert.equal(await count('.number-line-figure--interval'), 1)
        expectEndpoints(await endpoints(), lesson.exit, `exitticket ${lesson.id}`)
        await expectArrows(lesson.exit, `exitticket richting ${lesson.id}`)
        assert.equal(await count('.choice-correct'), 0)
        await hit('.choices li:first-child .exit-option')
        assert.equal(await count('.choice-incorrect'), 1)
        assert.equal(await count('.choice-correct'), 1)
        await fit(`exitticket ${lesson.id} ${w}×${h}`, 'ticket')
        await overview()
      }

      // C2: drie doelen en focusherstel.
      for (const [w, h] of [[901, 600], [1280, 720]]) {
        await resize(w, h)
        await hit('#abc-card-terugblik')
        await waitFor(() => evaluate('!!document.querySelector(".board-goals-dialog:modal .goal-card")'), 'doelen')
        assert.equal(await count('.goal-card'), 3)
        await press('Escape', 27)
        assert.equal(await evaluate('document.activeElement?.id'), 'abc-card-terugblik')
      }
    }
    assert.deepEqual(exceptions, [])
  })
}

if (isMainModule(import.meta.url)) await run()
