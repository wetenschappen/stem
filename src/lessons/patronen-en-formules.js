// Wiskunde 1e graad A-stroom · I-Wis-a LPD 31 (formules bij patronen en schema's).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe beschrijf je een patroon met een formule?',
  objectives: [
    { prefix: 'Ik kan ', verb: 'een regelmaat herkennen', suffix: ' in een reeks getallen of een patroon.' },
    { prefix: 'Ik kan ', verb: 'een letterformule opstellen', suffix: ' bij een patroon met lucifers, tegels of tafels.' },
    { prefix: 'Ik kan ', verb: 'een formule gebruiken', suffix: ' om het volgende getal of de 10e term te berekenen.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'reeks',
              prompt: 'Bekijk de reeks 2, 5, 8, 11, … Welk getal komt erop volgend? Hoeveel moet je telkens bijdoen?',
              answer: 'Je moet telkens 3 bijdoen: 5 − 2 = 3, 8 − 5 = 3 en 11 − 8 = 3. Het volgende getal is 11 + 3 = 14.',
            },
            {
              id: 'vierkant',
              prompt: String.raw`De formule \(n^2\) geeft het aantal kleine vierkantjes in een vierkant van \(n\) bij \(n\). Hoeveel vierkantjes heb je bij \(n = 5\)? En bij \(n = 6\)?`,
              answer: String.raw`Bij \(n = 5\): \(5^2 = 5 \cdot 5 = 25\) vierkantjes. Bij \(n = 6\): \(6^2 = 6 \cdot 6 = 36\) vierkantjes.`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Patronen beschrijven met formules',
          slides: [
            {
              layout: 'title', title: 'Patronen en formules',
              subtitle: 'Zoek de regelmaat en beschrijf ze met letters.',
            },
            {
              layout: 'predict', title: 'Lucifers tellen',
              question: 'Een patroon van vierkanten: figuur 1 heeft 4 lucifers, figuur 2 heeft 7 lucifers en figuur 3 heeft 10 lucifers. Hoeveel lucifers heeft figuur 4?',
              revealText: 'Telkens komen er 3 lucifers bij: figuur 4 heeft 10 + 3 = 13 lucifers. De formule is 3n + 1: controleer 3 · 1 + 1 = 4 en 3 · 2 + 1 = 7.',
            },
            {
              layout: 'equation-solver', title: 'Van reeks naar formule',
              steps: [
                { formula: String.raw`\(4,\ 7,\ 10,\ \ldots\)`, annotation: 'Het verschil tussen opeenvolgende getallen is telkens 3.' },
                { formula: String.raw`\(3n\)`, annotation: 'Elke figuur geeft 3 lucifers per figuurnummer.' },
                { formula: String.raw`\(3n + 1\)`, annotation: 'Bij n = 1: 3 · 1 + 1 = 4. Bij n = 2: 3 · 2 + 1 = 7.' },
                { formula: String.raw`\(3 \cdot 10 + 1 = 31\)`, annotation: 'Figuur 10 heeft 31 lucifers.' },
              ],
            },
            {
              layout: 'steps', title: 'Drie soorten patronen',
              steps: [
                { text: 'Luciferspatroon 3, 5, 7, 9, …: je telt er telkens 2 bij. De formule is 2n + 1. Controle voor n = 1: 2 · 1 + 1 = 3.' },
                { text: 'Vierkante tegels 1, 4, 9, 16, …: figuur n heeft n · n = n² tegels. Figuur 5 heeft 25 tegels.' },
                { text: 'Tafelschikking 4, 6, 8, 10, …: je telt er telkens 2 bij. De formule is 2n + 2. Bij 6 tafels: 2 · 6 + 2 = 14 personen.' },
                { text: 'Controleer altijd met n = 1, 2 en 3 of je formule bij het patroon past.' },
              ],
            },
            {
              layout: 'predict', title: 'Niet elk patroon is lineair',
              question: 'Bij vierkante tegels zijn de verschillen 3, 5, 7, … niet constant. Hoeveel tegels heeft figuur 10?',
              revealText: 'Figuur n heeft n² tegels. Figuur 10 heeft 10² = 100 tegels. De verschillen groeien, maar de formule n² blijft eenvoudig.',
            },
            {
              layout: 'equation-solver', title: 'Het volgende getal en de 10e term',
              steps: [
                { formula: String.raw`\(3,\ 5,\ 7,\ 9\)`, annotation: 'Het verschil is 2. De formule is 2n + 1.' },
                { formula: String.raw`\(2 \cdot 1 + 1 = 3\)`, annotation: 'Controle voor n = 1.' },
                { formula: String.raw`\(2 \cdot 10 + 1 = 21\)`, annotation: 'De 10e term van dit patroon is 21.' },
                { formula: String.raw`\(10^2 = 100\)`, annotation: 'Bij vierkante tegels is de 10e term 100.' },
              ],
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'Zoek het verschil tussen opeenvolgende getallen. Is het constant, dan past een formule van de vorm a · n + b.',
                'Schrijf de formule met n als figuurnummer en controleer ze voor n = 1, 2 en 3.',
                'Bij vierkante patronen groeit het aantal tegels met n².',
              ],
              keyTakeaway: 'Een goede formule klopt voor elke figuur; controleer minstens drie gevallen.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Zoek de regelmaat en de formule',
          heading: 'Bereken eerst op papier.',
          prompt: 'Bekijk het patroon, bereken het gevraagde aantal en typ je antwoord. Vul bij een formule n in als figuurnummer.',
          lab: {
            type: 'algebra',
            problems: [
              {
                id: 'lucifers',
                context: 'Een patroon van vierkanten wordt gebouwd met lucifers.\nFiguur 1: 3 lucifers, figuur 2: 5 lucifers, figuur 3: 7 lucifers.',
                variables: ['n'],
                steps: [
                  {
                    prompt: 'Hoeveel lucifers heeft figuur 4?',
                    expected: '9',
                    hint: 'Tel er telkens 2 bij.',
                    explanation: '3, 5, 7, 9: figuur 4 heeft 9 lucifers.',
                  },
                  {
                    prompt: 'Welke formule geeft het aantal lucifers van figuur n?',
                    expected: '2n + 1',
                    hint: 'Het aantal stijgt telkens met 2. Vertrek van 2n en zoek het vaste getal.',
                    explanation: 'Bij n = 1: 2 · 1 + 1 = 3. Bij n = 2: 2 · 2 + 1 = 5. Bij n = 3: 2 · 3 + 1 = 7. De formule is 2n + 1.',
                  },
                  {
                    prompt: 'Hoeveel lucifers heeft figuur 10?',
                    expected: '21',
                    hint: 'Vul n = 10 in de formule 2n + 1 in.',
                    explanation: '2 · 10 + 1 = 20 + 1 = 21 lucifers.',
                  },
                ],
              },
              {
                id: 'vierkante-tegels',
                context: 'Je legt vierkante tegels in een groot vierkant.\nFiguur 1: 1 tegel, figuur 2: 4 tegels, figuur 3: 9 tegels, figuur 4: 16 tegels.',
                variables: ['n'],
                steps: [
                  {
                    prompt: 'Hoeveel tegels heeft figuur 5?',
                    expected: '25',
                    hint: 'Figuur n is een vierkant van n bij n tegels.',
                    explanation: 'Figuur 5 is 5 bij 5: 5 · 5 = 25 tegels.',
                  },
                  {
                    prompt: 'Welke formule geeft het aantal tegels van figuur n?',
                    expected: 'n^2',
                    hint: 'Vermenigvuldig het figuurnummer met zichzelf.',
                    explanation: 'Figuur n heeft n · n = n² tegels: 1, 4, 9, 16, 25, …',
                  },
                  {
                    prompt: 'Hoeveel tegels heeft figuur 10?',
                    expected: '100',
                    hint: 'Vul n = 10 in: 10².',
                    explanation: '10² = 10 · 10 = 100 tegels.',
                  },
                ],
              },
              {
                id: 'tafels',
                context: 'Aan één lange tafel kunnen 4 personen zitten. Zet je twee tafels tegen elkaar, dan kunnen er 6 personen zitten. Bij drie tafels zijn dat 8 personen.',
                variables: ['n'],
                steps: [
                  {
                    prompt: 'Hoeveel personen kunnen er aan 5 tafels zitten?',
                    expected: '12',
                    hint: 'Tel er telkens 2 personen bij: 4, 6, 8, …',
                    explanation: '4, 6, 8, 10, 12: bij 5 tafels horen 12 personen.',
                  },
                  {
                    prompt: 'Welke formule geeft het aantal personen bij n tafels?',
                    expected: '2n + 2',
                    hint: 'Het aantal stijgt met 2 per tafel. Controleer met n = 1.',
                    explanation: 'Bij n = 1: 2 · 1 + 2 = 4. Bij n = 2: 2 · 2 + 2 = 6. De formule is 2n + 2.',
                  },
                  {
                    prompt: 'Hoeveel personen kunnen er aan 10 tafels zitten?',
                    expected: '22',
                    hint: 'Vul n = 10 in de formule 2n + 2 in.',
                    explanation: '2 · 10 + 2 = 20 + 2 = 22 personen.',
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Patronen en formules', heading: 'Werk in je schrift.',
          instructions: [
            'Een patroon van stokjes: figuur 1 heeft 5 stokjes, figuur 2 heeft 8 stokjes en figuur 3 heeft 11 stokjes. Hoeveel stokjes heeft figuur 4? Stel de formule op voor figuur n.',
            'De formule 3n + 2 geeft het aantal stoelen in een zaal met n tafels. Hoeveel stoelen zijn er bij 7 tafels?',
            'Vierkante getallen: 1, 4, 9, 16, … Welke formule hoort erbij? Bereken de 12e term.',
            'Een patroon begint met 20, 17, 14, 11, … Beschrijf de regelmaat en geef het volgende getal en de 8e term.',
            'Een vierkante moestuin heeft zijde n meter. De omtrek is 4n en de oppervlakte is n². Bereken beide voor n = 7 m.',
            'Een leerling zegt: “Bij het patroon 4, 6, 8, 10 is de formule 2n + 4, want ik zie een 4 en ik tel telkens 2.” Controleer voor n = 1. Wat gaat er fout? Geef de juiste formule.',
          ],
          extraInstructions: [
            'Een patroon bestaat uit 2, 6, 12, 20, … blokjes. De formule is n(n + 1). Hoeveel blokjes heeft figuur 10? Leg uit waarom de formule klopt voor n = 1, 2 en 3.',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Kies de 10e term',
          prompt: 'Een patroon begint zo: 6, 11, 16, 21, … Hoeveel eenheden heeft figuur 10?',
          options: [String.raw`\(46\)`, String.raw`\(50\)`, String.raw`\(51\)`, String.raw`\(56\)`],
          answerIndex: 2,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
