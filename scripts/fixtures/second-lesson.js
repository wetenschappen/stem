// Lokale, fictieve tweede les voor de lescontrole en de browserfixture.
// Wordt niet in de catalogus of build opgenomen en is een gewone wiskundeles.
export const board = {
  subject: 'Wiskunde',
  tools: {
    rekenvoorbeeld: {
      title: 'Rekenvoorbeeld',
      steps: [
        { title: 'Gegeven', text: 'De rechte van f(x) = x + 2 wordt 3 eenheden naar boven verschoven.' },
        { title: 'Formule', text: String.raw`\(g(x) = f(x) + 3 = x + 5\)` },
      ],
    },
    rekenmachine: {
      title: 'Open het rekenhulpje',
      link: { label: 'Open GeoGebra', href: 'https://www.geogebra.org/scientific' },
      instruction: 'Gebruik het hulpje om de nieuwe y-waarde te berekenen.',
    },
  },
  title: 'Wat gebeurt er met een rechte als je ze naar boven verschuift?',
  objectives: [
    { prefix: 'Ik kan ', verb: 'waarnemen', suffix: ' wat er met een rechte gebeurt als je ze vertical verschuift.' },
    { prefix: 'Ik kan ', verb: 'uitleggen', suffix: ' waarom de helling gelijk blijft bij een verticale verschuiving.' },
    { prefix: 'Ik kan ', verb: 'berekenen', suffix: ' hoe het voorschrift verandert na een verschuiving.' },
  ],
  phases: [
    { id: 'A', title: 'Instap', time: '3 min', cards: [
      {
        id: 'voorspel',
        kind: 'recall',
        title: 'Voorspel de verschuiving',
        thinkSeconds: 40,
        questions: [
          {
            id: 'verschuiving',
            prompt: 'Wat gebeurt er met de grafiek van f(x) = x + 2 als je ze 3 eenheden naar boven verschuift?',
            answer: 'De rechte schuift 3 naar boven. Het snijpunt met de y-as wordt (0; 5) in plaats van (0; 2).',
          },
          {
            id: 'helling',
            prompt: 'Blijft de rechte even steil na die verschuiving?',
            answer: 'Ja, de helling verandert niet; alleen de hoogte van elk punt verandert.',
          },
        ],
      },
      {
        id: 'uitleg',
        kind: 'presentation',
        title: 'Bekijk de verschuiving',
        slides: [
          { layout: 'title', title: 'Een rechte verschuiven', subtitle: 'Verticale verschuiving van f(x) = ax + b' },
          {
            layout: 'steps',
            title: 'Wat zie je gebeuren?',
            steps: [
              { text: 'De rechte blijft even steil: de helling a verandert niet.' },
              { text: 'Elk punt schuift 3 eenheden naar boven.' },
              { text: 'Het snijpunt met de y-as wordt (0; b + 3) en de rechte wordt y = ax + b + 3.' },
            ],
          },
        ],
      },
    ] },
    { id: 'B', title: 'Verwerken', time: '5 min', cards: [
      {
        id: 'lab',
        kind: 'lab',
        title: 'Onderzoek de helling',
        heading: 'Verander de helling en kijk naar de grafiek.',
        headingEmphasis: ['helling'],
        prompt: 'Wat gebeurt er met de rechte als de helling groter wordt?',
        lab: {
          type: 'linear-function',
          a: 1,
          b: 0,
          aMin: -2,
          aMax: 2,
          bMin: -5,
          bMax: 5,
          step: 0.5,
          domain: [-5, 5],
          range: [-5, 5],
          tableValues: [-1, 0, 1],
        },
      },
      {
        id: 'schets',
        kind: 'paper',
        title: 'Teken de rechte',
        heading: 'Teken de rechte van f(x) = x + 2 en daarna de verschoven rechte.',
        instructions: [
          'Teken een assenstelsel en de rechte van f(x) = x + 2.',
          'Verschuif de rechte 3 eenheden naar boven en teken ze.',
          'Noteer wat verandert en wat gelijk blijft.',
        ],
      },
      {
        id: 'leerpad',
        kind: 'guided',
        title: 'Oefen met het leerpad',
        path: 'leerpaden/fictieve-tweede-les/',
        heading: 'Maak de korte oefening.',
        prompt: 'Lees het model.\nBeantwoord de controlevraag.\nBereken de nieuwe waarde.',
      },
    ] },
    { id: 'C', title: 'Afsluiting', time: '2 min', cards: [
      {
        id: 'slotvraag',
        kind: 'exit',
        title: 'Beantwoord de slotvraag',
        prompt: 'Wat is de y-waarde van f(x) = x + 2 bij x = 3?',
        options: ['3', '4', '5', '6'],
        answerIndex: 2,
      },
      {
        id: 'terugblik',
        kind: 'reflection',
        title: 'Terug naar de doelen',
      },
    ] },
  ],
}

export const lesson = {
  id: 'fictieve-tweede-les-v1',
  title: 'Een rechte verschuiven',
  headerTitle: 'Verschuiven',
  headerContext: 'STEM · Wiskunde',
  subtitle: 'Fictieve oefenles',
  duration: 'Circa 5 minuten',
  homeDescription: 'Lees het model en maak de korte berekening.',
  reference: 'Nodig: rekenmachine.',
  workLabel: 'Schrift',
  workHeading: 'Je berekening',
  retryAdvice: 'Lees het model opnieuw en probeer met de formule.',
  homeFinished: 'Je berekening staat in je schrift.',
  completion: {
    eyebrow: 'Afsluiting',
    title: 'Je bent bij het einde',
    intro: 'Je hebt de verschuiving van een rechte berekend.',
    work: 'Vergelijk je antwoord met de grafiek. Je schriftwerk is niet automatisch nagekeken.',
    checksLabel: 'Korte controle',
    nextTitle: 'Terug naar de klas',
    next: ['Hou je schrift open voor de nabespreking.'],
  },
}

export const STORAGE_KEY = `stem:leerpad:${lesson.id}`

export const steps = [
  {
    id: 'model',
    type: 'read',
    section: 'Model',
    title: 'Bekijk het model',
    instructions: [
      String.raw`Bereken de verschuiving van de rechte met \(g(x) = f(x) + 3\).`,
      'De rechte van f(x) = x + 2 wordt 3 eenheden naar boven verschoven.',
    ],
    next: 'Naar de controlevraag',
  },
  {
    id: 'controle',
    type: 'quiz',
    section: 'Controle',
    title: 'Controleer je begrip',
    question: 'Wat gebeurt er met de grafiek als je 3 naar boven verschuift?',
    options: ['Ze wordt steiler.', 'Ze blijft even steil en schuift omhoog.', 'Ze daalt.'],
    answer: 1,
    correct: 'Juist: de helling blijft gelijk en de rechte schuift 3 naar boven.',
    hint: 'Kijk naar de formule: bij f(x) + 3 verandert alleen de y-waarde.',
    feedbackByOption: [
      'De helling verandert niet.',
      null,
      'De rechte daalt niet; ze schuift omhoog.',
    ],
    final: true,
    next: 'Naar de berekening',
  },
  {
    id: 'berekening',
    type: 'work',
    completion: 'button',
    section: 'Toepassing',
    title: 'Bereken de nieuwe waarde',
    instructions: [
      'De rechte van f(x) = x + 2 wordt 3 eenheden naar boven verschoven.',
      'Bereken g(2).',
    ],
    support: [String.raw`Gebruik \(g(x) = f(x) + 3\).`],
    next: 'Gemaakt, verder',
  },
]

export const secondLesson = {
  id: 'fictieve-tweede-les',
  title: 'Een rechte verschuiven',
  label: 'Testles',
  subjectId: 'wiskunde',
  classIds: ['demoklas'],
  path: 'lessen/fictieve-tweede-les/',
  guidedPath: 'leerpaden/fictieve-tweede-les/',
  async load() {
    return { board, lesson, steps, STORAGE_KEY }
  },
}
