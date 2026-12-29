// Wiskunde 1e graad A-stroom · I-Wis-a LPD 12 (Handig rekenen).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe reken je handig met eigenschappen en rekenregels?',
  objectives: [
    { prefix: 'Ik kan de commutatieve, associatieve en distributieve eigenschap ', verb: 'herkennen en toepassen', suffix: ' om handig te rekenen.' },
    { prefix: 'Ik kan het neutraal element, het opslorpend element, het tegengestelde en het omgekeerde ', verb: 'gebruiken', suffix: ' bij berekeningen.' },
    { prefix: 'Ik kan de absolute waarde ', verb: 'berekenen en verklaren', suffix: ' als de afstand van een getal tot 0.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'hergroeperen',
              prompt: 'Bereken handig: 37 + 48 + 63. Welke twee getallen tel je eerst op? Waarom?',
              visualization: { type: 'arithmetic', expression: '37 + 48 + 63' },
              answer: String.raw`Je telt eerst \(37 + 63 = 100\) op (commutatieve en associatieve eigenschap), daarna \(100 + 48 = 148\). Zo reken je sneller en maak je minder fouten.`,
            },
            {
              id: 'tegengestelde-omgekeerde',
              prompt: 'Wat is het tegengestelde van −7? Wat is het omgekeerde van 3/4? Leg uit.',
              answer: String.raw`Het tegengestelde van \(-7\) is \(7\), want \(-7 + 7 = 0\). Het omgekeerde van \(\frac{3}{4}\) is \(\frac{4}{3}\), want \(\frac{3}{4} \cdot \frac{4}{3} = 1\).`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Gebruik de eigenschappen van de bewerkingen',
          slides: [
            { layout: 'title', title: 'Handig rekenen', subtitle: 'Gebruik de eigenschappen van de bewerkingen.' },
            {
              layout: 'predict', title: 'Wat doe je eerst?',
              question: 'Bereken 25 × 4 × 7. Wat doe je eerst en waarom?',
              revealText: 'Je doet eerst 25 × 4 = 100, omdat je dan met 100 kunt vermenigvuldigen: 100 × 7 = 700. Door de associatieve eigenschap mag je anders groeperen.',
            },
            {
              layout: 'steps', title: 'Eigenschappen en rekenregels',
              steps: [
                { text: 'Commutatief (wisselen): a + b = b + a en a · b = b · a.' },
                { text: 'Associatief (groeperen): (a + b) + c = a + (b + c) en (a · b) · c = a · (b · c).' },
                { text: 'Distributief (verdelen): a · (b + c) = a · b + a · c.' },
                { text: 'Neutraal element: a + 0 = a en a · 1 = a.' },
                { text: 'Opslorpend element: a · 0 = 0.' },
                { text: 'Tegengestelde en omgekeerde: a + (−a) = 0 en a · a⁻¹ = 1 (a ≠ 0).' },
                { text: 'Absolute waarde: |a| is de afstand van a tot 0 op de getallenas.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: 37 + 48 + 63',
              steps: [
                { formula: String.raw`\(37 + 48 + 63 = (37 + 63) + 48\)`, annotation: 'Hergroepeer: 37 + 63 = 100.' },
                { formula: String.raw`\(= 100 + 48 = 148\)`, annotation: 'Reken uit.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: 7 × 13 + 7 × 7',
              steps: [
                { formula: String.raw`\(7 \cdot 13 + 7 \cdot 7 = 7 \cdot (13 + 7)\)`, annotation: 'Distributieve eigenschap: zet de gemeenschappelijke factor 7 buiten haakjes.' },
                { formula: String.raw`\(= 7 \cdot 20 = 140\)`, annotation: '13 + 7 = 20.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Tegengestelde, omgekeerde en absolute waarde',
              steps: [
                { formula: String.raw`\(-(-7) = 7\)`, annotation: 'Het tegengestelde van −7 is 7, want −7 + 7 = 0.' },
                { formula: String.raw`\(\left(\frac{3}{4}\right)^{-1} = \frac{4}{3}\)`, annotation: 'Het omgekeerde van 3/4 is 4/3, want 3/4 · 4/3 = 1.' },
                { formula: String.raw`\(|-5| = 5\)`, annotation: 'De afstand van −5 tot 0 is 5.' },
                { formula: String.raw`\(|3 - 8| = |-5| = 5\)`, annotation: 'Bereken eerst 3 − 8 = −5 en daarna de absolute waarde.' },
              ],
            },
            {
              layout: 'predict', title: 'Machten: let op de haakjes',
              question: 'Waarom is −3² = −9 maar (−3)² = 9?',
              revealText: '−3² betekent −(3²) = −9: je verheft eerst 3 tot de tweede macht en zet daarna het minteken. (−3)² betekent (−3) × (−3) = 9: het negatieve getal staat tussen haakjes en wordt twee keer vermenigvuldigd.',
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'Hergroepeer met de commutatieve en associatieve eigenschap: zoek getallen die samen 10, 100 of 1000 geven.',
                'Zet een gemeenschappelijke factor buiten haakjes met de distributieve eigenschap.',
                'Neutraal element: + 0 en × 1 veranderen niets. Opslorpend element: × 0 geeft 0.',
                'Tegengestelde: som 0. Omgekeerde: product 1. Absolute waarde: afstand tot 0.',
              ],
              keyTakeaway: 'Kies eerst de eigenschap die het rekenwerk korter maakt en controleer daarna met de gewone volgorde van bewerkingen.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Reken handig en schrijf je stappen', heading: 'Bepaal eerst welke eigenschap je gebruikt.',
          prompt: 'Reken handig en typ elk tussenresultaat. Controleer je uitkomst met de gewone volgorde van bewerkingen.',
          lab: {
            type: 'arithmetic',
            problems: [
              {
                id: 'hergroeperen-optellen',
                expression: '37 + 48 + 63',
                steps: [
                  {
                    prompt: 'Hergroepeer: bereken eerst 37 + 63.',
                    expected: '37 + 63',
                    hint: '37 en 63 vormen samen 100.',
                    explanation: '37 + 63 = 100.',
                  },
                  {
                    prompt: 'Bereken nu 100 + 48.',
                    expected: '37 + 48 + 63',
                    hint: 'Tel 48 op bij 100.',
                    explanation: '100 + 48 = 148. Door te hergroeperen reken je sneller en juister.',
                  },
                ],
              },
              {
                id: 'hergroeperen-vermenigvuldigen',
                expression: '25 * 4 * 7',
                steps: [
                  {
                    prompt: 'Hergroepeer: bereken eerst 25 × 4.',
                    expected: '25 * 4',
                    hint: '25 × 4 = 100.',
                    explanation: '25 × 4 = 100.',
                  },
                  {
                    prompt: 'Bereken nu 100 × 7.',
                    expected: '25 * 4 * 7',
                    hint: 'Vermenigvuldig 100 met 7.',
                    explanation: '100 × 7 = 700.',
                  },
                ],
              },
              {
                id: 'distributiviteit',
                expression: '7 * 13 + 7 * 7',
                steps: [
                  {
                    prompt: 'Zet de gemeenschappelijke factor 7 buiten haakjes: bereken 13 + 7.',
                    expected: '13 + 7',
                    hint: 'Beide producten bevatten de factor 7.',
                    explanation: '13 + 7 = 20.',
                  },
                  {
                    prompt: 'Bereken nu 7 × 20.',
                    expected: '7 * (13 + 7)',
                    hint: 'Vermenigvuldig 7 met de som 20.',
                    explanation: '7 × 20 = 140. Dus 7 × 13 + 7 × 7 = 140.',
                  },
                ],
              },
              {
                id: 'absolute-waarde',
                expression: 'abs(-5) + (-3) * (-4)',
                steps: [
                  {
                    prompt: 'Bereken de absolute waarde: |−5|.',
                    expected: 'abs(-5)',
                    hint: 'De absolute waarde is de afstand van −5 tot 0 op de getallenas.',
                    explanation: '|−5| = 5.',
                  },
                  {
                    prompt: 'Bereken de vermenigvuldiging (−3) × (−4).',
                    expected: '(-3) * (-4)',
                    hint: 'Negatief × negatief = positief.',
                    explanation: '(−3) × (−4) = 12.',
                  },
                  {
                    prompt: 'Tel op: 5 + 12.',
                    expected: 'abs(-5) + (-3) * (-4)',
                    hint: 'Tel de twee uitkomsten op.',
                    explanation: '5 + 12 = 17.',
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Reken handig en verantwoord', heading: 'Schrijf bij elke opgave welke eigenschap je gebruikt.',
          instructions: [
            'Bereken handig: 125 + 47 + 75. Schrijf op welke eigenschap je gebruikt.',
            'Bereken handig: 4 × 17 × 25. Schrijf op welke eigenschap je gebruikt.',
            String.raw`Bereken: \(-(-12)\); het omgekeerde van \(\frac{5}{6}\); \(|-18|\); \(|7 - 15|\).`,
            'Bereken handig: 0 × 47 + 1 × 38. Welke eigenschappen gebruik je?',
            'In een theater zijn er 12 rijen met 25 stoelen en 8 rijen met 25 stoelen. Hoeveel stoelen zijn er in totaal? Los handig op en schrijf op welke eigenschap je gebruikt.',
            'Foutenanalyse: een leerling berekent 15 × 102 als 15 × 100 + 2 = 1502. Wat gaat fout? Verbeter de berekening met de distributieve eigenschap.',
          ],
          extraInstructions: [
            String.raw`Bereken: \(-3^2 + (-3)^2 + 2^3\). Verklaar waarom de eerste term negatief is en de tweede positief.`,
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Reken handig',
          prompt: 'Bereken handig: 6 × 98.',
          visualization: { type: 'arithmetic', expression: '6 * 98' },
          options: ['598', '588', '600', '594'],
          answerIndex: 1,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
