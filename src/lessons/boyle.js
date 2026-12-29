// Zelfgeschreven compacte voorbeeldles; geen handboek of klaslijst nodig.
export const board = {
  subject: 'Fysica',
  tools: {
    geogebra: {
      title: 'Druk-volumegrafiek',
      link: { label: 'GeoGebra', href: 'https://www.geogebra.org/graphing' },
      instruction: String.raw`Voer \(y=10800/x\) in en bekijk het deel met \(x>0\).`,
    },
    desmos: {
      title: 'Druk bij een gekozen volume',
      link: { label: 'Desmos', href: 'https://www.desmos.com/calculator' },
      instruction: String.raw`Voer \(f(x)=10800/x\) in. Gebruik een volume in mL als invoer voor \(f\).`,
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
    { id: 'A', title: 'Instap', time: '15 min', cards: [
      {
        id: 'voorspel', kind: 'recall', title: 'Voorspel de druk', thinkSeconds: 40,
        questions: [
          {
            id: 'temperatuur',
            visualization: { type: 'gas-volume', beforeVolume: '100 mL', afterVolume: '50 mL', warmer: false },
            situation: 'In beide toestanden blijft de temperatuur gelijk.',
            situationEmphasis: ['temperatuur gelijk'],
            prompt: 'Wat zegt gelijke temperatuur over de gemiddelde snelheid van de gasdeeltjes?',
            promptEmphasis: ['gelijke temperatuur', 'gemiddelde snelheid'],
            answer: 'Bij gelijke temperatuur bewegen de gasdeeltjes gemiddeld even snel.',
          },
          {
            id: 'druk',
            prompt: 'Bij gelijke temperatuur krijgt hetzelfde gas half zoveel ruimte. Wat gebeurt er met de druk?',
            promptEmphasis: ['half zoveel ruimte', 'druk'],
            answer: 'In het ideale gasmodel verdubbelt de absolute druk. De deeltjes botsen vaker per seconde tegen hetzelfde stukje wand.',
          },
        ],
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
    { id: 'B', title: 'Verwerken', time: '30 min', cards: [
      {
        id: 'lab', kind: 'lab', title: 'Onderzoek druk en volume',
        heading: 'Verander het volume van het gas.', headingEmphasis: ['volume'],
        prompt: 'Kijk wat er met de druk gebeurt als het gas minder of meer ruimte krijgt.',
        promptEmphasis: ['druk'],
        lab: {
          type: 'inverse-proportion',
          c: 10800,
          x: 90,
          xMin: 30,
          xMax: 120,
          step: 10,
          domain: [0, 130],
          range: [0, 380],
          symbolX: 'V',
          symbolY: 'p',
          nameX: 'volume',
          nameY: 'druk',
          unitX: 'mL',
          unitY: 'kPa',
          xLabel: 'V (mL)',
          yLabel: 'p (kPa)',
          tableValues: [30, 60, 90, 120],
        },
      },
      {
        id: 'schets', kind: 'paper', title: 'Teken de twee toestanden',
        heading: 'Teken in je schrift twee even brede cilinders.', headingEmphasis: ['even brede cilinders'],
        instructions: [
          'Maak het tweede gasvak half zo hoog als het eerste.',
          'Teken in beide gasvakken evenveel stippen.',
          'Noteer wat gelijk blijft. Leg uit waar de druk hoger is en waarom.',
        ],
        instructionEmphasis: [['half zo hoog'], ['evenveel stippen'], ['wat gelijk blijft', 'druk hoger']],
        extraInstructions: ['Teken nog een toestand met hetzelfde gasvolume maar een hogere temperatuur. Voorspel wat er met de druk gebeurt.'],
      },
    ] },
    { id: 'C', title: 'Afsluiting', time: '5 min', cards: [
      {
        id: 'exit', kind: 'exit', title: 'Beantwoord het exitticket',
        visualization: { type: 'gas-volume', beforeVolume: '100 mL', afterVolume: '50 mL', warmer: true, showTemperatureLabel: false },
        prompt: 'Verdubbelt de druk precies?', promptEmphasis: ['druk'],
        options: [
          'Ja, want het volume halveert.',
          'Nee, want de temperatuur verandert.',
          'Ja, want het gas wordt warmer.',
          'Nee, want er zijn evenveel deeltjes.',
        ], answerIndex: 1,
      },
      { id: 'terugblik', kind: 'reflection', title: 'Terug naar de doelen' },
    ] },
  ],
}
