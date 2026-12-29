// Wiskunde 2e jaar · geïnspireerd door Nando 2 M7 (gelijkheden en
// vergelijkingen oplossen). Alle voorbeelden en opdrachten zijn eigen.
import { equationLatex, equationRun, inlineMath, operationMath } from '../labs/equations.js'

const example = { left: [2, -3], right: [0, 5] }
const exampleRows = [
  { formula: inlineMath(equationLatex(example)) },
  ...equationRun(example).steps.map(({ operation, after }) => ({
    formula: inlineMath(equationLatex(after)),
    annotation: `${inlineMath(operationMath(operation))} aan beide leden`,
  })),
]

export const board = {
  subject: 'Wiskunde',
  title: 'Hoe krijg je x alleen zonder de oplossing te veranderen?',
  objectives: [
    { prefix: 'Ik kan dezelfde bewerking ', verb: 'toepassen', suffix: ' op beide leden.' },
    { prefix: 'Ik kan een vergelijking stap voor stap ', verb: 'oplossen', suffix: '.' },
    { prefix: 'Ik kan de oplossing ', verb: 'controleren', suffix: ' door in te vullen.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Kies een bewerking', thinkSeconds: 40,
          questions: [
            {
              id: 'bewerking', prompt: String.raw`Hoe werk je \(-5\) links weg?`,
              visualization: { type: 'equation-figure', equation: { left: [3, -5], right: [0, 7] } },
              answer: String.raw`Tel 5 op bij beide leden. Dan staat er \(3x=12\).`,
            },
            {
              id: 'controle', prompt: String.raw`Is \(x=3\) een oplossing van \(2x=-6\)? Hoe weet je dat?`,
              answer: String.raw`Nee. Links krijg je \(2\cdot3=6\), maar rechts staat \(-6\).`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Bewerk beide leden',
          slides: [
            { layout: 'title', title: 'Eerstegraadsvergelijkingen', subtitle: 'Wat je links doet, doe je ook rechts.' },
            { layout: 'equation-solver', title: 'Maak x vrij', steps: exampleRows },
            {
              layout: 'steps', title: 'Controleer in de beginvergelijking',
              steps: [
                { text: 'Vul x = 4 in de beginvergelijking 2x − 3 = 5 in.' },
                { text: 'Linkerlid: 2 · 4 − 3 = 5. Rechterlid: 5.' },
                { text: 'De twee leden zijn gelijk. Dus 4 is een oplossing.' },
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
          id: 'lab', kind: 'lab', title: 'Kies de volgende bewerking', heading: 'Kies een bewerking.',
          lab: {
            type: 'equations',
            problems: [{ left: [3, -2], right: [0, 10] }, { left: [2, 3], right: [5, -4] }],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Los op en controleer', heading: 'Los op in je schrift.',
          instructions: [
            String.raw`Los \(4x-5=9\) op. Noteer bij elke stap je bewerking.`,
            String.raw`Los \(x-2=3x+7\) op. Laat je oplossing als exacte breuk staan.`,
            'Controleer beide oplossingen door in de beginvergelijkingen in te vullen.',
            'Een spel kost €6 startgeld en €2 per ronde. Een ander spel kost €3 startgeld en €3 per ronde. Na hoeveel rondes betaal je evenveel? Stel een vergelijking op en geef een antwoordzin.',
          ],
          extraInstructions: ['Kies twee verschillende eerste bewerkingen bij de tweede vergelijking. Los langs beide wegen verder op. Vergelijk je uitkomsten.'],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Kies de exacte oplossing', prompt: 'Welke waarde van x lost dit exact op?',
          visualization: { type: 'equation-figure', equation: { left: [-3, 0], right: [0, 7] } },
          options: [String.raw`\(\frac{7}{3}\)`, String.raw`\(-\frac{3}{7}\)`, String.raw`\(-\frac{7}{3}\)`, String.raw`\(-21\)`],
          answerIndex: 2,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
