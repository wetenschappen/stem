// Zelfgeschreven compacte voorbeeldles; geen handboek of klaslijst nodig.
export const board = {
  subject: 'Fysica',
  tools: {
    cylinders: {
      title: 'Vergelijk de cilinders',
      steps: [
        { title: 'Teken', text: 'Twee even brede cilinders met evenveel deeltjes. De temperatuur blijft gelijk.' },
        { title: 'Verander', text: 'Maak het tweede gasvak half zo hoog.' },
        { title: 'Vergelijk', text: 'Waar botsen de deeltjes vaker per seconde tegen hetzelfde stukje wand?' },
      ],
    },
    graph: {
      title: 'Teken de grafiek',
      link: { label: 'Open GeoGebra', href: 'https://www.geogebra.org/graphing' },
      instruction: String.raw`GeoGebra opent leeg. Voer \(y=10800/x\) in. Op de x-as staat het volume (mL), op de y-as de absolute druk (kPa). Zoom uit tot je rechtsboven de kromme ziet.`,
    },
    solution: {
      title: 'Bereken de einddruk',
      steps: [
        { title: 'Gegeven', text: '90 → 60 mL; p₁ = 120 kPa absoluut. Temperatuur en hoeveelheid gas blijven gelijk.' },
        { title: 'Voorspel', text: 'Het volume daalt, dus de druk stijgt.' },
        { title: 'Wet', text: String.raw`\(p_1 V_1 = p_2 V_2\), dus \(p_2 = p_1 \cdot V_1/V_2\).` },
        { title: 'Vul in', text: String.raw`\(p_2 = 120\,\mathrm{kPa} \cdot \frac{90}{60}\).` },
        { title: 'Antwoord', text: String.raw`\(p_2 = 180\,\mathrm{kPa}\) absoluut; hoger dan 120 kPa, zoals voorspeld.` },
      ],
    },
  },
  title: 'Wat gebeurt er met de druk als je een gas samendrukt?',
  objectiveCondition: 'De hoeveelheid gas en de temperatuur blijven gelijk.',
  objectives: [
    {
      prefix: 'Ik kan ',
      verb: 'voorspellen',
      suffix: ' wat er met de druk gebeurt als ik gas samendruk.',
    },
    {
      prefix: 'Ik kan met een tekening van de deeltjes ',
      verb: 'uitleggen',
      suffix: ' waarom de druk verandert.',
    },
    {
      prefix: 'Ik kan de nieuwe druk ',
      verb: 'berekenen',
      suffix: '.',
    },
  ],
  phases: [
    { id: 'A', title: 'Instap', time: '5 min', cards: [
      {
        id: 'voorspel', kind: 'recall', title: 'Voorspel de druk', thinkSeconds: 40,
        visualization: { type: 'gas-volume', beforeVolume: '100 mL', afterVolume: '50 mL', warmer: false },
        situation: 'Hetzelfde gas krijgt half zoveel ruimte. De temperatuur blijft gelijk.',
        situationEmphasis: ['half zoveel ruimte', 'temperatuur blijft gelijk'],
        prompt: 'Wat gebeurt er met de druk?', promptEmphasis: ['druk'],
        answer: 'In het ideale gasmodel verdubbelt de absolute druk. De deeltjes botsen vaker per seconde tegen hetzelfde stukje wand.',
      },
      { id: 'uitleg', kind: 'presentation', title: 'Verklaar het met het deeltjesmodel', slides: [
        { layout: 'title', title: 'Druk en volume', subtitle: 'Evenveel gas, minder ruimte' },
        { layout: 'steps', title: 'Waarom stijgt de druk?', steps: [
          { text: 'De cilinder is dicht: het aantal deeltjes blijft gelijk.' },
          { text: 'De temperatuur blijft gelijk: de deeltjes bewegen gemiddeld even snel.' },
          { text: 'In minder ruimte botsen ze vaker per seconde tegen een stukje wand. De druk stijgt.' },
        ] },
        { layout: 'predict', title: 'De wet van Boyle', question: 'Wat gebeurt er met de absolute druk als het volume verdubbelt, bij dezelfde hoeveelheid gas en temperatuur?', revealText: 'De druk halveert. Voor een ideaal gas blijft het product p · V gelijk.' },
      ] },
    ] },
    { id: 'B', title: 'Verwerken', time: '10 min', cards: [
      {
        id: 'schets', kind: 'paper', title: 'Teken de twee toestanden',
        heading: 'Teken in je schrift twee even brede cilinders.', headingEmphasis: ['even brede cilinders'],
        instructions: [
          'Maak het tweede gasvak half zo hoog als het eerste.',
          'Teken in beide gasvakken evenveel stippen.',
          'Noteer wat gelijk blijft. Leg uit waar de druk hoger is en waarom.',
        ],
        instructionEmphasis: [['half zo hoog'], ['evenveel stippen'], ['wat gelijk blijft', 'druk hoger']],
      },
      {
        id: 'leerpad', kind: 'guided', title: 'Oefen stap voor stap', path: 'leerpaden/boyle/',
        heading: 'Bereken de einddruk in je schrift.', headingEmphasis: ['einddruk'],
        prompt: 'Lees het model in het leerpad.\nBeantwoord de begripsvraag.\nMaak de berekening en controleer je antwoord.',
        promptEmphasis: ['model', 'begripsvraag', 'controleer'],
      },
    ] },
    { id: 'C', title: 'Afsluiting', time: '5 min', cards: [
      {
        id: 'exit', kind: 'exit', title: 'Beantwoord het exitticket',
        visualization: { type: 'gas-volume', beforeVolume: '100 mL', afterVolume: '50 mL', warmer: true },
        situation: 'Het volume halveert. Het gas warmt op.', situationEmphasis: ['volume halveert', 'warmt op'],
        prompt: 'Volgt uit de wet van Boyle dat de druk precies verdubbelt?', promptEmphasis: ['wet van Boyle', 'druk precies verdubbelt'],
        options: ['Ja, want het volume halveert.', 'Nee, de temperatuur verandert.'], answerIndex: 1,
        answer: 'De wet van Boyle geldt alleen als de temperatuur en de hoeveelheid gas gelijk blijven.',
      },
      { id: 'terugblik', kind: 'reflection', title: 'Terug naar de doelen' },
    ] },
  ],
}

export const lesson = {
  id: 'boyle-demo-v1',
  title: 'Druk en volume bij evenveel gas',
  headerTitle: 'Druk en volume', headerContext: 'STEM · Fysica',
  subtitle: 'Voorbeeldleerpad', duration: 'Circa 7 minuten',
  homeDescription: 'Gebruik het model op het scherm. De berekening maak je in je schrift.',
  reference: 'Nodig: schrift en pen.',
  workLabel: 'Schrift', workHeading: 'Je werk in het schrift',
  retryAdvice: 'Kies opnieuw met het model uit stap 1.',
  homeFinished: 'Je uitwerking staat in je schrift.',
  completion: {
    eyebrow: 'Afsluiting', title: 'Hou je uitwerking klaar',
    intro: 'Je hebt het verband tussen druk en volume toegepast.',
    work: 'Vergelijk je berekende absolute druk met je voorspelling. Je schriftwerk is niet automatisch nagekeken.',
    checksLabel: 'Begripscheck', nextTitle: 'Terug naar de klas', next: ['Hou je schrift open voor de gezamenlijke afsluiting.'],
  },
}

export const STORAGE_KEY = `stem:leerpad:${lesson.id}`
export const steps = [
  {
    id: 'model', type: 'read', activity: 'model', section: 'Model', title: 'Zoek wat gelijk blijft',
    instructions: [
      String.raw`Bij dezelfde temperatuur en hoeveelheid ideaal gas geldt \(p_1 V_1 = p_2 V_2\). Daarbij is \(p\) de absolute druk.`,
      'Vóór: 60 mL en 100 kPa. Na: 30 mL. Voorspel zonder te rekenen: wordt de druk kleiner, gelijk of groter?',
    ],
    next: 'Naar de begripsvraag',
  },
  {
    id: 'begrip', type: 'quiz', section: 'Begrip', title: 'Koppel je voorspelling aan het model',
    question: 'Het volume halveert. Er ontsnapt geen gas en de temperatuur blijft gelijk. Hoe verandert de absolute druk?',
    options: ['Ze halveert.', 'Ze blijft gelijk.', 'Ze verdubbelt.'], answer: 2, final: true,
    correct: 'Juist: half zoveel volume vraagt een dubbel zo grote druk om hetzelfde product te houden.',
    hint: 'Vergelijk het product druk × volume vóór en na.',
    feedbackByOption: ['Als druk én volume halveren, wordt het product vier keer zo klein. Dat kan niet in dit model.', 'Deeltjes bewegen gemiddeld even snel, maar in minder ruimte botsen ze vaker tegen een stukje wand. De druk blijft dus niet gelijk.', null],
  },
  {
    id: 'toepassing', type: 'work', completion: 'button', section: 'Toepassing', title: 'Bereken de einddruk',
    instructions: ['Een cilinder bevat 90 mL gas bij 120 kPa absolute druk. Bij dezelfde temperatuur en hoeveelheid gas gaat het volume naar 60 mL.', 'Voorspel eerst de richting van de drukverandering. Bereken dan de einddruk met eenheid en controleer of ze bij je voorspelling past.'],
    support: [String.raw`Gebruik \(p_2 = p_1 \cdot V_1/V_2\). Beide volumes staan in dezelfde eenheid; de verhouding heeft geen eenheid.`],
    next: 'Gemaakt, verder',
  },
]
