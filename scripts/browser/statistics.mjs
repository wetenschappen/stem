import assert from 'node:assert/strict'
import { runBrowser } from '../lib/browser-harness.mjs'
import { createBoardHelpers, isMainModule } from './helpers.mjs'

const path = 'lessen/gemiddelde-en-mediaan/'
const viewports = [[901, 600], [1024, 768], [1280, 720], [1920, 1080]]

export async function run() {
  await runBrowser('stem-statistiek', async ctx => {
    const { evaluate, waitFor, click, resize, open, hit, press, key, exceptions } = createBoardHelpers(ctx)
    const settle = () => evaluate('document.fonts.ready.then(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))')
    const read = selector => evaluate(`document.querySelector(${JSON.stringify(selector)})?.textContent.trim()`)
    const description = () => evaluate(`document.querySelector('.dot-plot [role="img"]')?.getAttribute('aria-label')`)
    const start = async () => {
      await open(path)
      await waitFor(() => evaluate('!!document.querySelector("#abc-card-lab")'), 'statistiekbord')
    }

    async function fit(label, viewportOnly = false) {
      await settle()
      const measurements = await evaluate(`(() => {
        const sheet = document.querySelector('.activity-sheet');
        const screen = document.documentElement;
        const h = innerHeight;
        const problems = [];
        if (screen.scrollWidth > screen.clientWidth + 1 || sheet.scrollWidth > sheet.clientWidth + 1) problems.push('horizontale overloop');
        for (const selector of ['.dot-plot__caption', '.dot-plot__tick', '.dot-plot__values', 'h1', 'td', 'th', '.statistics-lab__comparison', '.statistics-lab__status', '.lab-prompt', '.stepnav button', '.statistics-lab button', '.choices button', '.paper-reading li', '.feedback-answer']) {
          for (const el of sheet.querySelectorAll(selector)) {
            if (!el.getClientRects().length) continue;
            const rect = el.getBoundingClientRect();
            if (rect.left < -1 || rect.right > screen.clientWidth + 1 || (${viewportOnly} && (rect.top < 0 || rect.bottom > h + 1))) {
              problems.push(selector + ' ' + el.textContent.trim() + ': ' + JSON.stringify(rect.toJSON()));
            }
            const range = document.createRange(); range.selectNodeContents(el);
            for (const line of range.getClientRects()) {
              if (line.width && (line.left < -1 || line.right > screen.clientWidth + 1 || (${viewportOnly} && (line.top < -1 || line.bottom > h + 1)))) {
                problems.push('tekst buiten ' + selector + ': ' + el.textContent.trim()); break;
              }
            }
          }
        }
        const chart = sheet.querySelector('.dot-plot__chart');
        if (chart) {
          const box = chart.getBoundingClientRect();
          for (const selector of ['.dot-plot__tick', '.dot-plot__point']) {
            const boxes = [...chart.querySelectorAll(selector)].map(el => el.getBoundingClientRect());
            for (const [i, a] of boxes.entries()) {
              if (a.left < box.left - 1 || a.right > box.right + 1 || a.top < box.top - 1 || a.bottom > box.bottom + 1) problems.push(selector + ' buiten de figuur');
              if (boxes.slice(i + 1).some(b => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1)) problems.push(selector + ' overlapt');
            }
          }
        }
        if (${viewportOnly} && sheet.getBoundingClientRect().bottom > h + 1) problems.push('leerlab en navigatie passen niet op één viewport');
        return problems;
      })()`)
      assert.deepEqual(measurements, [], label)
    }

    await resize(1280, 720)
    await start()
    await hit('#abc-card-aflezen')
    assert.equal(await evaluate('document.querySelector(".dot-plot__values")'), null, 'A1 geeft de waardenlijst niet weg')
    const a1Description = await description()
    assert.match(a1Description, /Puntenstrook: Wachttijd \(min\)\./)
    assert.match(a1Description, /De as loopt van 0 tot 20\./)
    assert.match(a1Description, /De stippen staan op 2, 3, 3, 4 en 8\./)
    assert.doesNotMatch(a1Description, /twee|2 keer/i)
    assert.equal(await evaluate(`document.querySelectorAll('.dot-plot__point[data-value="3"]').length`), 2)
    assert.equal(await evaluate('document.querySelectorAll(".dot-plot__minor").length'), 16)
    assert.equal(await evaluate('document.querySelector(".feedback-answer")'), null)
    await hit('[aria-label="Toon antwoord"]')
    assert.match(await read('.feedback-answer'), /Twee keer/)
    await hit('[aria-label="Volgende vraag"]')
    assert.equal(await evaluate('document.querySelector(".dot-plot")'), null)
    await hit('[aria-label="Vorige vraag"]')
    assert.equal(await evaluate('document.querySelector(".dot-plot__values")'), null)
    assert.equal(await description(), a1Description)
    for (const [w, h] of viewports) {
      await resize(w, h)
      await fit(`instap ${w}×${h}`)
      assert.equal(await evaluate(`(() => {
        const node = document.querySelector('.think-status span').firstChild;
        const start = node.textContent.indexOf('overgeslagen');
        const range = document.createRange(); range.setStart(node, start); range.setEnd(node, node.length);
        return range.getClientRects().length;
      })()`), 1, `statuswoord niet afgebroken bij ${w}×${h}`)
    }
    await hit('.toolbar .board-back')
    await waitFor(() => evaluate('!!document.querySelector("#abc-card-uitleg")'), 'terug naar bord')

    await resize(1280, 720)
    await hit('#abc-card-uitleg')
    await waitFor(() => evaluate('!!document.querySelector(".ppt-stage .discipline-column")'), 'Afspraken')
    await key('ArrowRight')
    await waitFor(() => evaluate('document.querySelector(".ppt-stage h2")?.textContent === "Gemiddelde en mediaan"'), 'titel statistiek')
    await key('ArrowRight')
    for (let i = 1; i <= 3; i++) {
      await key('ArrowRight')
      await waitFor(() => evaluate(`document.querySelectorAll('.ppt-stage p.leading-snug').length === ${i}`), `presentatiestap ${i}`)
    }
    for (const [w, h] of viewports) {
      await resize(w, h)
      await settle()
      const fits = await evaluate(`(() => {
        const stage = document.querySelector('.ppt-stage');
        const canvas = stage.getBoundingClientRect();
        return [...stage.querySelectorAll('h2, h3, p.leading-snug')].every(el => {
          const r = el.getBoundingClientRect();
          return r.top >= canvas.top && r.bottom <= Math.min(canvas.bottom, innerHeight) + 1 && r.left >= 0 && r.right <= innerWidth;
        });
      })()`)
      assert.equal(fits, true, `presentatiestappen binnen het canvas bij ${w}×${h}`)
    }
    await hit('[aria-label="Presentatie"] [aria-label="Sluiten"]')
    await waitFor(() => evaluate('!!document.querySelector("#abc-card-lab")'), 'presentatie gesloten')

    for (const [w, h] of viewports) {
      await resize(w, h)
      await hit('#abc-card-lab')
      assert.equal(await evaluate('document.querySelectorAll(".statistics-lab [role=tab]").length'), 2)
      assert.equal(await evaluate('!!document.querySelector(".lab-step[data-step=vergelijk]")'), false)
      assert.match(await read('.lab-prompt'), /Welke wachttijd valt op als uitschieter/)
      assert.equal(await evaluate('document.querySelector(".statistics-lab .dot-plot__values")'), null)
      await fit(`gegevens ${w}×${h}`, true)
      await evaluate('document.querySelector(".lab-step[data-step=gegevens]").focus()')
      await press('ArrowRight', 39)
      assert.match(await read('.statistics-lab__table'), /Waarde\s*2\s*3\s*4\s*8/)
      assert.match(await read('.statistics-lab__table'), /Aantal\s*1\s*2\s*1\s*1/)
      assert.equal(await evaluate('document.querySelector(".statistics-lab .dot-plot__values")'), null)
      await fit(`frequenties ${w}×${h}`, true)
      await press('ArrowRight', 39)
      assert.equal(await evaluate('document.activeElement?.dataset.step'), 'vergelijk')
      assert.equal(await evaluate('document.querySelector(".statistics-lab").dataset.phase'), 'predict')
      assert.equal(await evaluate('document.querySelector(".statistics-lab__choice")'), null, 'eerst voorspellen, dan testen')
      assert.equal(await evaluate('document.querySelector(".statistics-lab__comparison")'), null)
      assert.equal(await read('.lab-title'),
        'Vervang 8 door 18. Wat stijgt?')
      assert.equal(await evaluate('document.querySelectorAll("[data-prediction]").length'), 4)
      assert.equal(await read('.dot-plot__values'), 'Waarden: 2; 3; 3; 4; 8')
      await fit(`voorspel ${w}×${h}`, true)
      await hit(`[data-prediction="${w === 1280 ? 1 : 0}"]`)
      assert.equal(await evaluate('document.querySelector(".statistics-lab").dataset.phase'), 'test')
      assert.equal(await read('[data-stat="mean"]'), '4')
      assert.equal(await read('[data-stat="median"]'), '3')
      assert.equal(await read('.statistics-lab__status'), 'Beginstand: gemiddelde 4, mediaan 3.')
      assert.equal(await read('.dot-plot__values'), 'Waarden: 2; 3; 3; 4; 8')
      await fit(`test start ${w}×${h}`, true)
      await hit('.statistics-lab__choice[data-value="13"]')
      assert.equal(await read('[data-stat="mean"]'), '5')
      assert.equal(await read('[data-stat="median"]'), '3')
      assert.equal(await read('.dot-plot__values'), 'Waarden: 2; 3; 3; 4; 13')
      assert.match(await read('.statistics-lab__status'), /Gemiddelde 4 → 5/)
      assert.match(await read('.statistics-lab__status'), /Mediaan blijft 3/)
      assert.match(await description(), /2, 3, 3, 4 en 13/)
      assert.equal(await evaluate('document.querySelector(".dot-plot__point--edited").dataset.value'), '13')
      await fit(`waarde 13 ${w}×${h}`, true)
      await hit('.statistics-lab__choice[data-value="18"]')
      assert.equal(await read('[data-stat="mean"]'), '6')
      assert.equal(await read('[data-stat="median"]'), '3')
      assert.equal(await read('.dot-plot__values'), 'Waarden: 2; 3; 3; 4; 18')
      assert.equal(await evaluate('document.querySelector(".dot-plot__point--edited").dataset.value'), '18')
      assert.match(await description(), /2, 3, 3, 4 en 18/)
      const status = await read('.statistics-lab__status')
      assert.equal(await evaluate('document.querySelector(".statistics-lab__status").dataset.verdict'),
        w === 1280 ? 'incorrect' : 'correct')
      assert.match(status, w === 1280 ? /^Niet juist\./ : /^Juist!/)
      assert.match(status, /Gemiddelde 4 → 6/)
      assert.match(status, /som 20 → 30/)
      assert.match(status, /Mediaan blijft 3/)
      assert.match(status, /2, 3, 3, 4 en 18/)
      await fit(`vergelijk ${w}×${h}`, true)
      await evaluate('document.querySelector(".lab-step[data-step=vergelijk]").focus()')
      await press('ArrowLeft', 37)
      assert.equal(await evaluate('document.activeElement?.dataset.step'), 'frequenties')
      assert.match(await read('.statistics-lab__table'), /18/)
      await press('ArrowRight', 39)
      assert.equal(await read('[data-stat="mean"]'), '6')
      await hit('.toolbar .board-back')
      await waitFor(() => evaluate('!!document.querySelector("#abc-card-lab")'), 'overzicht na leerlab')
    }

    await hit('#abc-card-schrift')
    await click('Sneller klaar?')
    assert.match(await read('.paper-extra-tasks li'), /zes wachttijden/)
    for (const [w, h] of viewports) {
      await resize(w, h)
      await fit(`oefeningen ${w}×${h}`)
    }
    await hit('.toolbar .board-back')
    for (const [w, h] of viewports) {
      await resize(w, h)
      await hit('#abc-card-exit')
      assert.equal(await evaluate('document.querySelector(".dot-plot__values")'), null)
      assert.equal(await read('#ticket-question-text'), 'Alleen de 7 wordt vervangen door 17. Wat stijgt?')
      assert.deepEqual(await evaluate('[...document.querySelectorAll(".choices .choice-label")].map(el => el.textContent.trim())'),
        ['Alleen de mediaan.', 'Beide.', 'Alleen het gemiddelde.', 'Geen van beide.'])
      const exitDescription = await description()
      assert.match(exitDescription, /De as loopt van 0 tot 20\./)
      assert.match(exitDescription, /De stippen staan op 1, 2, 2, 3 en 7\./)
      assert.doesNotMatch(exitDescription, /17/)
      await fit(`exitticket ${w}×${h}`)
      const figureLocation = () => evaluate(`JSON.stringify(document.querySelector('.dot-plot').getBoundingClientRect())`)
      const before = await figureLocation()
      await hit('.choices li:first-child button')
      assert.match(await read('.choice-incorrect .choice-label'), /mediaan/)
      assert.equal(await read('.choice-correct .choice-label'), 'Alleen het gemiddelde.')
      assert.equal(await figureLocation(), before, 'Het antwoord verschuift de puntenstrook niet')
      await evaluate(`document.querySelector('.choices li:last-child button').scrollIntoView({ block: 'center' })`)
      await settle()
      assert.ok(await evaluate(`(() => {
        const last = document.querySelector('.choices li:last-child button').getBoundingClientRect();
        return last.top >= document.querySelector('.toolbar').getBoundingClientRect().bottom - 1 && last.bottom <= innerHeight + 1;
      })()`), `laatste keuze bereikbaar bij ${w}×${h}`)
      await hit('.toolbar .board-back')
    }
    await resize(1280, 720)
    assert.deepEqual(exceptions, [])
  })
}

if (isMainModule(import.meta.url)) await run()
