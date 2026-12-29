import assert from 'node:assert/strict'
import { runBrowser } from '../lib/browser-harness.mjs'
import { createBoardHelpers, isMainModule } from './helpers.mjs'

const path = 'lessen/transformaties/'
const viewports = [[901, 600], [1024, 768], [1280, 720], [1920, 1080]]

export async function run() {
  await runBrowser('stem-transformaties', async context => {
    const { evaluate, command, waitFor, click, resize, open, hit, press, key, exceptions } = createBoardHelpers(context)
    const settle = () => evaluate('document.fonts.ready.then(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))')
    const coordinate = name => evaluate(`document.querySelector('.triangle-figure [data-vertex=${JSON.stringify(name)}]')?.dataset.coordinates`)
    const observation = () => evaluate(`document.querySelector('.transformation-lab__observation').innerText.trim()`)
    const move = direction => hit(`[data-move="Arrow${direction}"]`)
    const reset = () => hit('[aria-label="Zet punt A terug"]')
    const tab = kind => hit(`.lab-step[data-step="${kind}"]`)
    const choose = index => hit(`[data-prediction="${index}"]`)
    const feedback = () => evaluate(`document.querySelector('.transformation-lab__feedback')?.innerText.trim() ?? ''`)
    const overview = () => hit('.toolbar .board-back')

    async function fit(label, lab = false) {
      await settle()
      const problems = await evaluate(`(() => {
        const sheet = document.querySelector('.activity-sheet');
        const screen = document.documentElement;
        const errors = [];
        if (screen.scrollWidth > screen.clientWidth + 1 || sheet.scrollWidth > sheet.clientWidth + 1) errors.push('horizontale overloop');
        const isLab = ${lab};
        if (isLab && sheet.getBoundingClientRect().bottom > innerHeight + 1) errors.push('blad buiten viewport: ' + sheet.getBoundingClientRect().bottom);
        for (const el of sheet.querySelectorAll('h1, .lab-step, .lab-prompt, .transformation-lab__question, .transformation-lab__choices button, .transformation-lab__feedback, .transformation-lab__controls button, .stepnav button, .choices button, .transformation-lab__observation, .triangle-figure, .feedback-answer, .paper-reading li, .paper-extra-tasks li')) {
          if (!el.getClientRects().length) continue;
          const box = el.getBoundingClientRect();
          if (box.left < -1 || box.right > screen.clientWidth + 1 || (isLab && (box.top < 0 || box.bottom > innerHeight + 1))) errors.push(el.className + ': ' + JSON.stringify(box));
          if (isLab && el.matches('button') && (box.width < 44 || box.height < 44)) errors.push('raakvlak te klein: ' + el.className);
          const range = document.createRange(); range.selectNodeContents(el);
          if ([...range.getClientRects()].some(r => r.width && (r.left < -1 || r.right > screen.clientWidth + 1))) errors.push('tekst buiten scherm: ' + el.textContent.trim());
        }
        const svg = sheet.querySelector('.triangle-figure svg');
        if (svg) {
          const bounds = svg.getBoundingClientRect();
          const text = [...svg.querySelectorAll('text')];
          const textBoxes = text.map(el => el.getBoundingClientRect());
          const points = [...svg.querySelectorAll('[data-vertex]')].map(el => el.getBoundingClientRect());
          for (const [i, a] of textBoxes.entries()) {
            if (a.left < bounds.left - 1 || a.right > bounds.right + 1 || a.top < bounds.top - 1 || a.bottom > bounds.bottom + 1) errors.push('puntlabel afgeknipt: ' + text[i].textContent);
            if (textBoxes.slice(i + 1).some(b => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1)) errors.push('puntlabels overlappen: ' + text[i].textContent);
            if (points.some(b => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 2 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 2)) errors.push('puntlabel boven een hoekpunt: ' + text[i].textContent);
          }
        }
        return errors;
      })()`)
      assert.deepEqual(problems, [], label)
    }

    await resize(1280, 720)
    await open(path)
    await waitFor(() => evaluate('!!document.querySelector("#abc-card-lab")'), 'meetkundebord')
    await hit('#abc-card-aflezen')
    assert.equal(await coordinate('A'), '2,2')
    assert.equal(await coordinate('A′'), undefined)
    assert.equal(await evaluate('!!document.querySelector(".triangle-figure__handle")'), false)
    assert.doesNotMatch(await evaluate(`document.querySelector('.triangle-figure svg').getAttribute('aria-label')`), /5 vakjes|vijf vakjes/)
    await hit('[aria-label="Toon antwoord"]')
    assert.match(await evaluate('document.querySelector(".feedback-answer").innerText'), /5 vakjes/)
    for (const [w, h] of viewports) {
      await resize(w, h)
      await fit(`instap ${w}×${h}`)
    }
    await hit('[aria-label="Volgende vraag"]')
    assert.equal(await evaluate('!!document.querySelector(".triangle-figure")'), false)
    await hit('[aria-label="Vorige vraag"]')
    assert.equal(await coordinate('A'), '2,2')
    await overview()

    await resize(1280, 720)
    await hit('#abc-card-uitleg')
    await waitFor(() => evaluate('!!document.querySelector(".ppt-stage .discipline-column")'), 'Afspraken')
    await key('ArrowRight')
    await waitFor(() => evaluate('document.querySelector(".ppt-stage h2")?.textContent === "Spiegelen en verschuiven"'), 'titel meetkundeles')
    for (const [title, image] of [['Spiegelen om een as', '12,2'], ['Verschuiven volgens een pijl', '9,3']]) {
      await key('ArrowRight')
      await waitFor(() => evaluate(`document.querySelector('.ppt-stage h3')?.textContent === ${JSON.stringify(title)}`), title)
      assert.equal(await coordinate('A′'), image)
      for (const [w, h] of viewports) {
        await resize(w, h)
        await settle()
        const fits = await evaluate(`(() => {
          const pane = document.querySelector('.ppt-stage .slide-copy');
          const p = pane.getBoundingClientRect();
          return pane.scrollHeight <= pane.clientHeight + 1 && [...pane.querySelectorAll('.triangle-figure, p')].every(el => {
            const r = el.getBoundingClientRect();
            return r.top >= p.top - 1 && r.bottom <= p.bottom + 1 && r.left >= 0 && r.right <= innerWidth;
          });
        })()`)
        assert.equal(fits, true, `${title} binnen het canvas bij ${w}×${h}`)
      }
    }
    await hit('[aria-label="Presentatie"] [aria-label="Sluiten"]')
    await waitFor(() => evaluate('!!document.querySelector("#abc-card-lab")'), 'terug na presentatie')

    await resize(1280, 720)
    await hit('#abc-card-lab')
    assert.equal(await evaluate('!!document.querySelector(".triangle-figure__handle")'), false, 'de leerling voorspelt eerst')
    assert.equal(await evaluate('!!document.querySelector(".transformation-lab__controls")'), false, 'de bediening verschijnt na de voorspelling')
    assert.match(await evaluate(`document.querySelector('.transformation-lab .lab-prompt')?.innerText ?? ''`), /Voorspel/)
    assert.equal(await evaluate(`document.querySelectorAll('.transformation-lab__choices [data-prediction]').length`), 4)
    for (const [w, h] of viewports) {
      await resize(w, h)
      await fit(`voorspelling spiegelen ${w}×${h}`, true)
    }
    await resize(1280, 720)
    await choose(0)
    assert.equal(await feedback(), 'Niet juist. De lengte van AB blijft gelijk; de omloopzin keert om.')
    assert.ok(await evaluate(`document.activeElement?.matches('.lab-title')`), 'na de voorspelling focust de leskop')
    const dragPosition = () => evaluate(`(() => {
      const r = document.querySelector('.triangle-figure__handle').getBoundingClientRect();
      const [a, b] = [...document.querySelectorAll('.triangle-figure__grid line')];
      return { x: r.left + r.width / 2, y: r.top + r.height / 2, unit: b.getBoundingClientRect().left - a.getBoundingClientRect().left };
    })()`)
    const drag = await dragPosition()
    await command('Input.dispatchMouseEvent', { type: 'mousePressed', x: drag.x, y: drag.y, button: 'left', buttons: 1, clickCount: 1 })
    await command('Input.dispatchMouseEvent', { type: 'mouseMoved', x: drag.x + drag.unit, y: drag.y - drag.unit, button: 'left', buttons: 1 })
    await command('Input.dispatchMouseEvent', { type: 'mouseReleased', x: drag.x + drag.unit, y: drag.y - drag.unit, button: 'left', buttons: 0, clickCount: 1 })
    assert.equal(await coordinate('A'), '3,3')
    assert.equal(await coordinate('A′'), '11,3')
    assert.match(await observation(), /elk 4 vakjes/)
    await reset()
    assert.equal(await coordinate('A'), '2,2')

    for (const [w, h] of viewports) {
      await resize(w, h)
      await tab('reflection')
      await fit(`spiegelen ${w}×${h}`, true)
      await evaluate(`document.querySelector('.lab-step[data-step="reflection"]').focus()`)
      await press('Tab', 9)
      assert.equal(await evaluate(`document.activeElement?.className`), 'triangle-figure__handle')
      await press('ArrowUp', 38)
      assert.equal(await coordinate('A'), '2,3')
      assert.equal(await coordinate('A′'), '12,3')
      await move('Right')
      assert.equal(await coordinate('A′'), '11,3')
      assert.equal(await evaluate(`document.querySelector('[data-move="ArrowRight"]').getAttribute('aria-disabled')`), 'true')
      await move('Right')
      assert.equal(await coordinate('A'), '3,3')
      await move('Up')
      await fit(`spiegelen op de grens ${w}×${h}`, true)
      await tab('translation')
      assert.equal(await coordinate('A'), '3,4', 'dezelfde driehoek bij het wisselen van transformatie')
      assert.equal(await coordinate('A′'), '10,5')
      if (await evaluate('!!document.querySelector(".transformation-lab__choices")')) {
        await fit(`voorspelling schuiven ${w}×${h}`, true)
        await choose(0)
        assert.equal(await feedback(), 'Juist! De lengte van AB blijft gelijk; de omloopzin blijft gelijk.')
      }
      assert.match(await observation(), /7 → · 1 ↑.*AB en A′B′: ≈ 2,83 vakjes\./s)
      await fit(`schuiven op de grens ${w}×${h}`, true)
      await reset()
      assert.equal(await coordinate('A′'), '9,3')
      await fit(`schuiven ${w}×${h}`, true)
    }
    // Ook plekken tussen de eindpunten kunnen labels tegen elkaar duwen.
    for (const [w, h] of [[901, 600], [1920, 1080]]) {
      await resize(w, h)
      for (const kind of ['reflection', 'translation']) {
        await tab(kind)
        for (const x of [1, 2, 3]) {
          for (const y of [1, 2, 3, 4]) {
            await evaluate(`(async () => {
              const click = async selector => { document.querySelector(selector).click(); await Promise.resolve(); };
              await click('[aria-label="Zet punt A terug"]');
              if (${x} !== 2) await click('[data-move="Arrow${x < 2 ? 'Left' : 'Right'}"]');
              for (let i = 0; i < ${Math.abs(y - 2)}; i++) await click('[data-move="Arrow${y < 2 ? 'Down' : 'Up'}"]');
            })()`)
            assert.equal(await coordinate('A′'), kind === 'reflection' ? `${14 - x},${y}` : `${x + 7},${y + 1}`)
            await fit(`${kind} op ${x},${y} · ${w}×${h}`, true)
          }
        }
      }
    }
    await click('Oefeningen')
    await click('Sneller klaar?')
    assert.match(await evaluate(`document.querySelector('.paper-extra-tasks').innerText`), /punt op s/)
    for (const [w, h] of viewports) {
      await resize(w, h)
      await fit(`oefeningen ${w}×${h}`)
    }
    await overview()
    await resize(901, 600)
    await click('Doelen')
    await settle()
    assert.equal(await evaluate(`(() => {
      const scroll = document.querySelector('.board-goals-scroll');
      const goals = [...scroll.querySelectorAll('.goal-card')];
      return goals.length === 3 && scroll.scrollHeight <= scroll.clientHeight + 1 && scroll.scrollWidth <= scroll.clientWidth + 1;
    })()`), true, 'doelen in beeld bij 901×600')
    await click('Sluiten')
    await resize(1280, 720)

    for (const [w, h] of viewports) {
      await resize(w, h)
      await hit('#abc-card-exit')
      assert.equal(await coordinate('A′'), '12,1')
      assert.doesNotMatch(await evaluate(`document.querySelector('.triangle-figure svg').getAttribute('aria-label')`), /omloopzin|keert om|rechtsom|linksom/)
      await fit(`exitticket ${w}×${h}`)
      const position = () => evaluate(`JSON.stringify(document.querySelector('.triangle-figure').getBoundingClientRect())`)
      const before = await position()
      await hit('.choices li:first-child button')
      assert.equal(await evaluate(`document.querySelector('.choice-correct .choice-label')?.textContent.trim()`), 'Even groot; de omloopzin keert om.')
      assert.equal(await position(), before, 'Feedback mag de figuur niet verplaatsen')
      await evaluate(`document.querySelector('.choices li:last-child button').scrollIntoView({ block: 'center' })`)
      await settle()
      assert.ok(await evaluate(`(() => {
        const last = document.querySelector('.choices li:last-child button').getBoundingClientRect();
        return last.top >= document.querySelector('.toolbar').getBoundingClientRect().bottom - 1 && last.bottom <= innerHeight + 1;
      })()`), `laatste keuze bereikbaar bij ${w}×${h}`)
      await overview()
    }
    await resize(1280, 720)
    assert.deepEqual(exceptions, [])
  })
}

if (isMainModule(import.meta.url)) await run()
