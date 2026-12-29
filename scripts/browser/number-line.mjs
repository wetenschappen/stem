import assert from 'node:assert/strict'
import { runBrowser } from '../lib/browser-harness.mjs'
import { createBoardHelpers, isMainModule } from './helpers.mjs'

const path = 'lessen/getallenas/'
const viewports = [[901, 600], [1024, 768], [1280, 720], [1920, 1080]]

export async function run() {
  await runBrowser('stem-getallenas', async context => {
    const { evaluate, command, waitFor, click, resize, open, hit, press, key, exceptions } = createBoardHelpers(context)
    const settle = () => evaluate('document.fonts.ready.then(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))')
    const overview = () => hit('.toolbar .board-back')
    const point = name => evaluate(`(() => {
      const marker = document.querySelector('[data-point=${JSON.stringify(name)}]');
      return marker ? Number(marker.dataset.position) : null;
    })()`)
    const cursor = () => point('P')
    const value = () => evaluate(`document.querySelector('.number-line-figure[role=slider]')?.getAttribute('aria-valuetext')`)
    const answer = () => evaluate(`document.querySelector('.number-line-lab__status').innerText`)
    const tickAt = tick => evaluate(`(() => {
      const r = document.querySelector('[data-tick="${tick}"]').getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    })()`)
    const readFigure = selector => evaluate(`JSON.stringify(document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect())`)
    async function fit(label, mode = 'ticket') {
      await settle()
      const problems = await evaluate(`(() => {
        const mode = ${JSON.stringify(mode)};
        const slide = mode === 'slide';
        const lab = mode === 'lab';
        const pane = document.querySelector(slide ? '.ppt-stage .slide-copy' : '.activity-sheet');
        const limits = pane.getBoundingClientRect();
        const width = document.documentElement.clientWidth;
        const top = slide ? limits.top : document.querySelector('.toolbar').getBoundingClientRect().bottom;
        const errors = [];
        if (pane.scrollWidth > pane.clientWidth + 1 || document.documentElement.scrollWidth > width + 1) errors.push('horizontale overloop');
        if (slide && pane.scrollHeight > pane.clientHeight + 1) errors.push('dia te hoog');
        if (lab && (limits.bottom > innerHeight + 1 || pane.scrollHeight > pane.clientHeight + 1)) errors.push('lab te hoog: ' + JSON.stringify(limits));
        if (pane.querySelector('.guided-math-error')) errors.push('formule kon niet gerenderd worden');
        const hits = 'h1, .feedback-answer, .number-line-lab p, .number-line-lab button, .stepnav button, .choices button, .number-line-slide p, .number-line-figure, .paper-reading li, .paper-extra-tasks li, .katex-html';
        for (const el of pane.querySelectorAll(hits)) {
          if (!el.getClientRects().length) continue;
          const box = el.getBoundingClientRect();
          if (box.left < -1 || box.right > width + 1 || ((lab || slide) && (box.top < top - 1 || box.bottom > Math.min(limits.bottom, innerHeight) + 1))) errors.push(el.className + ': ' + JSON.stringify(box));
          if (lab && el.matches('button, [role=slider]') && (box.width < 44 || box.height < 44)) errors.push('raakvlak te klein: ' + el.textContent.trim());
        }
        const figure = pane.querySelector('.number-line-figure');
        if (figure) {
          const frame = figure.getBoundingClientRect();
          const labels = [...figure.querySelectorAll('.number-line-unit, .number-line-point span')];
          const boxes = labels.map(el => el.getBoundingClientRect());
          for (const [i, a] of boxes.entries()) {
            if (a.left < frame.left - 1 || a.right > frame.right + 1 || a.top < frame.top - 1 || a.bottom > frame.bottom + 1) errors.push('afgesneden label: ' + labels[i].innerText);
            if (boxes.slice(i + 1).some(b => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1)) errors.push('overlap bij label: ' + labels[i].innerText);
          }
        }
        return errors;
      })()`)
      assert.deepEqual(problems, [], label)
    }

    await resize(1280, 720)
    await open(path)
    await waitFor(() => evaluate('!!document.querySelector("#abc-card-lab")'), 'getallenbord')
    await hit('#abc-card-aflezen')
    assert.equal(await cursor(), -2)
    assert.equal(await value(), undefined)
    assert.doesNotMatch(await evaluate(`document.querySelector('.number-line-figure').getAttribute('aria-label')`), /−2|twee streepjes/)
    await hit('[aria-label="Toon antwoord"]')
    assert.match(await evaluate('document.querySelector(".feedback-answer").innerText'), /twee eenheden/)
    for (const [w, h] of viewports) {
      await resize(w, h)
      await fit(`instap ${w}×${h}`)
    }
    await hit('[aria-label="Volgende vraag"]')
    assert.equal(await cursor(), null)
    await hit('[aria-label="Vorige vraag"]')
    assert.equal(await cursor(), -2)
    await overview()

    await hit('#abc-card-uitleg')
    await waitFor(() => evaluate('!!document.querySelector(".ppt-stage .discipline-column")'), 'Afspraken')
    await key('ArrowRight')
    await key('ArrowRight')
    for (const title of ['Links is kleiner', 'Plaats een negatieve breuk']) {
      await waitFor(() => evaluate(`document.querySelector('.ppt-stage h3')?.textContent === ${JSON.stringify(title)}`), title)
      await waitFor(() => evaluate(`!document.querySelector('.ppt-stage .slide-enter-active, .ppt-stage .slide-leave-active')`), 'dia staat stil')
      assert.equal(await evaluate(`document.querySelector('.number-line-figure').getAttribute('role')`), 'img')
      for (const [w, h] of viewports) {
        await resize(w, h)
        await fit(`${title} bij ${w}×${h}`, 'slide')
      }
      if (title === 'Links is kleiner') await key('ArrowRight')
    }
    await hit('[aria-label="Presentatie"] [aria-label="Sluiten"]')
    await waitFor(() => evaluate('!!document.querySelector("#abc-card-lab")'), 'terug na presentatie')

    await resize(1280, 720)
    await hit('#abc-card-lab')
    await settle()
    const start = await tickAt(0)
    const end = await tickAt(-2)
    await waitFor(() => evaluate(`document.elementFromPoint(${start.x}, ${start.y})?.matches('.number-line-figure[role=slider]')`), 'de as ontvangt de muis')
    await command('Input.dispatchMouseEvent', { type: 'mousePressed', ...start, button: 'left', buttons: 1, clickCount: 1 })
    await command('Input.dispatchMouseEvent', { type: 'mouseMoved', ...end, button: 'left', buttons: 1 })
    await command('Input.dispatchMouseEvent', { type: 'mouseReleased', ...end, button: 'left', clickCount: 1 })
    assert.equal(await cursor(), -2)
    await overview()

    for (const [w, h] of viewports) {
      await resize(w, h)
      await hit('#abc-card-lab')
      await fit(`gehele getallen ${w}×${h}`, 'lab')
      assert.equal(await value(), '0')
      await press('Tab', 9)
      assert.equal(await evaluate(`document.activeElement?.getAttribute('role')`), 'slider')
      assert.ok(await evaluate(`document.activeElement.matches(':focus-visible')`))
      await press('End', 35)
      assert.equal(await cursor(), 3)
      await press('ArrowRight', 39)
      assert.equal(await cursor(), 3)
      await fit(`rechtergrens ${w}×${h}`, 'lab')
      await press('Home', 36)
      assert.equal(await cursor(), -3)
      await press('ArrowLeft', 37)
      assert.equal(await cursor(), -3)
      await press('Tab', 9)
      await press('Enter', 13)
      assert.match(await answer(), /naar rechts/)
      await fit(`linkergrens en hint ${w}×${h}`, 'lab')
      await press('Tab', 9, 8)
      assert.equal(await evaluate(`document.activeElement?.getAttribute('role')`), 'slider')
      await press('ArrowRight', 39)
      assert.equal(await cursor(), -2)
      await press('Tab', 9)
      await press('Enter', 13)
      assert.match(await answer(), /Juist/)
      assert.equal(await value(), undefined)
      await fit(`oplossing gehele getallen ${w}×${h}`, 'lab')
      await click('Volgende')
      assert.ok(await evaluate(`document.activeElement.matches('.lab-title')`))
      await fit(`vierden ${w}×${h}`, 'lab')
      await press('Tab', 9)
      await press('ArrowLeft', 37)
      await press('ArrowLeft', 37)
      assert.equal(await value(), '−1/2', 'de aanwijzer blijft exact en de breuk wordt vereenvoudigd')
      await press('Tab', 9)
      await press('Enter', 13)
      assert.match(await answer(), /naar links/)
      await press('Tab', 9, 8)
      await press('ArrowLeft', 37)
      assert.equal(await cursor(), -3)
      assert.equal(await value(), '−3/4')
      await click('Controleer')
      await fit(`oplossing vierden ${w}×${h}`, 'lab')
      await click('Volgende')
      assert.equal(await point('A'), -2)
      assert.equal(await point('B'), -3)
      assert.equal(await evaluate('!!document.querySelector(".number-line-lab__pair")'), false, 'de waarden van A en B zijn verborgen vóór het antwoorden')
      assert.doesNotMatch(await evaluate(`document.querySelector('.number-line-figure').getAttribute('aria-label')`), /links van|rechts van|−1\/2|−3\/4/)
      await fit(`vergelijk ${w}×${h}`, 'lab')
      await hit('[data-relation="<"]')
      assert.match(await answer(), /Nog niet/)
      assert.equal(await evaluate('!!document.querySelector(".number-line-lab__pair")'), false, 'ook na een fout antwoord blijven de waarden verborgen')
      await hit('[data-relation="="]')
      assert.match(await answer(), /Nog niet/)
      await fit(`foute keuze ${w}×${h}`, 'lab')
      await hit('[data-relation=">"]')
      assert.match(await answer(), /B ligt links van A/)
      assert.equal(await evaluate(`document.querySelector('.number-line-lab__status annotation')?.textContent`), String.raw`-\frac{1}{2} > -\frac{3}{4}`)
      assert.deepEqual(await evaluate(`[...document.querySelectorAll('.number-line-lab__pair annotation')].map(node => node.textContent)`),
        [String.raw`A=-\frac{1}{2}`, String.raw`B=-\frac{3}{4}`])
      assert.match(await evaluate(`document.activeElement?.innerText`), /Opnieuw/)
      await fit(`oplossing vergelijken ${w}×${h}`, 'lab')
      await press('Enter', 13)
      assert.equal(await value(), '0')
      await overview()
    }

    await hit('#abc-card-schrift')
    await click('Sneller klaar?')
    assert.match(await evaluate(`document.querySelector('.paper-extra-tasks li')?.innerText`), /dezelfde plaats/)
    for (const [w, h] of viewports) {
      await resize(w, h)
      await fit(`schrift ${w}×${h}`)
    }
    await overview()
    for (const [w, h] of viewports) {
      await resize(w, h)
      await hit('#abc-card-exit')
      assert.equal(await point('Q'), -2)
      assert.equal(await evaluate(`document.querySelectorAll('.number-line-tick').length`), 7)
      assert.doesNotMatch(await evaluate(`document.querySelector('.number-line-figure').getAttribute('aria-label')`), /−2\/3|twee kleine streepjes|twee streepjes/)
      await fit(`exitticket ${w}×${h}`)
      const before = await readFigure('.number-line-figure')
      await hit('.choices li:first-child button')
      assert.equal(await evaluate(`document.querySelector('.choice-correct annotation')?.textContent`), String.raw`-\frac{2}{3}`)
      assert.equal(await readFigure('.number-line-figure'), before, 'Feedback mag de getallenas niet verplaatsen')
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
