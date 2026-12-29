// Wiskunde 2e graad doorstroomfinaliteit · II-WisS''-d LPD B6 (deelbaarheid bij veeltermen).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe bepaal je de rest en het quotiënt bij de deling van twee veeltermen?',
  objectives: [
    { prefix: 'Ik kan ', verb: 'de Euclidische deling van veeltermen uitvoeren', suffix: ' en het quotiënt en de rest bepalen.' },
    { prefix: 'Ik kan de reststelling ', verb: 'toepassen', suffix: ' om de rest bij deling door x − a te berekenen.' },
    { prefix: 'Ik kan ', verb: 'het schema van Horner gebruiken', suffix: ' om een veelterm te delen en de veeltermvergelijking op te lossen.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'functiewaarde',
              prompt: String.raw`Bereken \(P(2)\) voor \(P(x) = x^2 - 3x + 1\).`,
              answer: String.raw`\(P(2) = 2^2 - 3 \cdot 2 + 1 = 4 - 6 + 1 = -1\).`,
            },
            {
              id: 'deling-met-rest',
              prompt: 'Deel 17 door 5 met rest. Schrijf als 17 = 5 · q + r.',
              answer: '17 = 5 · 3 + 2, dus het quotiënt q = 3 en de rest r = 2. De rest is kleiner dan de deler: 0 ≤ 2 < 5.',
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Euclidische deling, reststelling en Horner',
          slides: [
            {
              layout: 'title', title: 'Deelbaarheid bij veeltermen',
              subtitle: 'Euclidische deling, reststelling, schema van Horner en veeltermvergelijkingen.',
            },
            {
              layout: 'predict', title: 'Welke graad heeft het quotiënt?',
              question: 'Als je x³ + 2x² door x + 1 deelt, welke graad heeft het quotiënt? En de rest?',
              revealText: 'De graad van het quotiënt is 3 − 1 = 2. De rest heeft graad kleiner dan 1, dus de rest is een constant getal.',
            },
            {
              layout: 'equation-solver', title: 'Euclidische deling',
              steps: [
                { formula: String.raw`\(x^3 - 2x^2 + 3x - 5 \div (x - 2)\)`, annotation: 'Deel het deeltal door de deler x − 2.' },
                { formula: String.raw`\(D = d \cdot Q + R\)`, annotation: 'Deeltal = deler · quotiënt + rest, met graad(R) < graad(d).' },
                { formula: String.raw`\((x - 2)(x^2 + 3) + 1\)`, annotation: 'Controle: (x − 2)(x² + 3) = x³ − 2x² + 3x − 6; plus 1 geeft het deeltal.' },
                { formula: String.raw`\(Q(x) = x^2 + 3,\ R(x) = 1\)`, annotation: 'Het quotiënt is x² + 3 en de rest is 1.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Reststelling',
              steps: [
                { formula: String.raw`\(P(x) = x^3 - 2x^2 + 3x - 5\)`, annotation: 'De rest bij deling door x − a is P(a).' },
                { formula: String.raw`\(P(2) = 2^3 - 2 \cdot 2^2 + 3 \cdot 2 - 5\)`, annotation: 'Hier is a = 2, want de deler is x − 2.' },
                { formula: String.raw`\(= 8 - 8 + 6 - 5 = 1\)`, annotation: 'De rest is 1, precies zoals bij de Euclidische deling.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Schema van Horner',
              steps: [
                { formula: String.raw`\(1,\ -2,\ 3,\ -5\)`, annotation: 'Coëfficiënten van P(x) = x³ − 2x² + 3x − 5.' },
                { formula: String.raw`\(2 \cdot 1 + (-2) = 0\)`, annotation: 'Breng 1 naar beneden, vermenigvuldig met 2 en tel −2 op.' },
                { formula: String.raw`\(2 \cdot 0 + 3 = 3\)`, annotation: 'Tweede nieuwe coëfficiënt.' },
                { formula: String.raw`\(2 \cdot 3 + (-5) = 1\)`, annotation: 'Laatste waarde is de rest 1; de waarden 1, 0 en 3 geven x² + 3.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Deelbaarheid en veeltermvergelijking',
              steps: [
                { formula: String.raw`\(P(x) = x^3 - 3x^2 + 2x\)`, annotation: 'P(1) = 1 − 3 + 2 = 0, dus x − 1 is een deler van P(x).' },
                { formula: String.raw`\(P(x) = (x - 1)(x^2 - 2x)\)`, annotation: 'Via Horner: quotiënt x² − 2x en rest 0.' },
                { formula: String.raw`\(x^2 - 2x = x(x - 2)\)`, annotation: 'Ontbind het quotiënt.' },
                { formula: String.raw`\(x = 0,\ x = 1,\ x = 2\)`, annotation: 'De oplossingen van P(x) = 0.' },
              ],
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'Euclidische deling: D = d · Q + R met graad(R) kleiner dan graad(d).',
                'Reststelling: de rest van P(x) bij deling door x − a is P(a).',
                'x − a is een deler van P(x) precies als P(a) = 0.',
                'Het schema van Horner geeft tegelijk de coëfficiënten van het quotiënt en de rest.',
              ],
              keyTakeaway: 'Controleer je deling altijd met D = d · Q + R.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Bepaal quotiënt en rest',
          heading: 'Werk eerst op papier.',
          prompt: 'Werk de deling op papier uit met de reststelling en het schema van Horner. Typ daarna je antwoord.',
          lab: {
            type: 'algebra',
            problems: [
              {
                id: 'deling',
                context: String.raw`Deel \(P(x) = x^3 - 2x^2 + 3x - 5\) door \(d(x) = x - 2\).`,
                variables: ['x'],
                steps: [
                  {
                    prompt: 'Bepaal de rest van de deling met de reststelling: bereken P(2).',
                    expected: '1',
                    hint: 'Vul x = 2 in: 2³ − 2 · 2² + 3 · 2 − 5.',
                    explanation: 'P(2) = 8 − 8 + 6 − 5 = 1. De rest is 1.',
                  },
                  {
                    prompt: 'Bepaal het quotiënt Q(x) met het schema van Horner.',
                    expected: 'x^2 + 3',
                    hint: 'Horner met a = 2 op 1, −2, 3, −5: 1; 2 · 1 + (−2) = 0; 2 · 0 + 3 = 3.',
                    explanation: 'De coëfficiënten van het quotiënt zijn 1, 0 en 3, dus Q(x) = x² + 3. Controle: (x − 2)(x² + 3) + 1 = x³ − 2x² + 3x − 5.',
                  },
                  {
                    prompt: 'Controleer: vul x = 1 in bij zowel P(x) als (x − 2)(x² + 3) + 1. Welke waarde krijg je?',
                    expected: '-3',
                    hint: 'P(1) = 1 − 2 + 3 − 5 en (1 − 2)(1 + 3) + 1.',
                    explanation: 'P(1) = 1 − 2 + 3 − 5 = −3 en (1 − 2)(1 + 3) + 1 = (−1) · 4 + 1 = −3. Beide kanten zijn gelijk.',
                  },
                ],
              },
              {
                id: 'reststelling',
                context: String.raw`Bepaal de rest van de deling van \(P(x) = 2x^3 + x^2 - 4x + 1\) door \(x + 1\).`,
                variables: ['x'],
                steps: [
                  {
                    prompt: 'Welke waarde van a gebruik je in P(a)?',
                    expected: '-1',
                    hint: 'De deler is x + 1 = x − (−1), dus a = −1.',
                    explanation: 'Bij deling door x + 1 vul je x = −1 in: a = −1.',
                  },
                  {
                    prompt: 'Bereken de rest P(−1).',
                    expected: '4',
                    hint: 'Vul x = −1 in: 2 · (−1)³ + (−1)² − 4 · (−1) + 1.',
                    explanation: 'P(−1) = 2 · (−1) + 1 + 4 + 1 = 4. De rest is 4.',
                  },
                  {
                    prompt: 'Bepaal het quotiënt met het schema van Horner.',
                    expected: '2x^2 - x - 3',
                    hint: 'Coëfficiënten 2, 1, −4, 1 met a = −1: 2; −1 · 2 + 1 = −1; −1 · (−1) + (−4) = −3.',
                    explanation: 'Het quotiënt is 2x² − x − 3 en de rest is 4. Controle: (x + 1)(2x² − x − 3) + 4 = 2x³ + x² − 4x + 1.',
                  },
                ],
              },
              {
                id: 'veeltermvergelijking',
                context: String.raw`Los de veeltermvergelijking \(x^3 - 3x^2 + 2x = 0\) op.`,
                variables: ['x'],
                steps: [
                  {
                    prompt: 'Controleer of x = 1 een oplossing is: bereken P(1).',
                    expected: '0',
                    hint: 'Vul x = 1 in: 1³ − 3 · 1² + 2 · 1.',
                    explanation: 'P(1) = 1 − 3 + 2 = 0. Dus x = 1 is een oplossing en x − 1 is een deler.',
                  },
                  {
                    prompt: 'Bepaal het quotiënt bij deling door x − 1.',
                    expected: 'x^2 - 2x',
                    hint: 'Horner met a = 1 op 1, −3, 2, 0: 1; 1 · 1 + (−3) = −2; 1 · (−2) + 2 = 0.',
                    explanation: 'Het quotiënt is x² − 2x en de rest is 0.',
                  },
                  {
                    prompt: 'Los x² − 2x = 0 op. Welke waarde is de grootste oplossing?',
                    expected: '2',
                    hint: 'x² − 2x = x(x − 2), dus x = 0 of x = 2.',
                    explanation: 'De oplossingen van x² − 2x = 0 zijn x = 0 en x = 2. De grootste oplossing van de oorspronkelijke vergelijking is dus 2 (naast 0 en 1).',
                  },
                  {
                    prompt: 'Schrijf het product van de drie factoren.',
                    expected: 'x*(x - 1)*(x - 2)',
                    hint: 'Gebruik de factor x − 1 en het ontbonden quotiënt x(x − 2).',
                    explanation: 'x³ − 3x² + 2x = x(x − 1)(x − 2). De nulpunten zijn 0, 1 en 2.',
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Deel en ontbind', heading: 'Werk in je schrift.',
          instructions: [
            'Deel x³ + x² − 5x + 3 door x − 2. Bepaal quotiënt en rest met het schema van Horner. Controleer met D = d · Q + R.',
            'Bepaal de rest van P(x) = 3x³ − 2x² + x − 4 bij deling door x + 2.',
            'Is x − 3 een deler van P(x) = x³ − 4x² + x + 6? Controleer met de reststelling en bepaal daarna alle nulpunten van P(x).',
            'Los de veeltermvergelijking 2x³ + x² − 5x + 2 = 0 op. Tip: probeer x = 1, x = −1, x = 2 en x = −2.',
            'Een balkvormige doos heeft lengte x + 2, breedte x en hoogte x − 1 (in cm). De inhoud is V(x) = x(x + 2)(x − 1) = x³ + x² − 2x. Voor welke positieve waarde van x is de inhoud 30 cm³?',
            'Een leerling bepaalt de rest van P(x) = x³ − 2x² + 4x + 5 bij deling door x + 2 en berekent P(2) = 8 − 8 + 8 + 5 = 13. Wat gaat er fout? Bereken de juiste rest.',
          ],
          extraInstructions: [
            'Toon met de reststelling aan dat x − 1 een deler is van P(x) = x⁴ − 3x³ + 3x² − x. Ontbind P(x) volledig en geef alle oplossingen van P(x) = 0.',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Bereken de rest',
          prompt: String.raw`Wat is de rest van de deling van \(P(x) = 2x^3 - 3x^2 + x - 5\) door \(x - 2\)?`,
          options: [String.raw`\(1\)`, String.raw`\(-35\)`, String.raw`\(-11\)`, String.raw`\(25\)`],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
