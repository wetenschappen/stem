// Wiskunde 1e graad A-stroom · I-Wis-a LPD 32 (rekenen met uitdrukkingen).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe herleid je uitdrukkingen met haakjes en merkwaardige producten?',
  objectives: [
    { prefix: 'Ik kan ', verb: 'gelijksoortige eentermen', suffix: ' optellen en aftrekken bij het herleiden.' },
    { prefix: 'Ik kan ', verb: 'de distributiviteit toepassen', suffix: ' om haakjes weg te werken.' },
    { prefix: 'Ik kan ', verb: 'de merkwaardige producten', suffix: ' (a + b)² en (a + b)(a − b) herkennen en uitwerken.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'distributiviteit',
              prompt: 'Bereken 3 · (2 + 4) en (3 · 2) + (3 · 4). Wat merk je op?',
              answer: '3 · (2 + 4) = 3 · 6 = 18 en (3 · 2) + (3 · 4) = 6 + 12 = 18. Beide uitkomsten zijn gelijk: a · (b + c) = a · b + a · c.',
            },
            {
              id: 'gelijksoortig',
              prompt: 'Welke termen in 5x + 3x² + 2x + 7 zijn gelijksoortig? Herleid de uitdrukking.',
              answer: '5x en 2x zijn gelijksoortige termen: beide hebben de letter x met exponent 1. Samen zijn ze 7x. De termen 3x² en 7 blijven apart. Het resultaat is 3x² + 7x + 7.',
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Herleiden en haakjes wegwerken',
          slides: [
            {
              layout: 'title', title: 'Rekenen met uitdrukkingen',
              subtitle: 'Herleiden, haakjes wegwerken en merkwaardige producten.',
            },
            {
              layout: 'predict', title: 'Wat gebeurt er met de haakjes?',
              question: 'Werk 3(x + 2) weg. Is dat 3x + 2 of 3x + 6?',
              revealText: '3(x + 2) = 3 · x + 3 · 2 = 3x + 6. Je vermenigvuldigt 3 met elke term tussen de haakjes.',
            },
            {
              layout: 'equation-solver', title: 'Gelijksoortige termen samenvoegen',
              steps: [
                { formula: String.raw`\(3x + 2x - 4\)`, annotation: '3x en 2x zijn gelijksoortig: dezelfde letter met exponent 1.' },
                { formula: String.raw`\(= 5x - 4\)`, annotation: '3 + 2 = 5, dus 3x + 2x = 5x.' },
                { formula: String.raw`\(-2(x - 3)\)`, annotation: 'Volgend voorbeeld: haakjes wegwerken.' },
                { formula: String.raw`\(= -2x + 6\)`, annotation: '−2 · x = −2x en −2 · (−3) = +6.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Merkwaardige producten',
              steps: [
                { formula: String.raw`\((x + 3)^2\)`, annotation: 'Vierkant van een som: (a + b)² = a² + 2ab + b².' },
                { formula: String.raw`\(= x^2 + 2 \cdot x \cdot 3 + 3^2\)`, annotation: 'Hier is a = x en b = 3.' },
                { formula: String.raw`\(= x^2 + 6x + 9\)`, annotation: 'Herleid en rangschik volgens dalende exponent.' },
                { formula: String.raw`\((x - 4)(x + 4) = x^2 - 16\)`, annotation: 'Verschil van twee vierkanten: (a − b)(a + b) = a² − b².' },
              ],
            },
            {
              layout: 'steps', title: 'Haakjes wegwerken: let op de tekens',
              steps: [
                { text: '2(x + 1) − 3(x − 2) = 2x + 2 − 3x + 6, want −3 · x = −3x en −3 · (−2) = +6.' },
                { text: 'Herleiden: 2x − 3x + 2 + 6 = −x + 8.' },
                { text: '−2(x − 3) = −2x + 6: het minteken verandert het teken van elk product.' },
                { text: 'Schrijf je antwoord bij voorkeur volgens dalende exponent: eerst x², dan x, dan het getal.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Controleer met een getal',
              steps: [
                { formula: String.raw`\(2(x + 1) - 3(x - 2) = -x + 8\)`, annotation: 'We controleren met x = 4.' },
                { formula: String.raw`\(2 \cdot (4 + 1) - 3 \cdot (4 - 2) = 10 - 6 = 4\)`, annotation: 'Linkerlid van de oorspronkelijke uitdrukking.' },
                { formula: String.raw`\(-4 + 8 = 4\)`, annotation: 'Rechterlid van de herleide vorm.' },
                { formula: String.raw`\(4 = 4\)`, annotation: 'De herleide uitdrukking klopt voor x = 4.' },
              ],
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'Gelijksoortige eentermen hebben dezelfde letters met dezelfde exponenten; je telt hun coëfficiënten op.',
                'Distributiviteit: a(b + c) = ab + ac. Let op het teken bij een negatieve factor.',
                '(a + b)² = a² + 2ab + b² en (a − b)(a + b) = a² − b².',
                'Rangschik het resultaat volgens dalende exponent.',
              ],
              keyTakeaway: 'Herleid stap voor stap en controleer desnoods met een getal voor x.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Herleid de uitdrukkingen',
          heading: 'Werk eerst op papier.',
          prompt: 'Werk op papier uit en typ dan het resultaat. Herleidde vormen worden op hun waarde gecontroleerd.',
          lab: {
            type: 'algebra',
            problems: [
              {
                id: 'herleiden',
                expression: '3x + 2x - 4',
                variables: ['x'],
                steps: [
                  {
                    prompt: 'Herleid de uitdrukking.',
                    expected: '5x - 4',
                    hint: 'Tel de gelijksoortige termen 3x en 2x op.',
                    explanation: '3x + 2x = 5x, dus 3x + 2x - 4 = 5x - 4.',
                  },
                ],
              },
              {
                id: 'haakjes-wegwerken',
                expression: '-2(x - 3)',
                variables: ['x'],
                steps: [
                  {
                    prompt: 'Werk de haakjes weg.',
                    expected: '-2x + 6',
                    hint: 'Vermenigvuldig −2 met beide termen: −2 · x en −2 · (−3).',
                    explanation: '−2 · x = −2x en −2 · (−3) = +6, dus −2(x − 3) = −2x + 6.',
                  },
                ],
              },
              {
                id: 'merkwaardig-product',
                expression: '(x + 3)^2',
                variables: ['x'],
                steps: [
                  {
                    prompt: 'Werk het merkwaardige product uit.',
                    expected: 'x^2 + 6x + 9',
                    hint: 'Gebruik (a + b)² = a² + 2ab + b² met a = x en b = 3.',
                    explanation: '(x + 3)² = x² + 2 · x · 3 + 3² = x² + 6x + 9.',
                  },
                ],
              },
              {
                id: 'gemengd',
                expression: '2(x + 1) - 3(x - 2)',
                variables: ['x'],
                steps: [
                  {
                    prompt: 'Werk eerst 2(x + 1) weg.',
                    expected: '2x + 2',
                    hint: 'Vermenigvuldig 2 met x en met 1.',
                    explanation: '2(x + 1) = 2 · x + 2 · 1 = 2x + 2.',
                  },
                  {
                    prompt: 'Werk nu −3(x − 2) weg en herleid de hele uitdrukking.',
                    expected: '-x + 8',
                    hint: '−3(x − 2) = −3x + 6. Combineer daarna 2x − 3x en 2 + 6.',
                    explanation: '2x + 2 − 3x + 6 = (2x − 3x) + (2 + 6) = −x + 8.',
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Herleid en werk uit', heading: 'Werk in je schrift.',
          instructions: [
            'Herleid: 7a − 3a + 2a.',
            'Werk de haakjes weg en herleid: 4(2x − 3) − 2(x + 5).',
            'Werk uit: (x + 5)².',
            'Werk uit: (x − 7)(x + 7).',
            'Een rechthoek heeft lengte (x + 4) cm en breedte (x + 2) cm. Schrijf de uitdrukking voor de oppervlakte en herleid ze.',
            'Een leerling schrijft: −3(x − 2) = −3x − 6. Wat is de fout? Geef de juiste uitwerking.',
          ],
          extraInstructions: [
            'Werk uit en herleid: (2x − 3)².',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Kies de juiste uitwerking',
          prompt: String.raw`Wat is de uitwerking van \((3x + 1)^2\)?`,
          options: [
            String.raw`\(9x^2 + 6x + 1\)`,
            String.raw`\(9x^2 + 1\)`,
            String.raw`\(9x^2 + 3x + 1\)`,
            String.raw`\(3x^2 + 6x + 1\)`,
          ],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
