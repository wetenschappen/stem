// Wiskunde 3e jaar · II-WisS''-d LPD 7 (rekenen met reële getallen).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe reken je exact met vierkantswortels, machten en wetenschappelijke schrijfwijze?',
  objectives: [
    { prefix: 'Ik kan de rekenregels voor vierkantswortels ', verb: 'toepassen', suffix: ' en een product of quotiënt exact vereenvoudigen.' },
    { prefix: 'Ik kan een noemer ', verb: 'wortelvrij maken', suffix: '.' },
    { prefix: 'Ik kan machten met gehele exponenten berekenen, schatten en getallen in wetenschappelijke schrijfwijze ', verb: 'noteren', suffix: '.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'macht',
              prompt: String.raw`Bereken \(2^3\) en \((2^3)^2\). Welke regel gebruik je?`,
              visualization: { type: 'arithmetic', expression: '2^3' },
              answer: String.raw`\(2^3=2\cdot 2\cdot 2=8\) en \((2^3)^2=8^2=64=2^6\). Bij een macht van een macht vermenigvuldig je de exponenten: \((a^m)^n=a^{m\cdot n}\).`,
            },
            {
              id: 'wortel-som',
              prompt: String.raw`Bereken \(\sqrt{36}\) en \(\sqrt{9}+\sqrt{16}\). Zijn de twee uitkomsten gelijk? Leg uit.`,
              answer: String.raw`\(\sqrt{36}=6\), maar \(\sqrt{9}+\sqrt{16}=3+4=7\). De uitkomsten zijn niet gelijk. Bovendien is \(\sqrt{9+16}=\sqrt{25}=5\), dus ook \(\sqrt{9+16}\neq\sqrt{9}+\sqrt{16}\): je mag een wortel niet splitsen over een som.`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Rekenregels voor wortels en machten',
          slides: [
            {
              layout: 'title', title: 'Rekenen met reële getallen',
              subtitle: 'Wortels, machten, schatten en wetenschappelijke schrijfwijze.',
            },
            {
              layout: 'predict', title: 'Mag je de wortel splitsen?',
              question: 'Is √(9 + 16) gelijk aan √9 + √16? Bereken beide.',
              revealText: '√(9 + 16) = √25 = 5, maar √9 + √16 = 3 + 4 = 7. Ze zijn niet gelijk: je mag een vierkantswortel niet splitsen over een som. De regel √(a · b) = √a · √b geldt wel voor producten (voor a, b ≥ 0).',
            },
            {
              layout: 'steps', title: 'Rekenregels voor vierkantswortels (a ≥ 0, b > 0)',
              steps: [
                { text: '√(a · b) = √a · √b: de wortel van een product is het product van de wortels. Voorbeeld: √4 · √9 = 2 · 3 = 6 = √36.' },
                { text: '√(a / b) = √a / √b: de wortel van een quotiënt is het quotiënt van de wortels. Voorbeeld: √144 / √4 = 12 / 2 = 6 = √36.' },
                { text: '√(a²) = |a|: de wortel van een kwadraat is de absolute waarde. Voorbeeld: √((−5)²) = √25 = 5 = |−5|.' },
                { text: '√a · √a = a voor a ≥ 0. Voorbeeld: √7 · √7 = 7.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: vereenvoudig √8',
              steps: [
                { formula: String.raw`\(\sqrt{8}\)`, annotation: 'Zoek het grootste kwadraat dat 8 deelt.' },
                { formula: String.raw`\(\sqrt{4\cdot 2}\)`, annotation: '8 = 4 · 2 en 4 is een kwadraat.' },
                { formula: String.raw`\(\sqrt{4}\cdot\sqrt{2}\)`, annotation: 'Gebruik √(a · b) = √a · √b.' },
                { formula: String.raw`\(2\sqrt{2}\)`, annotation: '√4 = 2.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: noemer wortelvrij maken',
              steps: [
                { formula: String.raw`\(\frac{1}{\sqrt{2}}\)`, annotation: 'De noemer bevat een wortel.' },
                { formula: String.raw`\(\frac{1\cdot\sqrt{2}}{\sqrt{2}\cdot\sqrt{2}}\)`, annotation: 'Vermenigvuldig teller en noemer met √2.' },
                { formula: String.raw`\(\frac{\sqrt{2}}{2}\)`, annotation: '√2 · √2 = 2.' },
                { formula: String.raw`\(\frac{\sqrt{2}}{2}\approx 0{,}707\)`, annotation: 'Controle: 1 : √2 ≈ 0,707.' },
              ],
            },
            {
              layout: 'steps', title: 'Machten met gehele exponenten',
              steps: [
                { text: 'a^n is n keer a vermenigvuldigen: 2³ = 2 · 2 · 2 = 8.' },
                { text: 'a⁰ = 1 voor a ≠ 0: 10⁰ = 1.' },
                { text: 'a⁻ⁿ = 1 / aⁿ: 2⁻³ = 1/8 en 10⁻² = 1/100.' },
                { text: 'Macht van een macht: (a^m)^n = a^(m · n). Voorbeeld: (2³)² = 2⁶ = 64.' },
              ],
            },
            {
              layout: 'steps', title: 'Wetenschappelijke schrijfwijze en afronden',
              steps: [
                { text: 'Wetenschappelijke schrijfwijze: a × 10ⁿ met 1 ≤ |a| < 10 en n een geheel getal. Voorbeeld: 3 450 000 = 3,45 × 10⁶.' },
                { text: 'Klein getal: 0,000 072 = 7,2 × 10⁻⁵.' },
                { text: 'Grootteorde schatten: √50 ligt tussen 7 en 8, want 7² = 49 < 50 < 64 = 8². Dus √50 ≈ 7,07.' },
                { text: 'Rond pas op het einde af op het gevraagde aantal decimalen en controleer of de orde van grootte klopt.' },
              ],
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                '√(a · b) = √a · √b en √(a / b) = √a / √b (a ≥ 0, b > 0).',
                '√(a²) = |a| en √a · √a = a.',
                'Noemer wortelvrij maken: vermenigvuldig teller en noemer met dezelfde wortel.',
                'Wetenschappelijke schrijfwijze: a × 10ⁿ met 1 ≤ |a| < 10.',
              ],
              keyTakeaway: 'Wortels van producten en quotiënten mag je splitsen, wortels van sommen niet. Controleer met een schatting.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Reken exact met wortels',
          heading: 'Reken eerst op papier en typ dan de exacte uitkomst.',
          prompt: String.raw`Typ na elke stap de exacte uitkomst: een geheel getal of een breuk als teller/noemer. De controle vergelijkt de exacte waarde.`,
          lab: {
            type: 'arithmetic',
            problems: [
              {
                id: 'product-van-wortels',
                expression: 'sqrt(4) * sqrt(9)',
                steps: [
                  {
                    prompt: String.raw`Bereken \(\sqrt{4}\).`,
                    expected: 'sqrt(4)',
                    hint: 'Welk getal maal zichzelf is 4?',
                    explanation: String.raw`\(\sqrt{4}=2\).`,
                  },
                  {
                    prompt: String.raw`Bereken \(\sqrt{9}\).`,
                    expected: 'sqrt(9)',
                    hint: 'Welk getal maal zichzelf is 9?',
                    explanation: String.raw`\(\sqrt{9}=3\).`,
                  },
                  {
                    prompt: String.raw`Bereken \(\sqrt{4}\cdot\sqrt{9}\).`,
                    expected: 'sqrt(4) * sqrt(9)',
                    hint: 'Vermenigvuldig 2 en 3, of gebruik √(4 · 9) = √36.',
                    explanation: String.raw`\(\sqrt{4}\cdot\sqrt{9}=2\cdot 3=6=\sqrt{36}\).`,
                  },
                ],
              },
              {
                id: 'quotient-van-wortels',
                expression: 'sqrt(144) / sqrt(4)',
                steps: [
                  {
                    prompt: String.raw`Bereken \(\sqrt{144}\).`,
                    expected: 'sqrt(144)',
                    hint: '12 · 12 = 144.',
                    explanation: String.raw`\(\sqrt{144}=12\).`,
                  },
                  {
                    prompt: String.raw`Bereken \(\sqrt{4}\).`,
                    expected: 'sqrt(4)',
                    hint: '2 · 2 = 4.',
                    explanation: String.raw`\(\sqrt{4}=2\).`,
                  },
                  {
                    prompt: String.raw`Bereken \(\sqrt{144}:\sqrt{4}\).`,
                    expected: 'sqrt(144) / sqrt(4)',
                    hint: 'Deel 12 door 2.',
                    explanation: String.raw`\(\sqrt{144}:\sqrt{4}=12:2=6=\sqrt{144/4}=\sqrt{36}\).`,
                  },
                ],
              },
              {
                id: 'som-van-wortels',
                expression: 'sqrt(9/16) + sqrt(1/16)',
                steps: [
                  {
                    prompt: String.raw`Bereken \(\sqrt{\frac{9}{16}}\). Typ een breuk als teller/noemer.`,
                    expected: 'sqrt(9/16)',
                    hint: '√9 / √16.',
                    explanation: String.raw`\(\sqrt{\frac{9}{16}}=\frac{\sqrt{9}}{\sqrt{16}}=\frac{3}{4}\).`,
                  },
                  {
                    prompt: String.raw`Bereken \(\sqrt{\frac{1}{16}}\). Typ een breuk als teller/noemer.`,
                    expected: 'sqrt(1/16)',
                    hint: '√1 / √16.',
                    explanation: String.raw`\(\sqrt{\frac{1}{16}}=\frac{\sqrt{1}}{\sqrt{16}}=\frac{1}{4}\).`,
                  },
                  {
                    prompt: String.raw`Bereken \(\sqrt{\frac{9}{16}}+\sqrt{\frac{1}{16}}\).`,
                    expected: 'sqrt(9/16) + sqrt(1/16)',
                    hint: 'Tel 3/4 en 1/4 op.',
                    explanation: String.raw`\(\frac{3}{4}+\frac{1}{4}=1\).`,
                  },
                ],
              },
              {
                id: 'macht-en-wortel',
                expression: '2^3 * sqrt(25)',
                steps: [
                  {
                    prompt: String.raw`Bereken \(2^3\).`,
                    expected: '2^3',
                    hint: '2 · 2 · 2.',
                    explanation: String.raw`\(2^3=2\cdot 2\cdot 2=8\).`,
                  },
                  {
                    prompt: String.raw`Bereken \(\sqrt{25}\).`,
                    expected: 'sqrt(25)',
                    hint: '5 · 5 = 25.',
                    explanation: String.raw`\(\sqrt{25}=5\).`,
                  },
                  {
                    prompt: String.raw`Bereken \(2^3\cdot\sqrt{25}\).`,
                    expected: '2^3 * sqrt(25)',
                    hint: 'Vermenigvuldig 8 met 5.',
                    explanation: String.raw`\(2^3\cdot\sqrt{25}=8\cdot 5=40\).`,
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Reken exact met reële getallen',
          heading: 'Werk in je schrift. Schrijf telkens een tussenstap op.',
          instructions: [
            String.raw`Een vierkant heeft oppervlakte \(8\ \text{cm}^2\); de zijde is \(\sqrt{8}\ \text{cm}\). Vereenvoudig exact: \(\sqrt{8}\), \(\sqrt{12}\), \(\sqrt{18}\), \(\sqrt{50}\).`,
            String.raw`Bereken exact: \(\frac{\sqrt{12}}{\sqrt{3}}\), \(\sqrt{50}\cdot\sqrt{2}\), \(\sqrt{3^2}\), \(\sqrt{(-7)^2}\).`,
            String.raw`Maak de noemer wortelvrij: \(\frac{1}{\sqrt{2}}\), \(\frac{5}{\sqrt{5}}\), \(\frac{2}{\sqrt{3}}\).`,
            String.raw`Bereken: \(3^2\), \(3^{-2}\), \((-2)^3\), \(\left(\frac{2}{3}\right)^2\), \(10^0\).`,
            String.raw`Schrijf in wetenschappelijke schrijfwijze of als gewoon getal: 4 500 000; 0,000 32; \(7{,}2\times 10^4\); \(1{,}5\times 10^{-3}\).`,
            String.raw`Foutenanalyse: een leerling schrijft: “\(\sqrt{25+16}=\sqrt{25}+\sqrt{16}=5+4=9\).” Bereken \(\sqrt{41}\) (afgerond op twee decimalen) en toon aan dat de uitkomst niet 9 is. Welke rekenregel mag hij niet gebruiken?`,
          ],
          extraInstructions: [
            String.raw`Bereken exact: \(\sqrt{12}+\sqrt{27}-\sqrt{48}\).`,
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Bereken exact',
          prompt: String.raw`Bereken exact: \(\sqrt{\frac{9}{25}}\cdot\sqrt{100}\).`,
          visualization: { type: 'arithmetic', expression: 'sqrt(9/25) * sqrt(100)' },
          options: [String.raw`\(6\)`, String.raw`\(\frac{3}{5}\)`, String.raw`\(10\)`, String.raw`\(30\)`],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
