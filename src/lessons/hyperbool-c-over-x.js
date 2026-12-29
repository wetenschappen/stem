// Wiskunde 4e jaar · geïnspireerd op Nando 4 M13 (de functie f met f(x) = c/x).
// Alle voorbeelden, opdrachten en antwoorden zijn eigen materiaal.
const hyperbola = {
  type: 'inverse-proportion',
  bothBranches: true,
  c: 4,
  cOptions: [4, -4],
  x: 2,
  xMin: -8,
  xMax: 8,
  step: 1,
  domain: [-8, 8],
  range: [-8, 8],
  symbolX: 'x',
  symbolY: 'y',
  nameX: 'x',
  nameY: 'y',
  unitX: '',
  unitY: '',
  xLabel: 'x',
  yLabel: 'y',
  tableValues: [-4, -2, -1, 0, 1, 2, 4],
}

export const board = {
  subject: 'Wiskunde',
  title: 'Hoe herken je de kenmerken van f(x) = c/x?',
  objectives: [
    { prefix: 'Ik kan het domein en het bereik van f(x) = c/x ', verb: 'bepalen', suffix: ' en uitleggen waarom 0 een pool is.' },
    { prefix: 'Ik kan de tekentabel en het verloop van f(x) = c/x ', verb: 'opstellen', suffix: ' voor c > 0 en c < 0.' },
    { prefix: 'Ik kan de symmetrie om de oorsprong ', verb: 'controleren', suffix: ' met f(−x) = −f(x).' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'voorkennis', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'bereken',
              prompt: String.raw`Gegeven \(f(x) = \frac{12}{x}\). Bereken \(f(3)\), \(f(-3)\) en \(f(-4)\).`,
              answer: String.raw`\(f(3) = \frac{12}{3} = 4\); \(f(-3) = \frac{12}{-3} = -4\); \(f(-4) = \frac{12}{-4} = -3\).`,
            },
            {
              id: 'noemer-nul',
              prompt: String.raw`Kan je \(f(0)\) berekenen voor \(f(x) = \frac{12}{x}\)? Verklaar.`,
              answer: 'Nee. De noemer wordt dan 0 en je kan niet door 0 delen. Waar de noemer 0 wordt, is er geen functiewaarde: in de waardentabel plaats je een verticaal streepje.',
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Kenmerken van f(x) = c/x',
          slides: [
            {
              layout: 'title', title: 'De functie f(x) = c/x',
              subtitle: 'Domein, bereik, tekens, verloop en symmetrie voor c > 0 en c < 0.',
            },
            {
              layout: 'predict', title: 'Wat gebeurt er bij x = 0?',
              question: 'Voor f(x) = 8/x wil je f(0) berekenen. Kan dat? Leg uit.',
              revealText: 'Nee. De noemer wordt 0 en je kan niet delen door 0. 0 is de pool van f: in de waardentabel staat bij x = 0 een verticaal streepje.',
            },
            {
              layout: 'value-table', title: 'Waardentabel van f(x) = 8/x',
              formula: 'f(x) = 8/x',
              xLabel: 'x',
              yLabel: 'f(x)',
              rows: [
                { x: '-4', y: '-2' },
                { x: '-2', y: '-4' },
                { x: '-1', y: '-8' },
                { x: '0', y: '|' },
                { x: '1', y: '8' },
                { x: '2', y: '4' },
                { x: '4', y: '2' },
              ],
              calculation: 'f(−2) = 8 ÷ (−2) = −4',
              note: 'Bij x = 0 is er geen functiewaarde: 0 is de pool. Voor x < 0 is f(x) negatief, voor x > 0 is f(x) positief.',
            },
            {
              layout: 'steps', title: 'Kenmerken van f(x) = c/x',
              steps: [
                { text: 'Domein: dom f = ℝ \\ {0} = ℝ₀, want x mag niet 0 zijn. Bereik: ber f = ℝ \\ {0} = ℝ₀.' },
                { text: 'Nulwaarde: geen. c/x kan nooit 0 zijn als c ≠ 0, dus de grafiek snijdt de x-as niet.' },
                { text: 'Tekentabel: bij c > 0 is f(x) negatief voor x < 0 en positief voor x > 0. Bij c < 0 is dat omgekeerd.' },
                { text: 'Verloop: bij c > 0 daalt de grafiek op elke tak; bij c < 0 stijgt de grafiek op elke tak.' },
                { text: 'Symmetrie om de oorsprong: f(−x) = −f(x). De grafiek is een hyperbool met twee takken.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Voorbeeld: f(x) = 8/x met c > 0',
              steps: [
                { formula: String.raw`\(f(x) = \dfrac{8}{x}\)`, annotation: 'c = 8 > 0: de grafiek daalt op elke tak.' },
                { formula: String.raw`\(f(4) = \dfrac{8}{4} = 2\)`, annotation: 'x > 0 geeft f(x) > 0: de tak ligt in het eerste kwadrant.' },
                { formula: String.raw`\(f(-4) = \dfrac{8}{-4} = -2\)`, annotation: 'x < 0 geeft f(x) < 0: de tak ligt in het derde kwadrant.' },
                { formula: String.raw`\(f(-4) = -f(4)\)`, annotation: 'Symmetrie om de oorsprong: f(−x) = −f(x).' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Voorbeeld: f(x) = −8/x met c < 0',
              steps: [
                { formula: String.raw`\(f(x) = \dfrac{-8}{x}\)`, annotation: 'c = −8 < 0: de grafiek stijgt op elke tak.' },
                { formula: String.raw`\(f(4) = \dfrac{-8}{4} = -2\)`, annotation: 'x > 0 geeft f(x) < 0: de tak ligt in het vierde kwadrant.' },
                { formula: String.raw`\(f(-4) = \dfrac{-8}{-4} = 2\)`, annotation: 'x < 0 geeft f(x) > 0: de tak ligt in het tweede kwadrant.' },
                { formula: String.raw`\(f(-4) = -f(4)\)`, annotation: 'De symmetrie om de oorsprong blijft gelden.' },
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
          id: 'lab', kind: 'lab', title: 'Onderzoek de hyperbool f(x) = c/x',
          heading: 'Kies c = 4 en daarna c = −4.',
          prompt: String.raw`Onderzoek de grafiek van \(f(x) = c/x\). Kies eerst c = 4 en daarna c = −4. Schuif met de schuifregelaar over beide takken, ook naar x = 0. Lees op de tabbladen het product, het verloop, de tekentabel en de waardentabel af. Noteer je bevindingen in je schrift.`,
          promptEmphasis: ['c = 4', 'c = −4', 'x = 0'],
          lab: { ...hyperbola },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Onderzoek en bereken', heading: 'Werk in je schrift.',
          instructions: [
            String.raw`Bespreek \(f(x) = \frac{6}{x}\): vul de waardentabel in voor x = −6, −3, −2, −1, 0, 1, 2, 3 en 6. Noteer bij x = 0 een verticaal streepje en schrijf erbij waarom.`,
            String.raw`Bepaal voor \(f(x) = \frac{6}{x}\): het domein, het bereik, de nulwaarde, de tekentabel en het verloop op elke tak.`,
            String.raw`Bespreek \(g(x) = -\frac{6}{x}\): geef de tekentabel en het verloop. Leg uit in welke kwadranten de twee takken liggen.`,
            String.raw`Bereken voor \(f(x) = \frac{2}{x}\): \(f(-4)\), \(f(-1)\), \(f(1)\) en \(f(4)\). Controleer dat \(f(-4) = -f(4)\).`,
            String.raw`Toon met een berekening aan dat \(f(-x) = -f(x)\) voor \(f(x) = \frac{12}{x}\). Gebruik x = 3 en daarna een algemene x.`,
            String.raw`Een leerling beweert: “De grafiek van \(f(x) = \frac{5}{x}\) snijdt de x-as in (0; 0).” Wat is er fout? Verklaar met de formule en met de pool.`,
          ],
          extraInstructions: [
            String.raw`Vergelijk \(f(x) = \frac{2}{x}\), \(g(x) = \frac{6}{x}\) en \(h(x) = -\frac{6}{x}\). Bereken telkens de functiewaarde voor x = 1 en x = 2. Welke grafieken liggen in dezelfde kwadranten? Wat gebeurt er met de grafiek als \(c\) groter wordt?`,
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Kies de juiste uitspraak',
          prompt: String.raw`Welke uitspraak is juist voor \(f(x) = -\frac{5}{x}\)?`,
          options: [
            'De grafiek daalt op elke tak en ligt in het eerste en het derde kwadrant.',
            'De grafiek stijgt op elke tak en ligt in het tweede en het vierde kwadrant.',
            'De grafiek stijgt op elke tak en ligt in het eerste en het derde kwadrant.',
            'De grafiek daalt op elke tak en ligt in het tweede en het vierde kwadrant.',
          ],
          answerIndex: 1,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
