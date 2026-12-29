// Wiskunde 4e jaar · geïnspireerd door Nando 4 M2 (stelsels van twee
// eerstegraadsvergelijkingen). Alle proeven, opdrachten en figuren zijn eigen.
const domain = [-3.75, 8.75]
const range = [-2.75, 6.75]
const first = { a: 1, b: 1 }
const second = { a: -1, b: 5 }
const model = { first, second, domain, range }

export const board = {
  subject: 'Wiskunde',
  title: 'Waar snijden twee rechten en wat betekent dat punt?',
  objectives: [
    { prefix: 'Ik kan het snijpunt van twee rechten ', verb: 'aflezen', suffix: ' als de oplossing van een stelsel.' },
    { prefix: 'Ik kan een stelsel ', verb: 'oplossen', suffix: ' door substitutie of combinatie.' },
    { prefix: 'Ik kan een oplossing ', verb: 'controleren', suffix: ' in beide vergelijkingen.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Lees het snijpunt af', thinkSeconds: 40,
          questions: [
            {
              id: 'snijpunt', prompt: 'Lees het snijpunt P af.',
              visualization: {
                type: 'linear-system', ...model,
                description: 'Grafiek van f(x) = x + 1 en g(x) = −x + 5. P is het snijpunt.',
              },
              answer: 'P(2; 3). De rechten snijden elkaar bij x = 2 en y = 3.',
            },
            {
              id: 'controle',
              prompt: String.raw`Vul \(x=1\) in bij \(y=x+1\) en \(y=-x+5\). Welke twee y-waarden krijg je?`,
              answer: String.raw`\(1+1=2\) en \(-1+5=4\). Bij \(x=1\) hebben de rechten geen gemeenschappelijk punt.`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Twee rechten, één punt',
          slides: [
            { layout: 'title', title: 'Stelsels van vergelijkingen', subtitle: 'Wanneer voldoet een koppel aan beide vergelijkingen?' },
            {
              layout: 'linear-system', title: 'Het snijpunt is de oplossing',
              figure: { ...model },
              caption: String.raw`Bij \(P(2; 3)\) geldt zowel \(y=x+1\) als \(y=-x+5\). Het koppel \((2; 3)\) lost beide vergelijkingen tegelijk op.`,
            },
            {
              layout: 'linear-system', title: 'Evenwijdig: geen snijpunt',
              figure: { first: { a: 1, b: 1 }, second: { a: 1, b: 5 }, domain, range },
              caption: String.raw`De rechten \(y=x+1\) en \(y=x+5\) zijn evenwijdig. Ze snijden elkaar niet, dus het stelsel heeft geen oplossing.`,
            },
            {
              layout: 'steps', title: 'Zo controleer je een oplossing',
              steps: [
                { text: 'Vul de x-waarde in bij de eerste vergelijking. Je krijgt een y-waarde.' },
                { text: 'Vul dezelfde x-waarde in bij de tweede vergelijking.' },
                { text: 'Alleen als beide uitkomsten gelijk zijn aan de y-waarde van je koppel, is het een oplossing.' },
                { text: 'Vallen de rechten samen, dan is elk punt op die rechte een oplossing: oneindig veel oplossingen.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Los op door substitutie',
              steps: [
                { formula: String.raw`\(\begin{cases} y=x+1 \\ y=-x+5 \end{cases}\)`, annotation: 'Beide uitdrukkingen moeten dezelfde y-waarde geven.' },
                { formula: String.raw`\(x+1=-x+5\)`, annotation: 'Vervang y in de tweede vergelijking door x + 1.' },
                { formula: String.raw`\(2x=4 \Rightarrow x=2\)`, annotation: 'Tel x op bij beide leden, trek 1 af en deel door 2.' },
                { formula: String.raw`\(2+1=-2+5=3\)`, annotation: 'Vul x = 2 in bij beide rechten. Het koppel (2; 3) klopt.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Los op door combinatie',
              steps: [
                { formula: String.raw`\(\begin{cases} 2x+y=8 \\ x-y=1 \end{cases}\)`, annotation: 'De termen +y en −y zijn tegengesteld.' },
                { formula: String.raw`\(3x=9 \Rightarrow x=3\)`, annotation: 'Tel de leden op: y valt weg. Deel door 3.' },
                { formula: String.raw`\(3-y=1 \Rightarrow y=2\)`, annotation: 'Vul x = 3 in bij de tweede vergelijking.' },
                { formula: String.raw`\(2\cdot3+2=8,\quad 3-2=1\)`, annotation: 'Het koppel (3; 2) klopt in beide beginvergelijkingen.' },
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
          id: 'lab', kind: 'lab', title: 'Voorspel en test', heading: 'Voorspel wat er verandert.',
          lab: { type: 'linear-system', ...model, step: 0.5 },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Los op en controleer', heading: 'Los de stelsels in je schrift op.',
          instructions: [
            String.raw`Los op door substitutie: \(\begin{cases} y=2x-4 \\ y=-x+5 \end{cases}\). Controleer je oplossing in beide vergelijkingen.`,
            String.raw`Los op door combinatie: \(\begin{cases} 2x+y=7 \\ x-y=2 \end{cases}\). Controleer.`,
            String.raw`Teken de grafieken van \(y=x+2\) en \(y=x-1\). Waarom heeft dit stelsel geen oplossing?`,
            'Club A kost €5 startgeld en €2 per les. Club B kost €12 startgeld en €1 per les. Na hoeveel lessen kosten beide evenveel? Stel een stelsel op en los het op.',
          ],
          extraInstructions: [
            String.raw`Los het tweede stelsel ook op door substitutie. Krijg je hetzelfde snijpunt?`,
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Lees het snijpunt af', prompt: 'Welk koppel voldoet aan beide vergelijkingen?',
          visualization: {
            type: 'linear-system', first: { a: 2, b: -3 }, second: { a: -1, b: 3 }, domain: [-2.75, 6.75], range: [-3.75, 5.75],
            description: 'Grafiek van f(x) = 2x − 3 en g(x) = −x + 3. P is het snijpunt.',
          },
          options: ['(1; 2)', '(2; 1)', '(2; 3)', 'Geen oplossing'],
          answerIndex: 1,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
