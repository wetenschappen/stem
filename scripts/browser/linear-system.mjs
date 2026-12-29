import assert from 'node:assert/strict'
import { runBrowser } from '../lib/browser-harness.mjs'
import { createBoardHelpers, isMainModule } from './helpers.mjs'

const path = 'lessen/stelsels-van-vergelijkingen/'
const viewports = [[901, 600], [1024, 768], [1280, 720], [1920, 1080]]

export async function run() {
  await runBrowser('stem-stelsels', async context => {
    const { evaluate, waitFor, click, resize, open, hit, press, key, exceptions } = createBoardHelpers(context)
    const intro = '#abc-card-aflezen'
    const lab = '#abc-card-lab'
    const overview = () => hit('.toolbar .board-back')
    const settle = () => evaluate('document.fonts.ready.then(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))')
    const sliderValue = () => evaluate(`Number(document.querySelector('.linear-system-lab input').value)`)
    const formulas = () => evaluate(`[...document.querySelectorAll('.linear-system-lab__formula annotation')].map(node => node.textContent)`)
    const status = () => evaluate(`document.querySelector('.linear-system-lab__status').innerText`)
    const count = selector => evaluate(`document.querySelectorAll(${JSON.stringify(selector)}).length`)
    const curvePaths = () => evaluate(`[...document.querySelectorAll('.linear-system-figure .coordinate-plane__curve:not(.coordinate-plane__curve--dashed)')].map(node => node.getAttribute('d'))`)
    const dashedPaths = () => evaluate(`[...document.querySelectorAll('.linear-system-figure .coordinate-plane__curve--dashed')].map(node => node.getAttribute('d'))`)
    const intersection = () => evaluate(`(() => {
      const p = document.querySelector('.linear-system-figure circle');
      if (!p) return null;
      const r = p.getBoundingClientRect();
      return [r.x + r.width / 2, r.y + r.height / 2];
    })()`)
    const legendItems = () => evaluate(`[...document.querySelectorAll('.linear-system-figure__item')].map(node => node.querySelector('annotation')?.textContent ?? node.innerText.trim())`)
    const graphDescription = () => evaluate(`document.querySelector('.linear-system-figure .coordinate-plane').getAttribute('aria-label')`)
    const choose = index => hit(`[data-prediction="${index}"]`)
    const slider = '.linear-system-lab input[type=range]'
    const focusSlider = () => evaluate(`document.querySelector(${JSON.stringify(slider)}).focus()`)
    const nextEnabled = () => evaluate(`document.querySelector('.linear-system-lab__next')?.getAttribute('aria-disabled') === 'false'`)

    async function fit(label, mode = 'ticket', span = [12.5, 9.5]) {
      await settle()
      const errors = await evaluate(`(() => {
        const mode = ${JSON.stringify(mode)};
        const slide = mode === 'slide';
        const lab = mode === 'lab';
        const span = ${JSON.stringify(span)};
        const pane = document.querySelector(slide ? '.ppt-stage .slide-copy' : '.activity-sheet');
        const bounds = pane.getBoundingClientRect();
        const top = slide ? bounds.top : document.querySelector('.toolbar').getBoundingClientRect().bottom;
        const width = document.documentElement.clientWidth;
        const errors = [];
        if (pane.scrollWidth > pane.clientWidth + 1 || document.documentElement.scrollWidth > width + 1) errors.push('horizontale overloop');
        if (slide && pane.scrollHeight > pane.clientHeight + 1) errors.push('dia te hoog');
        if (lab && (bounds.bottom > innerHeight + 1 || pane.scrollHeight > pane.clientHeight + 1)) errors.push('lab te hoog: ' + JSON.stringify(bounds));
        if (pane.querySelector('.guided-math-error')) errors.push('formule kon niet gerenderd worden');
        const relevant = 'h1, .feedback-answer, .linear-system-lab p, .linear-system-lab button, .linear-system-lab input, .stepnav button, .choices button, .linear-system-slide p, .linear-system-figure, .linear-system-figure__legend, .paper-reading li, .paper-extra-tasks li, .katex-html';
        const navigationTop = lab ? pane.querySelector('.stepnav').getBoundingClientRect().top : Infinity;
        for (const el of pane.querySelectorAll(relevant)) {
          if (!el.getClientRects().length || getComputedStyle(el).visibility === 'hidden') continue;
          const box = el.getBoundingClientRect();
          if (box.left < -1 || box.right > width + 1 || ((lab || slide) && (box.top < top - 1 || box.bottom > Math.min(bounds.bottom, innerHeight) + 1))) errors.push(el.className + ': ' + JSON.stringify(box));
          if (lab && el.matches('button, input') && (box.width < 44 || box.height < 44)) errors.push('raakvlak te klein: ' + el.className + ' ' + JSON.stringify(box));
          if (lab && el.closest('.linear-system-lab') && box.bottom > navigationTop + 1) errors.push('lab overlapt lesnavigatie: ' + el.className);
        }
        const svg = pane.querySelector('.linear-system-figure .coordinate-plane');
        if (svg) {
          const frame = svg.getBoundingClientRect();
          const matrix = svg.getScreenCTM();
          const [,, viewWidth, viewHeight] = [...svg.getAttribute('viewBox').split(' ').map(Number)];
          // Alle figuren gebruiken gelijke schalen: de verhouding van de asbereiken.
          if (Math.abs(matrix.a * viewWidth / span[0] - matrix.d * viewHeight / span[1]) > .05) errors.push('ongelijke eenheidsschaal');
          const texts = [...svg.querySelectorAll('text')].filter(el => el.getClientRects().length && getComputedStyle(el).display !== 'none');
          const boxes = texts.map(el => el.getBoundingClientRect());
          for (const [i, a] of boxes.entries()) {
            if (a.left < frame.left - 1 || a.right > frame.right + 1 || a.top < frame.top - 1 || a.bottom > frame.bottom + 1) errors.push('afgesneden grafieklabel: ' + texts[i].textContent + ': ' + JSON.stringify(a));
            const other = boxes.findIndex((b, j) => j > i && Math.min(a.right, b.right) - Math.max(a.left, b.left) > 2 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 2);
            if (other !== -1) errors.push('overlap grafieklabels: ' + texts[i].textContent + ' en ' + texts[other].textContent);
          }
        }
        return errors;
      })()`)
      assert.deepEqual(errors, [], label)
    }

    // De figuren op het bord hebben andere asbereiken (12,5 bij 9,5 of 9,5 bij 9,5).
    async function fitPlaneSpan(label, span) {
      const errors = await evaluate(`(() => {
        const svg = document.querySelector('.activity-sheet .linear-system-figure .coordinate-plane');
        if (!svg) return ['figuur ontbreekt'];
        const matrix = svg.getScreenCTM();
        const [,, viewWidth, viewHeight] = [...svg.getAttribute('viewBox').split(' ').map(Number)];
        const scaleX = matrix.a * viewWidth / ${span[0]};
        const scaleY = matrix.d * viewHeight / ${span[1]};
        return Math.abs(scaleX - scaleY) > .05 ? ['ongelijke eenheidsschaal: ' + scaleX + ' vs ' + scaleY] : [];
      })()`)
      assert.deepEqual(errors, [], label)
    }

    await resize(1280, 720)
    await open(path)
    await waitFor(() => evaluate('!!document.querySelector("#abc-card-lab")'), 'stelsels-lesbord')
    await hit(intro)
    assert.equal(await count('.linear-system-figure .coordinate-plane__curve'), 2)
    assert.equal(await count('.linear-system-figure circle'), 1)
    assert.equal(await count('.linear-system-figure .coordinate-plane__curve-label'), 2)
    assert.deepEqual(await legendItems(), ['f(x) = x + 1', 'g(x) = -x + 5'])
    assert.equal(await graphDescription(), 'Grafiek van f(x) = x + 1 en g(x) = −x + 5. P is het snijpunt.')
    assert.equal(await count('.feedback-answer'), 0)
    await hit('[aria-label="Toon antwoord"]')
    assert.match(await evaluate('document.querySelector(".feedback-answer").innerText'), /P\(2; 3\)/)
    for (const [w, h] of viewports) {
      await resize(w, h)
      await fit(`instap antwoord ${w}×${h}`)
    }
    await hit('[aria-label="Volgende vraag"]')
    assert.equal(await count('.linear-system-figure'), 0)
    assert.equal(await count('.linear-system-figure .coordinate-plane__curve-label'), 0)
    for (const [w, h] of viewports) {
      await resize(w, h)
      await fit(`instap vraag 2 ${w}×${h}`)
    }
    await hit('[aria-label="Vorige vraag"]')
    assert.equal(await count('.linear-system-figure'), 1)
    await overview()

    await hit('#abc-card-uitleg')
    await waitFor(() => evaluate('!!document.querySelector(".ppt-stage .discipline-column")'), 'Afspraken')
    await key('ArrowRight')
    await key('ArrowRight')
    for (const title of ['Het snijpunt is de oplossing', 'Evenwijdig: geen snijpunt']) {
      await waitFor(() => evaluate(`document.querySelector('.ppt-stage h3')?.textContent === ${JSON.stringify(title)}`), title)
      await waitFor(() => evaluate(`!document.querySelector('.ppt-stage .slide-enter-active, .ppt-stage .slide-leave-active')`), 'dia staat stil')
      assert.equal(await count('.ppt-stage .linear-system-figure .coordinate-plane__curve'), 2)
      const parallel = title.includes('Evenwijdig')
      assert.equal(await count('.ppt-stage .linear-system-figure circle'), parallel ? 0 : 1)
      assert.equal(await count('.ppt-stage .linear-system-figure__item'), parallel ? 2 : 3)
      for (const [w, h] of viewports) {
        await resize(w, h)
        await fit(`${title} bij ${w}×${h}`, 'slide')
      }
      if (!parallel) await key('ArrowRight')
    }
    await key('ArrowRight')
    await waitFor(() => evaluate(`document.querySelector('.ppt-stage h3')?.textContent === 'Zo controleer je een oplossing'`), 'stappendix')
    for (let step = 0; step < 5; step++) await key('ArrowRight')
    for (const [title, answer] of [['Los op door substitutie', '(2; 3)'], ['Los op door combinatie', '(3; 2)']]) {
      await waitFor(() => evaluate(`document.querySelector('.ppt-stage h3')?.textContent === ${JSON.stringify(title)}`), title)
      await waitFor(() => evaluate(`!document.querySelector('.ppt-stage .slide-enter-active, .ppt-stage .slide-leave-active')`), 'dia staat stil')
      assert.equal(await count('.ppt-stage .solver-rows li'), 1)
      for (let step = 0; step < 3; step++) await key('ArrowRight')
      assert.equal(await count('.ppt-stage .solver-rows li'), 4)
      assert.ok(await evaluate(`document.querySelector('.ppt-stage .solver-rows li:last-child').innerText.includes(${JSON.stringify(answer)})`))
      for (const [w, h] of viewports) {
        await resize(w, h)
        await fit(`${title} bij ${w}×${h}`, 'slide')
      }
      if (title.endsWith('substitutie')) await key('ArrowRight')
    }
    await hit('[aria-label="Presentatie"] [aria-label="Sluiten"]')
    await waitFor(() => evaluate('!!document.querySelector("#abc-card-lab")'), 'terug na presentatie')

    for (const [w, h] of viewports) {
      await resize(w, h)
      await hit(lab)
      assert.equal(await count(slider), 0, 'eerst voorspellen, dan testen')
      assert.deepEqual(await formulas(), ['f(x) = x + 1', 'g(x) = -x + 5'])
      await fit(`voorspel de helling ${w}×${h}`, 'lab')
      // Eerste voorspelling: de helling van g wordt gelijk aan die van f.
      await press('Tab', 9)
      assert.equal(await evaluate('document.activeElement?.dataset.prediction'), '0')
      await press('Enter', 13)
      assert.ok(await evaluate(`document.activeElement.matches('.lab-title')`))
      await fit(`start hellingsproef ${w}×${h}`, 'lab')
      const initialPaths = await curvePaths()
      const start = await intersection()
      assert.equal(await sliderValue(), -1)
      assert.equal(await count('.linear-system-figure .coordinate-plane__curve--dashed'), 0)
      assert.equal(await count('.linear-system-lab__reference'), 0)
      assert.equal(await nextEnabled(), false)
      assert.match(await status(), /P\(2; 3\): f\(2\) = 3 en g\(2\) = 3\./)
      assert.match(await evaluate(`document.querySelector('.linear-system-lab .coordinate-plane').getAttribute('aria-label')`), /f\(x\) = x \+ 1.*g\(x\) = -x \+ 5/)
      // Toetsenbord: van de kop naar de plusknop, de regelaar en dan de waarde wijzigen.
      await press('Tab', 9)
      assert.equal(await evaluate(`document.activeElement.getAttribute('aria-label')`), 'a kleiner')
      await press('Tab', 9)
      assert.ok(await evaluate(`document.activeElement.matches(${JSON.stringify(slider)}) && document.activeElement.matches(':focus-visible')`))
      await press('ArrowLeft', 37)
      assert.equal(await sliderValue(), -1.5)
      assert.match(await status(), /P\(1,6; 2,6\): f\(1,6\) = 2,6 en g\(1,6\) = 2,6\./)
      assert.equal(await count('.linear-system-lab__reference'), 1)
      assert.equal(await evaluate(`document.querySelector('.linear-system-lab__reference annotation')?.textContent`), 'g(x) = -x + 5')
      assert.match(await evaluate(`document.querySelector('.linear-system-lab .coordinate-plane').getAttribute('aria-label')`), /Streeplijn: de beginrechte g\(x\) = -x \+ 5/)
      await fit(`helling gewijzigd ${w}×${h}`, 'lab')
      for (let step = 0; step < 4; step++) await press('ArrowRight', 39)
      assert.equal(await sliderValue(), 0.5)
      assert.match(await status(), /P\(8; 9\) ligt buiten de grafiek: f\(8\) = 9 en g\(8\) = 9\./)
      assert.equal(await count('.linear-system-figure circle'), 0)
      await fit(`snijpunt buiten de grafiek ${w}×${h}`, 'lab')
      await press('Home', 36)
      assert.equal(await sliderValue(), -2)
      assert.match(await status(), /P\(4\/3; 7\/3\): f\(4\/3\) = 7\/3 en g\(4\/3\) = 7\/3\./)
      await fit(`ondergrens helling ${w}×${h}`, 'lab')
      await press('End', 35)
      assert.equal(await sliderValue(), 2)
      await press('ArrowLeft', 39)
      await press('ArrowLeft', 39)
      assert.equal(await sliderValue(), 1)
      assert.deepEqual(await formulas(), ['f(x) = x + 1', 'g(x) = x + 5'])
      assert.equal(await count('.linear-system-figure circle'), 0, 'evenwijdige rechten hebben geen snijpunt')
      assert.deepEqual(await dashedPaths(), [initialPaths[1]], 'de beginrechte van g blijft als streeplijn')
      assert.match(await status(), /Niet juist\. De rechten zijn evenwijdig: geen oplossing\./)
      assert.ok(await nextEnabled())
      await fit(`evenwijdig vergeleken ${w}×${h}`, 'lab')
      assert.equal((await curvePaths())[0], initialPaths[0], 'de rechte f blijft staan')
      await click('Volgende')
      assert.equal(await count(slider), 0)
      assert.deepEqual(await formulas(), ['f(x) = x + 1', 'g(x) = -x + 5'])
      await fit(`voorspel het snijpunt ${w}×${h}`, 'lab')
      await choose(0)
      assert.equal(await sliderValue(), 5)
      await fit(`start snijpuntproef ${w}×${h}`, 'lab')
      await focusSlider()
      await press('Home', 36)
      assert.equal(await sliderValue(), 0)
      await press('ArrowRight', 39)
      assert.equal(await sliderValue(), 0.5)
      await press('ArrowRight', 39)
      assert.equal(await sliderValue(), 1)
      assert.deepEqual(await formulas(), ['f(x) = x + 1', 'g(x) = -x + 1'])
      assert.equal(await count('.linear-system-figure circle'), 1)
      assert.match(await status(), /Juist! P\(0; 1\): f\(0\) = 1 en g\(0\) = 1\./)
      assert.ok(await nextEnabled())
      await fit(`snijpunt verplaatst ${w}×${h}`, 'lab')
      assert.ok((await intersection()).every((value, i) => Math.abs(value - start[i]) > 1), `het snijpunt is verplaatst bij ${w}×${h}`)
      await click('Opnieuw')
      assert.equal(await count(slider), 0)
      assert.match(await evaluate('document.querySelector(".lab-title").innerText'), /helling van g 1/)
      await overview()
    }

    await hit('#abc-card-schrift')
    await click('Sneller klaar?')
    assert.match(await evaluate(`document.querySelector('.paper-extra-tasks li')?.innerText`), /substitutie/)
    for (const [w, h] of viewports) {
      await resize(w, h)
      await fit(`schrift ${w}×${h}`)
    }
    await overview()
    for (const [w, h] of viewports) {
      await resize(w, h)
      await hit('#abc-card-exit')
      await fit(`exitticket ${w}×${h}`, 'ticket', [9.5, 9.5])
      assert.equal(await count('.linear-system-figure .coordinate-plane__curve'), 2)
      assert.equal(await count('.linear-system-figure circle'), 1)
      assert.deepEqual(await legendItems(), ['f(x) = 2x - 3', 'g(x) = -x + 3'])
      assert.equal(await graphDescription(), 'Grafiek van f(x) = 2x − 3 en g(x) = −x + 3. P is het snijpunt.')
      assert.equal(await count('.choice-correct'), 0)
      await fitPlaneSpan(`exitticket schaal ${w}×${h}`, [9.5, 9.5])
      const before = await intersection()
      await hit('.choices li:first-child button')
      assert.match(await evaluate(`document.querySelector('.choice-correct').innerText`), /\(2; 1\)/)
      assert.match(await evaluate(`document.querySelector('.choice-incorrect').innerText`), /\(1; 2\)/)
      assert.deepEqual(await intersection(), before, 'Feedback mag de figuur niet verplaatsen')
      await evaluate(`document.querySelector('.choices li:last-child button').scrollIntoView({ block: 'center' })`)
      await settle()
      assert.ok(await evaluate(`(() => {
        const last = document.querySelector('.choices li:last-child button').getBoundingClientRect();
        return last.top >= document.querySelector('.toolbar').getBoundingClientRect().bottom - 1 && last.bottom <= innerHeight + 1;
      })()`), `laatste keuze bereikbaar bij ${w}×${h}`)
      await overview()
    }
    await resize(901, 600)
    await hit('#abc-card-terugblik')
    await settle()
    assert.ok(await evaluate(`(() => {
      const pane = document.querySelector('.board-goals-scroll');
      return pane.querySelectorAll('.goal-card').length === 3 && pane.scrollHeight <= pane.clientHeight + 1;
    })()`), 'de drie doelen zijn leesbaar bij 901×600')
    await press('Escape', 27)
    assert.equal(await evaluate(`document.activeElement?.id`), 'abc-card-terugblik')
    await resize(1280, 720)
    assert.deepEqual(exceptions, [])
  })
}

if (isMainModule(import.meta.url)) await run()
