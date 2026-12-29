import assert from 'node:assert/strict'
import { runBrowser } from '../lib/browser-harness.mjs'
import { createBoardHelpers, isMainModule } from './helpers.mjs'
import { board as crossingBoard } from '../../src/lessons/hoeken-bij-snijdende-rechten.js'
import { board as bisectorBoard } from '../../src/lessons/bissectrice.js'

const lessons = [
  { id: 'hoeken-bij-snijdende-rechten', board: crossingBoard, exitAnswer: 0 },
  { id: 'bissectrice', board: bisectorBoard, exitAnswer: 0 },
]
const labViewports = [[901, 560], [1024, 768], [1280, 720], [1920, 1080]]
const slideViewports = [[901, 600], [1280, 720], [1920, 1080]]

export async function run() {
  await runBrowser('stem-hoeken', async context => {
    const { evaluate, waitFor, resize, open, hit, press, key, screenshot, overviewAfterPresentation, exceptions } = createBoardHelpers(context)
    const overview = () => hit('.toolbar .board-back')
    const settle = () => evaluate('document.fonts.ready.then(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))')
    const count = selector => evaluate(`document.querySelectorAll(${JSON.stringify(selector)}).length`)
    const text = selector => evaluate(`document.querySelector(${JSON.stringify(selector)})?.innerText.trim() ?? ''`)
    const input = '.angle-lab__input'
    const next = '.angle-lab__next'
    const feedback = () => text('.angle-lab__feedback')
    const inputValue = () => evaluate(`document.querySelector(${JSON.stringify(input)})?.value ?? null`)
    const waitFocus = selector => waitFor(() => evaluate(`document.activeElement?.matches(${JSON.stringify(selector)})`), `focus op ${selector}`)
    const slideSettled = async () => {
      await settle()
      await waitFor(() => evaluate(`!document.querySelector('.ppt-stage .slide-enter-active, .ppt-stage .slide-leave-active, .ppt-stage .slide-back-enter-active, .ppt-stage .slide-back-leave-active')`), 'dia staat stil')
    }
    const readArcs = selector => evaluate(`[...document.querySelectorAll(${JSON.stringify(selector)})].map(el => ({
      span: Number(el.dataset.span), level: Number(el.dataset.level), unknown: el.dataset.unknown,
      label: el.querySelector('text')?.textContent ?? '',
    }))`)
    const spanOf = (rays, arc) => ((rays[arc.to] - rays[arc.from]) % 360 + 360) % 360
    async function expectFigure(selector, figure, label) {
      assert.equal(await count(selector + ' .angle-figure__ray'), figure.rays.length, label + ': halfrechten')
      const actual = await readArcs(selector + ' .angle-figure__arc')
      assert.deepEqual(actual.map(({ span, label: text }) => ({ span, label: text })),
        figure.arcs.map(arc => ({ span: spanOf(figure.rays, arc), label: arc.label })), label + ': bogen')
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
        const relevant = 'h1, .ticket-question, .feedback-answer, .lab-prompt, .angle-lab p, .angle-lab label, .angle-lab input, .angle-lab button, .stepnav button, .choices button, .angle-figure, .paper-reading li, .paper-extra-tasks li, .katex-html'
        const navigationTop = slide ? Infinity : pane.querySelector('.stepnav')?.getBoundingClientRect().top ?? innerHeight
        for (const el of pane.querySelectorAll(relevant)) {
          if (!el.getClientRects().length || getComputedStyle(el).visibility === 'hidden') continue
          const box = el.getBoundingClientRect()
          if (box.left < -1 || box.right > width + 1) errors.push(el.className + ': ' + JSON.stringify({ left: box.left, right: box.right }))
          if (!paper && (box.top < top - 1 || box.bottom > Math.min(bounds.bottom, innerHeight) + 1)) {
            errors.push(el.className + ': ' + JSON.stringify({ top: box.top, bottom: box.bottom }))
          }
          if (!paper && el.matches('button, input') && (box.width < 44 || box.height < 44)) {
            errors.push('raakvlak te klein: ' + el.className + ' ' + JSON.stringify({ width: box.width, height: box.height }))
          }
          if (!slide && !paper && el.closest('.angle-lab') && box.bottom > navigationTop + 1) errors.push('lab overlapt lesnavigatie: ' + el.className)
        }
        return errors
      })()`)
      assert.deepEqual(errors, [], label)
    }

    async function fitGoals(label) {
      await settle()
      const errors = await evaluate(`(() => {
        const dialog = document.querySelector('.board-goals-dialog:modal')
        const scroll = document.querySelector('.board-goals-scroll')
        const width = document.documentElement.clientWidth
        const errors = []
        const box = dialog.getBoundingClientRect()
        if (!dialog.open) errors.push('dialoog niet open')
        if (box.left < -1 || box.top < -1 || box.right > width + 1 || box.bottom > innerHeight + 1) errors.push('doelenvenster buiten beeld: ' + JSON.stringify(box))
        if (document.documentElement.scrollWidth > width + 1) errors.push('horizontale overloop op de pagina')
        if (scroll.scrollWidth > scroll.clientWidth + 1) errors.push('horizontale overloop in de doelen')
        if (scroll.scrollHeight > scroll.clientHeight + 1) errors.push('doelen vragen scroll: ' + JSON.stringify({ client: scroll.clientHeight, content: scroll.scrollHeight }))
        if (document.querySelectorAll('.goal-card').length !== 3) errors.push('niet drie doelen')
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

    for (const lesson of lessons) {
      const url = `lessen/${lesson.id}/`
      const cards = lesson.board.phases.flatMap(phase => phase.cards)
      const recall = cards.find(card => card.kind === 'recall')
      const lab = cards.find(card => card.kind === 'lab').lab
      const presentation = cards.find(card => card.kind === 'presentation')
      const paper = cards.find(card => card.kind === 'paper')
      const exit = cards.find(card => card.kind === 'exit')
      const recallFigure = recall.questions.find(question => question.visualization).visualization

      await resize(1280, 720)
      await open(url)
      await waitFor(() => evaluate('!!document.querySelector("#abc-card-lab")'), `bord ${lesson.id}`)
      assert.equal(await text('.agenda h1'), lesson.board.title)
      assert.equal(await count('.agenda .tile'), 6)

      // A1: twee open vragen; de hoekfiguur met genummerde bogen en verborgen antwoord.
      await hit('#abc-card-aflezen')
      await waitFor(() => evaluate('!!document.querySelector(".activity-recall .ticket-question")'), 'instap')
      assert.equal(await text('.ticket-sequence'), 'Vraag 1 van 2')
      for (let i = 0; i < 2; i++) {
        assert.equal(await count('.feedback-answer'), 0, 'antwoord nog verborgen')
        if (i === 1) {
          assert.equal(await count('.activity-recall .angle-figure'), 1, 'instapvraag met hoekfiguur')
          await expectFigure('.activity-recall', recallFigure, `A1-figuur ${lesson.id}`)
        }
        await hit('[aria-label="Toon antwoord"]')
        await waitFor(() => evaluate('!!document.querySelector(".feedback-answer")'), 'antwoord zichtbaar')
        if (i === 1) {
          for (const [w, h] of [[1280, 720], [1920, 1080]]) {
            await resize(w, h)
            await fit(`instapvraag ${lesson.id} bij ${w}×${h}`, 'ticket')
            if (w === 1920) await screenshot(`${lesson.id}-a1-1920`, true)
          }
          await resize(1280, 720)
        }
        if (i === 0) await hit('[aria-label="Volgende vraag"]')
      }
      await hit('[aria-label="Vorige vraag"]')
      assert.equal(await count('.feedback-answer'), 1)
      await overview()
      await waitFor(() => evaluate('!!document.querySelector("#abc-card-uitleg")'), 'terug naar bord')

      // A2: elke dia, met hoekfiguren en zonder formulefouten.
      await hit('#abc-card-uitleg')
      await waitFor(() => evaluate('!!document.querySelector(".ppt-stage .discipline-column")'), 'Afspraken')
      for (const [slideIndex, slide] of presentation.slides.entries()) {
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
        if (slide.layout === 'angle-figure') {
          assert.equal(await count('.ppt-stage .angle-figure'), 1, 'hoekdia: ' + slide.title)
          await expectFigure('.ppt-stage', slide.figure, `hoekdia ${slide.title}`)
          for (const [w, h] of slideViewports) {
            await resize(w, h)
            await fit(`hoekdia ${slide.title} bij ${w}×${h}`, 'slide')
            if (w === 1920) await screenshot(`${lesson.id}-dia-${slideIndex}-${slide.layout}-1920`, true)
          }
        }
        if (slide.layout === 'equation-solver') {
          assert.equal(await count('.ppt-stage .solver-equation .katex-html'), slide.steps.length, 'uitgewerkte stappen: ' + slide.title)
        }
      }
      await hit('[aria-label="Presentatie"] [aria-label="Sluiten"]')
      await waitFor(() => evaluate('!!document.querySelector("#abc-card-lab")'), 'terug na presentatie')
      await overviewAfterPresentation(`${lesson.id}: terug na presentatie`)
      await hit('#abc-card-uitleg')
      await waitFor(() => evaluate('!!document.querySelector(".ppt-stage .discipline-column")'), 'presentatie opnieuw')
      await hit('[aria-label="Presentatie"] [aria-label="Sluiten"]')
      await waitFor(() => evaluate('!!document.querySelector("#abc-card-lab")'), 'terug na presentatie 2')

      // B1: lege invoer, fout antwoord met hint, juist antwoord met uitleg en ingevulde figuur.
      await resize(1280, 720)
      await hit('#abc-card-lab')
      await waitFor(() => evaluate('!!document.querySelector(".angle-lab")'), `hoeklab ${lesson.id}`)
      await settle()
      assert.equal(await text('.angle-lab__progress'), `Opgave 1 van ${lab.tasks.length}`)
      assert.match(await text('.angle-lab__prompt .lab-prompt'), /papier/)
      assert.equal(await count('.angle-lab__next'), 0)
      await expectFigure('.angle-lab', lab.tasks[0], `lab begin ${lesson.id}`)
      assert.equal(await text('.activity-lab .lab-title'), lab.tasks[0].prompt)

      await submit('')
      assert.match(await feedback(), /Typ een hoek in graden/)
      assert.equal(await count(next), 0)
      await waitFocus(input)

      await submit('x')
      assert.match(await feedback(), /Typ alleen een getal in graden/)
      assert.equal(await inputValue(), 'x')
      assert.equal(await count(next), 0)

      const firstWrong = lab.tasks[0].answer + 1
      await submit(String(firstWrong))
      assert.match(await feedback(), /Nog niet\./)
      assert.ok(await count('.angle-lab__hint'), 'een fout antwoord toont een hint')
      assert.equal(await inputValue(), String(firstWrong), 'een fout antwoord blijft staan')
      assert.equal(await evaluate(`document.querySelector(${JSON.stringify(input)}).getAttribute('aria-invalid')`), 'true')
      assert.equal(await count(next), 0)
      await waitFocus(input)
      assert.equal(await count('.angle-figure__arc[data-unknown="true"]'), 1, 'de figuur blijft open tot het antwoord juist is')

      await submit(`${lab.tasks[0].answer}°`)
      assert.match(await feedback(), /Juist!/)
      assert.ok(await count('.angle-lab__explanation'), 'een juist antwoord toont de uitleg')
      assert.equal(await inputValue(), `${lab.tasks[0].answer}°`)
      assert.equal(await evaluate(`document.querySelector(${JSON.stringify(input)}).readOnly`), true)
      assert.equal(await text(next), 'Volgende')
      await waitFocus(next)
      const solvedArcs = await readArcs('.angle-lab .angle-figure__arc')
      assert.deepEqual(solvedArcs.map(arc => arc.unknown), lab.tasks[0].arcs.map(() => 'false'))
      assert.ok(solvedArcs.some(arc => arc.label === `${lab.tasks[0].answer}°`), 'het antwoord staat op de figuur')
      await hit(next)
      await settle()
      assert.equal(await text('.angle-lab__progress'), `Opgave 2 van ${lab.tasks.length}`)
      assert.equal(await inputValue(), '')
      assert.equal(await feedback(), 'Reken eerst op papier en typ dan je antwoord in graden.')
      await waitFocus('.activity-lab .lab-title')

      // Op elk ondersteund formaat passen begin, fout en juist binnen één viewport.
      await hit('.toolbar .board-back')
      await waitFor(() => evaluate('!!document.querySelector(".agenda h1")'), 'terug naar bord')
      for (const [w, h] of labViewports) {
        await resize(w, h)
        await hit('#abc-card-lab')
        await waitFor(() => evaluate('!!document.querySelector(".angle-lab")'), `hoeklab ${w}×${h}`)
        await settle()
        await fit(`lab begin ${lesson.id} ${w}×${h}`, 'lab')
        if (w === 1920) await screenshot(`${lesson.id}-lab-begin-1920`, true)
        await submit('1')
        assert.match(await feedback(), /Nog niet\./)
        await fit(`lab fout ${lesson.id} ${w}×${h}`, 'lab')
        await submit(String(lab.tasks[0].answer))
        assert.match(await feedback(), /Juist!/)
        await fit(`lab juist ${lesson.id} ${w}×${h}`, 'lab')
        if (w === 1920) await screenshot(`${lesson.id}-lab-juist-1920`, true)
        await hit('.toolbar .board-back')
        await waitFor(() => evaluate('!!document.querySelector(".agenda h1")'), 'terug naar bord na formaat')
      }

      // Werk alle opgaven af na een schone start.
      await resize(1280, 720)
      await hit('#abc-card-lab')
      await waitFor(() => evaluate('!!document.querySelector(".angle-lab")'), 'hoeklab opnieuw')
      await settle()
      for (let task = 0; task < lab.tasks.length; task++) {
        assert.equal(await text('.angle-lab__progress'), `Opgave ${task + 1} van ${lab.tasks.length}`)
        await submit(String(lab.tasks[task].answer))
        assert.match(await feedback(), /Juist!/)
        if (task < lab.tasks.length - 1) {
          await hit(next)
          await settle()
        } else {
          assert.equal(await text(next), 'Opnieuw')
        }
      }
      await hit(next)
      await settle()
      assert.equal(await text('.angle-lab__progress'), `Opgave 1 van ${lab.tasks.length}`)
      assert.equal(await feedback(), 'Reken eerst op papier en typ dan je antwoord in graden.')
      await overview()
      await waitFor(() => evaluate('!!document.querySelector(".agenda h1")'), 'terug na alle opgaven')

      // B2: opgaven en facultatieve differentiatie.
      await hit('#abc-card-schrift')
      await waitFor(() => evaluate('!!document.querySelector(".activity-paper .tasks")'), 'oefeningen')
      assert.equal(await count('.paper-reading > .tasks li'), paper.instructions.length)
      const visibleExtra = () => evaluate(`[...document.querySelectorAll('.paper-extra-tasks li')].filter(el => el.getClientRects().length).length`)
      assert.equal(await visibleExtra(), 0)
      await hit('.paper-extra-toggle')
      assert.equal(await visibleExtra(), 1)
      for (const [w, h] of [[901, 600], [1280, 720], [1920, 1080]]) {
        await resize(w, h)
        await fit(`oefeningen ${lesson.id} ${w}×${h}`, 'paper')
      }
      await overview()
      await waitFor(() => evaluate('!!document.querySelector(".agenda h1")'), 'terug na oefeningen')

      // C1: figuur, vier opties, foute en juiste keuze.
      for (const [w, h] of [[901, 600], [1280, 720], [1920, 1080]]) {
        await resize(w, h)
        await hit('#abc-card-exit')
        await waitFor(() => evaluate('!!document.querySelector(".activity-exit .choices")'), 'exitticket')
        assert.equal(await count('.exit-option'), 4)
        await expectFigure('.activity-exit', exit.visualization, `exitticket ${lesson.id}`)
        assert.equal(await count('.choice-correct'), 0)
        const wrongExit = (lesson.exitAnswer + 1) % 4
        await hit(`.choices li:nth-child(${wrongExit + 1}) .exit-option`)
        assert.equal(await count('.choice-incorrect'), 1)
        assert.equal(await count('.choice-correct'), 1)
        await hit(`.choices li:nth-child(${lesson.exitAnswer + 1}) .exit-option`)
        assert.equal(await count('.choice-incorrect'), 0)
        assert.equal(await count('.choice-correct'), 1)
        await fit(`exitticket ${lesson.id} ${w}×${h}`, 'ticket')
        if (w === 1920) await screenshot(`${lesson.id}-exit-1920`, true)
        await overview()
        await waitFor(() => evaluate('!!document.querySelector(".agenda h1")'), 'terug na exitticket')
      }

      // C2: drie doelen en focusherstel op elk formaat.
      for (const [w, h] of [[901, 600], [1280, 720], [1920, 1080]]) {
        await resize(w, h)
        await hit('#abc-card-terugblik')
        await waitFor(() => evaluate('!!document.querySelector(".board-goals-dialog:modal .goal-card")'), 'doelen')
        assert.equal(await count('.goal-card'), 3)
        await fitGoals(`doelen ${lesson.id} ${w}×${h}`)
        await press('Escape', 27)
        assert.equal(await evaluate('document.activeElement?.id'), 'abc-card-terugblik')
      }
    }
    assert.deepEqual(exceptions, [])
  })
}

if (isMainModule(import.meta.url)) await run()
