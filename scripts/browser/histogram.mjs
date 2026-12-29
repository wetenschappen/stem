import assert from 'node:assert/strict'
import { runBrowser } from '../lib/browser-harness.mjs'
import { createBoardHelpers, isMainModule } from './helpers.mjs'
import { board as histogramBoard } from '../../src/lessons/histogram-en-klassen.js'
import { board as boundaryBoard } from '../../src/lessons/metingen-op-een-klassengrens.js'
import { classFrequencies, classIndex } from '../../src/labs/histogram.js'

const lessons = [
  { id: 'histogram-en-klassen', board: histogramBoard, exitIndex: 0 },
  { id: 'metingen-op-een-klassengrens', board: boundaryBoard, exitIndex: 0 },
]
const slideViewports = [[901, 600], [1280, 720], [1920, 1080]]
const labViewports = [[901, 560], [1024, 768], [1280, 720], [1920, 1080]]

export async function run() {
  await runBrowser('stem-histogram', async context => {
    const { evaluate, waitFor, resize, open, hit, press, key, screenshot, overviewAfterPresentation, exceptions } = createBoardHelpers(context)
    const overview = () => hit('.toolbar .board-back')
    const settle = () => evaluate('document.fonts.ready.then(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))')
    const count = selector => evaluate(`document.querySelectorAll(${JSON.stringify(selector)}).length`)
    const text = selector => evaluate(`document.querySelector(${JSON.stringify(selector)})?.innerText.trim() ?? ''`)
    const attr = (selector, name) => evaluate(`document.querySelector(${JSON.stringify(selector)})?.getAttribute(${JSON.stringify(name)}) ?? null`)
    const input = '.histogram-lab__input'
    const feedback = () => text('.histogram-lab__feedback')
    const inputValue = () => evaluate(`document.querySelector(${JSON.stringify(input)})?.value ?? null`)
    const waitFocus = selector => waitFor(() => evaluate(`document.activeElement?.matches(${JSON.stringify(selector)})`), `focus op ${selector}`)
    const slideSettled = async () => {
      await settle()
      await waitFor(() => evaluate(`!document.querySelector('.ppt-stage .slide-enter-active, .ppt-stage .slide-leave-active, .ppt-stage .slide-back-enter-active, .ppt-stage .slide-back-leave-active')`), 'dia staat stil')
    }
    const readBars = selector => evaluate(`[...document.querySelectorAll(${JSON.stringify(selector)} + ' .histogram-figure__bar')].map(el => ({
      index: Number(el.dataset.classIndex), frequency: Number(el.dataset.frequency),
      lower: Number(el.dataset.lower), upper: Number(el.dataset.upper),
    }))`)
    async function expectBars(selector, classes, frequencies, label) {
      const bars = await readBars(selector)
      assert.deepEqual(bars.map(bar => bar.frequency), frequencies, label + ': frequenties')
      assert.deepEqual(bars.map(bar => [bar.lower, bar.upper]), classes.map(item => [item.lower, item.upper]), label + ': klassen')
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
        const relevant = 'h1, .ticket-question, .feedback-answer, .lab-prompt, .histogram-lab p, .histogram-lab label, .histogram-lab input, .histogram-lab button, .stepnav button, .choices button, .histogram-figure, .paper-reading li, .paper-extra-tasks li, .katex-html'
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
          if (!slide && !paper && el.closest('.histogram-lab') && box.bottom > navigationTop + 1) errors.push('lab overlapt lesnavigatie: ' + el.className)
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
        if (box.left < -1 || box.top < -1 || box.right > width + 1 || box.bottom > innerHeight + 1) errors.push('doelenvenster buiten beeld')
        if (document.documentElement.scrollWidth > width + 1) errors.push('horizontale overloop op de pagina')
        if (scroll.scrollWidth > scroll.clientWidth + 1) errors.push('horizontale overloop in de doelen')
        if (scroll.scrollHeight > scroll.clientHeight + 1) errors.push('doelen vragen scroll: ' + JSON.stringify({ client: scroll.clientHeight, content: scroll.scrollHeight }))
        if (document.querySelectorAll('.goal-card').length !== 3) errors.push('niet drie doelen')
        return errors
      })()`)
      assert.deepEqual(errors, [], label)
    }

    async function placeAll(lab) {
      for (let i = 0; i < lab.values.length; i++) {
        const index = classIndex(lab.classes, lab.values[i])
        assert.ok(index >= 0, `meting ${lab.values[i]} valt in een klasse`)
        await evaluate(`document.querySelector('.histogram-lab__class[data-class-index="${index}"]').click()`)
        await settle()
        assert.equal(await attr('.histogram-lab', 'data-placed'), String(i + 1), `meting ${i + 1} geplaatst`)
      }
    }

    async function submitQuestion(value) {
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
      const labCard = cards.find(card => card.kind === 'lab')
      const lab = labCard.lab
      const presentation = cards.find(card => card.kind === 'presentation')
      const paper = cards.find(card => card.kind === 'paper')
      const exit = cards.find(card => card.kind === 'exit')
      const frequencies = classFrequencies(lab.classes, lab.values)

      await resize(1280, 720)
      await open(url)
      await waitFor(() => evaluate('!!document.querySelector("#abc-card-lab")'), `bord ${lesson.id}`)
      assert.equal(await text('.agenda h1'), lesson.board.title)
      assert.equal(await count('.agenda .tile'), 6)

      // A1: twee open vragen; antwoorden pas na klik.
      await hit('#abc-card-aflezen')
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

      // A2: elke dia, met histogram en frequentietabel.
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
        if (slide.layout === 'histogram') {
          assert.equal(await count('.ppt-stage .histogram-figure'), 1, 'histogramdia: ' + slide.title)
          await expectBars('.ppt-stage', slide.figure.classes, slide.figure.frequencies, `histogramdia ${lesson.id}`)
          const classLabels = await evaluate(`[...document.querySelectorAll('.ppt-stage .histogram-figure__classes text')].map(el => el.textContent.trim())`)
          assert.equal(classLabels.length, slide.figure.classes.length, 'klasselabels')
          for (const [w, h] of slideViewports) {
            await resize(w, h)
            await fit(`histogramdia ${slide.title} bij ${w}×${h}`, 'slide')
            if (w === 1920) await screenshot(`${lesson.id}-histogramdia-1920`, true)
          }
        }
        if (slide.layout === 'value-table') {
          assert.equal(await count('.ppt-stage table tbody td'), slide.rows.length + 1, 'frequentietabel: klassen en frequenties')
        }
        if (slide.layout === 'equation-solver') {
          assert.equal(await count('.ppt-stage .solver-equation .katex-html'), slide.steps.length, 'stappen: ' + slide.title)
        }
      }
      await hit('[aria-label="Presentatie"] [aria-label="Sluiten"]')
      await waitFor(() => evaluate('!!document.querySelector("#abc-card-lab")'), 'terug na presentatie')
      await overviewAfterPresentation(`${lesson.id}: terug na presentatie`)

      // B1: metingen groeperen, grensfeedback, vragen na het histogram.
      await resize(1280, 720)
      await hit('#abc-card-lab')
      await waitFor(() => evaluate('!!document.querySelector(".histogram-lab")'), `histogramlab ${lesson.id}`)
      await settle()
      assert.equal(await attr('.histogram-lab', 'data-phase'), 'assign')
      assert.equal(await attr('.histogram-lab', 'data-placed'), '0')
      assert.equal(await text('.histogram-lab__progress'), `0 van ${lab.values.length} metingen gegroepeerd`)
      assert.match(await text('.histogram-lab__value'), new RegExp(`Meting 1 van ${lab.values.length}.*${lab.values[0]}`))
      assert.equal(await text('.activity-lab .lab-title'), labCard.heading)
      await expectBars('.histogram-lab', lab.classes, lab.classes.map(() => 0), 'beginstand')

      // Foute klasse: de teller blijft 0 en het histogram verandert niet.
      const firstIndex = classIndex(lab.classes, lab.values[0])
      const wrongIndex = (firstIndex + 1) % lab.classes.length
      await hit(`.histogram-lab__class[data-class-index="${wrongIndex}"]`)
      await settle()
      assert.match(await feedback(), /Nog niet\./)
      assert.equal(await attr('.histogram-lab', 'data-placed'), '0')
      await expectBars('.histogram-lab', lab.classes, lab.classes.map(() => 0), 'na foute klasse')
      assert.equal(await count(`.histogram-lab__class--incorrect[data-class-index="${wrongIndex}"]`), 1)
      // Een meting exact op de klassengrens krijgt een grensgerichte uitleg.
      let boundaryTried = false
      for (let i = 0; i < lab.values.length; i++) {
        const value = lab.values[i]
        const correctIndex = classIndex(lab.classes, value)
        const boundary = i > 0 && correctIndex > 0 && value === lab.classes[correctIndex].lower
        if (boundary) {
          await hit(`.histogram-lab__class[data-class-index="${correctIndex - 1}"]`)
          await settle()
          assert.match(await feedback(), /Nog niet\./)
          assert.ok((await feedback()).includes(`${value} is de bovengrens van [${lab.classes[correctIndex - 1].lower}, ${lab.classes[correctIndex - 1].upper}[`),
            'grensfeedback voor ' + value)
          assert.equal(await attr('.histogram-lab', 'data-placed'), String(i), 'foute grenskeuze telt niet mee')
          boundaryTried = true
        }
        await hit(`.histogram-lab__class[data-class-index="${correctIndex}"]`)
        await settle()
        if (i < lab.values.length - 1) assert.match(await feedback(), /Juist:/)
        assert.equal(await attr('.histogram-lab', 'data-placed'), String(i + 1))
        await expectBars('.histogram-lab', lab.classes, classFrequencies(lab.classes, lab.values.slice(0, i + 1)), `na meting ${i + 1}`)
      }
      assert.ok(boundaryTried, 'de labreeks bevat een meting op een klassengrens')
      assert.equal(await attr('.histogram-lab', 'data-phase'), 'question')
      assert.equal(await text('.histogram-lab__progress'), `${lab.values.length} van ${lab.values.length} metingen gegroepeerd`)
      await expectBars('.histogram-lab', lab.classes, frequencies, 'volledig histogram')

      // Vragen bij het histogram: leeg, fout met hint, juist met uitleg.
      for (let q = 0; q < lab.questions.length; q++) {
        const question = lab.questions[q]
        assert.match(await text('.histogram-lab__question'), new RegExp(`Vraag ${q + 1} van ${lab.questions.length}`))
        assert.equal(await count('.histogram-lab__next'), 0)
        await submitQuestion('')
        assert.match(await feedback(), /Typ een getal/)
        await submitQuestion('x')
        assert.match(await feedback(), /geheel getal/)
        assert.equal(await inputValue(), 'x')
        await submitQuestion(String(question.answer + 1))
        assert.match(await feedback(), /Nog niet\./)
        assert.ok(await count('.histogram-lab__hint'), 'foute vraag geeft een hint')
        assert.equal(await inputValue(), String(question.answer + 1), 'fout antwoord blijft staan')
        await submitQuestion(String(question.answer))
        assert.match(await feedback(), /Juist!/)
        assert.ok(await count('.histogram-lab__explanation'), 'juiste vraag geeft uitleg')
        await waitFocus('.histogram-lab__next')
        assert.equal(await text('.histogram-lab__next'), q === lab.questions.length - 1 ? 'Afronden' : 'Volgende vraag')
        await hit('.histogram-lab__next')
        await settle()
      }
      assert.equal(await attr('.histogram-lab', 'data-phase'), 'done')
      assert.match(await text('.histogram-lab__done'), /alle 12 metingen gegroepeerd/)
      await fit('lab eindstand', 'lab')
      await hit('.histogram-lab__restart')
      await settle()
      assert.equal(await attr('.histogram-lab', 'data-phase'), 'assign')
      assert.equal(await attr('.histogram-lab', 'data-placed'), '0')
      await overview()
      await waitFor(() => evaluate('!!document.querySelector(".agenda h1")'), 'terug naar bord na lab')

      // Op elk ondersteund formaat: beginstand, grenskeuze en vraag met feedback.
      for (const [w, h] of labViewports) {
        await resize(w, h)
        await hit('#abc-card-lab')
        await waitFor(() => evaluate('!!document.querySelector(".histogram-lab")'), `histogramlab ${w}×${h}`)
        await settle()
        await fit(`histogramlab begin ${lesson.id} ${w}×${h}`, 'lab')
        if (w === 1920) await screenshot(`${lesson.id}-lab-begin-1920`, true)
        const bad = (classIndex(lab.classes, lab.values[0]) + 1) % lab.classes.length
        await hit(`.histogram-lab__class[data-class-index="${bad}"]`)
        await settle()
        await fit(`histogramlab fout ${lesson.id} ${w}×${h}`, 'lab')
        await placeAll(lab)
        await fit(`histogramlab vragen ${lesson.id} ${w}×${h}`, 'lab')
        await submitQuestion(String(lab.questions[0].answer))
        assert.match(await feedback(), /Juist!/)
        await fit(`histogramlab juist ${lesson.id} ${w}×${h}`, 'lab')
        if (w === 1920) await screenshot(`${lesson.id}-lab-vraag-juist-1920`, true)
        await overview()
        await waitFor(() => evaluate('!!document.querySelector(".agenda h1")'), 'terug naar bord na formaat')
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

      // C1: histogramfiguur, vier opties, foute en juiste keuze.
      for (const [w, h] of slideViewports) {
        await resize(w, h)
        await hit('#abc-card-exit')
        await waitFor(() => evaluate('!!document.querySelector(".activity-exit .choices")'), 'exitticket')
        assert.equal(await count('.exit-option'), 4)
        await expectBars('.activity-exit', exit.visualization.classes, exit.visualization.frequencies, `exitticket ${lesson.id}`)
        assert.equal(await count('.choice-correct'), 0)
        const wrong = (lesson.exitIndex + 1) % 4
        await hit(`.choices li:nth-child(${wrong + 1}) .exit-option`)
        assert.equal(await count('.choice-incorrect'), 1)
        assert.equal(await count('.choice-correct'), 1)
        await hit(`.choices li:nth-child(${lesson.exitIndex + 1}) .exit-option`)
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
