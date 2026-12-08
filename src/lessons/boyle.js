// Zelfgeschreven compacte voorbeeldles; geen handboek of klaslijst nodig.
export const board = {
  subject: 'Fysica',
  tools: {
    links: [{ label: 'GeoGebra · grafische rekenmachine', href: 'https://www.geogebra.org/graphing' }],
    solution: {
      title: 'Correctiesleutel · voorbeeld',
      paragraphs: [
        'In het leerpad neemt het volume af van 90 mL tot 60 mL. Bij dezelfde temperatuur en hoeveelheid gas neemt de absolute druk toe.',
        String.raw`\(p_2 = 120\,\mathrm{kPa} \cdot \frac{90\,\mathrm{mL}}{60\,\mathrm{mL}} = 180\,\mathrm{kPa}\).`,
      ],
    },
  },
  title: 'Wat gebeurt er met de druk als je een gas samendrukt?',
  objectives: [
    { title: 'Verklaren', goal: 'Ik kan verklaren waarom samendrukken bij gelijke temperatuur de gasdruk verhoogt.', evidence: 'Ik vergelijk de botsingen tegen de wand in twee schetsen.' },
    { title: 'Voorspellen en rekenen', goal: 'Ik kan de druk voorspellen en berekenen bij een andere begin- en eindtoestand.', evidence: 'Ik noteer de einddruk met eenheid en vergelijk ze met mijn voorspelling.' },
  ],
  phases: [
    { id: 'A', title: 'Instap', time: '5 min', cards: [
      {
        id: 'voorspel', kind: 'recall', title: 'Voorspel de druk', thinkSeconds: 40,
        prompt: 'Een afgesloten hoeveelheid gas krijgt half zoveel ruimte. De temperatuur blijft gelijk. Wat verwacht je voor de druk?',
        cue: 'Denk eerst zelf. Leg daarna je voorspelling uit met botsingen tegen de wand.',
        answer: 'De absolute druk verdubbelt in het ideale gasmodel. Evenveel deeltjes bewegen gemiddeld even snel in minder ruimte en botsen vaker per seconde tegen een stukje wand.',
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
      { id: 'schets', kind: 'paper', title: 'Teken de twee toestanden', instructions: [
        'Teken in je schrift twee cilinders met gelijke breedte. Teken het gasvak van de tweede cilinder half zo hoog.',
        'Teken in beide gasvakken evenveel stippen. Noteer wat gelijk blijft en leg in één zin uit in welke cilinder de druk hoger is.',
      ] },
      { id: 'leerpad', kind: 'guided', title: 'Oefen stap voor stap', path: 'leerpaden/boyle/', prompt: 'Werk zelfstandig: lees het model, controleer je begrip en reken in je schrift. Hou je uitwerking klaar voor de afsluiting.' },
    ] },
    { id: 'C', title: 'Afsluiting', time: '5 min', cards: [
      {
        id: 'exit', kind: 'exit', title: 'Beantwoord het exitticket',
        prompt: 'Het volume halveert, maar het gas warmt ook op. Kun je nu uit de wet van Boyle besluiten dat de druk precies verdubbelt?',
        cue: 'Kies voor jezelf. Toon op teken het nummer van je antwoord met je vingers.',
        options: ['Ja, een half volume geeft altijd dubbele druk.', 'Nee, de temperatuur blijft niet gelijk.'], answerIndex: 1,
        answer: 'De wet van Boyle geldt alleen bij dezelfde temperatuur en hoeveelheid gas. Je kunt uit die wet dus niet besluiten dat de druk precies verdubbelt.',
      },
      { id: 'terugblik', kind: 'reflection', title: 'Terug naar de doelen', prompt: 'Wijs in je schrift aan waar je de druk verklaart en waar je ze berekent. Geef daarna aan wat al zelfstandig lukt.' },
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
  retryAdvice: 'Kijk terug naar het model in stap 1. Kies daarna opnieuw en controleer je antwoord.',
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
    id: 'model', type: 'read', activity: 'model', section: 'Model', source: 'Model op het scherm', title: 'Zoek wat gelijk blijft',
    instructions: [
      String.raw`Bij dezelfde temperatuur en hoeveelheid ideaal gas geldt \(p_1 V_1 = p_2 V_2\). Daarbij is \(p\) de absolute druk.`,
      'Vóór: 60 mL en 100 kPa. Na: 30 mL. Voorspel zonder te rekenen: wordt de druk kleiner, gelijk of groter?',
    ],
    next: 'Naar de begripsvraag',
  },
  {
    id: 'begrip', type: 'quiz', section: 'Begrip', source: 'Begripsvraag', title: 'Koppel je voorspelling aan het model',
    question: 'Het volume halveert. Er ontsnapt geen gas en de temperatuur blijft gelijk. Hoe verandert de absolute druk?',
    options: ['Ze halveert.', 'Ze blijft gelijk.', 'Ze verdubbelt.'], answer: 2, final: true,
    correct: 'Juist: half zoveel volume vraagt een dubbel zo grote druk om hetzelfde product te houden.',
    hint: 'Vergelijk het product druk × volume vóór en na.',
    feedbackByOption: ['Als druk én volume halveren, wordt het product vier keer zo klein. Dat kan niet in dit model.', 'Deeltjes bewegen gemiddeld even snel, maar in minder ruimte botsen ze vaker tegen een stukje wand. De druk blijft dus niet gelijk.', null],
  },
  {
    id: 'toepassing', type: 'work', completion: 'button', section: 'Toepassing', source: 'In je schrift', title: 'Bereken de einddruk',
    instructions: ['Een cilinder bevat 90 mL gas bij 120 kPa absolute druk. Bij dezelfde temperatuur en hoeveelheid gas gaat het volume naar 60 mL.', 'Voorspel eerst de richting van de drukverandering. Bereken dan de einddruk met eenheid en controleer of ze bij je voorspelling past.'],
    support: [String.raw`Gebruik \(p_2 = p_1 \cdot V_1/V_2\). Beide volumes staan in dezelfde eenheid; de verhouding heeft geen eenheid.`],
    next: 'Gemaakt, verder',
  },
]
