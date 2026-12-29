// Browsertest voor elk nieuw labtype uit fase 2: één representatieve les per lab,
// met een fout antwoord, een juist antwoord en de overgang naar de volgende opgave.
import assert from 'node:assert/strict'
import { runBrowser } from '../lib/browser-harness.mjs'
import { createBoardHelpers, isMainModule } from './helpers.mjs'
import { board as algebraBoard } from '../../src/lessons/letters-in-formules.js'
import { board as logicBoard } from '../../src/lessons/als-dan-en-als-en-slechts-als.js'
import { board as setsBoard } from '../../src/lessons/verzamelingen-en-venndiagrammen.js'
import { board as geometryBoard } from '../../src/lessons/driehoeken-en-vierhoeken-classificeren.js'
import { board as vectorBoard } from '../../src/lessons/coordinaten-in-het-vlak.js'
import { board as dataBoard } from '../../src/lessons/tabellen-en-diagrammen.js'
import { board as trigBoard } from '../../src/lessons/goniometrische-cirkel.js'
import { board as graphBoard } from '../../src/lessons/grafen-als-model.js'

const labOf = board => board.phases.flatMap(phase => phase.cards).find(card => card.kind === 'lab').lab

const algebraLab = labOf(algebraBoard)
const logicLab = labOf(logicBoard)
const setsLab = labOf(setsBoard)
const geometryLab = labOf(geometryBoard)
const vectorLab = labOf(vectorBoard)
const dataLab = labOf(dataBoard)
const trigLab = labOf(trigBoard)
const graphLab = labOf(graphBoard)

const cases = [
  {
    id: 'letters-in-formules', root: '.algebra-lab', kind: 'text',
    input: '.algebra-lab__input', check: '.algebra-lab__check', next: '.algebra-lab__next',
    feedback: '.algebra-lab__feedback', progress: '.algebra-lab__progress [data-progress="step"]',
    first: 'Stap 1 van 2', nextProgress: 'Stap 2 van 2',
    correct: algebraLab.problems[0].steps[0].expected, wrong: 'l + b',
  },
  {
    id: 'als-dan-en-als-en-slechts-als', root: '.logic-lab', kind: 'choice',
    choice: '.logic-lab__choice', check: '.logic-lab__check', next: '.logic-lab__next',
    feedback: '.logic-lab__feedback', progress: '.logic-lab__progress',
    first: 'Opgave 1 van 4', nextProgress: 'Opgave 2 van 4',
    correctIndex: logicLab.tasks[0].answerIndex, wrongIndex: (logicLab.tasks[0].answerIndex + 1) % logicLab.tasks[0].choices.length,
  },
  {
    id: 'verzamelingen-en-venndiagrammen', root: '.sets-lab', kind: 'choice',
    choice: '.sets-lab__choice', check: '.sets-lab__check', next: '.sets-lab__next',
    feedback: '.sets-lab__feedback', progress: '.sets-lab__progress',
    first: 'Opgave 1 van 4', nextProgress: 'Opgave 2 van 4',
    correctChoice: setsLab.tasks[0].answer ? 'ja' : 'nee', wrongChoice: setsLab.tasks[0].answer ? 'nee' : 'ja',
  },
  {
    id: 'driehoeken-en-vierhoeken-classificeren', root: '.geometry-lab', kind: 'choice',
    choice: '.geometry-lab__choice', check: '.geometry-lab__check', next: '.geometry-lab__next',
    feedback: '.geometry-lab__feedback', progress: '.geometry-lab__progress [data-progress="task"]',
    first: 'Opgave 1 van 4', nextProgress: 'Opgave 2 van 4',
    correctIndex: geometryLab.tasks[0].answerIndex, wrongIndex: (geometryLab.tasks[0].answerIndex + 1) % geometryLab.tasks[0].choices.length,
  },
  {
    id: 'coordinaten-in-het-vlak', root: '.vector-lab', kind: 'pair',
    inputX: '.vector-lab__x', inputY: '.vector-lab__y', check: '.vector-lab__check', next: '.vector-lab__next',
    feedback: '.vector-lab__feedback', progress: '.vector-lab__progress [data-progress="task"]',
    first: 'Opgave 1 van 4', nextProgress: 'Opgave 2 van 4',
    correct: vectorLab.tasks[0].expected, wrong: [0, 0],
  },
  {
    id: 'tabellen-en-diagrammen', root: '.data-lab', kind: 'text',
    input: '.data-lab__input', check: '.data-lab__check', next: '.data-lab__next',
    feedback: '.data-lab__feedback', progress: '.data-lab__progress',
    first: 'Opgave 1 van 6', nextProgress: 'Opgave 2 van 6',
    correct: dataLab.tasks[0].expected, wrong: '20',
  },
  {
    id: 'goniometrische-cirkel', root: '.trigonometry-lab', kind: 'text',
    input: '.trigonometry-lab__input', check: '.trigonometry-lab__check', next: '.trigonometry-lab__next',
    feedback: '.trigonometry-lab__feedback', progress: '.trigonometry-lab__progress',
    first: 'Opgave 1 van 6', nextProgress: 'Opgave 2 van 6',
    correct: trigLab.tasks[0].expected, wrong: '1',
  },
  {
    id: 'grafen-als-model', root: '.graph-lab', kind: 'text',
    input: '.graph-lab__input', check: '.graph-lab__check', next: '.graph-lab__next',
    feedback: '.graph-lab__feedback', progress: '.graph-lab__progress',
    first: 'Opgave 1 van 5', nextProgress: 'Opgave 2 van 5',
    correct: graphLab.tasks[0].expected, wrong: '1',
  },
]

export async function run() {
  await runBrowser('stem-fase2-labs', async context => {
    const { evaluate, waitFor, resize, open, hit, press, exceptions } = createBoardHelpers(context)
    const text = selector => evaluate(`document.querySelector(${JSON.stringify(selector)})?.innerText.trim() ?? ''`)
    const count = selector => evaluate(`document.querySelectorAll(${JSON.stringify(selector)}).length`)
    const fill = async (selector, value) => {
      await evaluate(`(() => {
        const field = document.querySelector(${JSON.stringify(selector)})
        if (!field) throw new Error('Geen invoerveld: ' + ${JSON.stringify(selector)})
        field.focus()
        field.value = ${JSON.stringify(value)}
        field.dispatchEvent(new Event('input', { bubbles: true }))
      })()`)
    }
    const fit = async (label, root) => {
      await evaluate('document.fonts.ready.then(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))')
      const errors = await evaluate(`(() => {
        const errors = []
        const width = document.documentElement.clientWidth
        const height = innerHeight
        const root = document.querySelector(${JSON.stringify(root)})
        if (!root) return ['lab ontbreekt']
        if (document.documentElement.scrollWidth > width + 1) errors.push('horizontale overloop op de pagina')
        const toolbar = document.querySelector('.toolbar')?.getBoundingClientRect()
        const top = toolbar?.bottom ?? 0
        const bottom = Math.min(height, document.querySelector('.stepnav')?.getBoundingClientRect().top ?? height)
        const relevant = 'h1, p, label, input, button, table, svg, figure'
        for (const el of root.querySelectorAll(relevant)) {
          if (!el.getClientRects().length || getComputedStyle(el).visibility === 'hidden') continue
          const box = el.getBoundingClientRect()
          if (box.left < -1 || box.right > width + 1) {
            errors.push(el.tagName + '.' + el.className + ': horizontaal ' + JSON.stringify({ left: box.left, right: box.right }))
          }
          if (box.top < top - 1 || box.bottom > bottom + 1) {
            errors.push(el.tagName + '.' + el.className + ': verticaal ' + JSON.stringify({ top: box.top, bottom: box.bottom, topLimit: top, bottomLimit: bottom }))
          }
        }
        return errors
      })()`)
      assert.deepEqual(errors, [], label)
    }

    for (const item of cases) {
      await resize(1280, 720)
      await open(`lessen/${item.id}/`)
      await waitFor(() => evaluate('!!document.querySelector("#abc-card-lab")'), `bord ${item.id}`)
      await hit('#abc-card-lab')
      await waitFor(() => evaluate(`!!document.querySelector(${JSON.stringify(item.root)})`), `lab ${item.id}`)
      assert.equal((await text(item.progress)).replace(/\s+/g, ' '), item.first, `${item.id}: eerste opgave`)
      await fit(`${item.id}: lab bij 1280×720`, item.root)
      await resize(901, 560)
      await fit(`${item.id}: lab bij 901×560`, item.root)
      await resize(1920, 1080)
      await fit(`${item.id}: lab bij 1920×1080`, item.root)
      await resize(1280, 720)

      // Fout antwoord: de feedback mag niet Juist! zijn en de knop Volgende verschijnt niet.
      if (item.kind === 'text') {
        await fill(item.input, item.wrong)
        await hit(item.check)
      } else if (item.kind === 'pair') {
        await fill(item.inputX, String(item.wrong[0]))
        await fill(item.inputY, String(item.wrong[1]))
        await hit(item.check)
      } else if (item.kind === 'choice') {
        const wrong = item.wrongChoice !== undefined
          ? `${item.choice}[data-choice="${item.wrongChoice}"]`
          : `${item.choice}[data-choice="${item.wrongIndex}"]`
        await hit(wrong)
        await hit(item.check)
      }
      await waitFor(async () => /Nog niet|Niet juist/.test(await text(item.feedback)), `${item.id}: fout antwoord`)
      assert.equal(await count(item.next), 0, `${item.id}: nog geen volgende knop na fout antwoord`)

      // Juist antwoord: de uitleg verschijnt en Volgende wordt bruikbaar.
      if (item.kind === 'text') {
        await fill(item.input, item.correct)
        await hit(item.check)
      } else if (item.kind === 'pair') {
        await fill(item.inputX, String(item.correct[0]))
        await fill(item.inputY, String(item.correct[1]))
        await hit(item.check)
      } else if (item.kind === 'choice') {
        const correct = item.correctChoice !== undefined
          ? `${item.choice}[data-choice="${item.correctChoice}"]`
          : `${item.choice}[data-choice="${item.correctIndex}"]`
        await hit(correct)
        await hit(item.check)
      }
      await waitFor(async () => /Juist!/.test(await text(item.feedback)), `${item.id}: juist antwoord`)
      assert.equal(await count(item.next), 1, `${item.id}: volgende knop na juist antwoord`)

      await hit(item.next)
      await waitFor(async () => (await text(item.progress)).replace(/\s+/g, ' ') === item.nextProgress, `${item.id}: volgende opgave`)
    }
    assert.deepEqual(exceptions, [])
  })
}

if (isMainModule(import.meta.url)) await run()
