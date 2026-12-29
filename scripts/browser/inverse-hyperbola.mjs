import assert from 'node:assert/strict'
import { runBrowser } from '../lib/browser-harness.mjs'
import { createBoardHelpers, isMainModule } from './helpers.mjs'
import { board as hyperbolaBoard } from '../../src/lessons/hyperbool-c-over-x.js'
import { board as symmetryBoard } from '../../src/lessons/symmetrie-hyperbool.js'

const lessons = [
  {
    id: 'hyperbool-c-over-x',
    board: hyperbolaBoard,
    startC: '4',
    otherC: '-4',
    startX: 2,
    startY: 'y = 2',
    otherY: 'y = -2',
    startFormula: /4/,
    otherFormula: /-4|−4/,
    startTrend: /twee takken.*dalend/i,
    otherTrend: /twee takken.*stijgend/i,
    startProduct: 'x · y = 4',
    otherProduct: 'x · y = -4',
    slideXValues: ['-4', '-2', '-1', '0', '1', '2', '4'],
    slideYValues: ['-2', '-4', '-8', '|', '8', '4', '2'],
    xValues: ['-4', '-2', '-1', '0', '1', '2', '4'],
    yValues: ['-1', '-2', '-4', '|', '4', '2', '1'],
    otherYValues: ['1', '2', '4', '|', '-4', '-2', '-1'],
    exitAnswer: 1,
  },
  {
    id: 'symmetrie-hyperbool',
    board: symmetryBoard,
    startC: '-6',
    otherC: '6',
    startX: 3,
    startY: 'y = -2',
    otherY: 'y = 2',
    startFormula: /-6|−6/,
    otherFormula: /6/,
    startTrend: /twee takken.*stijgend/i,
    otherTrend: /twee takken.*dalend/i,
    startProduct: 'x · y = -6',
    otherProduct: 'x · y = 6',
    slideXValues: ['-4', '-2', '-1', '0', '1', '2', '4'],
    slideYValues: ['-3', '-6', '-12', '|', '12', '6', '3'],
    xValues: ['-6', '-3', '-1', '0', '1', '3', '6'],
    yValues: ['1', '2', '6', '|', '-6', '-2', '-1'],
    otherYValues: ['-1', '-2', '-6', '|', '6', '2', '1'],
    exitAnswer: 0,
  },
]

const slideViewports = [[901, 600], [1280, 720], [1920, 1080]]
const labViewports = [[901, 560], [1024, 768], [1280, 720], [1920, 1080]]

export async function run() {
  await runBrowser('stem-hyperbool', async context => {
    const { evaluate, waitFor, resize, open, hit, press, key, screenshot, exceptions } = createBoardHelpers(context)
    const overview = () => hit('.toolbar .board-back')
    const settle = () => evaluate('document.fonts.ready.then(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))')
    const count = selector => evaluate(`document.querySelectorAll(${JSON.stringify(selector)}).length`)
    const text = selector => evaluate(`document.querySelector(${JSON.stringify(selector)})?.innerText.trim() ?? ''`)
    const flatText = selector => evaluate(`(document.querySelector(${JSON.stringify(selector)})?.innerText ?? '').replace(/\\s+/g, ' ').trim()`)
    const slideSettled = async () => {
      await settle()
      await waitFor(() => evaluate(`!document.querySelector('.ppt-stage .slide-enter-active, .ppt-stage .slide-leave-active, .ppt-stage .slide-back-enter-active, .ppt-stage .slide-back-leave-active')`), 'dia staat stil')
    }
    async function fit(label, mode) {
      await settle()
      const errors = await evaluate(`(() => {
        const mode = ${JSON.stringify(mode)}
        const slide = mode === 'slide'
        const paper = mode === 'paper'
        const pane = document.querySelector(slide ? '.ppt-stage .slide-copy, .ppt-stage .slide-statement' : '.activity-sheet')
        const bounds = pane.getBoundingClientRect()
        const width = document.documentElement.clientWidth
        const top = slide ? bounds.top : document.querySelector('.toolbar').getBoundingClientRect().bottom
        const errors = []
        if (pane.scrollWidth > pane.clientWidth + 1 || document.documentElement.scrollWidth > width + 1) errors.push('horizontale overloop')
        if (slide && pane.scrollHeight > pane.clientHeight + 1) errors.push('dia te hoog')
        if (pane.querySelector('.guided-math-error')) errors.push('formule kon niet gerenderd worden')
        const relevant = 'h1, .lab-prompt, .lab-cockpit p, .lab-cockpit button, .lab-cockpit li, .lab-step, .parameter-control button, .parameter-control input, .value-table, .value-table td, .value-table th, .stepnav button, .choices button, .solver-rows li, .guided-math-text, .paper-reading li, .paper-extra-tasks li, .coordinate-plane'
        const navigationTop = slide ? Infinity : pane.querySelector('.stepnav')?.getBoundingClientRect().top ?? innerHeight
        for (const el of pane.querySelectorAll(relevant)) {
          if (!el.getClientRects().length || getComputedStyle(el).visibility === 'hidden') continue
          const box = el.getBoundingClientRect()
          if (box.left < -1 || box.right > width + 1) errors.push(el.className + ': ' + JSON.stringify({ left: box.left, right: box.right }))
          if (!slide && !paper && (box.top < top - 1 || box.bottom > Math.min(bounds.bottom, innerHeight) + 1)) {
            errors.push(el.className + ': ' + JSON.stringify({ top: box.top, bottom: box.bottom }))
          }
          if (el.matches('.parameter-control button, .lab-cockpit button, .stepnav button, .choices button') && (box.width < 44 || box.height < 44)) {
            errors.push('raakvlak te klein: ' + el.className + ' ' + JSON.stringify({ width: box.width, height: box.height }))
          }
          if (!slide && el.closest('.inverse-proportion-lab') && box.bottom > navigationTop + 1) errors.push('lab overlapt lesnavigatie: ' + el.className)
        }
        return errors
      })()`)
      assert.deepEqual(errors, [], label)
    }
    async function labTable() {
      return evaluate(`(() => [...document.querySelectorAll('.lab-panel--tabel .value-table tbody tr')].map(row => [...row.querySelectorAll('td')].map(cell => cell.textContent.trim())))()`)
    }
    async function openTab(step) {
      await hit(`.lab-step[data-step="${step}"]`)
      await waitFor(() => evaluate(`document.querySelector('.lab-step[data-step="${step}"]').getAttribute('aria-selected') === 'true'`), `tab ${step}`)
      await settle()
    }
    const branches = () => evaluate(`(document.querySelector('.lab-panel--grafiek .coordinate-plane__curve')?.getAttribute('d')?.match(/M /g) ?? []).length`)
    const labState = () => evaluate(`(() => {
      const lab = document.querySelector('.inverse-proportion-lab')
      return { c: lab?.dataset.c ?? null, x: lab?.dataset.x ?? null, both: lab?.dataset.bothBranches ?? null }
    })()`)
    async function pressPlus() {
      await hit('.parameter-control__button[aria-label$="groter"]')
      await settle()
    }
    async function pressMinus() {
      await hit('.parameter-control__button[aria-label$="kleiner"]')
      await settle()
    }
    async function setX(target, from) {
      let current = from
      while (current !== target) {
        if (current < target) { await pressPlus(); current += 1 } else { await pressMinus(); current -= 1 }
      }
    }

    for (const lesson of lessons) {
      const url = `lessen/${lesson.id}/`
      const cards = lesson.board.phases.flatMap(phase => phase.cards)
      const lab = cards.find(card => card.kind === 'lab').lab
      const presentation = cards.find(card => card.kind === 'presentation')
      const paper = cards.find(card => card.kind === 'paper')
      const exit = cards.find(card => card.kind === 'exit')

      await resize(1280, 720)
      await open(url)
      await waitFor(() => evaluate('!!document.querySelector("#abc-card-lab")'), `bord ${lesson.id}`)
      assert.equal(await text('.agenda h1'), lesson.board.title)
      assert.equal(await count('.agenda .tile'), 6)

      // A1: twee open vragen, antwoorden verborgen tot onthulling.
      await hit('#abc-card-voorkennis')
      await waitFor(() => evaluate('!!document.querySelector(".activity-recall .ticket-question")'), 'instap')
      assert.equal(await text('.ticket-sequence'), 'Vraag 1 van 2')
      for (let i = 0; i < 2; i++) {
        assert.equal(await count('.feedback-answer'), 0, 'antwoord nog verborgen')
        await hit('[aria-label="Toon antwoord"]')
        await waitFor(() => evaluate('!!document.querySelector(".feedback-answer")'), 'antwoord zichtbaar')
        if (i === 0) await hit('[aria-label="Volgende vraag"]')
      }
      await hit('[aria-label="Vorige vraag"]')
      assert.equal(await count('.feedback-answer'), 1)
      await overview()
      await waitFor(() => evaluate('!!document.querySelector("#abc-card-uitleg")'), 'terug naar bord')

      // A2: alle dia’s, inclusief de waardentabel met de pool en de uitgewerkte stappen.
      await hit('#abc-card-uitleg')
      await waitFor(() => evaluate('!!document.querySelector(".ppt-stage .discipline-column")'), 'Afspraken')
      for (const slide of presentation.slides) {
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
        if (slide.layout === 'value-table') {
          const xValues = await evaluate(`[...document.querySelectorAll('.ppt-stage table thead th')].slice(1).map(cell => cell.textContent.trim())`)
          const yValues = await evaluate(`[...document.querySelectorAll('.ppt-stage table tbody td')].slice(1).map(cell => cell.textContent.trim())`)
          assert.deepEqual(xValues, lesson.slideXValues, 'x-waarden incl. pool: ' + lesson.id)
          assert.deepEqual(yValues, lesson.slideYValues, 'y-waarden: ' + lesson.id)
        }
        if (slide.layout === 'equation-solver') {
          assert.equal(await count('.ppt-stage .solver-equation .katex-html'), slide.steps.length, 'stappen: ' + slide.title)
        }
        for (const [w, h] of slideViewports) {
          await resize(w, h)
          await fit(`dia ${slide.title} bij ${w}×${h}`, 'slide')
          if (w === 1920 && slide.layout === 'value-table') await screenshot(`${lesson.id}-dia-tabel-1920`, true)
        }
      }
      await resize(1280, 720)
      await hit('[aria-label="Presentatie"] [aria-label="Sluiten"]')
      await waitFor(() => evaluate('!!document.querySelector("#abc-card-lab")'), 'terug na presentatie')

      // B1: de grafiek heeft twee takken; de pool x = 0 heeft geen functiewaarde.
      await hit('#abc-card-lab')
      await waitFor(() => evaluate('!!document.querySelector(".inverse-proportion-lab")'), `inverse lab ${lesson.id}`)
      await settle()
      assert.deepEqual(await labState(), { c: lesson.startC, x: String(lesson.startX), both: 'true' })
      assert.equal(await branches(), 2, 'twee hyperbooltakken')
      assert.ok((await flatText('.lab-current')).includes(`x = ${lesson.startX}`), 'startwaarde x: ' + lesson.id)
      assert.ok((await flatText('.lab-current')).includes(lesson.startY), 'startwaarde y: ' + lesson.id)
      assert.match(await flatText('.lab-formula'), lesson.startFormula)
      assert.equal(await count('.lab-pool'), 0, 'geen poolmelding bij x ≠ 0')
      assert.equal(await count('.coordinate-plane__point'), 1, 'het punt staat op de grafiek')

      await openTab('vraag')
      assert.match(await flatText('.lab-panel--vraag .lab-prompt'), /Noteer je bevindingen/)
      await openTab('verband')
      assert.equal(await flatText('.lab-product'), lesson.startProduct)
      assert.match(await flatText('.lab-trend'), lesson.startTrend)
      assert.equal(await count('.lab-properties li'), 4, 'domein, bereik, nulwaarde, teken en symmetrie')
      assert.equal(await count('.lab-properties .katex'), 3, 'domein, bereik en symmetrie met wiskundenotatie')
      assert.match(await evaluate('document.querySelector(".lab-properties")?.textContent ?? ""'), /\\mathbb\{R\}/)
      await openTab('tabel')
      assert.deepEqual(await labTable(), [lesson.xValues, lesson.yValues], 'tabel met de pool als |')
      await resize(1920, 1080)
      await fit(`${lesson.id} tabel bij 1920×1080`, 'lab')
      await screenshot(`${lesson.id}-tabel-1920`, true)
      await resize(1280, 720)

      // Wissel c en controleer de andere takken, tekens en het verloop.
      await openTab('grafiek')
      await hit(`.lab-c-option[data-c="${lesson.otherC}"]`)
      await settle()
      assert.equal((await labState()).c, lesson.otherC)
      assert.equal(await evaluate(`document.querySelector('.lab-c-option[data-c="${lesson.otherC}"]').getAttribute('aria-pressed')`), 'true')
      assert.equal(await branches(), 2, 'ook na het wisselen van c twee takken')
      assert.ok((await flatText('.lab-current')).includes(lesson.otherY), 'functiewaarde keert om: ' + lesson.id)
      assert.match(await flatText('.lab-formula'), lesson.otherFormula)
      await screenshot(`${lesson.id}-lab-omgekeerd-1920`, true)
      await openTab('verband')
      assert.equal(await flatText('.lab-product'), lesson.otherProduct)
      assert.match(await flatText('.lab-trend'), lesson.otherTrend)
      const propertyLines = await evaluate(`[...document.querySelectorAll('.lab-properties li')].map(el => el.innerText)`)
      assert.match(propertyLines[2], lesson.startC === '4' ? /x < 0 geeft \+, x > 0 geeft -/ : /x < 0 geeft -, x > 0 geeft \+/)
      await screenshot(`${lesson.id}-verband-1920`, true)
      await openTab('tabel')
      assert.deepEqual(await labTable(), [lesson.xValues, lesson.otherYValues], 'tabel past zich aan c aan')

      // x = 0 is de pool: geen functiewaarde en geen punt op de grafiek.
      await openTab('grafiek')
      await setX(0, lesson.startX)
      assert.equal((await labState()).x, '0')
      assert.equal(await count('.lab-pool'), 1, 'poolmelding bij x = 0')
      assert.match(await flatText('.lab-pool'), /pool/)
      assert.match(await flatText('.lab-current'), /y bestaat niet/)
      assert.equal(await count('.coordinate-plane__point'), 0, 'geen punt bij de pool')
      await screenshot(`${lesson.id}-pool-1920`, true)
      await pressMinus()
      assert.equal((await labState()).x, '-1')
      assert.equal(await count('.lab-pool'), 0, 'poolmelding verdwijnt bij x ≠ 0')
      assert.equal(await count('.coordinate-plane__point'), 1, 'punt verschijnt terug')
      assert.ok((await flatText('.lab-current')).includes(lesson.startC === '4' ? 'y = 4' : 'y = -6'), 'negatieve x geeft de andere tak')
      await setX(lesson.startX, -1)

      // Toetsenbord op de schuifregelaar.
      await evaluate(`document.querySelector('.parameter-control__range').focus()`)
      await press('ArrowLeft', 37)
      await settle()
      assert.equal((await labState()).x, String(lesson.startX - 1), 'pijltjestoets verandert x')
      await press('ArrowRight', 39)
      await settle()
      assert.equal((await labState()).x, String(lesson.startX), 'pijltjestoets terug')

      // Op elk ondersteund formaat: elke tab, de pool en het begin van de les.
      for (const [w, h] of labViewports) {
        await resize(w, h)
        for (const step of ['grafiek', 'vraag', 'verband', 'tabel']) {
          await openTab(step)
          await fit(`${lesson.id} tab ${step} bij ${w}×${h}`, 'lab')
        }
        await openTab('grafiek')
        if (w === 1920) await screenshot(`${lesson.id}-lab-1920`, true)
        await setX(0, lesson.startX)
        await fit(`${lesson.id} pool bij ${w}×${h}`, 'lab')
        await setX(lesson.startX, 0)
      }
      await resize(1280, 720)
      await overview()
      await waitFor(() => evaluate('!!document.querySelector(".agenda h1")'), 'terug naar bord na lab')

      // B2: opgaven en facultatieve differentiatie.
      await hit('#abc-card-schrift')
      await waitFor(() => evaluate('!!document.querySelector(".activity-paper .tasks")'), 'oefeningen')
      assert.equal(await count('.paper-reading > .tasks li'), paper.instructions.length)
      const visibleExtra = () => evaluate(`[...document.querySelectorAll('.paper-extra-tasks li')].filter(el => el.getClientRects().length).length`)
      assert.equal(await visibleExtra(), 0)
      await hit('.paper-extra-toggle')
      assert.equal(await visibleExtra(), 1)
      for (const [w, h] of slideViewports) {
        await resize(w, h)
        await fit(`oefeningen ${lesson.id} bij ${w}×${h}`, 'paper')
      }
      await resize(1280, 720)
      await overview()
      await waitFor(() => evaluate('!!document.querySelector(".agenda h1")'), 'terug na oefeningen')

      // C1: vier opties, foute en juiste keuze.
      for (const [w, h] of slideViewports) {
        await resize(w, h)
        await hit('#abc-card-exit')
        await waitFor(() => evaluate('!!document.querySelector(".activity-exit .choices")'), 'exitticket')
        assert.equal(await count('.exit-option'), 4)
        assert.equal(await count('.choice-correct'), 0)
        const wrong = (lesson.exitAnswer + 1) % 4
        await hit(`.choices li:nth-child(${wrong + 1}) .exit-option`)
        assert.equal(await count('.choice-incorrect'), 1)
        assert.equal(await count('.choice-correct'), 1)
        await hit(`.choices li:nth-child(${lesson.exitAnswer + 1}) .exit-option`)
        assert.equal(await count('.choice-incorrect'), 0)
        assert.equal(await count('.choice-correct'), 1)
        await fit(`exitticket ${lesson.id} bij ${w}×${h}`, 'ticket')
        if (w === 1920) await screenshot(`${lesson.id}-exit-1920`, true)
        await overview()
        await waitFor(() => evaluate('!!document.querySelector(".agenda h1")'), 'terug na exitticket')
      }

      // C2: drie doelen en focusherstel.
      await resize(1280, 720)
      await hit('#abc-card-terugblik')
      await waitFor(() => evaluate('!!document.querySelector(".board-goals-dialog:modal .goal-card")'), 'doelen')
      assert.equal(await count('.goal-card'), 3)
      await press('Escape', 27)
      assert.equal(await evaluate('document.activeElement?.id'), 'abc-card-terugblik')
    }
    assert.deepEqual(exceptions, [])
  })
}

if (isMainModule(import.meta.url)) await run()
