// Snelle controle vóór publicatie: volg de echte links en lees de geladen les.
import assert from 'node:assert/strict'
import { lessons } from '../src/data/catalog.js'
import { runBrowser } from './lib/browser-harness.mjs'

await runBrowser('stem-routes', async ({ origin, command, evaluate, waitFor, action, click, exceptions }) => {
  const at = (url, selector) => waitFor(() => evaluate(
    `location.href === ${JSON.stringify(url)} && !!document.querySelector(${JSON.stringify(selector)})?.getClientRects().length`
  ), `${url} · ${selector}`)
  const text = selector => evaluate(`document.querySelector(${JSON.stringify(selector)}).textContent.trim()`)
  const pressButton = selector => action(`document.querySelector(${JSON.stringify(selector)}).click()`)
  const resize = (width, height) => command('Emulation.setDeviceMetricsOverride', {
    width, height, deviceScaleFactor: 1, mobile: false,
  })

  const mathEntry = lessons.find(entry => entry.subjectId === 'wiskunde')
  const lessonUrl = origin + mathEntry.path
  for (const [url, width, height] of [
    [origin, 390, 844],
    [`${origin}lessen/?klas=demoklas&vak=wiskunde`, 900, 600],
    [lessonUrl, 932, 430],
  ]) {
    await resize(width, height)
    await command('Page.navigate', { url })
    await at(url, '.desktop-notice h1')
    assert.equal(await text('.desktop-notice h1'), 'Open STEM op een computer')
    assert.equal(await evaluate('(() => { const shell = document.querySelector(".page-shell"); return shell.hidden && shell.inert && !document.querySelector(".name-picker") })()'), true)
    assert.equal(await evaluate('document.querySelector(".desktop-notice h1").getClientRects().length > 0'), true)
  }
  await resize(901, 560)
  await at(lessonUrl, '.agenda h1')
  assert.equal(await evaluate('!!document.querySelector(".desktop-notice")'), false)
  await resize(901, 559)
  await at(lessonUrl, '.desktop-notice h1')
  assert.equal(await evaluate('document.activeElement?.className'), 'desktop-notice')
  await resize(1280, 720)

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
    const openCard = card => evaluate(`document.getElementById(${JSON.stringify(`abc-card-${card.id}`)}).click()`)
    assert.equal(await evaluate(`document.querySelectorAll('.agenda .tile').length`), cards.length)
    await click('Doelen')
    await at(url, '.board-goals-dialog:modal .goal-card')
    assert.equal(await evaluate(`document.querySelectorAll('.goal-card').length`), board.objectives.length)
    if (board.objectiveCondition) assert.equal(await text('.goal-condition'), board.objectiveCondition)
    else assert.equal(await evaluate('document.querySelector(".goal-condition")'), null)
    await click('Sluiten')

    const reflectionCard = cards.find(card => card.kind === 'reflection')
    if (reflectionCard) {
      await openCard(reflectionCard)
      await at(url, '.board-goals-dialog:modal .goal-card')
      await click('Sluiten')
      assert.equal(await evaluate('document.activeElement.id'), `abc-card-${reflectionCard.id}`)
    }

    const toolUrls = Object.values(board.tools ?? {}).flatMap(tool => tool.link ? [tool.link.href] : [])
    if (toolUrls.length) {
      await click('Toolbox')
      await at(url, '.toolbox-dialog:modal a')
      assert.deepEqual(await evaluate(`[...document.querySelectorAll('.toolbox-dialog:modal a')]
        .filter(link => link.getClientRects().length).map(link => link.href)`), toolUrls)
      await click('Sluiten')
    }

    const recallCard = cards.find(card => card.kind === 'recall')
    if (recallCard?.questions) {
      await openCard(recallCard)
      for (let i = 0; i < recallCard.questions.length; i++) {
        await at(url, '.activity-recall .ticket-question')
        assert.equal(await text('.ticket-sequence'), `Vraag ${i + 1} van ${recallCard.questions.length}`)
        assert.equal(await text('.think-digits'), '0:40')
        assert.equal(await evaluate('!!document.querySelector(".feedback-answer")'), false)
        await pressButton('.ticket-reveal')
        await at(url, '.feedback-answer')
        if (i < recallCard.questions.length - 1) await pressButton('.ticket-next-question')
      }
      await click('ABC-overzicht')
      await at(url, '.agenda h1')
    }

    const presentationCard = cards.find(card => card.kind === 'presentation')
    if (presentationCard) {
      await openCard(presentationCard)
      await at(url, '.ppt-stage .discipline-column')
      await pressButton('[aria-label="Presentatie"] [aria-label="Volgende slide"]')
      await waitFor(() => evaluate('!document.querySelector(".ppt-stage .slide-enter-active, .ppt-stage .slide-leave-active")'), 'eerste lesdia')
      assert.doesNotMatch(await text('.ppt-stage'), /Onbekende slidelayout|Geen slides beschikbaar/)
      await pressButton('[aria-label="Presentatie"] [aria-label="Sluiten"]')
      await at(url, '.agenda h1')
    }

    const paperCard = cards.find(card => card.kind === 'paper')
    if (paperCard) {
      await openCard(paperCard)
      await at(url, '.activity-paper .tasks')
      assert.equal(await evaluate(`document.querySelectorAll('.paper-reading > .tasks li').length`), paperCard.instructions.length)
      if (paperCard.extraInstructions?.length) {
        const visibleExtra = () => evaluate(`[...document.querySelectorAll('.paper-extra-tasks li')]
          .filter(task => task.getClientRects().length).length`)
        assert.equal(await visibleExtra(), 0)
        await click('Sneller klaar?')
        await waitFor(async () => await visibleExtra() === paperCard.extraInstructions.length, 'Extra oefeningen na openen')
        await click('Verberg extra opdrachten')
        assert.equal(await visibleExtra(), 0)
      }
      await click('ABC-overzicht')
      await at(url, '.agenda h1')
    }

    const labCard = cards.find(card => card.kind === 'lab')
    if (labCard) {
      await openCard(labCard)
      await at(url, '.activity-lab h1')
      const figureSelector = {
        'linear-function': '.coordinate-plane', 'inverse-proportion': '.coordinate-plane',
        statistics: '.dot-plot', transformations: '.triangle-figure', equations: '.equation-figure',
        'number-line': '.number-line-figure', 'quadratic-function': '.quadratic-figure',
        'linear-system': '.linear-system-figure', arithmetic: '.arithmetic-lab',
        angles: '.angle-lab', histogram: '.histogram-lab', intervals: '.interval-lab',
        graph: '.graph-lab', trigonometry: '.trigonometry-lab', algebra: '.algebra-lab',
        sets: '.sets-lab', data: '.data-lab', vector: '.vector-lab',
        logic: '.logic-lab', geometry: '.geometry-lab',
      }[labCard.lab.type]
      assert.ok(figureSelector, `Geen routecontrole voor labtype ${labCard.lab.type}`)
      assert.equal(await evaluate(`document.querySelectorAll(${JSON.stringify(`.lab-activity ${figureSelector}`)}).length`), 1,
        `Lab op ${url} toont de figuur ${figureSelector}`)
      await click('ABC-overzicht')
      await at(url, '.agenda h1')
    }

    const exitCard = cards.find(card => card.kind === 'exit')
    if (exitCard) {
      await openCard(exitCard)
      await at(url, '.activity-exit .choices')
      assert.equal(await evaluate('document.querySelectorAll(".exit-option").length'), exitCard.options.length)
      assert.equal(await evaluate('!!document.querySelector(".choice-correct")'), false)
      const wrongChoice = (exitCard.answerIndex + 1) % exitCard.options.length
      await pressButton(`.choices li:nth-child(${wrongChoice + 1}) .exit-option`)
      assert.equal(await text('.choice-incorrect .choice-number'), String(wrongChoice + 1))
      assert.equal(await text('.choice-correct .choice-number'), String(exitCard.answerIndex + 1))
      await click('ABC-overzicht')
      await at(url, '.agenda h1')
    }

    if (entry.guidedPath) {
      const card = cards.find(card => card.kind === 'guided')
      await openCard(card)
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
