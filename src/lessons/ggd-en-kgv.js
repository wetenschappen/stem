// Wiskunde 1e graad A-stroom · I-Wis-a LPD 10 (Grootste gemene deler en kleinste gemene veelvoud).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe bepaal je de ggd en het kgv van twee getallen?',
  objectives: [
    { prefix: 'Ik kan een deling met rest ', verb: 'schrijven', suffix: ' als deeltal = quotiënt × deler + rest.' },
    { prefix: 'Ik kan de ggd en het kgv van twee natuurlijke getallen ', verb: 'bepalen', suffix: ' met delers, veelvouden of priemfactorisatie.' },
    { prefix: 'Ik kan de ggd en het kgv ', verb: 'gebruiken', suffix: ' om breuken te vereenvoudigen en gelijknamig te maken.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'deling-met-rest',
              prompt: 'Bereken de rest bij 47 : 6. Schrijf 47 als quotiënt × 6 + rest.',
              visualization: { type: 'arithmetic', expression: '47 - 7 * 6' },
              answer: String.raw`\(47 = 7 \times 6 + 5\), want \(7 \times 6 = 42\) en \(47 - 42 = 5\). De rest is 5 en \(0 \le 5 < 6\).`,
            },
            {
              id: 'priemgetallen',
              prompt: 'Welke getallen tussen 10 en 20 zijn priemgetallen? Waarom is 15 geen priemgetal?',
              answer: '11, 13, 17 en 19 zijn priemgetallen: ze hebben precies twee delers, 1 en het getal zelf. 15 is geen priemgetal, want 15 = 3 × 5; het heeft de delers 1, 3, 5 en 15.',
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Delers, veelvouden, ggd en kgv',
          slides: [
            { layout: 'title', title: 'Grootste gemene deler en kleinste gemene veelvoud', subtitle: 'Delers, veelvouden en priemgetallen.' },
            {
              layout: 'predict', title: 'ggd en kgv van 8 en 12',
              question: 'Wat is de grootste gemene deler en het kleinste gemene veelvoud van 8 en 12?',
              revealText: 'Delers van 8: 1, 2, 4, 8. Delers van 12: 1, 2, 3, 4, 6, 12. De grootste gemeenschappelijke deler is 4. Veelvouden van 8: 8, 16, 24, …; van 12: 12, 24, … Het kleinste gemeenschappelijke veelvoud is 24.',
            },
            {
              layout: 'definition', title: 'Priemgetal', term: 'Priemgetal',
              explanation: 'Een priemgetal is een natuurlijk getal groter dan 1 met precies twee delers: 1 en het getal zelf.',
              examples: [
                { formula: '2, 3, 5, 7, 11, 13, 17, 19, 23, 29', note: 'de priemgetallen tot 30' },
                { formula: '15 = 3 · 5', note: '15 is geen priemgetal: het heeft meer dan twee delers' },
              ],
            },
            {
              layout: 'steps', title: 'Deling met rest',
              steps: [
                { text: '17 : 5 = 3 rest 2, want 3 × 5 + 2 = 17.' },
                { text: 'De rest is altijd kleiner dan de deler: 0 ≤ 2 < 5.' },
                { text: 'Algemene vorm: deeltal = quotiënt × deler + rest.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: ggd(24, 36) met delers',
              steps: [
                { formula: String.raw`\(D_{24} = \{1, 2, 3, 4, 6, 8, 12, 24\}\)`, annotation: 'Alle delers van 24.' },
                { formula: String.raw`\(D_{36} = \{1, 2, 3, 4, 6, 9, 12, 18, 36\}\)`, annotation: 'Alle delers van 36.' },
                { formula: String.raw`\(\text{ggd}(24, 36) = 12\)`, annotation: 'De grootste gemeenschappelijke deler is 12.' },
                { formula: String.raw`\(\text{kgv}(24, 36) = 72\)`, annotation: 'Het kleinste gemeenschappelijke veelvoud is 72.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Extra: priemfactorisatie van 24 en 36',
              steps: [
                { formula: String.raw`\(24 = 2^3 \cdot 3\)`, annotation: '24 = 8 × 3.' },
                { formula: String.raw`\(36 = 2^2 \cdot 3^2\)`, annotation: '36 = 4 × 9.' },
                { formula: String.raw`\(\text{ggd}(24, 36) = 2^2 \cdot 3 = 12\)`, annotation: 'Neem bij elke priemfactor de kleinste exponent.' },
                { formula: String.raw`\(\text{kgv}(24, 36) = 2^3 \cdot 3^2 = 72\)`, annotation: 'Neem bij elke priemfactor de grootste exponent.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Met deling met rest (Euclides)',
              steps: [
                { formula: String.raw`\(36 = 1 \cdot 24 + 12\)`, annotation: 'Deel 36 door 24: rest 12.' },
                { formula: String.raw`\(24 = 2 \cdot 12 + 0\)`, annotation: 'Deel 24 door 12: rest 0.' },
                { formula: String.raw`\(\text{ggd}(24, 36) = 12\)`, annotation: 'De laatste niet-nulle rest is de ggd.' },
                { formula: String.raw`\(\text{kgv}(24, 36) = \frac{24 \cdot 36}{12} = 72\)`, annotation: 'kgv(a, b) = a · b : ggd(a, b).' },
              ],
            },
            {
              layout: 'steps', title: 'Gebruik ggd en kgv bij breuken',
              steps: [
                { text: 'Vereenvoudigen: 18/24, ggd(18, 24) = 6 → 18 : 6 = 3 en 24 : 6 = 4 → 18/24 = 3/4.' },
                { text: 'Gelijknamig maken: 2/3 en 3/4, kgv(3, 4) = 12 → 2/3 = 8/12 en 3/4 = 9/12.' },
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
          id: 'lab', kind: 'lab', title: 'Bepaal ggd en kgv en gebruik ze', heading: 'Schrijf eerst de tussenstap op papier.',
          prompt: 'Bereken elke stap nauwkeurig en typ daarna je tussenresultaat. Controleer met delers of veelvouden.',
          lab: {
            type: 'arithmetic',
            problems: [
              {
                id: 'ggd-24-36',
                expression: '36 - 24',
                steps: [
                  {
                    prompt: String.raw`Deling met rest: \(36 = 1 \times 24 + 12\). Typ de rest: 36 − 24.`,
                    expected: '36 - 24',
                    hint: 'De rest is 36 − 1 × 24.',
                    explanation: '36 − 24 = 12, dus 36 = 1 × 24 + 12.',
                  },
                  {
                    prompt: String.raw`Nu is \(24 = 2 \times 12 + 0\). Typ de ggd.`,
                    expected: '12',
                    hint: 'De laatste niet-nulle rest is de ggd.',
                    explanation: 'ggd(24, 36) = 12.',
                  },
                ],
              },
              {
                id: 'kgv-6-8',
                expression: '(6 * 8) / 2',
                steps: [
                  {
                    prompt: String.raw`Bereken \(6 \times 8\).`,
                    expected: '6 * 8',
                    hint: 'Vermenigvuldig beide getallen.',
                    explanation: '6 × 8 = 48.',
                  },
                  {
                    prompt: String.raw`Deel door de ggd(6, 8) = 2. Typ het kgv.`,
                    expected: '(6 * 8) / 2',
                    hint: 'kgv(a, b) = a × b : ggd(a, b).',
                    explanation: '(6 × 8) : 2 = 48 : 2 = 24. Het kgv van 6 en 8 is 24.',
                  },
                ],
              },
              {
                id: 'vereenvoudig-18-24',
                expression: '18 / 24',
                steps: [
                  {
                    prompt: String.raw`Vereenvoudig \(\frac{18}{24}\). Deel de teller door de ggd 6: bereken 18 : 6.`,
                    expected: '18 / 6',
                    hint: 'De ggd van 18 en 24 is 6.',
                    explanation: '18 : 6 = 3.',
                  },
                  {
                    prompt: 'Deel nu de noemer door 6: bereken 24 : 6.',
                    expected: '24 / 6',
                    hint: 'De noemer is 24.',
                    explanation: '24 : 6 = 4.',
                  },
                  {
                    prompt: 'Typ de vereenvoudigde breuk als teller/noemer.',
                    expected: '3/4',
                    hint: 'De nieuwe teller is 3 en de nieuwe noemer is 4.',
                    explanation: '18/24 = (18 : 6)/(24 : 6) = 3/4.',
                  },
                ],
              },
              {
                id: 'gelijknamig-2-3-en-3-4',
                expression: '2 * (12 / 3)',
                steps: [
                  {
                    prompt: String.raw`Maak \(\frac{2}{3}\) en \(\frac{3}{4}\) gelijknamig met noemer 12. Bereken eerst de factor voor \(\frac{2}{3}\): 12 : 3.`,
                    expected: '12 / 3',
                    hint: 'Hoeveel keer past 3 in 12?',
                    explanation: '12 : 3 = 4.',
                  },
                  {
                    prompt: String.raw`Typ de nieuwe teller van \(\frac{2}{3}\): bereken 2 × 4.`,
                    expected: '2 * (12 / 3)',
                    hint: 'Vermenigvuldig de oude teller 2 met de factor 4.',
                    explanation: '2 × 4 = 8, dus 2/3 = 8/12.',
                  },
                  {
                    prompt: String.raw`Typ de nieuwe teller van \(\frac{3}{4}\): bereken 3 × (12 : 4).`,
                    expected: '3 * (12 / 4)',
                    hint: '12 : 4 = 3 en 3 × 3 = 9.',
                    explanation: '3 × 3 = 9, dus 3/4 = 9/12. Nu zijn beide breuken gelijknamig: 8/12 en 9/12.',
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Bepaal ggd en kgv en pas toe', heading: 'Schrijf de delers, de priemfactorisatie of de veelvouden op.',
          instructions: [
            'Bepaal de delers van 18 en van 24. Wat is ggd(18, 24)? Wat is kgv(18, 24)?',
            'Bepaal ggd(36, 48) en kgv(36, 48) met priemfactorisatie.',
            String.raw`Vereenvoudig \(\frac{42}{56}\). Gebruik de ggd.`,
            String.raw`Maak \(\frac{3}{5}\) en \(\frac{5}{6}\) gelijknamig. Gebruik het kgv van de noemers.`,
            'Je hebt 36 ballen en 24 hesjes. Je maakt zo veel mogelijk gelijke groepen, met in elke groep evenveel ballen en hesjes. Hoeveel groepen kun je maximaal maken? Hoeveel ballen en hesjes zitten er in één groep?',
            'Foutenanalyse: een leerling berekent het kgv van 4 en 6 als 4 × 6 = 24. Wat gaat fout? Verbeter met de regel kgv(a, b) = (a × b) : ggd(a, b).',
          ],
          extraInstructions: [
            'Een klok luidt elke 15 minuten, een tweede klok elke 25 minuten. Ze luiden nu samen. Na hoeveel minuten luiden ze opnieuw samen? Na hoeveel minuten luiden ze voor de derde keer samen (zonder het moment nu)?',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Bepaal de ggd',
          prompt: 'Wat is de grootste gemene deler van 45 en 60?',
          options: ['5', '3', '15', '180'],
          answerIndex: 2,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
