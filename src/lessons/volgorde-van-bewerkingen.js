// Wiskunde 1e graad A-stroom · I-Wis-a LPD 16 (volgorde van bewerkingen).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'In welke volgorde reken je een uitdrukking uit?',
  objectives: [
    { prefix: 'Ik kan ', verb: 'de volgorde van bewerkingen toepassen', suffix: ' met haakjes, machten, vermenigvuldigen/delen en optellen/aftrekken.' },
    { prefix: 'Ik kan ', verb: 'een uitdrukking stap voor stap uitwerken', suffix: ' en elke tussenstap opschrijven.' },
    { prefix: 'Ik kan ', verb: 'het gelijkheidsteken correct gebruiken', suffix: ' in een keten van gelijkheden.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Haal op wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'product-eerst',
              prompt: String.raw`Bereken \(3 + 4 \cdot 2\). Leg uit welke bewerking je eerst doet.`,
              visualization: { type: 'arithmetic', expression: '3 + 4 * 2' },
              answer: String.raw`\(3 + 4 \cdot 2 = 3 + 8 = 11\). Je doet eerst de vermenigvuldiging: \(4 \cdot 2 = 8\). Daarna tel je op: \(3 + 8 = 11\).`,
            },
            {
              id: 'haakjes',
              prompt: String.raw`Bereken \((20 - 12) : 4\). Waarom is de uitkomst anders dan bij \(20 - 12 : 4\)?`,
              answer: String.raw`\((20 - 12) : 4 = 8 : 4 = 2\). De haakjes veranderen de volgorde: zonder haakjes gaat de deling eerst en is \(20 - 12 : 4 = 20 - 3 = 17\).`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'De volgorde van bewerkingen',
          slides: [
            {
              layout: 'title', title: 'Volgorde van bewerkingen',
              subtitle: 'Haakjes, machten, × en ÷, + en −.',
            },
            {
              layout: 'predict', title: 'Wat komt eerst?',
              question: 'Bereken 6 + 2 · 3 en (6 + 2) · 3. Zijn de uitkomsten gelijk?',
              revealText: 'Nee. 6 + 2 · 3 = 6 + 6 = 12: eerst de vermenigvuldiging. (6 + 2) · 3 = 8 · 3 = 24: eerst wat tussen de haakjes staat.',
            },
            {
              layout: 'steps', title: 'De volgorde in vier stappen',
              steps: [
                { text: 'Stap 1: haakjes. Werk eerst uit wat tussen de haakjes staat, van binnen naar buiten.' },
                { text: 'Stap 2: machten (en vierkantswortels).' },
                { text: 'Stap 3: vermenigvuldigen en delen, van links naar rechts.' },
                { text: 'Stap 4: optellen en aftrekken, van links naar rechts.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: 5 + 2^3 · (7 − 4) − 6 : 3',
              steps: [
                { formula: String.raw`\(5 + 2^3 \cdot (7 - 4) - 6 : 3\)`, annotation: 'Eerst de haakjes: 7 − 4 = 3.' },
                { formula: String.raw`\(5 + 2^3 \cdot 3 - 6 : 3\)`, annotation: 'Dan de macht: 2^3 = 8.' },
                { formula: String.raw`\(5 + 8 \cdot 3 - 6 : 3\)`, annotation: 'Nu × en ÷ van links naar rechts: 8 · 3 = 24 en 6 : 3 = 2.' },
                { formula: String.raw`\(5 + 24 - 2 = 27\)`, annotation: '+ en − van links naar rechts: 5 + 24 = 29 en 29 − 2 = 27.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Machten en het minteken: −3^2 + 4',
              steps: [
                { formula: String.raw`\(-3^2 + 4\)`, annotation: 'Let op: de exponent hoort alleen bij 3, niet bij het minteken.' },
                { formula: String.raw`\(-9 + 4\)`, annotation: 'Eerst de macht: 3² = 9, daarna het minteken: −9.' },
                { formula: String.raw`\(-5\)`, annotation: '−9 + 4 = −5.' },
                { formula: String.raw`\((-3)^2 + 4 = 9 + 4 = 13\)`, annotation: 'Met haakjes hoort het minteken bij het grondtal.' },
              ],
            },
            {
              layout: 'comparison', title: 'Het gelijkheidsteken correct gebruiken',
              left: {
                title: 'Juist',
                content: 'Elke gelijkheid op zich is waar. Schrijf aparte gelijkheden of een uitwerking onder elkaar.',
                example: '3 + 4 = 7 en 7 + 2 = 9',
              },
              right: {
                title: 'Foutieve keten',
                content: '3 + 4 = 7 + 2 = 9 is onwaar: er staat 3 + 4 = 7 + 2, dus 7 = 9. Dat klopt niet. Een keten van gelijkheden mag alleen als elk gelijkheidsteken klopt.',
                example: '3 + 4 = 7 + 2 is fout, want 7 ≠ 9',
              },
            },
            {
              layout: 'steps', title: 'Zo werk je uit',
              steps: [
                { text: 'Schrijf de oorspronkelijke uitdrukking over en werk één bewerking per stap uit.' },
                { text: 'Bereken eerst het stuk dat volgens de volgorde aan de beurt is en vervang het door de uitkomst.' },
                { text: 'Schrijf elke regel apart: elke regel moet gelijk zijn aan de vorige. Gebruik geen keten als een tussenstap niet klopt.' },
                { text: 'Controleer je uitkomst met een ruwe schatting of met de rekenmachine.' },
              ],
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'Volgorde: haakjes → machten (en wortels) → × en ÷ (links naar rechts) → + en − (links naar rechts).',
                'Een keten van gelijkheden mag alleen als elk gelijkheidsteken klopt.',
                '−3² = −9 (macht voor minteken), maar (−3)² = 9.',
                'Werk stap voor stap en schrijf de tussenstappen op.',
              ],
              keyTakeaway: 'Bepaal eerst welke bewerking aan de beurt is, bereken alleen dat stuk en schrijf de nieuwe regel op.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Reken uit in de juiste volgorde',
          heading: 'Reken eerst op papier.',
          prompt: 'Werk elke stap eerst op papier uit. Typ daarna de uitkomst en druk op Controleer.',
          lab: {
            type: 'arithmetic',
            problems: [
              {
                id: 'product-eerst',
                expression: '-8 + (-2) * 3',
                steps: [
                  {
                    prompt: String.raw`Bereken eerst de vermenigvuldiging: \((-2) \cdot 3\).`,
                    expected: '(-2) * 3',
                    hint: 'Negatief × positief = negatief: 2 · 3 = 6, dus −6.',
                    explanation: String.raw`\((-2) \cdot 3 = -6\).`,
                  },
                  {
                    prompt: String.raw`Vervang door −6 en bereken: \(-8 + (-6)\).`,
                    expected: '-8 + (-6)',
                    hint: 'Twee negatieve getallen optellen: 8 + 6 = 14, dus −14.',
                    explanation: String.raw`\(-8 + (-6) = -14\).`,
                  },
                ],
              },
              {
                id: 'haakjes-en-macht',
                expression: '2^3 * (7 - 4)',
                steps: [
                  {
                    prompt: String.raw`Bereken eerst de haakjes: \(7 - 4\).`,
                    expected: '7 - 4',
                    hint: '7 − 4 = 3.',
                    explanation: '7 − 4 = 3.',
                  },
                  {
                    prompt: String.raw`Bereken de macht: \(2^3\).`,
                    expected: '2^3',
                    hint: '2 · 2 · 2 = 8.',
                    explanation: '2³ = 8.',
                  },
                  {
                    prompt: String.raw`Vermenigvuldig: \(8 \cdot 3\).`,
                    expected: '8 * 3',
                    hint: '8 · 3 = 24.',
                    explanation: String.raw`\(2^3 \cdot (7 - 4) = 8 \cdot 3 = 24\).`,
                  },
                ],
              },
              {
                id: 'deling-en-haakjes',
                expression: '20 - 12 / (2 + 2)',
                steps: [
                  {
                    prompt: String.raw`Bereken eerst de haakjes: \(2 + 2\).`,
                    expected: '2 + 2',
                    hint: '2 + 2 = 4.',
                    explanation: '2 + 2 = 4.',
                  },
                  {
                    prompt: String.raw`Bereken de deling: \(12 : 4\).`,
                    expected: '12 / 4',
                    hint: '12 : 4 = 3.',
                    explanation: '12 : 4 = 3.',
                  },
                  {
                    prompt: String.raw`Bereken ten slotte: \(20 - 3\).`,
                    expected: '20 - 3',
                    hint: '20 − 3 = 17.',
                    explanation: String.raw`\(20 - 12 : (2 + 2) = 20 - 3 = 17\).`,
                  },
                ],
              },
              {
                id: 'macht-en-minteken',
                expression: '-3^2 + 4',
                steps: [
                  {
                    prompt: String.raw`Bereken eerst de macht \(3^2\). Let op: het minteken staat buiten de macht.`,
                    expected: '3^2',
                    hint: 'De exponent hoort alleen bij 3: 3 · 3 = 9.',
                    explanation: '3² = 9.',
                  },
                  {
                    prompt: String.raw`Vervang en bereken: \(-9 + 4\).`,
                    expected: '-9 + 4',
                    hint: '−9 + 4: van −9 ga je 4 naar rechts.',
                    explanation: String.raw`\(-3^2 + 4 = -9 + 4 = -5\).`,
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Reken uit en controleer', heading: 'Werk in je schrift.',
          instructions: [
            String.raw`Bereken: \(12 - 3 \cdot 4 + 2\).`,
            String.raw`Bereken: \(20 : 4 \cdot 5\). Let op: × en ÷ van links naar rechts.`,
            String.raw`Bereken: \(4 + 2^3 \cdot 3 - 5\).`,
            String.raw`Bereken: \((-2)^2 + 3 \cdot (8 - 15 : 3)\).`,
            String.raw`Een leerling koopt 3 schriften van € 2,50 en 2 pennen van € 1,25. Hij betaalt met een briefje van € 20. Bereken het bedrag dat hij terugkrijgt met de uitdrukking \(20 - (3 \cdot 2,50 + 2 \cdot 1,25)\).`,
            String.raw`Een leerling schrijft: \(10 - 2 \cdot 3 = 8 \cdot 3 = 24\) en \(3 + 4 = 7 + 2 = 9\). Wat gaat er in beide uitwerkingen fout? Verbeter en schrijf de gelijkheden correct.`,
          ],
          extraInstructions: [
            String.raw`Bereken met een correcte uitwerking onder elkaar: \(2 \cdot (3 + 4^2) - (12 - 8 : 2)\).`,
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Bereken de uitdrukking',
          prompt: String.raw`Bereken \(-2^2 + 3 \cdot (5 - 2)\).`,
          visualization: { type: 'arithmetic', expression: '-2^2 + 3 * (5 - 2)' },
          options: [
            String.raw`\(5\)`,
            String.raw`\(13\)`,
            String.raw`\(-13\)`,
            String.raw`\(21\)`,
          ],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
