// Snelle controle vóór publicatie: volg de echte links en lees de geladen les.
import assert from 'node:assert/strict'
import { lessons } from '../src/data/catalog.js'
import { runBrowser } from './lib/browser-harness.mjs'

await runBrowser('stem-routes', async ({ origin, command, evaluate, waitFor, click, exceptions }) => {
  const at = (url, selector) => waitFor(() => evaluate(
    `location.href === ${JSON.stringify(url)} && !!document.querySelector(${JSON.stringify(selector)})?.getClientRects().length`
  ), `${url} · ${selector}`)
  const text = selector => evaluate(`document.querySelector(${JSON.stringify(selector)}).textContent.trim()`)

  for (const entry of lessons) {
    const { board, lesson, steps } = await entry.load()
    const selection = new URLSearchParams({ klas: entry.classIds[0], vak: entry.subjectId })
    await command('Page.navigate', { url: `${origin}?${selection}` })
    await at(`${origin}?${selection}`, '.navigation-next')
    await click('Bekijk lessen')
    await at(`${origin}lessen/?${selection}`, '.lesson-list')
    const url = origin + entry.path
    const links = await evaluate(`[...document.querySelectorAll('.lesson-card')].map(link => link.href)`)
    assert.ok(links.includes(url), `Leskeuze mist ${url}`)
    await evaluate(`document.querySelectorAll('.lesson-card')[${links.indexOf(url)}].click()`)
    await at(url, '.agenda h1')
    assert.equal(await text('.agenda h1'), board.title, `Verkeerd lesbord op ${url}`)

    const cards = board.phases.flatMap(phase => phase.cards)
    assert.equal(await evaluate(`document.querySelectorAll('.agenda .tile').length`), cards.length)
    await click('Doelen')
    await at(url, '.board-goals-dialog:modal .goal-card')
    assert.equal(await evaluate(`document.querySelectorAll('.goal-card').length`), board.objectives.length)
    if (board.objectiveCondition) assert.equal(await text('.goal-condition'), board.objectiveCondition)
    await click('Sluit doelen')
    if (Object.keys(board.tools ?? {}).length) {
      await click('Toolbox')
      await at(url, '.toolbox-dialog:modal summary')
      await evaluate(`document.querySelector('.tool-disclosure summary').click()`)
      await at(url, '.tool-disclosure[open] summary')
      await click('Sluit toolbox')
      await click('Toolbox')
      await at(url, '.toolbox-dialog:modal summary')
      assert.equal(await evaluate(`document.querySelectorAll('.tool-disclosure[open]').length`), 0)
      await click('Sluit toolbox')
    }

    if (entry.guidedPath) {
      const card = cards.find(card => card.kind === 'guided')
      await evaluate(`document.getElementById(${JSON.stringify(`abc-card-${card.id}`)}).click()`)
      await at(url, '.guided-launch a')
      const target = await evaluate(`document.querySelector('.guided-launch a').href`)
      assert.equal(target, origin + entry.guidedPath, `Onjuiste leerlinglink voor ${entry.id}`)
      await command('Page.navigate', { url: target })
      await at(target, '.guided-lead')
      assert.equal(await text('.guided-lead'), lesson.title, `Verkeerd leerpad op ${target}`)
      await click('Start het leerpad')
      await at(target, '.guided-step-intro h1')
      assert.equal(await text('.guided-step-intro h1'), steps[0].title, `Verkeerde eerste opdracht op ${target}`)
      await click('Pauzeren')
    }
    console.log(`✓ ${entry.title}: leskeuze → bord${entry.guidedPath ? ' → leerlinglink → eerste opdracht' : ''}`)
  }
  assert.deepEqual(exceptions, [])
})
