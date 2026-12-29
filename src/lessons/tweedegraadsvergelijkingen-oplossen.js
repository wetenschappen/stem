// Wiskunde 4e jaar · II-WisS''-d LPD 33 (tweedegraadsvergelijkingen algebraïsch oplossen).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe los je een tweedegraadsvergelijking algebraïsch op?',
  objectives: [
    { prefix: 'Ik kan een tweedegraadsvergelijking ', verb: 'oplossen', suffix: ' door een gemeenschappelijke factor af te zonderen en door een merkwaardig product te herkennen.' },
    { prefix: 'Ik kan de ', verb: 'discriminant', suffix: ' berekenen en de oplossingen vinden met x = (−b ± √D)/(2a).' },
    { prefix: 'Ik kan het aantal oplossingen ', verb: 'interpreteren', suffix: ' met het teken van D en oplossingen in een context controleren.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'negatief-kwadraat',
              prompt: 'Bereken (−4)² en −4². Leg uit waarom de uitkomsten verschillen.',
              visualization: { type: 'arithmetic', expression: '(-4)^2' },
              answer: String.raw`\((-4)^2=(-4)\cdot(-4)=16\), want de haakjes laten het minteken meetellen in het kwadraat. \(-4^2=-(4^2)=-16\), want de macht gaat vóór het minteken.`,
            },
            {
              id: 'ontbinden',
              prompt: 'Ontbind in factoren: x² + 5x en x² − 9.',
              answer: String.raw`\(x^2+5x=x(x+5)\) (gemeenschappelijke factor \(x\)) en \(x^2-9=(x-3)(x+3)\) (verschil van twee kwadraten).`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Tweedegraadsvergelijkingen oplossen',
          slides: [
            {
              layout: 'title', title: 'Tweedegraadsvergelijkingen oplossen',
              subtitle: 'Ontbinden in factoren en de discriminant.',
            },
            {
              layout: 'predict', title: 'Mag je delen door x?',
              question: 'Los op: x² − 5x = 0. Een leerling deelt beide leden door x en krijgt x = 5. Is dat volledig?',
              revealText: 'Nee. Je mag niet zomaar door x delen: als x = 0, mag je niet delen en verlies je de oplossing x = 0. Ontbind liever: x(x − 5) = 0, dus x = 0 of x = 5.',
            },
            {
              layout: 'definition', title: 'Wat is een tweedegraadsvergelijking?',
              term: 'Tweedegraadsvergelijking',
              formula: 'a·x² + b·x + c = 0, met a ≠ 0',
              explanation: 'Een vergelijking van de tweede graad in x. Schrijf ze eerst in de vorm ax² + bx + c = 0.',
              conditions: [
                'Breng alle termen naar één lid, zodat het rechterlid 0 is.',
                'a ≠ 0: anders is het een eerstegraadsvergelijking.',
                'Het aantal reële oplossingen hangt af van het teken van de discriminant D = b² − 4ac.',
              ],
              examples: [
                { formula: 'x² − 5x + 6 = 0', note: 'a = 1, b = −5, c = 6' },
              ],
            },
            {
              layout: 'steps', title: 'Volgorde van technieken',
              steps: [
                { text: 'Breng alles naar één lid: ax² + bx + c = 0.' },
                { text: 'Gemeenschappelijke factor? Zonder ze af: x² − 7x = x(x − 7) = 0.' },
                { text: 'Merkwaardig product? x² − 9 = (x − 3)(x + 3) = 0 en x² − 6x + 9 = (x − 3)² = 0.' },
                { text: 'Anders: bereken D = b² − 4ac en gebruik x = (−b ± √D)/(2a).' },
                { text: 'Controleer de oplossingen in de oorspronkelijke vergelijking.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: de discriminant',
              steps: [
                { formula: String.raw`\(x^2 + 2x - 3 = 0: \quad a=1,\ b=2,\ c=-3\)`, annotation: 'Herken a, b en c.' },
                { formula: String.raw`\(D = b^2 - 4ac = 2^2 - 4\cdot 1\cdot(-3) = 4 + 12 = 16\)`, annotation: 'Let op: −4·1·(−3) = +12.' },
                { formula: String.raw`\(x = \frac{-b \pm \sqrt{D}}{2a} = \frac{-2 \pm \sqrt{16}}{2}\)`, annotation: 'D = 16 > 0: twee verschillende reële oplossingen.' },
                { formula: String.raw`\(x_1 = \frac{-2 + 4}{2} = 1,\quad x_2 = \frac{-2 - 4}{2} = -3\)`, annotation: 'Controle: 1² + 2·1 − 3 = 0 en (−3)² + 2·(−3) − 3 = 0.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: ontbinden in factoren',
              steps: [
                { formula: String.raw`\(x^2 - 7x = 0\)`, annotation: 'Gemeenschappelijke factor x afzonderen.' },
                { formula: String.raw`\(x(x - 7) = 0\)`, annotation: 'Een product is 0 als minstens één factor 0 is.' },
                { formula: String.raw`\(x = 0 \quad\text{of}\quad x = 7\)`, annotation: 'Twee oplossingen.' },
                { formula: String.raw`\(x^2 - 9 = (x - 3)(x + 3) = 0\)`, annotation: 'Merkwaardig product: x = 3 of x = −3.' },
              ],
            },
            {
              layout: 'steps', title: 'De drie gevallen van de discriminant',
              steps: [
                { text: 'D > 0: twee verschillende reële oplossingen, bijvoorbeeld x² − 4 = 0 → x = 2 of x = −2 (D = 16).' },
                { text: 'D = 0: precies één reële oplossing, bijvoorbeeld x² − 6x + 9 = (x − 3)² = 0 → x = 3 (D = 0).' },
                { text: 'D < 0: geen reële oplossing, bijvoorbeeld x² + 1 = 0 → D = −4 < 0.' },
                { text: 'In een context kan één oplossing wegvallen: een lengte of een aantal is nooit negatief.' },
              ],
            },
            {
              layout: 'predict', title: 'Context: oppervlakte',
              question: 'Een rechthoek heeft oppervlakte 40 m². De lengte is 3 m groter dan de breedte. Stel x = breedte. Los x(x + 3) = 40 op. Welke oplossing telt?',
              revealText: 'x² + 3x − 40 = 0 geeft D = 9 + 160 = 169, dus x = (−3 + 13)/2 = 5 of x = (−3 − 13)/2 = −8. De breedte kan niet negatief zijn, dus x = 5 m: breedte 5 m en lengte 8 m.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Los de vergelijkingen op',
          heading: 'Bereken eerst op papier.',
          prompt: String.raw`Reken eerst op papier en typ daarna de exacte waarde. Gebruik bij breuken de vorm teller/noemer, zoals 1/2. Controleer je oplossingen in de oorspronkelijke vergelijking.`,
          lab: {
            type: 'arithmetic',
            problems: [
              {
                id: 'discriminant-1',
                expression: '(-5)^2 - 4*1*6',
                steps: [
                  {
                    prompt: 'Los op: x² − 5x + 6 = 0. Bereken D = b² − 4ac.',
                    expected: '(-5)^2 - 4*1*6',
                    hint: 'a = 1, b = −5, c = 6: vul in b² − 4ac.',
                    explanation: 'D = (−5)² − 4·1·6 = 25 − 24 = 1.',
                  },
                  {
                    prompt: 'Bereken de grootste oplossing: x = (−b + √D) / (2a).',
                    expected: '(5 + sqrt(1)) / 2',
                    hint: '−b = 5, √D = √1 = 1 en 2a = 2.',
                    explanation: 'x = (5 + 1) / 2 = 3.',
                  },
                  {
                    prompt: 'Bereken de kleinste oplossing: x = (−b − √D) / (2a).',
                    expected: '(5 - sqrt(1)) / 2',
                    hint: 'Trek √D af in de teller.',
                    explanation: 'x = (5 − 1) / 2 = 2. Controle: 2² − 5·2 + 6 = 0.',
                  },
                ],
              },
              {
                id: 'discriminant-2',
                expression: '3^2 - 4*2*(-2)',
                steps: [
                  {
                    prompt: 'Los op: 2x² + 3x − 2 = 0. Bereken D = b² − 4ac.',
                    expected: '3^2 - 4*2*(-2)',
                    hint: 'a = 2, b = 3, c = −2: let op −4·2·(−2) = +16.',
                    explanation: 'D = 3² − 4·2·(−2) = 9 + 16 = 25.',
                  },
                  {
                    prompt: 'Bereken de grootste oplossing.',
                    expected: '(-3 + sqrt(25)) / 4',
                    hint: 'x = (−3 + √25) / (2·2).',
                    explanation: 'x = (−3 + 5) / 4 = 2/4 = 1/2.',
                  },
                  {
                    prompt: 'Bereken de kleinste oplossing.',
                    expected: '(-3 - sqrt(25)) / 4',
                    hint: 'x = (−3 − √25) / 4.',
                    explanation: 'x = (−3 − 5) / 4 = −8/4 = −2.',
                  },
                ],
              },
              {
                id: 'factor-afzonderen',
                expression: '7',
                steps: [
                  {
                    prompt: 'Los op: x² − 7x = 0 door x af te zonderen. Bereken de grootste oplossing.',
                    expected: '7',
                    hint: 'x² − 7x = x(x − 7) = 0: een product is 0 als x = 0 of x − 7 = 0.',
                    explanation: 'De oplossingen zijn x = 0 en x = 7; de grootste is 7.',
                  },
                  {
                    prompt: 'Controleer via de discriminant: bereken D = (−7)² − 4·1·0.',
                    expected: '(-7)^2 - 4*1*0',
                    hint: 'a = 1, b = −7, c = 0.',
                    explanation: 'D = 49 − 0 = 49.',
                  },
                  {
                    prompt: 'Bereken nu de grootste oplossing met (−b + √D) / (2a).',
                    expected: '(7 + sqrt(49)) / 2',
                    hint: '−b = 7, √D = √49 = 7 en 2a = 2.',
                    explanation: 'x = (7 + 7) / 2 = 7; de andere oplossing is (7 − 7) / 2 = 0.',
                  },
                ],
              },
              {
                id: 'geen-rele-oplossing',
                expression: '1^2 - 4*1*2',
                steps: [
                  {
                    prompt: 'Los op: x² + x + 2 = 0. Bereken D = b² − 4ac. Is D positief, nul of negatief?',
                    expected: '1^2 - 4*1*2',
                    hint: 'a = 1, b = 1, c = 2: D = 1² − 4·1·2.',
                    explanation: 'D = 1 − 8 = −7 < 0: geen reële oplossing.',
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Los op en controleer',
          heading: 'Werk in je schrift.',
          instructions: [
            'Los op door een gemeenschappelijke factor af te zonderen: 3x² − 12x = 0.',
            'Los op met een merkwaardig product: x² − 25 = 0.',
            'Los op: x² + 6x + 9 = 0. Hoeveel oplossingen zijn er?',
            'Los op met de discriminant: x² + 4x − 21 = 0.',
            'Een rechthoek heeft oppervlakte 24 m². De lengte is 2 m langer dan de breedte. Stel de breedte voor door x. (a) Stel de vergelijking op. (b) Los ze op. (c) Waarom valt één oplossing weg? Geef lengte en breedte.',
            'Een leerling lost x² + 3x − 10 = 0 op en schrijft D = 3² − 4·1·10 = 9 − 40 = −31, dus geen oplossingen. Wat gaat fout? Verbeter.',
          ],
          extraInstructions: [
            'Een rechthoekige tuin heeft omtrek 34 m en oppervlakte 60 m². Stel de breedte voor door x; de lengte is dan 17 − x. Stel de vergelijking op en bereken de afmetingen van de tuin.',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Los op',
          prompt: String.raw`Los op in \(\mathbb{R}\): \(x^2 - x - 12 = 0\). Welke oplossingen heeft de vergelijking?`,
          options: [
            String.raw`\(x = 4 \text{ of } x = -3\)`,
            String.raw`\(x = -4 \text{ of } x = 3\)`,
            String.raw`\(x = 12 \text{ of } x = -1\)`,
            'geen reële oplossing',
          ],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
