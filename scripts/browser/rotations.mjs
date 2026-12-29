import assert from 'node:assert/strict'
import { runBrowser } from '../lib/browser-harness.mjs'
import { createBoardHelpers, isMainModule } from './helpers.mjs'
import { transformPoint } from '../../src/labs/transformations.js'
import { board as rotationBoard } from '../../src/lessons/draaien-om-een-centrum.js'
import { board as pointBoard } from '../../src/lessons/puntspiegeling.js'

const lessons = [
  { id: 'draaien-om-een-centrum', board: rotationBoard, observation: /90°/ },
  { id: 'puntspiegeling', board: pointBoard, observation: /midden van AA′/ },
]
const labViewports = [[901, 600], [1024, 768], [1280, 720], [1920, 1080]]
const slideViewports = [[901, 600], [1280, 720], [1920, 1080]]

export async function run() {
  await runBrowser('stem-draaiingen', async context => {
    const { evaluate, command, waitFor, resize, open, hit, press, key, screenshot, overviewAfterPresentation, exceptions } = createBoardHelpers(context)
    const overview = () => hit('.toolbar .board-back')
    const settle = () => evaluate('document.fonts.ready.then(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))')
    const count = selector => evaluate(`document.querySelectorAll(${JSON.stringify(selector)}).length`)
    const text = selector => evaluate(`document.querySelector(${JSON.stringify(selector)})?.innerText.trim() ?? ''`)
    const svgText = selector => evaluate(`document.querySelector(${JSON.stringify(selector)})?.textContent.trim() ?? ''`)
    const coordinate = name => evaluate(`document.querySelector('.triangle-figure [data-vertex=${JSON.stringify(name)}]')?.dataset.coordinates`)
    const observation = () => text('.transformation-lab__observation')
    const feedback = () => text('.transformation-lab__feedback')
    const move = direction => hit(`[data-move="Arrow${direction}"]`)
    const reset = () => hit('[aria-label="Zet punt A terug"]')
    const choose = index => hit(`[data-prediction="${index}"]`)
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
        const relevant = 'h1, .ticket-question, .feedback-answer, .lab-prompt, .lab-step, .transformation-lab__question, .transformation-lab__choices button, .transformation-lab__feedback, .transformation-lab__controls button, .transformation-lab__observation, .stepnav button, .choices button, .triangle-figure, .paper-reading li, .paper-extra-tasks li'
        const navigationTop = slide ? Infinity : pane.querySelector('.stepnav')?.getBoundingClientRect().top ?? innerHeight
        for (const el of pane.querySelectorAll(relevant)) {
          if (!el.getClientRects().length || getComputedStyle(el).visibility === 'hidden') continue
          const box = el.getBoundingClientRect()
          if (box.left < -1 || box.right > width + 1) errors.push(el.className + ': ' + JSON.stringify({ left: box.left, right: box.right }))
          if (!paper && (box.top < top - 1 || box.bottom > Math.min(bounds.bottom, innerHeight) + 1)) {
            errors.push(el.className + ': ' + JSON.stringify({ top: box.top, bottom: box.bottom }))
          }
          if (!paper && el.matches('button') && (box.width < 44 || box.height < 44)) {
            errors.push('raakvlak te klein: ' + el.className + ' ' + JSON.stringify({ width: box.width, height: box.height }))
          }
          if (!slide && !paper && el.closest('.transformation-lab') && box.bottom > navigationTop + 1) errors.push('lab overlapt lesnavigatie: ' + el.className)
        }
        const svg = pane.querySelector('.triangle-figure svg')
        if (svg) {
          const svgBounds = svg.getBoundingClientRect()
          const labels = [...svg.querySelectorAll('text')]
          const boxes = labels.map(el => el.getBoundingClientRect())
          const vertices = [...svg.querySelectorAll('[data-vertex]')].map(el => el.getBoundingClientRect())
          for (const [i, a] of boxes.entries()) {
            if (a.left < svgBounds.left - 1 || a.right > svgBounds.right + 1 || a.top < svgBounds.top - 1 || a.bottom > svgBounds.bottom + 1) {
              errors.push('puntlabel afgeknipt: ' + labels[i].textContent)
            }
            if (boxes.slice(i + 1).some(b => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1)) {
              errors.push('puntlabels overlappen: ' + labels[i].textContent)
            }
            if (vertices.some(b => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 2 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 2)) {
              errors.push('puntlabel boven een hoekpunt: ' + labels[i].textContent)
            }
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
        const scroll = document.querySelector('.board-goals-scroll')
        const width = document.documentElement.clientWidth
        const errors = []
        const box = dialog.getBoundingClientRect()
        if (box.left < -1 || box.top < -1 || box.right > width + 1 || box.bottom > innerHeight + 1) errors.push('doelenvenster buiten beeld')
        if (document.documentElement.scrollWidth > width + 1) errors.push('horizontale overloop op de pagina')
        if (scroll.scrollWidth > scroll.clientWidth + 1) errors.push('horizontale overloop in de doelen')
        if (scroll.scrollHeight > scroll.clientHeight + 1) errors.push('doelen vragen scroll: ' + JSON.stringify({ client: scroll.clientHeight, content: scroll.scrollHeight }))
        if (document.querySelectorAll('.goal-card').length !== 3) errors.push('niet drie doelen')
        return errors
      })()`)
      assert.deepEqual(errors, [], label)
    }

    for (const lesson of lessons) {
      const url = `lessen/${lesson.id}/`
      const cards = lesson.board.phases.flatMap(phase => phase.cards)
      const recall = cards.find(card => card.kind === 'recall')
      const presentation = cards.find(card => card.kind === 'presentation')
      const labCard = cards.find(card => card.kind === 'lab')
      const lab = labCard.lab
      const paper = cards.find(card => card.kind === 'paper')
      const exit = cards.find(card => card.kind === 'exit')
      const startImage = transformPoint(lab.points[0], lab.rules[0])
      const movedPoint = [lab.points[0][0] + 1, lab.points[0][1]]
      const movedImage = transformPoint(movedPoint, lab.rules[0])
      const upPoint = [lab.points[0][0], lab.points[0][1] + 1]
      const upImage = transformPoint(upPoint, lab.rules[0])
      const exitImage = transformPoint(exit.visualization.points[0], exit.visualization.rule)

      await resize(1280, 720)
      await open(url)
      await waitFor(() => evaluate('!!document.querySelector("#abc-card-lab")'), `bord ${lesson.id}`)
      assert.equal(await text('.agenda h1'), lesson.board.title)
      assert.equal(await count('.agenda .tile'), 6)

      // A1: twee open vragen; de tweede heeft een figuur met de vorige transformatie.
      await hit('#abc-card-voorkennis')
      await waitFor(() => evaluate('!!document.querySelector(".activity-recall .ticket-question")'), 'instap')
      assert.equal(await text('.ticket-sequence'), 'Vraag 1 van 2')
      for (let i = 0; i < 2; i++) {
        assert.equal(await count('.feedback-answer'), 0, 'antwoord nog verborgen')
        if (i === 1) {
          assert.equal(await count('.activity-recall .triangle-figure'), 1, 'instapvraag met roosterfiguur')
          assert.equal(await coordinate('A'), '2,2')
          assert.equal(await coordinate('A′'), undefined, 'het beeld is nog verborgen')
        }
        await hit('[aria-label="Toon antwoord"]')
        await waitFor(() => evaluate('!!document.querySelector(".feedback-answer")'), 'antwoord zichtbaar')
        if (i === 0) await hit('[aria-label="Volgende vraag"]')
      }
      await hit('[aria-label="Vorige vraag"]')
      assert.equal(await count('.feedback-answer'), 1)
      await overview()
      await waitFor(() => evaluate('!!document.querySelector("#abc-card-uitleg")'), 'terug naar bord')

      // A2: elke dia, met de roosterfiguur van de draaiing of puntspiegeling.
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
        if (slide.layout === 'triangle-figure') {
          assert.equal(await count('.ppt-stage .triangle-figure'), 1, 'roosterfiguur: ' + slide.title)
          assert.equal(await coordinate('A′'), startImage.join(','), 'het beeld van A klopt op de dia')
          assert.equal(await svgText('.ppt-stage .triangle-figure__center text'), 'M', 'het centrum M staat op de figuur')
          for (const [w, h] of slideViewports) {
            await resize(w, h)
            await fit(`roosterdia ${slide.title} bij ${w}×${h}`, 'slide')
            if (w === 1920) await screenshot(`${lesson.id}-dia-${slideIndex}-1920`, true)
          }
        }
        if (slide.layout === 'equation-solver') {
          assert.equal(await count('.ppt-stage .solver-equation .katex-html'), slide.steps.length, 'uitgewerkte stappen: ' + slide.title)
        }
      }
      await hit('[aria-label="Presentatie"] [aria-label="Sluiten"]')
      await waitFor(() => evaluate('!!document.querySelector("#abc-card-lab")'), 'terug na presentatie')
      await overviewAfterPresentation(`${lesson.id}: terug na presentatie`)

      // B1: eerst voorspellen, daarna punt A bewegen en het beeld controleren.
      await resize(1280, 720)
      await hit('#abc-card-lab')
      await waitFor(() => evaluate('!!document.querySelector(".transformation-lab")'), `transformatiemlab ${lesson.id}`)
      await settle()
      assert.equal(await evaluate('!!document.querySelector(".triangle-figure__handle")'), false, 'de leerling voorspelt eerst')
      assert.equal(await evaluate('!!document.querySelector(".transformation-lab__controls")'), false, 'de bediening verschijnt na de voorspelling')
      assert.match(await text('.transformation-lab .lab-prompt'), /Voorspel/)
      assert.equal(await count('.transformation-lab__choices [data-prediction]'), 4)
      assert.equal(await count('.lab-step'), 1, 'één transformatie in deze les')
      assert.equal(await text('.lab-step'), lesson.id === 'draaien-om-een-centrum' ? 'Draai' : 'Punt')
      assert.equal(await coordinate('A'), lab.points[0].join(','))
      await choose(1)
      assert.equal(await feedback(), 'Niet juist. De lengte van AB blijft gelijk; de omloopzin blijft gelijk.')
      assert.equal(await evaluate('!!document.querySelector(".triangle-figure__handle")'), true, 'na de voorspelling mag de leerling punt A bewegen')
      assert.equal(await coordinate('A′'), startImage.join(','))
      assert.match(await observation(), lesson.observation)
      assert.equal(await svgText('.triangle-figure__center text'), 'M')
      const startObservation = await observation()
      await move('Right')
      assert.equal(await coordinate('A'), '4,2')
      assert.equal(await coordinate('A′'), movedImage.join(','))
      assert.notEqual(await observation(), startObservation, 'de waarneming volgt het verplaatste punt')
      const movedLength = Math.abs(lab.points[1][0] - movedPoint[0])
      const movedUnit = movedLength === 1 ? 'vakje' : 'vakjes'
      assert.match(await observation(), new RegExp(`AB en A′B′: ${movedLength} ${movedUnit}`), 'de lengte van AB klopt na het verschuiven')
      await reset()
      assert.equal(await coordinate('A'), lab.points[0].join(','))
      assert.equal(await coordinate('A′'), startImage.join(','))
      await evaluate(`document.querySelector('.lab-step').focus()`)
      await press('Tab', 9)
      assert.equal(await evaluate('document.activeElement?.className'), 'triangle-figure__handle', 'Tab gaat naar het beweegbare punt')
      await press('ArrowUp', 38)
      assert.equal(await coordinate('A'), '3,3')
      assert.equal(await coordinate('A′'), upImage.join(','))

      // Op elk formaat: voorspellen en testen passen binnen één viewport.
      await resize(1280, 720)
      await overview()
      await waitFor(() => evaluate('!!document.querySelector(".agenda h1")'), 'terug naar bord')
      for (const [w, h] of labViewports) {
        await resize(w, h)
        await hit('#abc-card-lab')
        await waitFor(() => evaluate('!!document.querySelector(".transformation-lab")'), `transformatiemlab ${w}×${h}`)
        await settle()
        await fit(`voorspelling ${lesson.id} ${w}×${h}`, 'lab')
        await choose(0)
        assert.equal(await feedback(), 'Juist! De lengte van AB blijft gelijk; de omloopzin blijft gelijk.')
        await fit(`testen ${lesson.id} ${w}×${h}`, 'lab')
        if (w === 1920) await screenshot(`${lesson.id}-lab-1920`, true)
        await move('Right')
        await fit(`verschoven ${lesson.id} ${w}×${h}`, 'lab')
        await overview()
        await waitFor(() => evaluate('!!document.querySelector(".agenda h1")'), 'terug naar bord na lab')
      }

      // B2: opgaven en facultatieve differentiatie.
      await resize(1280, 720)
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

      // C1: de figuur toont alleen het origineel; daarna foute en juiste keuze.
      for (const [w, h] of slideViewports) {
        await resize(w, h)
        await hit('#abc-card-exit')
        await waitFor(() => evaluate('!!document.querySelector(".activity-exit .choices")'), 'exitticket')
        assert.equal(await count('.exit-option'), 4)
        assert.equal(await coordinate('A'), exit.visualization.points[0].join(','))
        assert.equal(await coordinate('A′'), undefined, 'het beeld staat niet in het exitticket')
        assert.equal(exit.options[0], `(${exitImage.join('; ')})`, 'het juiste antwoord staat in de lesdata')
        assert.equal(await svgText('.triangle-figure__center text'), 'M')
        assert.equal(await count('.choice-correct'), 0)
        const wrong = (exit.answerIndex + 1) % 4
        await hit(`.choices li:nth-child(${wrong + 1}) .exit-option`)
        assert.equal(await count('.choice-incorrect'), 1)
        assert.equal(await count('.choice-correct'), 1)
        await hit(`.choices li:nth-child(${exit.answerIndex + 1}) .exit-option`)
        assert.equal(await count('.choice-incorrect'), 0)
        assert.equal(await count('.choice-correct'), 1)
        await fit(`exitticket ${lesson.id} bij ${w}×${h}`, 'ticket')
        if (w === 1920) await screenshot(`${lesson.id}-exit-1920`, true)
        await overview()
        await waitFor(() => evaluate('!!document.querySelector(".agenda h1")'), 'terug na exitticket')
      }

      // C2: drie doelen en focusherstel.
      for (const [w, h] of slideViewports) {
        await resize(w, h)
        await hit('#abc-card-terugblik')
        await waitFor(() => evaluate('!!document.querySelector(".board-goals-dialog:modal .goal-card")'), 'doelen')
        assert.equal(await count('.goal-card'), 3)
        await fitGoals(`doelen ${lesson.id} bij ${w}×${h}`)
        await press('Escape', 27)
        assert.equal(await evaluate('document.activeElement?.id'), 'abc-card-terugblik')
      }
    }
    assert.deepEqual(exceptions, [])
  })
}

if (isMainModule(import.meta.url)) await run()
