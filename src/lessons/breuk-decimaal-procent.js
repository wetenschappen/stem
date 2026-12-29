// Wiskunde 1e graad A-stroom · I-Wis-a LPD 9 (Breuk, decimaal getal en procent).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe zet je een breuk om in een decimaal getal en een procent?',
  objectives: [
    { prefix: 'Ik kan een breuk ', verb: 'omzetten', suffix: ' naar een decimaal getal en naar een procent.' },
    { prefix: 'Ik kan een decimaal getal en een procent ', verb: 'omzetten', suffix: ' naar een breuk.' },
    { prefix: 'Ik kan ', verb: 'uitleggen', suffix: ' waarom een repeterende decimaal niet exact gelijk is aan een eindige decimaal.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'pizza',
              prompt: 'Een pizza is in 4 gelijke stukken verdeeld. Je eet 3 stukken. Welke breuk, welk decimaal getal en welk procent heb je dan gegeten?',
              visualization: { type: 'arithmetic', expression: '3/4' },
              answer: String.raw`Je hebt \(\frac{3}{4}\) gegeten. \(\frac{3}{4} = 3 : 4 = 0{,}75 = 75\%\).`,
            },
            {
              id: 'drie-derde',
              prompt: 'Waarom is 0,33 niet exact gelijk aan 1/3? Leg uit.',
              answer: String.raw`\(\frac{1}{3} = 1 : 3 = 0{,}333\ldots\): de 3 herhaalt zich eindeloos. \(0{,}33 = \frac{33}{100}\) en \(0{,}33 \cdot 3 = 0{,}99 \ne 1\). De breuk \(\frac{1}{3}\) is exact, 0,33 is maar een afgeronde decimaal.`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Drie schrijfwijzen van hetzelfde getal',
          slides: [
            { layout: 'title', title: 'Breuk, decimaal getal en procent', subtitle: 'Drie schrijfwijzen van hetzelfde getal.' },
            {
              layout: 'predict', title: 'Hetzelfde getal?',
              question: 'Schrijf 3/4 als decimaal getal en als procent. Is 0,75 hetzelfde als 75 %?',
              revealText: '3 : 4 = 0,75 en 0,75 × 100 = 75. Dus 3/4 = 0,75 = 75 %. Ja, het is hetzelfde getal in drie schrijfwijzen.',
            },
            {
              layout: 'steps', title: 'Zo zet je om',
              steps: [
                { text: 'Breuk → decimaal getal: deel de teller door de noemer, bijvoorbeeld 3/4 = 3 : 4 = 0,75.' },
                { text: 'Decimaal getal → procent: vermenigvuldig met 100 en zet er % bij: 0,75 → 75 %.' },
                { text: 'Procent → decimaal getal: deel door 100: 75 % → 0,75.' },
                { text: 'Procent → breuk: schrijf als breuk met noemer 100 en vereenvoudig: 75 % = 75/100 = 3/4.' },
                { text: 'Breuk → procent: eerst naar een decimaal getal, dan × 100.' },
              ],
            },
            {
              layout: 'value-table', title: 'Veel voorkomende breuken en procenten',
              xLabel: 'breuk', yLabel: 'procent',
              formula: 'breuk · 100 = procent',
              rows: [
                { x: '1/2', y: '50 %' },
                { x: '1/4', y: '25 %' },
                { x: '3/4', y: '75 %', highlight: true },
                { x: '1/5', y: '20 %' },
                { x: '1/8', y: '12,5 %' },
              ],
              note: 'Decimale vorm: 1/2 = 0,5 · 1/4 = 0,25 · 3/4 = 0,75 · 1/5 = 0,2 · 1/8 = 0,125',
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: 3/4 als procent',
              steps: [
                { formula: String.raw`\(\frac{3}{4} = 3 : 4 = 0{,}75\)`, annotation: 'Deel de teller door de noemer.' },
                { formula: String.raw`\(0{,}75 \cdot 100 = 75\)`, annotation: 'Vermenigvuldig met 100 voor procenten.' },
                { formula: String.raw`\(\frac{3}{4} = 0{,}75 = 75\%\)`, annotation: 'Drie schrijfwijzen van hetzelfde getal.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: 12,5 % als breuk',
              steps: [
                { formula: String.raw`\(12{,}5\% = \frac{12{,}5}{100}\)`, annotation: 'Procent betekent: deel door 100.' },
                { formula: String.raw`\(\frac{12{,}5}{100} = \frac{125}{1000}\)`, annotation: 'Vermenigvuldig teller en noemer met 10, zodat je gehele getallen krijgt.' },
                { formula: String.raw`\(\frac{125}{1000} = \frac{1}{8}\)`, annotation: 'Deel teller en noemer door 125: 125 : 125 = 1 en 1000 : 125 = 8.' },
              ],
            },
            {
              layout: 'steps', title: 'Repeterende decimalen zijn niet exact',
              steps: [
                { text: '1/3 = 0,333… en 2/3 = 0,666…: de cijfers herhalen zich eindeloos.' },
                { text: '1/6 = 0,1666… en 1/7 = 0,142857142857…' },
                { text: '0,33 is afgerond: 0,33 × 3 = 0,99 ≠ 1. Schrijf bij exacte berekeningen de breuk 1/3.' },
                { text: 'In het lab typ je voor 1/3 de breuk 1/3. Een afgeronde decimaal zoals 0,33 wordt niet aanvaard.' },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Zet om tussen breuk, decimaal getal en procent', heading: 'Werk eerst op papier.',
          prompt: 'De controle vergelijkt de exacte waarde: 3/4, 0,75 en 75/100 zijn gelijk. Schrijf de gevraagde vorm ook op papier; de leerkracht controleert de vorm in je schrift.',
          lab: {
            type: 'arithmetic',
            problems: [
              {
                id: 'breuk-naar-procent',
                expression: '3/4',
                steps: [
                  {
                    prompt: String.raw`Schrijf \(\frac{3}{4}\) als procent: vermenigvuldig \(\frac{3}{4}\) met 100. Typ het getal zonder %.`,
                    expected: '3/4 * 100',
                    hint: String.raw`\(\frac{3}{4} = 0{,}75\). Vermenigvuldig met 100.`,
                    explanation: '3/4 × 100 = 75. Dus 3/4 = 75 %.',
                  },
                ],
              },
              {
                id: 'decimaal-naar-procent',
                expression: '0.35',
                steps: [
                  {
                    prompt: 'Schrijf 0,35 als procent (typ het getal zonder %).',
                    expected: '0.35 * 100',
                    hint: 'Vermenigvuldig een decimaal getal met 100 om procenten te krijgen.',
                    explanation: '0,35 × 100 = 35. Dus 0,35 = 35 %.',
                  },
                ],
              },
              {
                id: 'procent-naar-breuk',
                expression: '12.5%',
                steps: [
                  {
                    prompt: 'Schrijf 12,5 % als breuk: bereken 12,5 : 100. Typ de exacte waarde.',
                    expected: '12.5 / 100',
                    hint: 'Procent betekent per honderd: deel door 100.',
                    explanation: '12,5 : 100 = 125/1000 = 1/8.',
                  },
                  {
                    prompt: 'Typ de vereenvoudigde breuk met teller 1.',
                    expected: '1/8',
                    hint: '125 en 1000 deel je door 125.',
                    explanation: '125 : 125 = 1 en 1000 : 125 = 8, dus 12,5 % = 1/8.',
                  },
                ],
              },
              {
                id: 'breuk-naar-decimaal',
                expression: '2/5',
                steps: [
                  {
                    prompt: String.raw`Schrijf \(\frac{2}{5}\) als decimaal getal: bereken 2 : 5.`,
                    expected: '2/5',
                    hint: 'Deel de teller door de noemer.',
                    explanation: '2 : 5 = 0,4.',
                  },
                  {
                    prompt: 'Typ het decimaal getal met een komma.',
                    expected: '0.4',
                    hint: '4 tienden is 0,4.',
                    explanation: '2/5 = 0,4 = 40 %.',
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Zet om en verklaar', heading: 'Schrijf alle tussenstappen op.',
          instructions: [
            String.raw`Schrijf als procent: \(\frac{1}{8}\), \(\frac{2}{5}\) en \(\frac{7}{10}\).`,
            String.raw`Schrijf als decimaal getal: \(\frac{1}{4}\), \(\frac{3}{8}\) en \(\frac{9}{20}\).`,
            String.raw`Schrijf als vereenvoudigde breuk: 60 %, 7,5 % en 125 %.`,
            String.raw`Orden van klein naar groot: \(0{,}58\), \(\frac{3}{5}\), 62 % en \(\frac{2}{3}\). Schrijf telkens de decimale waarde.`,
            'In een klas van 25 leerlingen dragen 10 leerlingen een bril. Welk percentage van de klas is dat? Schrijf ook de breuk in de eenvoudigste vorm.',
            String.raw`Foutenanalyse: een leerling schrijft: “\(\frac{2}{5} = 0{,}25\), want 5 : 2 = 2,5 en dan zet je de komma één plaats naar links.” Wat gaat fout? Verbeter.`,
          ],
          extraInstructions: [
            String.raw`Bewijs met een berekening waarom \(\frac{1}{3}\) niet gelijk is aan 0,33. Welke breuk hoort wel bij 0,333…?`,
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Zet een breuk om in procent',
          prompt: String.raw`Schrijf \(\frac{7}{8}\) als procent.`,
          visualization: { type: 'arithmetic', expression: '7/8' },
          options: ['78 %', '8,75 %', '87,5 %', '0,875 %'],
          answerIndex: 2,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
