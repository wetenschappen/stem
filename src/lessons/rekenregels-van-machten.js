// Wiskunde 1e graad A-stroom · I-Wis-a LPD 15 (rekenregels van machten).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe pas je de rekenregels van machten toe?',
  objectives: [
    { prefix: 'Ik kan ', verb: 'machten met hetzelfde grondtal vermenigvuldigen en delen', suffix: ' door de exponenten op te tellen of af te trekken.' },
    { prefix: 'Ik kan ', verb: 'een macht van een macht, van een product en van een quotiënt berekenen', suffix: ' met de juiste rekenregel.' },
    { prefix: 'Ik kan ', verb: 'negatieve exponenten omzetten', suffix: ' en daarbij de voorwaarde a ≠ 0 toepassen.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Haal op wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'product',
              prompt: String.raw`Schrijf \(2^3 \cdot 2^2\) als één macht en bereken de waarde.`,
              visualization: { type: 'arithmetic', expression: '2^3 * 2^2' },
              answer: String.raw`\(2^3 \cdot 2^2 = (2 \cdot 2 \cdot 2)(2 \cdot 2) = 2^5 = 32\). Je telt de exponenten op omdat je samen \(3 + 2 = 5\) factoren 2 hebt.`,
            },
            {
              id: 'quotient',
              prompt: String.raw`Schrijf \(\frac{10^5}{10^2}\) als één macht en bereken de waarde.`,
              answer: String.raw`\(\frac{10^5}{10^2} = 10^{5-2} = 10^3 = 1000\). Je deelt 2 factoren 10 weg uit 5 factoren 10.`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'De rekenregels van machten',
          slides: [
            {
              layout: 'title', title: 'Rekenregels van machten',
              subtitle: 'Hetzelfde grondtal? Tel de exponenten op of trek ze af.',
            },
            {
              layout: 'predict', title: '2^3 · 2^2 = 2^6 of 2^5?',
              question: 'Is 2^3 · 2^2 gelijk aan 2^6 of aan 2^5? Leg uit met factoren.',
              revealText: '2^3 · 2^2 = (2·2·2)(2·2) = 2^5 = 32. Je telt de exponenten op: 3 + 2 = 5. 2^6 = 64 zou twee factoren 2 te veel hebben.',
            },
            {
              layout: 'definition', title: 'De regels (1): product en quotiënt',
              term: 'Rekenregels van machten',
              formula: 'a^m · a^n = a^(m+n)',
              explanation: 'Voor machten met hetzelfde grondtal a gelden deze regels.',
              conditions: [
                'a^m · a^n = a^(m+n): bij vermenigvuldigen tel je de exponenten op.',
                'a^m : a^n = a^(m−n) met a ≠ 0: bij delen trek je de exponenten af.',
                '(a^m)^n = a^(m·n): bij een macht van een macht vermenigvuldig je de exponenten.',
              ],
              examples: [
                { formula: '2^3 · 2^4 = 2^7 = 128', note: '3 + 4 = 7' },
                { formula: '5^7 : 5^5 = 5^2 = 25', note: '7 − 5 = 2' },
                { formula: '(3^2)^3 = 3^6 = 729', note: '2 · 3 = 6' },
              ],
            },
            {
              layout: 'definition', title: 'De regels (2): product, quotiënt en negatieve exponent',
              term: 'Rekenregels van machten',
              formula: '(a · b)^n = a^n · b^n',
              explanation: 'Ook een macht van een product of quotiënt en een negatieve exponent volgen deze regels.',
              conditions: [
                '(a · b)^n = a^n · b^n en (a/b)^n = a^n/b^n met b ≠ 0.',
                'a^(-n) = 1/a^n met a ≠ 0.',
                'a^0 = 1 met a ≠ 0.',
              ],
              examples: [
                { formula: '(2 · 3)^3 = 2^3 · 3^3 = 8 · 27 = 216', note: 'macht van een product' },
                { formula: '2^(-3) = 1/2³ = 1/8', note: 'negatieve exponent' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Product van machten: exponenten optellen',
              steps: [
                { formula: String.raw`\(2^3 \cdot 2^4\)`, annotation: 'Schrijf elke macht als factoren.' },
                { formula: String.raw`\((2 \cdot 2 \cdot 2)(2 \cdot 2 \cdot 2 \cdot 2) = 2^7\)`, annotation: 'Samen 3 + 4 = 7 factoren 2.' },
                { formula: String.raw`\(2^3 \cdot 2^4 = 2^{3+4} = 2^7 = 128\)`, annotation: 'Algemene regel: a^m · a^n = a^(m+n).' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Quotiënt van machten: exponenten aftrekken',
              steps: [
                { formula: String.raw`\(\frac{5^7}{5^5}\)`, annotation: 'Schrijf teller en noemer als factoren.' },
                { formula: String.raw`\(\frac{5 \cdot 5 \cdot 5 \cdot 5 \cdot 5 \cdot 5 \cdot 5}{5 \cdot 5 \cdot 5 \cdot 5 \cdot 5} = 5^{7-5}\)`, annotation: 'Vijf factoren 5 vallen weg: 7 − 5 = 2.' },
                { formula: String.raw`\(5^{7-5} = 5^2 = 25\)`, annotation: 'Algemene regel: a^m : a^n = a^(m−n) met a ≠ 0.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Macht van een macht en van een product',
              steps: [
                { formula: String.raw`\((3^2)^3 = 3^2 \cdot 3^2 \cdot 3^2 = 3^{2+2+2} = 3^6 = 729\)`, annotation: 'Drie keer een macht met exponent 2: 2 · 3 = 6.' },
                { formula: String.raw`\((2 \cdot 5)^3 = 2^3 \cdot 5^3 = 8 \cdot 125 = 1000\)`, annotation: 'Elke factor tot de derde macht. Controle: 10³ = 1000.' },
                { formula: String.raw`\(\left(\frac{3}{4}\right)^2 = \frac{3^2}{4^2} = \frac{9}{16}\)`, annotation: 'Teller en noemer elk tot de tweede macht.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Negatieve exponenten',
              steps: [
                { formula: String.raw`\(2^{-3} = \frac{1}{2^3}\)`, annotation: 'Regel a^(-n) = 1/a^n met a ≠ 0.' },
                { formula: String.raw`\(2^3 = 8\)`, annotation: 'Bereken de noemer.' },
                { formula: String.raw`\(2^{-3} = \frac{1}{8}\)`, annotation: 'Ook via het quotiënt: 2^(0−3) = 2^0 : 2^3 = 1 : 8.' },
              ],
            },
            {
              layout: 'comparison', title: 'Mag je de regels altijd gebruiken?',
              left: {
                title: 'Wel',
                content: 'Zelfde grondtal bij vermenigvuldigen of delen: 2^3 · 2^4 = 2^7 en 5^7 : 5^5 = 5^2. Macht van een macht: (3^2)^3 = 3^6. Macht van een product: (2 · 5)^3 = 2^3 · 5^3.',
                example: '(2^3)^2 = 2^6 = 64',
              },
              right: {
                title: 'Niet',
                content: 'Verschillende grondtallen kan je niet samenbrengen: 2^3 · 3^4 blijft staan. Bij een negatieve exponent mag het grondtal niet 0 zijn: 0^(-1) bestaat niet.',
                example: '(2^3)^2 = 2^6, niet 2^5',
              },
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'Product: a^m · a^n = a^(m+n) (exponenten optellen).',
                'Quotiënt: a^m : a^n = a^(m−n) met a ≠ 0 (exponenten aftrekken).',
                'Macht van een macht: (a^m)^n = a^(m·n).',
                'Macht van een product of quotiënt: (a · b)^n = a^n · b^n en (a/b)^n = a^n/b^n (b ≠ 0).',
                'Negatieve exponent: a^(-n) = 1/a^n (a ≠ 0).',
              ],
              keyTakeaway: 'Controleer altijd eerst of de grondtallen gelijk zijn en of het grondtal niet 0 is bij een negatieve exponent.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Pas de rekenregels toe',
          heading: 'Reken eerst op papier.',
          prompt: 'Werk elke stap eerst op papier uit. Typ een breuk als teller/noemer, bijvoorbeeld 9/16, en druk op Controleer.',
          lab: {
            type: 'arithmetic',
            problems: [
              {
                id: 'product',
                expression: '2^3 * 2^4',
                steps: [
                  {
                    prompt: String.raw`Bereken eerst het eerste product: \(2^3\).`,
                    expected: '2^3',
                    hint: '2 · 2 · 2.',
                    explanation: String.raw`\(2^3 = 8\).`,
                  },
                  {
                    prompt: String.raw`Bereken het tweede product: \(2^4\).`,
                    expected: '2^4',
                    hint: '2 · 2 · 2 · 2.',
                    explanation: String.raw`\(2^4 = 16\).`,
                  },
                  {
                    prompt: String.raw`Vermenigvuldig: \(8 \cdot 16\). Vergelijk met \(2^7\).`,
                    expected: '2^3 * 2^4',
                    hint: '8 · 16 = 128 en 3 + 4 = 7, dus 2^7 = 128.',
                    explanation: String.raw`\(2^3 \cdot 2^4 = 8 \cdot 16 = 128 = 2^7\): je telt de exponenten op.`,
                  },
                ],
              },
              {
                id: 'quotienten',
                expression: '5^7 / 5^5',
                steps: [
                  {
                    prompt: String.raw`Bereken \(\left(\frac{3}{4}\right)^2\). Typ de exacte breuk.`,
                    expected: '(3/4)^2',
                    hint: '4² = 16 en 3² = 9.',
                    explanation: String.raw`\(\left(\frac{3}{4}\right)^2 = \frac{9}{16}\).`,
                  },
                  {
                    prompt: String.raw`Bereken \(2^{-3}\). Typ de exacte breuk.`,
                    expected: '2^-3',
                    hint: 'a^(-n) = 1/a^n.',
                    explanation: String.raw`\(2^{-3} = \frac{1}{2^3} = \frac{1}{8}\).`,
                  },
                  {
                    prompt: String.raw`Bereken \(\frac{5^7}{5^5}\).`,
                    expected: '5^7 / 5^5',
                    hint: 'Trek de exponenten af: 7 − 5 = 2.',
                    explanation: String.raw`\(\frac{5^7}{5^5} = 5^{7-5} = 5^2 = 25\).`,
                  },
                ],
              },
              {
                id: 'macht-van-macht',
                expression: '(3^2)^3',
                steps: [
                  {
                    prompt: String.raw`Bereken eerst \(3^2\).`,
                    expected: '3^2',
                    hint: '3 · 3.',
                    explanation: String.raw`\(3^2 = 9\).`,
                  },
                  {
                    prompt: String.raw`Bereken nu \((3^2)^3 = 9^3\).`,
                    expected: '(3^2)^3',
                    hint: 'Vermenigvuldig de exponenten: 2 · 3 = 6, dus 3^6 = 729.',
                    explanation: String.raw`\((3^2)^3 = 3^{2 \cdot 3} = 3^6 = 729\).`,
                  },
                ],
              },
              {
                id: 'product-macht',
                expression: '(2 * 5)^3',
                steps: [
                  {
                    prompt: String.raw`Bereken \(2^3\).`,
                    expected: '2^3',
                    hint: '2 · 2 · 2.',
                    explanation: String.raw`\(2^3 = 8\).`,
                  },
                  {
                    prompt: String.raw`Bereken \(5^3\).`,
                    expected: '5^3',
                    hint: '5 · 5 · 5.',
                    explanation: String.raw`\(5^3 = 125\).`,
                  },
                  {
                    prompt: String.raw`Vermenigvuldig: \(8 \cdot 125\). Vergelijk met \(10^3\).`,
                    expected: '(2 * 5)^3',
                    hint: '8 · 125 = 1000 en (2 · 5)^3 = 10^3 = 1000.',
                    explanation: String.raw`\((2 \cdot 5)^3 = 2^3 \cdot 5^3 = 8 \cdot 125 = 1000\).`,
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Pas de regels toe', heading: 'Vereenvoudig en bereken in je schrift.',
          instructions: [
            String.raw`Vereenvoudig tot één macht en bereken: \(3^5 \cdot 3^2\) en \(\frac{4^6}{4^4}\).`,
            String.raw`Vereenvoudig tot één macht en bereken: \((5^2)^3\) en \(\left(\frac{1}{2}\right)^4\).`,
            String.raw`Bereken: \((2 \cdot 3)^2\) en \((4 \cdot 5)^3\).`,
            String.raw`Bereken: \(7^0\), \(3^{-1}\) en \(5^{-2}\). Schrijf de uitkomsten als exacte breuk.`,
            String.raw`Een leerling schrijft \(2^3 \cdot 2^4 = 2^{12}\) en \((2^3)^2 = 2^5\). Welke regel past de leerling verkeerd toe? Verbeter beide uitkomsten.`,
            String.raw`Een laboratorium start met 500 bacteriën. Elk uur verdubbelt het aantal: \(500 \cdot 2^n\) na n uur. Hoeveel bacteriën zijn er na 3 uur en na 5 uur?`,
          ],
          extraInstructions: [
            String.raw`Bereken door de rekenregels toe te passen: \(\frac{2^8 \cdot 2^3}{2^9}\) en \(\left(\frac{2}{3}\right)^{-2}\).`,
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Bereken de uitkomst',
          prompt: String.raw`Bereken \(4^3 \cdot 4^{-1}\).`,
          visualization: { type: 'arithmetic', expression: '4^3 * 4^-1' },
          options: [
            String.raw`\(16\)`,
            String.raw`\(64\)`,
            String.raw`\(256\)`,
            String.raw`\(\frac{1}{16}\)`,
          ],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
