import assert from 'node:assert/strict'
import test from 'node:test'
import { board } from '../src/lessons/boyle.js'
import { classes, subjects, lessons, lessonsFor, readSelection } from '../src/data/catalog.js'
import { lesson, steps, STORAGE_KEY } from './fixtures/second-lesson.js'
import { createNamePicker } from '../src/teacher/names.js'
import { demoNames, demoPickerPassword } from '../src/data/demo-roster.js'
import { questionFeedback } from '../src/guided/feedback.js'
import { parseMathText } from '../src/guided/math.js'
import { createProgressSystem } from '../src/guided/progress.js'

const progress = createProgressSystem(lesson, steps, STORAGE_KEY)
const mathEntry = lessons.find(item => item.id === 'eerstegraadsfuncties')

test('Leskeuze: alleen lessen voor de gekozen klas en het gekozen vak', () => {
  assert.deepEqual(subjects.map(item => [item.id, item.label]), [['fysica', 'Fysica'], ['wiskunde', 'Wiskunde']])
  const { group, subject } = readSelection('?klas=demoklas&vak=fysica')
  assert.equal(group.label, 'Demoklas')
  assert.equal(subject.label, board.subject)
  assert.ok(lessonsFor(group.id, subject.id).some(item => item.path === 'lessen/druk-en-volume/'))
  assert.deepEqual(lessonsFor(group.id, 'wiskunde').map(item => [item.id, item.path]), [
    ['eerstegraadsfuncties', 'lessen/eerstegraadsfuncties/'],
    ['gemiddelde-en-mediaan', 'lessen/gemiddelde-en-mediaan/'],
    ['transformaties', 'lessen/transformaties/'],
    ['eerstegraadsvergelijkingen', 'lessen/eerstegraadsvergelijkingen/'],
    ['getallenas', 'lessen/getallenas/'],
    ['kwadratische-functies', 'lessen/kwadratische-functies/'],
    ['stelsels-van-vergelijkingen', 'lessen/stelsels-van-vergelijkingen/'],
    ['rekenen-met-negatieve-getallen', 'lessen/rekenen-met-negatieve-getallen/'],
    ['rekenen-met-breuken', 'lessen/rekenen-met-breuken/'],
    ['intervallen-op-de-getallenas', 'lessen/intervallen-op-de-getallenas/'],
    ['lineaire-ongelijkheden', 'lessen/lineaire-ongelijkheden/'],
    ['omgekeerd-evenredig-verband', 'lessen/omgekeerd-evenredig-verband/'],
    ['snelheid-en-tijd', 'lessen/snelheid-en-tijd/'],
    ['hoeken-bij-snijdende-rechten', 'lessen/hoeken-bij-snijdende-rechten/'],
    ['bissectrice', 'lessen/bissectrice/'],
    ['hyperbool-c-over-x', 'lessen/hyperbool-c-over-x/'],
    ['symmetrie-hyperbool', 'lessen/symmetrie-hyperbool/'],
    ['histogram-en-klassen', 'lessen/histogram-en-klassen/'],
    ['metingen-op-een-klassengrens', 'lessen/metingen-op-een-klassengrens/'],
    ['draaien-om-een-centrum', 'lessen/draaien-om-een-centrum/'],
    ['puntspiegeling', 'lessen/puntspiegeling/'],
    ['goniometrische-cirkel', 'lessen/goniometrische-cirkel/'],
    ['verwante-hoeken', 'lessen/verwante-hoeken/'],
    ['grafen-als-model', 'lessen/grafen-als-model/'],
    ['grafen-om-problemen-op-te-lossen', 'lessen/grafen-om-problemen-op-te-lossen/'],
    ['letters-in-formules', 'lessen/letters-in-formules/'],
    ['patronen-en-formules', 'lessen/patronen-en-formules/'],
    ['rekenen-met-uitdrukkingen', 'lessen/rekenen-met-uitdrukkingen/'],
    ['eerstegraadsvergelijkingen-in-r', 'lessen/eerstegraadsvergelijkingen-in-r/'],
    ['formules-omvormen', 'lessen/formules-omvormen/'],
    ['stelsels-algebraisch', 'lessen/stelsels-algebraisch/'],
    ['deelbaarheid-bij-veeltermen', 'lessen/deelbaarheid-bij-veeltermen/'],
    ['gelijkvormigheid-bij-driehoeken', 'lessen/gelijkvormigheid-bij-driehoeken/'],
    ['stelling-van-pythagoras', 'lessen/stelling-van-pythagoras/'],
    ['sinusregel-en-cosinusregel', 'lessen/sinusregel-en-cosinusregel/'],
    ['afstand-en-hoek-tussen-rechten', 'lessen/afstand-en-hoek-tussen-rechten/'],
    ['richtingscoefficient', 'lessen/richtingscoefficient/'],
    ['voorschrift-vanuit-een-grafiek', 'lessen/voorschrift-vanuit-een-grafiek/'],
    ['tweedegraadsvergelijkingen-oplossen', 'lessen/tweedegraadsvergelijkingen-oplossen/'],
    ['verzamelingen-en-venndiagrammen', 'lessen/verzamelingen-en-venndiagrammen/'],
    ['telproblemen', 'lessen/telproblemen/'],
    ['getalwaarde-berekenen', 'lessen/getalwaarde-berekenen/'],
    ['fenomenen-beschrijven-2e-graad', 'lessen/fenomenen-beschrijven-2e-graad/'],
    ['vraagstukken-oplossen-2e-graad', 'lessen/vraagstukken-oplossen-2e-graad/'],
    ['ict-berekenen-en-tekenen-2e-graad', 'lessen/ict-berekenen-en-tekenen-2e-graad/'],
    ['reele-getallen-ordenen', 'lessen/reele-getallen-ordenen/'],
    ['rekenen-met-reele-getallen', 'lessen/rekenen-met-reele-getallen/'],
    ['schaalverandering', 'lessen/schaalverandering/'],
    ['tabellen-en-diagrammen', 'lessen/tabellen-en-diagrammen/'],
    ['centrum-en-spreidingsmaten', 'lessen/centrum-en-spreidingsmaten/'],
    ['statistische-gegevens-analyseren', 'lessen/statistische-gegevens-analyseren/'],
    ['spreidingsdiagrammen', 'lessen/spreidingsdiagrammen/'],
    ['fenomenen-beschrijven', 'lessen/fenomenen-beschrijven/'],
    ['vraagstukken-oplossen', 'lessen/vraagstukken-oplossen/'],
    ['ict-berekenen-en-tekenen', 'lessen/ict-berekenen-en-tekenen/'],
    ['grootheden-en-eenheden', 'lessen/grootheden-en-eenheden/'],
    ['breuk-decimaal-procent', 'lessen/breuk-decimaal-procent/'],
    ['ggd-en-kgv', 'lessen/ggd-en-kgv/'],
    ['handig-rekenen', 'lessen/handig-rekenen/'],
    ['coordinaten-in-het-vlak', 'lessen/coordinaten-in-het-vlak/'],
    ['vectoren-tekenen', 'lessen/vectoren-tekenen/'],
    ['rekenen-met-vectoren', 'lessen/rekenen-met-vectoren/'],
    ['inproduct', 'lessen/inproduct/'],
    ['vergelijkingen-van-rechten', 'lessen/vergelijkingen-van-rechten/'],
    ['ligging-van-twee-rechten', 'lessen/ligging-van-twee-rechten/'],
    ['grafisch-oplossen-eerstegraads', 'lessen/grafisch-oplossen-eerstegraads/'],
    ['procentberekeningen', 'lessen/procentberekeningen/'],
    ['machten-en-vierkantswortels', 'lessen/machten-en-vierkantswortels/'],
    ['rekenregels-van-machten', 'lessen/rekenregels-van-machten/'],
    ['volgorde-van-bewerkingen', 'lessen/volgorde-van-bewerkingen/'],
    ['afronden-en-schatten', 'lessen/afronden-en-schatten/'],
    ['omtrek-en-oppervlakte', 'lessen/omtrek-en-oppervlakte/'],
    ['oppervlakte-en-volume', 'lessen/oppervlakte-en-volume/'],
    ['als-dan-en-als-en-slechts-als', 'lessen/als-dan-en-als-en-slechts-als/'],
    ['algoritme-ontwerpen-en-debuggen', 'lessen/algoritme-ontwerpen-en-debuggen/'],
    ['beargumenteren-en-tegenvoorbeelden', 'lessen/beargumenteren-en-tegenvoorbeelden/'],
    ['invoering-reele-getallen', 'lessen/invoering-reele-getallen/'],
    ['waarheidstabellen', 'lessen/waarheidstabellen/'],
    ['wiskundige-uitspraken-bewijzen', 'lessen/wiskundige-uitspraken-bewijzen/'],
    ['meetinstrumenten', 'lessen/meetinstrumenten/'],
    ['driehoeken-en-vierhoeken-classificeren', 'lessen/driehoeken-en-vierhoeken-classificeren/'],
    ['evenwijdig-loodrecht-en-symmetrie', 'lessen/evenwijdig-loodrecht-en-symmetrie/'],
    ['construeren-met-passers-en-liniaal', 'lessen/construeren-met-passers-en-liniaal/'],
    ['congruentiekenmerken', 'lessen/congruentiekenmerken/'],
    ['onderlinge-ligging-in-de-ruimte', 'lessen/onderlinge-ligging-in-de-ruimte/'],
    ['eigenschappen-van-de-cirkel', 'lessen/eigenschappen-van-de-cirkel/'],
    ['sinus-cosinus-tangens', 'lessen/sinus-cosinus-tangens/'],
    ['hoekensom-in-driehoeken-en-vierhoeken', 'lessen/hoekensom-in-driehoeken-en-vierhoeken/'],
    ['wat-is-een-functie', 'lessen/wat-is-een-functie/'],
    ['voorschrift-grafiek-tabel', 'lessen/voorschrift-grafiek-tabel/'],
    ['grafiek-van-een-tweedegraadsfunctie', 'lessen/grafiek-van-een-tweedegraadsfunctie/'],
    ['tweedegraadsvergelijkingen-en-ongelijkheden-grafisch', 'lessen/tweedegraadsvergelijkingen-en-ongelijkheden-grafisch/'],
    ['tweedegraadsongelijkheden', 'lessen/tweedegraadsongelijkheden/'],
    ['ruimtefiguren', 'lessen/ruimtefiguren/'],
  ])
  assert.deepEqual(lessonsFor('andere-klas', subject.id), [])
  assert.deepEqual(lessonsFor(group.id, 'ander-vak'), [])
  assert.deepEqual(readSelection('?klas=bestaat-niet'), { group: undefined, subject: undefined })
  assert.deepEqual(readSelection('?vak=fysica'), { group: undefined, subject })
  assert.equal(new Set(lessons.map(item => item.path)).size, lessons.length)
  assert.equal(new Set(lessons.map(item => item.id)).size, lessons.length)
  for (const item of lessons) {
    assert.match(item.path, /^lessen\/[a-z0-9-]+\/$/)
    assert.ok(subjects.some(option => option.id === item.subjectId))
    assert.ok(item.classIds.length && item.classIds.every(id => classes.some(option => option.id === id)))
  }
})

test('ABC: drie fasen met unieke kaarten, een presentatie en een lab in plaats van een leerpad', async () => {
  assert.deepEqual(board.phases.map(p => [p.id, p.title]), [['A', 'Instap'], ['B', 'Verwerken'], ['C', 'Afsluiting']])
  assert.deepEqual(board.phases.map(p => p.time), ['15 min', '30 min', '5 min'])
  const cards = board.phases.flatMap(p => p.cards)
  assert.equal(new Set(cards.map(card => card.id)).size, cards.length)
  assert.deepEqual(cards.map(card => card.kind), ['recall', 'presentation', 'lab', 'paper', 'exit', 'reflection'])
  const recall = cards.find(card => card.kind === 'recall')
  assert.equal(recall.thinkSeconds, 40)
  assert.deepEqual(recall.questions.map(question => question.id), ['temperatuur', 'druk'])
  assert.ok(recall.questions.every(question => question.prompt && question.answer && !question.options))
  assert.match(recall.questions[0].prompt, /gelijke temperatuur.*gemiddelde snelheid/)
  assert.match(recall.questions[1].prompt, /half zoveel ruimte.*druk/)
  assert.equal(recall.questions[0].visualization.type, 'gas-volume')
  assert.equal(recall.questions[1].visualization, undefined, 'De tweede recallvraag opent zonder de eerste visualisatie')
  const paper = cards.find(card => card.kind === 'paper')
  assert.equal(paper.extraInstructions.length, 1)
  assert.ok(paper.extraInstructions.every(instruction => !instruction.startsWith('Extra:')))
  const exit = cards.find(card => card.kind === 'exit')
  assert.equal(exit.options.length, 4)
  assert.equal(exit.answerIndex, 1)
  assert.equal(exit.visualization.showTemperatureLabel, false, 'De warmtelijnen geven een visuele aanwijzing zonder het antwoord te labelen')
  assert.ok(cards.find(card => card.kind === 'presentation').slides.some(slide => slide.layout === 'steps' && slide.steps.length > 1))
  const entry = lessons.find(item => item.id === 'druk-en-volume')
  assert.equal(entry.guidedPath, undefined)
  assert.equal(cards.some(card => card.kind === 'guided'), false)
  const lab = cards.find(card => card.kind === 'lab')
  assert.equal(lab.id, 'lab')
  assert.equal(lab.lab.type, 'inverse-proportion')
  assert.equal(lab.lab.c, 10800)
  assert.equal(lab.lab.x, 90)
  assert.deepEqual([lab.lab.symbolX, lab.lab.symbolY, lab.lab.unitX, lab.lab.unitY], ['V', 'p', 'mL', 'kPa'])
  assert.equal(board.objectiveCondition, 'De hoeveelheid gas en de temperatuur blijven gelijk.')
  assert.deepEqual(board.objectives.map(({ prefix, verb, suffix }) => [prefix, verb, suffix]), [
    ['Ik kan ', 'voorspellen', ' wat er met de druk gebeurt als ik gas samendruk.'],
    ['Ik kan met een tekening van de deeltjes ', 'uitleggen', ' waarom de druk verandert.'],
    ['Ik kan de nieuwe druk ', 'berekenen', '.'],
  ])
  assert.equal(board.objectives.length, 3)
  assert.ok(board.objectives.every(objective => Object.keys(objective).sort().join(',') === 'prefix,suffix,verb'))
  assert.doesNotMatch(board.objectives.map(({ prefix, verb, suffix }) => prefix + verb + suffix).join(' '), /verdubbelt|halveert|180\s*kPa|90\s*mL|120\s*kPa|p₂\s*=/i)
  assert.equal(board.subject, 'Fysica')
  assert.deepEqual(Object.values(board.tools).map(tool => tool.link), [
    { label: 'GeoGebra', href: 'https://www.geogebra.org/graphing' },
    { label: 'Desmos', href: 'https://www.desmos.com/calculator' },
  ])
})

test('Wiskunde: eerstegraadsfuncties met lab, waardentabel en instapfiguur', async () => {
  assert.ok(mathEntry)
  assert.equal(mathEntry.subjectId, 'wiskunde')
  assert.equal(mathEntry.guidedPath, undefined)
  const { board: mathBoard } = await mathEntry.load()
  assert.equal(mathBoard.subject, 'Wiskunde')
  assert.deepEqual(mathBoard.phases.map(p => [p.id, p.title]), [['A', 'Instap'], ['B', 'Verwerken'], ['C', 'Afsluiting']])
  assert.deepEqual(mathBoard.phases.map(p => p.time), ['15 min', '30 min', '5 min'])
  const cards = mathBoard.phases.flatMap(p => p.cards)
  assert.deepEqual(cards.map(card => card.kind), ['recall', 'presentation', 'lab', 'paper', 'exit', 'reflection'])
  assert.equal(new Set(cards.map(card => card.id)).size, cards.length)
  assert.equal(mathBoard.objectiveCondition, undefined)
  assert.equal(mathBoard.objectives.length, 3)
  assert.ok(mathBoard.objectives.every(goal => goal.prefix.startsWith('Ik kan ') && goal.verb && goal.suffix))
  const recall = cards.find(card => card.kind === 'recall')
  assert.equal(recall.thinkSeconds, 40)
  assert.deepEqual(recall.questions.map(question => question.id), ['richting', 'helling'])
  assert.ok(recall.questions.every(question => question.prompt && question.answer && !question.options))
  assert.match(recall.questions[0].prompt, /Hoe veranderen de y-waarden.*Hoe zie je dat/)
  assert.match(recall.questions[1].prompt, /f\(x\) = x \+ 1.*g\(x\) = 3x \+ 1/)
  assert.match(recall.questions[1].answer, /Beide rechten stijgen; g is steiler/)
  assert.deepEqual(recall.questions[0].visualization, { type: 'linear-function', a: 2, b: 1 })
  assert.equal(recall.questions[1].visualization, undefined, 'De tweede recallvraag opent zonder de eerste visualisatie')
  const slides = cards.find(card => card.kind === 'presentation').slides
  const graphSlide = slides.find(slide => slide.layout === 'linear-function')
  assert.deepEqual(graphSlide?.figure, { a: 2, b: -1, domain: [-3, 3], range: [-3, 3] })
  assert.match(graphSlide.caption, /f\(x\) = 2x - 1/)
  assert.ok(graphSlide.observations.length >= 2)
  const valueTable = slides.find(slide => slide.layout === 'value-table')
  assert.deepEqual(valueTable.rows.map(row => [row.x, row.y]), [['−1', '−3'], ['0', '−1'], ['1', '1'], ['2', '3']])
  assert.deepEqual(valueTable.rows.filter(row => row.highlight).map(row => row.x), ['1'])
  assert.equal(valueTable.calculation, 'f(1) = 2 · 1 − 1 = 1')
  const zeroSlide = slides.find(slide => slide.layout === 'equation-solver')
  assert.equal(zeroSlide.steps.length, 4)
  assert.match(zeroSlide.steps[0].formula, /^\\\(0=2x-1\\\)$/)
  assert.match(zeroSlide.steps[2].formula, /\\frac\{1\}\{2\}/)
  assert.match(zeroSlide.steps[3].annotation, /Controle: het nulpunt is \(1\/2; 0\)\./)
  const signSlide = slides.find(slide => slide.layout === 'sign-table')
  assert.deepEqual([signSlide.a, signSlide.b], [graphSlide.figure.a, graphSlide.figure.b])
  assert.match(signSlide.caption, /Links van de nulwaarde/)
  assert.match(signSlide.caption, /f\(x\) < 0/)
  assert.match(signSlide.caption, /f\(x\) > 0/)
  const paper = cards.find(card => card.kind === 'paper')
  assert.equal(paper.instructions.length, 6)
  assert.ok(paper.instructions.some(instruction => /tekentabel van f\(x\) = 2x − 3/.test(instruction)))
  assert.ok(paper.instructions.some(instruction => /tekens links en rechts van de nulwaarde verschillen/.test(instruction)))
  assert.equal(paper.extraInstructions.length, 1)
  assert.ok(paper.extraInstructions.every(instruction => !instruction.startsWith('Extra:')))
  const lab = cards.find(card => card.kind === 'lab')
  assert.equal(lab.lab.type, 'linear-function')
  assert.deepEqual([lab.lab.a, lab.lab.b, lab.lab.step], [2, -3, 0.5])
  assert.deepEqual(lab.lab.tableValues, [-2, -1, 0, 1, 2])
  const exit = cards.find(card => card.kind === 'exit')
  assert.equal(exit.options.length, 4)
  assert.equal(exit.answerIndex, 1)
  assert.deepEqual(exit.options, ['In (0; 4).', 'In (2; 0).', 'In (−2; 0).', 'In (0; −2).'])
  assert.equal(exit.visualization.type, 'linear-function')
})

test('namen blijven ontdubbeld, zonder herhaling per ronde; opslag is onafhankelijk', () => {
  const draw = createNamePicker(['Test A', 'Test B', ' Test A ', '', 'Test C'], () => 0)
  assert.deepEqual([draw(), draw(), draw(), draw()], ['Test A', 'Test B', 'Test C', 'Test A'])
  assert.equal(createNamePicker([])(), '')
  assert.equal(new Set(demoNames).size, demoNames.length)
  assert.ok(demoPickerPassword)
  assert.equal(STORAGE_KEY, 'stem:leerpad:fictieve-tweede-les-v1')
})

test('leerpad: feedback op gekozen misvatting, eerste poging en zelfbevestigd schriftwerk', () => {
  let state = progress.advance(progress.freshProgress())
  const quiz = steps[1]
  assert.equal(progress.advance(state), state)
  state = progress.answerQuestion(state, quiz, 0)
  assert.match(questionFeedback(quiz, state.responses[quiz.id]), /niet korter/)
  assert.equal(progress.advance(state), state)
  state = progress.answerQuestion(state, quiz, quiz.answer)
  assert.equal(state.responses[quiz.id].first, 0)
  state = progress.advance(state)
  assert.deepEqual(state.completed, ['model', 'controle'])
  assert.equal(progress.advance(state).current, steps.length)
})

test('leerpad: hervatten, reset en geblokkeerde browseropslag', () => {
  const entries = new Map([['willebroek:test', 'ongewijzigd']])
  const storage = { getItem: key => entries.get(key) ?? null, setItem: (key, value) => entries.set(key, value) }
  const state = progress.advance(progress.freshProgress())
  progress.saveProgress(storage, state)
  assert.deepEqual(progress.loadProgress(storage).state, state)
  progress.saveProgress(storage, progress.freshProgress())
  assert.deepEqual(progress.loadProgress(storage).state, progress.freshProgress())
  assert.equal(entries.get('willebroek:test'), 'ongewijzigd')
  assert.equal(progress.loadProgress(undefined).available, false)
  assert.equal(progress.saveProgress(undefined, state), false)
})

test('geleide tekst: strikte formules leveren MathML, gewone tekst blijft tekst', () => {
  function * strings(data) {
    if (typeof data === 'string') yield data
    else if (data && typeof data === 'object') for (const value of Object.values(data)) yield * strings(value)
  }
  const parts = [...strings({ lesson, steps, tools: board.tools })].flatMap(parseMathText)
  assert.equal(parts.filter(part => part.type === 'math' && part.html.includes('<math')).length, 6)
  assert.deepEqual(parseMathText('<strong>tekst</strong>'), [{ type: 'text', value: '<strong>tekst</strong>' }])
})
