// Wiskunde 4e jaar · geïnspireerd op Nando 4 M13 (de functie f met f(x) = c/x).
// Tweede les op hetzelfde lab, met de nadruk op symmetrie, tekens en verloop.
// Alle voorbeelden, opdrachten en antwoorden zijn eigen materiaal.
const hyperbola = {
  type: 'inverse-proportion',
  bothBranches: true,
  c: -6,
  cOptions: [-6, 6],
  x: 3,
  xMin: -9,
  xMax: 9,
  step: 1,
  domain: [-9, 9],
  range: [-9, 9],
  symbolX: 'x',
  symbolY: 'y',
  nameX: 'x',
  nameY: 'y',
  unitX: '',
  unitY: '',
  xLabel: 'x',
  yLabel: 'y',
  tableValues: [-6, -3, -1, 0, 1, 3, 6],
}

export const board = {
  subject: 'Wiskunde',
  title: 'Hoe controleer je symmetrie en tekens bij f(x) = c/x?',
  objectives: [
    { prefix: 'Ik kan de symmetrie om de oorsprong ', verb: 'controleren', suffix: ' door f(−x) en −f(x) te berekenen.' },
    { prefix: 'Ik kan de tekentabel van f(x) = c/x ', verb: 'opstellen', suffix: ' voor c > 0 en c < 0.' },
    { prefix: 'Ik kan het verloop op elke tak ', verb: 'verklaren', suffix: ' met het teken van c.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'voorkennis', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'tekens',
              prompt: String.raw`Bereken \(f(4)\), \(f(-4)\) en \(f(-2)\) voor \(f(x) = \frac{8}{x}\). Welke tekens krijg je?`,
              answer: String.raw`\(f(4) = \frac{8}{4} = 2\), \(f(-4) = \frac{8}{-4} = -2\) en \(f(-2) = \frac{8}{-2} = -4\). Voor x > 0 is f(x) positief; voor x < 0 is f(x) negatief.`,
            },
            {
              id: 'verband',
              prompt: 'In een waardentabel staan twee waarden van een functie f: f(−3) = −4 en f(3) = 4. Welk verband tussen f(−x) en f(x) herken je? Leg uit.',
              answer: 'De functiewaarden zijn tegengestelde getallen: f(−x) = −f(x). De punten (−3; −4) en (3; 4) liggen symmetrisch om de oorsprong.',
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Symmetrie, tekens en verloop',
          slides: [
            {
              layout: 'title', title: 'Symmetrie bij f(x) = c/x',
              subtitle: 'Controleer f(−x) = −f(x), bepaal de tekens en het verloop op elke tak.',
            },
            {
              layout: 'predict', title: 'Wat gebeurt er met de tekens als c negatief wordt?',
              question: 'Voor f(x) = −6/x: is f(2) positief of negatief? En f(−2)?',
              revealText: 'f(2) = −6 ÷ 2 = −3 (negatief) en f(−2) = −6 ÷ (−2) = 3 (positief). Bij c < 0 zijn de tekens omgekeerd aan die bij c > 0.',
            },
            {
              layout: 'value-table', title: 'Waardentabel van f(x) = 12/x',
              formula: 'f(x) = 12/x',
              xLabel: 'x',
              yLabel: 'f(x)',
              rows: [
                { x: '-4', y: '-3' },
                { x: '-2', y: '-6' },
                { x: '-1', y: '-12' },
                { x: '0', y: '|' },
                { x: '1', y: '12' },
                { x: '2', y: '6' },
                { x: '4', y: '3' },
              ],
              calculation: 'f(−4) = 12 ÷ (−4) = −3',
              note: 'De waarden links en rechts van 0 zijn tegengesteld: f(−4) = −3 en f(4) = 3, dus f(−4) = −f(4).',
            },
            {
              layout: 'equation-solver', title: 'Controleer f(−x) = −f(x)',
              steps: [
                { formula: String.raw`\(f(x) = \dfrac{12}{x}\)`, annotation: 'Neem een x die niet 0 is.' },
                { formula: String.raw`\(f(4) = \dfrac{12}{4} = 3\)`, annotation: 'Bereken f(x).' },
                { formula: String.raw`\(f(-4) = \dfrac{12}{-4} = -3\)`, annotation: 'Bereken f(−x).' },
                { formula: String.raw`\(f(-4) = -f(4)\)`, annotation: 'De uitkomsten zijn tegengestelde getallen: symmetrie om de oorsprong.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Tekens en verloop bij c = −6',
              steps: [
                { formula: String.raw`\(g(x) = \dfrac{-6}{x}\)`, annotation: 'c = −6 < 0.' },
                { formula: String.raw`\(x < 0 \Rightarrow g(x) > 0\)`, annotation: 'Links van de y-as ligt de tak boven de x-as (tweede kwadrant).' },
                { formula: String.raw`\(x > 0 \Rightarrow g(x) < 0\)`, annotation: 'Rechts van de y-as ligt de tak onder de x-as (vierde kwadrant).' },
                { formula: String.raw`\(g(-2) = 3 \text{ en } g(2) = -3\)`, annotation: 'Ook hier is g(−2) = −g(2). De functie stijgt op elke tak.' },
              ],
            },
            {
              layout: 'steps', title: 'Zo controleer je de symmetrie',
              steps: [
                { text: 'Kies een getal x dat niet 0 is en bereken f(x).' },
                { text: 'Bereken f(−x) met de tegengestelde waarde.' },
                { text: 'Controleer of f(−x) gelijk is aan −f(x).' },
                { text: 'Klopt dat, dan hoort bij het punt (x; f(x)) ook het punt (−x; −f(x)): de grafiek is symmetrisch om de oorsprong.' },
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
          id: 'lab', kind: 'lab', title: 'Onderzoek symmetrie en tekens',
          heading: 'Kies c = −6 en daarna c = 6.',
          prompt: String.raw`Onderzoek de symmetrie en de tekens van \(f(x) = c/x\). Kies eerst c = −6 en daarna c = 6. Kies x = 3 en daarna x = −3 en vergelijk de functiewaarden. Kies ook x = 0. Noteer je bevindingen in je schrift.`,
          promptEmphasis: ['c = −6', 'c = 6', 'x = 3', 'x = −3', 'x = 0'],
          lab: { ...hyperbola },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Controleer en verklaar', heading: 'Werk in je schrift.',
          instructions: [
            String.raw`Maak de waardentabel van \(f(x) = \frac{10}{x}\) voor x = −5, −2, −1, 0, 1, 2 en 5. Controleer voor elk koppel dat \(f(-x) = -f(x)\).`,
            String.raw`Bereken voor \(f(x) = \frac{9}{x}\) en \(g(x) = -\frac{9}{x}\): \(f(-3)\), \(f(3)\), \(g(-3)\) en \(g(3)\). Welke tekens zie je bij elk?`,
            String.raw`Stel de tekentabel op van \(f(x) = \frac{7}{x}\) en van \(h(x) = -\frac{7}{x}\).`,
            String.raw`Leg uit waarom de grafiek van \(f(x) = \frac{c}{x}\) daalt op elke tak als c > 0, en stijgt als c < 0. Gebruik c = 4 en c = −4 met x = 1 en x = 2, en controleer ook op de andere tak met x = −1 en x = −2.`,
            String.raw`Is deze uitspraak waar? “De grafiek van \(f(x) = \frac{-8}{x}\) snijdt de y-as.” Verklaar met de formule en met de pool.`,
            String.raw`Een leerling berekent voor \(f(x) = \frac{6}{x}\): \(f(-2) = 3\) en \(f(2) = 3\). Wat is fout? Verbeter en controleer dat \(f(-2) = -f(2)\).`,
          ],
          extraInstructions: [
            String.raw`Vergelijk \(f(x) = \frac{6}{x}\) en \(g(x) = -\frac{6}{x}\). Welke kenmerken zijn gelijk en welke verschillen? Noem minstens drie kenmerken.`,
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Bereken f(−3) en f(3)',
          prompt: String.raw`Welke uitspraak is juist voor \(f(x) = \frac{-9}{x}\)?`,
          options: [
            'f(−3) = 3 en f(3) = −3',
            'f(−3) = −3 en f(3) = 3',
            'f(−3) = 3 en f(3) = 3',
            'f(−3) = −3 en f(3) = −3',
          ],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
