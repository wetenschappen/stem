import assert from 'node:assert/strict'
import { runBrowser } from '../lib/browser-harness.mjs'
import { createBoardHelpers, isMainModule } from './helpers.mjs'
import { board as rectangleBoard } from '../../src/lessons/omgekeerd-evenredig-verband.js'
import { board as speedBoard } from '../../src/lessons/snelheid-en-tijd.js'

const lessons = [
  {
    id: 'omgekeerd-evenredig-verband',
    board: rectangleBoard,
    formula: /12/,
    startX: 'l = 3 cm',
    nextX: 'l = 4 cm',
    startY: 'b = 4 cm',
    product: /l\s*·\s*b\s*=\s*12/,
    xValues: ['1', '2', '3', '4', '6', '12'],
    yValues: ['12', '6', '4', '3', '2', '1'],
    prompt: /verdubbelt|voorspel/i,
    answerIndex: 1,
  },
  {
    id: 'snelheid-en-tijd',
    board: speedBoard,
    formula: /60/,
    startX: 'v = 15 km/h',
    nextX: 'v = 20 km/h',
    startY: 't = 4 uur',
    product: /v\s*·\s*t\s*=\s*60/,
    xValues: ['5', '10', '15', '20', '30', '60'],
    yValues: ['12', '6', '4', '3', '2', '1'],
    prompt: /verdubbelt|voorspel/i,
    answerIndex: 1,
  },
]

export async function run() {
  await runBrowser('stem-omgekeerd-evenredig', async context => {
    const { evaluate, waitFor, resize, open, hit, press, key, exceptions } = createBoardHelpers(context)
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
        const slide = ${JSON.stringify(mode)} === 'slide'
        const pane = document.querySelector(slide ? '.ppt-stage .slide-copy, .ppt-stage .slide-statement' : '.activity-sheet')
        const bounds = pane.getBoundingClientRect()
        const width = document.documentElement.clientWidth
        const top = slide ? bounds.top : document.querySelector('.toolbar').getBoundingClientRect().bottom
        const errors = []
        if (pane.scrollWidth > pane.clientWidth + 1 || document.documentElement.scrollWidth > width + 1) errors.push('horizontale overloop')
        if (slide && pane.scrollHeight > pane.clientHeight + 1) errors.push('dia te hoog')
        if (pane.querySelector('.guided-math-error')) errors.push('formule kon niet gerenderd worden')
        const relevant = 'h1, .lab-prompt, .lab-cockpit p, .lab-step, .parameter-control button, .value-table, .value-table td, .value-table th, .stepnav button, .choices button, .solver-rows li, .guided-math-text'
        const navigationTop = slide ? Infinity : pane.querySelector('.stepnav')?.getBoundingClientRect().top ?? innerHeight
        for (const el of pane.querySelectorAll(relevant)) {
          if (!el.getClientRects().length || getComputedStyle(el).visibility === 'hidden') continue
          const box = el.getBoundingClientRect()
          if (box.left < -1 || box.right > width + 1) errors.push(el.className + ': ' + JSON.stringify({ left: box.left, right: box.right }))
          if (!slide && (box.top < top - 1 || box.bottom > Math.min(bounds.bottom, innerHeight) + 1)) {
            errors.push(el.className + ': ' + JSON.stringify({ top: box.top, bottom: box.bottom }))
          }
          if (el.matches('.parameter-control button, .stepnav button, .choices button') && (box.width < 44 || box.height < 44)) {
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

    for (const lesson of lessons) {
      const url = `lessen/${lesson.id}/`
      await resize(1280, 720)
      await open(url)
      await waitFor(() => evaluate('!!document.querySelector("#abc-card-lab")'), `bord ${lesson.id}`)
      assert.equal(await text('.agenda h1'), lesson.board.title)
      assert.equal(await count('.agenda .tile'), 6)

      // A1: antwoorden verborgen tot onthulling.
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

      // A2: alle dia’s, inclusief de waardentabel en uitgewerkte stappen.
      await hit('#abc-card-uitleg')
      await waitFor(() => evaluate('!!document.querySelector(".ppt-stage .discipline-column")'), 'Afspraken')
      const slides = lesson.board.phases[0].cards.find(card => card.kind === 'presentation').slides
      for (const slide of slides) {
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
          assert.deepEqual(xValues, lesson.xValues, 'x-waarden: ' + lesson.id)
          assert.deepEqual(yValues, lesson.yValues, 'y-waarden: ' + lesson.id)
        }
        if (slide.layout === 'equation-solver') {
          assert.equal(await count('.ppt-stage .solver-equation .katex-html'), slide.steps.length, 'stappen: ' + slide.title)
        }
        for (const [w, h] of [[901, 600], [1280, 720], [1920, 1080]]) {
          await resize(w, h)
          await fit(`dia ${slide.title} bij ${w}×${h}`, 'slide')
        }
      }
      await hit('[aria-label="Presentatie"] [aria-label="Sluiten"]')
      await waitFor(() => evaluate('!!document.querySelector("#abc-card-lab")'), 'terug na presentatie')

      // B1: hetzelfde inverse-proportion-lab, met lesdata en prompt.
      await resize(1280, 720)
      await hit('#abc-card-lab')
      await waitFor(() => evaluate('!!document.querySelector(".inverse-proportion-lab")'), `inverse lab ${lesson.id}`)
      await settle()
      assert.match(await flatText('.lab-formula'), lesson.formula)
      assert.ok((await flatText('.lab-current')).includes(lesson.startX))
      assert.ok((await flatText('.lab-current')).includes(lesson.startY))
      assert.equal(await count('.coordinate-plane'), 1)
      assert.equal(await count('.coordinate-plane__curve'), 1)

      await openTab('vraag')
      assert.match(await flatText('.lab-panel--vraag .lab-prompt'), lesson.prompt)

      await openTab('grafiek')
      await hit('.parameter-control__button[aria-label$="groter"]')
      await waitFor(async () => (await flatText('.lab-current')).includes(lesson.nextX), `regelaar verandert ${lesson.id}`)
      const range = '.parameter-control__range'
      await evaluate(`document.querySelector(${JSON.stringify(range)}).focus()`)
      await press('ArrowLeft', 37)
      await waitFor(async () => (await flatText('.lab-current')).includes(lesson.startX), `toetsenbord verandert ${lesson.id}`)

      await openTab('verband')
      assert.match(await flatText('.lab-product'), lesson.product)
      assert.match(await flatText('.lab-trend'), /hyperbooltak/)
      await openTab('tabel')
      assert.deepEqual(await labTable(), [lesson.xValues, lesson.yValues])

      for (const [w, h] of [[901, 560], [1024, 768], [1280, 720], [1920, 1080]]) {
        await resize(w, h)
        for (const step of ['grafiek', 'vraag', 'verband', 'tabel']) {
          await openTab(step)
          await fit(`${lesson.id} tab ${step} bij ${w}×${h}`, 'lab')
        }
      }
      await overview()
      await waitFor(() => evaluate('!!document.querySelector(".agenda h1")'), 'terug naar bord na lab')

      // B2: zeven opdrachten en één extra opdracht.
      await resize(1280, 720)
      await hit('#abc-card-schrift')
      await waitFor(() => evaluate('!!document.querySelector(".activity-paper .tasks")'), 'oefeningen')
      assert.equal(await count('.paper-reading > .tasks li'), 7)
      const visibleExtra = () => evaluate(`[...document.querySelectorAll('.paper-extra-tasks li')].filter(el => el.getClientRects().length).length`)
      assert.equal(await visibleExtra(), 0)
      await hit('.paper-extra-toggle')
      assert.equal(await visibleExtra(), 1)
      await overview()

      // C1: vier opties, fout en juist gemarkeerd.
      for (const [w, h] of [[901, 600], [1280, 720]]) {
        await resize(w, h)
        await hit('#abc-card-exit')
        await waitFor(() => evaluate('!!document.querySelector(".activity-exit .choices")'), 'exitticket')
        assert.equal(await count('.exit-option'), 4)
        assert.equal(await count('.choice-correct'), 0)
        await hit('.choices li:first-child .exit-option')
        assert.equal(await count('.choice-incorrect'), 1)
        assert.equal(await count('.choice-correct'), 1)
        await hit(`.choices li:nth-child(${lesson.answerIndex + 1}) .exit-option`)
        assert.equal(await count('.choice-incorrect'), 0)
        assert.equal(await count('.choice-correct'), 1)
        await fit(`exitticket ${lesson.id} ${w}×${h}`, 'ticket')
        await overview()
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
