// Wiskunde 1e graad A-stroom · I-Wis-a LPD 14 (machten en vierkantswortels).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe bereken je een macht en een vierkantswortel?',
  objectives: [
    { prefix: 'Ik kan ', verb: 'een macht berekenen', suffix: ' door het grondtal als herhaalde factor te gebruiken.' },
    { prefix: 'Ik kan ', verb: 'een negatieve exponent omzetten', suffix: ' door a^(-n) te schrijven als 1/a^n.' },
    { prefix: 'Ik kan ', verb: 'de vierkantswortel van een volkomen kwadraat bepalen', suffix: ' en uitleggen waarom de uitkomst niet negatief is.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Haal op wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'herhaald-vermenigvuldigen',
              prompt: String.raw`Bereken \(2^4\) als herhaald vermenigvuldigen. Schrijf de vermenigvuldiging op.`,
              visualization: { type: 'arithmetic', expression: '2^4' },
              answer: String.raw`\(2^4 = 2 \cdot 2 \cdot 2 \cdot 2 = 16\). Het grondtal 2 komt 4 keer als factor voor.`,
            },
            {
              id: 'wortel-en-kwadraat',
              prompt: String.raw`Welke getallen hebben als kwadraat 49? Waarom is \(\sqrt{49}\) gelijk aan 7 en niet aan −7?`,
              answer: String.raw`\((-7)^2 = 49\) en \(7^2 = 49\), dus zowel 7 als −7 kwadrateren tot 49. Toch is \(\sqrt{49} = 7\): de vierkantswortel is per definitie het niet-negatieve getal waarvan het kwadraat 49 is.`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Machten en vierkantswortels',
          slides: [
            {
              layout: 'title', title: 'Machten en vierkantswortels',
              subtitle: 'Grondtal, exponent en de positieve wortel.',
            },
            {
              layout: 'predict', title: '(−3)² of −3²?',
              question: 'Bereken (−3)² en −3². Zijn de uitkomsten gelijk?',
              revealText: 'Nee. (−3)² = (−3) · (−3) = 9: het minteken hoort bij het grondtal. −3² = −(3 · 3) = −9: de macht gaat voor het minteken.',
            },
            {
              layout: 'definition', title: 'Wat is een macht?',
              term: 'Macht',
              formula: 'a^n',
              explanation: 'In a^n is a het grondtal en n de exponent. De exponent zegt hoe vaak je het grondtal als factor vermenigvuldigt: a^n = a · a · … · a (n factoren).',
              conditions: [
                'a^1 = a en a^0 = 1 voor a ≠ 0.',
                '0^0 is niet gedefinieerd.',
                'a^(-n) = 1/a^n voor a ≠ 0.',
                'Een breuk tot een macht: (a/b)^n = a^n/b^n voor b ≠ 0.',
              ],
              examples: [
                { formula: '2^5 = 2 · 2 · 2 · 2 · 2 = 32', note: 'vijf factoren 2' },
                { formula: '10^(-2) = 1/10² = 1/100', note: 'negatieve exponent' },
                { formula: '(2/3)^3 = 2³/3³ = 8/27', note: 'teller en noemer elk tot de macht' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Een macht met een positieve exponent: 2^5',
              steps: [
                { formula: String.raw`\(2^4 = 2 \cdot 2 \cdot 2 \cdot 2 = 16\)`, annotation: 'Het grondtal 2 staat 4 keer als factor.' },
                { formula: String.raw`\(2^5 = 2^4 \cdot 2\)`, annotation: 'Splits één factor af: je kent 2^4 al.' },
                { formula: String.raw`\(2^5 = 16 \cdot 2 = 32\)`, annotation: 'Vermenigvuldig met het laatste grondtal.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Het minteken: met of zonder haakjes?',
              steps: [
                { formula: String.raw`\((-3)^2 = (-3) \cdot (-3) = 9\)`, annotation: 'De haakjes maken −3 het grondtal.' },
                { formula: String.raw`\(-3^2 = -(3 \cdot 3) = -9\)`, annotation: 'Zonder haakjes is 3 het grondtal en blijft het minteken erbuiten.' },
                { formula: String.raw`\((-3)^2 = 9 \neq -9 = -3^2\)`, annotation: 'De haakjes veranderen de uitkomst.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Macht van een breuk en van 10',
              steps: [
                { formula: String.raw`\(\left(\frac{2}{3}\right)^3 = \frac{2 \cdot 2 \cdot 2}{3 \cdot 3 \cdot 3} = \frac{8}{27}\)`, annotation: 'Teller en noemer elk tot de derde macht: 2³ = 8 en 3³ = 27.' },
                { formula: String.raw`\(10^{-2} = \frac{1}{10^2} = \frac{1}{100} = 0,01\)`, annotation: 'Een negatieve exponent betekent de omgekeerde van de macht.' },
                { formula: String.raw`\(2^0 = 1\)`, annotation: 'Elk getal verschillend van 0 tot de macht 0 is 1.' },
              ],
            },
            {
              layout: 'definition', title: 'Wat is een vierkantswortel?',
              term: 'Vierkantswortel',
              formula: '√a',
              explanation: 'De vierkantswortel van een niet-negatief getal a is het niet-negatieve getal waarvan het kwadraat a is: √a = b betekent b ≥ 0 en b² = a.',
              conditions: [
                '√0 = 0.',
                'Voor a > 0 is er precies één niet-negatieve wortel.',
                'De wortel van een negatief getal bestaat niet in de reële getallen.',
                'Een volkomen kwadraat is het kwadraat van een natuurlijk getal: 0, 1, 4, 9, 16, 25, ...',
              ],
              examples: [
                { formula: '√144 = 12', note: 'want 12² = 144' },
                { formula: '√0 = 0', note: 'want 0² = 0' },
                { formula: '√(9/16) = 3/4', note: 'want (3/4)² = 9/16' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Wetenschappelijke schrijfwijze (uitbreiding)',
              steps: [
                { formula: String.raw`\(3,5 \cdot 10^4 = 3,5 \cdot 10\,000 = 35\,000\)`, annotation: 'Een getal tussen 1 en 10 vermenigvuldigd met een macht van 10.' },
                { formula: String.raw`\(0,0042 = 4,2 \cdot 10^{-3}\)`, annotation: 'De komma schuift 3 plaatsen naar rechts: exponent −3.' },
                { formula: String.raw`\(7\,500\,000 = 7,5 \cdot 10^6\)`, annotation: 'De komma schuift 6 plaatsen naar links: exponent 6.' },
              ],
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'a^n: grondtal a, exponent n; a^n = a · a · … · a (n factoren).',
                'a^0 = 1 (a ≠ 0) en 0^0 is niet gedefinieerd.',
                'a^(-n) = 1/a^n (a ≠ 0).',
                '(−3)² = 9, maar −3² = −9.',
                '√a is de niet-negatieve oplossing van x² = a; √0 = 0.',
                'Wetenschappelijke schrijfwijze: 3,5 · 10^4 = 35000.',
              ],
              keyTakeaway: 'Bepaal eerst wat het grondtal is en controleer daarna of je resultaat positief of negatief moet zijn.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Bereken machten en wortels',
          heading: 'Reken eerst op papier.',
          prompt: 'Werk elke stap eerst op papier uit. Typ een breuk als teller/noemer, bijvoorbeeld 8/27, en druk op Controleer.',
          lab: {
            type: 'arithmetic',
            problems: [
              {
                id: 'machten',
                expression: '2^5',
                steps: [
                  {
                    prompt: String.raw`Deze opgave combineert drie machten. Bereken eerst \(10^{-2}\). Typ de exacte breuk.`,
                    expected: '10^-2',
                    hint: 'a^(-n) = 1/a^n. Hier is a = 10 en n = 2.',
                    explanation: String.raw`\(10^{-2} = \frac{1}{10^2} = \frac{1}{100}\).`,
                  },
                  {
                    prompt: String.raw`Bereken \(2^4\).`,
                    expected: '2^4',
                    hint: '2 · 2 · 2 · 2.',
                    explanation: String.raw`\(2^4 = 16\).`,
                  },
                  {
                    prompt: String.raw`Bereken nu \(2^5 = 2^4 \cdot 2\).`,
                    expected: '2^5',
                    hint: '16 · 2 = 32.',
                    explanation: String.raw`\(2^5 = 16 \cdot 2 = 32\).`,
                  },
                ],
              },
              {
                id: 'minteken',
                expression: '(-3)^2',
                steps: [
                  {
                    prompt: String.raw`Bereken \((-3)^2\).`,
                    expected: '(-3)^2',
                    hint: 'De haakjes maken −3 tot het grondtal: (−3) · (−3).',
                    explanation: String.raw`\((-3)^2 = (-3) \cdot (-3) = 9\).`,
                  },
                  {
                    prompt: String.raw`Bereken nu \(-3^2\) zonder haakjes.`,
                    expected: '-3^2',
                    hint: 'Eerst 3² = 9, daarna het minteken.',
                    explanation: String.raw`\(-3^2 = -(3^2) = -9\).`,
                  },
                ],
              },
              {
                id: 'breuk-macht',
                expression: '(2/3)^3',
                steps: [
                  {
                    prompt: String.raw`Bereken de teller: \(2^3\).`,
                    expected: '2^3',
                    hint: '2 · 2 · 2.',
                    explanation: String.raw`\(2^3 = 8\).`,
                  },
                  {
                    prompt: String.raw`Bereken de noemer: \(3^3\).`,
                    expected: '3^3',
                    hint: '3 · 3 · 3.',
                    explanation: String.raw`\(3^3 = 27\).`,
                  },
                  {
                    prompt: String.raw`Bereken \(\left(\frac{2}{3}\right)^3\). Typ de exacte breuk.`,
                    expected: '(2/3)^3',
                    hint: 'Zet 2³ boven en 3³ onder de breukstreep.',
                    explanation: String.raw`\(\left(\frac{2}{3}\right)^3 = \frac{8}{27}\).`,
                  },
                ],
              },
              {
                id: 'vierkantswortels',
                expression: 'sqrt(144)',
                steps: [
                  {
                    prompt: String.raw`Bereken \(\sqrt{144}\).`,
                    expected: 'sqrt(144)',
                    hint: 'Welk niet-negatief getal heeft als kwadraat 144?',
                    explanation: String.raw`\(\sqrt{144} = 12\), want 12² = 144.`,
                  },
                  {
                    prompt: String.raw`Bereken \(\sqrt{0}\).`,
                    expected: 'sqrt(0)',
                    hint: '0 · 0 = 0.',
                    explanation: String.raw`\(\sqrt{0} = 0\).`,
                  },
                  {
                    prompt: String.raw`Bereken \(\sqrt{9/16}\). Typ de exacte breuk.`,
                    expected: 'sqrt(9/16)',
                    hint: '√9 = 3 en √16 = 4.',
                    explanation: String.raw`\(\sqrt{9/16} = 3/4\), want (3/4)² = 9/16.`,
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Bereken en verklaar', heading: 'Bereken in je schrift.',
          instructions: [
            String.raw`Bereken: \(2^6\), \(3^4\) en \(5^3\).`,
            String.raw`Bereken: \((-2)^3\), \((-2)^4\) en \(-2^4\). Let op de haakjes.`,
            String.raw`Bereken: \(10^0\), \(10^{-2}\) en \(10^{-3}\). Schrijf de uitkomsten als exacte breuk.`,
            String.raw`Bereken: \(\left(\frac{3}{4}\right)^2\), \(\left(\frac{2}{5}\right)^3\) en \(\left(-\frac{1}{2}\right)^4\).`,
            String.raw`Een vierkant plein heeft een oppervlakte van \(196\ \text{m}^2\). Bereken de lengte van één zijde. Een kubusvormig doosje heeft ribbe \(5\ \text{cm}\). Bereken het volume.`,
            String.raw`Een leerling schrijft: \(-4^2 = 16\) en \(2^{-3} = -8\). Verbeter beide berekeningen en leg uit welke fout de leerling maakt.`,
          ],
          extraInstructions: [
            String.raw`Schrijf in wetenschappelijke schrijfwijze: \(35\,000\), \(0,0042\) en \(7\,500\,000\). Controleer daarna \(3,5 \cdot 10^4\).`,
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Bereken de negatieve macht',
          prompt: String.raw`Bereken \(5^{-2}\).`,
          visualization: { type: 'arithmetic', expression: '5^-2' },
          options: [
            String.raw`\(-25\)`,
            String.raw`\(-\frac{1}{25}\)`,
            String.raw`\(\frac{1}{25}\)`,
            String.raw`\(\frac{1}{10}\)`,
          ],
          answerIndex: 2,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
