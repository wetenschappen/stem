// Wiskunde 1e jaar · geïnspireerd op Nando 1 M5 (hoofdbewerkingen met
// gehele getallen). Alle voorbeelden en opdrachten zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe reken je correct met negatieve getallen?',
  objectives: [
    { prefix: 'Ik kan ', verb: 'optellen en aftrekken', suffix: ' met negatieve getallen.' },
    { prefix: 'Ik kan ', verb: 'vermenigvuldigen en delen', suffix: ' met negatieve getallen.' },
    { prefix: 'Ik kan de volgorde van bewerkingen ', verb: 'toepassen', suffix: ' bij negatieve getallen.' },
  ],
  tools: {
    rekenmachine: {
      title: 'Uitkomst controleren',
      link: { label: 'GeoGebra rekenmachine', href: 'https://www.geogebra.org/scientific' },
      instruction: 'Gebruik haakjes rond een negatief getal.',
    },
  },
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Reken met wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'som',
              prompt: String.raw`Bereken \(-7+4\).`,
              visualization: { type: 'arithmetic', expression: '-7 + 4' },
              answer: String.raw`\(-3\). Van \(-7\) ga je 4 eenheden naar rechts op de getallenas: \(-7+4=-3\).`,
            },
            {
              id: 'teken',
              prompt: String.raw`Bereken \(6+(-9)\). Welk teken heeft de uitkomst?`,
              answer: String.raw`\(6+(-9)=6-9=-3\). De uitkomst is negatief, want 9 is groter dan 6.`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Werk met de tekens',
          slides: [
            { layout: 'title', title: 'Rekenen met negatieve getallen', subtitle: 'Eerst de tekens, dan de bewerkingen.' },
            {
              layout: 'predict', title: 'Kouder worden',
              question: 'Het is −3 °C. Het wordt 5 °C kouder. Wat is de nieuwe temperatuur?',
              revealText: '−3 − 5 = −8 °C. Je gaat op de temperatuurladder 5 eenheden naar beneden.',
            },
            {
              layout: 'steps', title: 'Twee tekens na elkaar',
              steps: [
                { text: '+ (−4) is hetzelfde als − 4. Voorbeeld: 6 + (−4) = 6 − 4 = 2.' },
                { text: '− (−4) is hetzelfde als + 4. Voorbeeld: 2 − (−4) = 2 + 4 = 6.' },
                { text: '+ (+4) blijft + 4 en − (+4) blijft − 4.' },
                { text: 'Bij × en ÷ geldt: twee gelijke tekens geven +, twee verschillende tekens geven −.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Reken de voorbeelden na',
              steps: [
                { formula: String.raw`\(6+(-9)=-3\)`, annotation: '6 + (−9) = 6 − 9. Je houdt −3 over.' },
                { formula: String.raw`\(-3-(-5)=-3+5=2\)`, annotation: '− (−5) = +5. Van −3 ga je 5 naar rechts.' },
                { formula: String.raw`\(-4\cdot(-3)=12\)`, annotation: 'Negatief × negatief = positief: 4 · 3 = 12.' },
                { formula: String.raw`\((-12):(-4)=3\)`, annotation: 'Negatief : negatief = positief: 12 : 4 = 3.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Volgorde van bewerkingen',
              steps: [
                { formula: String.raw`\(-6+(-3)\cdot 2\)`, annotation: 'Eerst vermenigvuldigen: (−3) · 2 = −6.' },
                { formula: String.raw`\(-6+(-6)\)`, annotation: 'Vervang (−3) · 2 door −6.' },
                { formula: String.raw`\(-12\)`, annotation: 'Twee negatieve getallen optellen: −(6 + 6) = −12.' },
                { formula: String.raw`\((-12):(-3)-(-4)=4+4=8\)`, annotation: 'Eerst de deling, en − (−4) = +4.' },
              ],
            },
            {
              layout: 'steps', title: 'Controleer je antwoord',
              steps: [
                { text: 'Bepaal eerst het teken. Een fout teken is de meest voorkomende fout.' },
                { text: 'Reken daarna met de absolute waarden, bijvoorbeeld 6 + 6 = 12, en zet het juiste teken ervoor.' },
                { text: 'Reken bij een uitdrukking stap voor stap en schrijf elke tussenstap op.' },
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
          id: 'lab', kind: 'lab', title: 'Voer de tussenstappen in', heading: 'Reken stap voor stap.',
          prompt: String.raw`Typ na elke stap de uitkomst. Een fout teken? Verbeter je antwoord en controleer opnieuw.`,
          lab: {
            type: 'arithmetic',
            problems: [
              {
                id: 'product-eerst',
                expression: '-8 + (-2) * 3',
                steps: [
                  {
                    prompt: String.raw`Bereken eerst de vermenigvuldiging: \((-2)\cdot 3\).`,
                    expected: '(-2) * 3',
                    hint: 'Negatief × positief = negatief: 2 · 3 = 6, dus −6.',
                    explanation: '(-2) · 3 = -6.',
                  },
                  {
                    prompt: String.raw`Vervang \((-2)\cdot 3\) door \(-6\) en bereken: \(-8+(-6)\).`,
                    expected: '-8 + (-6)',
                    hint: 'Twee negatieve getallen optellen: tel 8 en 6 op en zet een minteken.',
                    explanation: '-8 + (-6) = -14.',
                  },
                ],
              },
              {
                id: 'deling-en-aftrekken',
                expression: '(-24) / (-4) - (-5)',
                steps: [
                  {
                    prompt: String.raw`Bereken eerst de deling: \((-24):(-4)\).`,
                    expected: '(-24) / (-4)',
                    hint: 'Negatief : negatief = positief.',
                    explanation: '(-24) : (-4) = 6.',
                  },
                  {
                    prompt: String.raw`Bereken nu: \(6-(-5)\).`,
                    expected: '6 - (-5)',
                    hint: 'Trek een negatief getal af: − (−5) = +5.',
                    explanation: '6 - (-5) = 6 + 5 = 11.',
                  },
                ],
              },
              {
                id: 'haakjes',
                expression: '-3 * ((-2) + 6)',
                steps: [
                  {
                    prompt: String.raw`Bereken eerst wat tussen de haakjes staat: \(-2+6\).`,
                    expected: '-2 + 6',
                    hint: 'Van −2 ga je 6 eenheden naar rechts.',
                    explanation: '-2 + 6 = 4.',
                  },
                  {
                    prompt: String.raw`Vervang de haakjes door 4 en bereken: \(-3\cdot 4\).`,
                    expected: '-3 * 4',
                    hint: 'Negatief × positief = negatief.',
                    explanation: '-3 · 4 = -12.',
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Reken en controleer', heading: 'Bereken in je schrift.',
          instructions: [
            String.raw`Bereken: \(-8+3\) en \(-8-3\). Leg uit waarom de uitkomsten verschillen.`,
            String.raw`Bereken: \(5+(-9)\) en \(-5-(-9)\).`,
            String.raw`Bereken: \(-4\cdot(-6)\) en \(-36:(-9)\).`,
            String.raw`Bereken: \(-10+4\cdot(-3)\).`,
            String.raw`Bereken: \((-20):4-(-6)\).`,
            'De temperatuur was −12 °C. Ze stijgt eerst 5 °C en daalt daarna 8 °C. Wat is de temperatuur nu?',
          ],
          extraInstructions: [
            String.raw`Zoek twee gehele getallen met tegengesteld teken waarvan het product \(-24\) is. Vind twee verschillende koppels.`,
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Bereken de uitkomst', prompt: String.raw`Bereken \(-5-(-8)\).`,
          visualization: { type: 'arithmetic', expression: '-5 - (-8)' },
          options: [String.raw`\(-13\)`, String.raw`\(-3\)`, String.raw`\(3\)`, String.raw`\(13\)`],
          answerIndex: 2,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
