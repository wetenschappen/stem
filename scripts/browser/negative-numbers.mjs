import assert from 'node:assert/strict'
import { runBrowser } from '../lib/browser-harness.mjs'
import { createBoardHelpers, isMainModule } from './helpers.mjs'

const path = 'lessen/rekenen-met-negatieve-getallen/'
const viewports = [[901, 600], [1024, 768], [1280, 720], [1920, 1080]]

export async function run() {
  await runBrowser('stem-negatieve-getallen', async context => {
    const { evaluate, waitFor, resize, open, hit, press, key, exceptions } = createBoardHelpers(context)
    const intro = '#abc-card-aflezen'
    const lab = '#abc-card-lab'
    const overview = () => hit('.toolbar .board-back')
    const settle = () => evaluate('document.fonts.ready.then(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))')
    const count = selector => evaluate(`document.querySelectorAll(${JSON.stringify(selector)}).length`)
    const text = selector => evaluate(`document.querySelector(${JSON.stringify(selector)})?.innerText.trim() ?? ''`)
    const input = '.arithmetic-lab__input'
    const status = () => text('.arithmetic-lab__feedback')
    const progress = key => text(`.arithmetic-lab__progress [data-progress="${key}"]`)
    const labTitle = () => text('.lab-title')

    async function typeAnswer(value) {
      await evaluate(`(() => {
        const field = document.querySelector(${JSON.stringify(input)})
        field.focus()
        field.value = ${JSON.stringify(value)}
        field.dispatchEvent(new Event('input', { bubbles: true }))
      })()`)
    }
    async function submit(value) {
      await typeAnswer(value)
      await press('Enter', 13)
      await settle()
    }
    async function fit(label, mode = 'ticket') {
      await settle()
      const errors = await evaluate(`(() => {
        const mode = ${JSON.stringify(mode)}
        const slide = mode === 'slide'
        const lab = mode === 'lab'
        const pane = document.querySelector(slide ? '.ppt-stage .slide-copy' : '.activity-sheet')
        const bounds = pane.getBoundingClientRect()
        const width = document.documentElement.clientWidth
        const top = slide ? bounds.top : document.querySelector('.toolbar').getBoundingClientRect().bottom
        const errors = []
        if (pane.scrollWidth > pane.clientWidth + 1 || document.documentElement.scrollWidth > width + 1) errors.push('horizontale overloop')
        if (slide && pane.scrollHeight > pane.clientHeight + 1) errors.push('dia te hoog')
        if (pane.querySelector('.guided-math-error')) errors.push('formule kon niet gerenderd worden')
        const relevant = 'h1, .feedback-answer, .arithmetic-lab p, .arithmetic-lab input, .arithmetic-lab button, .stepnav button, .choices button, .arithmetic-figure, .paper-reading li, .paper-extra-tasks li, .katex-html'
        const navigationTop = lab ? pane.querySelector('.stepnav').getBoundingClientRect().top : Infinity
        for (const el of pane.querySelectorAll(relevant)) {
          if (!el.getClientRects().length || getComputedStyle(el).visibility === 'hidden') continue
          const box = el.getBoundingClientRect()
          if (box.left < -1 || box.right > width + 1 || ((lab || slide) && (box.top < top - 1 || box.bottom > Math.min(bounds.bottom, innerHeight) + 1))) errors.push(el.className + ': ' + JSON.stringify(box))
          if (lab && el.matches('button, input') && (box.width < 44 || box.height < 44)) errors.push('raakvlak te klein: ' + el.className + ' ' + JSON.stringify(box))
          if (lab && el.closest('.arithmetic-lab') && box.bottom > navigationTop + 1) errors.push('lab overlapt lesnavigatie: ' + el.className)
        }
        return errors
      })()`)
      assert.deepEqual(errors, [], label)
    }

    await resize(1280, 720)
    await open(path)
    await waitFor(() => evaluate('!!document.querySelector("#abc-card-lab")'), 'rekenbord')
    assert.equal(await text('.agenda h1'), 'Hoe reken je correct met negatieve getallen?')
    assert.equal(await count('.agenda .tile'), 6)

    // A1: open vragen, het antwoord blijft verborgen tot onthulling.
    await hit(intro)
    assert.equal(await count('.arithmetic-figure'), 1)
    assert.equal(await text('.ticket-sequence'), 'Vraag 1 van 2')
    assert.equal(await count('.feedback-answer'), 0)
    assert.match(await evaluate('document.querySelector(".arithmetic-figure annotation")?.textContent ?? ""'), /-7\s*\+\s*4/)
    await hit('[aria-label="Toon antwoord"]')
    assert.match(await text('.feedback-answer'), /−3|3/)
    await hit('[aria-label="Volgende vraag"]')
    assert.equal(await count('.arithmetic-figure'), 0)
    assert.match(await text('.ticket-question'), /6\s*\+\s*\(−9\)|6\s*\+\s*\(-9\)/)
    assert.equal(await count('.feedback-answer'), 0)
    await hit('[aria-label="Vorige vraag"]')
    assert.equal(await count('.arithmetic-figure'), 1)
    assert.equal(await count('.feedback-answer'), 1)
    await overview()

    // A2: de lesdoorloop bevat een uitgewerkt voorbeeld voor rekenregels en volgorde.
    await hit('#abc-card-uitleg')
    await waitFor(() => evaluate('!!document.querySelector(".ppt-stage .discipline-column")'), 'Afspraken')
    const slideTitle = () => evaluate(`document.querySelector('.ppt-stage h2, .ppt-stage h3')?.textContent ?? ''`)
    const settleSlide = async () => {
      await settle()
      await waitFor(() => evaluate('!document.querySelector(".ppt-stage .slide-enter-active, .ppt-stage .slide-leave-active")'), 'dia staat stil')
    }
    async function goToSlide(title) {
      for (let attempt = 0; attempt < 60; attempt++) {
        await settleSlide()
        if (await slideTitle() === title) return
        await key('ArrowRight')
      }
      assert.fail(`dia ontbreekt: ${title}`)
    }
    await goToSlide('Rekenen met negatieve getallen')
    assert.match(await text('.ppt-stage'), /Eerst de tekens, dan de bewerkingen\./)
    await goToSlide('Kouder worden')
    assert.match(await text('.ppt-stage'), /−3 °C/)
    assert.doesNotMatch(await text('.ppt-stage'), /−8 °C/)
    await key('ArrowRight')
    await settleSlide()
    assert.match(await text('.ppt-stage'), /−8 °C/)
    await goToSlide('Twee tekens na elkaar')
    for (let step = 0; step < 4; step++) {
      await key('ArrowRight')
      await settleSlide()
    }
    assert.match(await text('.ppt-stage'), /\+ \(−4\) is hetzelfde als − 4/)
    assert.match(await text('.ppt-stage'), /twee verschillende tekens geven −/)
    await goToSlide('Reken de voorbeelden na')
    for (let step = 0; step < 3; step++) {
      await key('ArrowRight')
      await settleSlide()
    }
    assert.equal(await count('.ppt-stage .solver-rows li'), 4, 'vier uitgewerkte voorbeelden')
    assert.match(await text('.ppt-stage .solver-rows'), /Negatief × negatief = positief: 4 · 3 = 12/)
    for (const [w, h] of [[901, 600], [1280, 720], [1920, 1080]]) {
      await resize(w, h)
      await fit(`voorbeelden bij ${w}×${h}`, 'slide')
    }
    await goToSlide('Volgorde van bewerkingen')
    for (let step = 0; step < 3; step++) {
      await key('ArrowRight')
      await settleSlide()
    }
    assert.equal(await count('.ppt-stage .solver-rows li'), 4, 'vier stappen volgorde')
    assert.match(await text('.ppt-stage .solver-rows'), /Eerst de deling/)
    for (const [w, h] of [[901, 600], [1280, 720], [1920, 1080]]) {
      await resize(w, h)
      await fit(`volgorde bij ${w}×${h}`, 'slide')
    }
    await goToSlide('Controleer je antwoord')
    for (let step = 0; step < 3; step++) {
      await key('ArrowRight')
      await settleSlide()
    }
    assert.match(await text('.ppt-stage'), /absolute waarden/)
    assert.equal(await count('.ppt-stage .guided-math-error'), 0)
    await hit('[aria-label="Presentatie"] [aria-label="Sluiten"]')
    await waitFor(() => evaluate('!!document.querySelector("#abc-card-lab")'), 'terug na presentatie')

    // B1: getypte invoer wordt exact beoordeeld; een fout antwoord blijft staan met hint.
    await resize(1280, 720)
    await hit(lab)
    await waitFor(() => evaluate('!!document.querySelector(".arithmetic-lab")'), 'rekenlab')
    assert.equal(await progress('problem'), 'Opgave 1 van 3')
    assert.equal(await progress('step'), 'Stap 1 van 2')
    assert.equal(await labTitle(), 'Bereken de uitdrukking.')
    assert.match(await evaluate('document.querySelector(".arithmetic-lab__expression annotation")?.textContent ?? ""'), /-8\s*\+\s*\(-2\)\s*\\cdot\s*3/)
    await submit('')
    assert.match(await status(), /Typ een getal of een uitdrukking\./)
    assert.equal(await count('.arithmetic-lab__next'), 0)
    await submit('x')
    assert.match(await status(), /Onbekend teken "x"\./)
    assert.equal(await count('.arithmetic-lab__next'), 0)
    await submit('6')
    assert.match(await status(), /Niet juist\./)
    assert.match(await status(), /Negatief × positief = negatief/)
    assert.equal(await evaluate(`document.querySelector('.arithmetic-lab__input').value`), '6', 'een fout antwoord blijft staan')
    assert.equal(await evaluate(`document.querySelector('.arithmetic-lab__input').getAttribute('aria-invalid')`), 'true')
    assert.equal(await count('.arithmetic-lab__next'), 0)
    await submit('-6')
    assert.match(await status(), /Juist!/)
    assert.match(await status(), /\(-2\) · 3 = -6\./)
    assert.equal(await count('.arithmetic-lab__next'), 1)
    assert.equal(await text('.arithmetic-lab__next'), 'Volgende stap')
    assert.equal(await evaluate(`document.querySelector('.arithmetic-lab__input').readOnly`), true)
    assert.ok(await evaluate(`document.activeElement.matches('.arithmetic-lab__next')`))
    await hit('.arithmetic-lab__next')
    assert.equal(await progress('step'), 'Stap 2 van 2')
    assert.equal(await evaluate(`document.querySelector('.arithmetic-lab__input').value`), '')
    assert.equal(await status(), '')
    await submit('-14')
    assert.match(await status(), /Juist!/)
    assert.equal(await text('.arithmetic-lab__next'), 'Volgende opgave')
    await hit('.arithmetic-lab__next')
    assert.equal(await progress('problem'), 'Opgave 2 van 3')
    assert.equal(await progress('step'), 'Stap 1 van 2')
    assert.match(await evaluate('document.querySelector(".arithmetic-lab__expression annotation")?.textContent ?? ""'), /\\frac\{-24\}\{-4\}/)
    await submit('6')
    assert.match(await status(), /Juist!/)
    await hit('.arithmetic-lab__next')
    await submit('11')
    assert.match(await status(), /Juist!/)
    await hit('.arithmetic-lab__next')
    assert.equal(await progress('problem'), 'Opgave 3 van 3')
    await submit('4')
    await hit('.arithmetic-lab__next')
    await submit('-12')
    assert.match(await status(), /Juist!/)
    assert.equal(await text('.arithmetic-lab__next'), 'Opnieuw')
    assert.equal(await text('.arithmetic-lab__summary'), 'Je hebt alle 3 opgaven (6 stappen) afgerond.')
    await hit('.arithmetic-lab__next')
    assert.equal(await progress('problem'), 'Opgave 1 van 3')
    assert.equal(await progress('step'), 'Stap 1 van 2')
    assert.equal(await status(), '')
    await overview()

    // B1 op elk ondersteund desktopformaat: begin, foute invoer met hint en juiste invoer.
    for (const [w, h] of viewports) {
      await resize(w, h)
      await hit(lab)
      await waitFor(() => evaluate('!!document.querySelector(".arithmetic-lab")'), `rekenlab ${w}×${h}`)
      await fit(`rekenlab begin ${w}×${h}`, 'lab')
      await submit('6')
      assert.match(await status(), /Niet juist\./)
      await fit(`rekenlab fout ${w}×${h}`, 'lab')
      await submit('-6')
      assert.match(await status(), /Juist!/)
      await fit(`rekenlab juist ${w}×${h}`, 'lab')
      await overview()
    }

    // B2: alle verplichte opdrachten en de extra differentiatie.
    await resize(1280, 720)
    await hit('#abc-card-schrift')
    await waitFor(() => evaluate('!!document.querySelector(".activity-paper .tasks")'), 'oefeningen')
    assert.equal(await count('.paper-reading > .tasks li'), 6)
    const paperFormulas = await evaluate(`[...document.querySelectorAll('.paper-reading > .tasks .katex annotation')].map(node => node.textContent.replace(/\\s+/g, ''))`)
    assert.ok(paperFormulas.includes('-8+3'), JSON.stringify(paperFormulas))
    assert.ok(paperFormulas.includes('-10+4\\cdot(-3)'), JSON.stringify(paperFormulas))
    const visibleExtra = () => evaluate(`[...document.querySelectorAll('.paper-extra-tasks li')].filter(el => el.getClientRects().length).length`)
    assert.equal(await visibleExtra(), 0)
    await hit('.paper-extra-toggle')
    assert.equal(await visibleExtra(), 1)
    assert.match(await text('.paper-extra-tasks'), /−24|-24/)
    for (const [w, h] of viewports) {
      await resize(w, h)
      await fit(`oefeningen ${w}×${h}`)
    }
    await overview()

    // C1: vier keuzes, foute keuze rood en juiste keuze groen; de figuur blijft staan.
    for (const [w, h] of viewports) {
      await resize(w, h)
      await hit('#abc-card-exit')
      await waitFor(() => evaluate('!!document.querySelector(".activity-exit .choices")'), `exitticket ${w}×${h}`)
      assert.equal(await count('.arithmetic-figure'), 1)
      assert.match(await evaluate('document.querySelector(".arithmetic-figure annotation")?.textContent ?? ""'), /-5\s*-\s*\(-8\)/)
      assert.equal(await count('.exit-option'), 4)
      assert.equal(await count('.choice-correct'), 0)
      await hit('.choices li:first-child .exit-option')
      assert.match(await text('.choice-incorrect'), /13/)
      assert.match(await text('.choice-correct'), /3/)
      await fit(`exitticket selectie ${w}×${h}`)
      await hit('.choices li:nth-child(3) .exit-option')
      assert.equal(await count('.choice-incorrect'), 0)
      assert.equal(await count('.choice-correct'), 1)
      await overview()
    }

    // C2: doelen passen op desktop en focus keert terug.
    for (const [w, h] of [[901, 600], [1280, 720]]) {
      await resize(w, h)
      await hit('#abc-card-terugblik')
      await waitFor(() => evaluate('!!document.querySelector(".board-goals-dialog:modal .goal-card")'), 'doelen')
      assert.equal(await count('.goal-card'), 3)
      assert.ok(await evaluate(`(() => {
        const pane = document.querySelector('.board-goals-scroll')
        return pane.scrollHeight <= pane.clientHeight + 1
      })()`), `doelen passen op ${w}×${h}`)
      await press('Escape', 27)
      assert.equal(await evaluate('document.activeElement?.id'), 'abc-card-terugblik')
    }
    assert.deepEqual(exceptions, [])
  })
}

if (isMainModule(import.meta.url)) await run()
