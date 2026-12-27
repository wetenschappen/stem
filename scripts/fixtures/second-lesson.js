// Lokale, fictieve tweede les voor de lescontrole en de browserfixture.
// Wordt niet in de catalogus of build opgenomen en hangt niet van Boyle af.
export const board = {
  subject: 'Fysica',
  tools: {
    rekenvoorbeeld: {
      title: 'Rekenvoorbeeld',
      steps: [
        { title: 'Gegeven', text: 'Een staaf van 100 cm wordt 50 °C warmer. De uitzettingscoëfficiënt is 0,000012 per °C.' },
        { title: 'Formule', text: String.raw`\(\Delta L = \alpha \cdot L_0 \cdot \Delta T\)` },
      ],
    },
    rekenmachine: {
      title: 'Open het rekenhulpje',
      link: { label: 'Open GeoGebra', href: 'https://www.geogebra.org/scientific' },
      instruction: 'Gebruik het hulpje om de lengteverandering te berekenen.',
    },
  },
  title: 'Wat verandert er als je een metalen staaf verwarmt?',
  objectiveCondition: 'De staaf kan vrij uitzetten.',
  objectives: [
    { prefix: 'Ik kan ', verb: 'waarnemen', suffix: ' wat er met een staaf gebeurt als ze opwarmt.' },
    { prefix: 'Ik kan ', verb: 'uitleggen', suffix: ' waarom een vaste stof uitzet bij verwarming.' },
    { prefix: 'Ik kan ', verb: 'berekenen', suffix: ' hoe lang een staaf wordt bij verwarming.' },
  ],
  phases: [
    { id: 'A', title: 'Instap', time: '3 min', cards: [
      {
        id: 'voorspel',
        kind: 'recall',
        title: 'Voorspel de lengte',
        thinkSeconds: 30,
        situation: 'Een metalen staaf ligt op tafel en wordt daarna verwarmd.',
        prompt: 'Wat gebeurt er met de lengte van de staaf?',
        answer: 'De staaf wordt iets langer. De gemiddelde afstand tussen de deeltjes neemt toe.',
      },
      {
        id: 'uitleg',
        kind: 'presentation',
        title: 'Bekijk het deeltjesmodel',
        slides: [
          { layout: 'title', title: 'Uitzetting van een staaf', subtitle: 'Warmte maakt de deeltjes beweeglijker' },
          {
            layout: 'steps',
            title: 'Wat zie je gebeuren?',
            steps: [
              { text: 'De deeltjes in de staaf gaan sterker trillen.' },
              { text: 'De gemiddelde afstand tussen de deeltjes neemt toe.' },
              { text: 'De staaf wordt daardoor iets langer.' },
            ],
          },
        ],
      },
    ] },
    { id: 'B', title: 'Verwerken', time: '5 min', cards: [
      {
        id: 'schets',
        kind: 'paper',
        title: 'Teken de staaf',
        heading: 'Teken de koude en de warme staaf.',
        instructions: [
          'Teken twee keer dezelfde staaf.',
          'Teken in de warme staaf evenveel deeltjes met iets meer ruimte ertussen.',
          'Noteer wat verandert en wat gelijk blijft.',
        ],
      },
      {
        id: 'leerpad',
        kind: 'guided',
        title: 'Oefen met het leerpad',
        path: 'leerpaden/fictieve-tweede-les/',
        heading: 'Maak de korte oefening.',
        prompt: 'Lees het model.\nBeantwoord de controlevraag.\nBereken de lengteverandering.',
      },
      {
        id: 'lab',
        kind: 'lab',
        title: 'Onderzoek de lengte',
        heading: 'Verander de temperatuur en kijk naar de grafiek.',
        headingEmphasis: ['temperatuur'],
        prompt: 'Wat gebeurt er met de lengte als de temperatuur stijgt?',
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
    ] },
    { id: 'C', title: 'Afsluiting', time: '2 min', cards: [
      {
        id: 'slotvraag',
        kind: 'exit',
        title: 'Beantwoord de slotvraag',
        situation: 'Een metalen staaf wordt verwarmd.',
        prompt: 'Wat gebeurt er met de lengte van de staaf?',
        options: ['De staaf wordt korter.', 'De staaf wordt langer.', 'De lengte blijft gelijk.', 'De lengte neemt eerst af en dan toe.'],
        answerIndex: 1,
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
  title: 'Uitzetting van een staaf bij verwarming',
  headerTitle: 'Uitzetting',
  headerContext: 'STEM · Fysica',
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
    intro: 'Je hebt de uitzetting van een staaf berekend.',
    work: 'Vergelijk je antwoord met de lengte van de staaf. Je schriftwerk is niet automatisch nagekeken.',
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
      String.raw`Bereken de lengteverandering van de staaf met \(\Delta L = \alpha \cdot L_0 \cdot \Delta T\).`,
      'Een staaf van 100 cm wordt 50 °C warmer. De uitzettingscoëfficiënt is 0,000012 per °C.',
    ],
    next: 'Naar de controlevraag',
  },
  {
    id: 'controle',
    type: 'quiz',
    section: 'Controle',
    title: 'Controleer je begrip',
    question: 'Wat gebeurt er met de lengte als de temperatuur stijgt?',
    options: ['Ze wordt kleiner.', 'Ze blijft gelijk.', 'Ze wordt groter.'],
    answer: 2,
    correct: 'Juist: de deeltjes nemen meer afstand, dus de staaf wordt langer.',
    hint: 'Kijk naar de formule: de temperatuursverandering staat vermenigvuldigd met de uitzettingscoëfficiënt.',
    feedbackByOption: [
      'Een hogere temperatuur maakt de staaf niet korter.',
      'De lengte verandert wel: de deeltjes nemen meer afstand.',
      null,
    ],
    final: true,
    next: 'Naar de berekening',
  },
  {
    id: 'berekening',
    type: 'work',
    completion: 'button',
    section: 'Toepassing',
    title: 'Bereken de lengteverandering',
    instructions: [
      'Een staaf van 100 cm wordt 50 °C warmer.',
      'Bereken de lengteverandering met een uitzettingscoëfficiënt van 0,000012 per °C.',
    ],
    support: [String.raw`Gebruik \(\Delta L = \alpha \cdot L_0 \cdot \Delta T\).`],
    next: 'Gemaakt, verder',
  },
]

export const secondLesson = {
  id: 'fictieve-tweede-les',
  title: 'Uitzetting van een staaf',
  label: 'Testles',
  subjectId: 'fysica',
  classIds: ['demoklas'],
  path: 'lessen/fictieve-tweede-les/',
  guidedPath: 'leerpaden/fictieve-tweede-les/',
  async load() {
    return { board, lesson, steps, STORAGE_KEY }
  },
}
