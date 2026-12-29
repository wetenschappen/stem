// 1920×1080-controle voor elke les: dat is de resolutie van een 14-inch
// laptopscherm dat gedupliceerd naar de beamer gaat. Elke kaart van elke les
// moet daar volledig en zonder overloop passen.
import assert from 'node:assert/strict'
import { runBrowser } from '../lib/browser-harness.mjs'
import { createBoardHelpers, isMainModule } from './helpers.mjs'
import { lessons } from '../../src/data/catalog.js'

const width = 1920
const height = 1080
const labSelectors = {
  'linear-function': '.function-lab',
  'inverse-proportion': '.inverse-proportion-lab',
  statistics: '.statistics-lab',
  transformations: '.transformation-lab',
  equations: '.equation-lab',
  'number-line': '.number-line-lab',
  'quadratic-function': '.quadratic-lab',
  'linear-system': '.linear-system-lab',
  arithmetic: '.arithmetic-lab',
  angles: '.angle-lab',
  histogram: '.histogram-lab',
  intervals: '.interval-lab',
  graph: '.graph-lab',
  trigonometry: '.trigonometry-lab',
  algebra: '.algebra-lab',
  sets: '.sets-lab',
  data: '.data-lab',
  vector: '.vector-lab',
  logic: '.logic-lab',
  geometry: '.geometry-lab',
}

function revealCount(slide) {
  if (slide.layout === 'predict') return slide.revealText || slide.answer ? 1 : 0
  if (slide.layout === 'equation-solver' || slide.layout === 'math-graph') return Math.max(0, (slide.steps?.length ?? 0) - 1)
  if (slide.layout === 'recap') return slide.questions?.length ?? 0
  if (['steps', 'theorem-proof', 'exercise', 'book-example'].includes(slide.layout)) return slide.steps?.length ?? 0
  return 0
}

export async function run() {
  await runBrowser('stem-projectie', async context => {
    const { evaluate, waitFor, resize, open, hit, press, key, exceptions } = createBoardHelpers(context)
    const settle = () => evaluate('document.fonts.ready.then(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))')
    const count = selector => evaluate(`document.querySelectorAll(${JSON.stringify(selector)}).length`)
    const text = selector => evaluate(`document.querySelector(${JSON.stringify(selector)})?.innerText.trim() ?? ''`)
    const slideSettled = async () => {
      await settle()
      await waitFor(() => evaluate(`!document.querySelector('.ppt-stage .slide-enter-active, .ppt-stage .slide-leave-active, .ppt-stage .slide-back-enter-active, .ppt-stage .slide-back-leave-active')`), 'dia staat stil')
    }
    const backToBoard = async () => {
      await hit('.toolbar .board-back')
      await waitFor(() => evaluate('!!document.querySelector(".agenda h1")'), 'terug op het bord')
    }

    async function fitBoard(label) {
      await settle()
      const errors = await evaluate(`(() => {
        const errors = []
        if (document.documentElement.scrollWidth > ${width} + 1) errors.push('horizontale overloop')
        const tiles = [...document.querySelectorAll('.agenda .tile')]
        if (!tiles.length) errors.push('geen kaarten')
        for (const tile of tiles) {
          const box = tile.getBoundingClientRect()
          if (box.left < -1 || box.right > ${width} + 1 || box.top < -1 || box.bottom > ${height} + 1) {
            errors.push('kaart buiten beeld: ' + JSON.stringify({ left: box.left, right: box.right, top: box.top, bottom: box.bottom }))
          }
        }
        return errors
      })()`)
      assert.deepEqual(errors, [], label)
    }

    async function fit(label, mode) {
      await settle()
      const errors = await evaluate(`(() => {
        const mode = ${JSON.stringify(mode)}
        const slide = mode === 'slide'
        const paper = mode === 'paper'
        const pane = document.querySelector(slide ? '.ppt-stage .slide-copy, .ppt-stage .slide-statement' : '.activity-sheet')
        if (!pane) return ['geen paneel gevonden']
        const bounds = pane.getBoundingClientRect()
        const width = document.documentElement.clientWidth
        const top = slide ? bounds.top : document.querySelector('.toolbar').getBoundingClientRect().bottom
        const errors = []
        if (document.documentElement.scrollWidth > width + 1) errors.push('horizontale overloop op de pagina')
        if (!slide && pane.scrollWidth > pane.clientWidth + 1) errors.push('horizontale overloop in het activiteitenscherm')
        if (slide && (pane.scrollWidth > pane.clientWidth + 1 || pane.scrollHeight > pane.clientHeight + 1)) {
          errors.push('dia te hoog of te breed: ' + JSON.stringify({
            width: [pane.clientWidth, pane.scrollWidth], height: [pane.clientHeight, pane.scrollHeight],
          }))
        }
        if (pane.querySelector('.guided-math-error')) errors.push('formule kon niet gerenderd worden')
        const relevant = 'h1, h2, h3, .ticket-question, .feedback-answer, .lab-prompt, .lab-title, .lab-step, .parameter-control button, .value-table, .lab-product, .lab-trend, .transformation-lab__observation, .transformation-lab__choices button, .transformation-lab__controls button, .paper-reading li, .paper-extra-tasks li, .choices button, .stepnav button, .goal-card, .katex-html, .angle-figure, .histogram-figure, .triangle-figure, .number-line-figure, .quadratic-figure, .linear-system-figure, .dot-plot, .equation-figure, .arithmetic-figure, .coordinate-plane, .venn-figure, .geometry-figure, .vector-figure, .data-figure, .unit-circle-figure, .graph-figure'
        for (const el of pane.querySelectorAll(relevant)) {
          if (!el.getClientRects().length || getComputedStyle(el).visibility === 'hidden') continue
          const box = el.getBoundingClientRect()
          if (box.left < -1 || box.right > width + 1) {
            errors.push(el.className + ': horizontaal ' + JSON.stringify({ left: box.left, right: box.right }))
          }
          if (!paper && (box.top < top - 1 || box.bottom > Math.min(bounds.bottom, innerHeight) + 1)) {
            errors.push(el.className + ': verticaal ' + JSON.stringify({ top: box.top, bottom: box.bottom }))
          }
        }
        return errors
      })()`)
      assert.deepEqual(errors, [], label)
    }

    async function fitGoals(label) {
      await settle()
      const errors = await evaluate(`(() => {
        const dialog = document.querySelector('.board-goals-dialog:modal')
        if (!dialog) return ['geen doelenvenster']
        const width = document.documentElement.clientWidth
        const errors = []
        const box = dialog.getBoundingClientRect()
        if (box.left < -1 || box.top < -1 || box.right > width + 1 || box.bottom > innerHeight + 1) {
          errors.push('venster buiten beeld: ' + JSON.stringify({ left: box.left, top: box.top, right: box.right, bottom: box.bottom }))
        }
        if (document.documentElement.scrollWidth > width + 1) errors.push('horizontale overloop op de pagina')
        const scroll = dialog.querySelector('.board-goals-scroll')
        if (!scroll) return [...errors, 'geen leesvlak']
        if (scroll.scrollWidth > scroll.clientWidth + 1) errors.push('horizontale overloop in de doelen')
        if (scroll.scrollHeight > scroll.clientHeight + 1) {
          errors.push('doelen vragen scroll: ' + JSON.stringify({ client: scroll.clientHeight, content: scroll.scrollHeight }))
        }
        const area = scroll.getBoundingClientRect()
        for (const card of dialog.querySelectorAll('.goal-card')) {
          const rect = card.getBoundingClientRect()
          if (rect.top < area.top - 1 || rect.bottom > area.bottom + 1) errors.push('doel buiten het leesvlak')
        }
        return errors
      })()`)
      assert.deepEqual(errors, [], label)
    }

    await resize(width, height)
    const failures = []
    for (const entry of lessons) {
      try {
        await checkLesson(entry)
        console.log(`✓ 1920×1080: ${entry.title}`)
      } catch (error) {
        failures.push(`${entry.id}: ${error.message}`)
        console.error(`✗ 1920×1080: ${entry.title} · ${error.message}`)
      }
    }
    assert.deepEqual(failures, [], 'elke les past op 1920×1080')
    assert.deepEqual(exceptions, [])

    async function checkLesson(entry) {
      const { board } = await entry.load()
      const cards = board.phases.flatMap(phase => phase.cards)
      const recall = cards.find(card => card.kind === 'recall')
      const presentation = cards.find(card => card.kind === 'presentation')
      const lab = cards.find(card => card.kind === 'lab')
      const paper = cards.find(card => card.kind === 'paper')
      const exit = cards.find(card => card.kind === 'exit')
      const reflection = cards.find(card => card.kind === 'reflection')

      await open(entry.path)
      await waitFor(() => evaluate('!!document.querySelector(".agenda h1")'), `bord ${entry.id}`)
      assert.equal(await text('.agenda h1'), board.title, `bordtitel ${entry.id}`)
      await fitBoard(`${entry.id}: bord 1920×1080`)

      // A1: elke open vraag, met en zonder onthuld antwoord.
      await hit(`#abc-card-${recall.id}`)
      await waitFor(() => evaluate('!!document.querySelector(".activity-recall .ticket-question")'), `instap ${entry.id}`)
      const questions = recall.questions ?? [recall]
      for (let i = 0; i < questions.length; i++) {
        await fit(`${entry.id}: instap ${i + 1} dicht`, 'ticket')
        await hit('[aria-label="Toon antwoord"]')
        await waitFor(() => evaluate('!!document.querySelector(".feedback-answer")'), `antwoord ${entry.id}`)
        await fit(`${entry.id}: instap ${i + 1} open`, 'ticket')
        if (i < questions.length - 1) await hit('[aria-label="Volgende vraag"]')
      }
      await backToBoard()

      // A2: elke dia met alle stappen onthuld.
      await hit(`#abc-card-${presentation.id}`)
      await waitFor(() => evaluate('!!document.querySelector(".ppt-stage .discipline-column")'), `presentatie ${entry.id}`)
      for (const slide of presentation.slides) {
        await slideSettled()
        await key('ArrowRight')
        await slideSettled()
        assert.equal(await text('.ppt-stage h2, .ppt-stage h3'), slide.title, `${entry.id}: dia ${slide.title}`)
        for (let step = 0; step < revealCount(slide); step++) {
          await key('ArrowRight')
          await slideSettled()
        }
        assert.equal(await count('.ppt-stage .guided-math-error'), 0, `${entry.id}: formulefout op ${slide.title}`)
        await fit(`${entry.id}: dia "${slide.title}" met layout ${slide.layout} bij 1920×1080`, 'slide')
        if (slide.layout === 'angle-figure') {
          assert.equal(await count('.ppt-stage .angle-figure'), 1, `${entry.id}: hoekfiguur op ${slide.title}`)
        }
        if (slide.layout === 'histogram') {
          assert.equal(await count('.ppt-stage .histogram-figure'), 1, `${entry.id}: histogram op ${slide.title}`)
        }
      }
      await hit('[aria-label="Presentatie"] [aria-label="Sluiten"]')
      await waitFor(() => evaluate('!!document.querySelector(".agenda h1")'), `terug na presentatie ${entry.id}`)

      // B1: beginstand van het lab.
      await hit(`#abc-card-${lab.id}`)
      await waitFor(() => evaluate('!!document.querySelector(".activity-lab h1")'), `lab ${entry.id}`)
      const selector = labSelectors[lab.lab.type]
      assert.ok(selector, `geen labselector voor ${lab.lab.type}`)
      assert.equal(await count(`.lab-activity ${selector}`), 1, `${entry.id}: lab ${selector}`)
      await fit(`${entry.id}: lab ${lab.lab.type} bij 1920×1080`, 'lab')
      await backToBoard()

      // B2: oefeningen en extra opdrachten.
      await hit(`#abc-card-${paper.id}`)
      await waitFor(() => evaluate('!!document.querySelector(".activity-paper .tasks")'), `oefeningen ${entry.id}`)
      assert.equal(await count('.paper-reading > .tasks li'), paper.instructions.length, `${entry.id}: aantal oefeningen`)
      await fit(`${entry.id}: oefeningen bij 1920×1080`, 'paper')
      if (paper.extraInstructions?.length) {
        await hit('.paper-extra-toggle')
        await waitFor(async () => await evaluate(`[...document.querySelectorAll('.paper-extra-tasks li')].filter(el => el.getClientRects().length).length`) === paper.extraInstructions.length, `extra ${entry.id}`)
        await fit(`${entry.id}: extra oefeningen bij 1920×1080`, 'paper')
      }
      await backToBoard()

      // C1: exitticket met een foute keuze.
      await hit(`#abc-card-${exit.id}`)
      await waitFor(() => evaluate('!!document.querySelector(".activity-exit .choices")'), `exitticket ${entry.id}`)
      assert.equal(await count('.exit-option'), exit.options.length, `${entry.id}: aantal keuzes`)
      await fit(`${entry.id}: exitticket voor keuze`, 'ticket')
      const wrong = (exit.answerIndex + 1) % exit.options.length
      await hit(`.choices li:nth-child(${wrong + 1}) .exit-option`)
      assert.equal(await count('.choice-incorrect'), 1, `${entry.id}: foute keuze gemarkeerd`)
      assert.equal(await count('.choice-correct'), 1, `${entry.id}: juiste keuze gemarkeerd`)
      await fit(`${entry.id}: exitticket met foute keuze`, 'ticket')
      await backToBoard()

      // C2: de doelen passen zonder scroll in het venster.
      await hit(`#abc-card-${reflection.id}`)
      await waitFor(() => evaluate('!!document.querySelector(".board-goals-dialog:modal .goal-card")'), `doelen ${entry.id}`)
      assert.equal(await count('.goal-card'), board.objectives.length, `${entry.id}: aantal doelen`)
      await fitGoals(`${entry.id}: doelen bij 1920×1080`)
      await press('Escape', 27)
      await waitFor(() => evaluate(`document.activeElement?.id === ${JSON.stringify(`abc-card-${reflection.id}`)}`), `focus terug ${entry.id}`)
      await waitFor(() => evaluate('!!document.querySelector(".agenda h1") && !document.querySelector(".board-goals-dialog:modal")'), `bord na doelen ${entry.id}`)
    }
  })
}

if (isMainModule(import.meta.url)) await run()
