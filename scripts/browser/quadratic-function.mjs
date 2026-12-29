import assert from 'node:assert/strict'
import { runBrowser } from '../lib/browser-harness.mjs'
import { createBoardHelpers, isMainModule } from './helpers.mjs'

const path = 'lessen/kwadratische-functies/'
const viewports = [[901, 600], [1024, 768], [1280, 720], [1920, 1080]]

export async function run() {
  await runBrowser('stem-kwadratisch', async context => {
    const { evaluate, waitFor, click, resize, open, hit, press, key, exceptions } = createBoardHelpers(context)
    const intro = '#abc-card-aflezen'
    const lab = '#abc-card-lab'
    const overview = () => hit('.toolbar .board-back')
    const settle = () => evaluate('document.fonts.ready.then(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))')
    const coefficient = () => evaluate(`Number(document.querySelector('.quadratic-lab input').value)`)
    const formula = () => evaluate(`document.querySelector('.quadratic-lab__formula annotation').textContent`)
    const status = () => evaluate(`document.querySelector('.quadratic-lab__status').innerText`)
    const count = selector => evaluate(`document.querySelectorAll(${JSON.stringify(selector)}).length`)
    const actual = () => evaluate(`document.querySelector('.quadratic-figure .coordinate-plane__curve:last-child').getAttribute('d')`)
    const vertex = () => evaluate(`(() => {
      const p = document.querySelector('.quadratic-figure circle');
      if (!p) return null;
      const r = p.getBoundingClientRect();
      return [r.x + r.width / 2, r.y + r.height / 2];
    })()`)
    const choose = index => hit(`[data-prediction="${index}"]`)
    const slider = '.quadratic-lab input[type=range]'
    const focusSlider = () => evaluate(`document.querySelector(${JSON.stringify(slider)}).focus()`)
    const nextEnabled = () => evaluate(`document.querySelector('.quadratic-lab__next')?.getAttribute('aria-disabled') === 'false'`)

    async function fit(label, mode = 'ticket') {
      await settle()
      const errors = await evaluate(`(() => {
        const mode = ${JSON.stringify(mode)};
        const slide = mode === 'slide';
        const lab = mode === 'lab';
        const pane = document.querySelector(slide ? '.ppt-stage .slide-copy' : '.activity-sheet');
        const bounds = pane.getBoundingClientRect();
        const top = slide ? bounds.top : document.querySelector('.toolbar').getBoundingClientRect().bottom;
        const width = document.documentElement.clientWidth;
        const errors = [];
        if (pane.scrollWidth > pane.clientWidth + 1 || document.documentElement.scrollWidth > width + 1) errors.push('horizontale overloop');
        if (slide && pane.scrollHeight > pane.clientHeight + 1) errors.push('dia te hoog');
        if (lab && (bounds.bottom > innerHeight + 1 || pane.scrollHeight > pane.clientHeight + 1)) errors.push('lab te hoog: ' + JSON.stringify(bounds));
        if (pane.querySelector('.guided-math-error')) errors.push('formule kon niet gerenderd worden');
        const relevant = 'h1, .feedback-answer, .quadratic-lab p, .quadratic-lab button, .quadratic-lab input, .stepnav button, .choices button, .quadratic-slide p, .quadratic-figure, .paper-reading li, .paper-extra-tasks li, .katex-html';
        const navigationTop = lab ? pane.querySelector('.stepnav').getBoundingClientRect().top : Infinity;
        for (const el of pane.querySelectorAll(relevant)) {
          if (!el.getClientRects().length || getComputedStyle(el).visibility === 'hidden') continue;
          const box = el.getBoundingClientRect();
          if (box.left < -1 || box.right > width + 1 || ((lab || slide) && (box.top < top - 1 || box.bottom > Math.min(bounds.bottom, innerHeight) + 1))) errors.push(el.className + ': ' + JSON.stringify(box));
          if (lab && el.matches('button, input') && (box.width < 44 || box.height < 44)) errors.push('raakvlak te klein: ' + el.className + ' ' + JSON.stringify(box));
          if (lab && el.closest('.quadratic-lab') && box.bottom > navigationTop + 1) errors.push('lab overlapt lesnavigatie: ' + el.className);
        }
        const svg = pane.querySelector('.quadratic-figure');
        if (svg) {
          const frame = svg.getBoundingClientRect();
          const matrix = svg.getScreenCTM();
          const [,, viewWidth, viewHeight] = [...svg.getAttribute('viewBox').split(' ').map(Number)];
          // Alle proefgrafieken behouden dezelfde schaal in beide richtingen (11 bij 7 eenheden).
          if (Math.abs(matrix.a * viewWidth / 11 - matrix.d * viewHeight / 7) > .05) errors.push('ongelijke eenheidsschaal');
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

    await resize(1280, 720)
    await open(path)
    await waitFor(() => evaluate('!!document.querySelector("#abc-card-lab")'), 'kwadratisch lesbord')
    await hit(intro)
    assert.equal(await count('.quadratic-figure circle'), 1)
    assert.doesNotMatch(await evaluate(`document.querySelector('.quadratic-figure').getAttribute('aria-label')`), /T\(1; −2\)|één eenheid rechts|twee eenheden onder/)
    await hit('[aria-label="Toon antwoord"]')
    assert.match(await evaluate('document.querySelector(".feedback-answer").innerText'), /T\(1; −2\)/)
    for (const [w, h] of viewports) {
      await resize(w, h)
      await fit(`instap ${w}×${h}`)
    }
    await hit('[aria-label="Volgende vraag"]')
    assert.equal(await count('.quadratic-figure'), 0)
    await hit('[aria-label="Vorige vraag"]')
    assert.equal(await count('.quadratic-figure'), 1)
    await overview()

    await hit('#abc-card-uitleg')
    await waitFor(() => evaluate('!!document.querySelector(".ppt-stage .discipline-column")'), 'Afspraken')
    await key('ArrowRight')
    await key('ArrowRight')
    for (const title of ['Het teken bepaalt de richting', 'De absolute waarde bepaalt de breedte']) {
      await waitFor(() => evaluate(`document.querySelector('.ppt-stage h3')?.textContent === ${JSON.stringify(title)}`), title)
      await waitFor(() => evaluate(`!document.querySelector('.ppt-stage .slide-enter-active, .ppt-stage .slide-leave-active')`), 'dia staat stil')
      assert.equal(await count('.ppt-stage .quadratic-figure path'), 2)
      for (const [w, h] of viewports) {
        await resize(w, h)
        await fit(`${title} bij ${w}×${h}`, 'slide')
      }
      if (title.includes('teken')) await key('ArrowRight')
    }
    await hit('[aria-label="Presentatie"] [aria-label="Sluiten"]')
    await waitFor(() => evaluate('!!document.querySelector("#abc-card-lab")'), 'terug na presentatie')

    for (const [w, h] of viewports) {
      await resize(w, h)
      await hit(lab)
      assert.equal(await count(slider), 0, 'eerst voorspellen, dan testen')
      await fit(`voorspel de richting ${w}×${h}`, 'lab')
      await press('Tab', 9)
      assert.equal(await evaluate('document.activeElement?.dataset.prediction'), '0')
      await press('Enter', 13)
      assert.ok(await evaluate(`document.activeElement.matches('.lab-title')`))
      await fit(`start richtingsproef ${w}×${h}`, 'lab')
      const initialPath = await actual()
      const top = await vertex()
      assert.equal(await coefficient(), 1)
      assert.equal(await count('.quadratic-figure .coordinate-plane__curve--dashed'), 0)
      assert.equal(await nextEnabled(), false)
      await press('Tab', 9)
      assert.equal(await evaluate(`document.activeElement.getAttribute('aria-label')`), 'a kleiner')
      await press('Tab', 9)
      assert.ok(await evaluate(`document.activeElement.matches(${JSON.stringify(slider)}) && document.activeElement.matches(':focus-visible')`))
      await press('ArrowLeft', 37)
      assert.equal(await coefficient(), 0.5)
      assert.match(await status(), /Dalparabool, breder/)
      await press('ArrowLeft', 37)
      assert.equal(await coefficient(), 0)
      assert.equal(await formula(), 'f(x)=-2')
      assert.equal(await vertex(), null)
      assert.match(await status(), /Horizontale rechte, geen parabool/)
      await fit(`nul is geen parabool ${w}×${h}`, 'lab')
      const flatYs = await evaluate(`(() => {
        const parts = document.querySelector('.quadratic-figure .coordinate-plane__curve:last-child').getAttribute('d').split(/ [ML] /);
        return new Set(parts.map(part => part.trim().split(' ').at(-1))).size;
      })()`)
      assert.equal(flatYs, 1, 'constante functie heeft een horizontaal pad')
      await press('Home', 36)
      assert.equal(await coefficient(), -2)
      await fit(`ondergrens ${w}×${h}`, 'lab')
      await press('ArrowRight', 39)
      await press('ArrowRight', 39)
      assert.equal(await coefficient(), -1)
      assert.equal(await formula(), 'f(x)=-(x-1)^2-2')
      assert.notEqual(await actual(), initialPath, 'de kromme reageert op de schuifregelaar')
      assert.equal(await evaluate(`document.querySelector('.quadratic-figure .coordinate-plane__curve--dashed').getAttribute('d')`), initialPath,
        'de beginparabool blijft als streeplijn')
      assert.match(await status(), /Niet juist.*Bergparabool, even breed/)
      assert.ok(await nextEnabled())
      await fit(`richting vergeleken ${w}×${h}`, 'lab')
      // De top verschuift niet en de assen schalen niet mee tijdens het schuiven.
      assert.ok((await vertex()).every((value, i) => Math.abs(value - top[i]) <= 1), `top verschoof bij ${w}×${h}`)
      await click('Volgende')
      assert.equal(await count(slider), 0)
      await fit(`voorspel de breedte ${w}×${h}`, 'lab')
      await choose(0)
      assert.equal(await coefficient(), 1)
      await focusSlider()
      await press('End', 35)
      assert.equal(await coefficient(), 2)
      assert.equal(await formula(), 'f(x)=2(x-1)^2-2')
      assert.match(await status(), /Juist!.*Dalparabool, smaller/)
      await fit(`breedte vergeleken ${w}×${h}`, 'lab')
      await click('Opnieuw')
      assert.equal(await count(slider), 0)
      assert.match(await evaluate('document.querySelector(".lab-title").innerText'), /naar −1/)
      await overview()
    }

    await hit('#abc-card-schrift')
    await click('Sneller klaar?')
    assert.match(await evaluate(`document.querySelector('.paper-extra-tasks li')?.innerText`), /smaller/)
    for (const [w, h] of viewports) {
      await resize(w, h)
      await fit(`schrift ${w}×${h}`)
    }
    await overview()
    for (const [w, h] of viewports) {
      await resize(w, h)
      await hit('#abc-card-exit')
      assert.equal(await count('.quadratic-figure path'), 2)
      assert.doesNotMatch(await evaluate(`document.querySelector('.quadratic-figure').getAttribute('aria-label')`), /Bergparabool|Dalparabool|smaller|breder|even breed|twee eenheden lager|één eenheid lager/)
      await fit(`exitticket ${w}×${h}`)
      const before = await vertex()
      await hit('.choices li:first-child button')
      assert.match(await evaluate(`document.querySelector('.choice-correct').innerText`), /Bergparabool, smaller/)
      assert.deepEqual(await vertex(), before, 'Feedback mag de figuur niet verplaatsen')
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
