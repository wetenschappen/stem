import assert from 'node:assert/strict'
import { runBrowser } from '../lib/browser-harness.mjs'
import { createBoardHelpers, isMainModule } from './helpers.mjs'

const path = 'lessen/eerstegraadsvergelijkingen/'
const viewports = [[901, 600], [1024, 768], [1280, 720], [1920, 1080]]

export async function run() {
  await runBrowser('stem-vergelijkingen', async context => {
    const { evaluate, waitFor, click, resize, open, hit, press, key, exceptions } = createBoardHelpers(context)
    const settle = () => evaluate('document.fonts.ready.then(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))')
    const formula = () => evaluate(`document.querySelector('.equation-figure .katex annotation')?.textContent`)
    const phase = () => evaluate(`document.querySelector('.equation-lab')?.dataset.phase`)
    const operation = name => hit(`[data-operation="${name}"]`)
    const overview = () => hit('.toolbar .board-back')

    async function fit(label, lab = false) {
      await settle()
      const problems = await evaluate(`(() => {
        const pane = document.querySelector('.activity-sheet');
        const width = document.documentElement.clientWidth;
        const errors = [];
        const lab = ${lab};
        if (document.documentElement.scrollWidth > width + 1 || pane.scrollWidth > pane.clientWidth + 1) errors.push('horizontale overloop');
        if (pane.querySelector('.guided-math-error')) errors.push('formule kon niet gerenderd worden');
        if (lab && pane.getBoundingClientRect().bottom > innerHeight + 1) errors.push('lesnavigatie buiten viewport: ' + pane.getBoundingClientRect().bottom);
        for (const element of pane.querySelectorAll('h1, .feedback-answer, .equation-lab p, .equation-lab dd, .stepnav button, .equation-lab button, .choices button, .paper-reading li, .paper-extra-tasks li, .katex-html')) {
          if (!element.getClientRects().length) continue;
          const box = element.getBoundingClientRect();
          if (box.left < -1 || box.right > width + 1 || (lab && (box.top < 0 || box.bottom > innerHeight + 1))) errors.push(element.className + ': ' + JSON.stringify(box));
          if (lab && element.matches('button') && (box.height < 44 || box.width < 44)) errors.push('raakvlak te klein: ' + element.textContent.trim());
          if (element.matches('.katex-html')) {
            const boundary = element.closest('.equation-figure, dd, button, h1, .feedback-answer, .paper-reading li');
            if (boundary) {
              const sides = boundary.getBoundingClientRect();
              if (box.left < sides.left - 1 || box.right > sides.right + 1) errors.push('formule loopt uit zijn regel');
            }
          }
        }
        return errors;
      })()`)
      assert.deepEqual(problems, [], label)
    }

    await resize(1280, 720)
    await open(path)
    await waitFor(() => evaluate('!!document.querySelector("#abc-card-lab")'), 'algebrabord')
    await hit('#abc-card-aflezen')
    assert.equal(await formula(), '3x-5=7')
    await hit('[aria-label="Toon antwoord"]')
    assert.match(await evaluate('document.querySelector(".feedback-answer").innerText'), /beide leden/)
    for (const [w, h] of viewports) {
      await resize(w, h)
      await fit(`instap ${w}×${h}`)
    }
    await hit('[aria-label="Volgende vraag"]')
    assert.equal(await formula(), undefined)
    await hit('[aria-label="Vorige vraag"]')
    assert.equal(await formula(), '3x-5=7')
    await overview()

    await resize(1280, 720)
    await hit('#abc-card-uitleg')
    await waitFor(() => evaluate('!!document.querySelector(".ppt-stage .discipline-column")'), 'Afspraken')
    await key('ArrowRight')
    await waitFor(() => evaluate('document.querySelector(".ppt-stage h2")?.textContent === "Eerstegraadsvergelijkingen"'), 'titel algebrales')
    await key('ArrowRight')
    await waitFor(() => evaluate('!!document.querySelector(".ppt-stage .solver-rows")'), 'stappendia')
    const slideLines = () => evaluate(`[...document.querySelectorAll('.ppt-stage .solver-equation annotation')].map(node => node.textContent)`)
    assert.deepEqual(await slideLines(), ['2x-3=5'])
    await key('ArrowRight')
    assert.deepEqual(await slideLines(), ['2x-3=5', '2x=8'])
    await key('ArrowRight')
    assert.deepEqual(await slideLines(), ['2x-3=5', '2x=8', 'x=4'])
    for (const [w, h] of viewports) {
      await resize(w, h)
      await settle()
      const fits = await evaluate(`(() => {
        const pane = document.querySelector('.ppt-stage .slide-copy');
        const bounds = pane.getBoundingClientRect();
        return pane.scrollHeight <= pane.clientHeight + 1 && [...pane.querySelectorAll('.solver-equation .katex-html')].every(el => {
          const r = el.getBoundingClientRect();
          return r.top >= bounds.top - 1 && r.bottom <= bounds.bottom + 1 && r.left >= 0 && r.right <= innerWidth;
        });
      })()`)
      assert.equal(fits, true, `vergelijking op de dia bij ${w}×${h}`)
    }
    await key('ArrowLeft')
    assert.deepEqual(await slideLines(), ['2x-3=5', '2x=8'])
    await hit('[aria-label="Presentatie"] [aria-label="Sluiten"]')
    await waitFor(() => evaluate('!!document.querySelector("#abc-card-lab")'), 'terug na presentatie')

    for (const [w, h] of viewports) {
      await resize(w, h)
      await hit('#abc-card-lab')
      assert.equal(await formula(), '3x-2=10')
      await fit(`begin ${w}×${h}`, true)
      const incorrect = expected => evaluate(`document.querySelector('.equation-lab__feedback').innerText.includes(${JSON.stringify(expected)})`)
      await evaluate(`document.querySelector('[data-operation="one"]').focus()`)
      await press('Enter', 13)
      assert.ok(await incorrect('beide leden'))
      assert.equal(await phase(), 'choose')
      assert.equal(await formula(), '3x-2=10')
      await fit(`feedback één lid ${w}×${h}`, true)
      await operation('opposite')
      assert.ok(await incorrect('Gelijkwaardig'))
      assert.equal(await formula(), '3x-2=10')
      await fit(`feedback gelijkwaardig ${w}×${h}`, true)
      await operation('both')
      assert.equal(await phase(), 'applied')
      assert.equal(await formula(), '3x=12')
      assert.ok(await evaluate('document.activeElement?.matches(".lab-title")'), 'Focus gaat naar de nieuwe opdracht')
      await fit(`nieuwe gelijkheid ${w}×${h}`, true)
      await click('Volgende stap')
      await operation('both')
      assert.equal(await formula(), 'x=4')
      await click('Controleer')
      assert.equal(await formula(), '3x-2=10')
      await click('Reken uit')
      assert.equal(await phase(), 'checked')
      assert.match(await evaluate(`document.querySelector('.equation-lab__check [data-side=left]').innerText`), /10/)
      await click('Opgave 2')
      assert.equal(await formula(), '2x+3=5x-4')
      await fit(`twee leden met x ${w}×${h}`, true)
      for (const expected of ['-3x+3=-4', '-3x=-7']) {
        await operation('both')
        assert.equal(await formula(), expected)
        await click('Volgende stap')
      }
      await operation('opposite')
      assert.ok(await incorrect('dan staat er −x'))
      await fit(`verkeerd delen ${w}×${h}`, true)
      await operation('both')
      assert.equal(await formula(), String.raw`x=\frac{7}{3}`)
      await fit(`exacte breuk ${w}×${h}`, true)
      await click('Controleer')
      const computations = () => evaluate(`Object.fromEntries([...document.querySelectorAll('.equation-lab__check [data-side]')].map(row => [row.dataset.side, [...row.querySelectorAll('annotation')].map(n => n.textContent)]))`)
      assert.deepEqual(await computations(), { left: [String.raw`2\cdot \frac{7}{3}+3`], right: [String.raw`5\cdot \frac{7}{3}-4`] })
      await fit(`invullen ${w}×${h}`, true)
      await click('Reken uit')
      assert.deepEqual(await computations(), { left: [String.raw`2\cdot \frac{7}{3}+3=\frac{23}{3}`], right: [String.raw`5\cdot \frac{7}{3}-4=\frac{23}{3}`] })
      await fit(`breuken controleren ${w}×${h}`, true)
      await click('Opnieuw')
      assert.equal(await formula(), '2x+3=5x-4')
      assert.equal(await phase(), 'choose')
      await overview()
    }

    await hit('#abc-card-schrift')
    await click('Sneller klaar?')
    assert.match(await evaluate(`document.querySelector('.paper-extra-tasks li')?.innerText`), /twee verschillende/)
    for (const [w, h] of viewports) {
      await resize(w, h)
      await fit(`schrift ${w}×${h}`)
    }
    await overview()
    for (const [w, h] of viewports) {
      await resize(w, h)
      await hit('#abc-card-exit')
      assert.equal(await formula(), '-3x=7')
      assert.equal(await evaluate(`document.querySelectorAll('.choices mfrac').length`), 3)
      await fit(`exitticket ${w}×${h}`)
      const position = () => evaluate(`JSON.stringify(document.querySelector('.equation-figure').getBoundingClientRect())`)
      const before = await position()
      await hit('.choices li:first-child button')
      assert.equal(await evaluate(`document.querySelector('.choice-correct annotation')?.textContent`), String.raw`-\frac{7}{3}`)
      assert.equal(await position(), before, 'Feedback mag de vergelijking niet verplaatsen')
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
    await click('Sluiten')
    await resize(1280, 720)
    assert.deepEqual(exceptions, [])
  })
}

if (isMainModule(import.meta.url)) await run()
