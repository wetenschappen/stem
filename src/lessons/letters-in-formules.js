// Wiskunde 1e graad A-stroom · I-Wis-a LPD 29 (letters als onbekenden en variabelen).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe gebruik je letters in formules en vergelijkingen?',
  objectives: [
    { prefix: 'Ik kan ', verb: 'een letter lezen', suffix: ' als onbekende in een vergelijking.' },
    { prefix: 'Ik kan ', verb: 'met een formule', suffix: ' de omtrek, oppervlakte of het volume berekenen.' },
    { prefix: 'Ik kan ', verb: 'een uitdrukking met letters herleiden', suffix: ' door gelijksoortige termen samen te nemen.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Wat weet je nog over letters?', thinkSeconds: 40,
          questions: [
            {
              id: 'onbekende',
              prompt: String.raw`Welke waarde moet \(x\) hebben in \(x + 5 = 12\)? Leg uit hoe je ze vindt.`,
              visualization: { type: 'equation-figure', equation: { left: [1, 5], right: [0, 12] } },
              answer: String.raw`\(x = 12 - 5 = 7\). Je trekt 5 van beide leden af. Controle: \(7 + 5 = 12\).`,
            },
            {
              id: 'omtrek',
              prompt: String.raw`De omtrek van een rechthoek is \(O = 2(l + b)\). Bereken de omtrek voor \(l = 6\) en \(b = 4\).`,
              answer: String.raw`\(O = 2(6 + 4) = 2 \cdot 10 = 20\). De omtrek is 20 (bijvoorbeeld 20 cm als de zijden in cm staan).`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Letters als onbekenden en variabelen',
          slides: [
            {
              layout: 'title', title: 'Letters in formules',
              subtitle: 'Een letter kan een onbekende zijn of een variabele die verschillende waarden aanneemt.',
            },
            {
              layout: 'predict', title: 'Wat betekent de letter?',
              question: 'In x + 5 = 12 is x een onbekende. In O = 2(l + b) zijn l en b variabelen. Wat is het verschil?',
              revealText: 'Bij x + 5 = 12 zoek je één waarde: x = 7. In O = 2(l + b) staan l en b voor lengte en breedte; je vult er verschillende getallen in om de omtrek te berekenen.',
            },
            {
              layout: 'equation-solver', title: 'Los x + 5 = 12 op',
              steps: [
                { formula: String.raw`\(x + 5 = 12\)`, annotation: 'De onbekende x staat links, samen met 5.' },
                { formula: String.raw`\(x = 12 - 5\)`, annotation: 'Trek 5 aan beide leden af.' },
                { formula: String.raw`\(x = 7\)`, annotation: String.raw`Controle: \(7 + 5 = 12\).` },
              ],
            },
            {
              layout: 'definition', title: 'Onbekende en variabele',
              term: 'Onbekende, variabele en veralgemening',
              explanation: 'Een letter kan een getal voorstellen. De rol van de letter hangt af van de situatie.',
              conditions: [
                'Een onbekende is een letter waarvan je één waarde zoekt, zoals x in x + 5 = 12.',
                'Een variabele is een letter die verschillende waarden kan aannemen, zoals l en b in O = 2(l + b).',
                'Een veralgemening is een uitspraak die voor alle getallen geldt, bijvoorbeeld a + b = b + a.',
              ],
              examples: [
                { formula: 'x + 5 = 12', note: 'de onbekende is x = 7' },
                { formula: 'O = 2(l + b)', note: 'l en b zijn variabelen; bij l = 6 en b = 4 is O = 20' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Formules voor vlakke figuren en ruimtefiguren',
              steps: [
                { formula: String.raw`\(O = 2(l + b)\)`, annotation: 'Omtrek van een rechthoek met lengte l en breedte b.' },
                { formula: String.raw`\(A = l \cdot b\)`, annotation: 'Oppervlakte van een rechthoek.' },
                { formula: String.raw`\(A = \frac{b \cdot h}{2}\)`, annotation: 'Oppervlakte van een driehoek met basis b en hoogte h.' },
                { formula: String.raw`\(V = l \cdot b \cdot h\)`, annotation: 'Volume van een balk met lengte l, breedte b en hoogte h.' },
              ],
            },
            {
              layout: 'steps', title: 'Rekenen met een formule',
              steps: [
                { text: 'Omtrek van een rechthoek met l = 6 cm en b = 4 cm: O = 2(6 + 4) = 2 · 10 = 20 cm.' },
                { text: 'Oppervlakte van die rechthoek: A = l · b = 6 · 4 = 24 cm².' },
                { text: 'Volume van een balk met h = 5 cm: V = l · b · h = 6 · 4 · 5 = 120 cm³.' },
                { text: 'Oppervlakte van een driehoek met b = 8 cm en h = 3 cm: A = (8 · 3) : 2 = 24 : 2 = 12 cm².' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Veralgemeen met letters',
              steps: [
                { formula: String.raw`\(a + b = b + a\)`, annotation: 'De som blijft gelijk als je de termen wisselt.' },
                { formula: String.raw`\(a \cdot b = b \cdot a\)`, annotation: 'Ook het product verandert niet als je de factoren wisselt.' },
                { formula: String.raw`\(a \cdot 0 = 0\)`, annotation: 'Elk getal maal 0 is 0.' },
                { formula: String.raw`\(a \cdot 1 = a\)`, annotation: 'Elk getal maal 1 blijft hetzelfde.' },
              ],
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'Een onbekende: je zoekt één waarde, bijvoorbeeld x in x + 5 = 12.',
                'Een variabele: je vult een waarde in, bijvoorbeeld l en b in O = 2(l + b).',
                'Gelijksoortige termen tel je op: 3x + 2x = 5x.',
              ],
              keyTakeaway: 'Een letter vervangt een getal; houd altijd bij welk getal ze voorstelt.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Werk met formules en letters',
          heading: 'Vul de formule of de waarde in.',
          prompt: String.raw`Reken eerst op papier en typ dan je antwoord. Je mag een formule met letters of een getal invullen.`,
          lab: {
            type: 'algebra',
            problems: [
              {
                id: 'omtrek-rechthoek',
                context: String.raw`Een rechthoek heeft lengte \(l\) en breedte \(b\).`,
                variables: ['l', 'b'],
                steps: [
                  {
                    prompt: String.raw`Welke formule geeft de omtrek \(O\) van de rechthoek?`,
                    expected: '2*(l+b)',
                    hint: 'De omtrek is twee keer de lengte plus twee keer de breedte.',
                    explanation: String.raw`De omtrek bestaat uit twee lengtes en twee breedtes: \(O = 2l + 2b = 2(l + b)\).`,
                  },
                  {
                    prompt: String.raw`Bereken de omtrek als \(l = 6\) en \(b = 4\).`,
                    expected: '20',
                    hint: String.raw`Vul in: \(2 \cdot (6 + 4)\).`,
                    explanation: String.raw`\(2 \cdot (6 + 4) = 2 \cdot 10 = 20\).`,
                  },
                ],
              },
              {
                id: 'oppervlakte',
                context: String.raw`Je hebt een rechthoek met lengte \(l\) en breedte \(b\), en een driehoek met basis \(b\) en hoogte \(h\).`,
                variables: ['l', 'b', 'h'],
                steps: [
                  {
                    prompt: String.raw`Schrijf de formule voor de oppervlakte \(A\) van de rechthoek.`,
                    expected: 'l*b',
                    hint: 'Vermenigvuldig de lengte met de breedte.',
                    explanation: String.raw`De oppervlakte van een rechthoek is lengte maal breedte: \(A = l \cdot b\).`,
                  },
                  {
                    prompt: String.raw`Schrijf de formule voor de oppervlakte \(A\) van de driehoek.`,
                    expected: 'b*h/2',
                    hint: 'De oppervlakte van een driehoek is de helft van basis maal hoogte.',
                    explanation: String.raw`De oppervlakte van een driehoek is de helft van het product van basis en hoogte: \(A = \frac{b \cdot h}{2}\).`,
                  },
                ],
              },
              {
                id: 'veralgemening',
                expression: 'a + 7 + a - 2',
                variables: ['a'],
                steps: [
                  {
                    prompt: 'Herleid de uitdrukking.',
                    expected: '2a + 5',
                    hint: 'Tel de termen met a samen en daarna de getallen: 7 − 2.',
                    explanation: 'a + a = 2a en 7 - 2 = 5, dus a + 7 + a - 2 = 2a + 5.',
                  },
                ],
              },
              {
                id: 'onbekende-x',
                expression: 'x + 5 = 12',
                context: String.raw`Los de vergelijking op.`,
                variables: ['x'],
                steps: [
                  {
                    prompt: 'Welke waarde heeft x?',
                    expected: '7',
                    hint: 'Trek 5 af van beide leden: x = 12 − 5.',
                    explanation: String.raw`\(x = 12 - 5 = 7\). Controle: \(7 + 5 = 12\).`,
                  },
                  {
                    prompt: 'Controleer je oplossing: vul x = 7 in en bereken 7 + 5.',
                    expected: '12',
                    hint: 'Vervang x door 7 in x + 5.',
                    explanation: '7 + 5 = 12, gelijk aan het rechterlid.',
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Reken met formules', heading: 'Werk in je schrift.',
          instructions: [
            'Bereken de omtrek van een rechthoek met lengte l = 7 cm en breedte b = 3 cm met de formule O = 2(l + b). Schrijf de tussenstap op.',
            'Bereken de oppervlakte van een rechthoek met l = 12 cm en b = 5 cm en de oppervlakte van een driehoek met basis b = 10 cm en hoogte h = 6 cm.',
            'De inhoud van een balk is V = l · b · h. Bereken V voor l = 8 dm, b = 3 dm en h = 4 dm.',
            'Herleid: 4a + 3 + 2a − 1.',
            'Los op: x + 9 = 14. Controleer je antwoord door in te vullen.',
            'Een leerling schrijft bij 3x + 2x − 4 als antwoord 5x² − 4. Wat gaat er fout? Geef het juiste antwoord en leg uit.',
          ],
          extraInstructions: [
            'Bedenk de formule voor de omtrek van een gelijkbenige driehoek met basis b en twee gelijke zijden s. Bereken de omtrek voor b = 6 cm en s = 5 cm.',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Kies de juiste zijde',
          prompt: String.raw`De omtrek van een vierkant is \(O = 4z\), waarbij \(z\) de zijde is. Een vierkant heeft omtrek 36 cm. Hoe groot is de zijde \(z\)?`,
          options: [String.raw`\(z = 9\) cm`, String.raw`\(z = 18\) cm`, String.raw`\(z = 32\) cm`, String.raw`\(z = 144\) cm`],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
