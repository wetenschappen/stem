// Wiskunde 2e graad doorstroomfinaliteit · II-WisS''-d LPD 27 (stelsels algebraïsch oplossen).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe los je een stelsel van twee vergelijkingen algebraïsch op?',
  objectives: [
    { prefix: 'Ik kan ', verb: 'een stelsel oplossen', suffix: ' door substitutie.' },
    { prefix: 'Ik kan ', verb: 'een stelsel oplossen', suffix: ' door gelijkstelling of combinatie.' },
    { prefix: 'Ik kan ', verb: 'de oplossing van een stelsel controleren', suffix: ' in beide vergelijkingen.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'koppels',
              prompt: String.raw`De vergelijking \(x + y = 6\) heeft veel oplossingen. Geef twee verschillende koppels \((x, y)\) die oplossen.`,
              answer: String.raw`Bijvoorbeeld \((1, 5)\) en \((4, 2)\), want \(1 + 5 = 6\) en \(4 + 2 = 6\). Ook \((3, 3)\), \((0, 6)\) en \((2,5; 3,5)\) zijn oplossingen.`,
            },
            {
              id: 'substitueren',
              prompt: String.raw`Los \(x - y = 2\) op voor \(y\) als \(x = 5\).`,
              answer: String.raw`\(5 - y = 2\), dus \(y = 5 - 2 = 3\).`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Substitutie, gelijkstelling en combinatie',
          slides: [
            {
              layout: 'title', title: 'Stelsels algebraisch oplossen',
              subtitle: 'Twee vergelijkingen, twee onbekenden: substitutie, gelijkstelling en combinatie.',
            },
            {
              layout: 'predict', title: 'Welke methode is het handigst?',
              question: 'Stel: (1) y = 2x + 1 en (2) 3x + y = 11. Welke methode kies je en waarom?',
              revealText: 'Substitutie of gelijkstelling: y staat al alleen in (1). Vervang y in (2) door 2x + 1: 3x + 2x + 1 = 11, dus 5x = 10 en x = 2. Dan is y = 2 · 2 + 1 = 5.',
            },
            {
              layout: 'equation-solver', title: 'Voorbeeld: substitutie',
              steps: [
                { formula: String.raw`\(2x + y = 7\)`, annotation: 'Vergelijking (1). We gebruiken ook x − y = 2.' },
                { formula: String.raw`\(x = y + 2\)`, annotation: 'Uit x − y = 2 maak je x vrij.' },
                { formula: String.raw`\(2(y + 2) + y = 7\)`, annotation: 'Vervang x in vergelijking (1).' },
                { formula: String.raw`\(3y + 4 = 7 \Rightarrow y = 1,\ x = 3\)`, annotation: '3y = 3, dus y = 1. Dan x = 1 + 2 = 3.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Voorbeeld: combinatie',
              steps: [
                { formula: String.raw`\(\begin{cases} 2x + 3y = 12 \\ 4x - 3y = 6 \end{cases}\)`, annotation: 'De y-termen zijn tegengesteld: tel de vergelijkingen op.' },
                { formula: String.raw`\(6x = 18\)`, annotation: '2x + 4x = 6x en 3y − 3y = 0.' },
                { formula: String.raw`\(x = 3\)`, annotation: '18 : 6 = 3.' },
                { formula: String.raw`\(2 \cdot 3 + 3y = 12 \Rightarrow y = 2\)`, annotation: '6 + 3y = 12, dus 3y = 6 en y = 2.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Controleer in beide vergelijkingen',
              steps: [
                { formula: String.raw`\(2 \cdot 3 + 1 = 7\)`, annotation: 'Invullen in 2x + y = 7: 6 + 1 = 7. Klopt.' },
                { formula: String.raw`\(3 - 1 = 2\)`, annotation: 'Invullen in x − y = 2: 3 − 1 = 2. Klopt.' },
                { formula: String.raw`\((x, y) = (3, 1)\)`, annotation: 'De oplossing is het koppel (3; 1).' },
              ],
            },
            {
              layout: 'comparison', title: 'Drie methoden',
              left: {
                title: 'Substitutie of gelijkstelling',
                content: 'Werk één variabele vrij uit een vergelijking en vervang ze in de andere. Staan beide uitdrukkingen al als y = …, stel dan de rechterleden gelijk.',
                example: 'x = y + 2 in 2x + y = 7',
              },
              right: {
                title: 'Combinatie',
                content: 'Vermenigvuldig zo nodig eerst en tel de vergelijkingen op of trek ze af zodat één variabele wegvalt.',
                example: '2x + 3y = 12 en 4x − 3y = 6 geeft 6x = 18',
              },
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'Substitutie: isoleer één variabele en vervang ze in de andere vergelijking.',
                'Gelijkstelling: als beide vergelijkingen y = … geven, stel je de rechterleden gelijk.',
                'Combinatie: tel op of trek af om één variabele weg te werken.',
                'Controleer altijd in beide oorspronkelijke vergelijkingen.',
              ],
              keyTakeaway: 'Kies de methode die het snelst één variabele wegwerkt en controleer je koppel.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Los de stelsels op',
          heading: 'Los eerst op papier op.',
          prompt: 'Los het stelsel op papier op en typ dan de gezochte waarde. Controleer je koppel in beide vergelijkingen.',
          lab: {
            type: 'algebra',
            problems: [
              {
                id: 'substitutie',
                context: String.raw`Los het stelsel op:
\(y = 2x - 3\)
\(3x + y = 12\)`,
                variables: ['x', 'y'],
                steps: [
                  {
                    prompt: 'Welke waarde heeft x?',
                    expected: '3',
                    hint: 'Vervang y in de tweede vergelijking door 2x − 3.',
                    explanation: '3x + (2x − 3) = 12 geeft 5x − 3 = 12, dus 5x = 15 en x = 3.',
                  },
                  {
                    prompt: 'Welke waarde heeft y?',
                    expected: '3',
                    hint: 'Vul x = 3 in y = 2x − 3.',
                    explanation: 'y = 2 · 3 − 3 = 3. Controle: 3 · 3 + 3 = 12.',
                  },
                ],
              },
              {
                id: 'combinatie',
                context: String.raw`Los het stelsel op:
\(2x + y = 7\)
\(x - y = 2\)`,
                variables: ['x', 'y'],
                steps: [
                  {
                    prompt: 'Welke waarde heeft x?',
                    expected: '3',
                    hint: 'Tel de vergelijkingen op: (2x + x) + (y − y) = 7 + 2, dus 3x = 9.',
                    explanation: '3x = 9, dus x = 3.',
                  },
                  {
                    prompt: 'Welke waarde heeft y?',
                    expected: '1',
                    hint: 'Vul x = 3 in x − y = 2.',
                    explanation: '3 − y = 2, dus y = 1. Controle: 2 · 3 + 1 = 7 en 3 − 1 = 2.',
                  },
                  {
                    prompt: 'Controleer: bereken 2x + y voor x = 3 en y = 1.',
                    expected: '7',
                    hint: 'Vul in: 2 · 3 + 1.',
                    explanation: '2 · 3 + 1 = 6 + 1 = 7. De tweede vergelijking geeft 3 − 1 = 2.',
                  },
                ],
              },
              {
                id: 'gelijkstelling',
                context: String.raw`Los het stelsel op:
\(y = x + 4\)
\(y = 3x - 2\)`,
                variables: ['x', 'y'],
                steps: [
                  {
                    prompt: 'Stel de rechterleden gelijk: x + 4 = 3x − 2. Welke waarde heeft x?',
                    expected: '3',
                    hint: 'Breng de x-termen naar één lid en de getallen naar het andere: 4 + 2 = 3x − x.',
                    explanation: 'x + 4 = 3x − 2 geeft 6 = 2x, dus x = 3.',
                  },
                  {
                    prompt: 'Welke waarde heeft y?',
                    expected: '7',
                    hint: 'Vul x = 3 in y = x + 4.',
                    explanation: 'y = 3 + 4 = 7. Controle: 3 · 3 − 2 = 7.',
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Los de stelsels op', heading: 'Werk in je schrift.',
          instructions: [
            'Los op door substitutie: y = x + 2 en 2x + y = 14.',
            'Los op door combinatie: 3x + 2y = 16 en x − 2y = 0.',
            'Los op door gelijkstelling: y = 2x − 1 en y = −x + 8.',
            'Los op: 2x + 3y = 19 en x − y = 2.',
            'In een klas zijn er 28 leerlingen. Er zijn 4 meisjes meer dan jongens. Hoeveel jongens en hoeveel meisjes zijn er? Stel een stelsel op en los het op.',
            'Een leerling lost y = 2x + 1 en 3x + y = 11 op en schrijft: 3x + 2x + 1 = 11, dus 5x = 11 + 1 = 12, dus x = 12/5. Wat gaat er fout? Geef de juiste oplossing.',
          ],
          extraInstructions: [
            'Los op met een methode naar keuze en controleer in beide vergelijkingen: 5x − 2y = 8 en x + 2y = 16.',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Kies de oplossing',
          prompt: String.raw`Welke oplossing hoort bij het stelsel \(2x + y = 11\) en \(x - y = 1\)?`,
          options: [
            String.raw`\(x = 4, y = 3\)`,
            String.raw`\(x = 3, y = 4\)`,
            String.raw`\(x = 2, y = 7\)`,
            String.raw`\(x = 4, y = 7\)`,
          ],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
