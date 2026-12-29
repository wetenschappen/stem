// Wiskunde 2e graad doorstroomfinaliteit · II-WisS''-d LPD 18 (eerstegraadsvergelijkingen in ℝ).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe los je een eerstegraadsvergelijking met haakjes en breuken op?',
  objectives: [
    { prefix: 'Ik kan ', verb: 'haakjes wegwerken', suffix: ' in een eerstegraadsvergelijking zonder de oplossing te veranderen.' },
    { prefix: 'Ik kan ', verb: 'de noemers wegwerken', suffix: ' door elk lid met het kgv te vermenigvuldigen.' },
    { prefix: 'Ik kan ', verb: 'de oplossing controleren', suffix: ' door ze in beide leden van de beginvergelijking in te vullen.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'eenvoudig',
              prompt: String.raw`Los op: \(2x - 3 = 9\).`,
              visualization: { type: 'equation-figure', equation: { left: [2, -3], right: [0, 9] } },
              answer: String.raw`\(2x = 9 + 3 = 12\), dus \(x = 12 : 2 = 6\). Controle: \(2 \cdot 6 - 3 = 12 - 3 = 9\).`,
            },
            {
              id: 'kgv',
              prompt: String.raw`Bereken het kgv van 2 en 3. Waarvoor gebruik je het bij de vergelijking \(\frac{x}{2} + \frac{x}{3} = 5\)?`,
              answer: String.raw`Het kgv van 2 en 3 is 6. Vermenigvuldig beide leden met 6, dan verdwijnen de noemers: \(6 \cdot \frac{x}{2} = 3x\), \(6 \cdot \frac{x}{3} = 2x\) en \(6 \cdot 5 = 30\). Je krijgt \(3x + 2x = 30\).`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Haakjes en noemers wegwerken',
          slides: [
            {
              layout: 'title', title: 'Eerstegraadsvergelijkingen in ℝ',
              subtitle: 'Los op in ℝ: haakjes wegwerken, noemers wegwerken en de oplossing controleren.',
            },
            {
              layout: 'predict', title: 'Klopt deze uitwerking?',
              question: 'Is 3(x − 2) gelijk aan 3x − 2? Verklaar.',
              revealText: 'Nee. Je vermenigvuldigt 3 met beide termen tussen de haakjes: 3(x − 2) = 3x − 6, niet 3x − 2.',
            },
            {
              layout: 'equation-solver', title: 'Voorbeeld 1: haakjes wegwerken',
              steps: [
                { formula: String.raw`\(3(x - 2) + 4 = 2x + 5\)`, annotation: 'Werk eerst de haakjes weg.' },
                { formula: String.raw`\(3x - 6 + 4 = 2x + 5\)`, annotation: '3 · x = 3x en 3 · (−2) = −6.' },
                { formula: String.raw`\(3x - 2 = 2x + 5\)`, annotation: 'Herleid het linkerlid: −6 + 4 = −2.' },
                { formula: String.raw`\(x = 7\)`, annotation: '3x − 2x = x en 5 + 2 = 7. Controle: 3(7 − 2) + 4 = 19 en 2 · 7 + 5 = 19.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Voorbeeld 2: noemers wegwerken',
              steps: [
                { formula: String.raw`\(\frac{x + 1}{2} + \frac{x}{3} = 5\)`, annotation: 'Het kgv van de noemers 2 en 3 is 6.' },
                { formula: String.raw`\(3(x + 1) + 2x = 30\)`, annotation: 'Vermenigvuldig elk lid met 6: 6 · (x + 1)/2 = 3(x + 1), 6 · x/3 = 2x en 6 · 5 = 30.' },
                { formula: String.raw`\(3x + 3 + 2x = 30\)`, annotation: 'Werk de haakjes weg.' },
                { formula: String.raw`\(x = \frac{27}{5} = 5{,}4\)`, annotation: '5x = 27, dus x = 27/5 = 5,4. Controle: 6,4/2 + 5,4/3 = 3,2 + 1,8 = 5.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Voorbeeld 3: x aan beide kanten',
              steps: [
                { formula: String.raw`\(5 - 2x = 3x + 15\)`, annotation: 'Breng de x-termen naar één lid en de getallen naar het andere.' },
                { formula: String.raw`\(-2x - 3x = 15 - 5\)`, annotation: 'Trek 3x en 5 af van beide leden.' },
                { formula: String.raw`\(-5x = 10\)`, annotation: '−2x − 3x = −5x en 15 − 5 = 10.' },
                { formula: String.raw`\(x = -2\)`, annotation: 'Deel beide leden door −5. Controle: 5 − 2(−2) = 9 en 3(−2) + 15 = 9.' },
              ],
            },
            {
              layout: 'definition', title: 'Vergelijking in ℝ',
              term: 'Oplossingsverzameling in ℝ',
              explanation: 'Een oplossing is elk reëel getal dat de gelijkheid waar maakt. Je mag aan beide leden dezelfde bewerking uitvoeren.',
              conditions: [
                'Werk haakjes weg: a(b + c) = ab + ac.',
                'Werk noemers weg: vermenigvuldig elk lid met het kgv van de noemers, ook het rechterlid.',
                'Breng de onbekenden naar één lid en de getallen naar het andere.',
                'Deel door de coëfficiënt van x; die coëfficiënt mag niet 0 zijn.',
              ],
              examples: [
                { formula: '(x/2) + (x/3) = 5', note: 'vermenigvuldig elk lid met 6' },
                { formula: 'ax + b = 0 met a ≠ 0', note: 'x = −b/a' },
              ],
            },
            {
              layout: 'predict', title: 'Met een parameter',
              question: 'Los ax + b = 0 op voor x, met a ≠ 0.',
              revealText: 'ax = −b, dus x = −b/a. De noemer a mag niet 0 zijn; anders is het geen eerstegraadsvergelijking meer.',
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'Werk eerst haakjes weg en maak daarna de noemers weg met het kgv.',
                'Houd de vergelijking in evenwicht: doe hetzelfde aan beide leden.',
                'Controleer je oplossing altijd in de beginvergelijking.',
                'Schrijf de oplossingsverzameling in ℝ, bijvoorbeeld V = {7}.',
              ],
              keyTakeaway: 'Eerst haakjes en noemers wegwerken, dan x isoleren en ten slotte controleren.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Los de vergelijkingen op',
          heading: 'Los op in je schrift.',
          prompt: 'Los de vergelijking eerst op papier op. Typ dan de oplossing en controleer met de opgegeven waarde.',
          lab: {
            type: 'algebra',
            problems: [
              {
                id: 'met-haakjes',
                context: 'Los de vergelijking op in ℝ.',
                expression: '3(x - 2) + 4 = 2x + 5',
                variables: ['x'],
                steps: [
                  {
                    prompt: 'Welke waarde heeft x?',
                    expected: '7',
                    hint: 'Werk eerst de haakjes weg: 3(x − 2) = 3x − 6.',
                    explanation: '3(x − 2) + 4 = 3x − 6 + 4 = 3x − 2. Dan is 3x − 2 = 2x + 5, dus 3x − 2x = 5 + 2 en x = 7.',
                  },
                  {
                    prompt: 'Controleer: bereken het linkerlid 3(x − 2) + 4 voor x = 7.',
                    expected: '19',
                    hint: 'Vul x = 7 in: 3 · (7 − 2) + 4.',
                    explanation: '3 · 5 + 4 = 15 + 4 = 19. Het rechterlid is 2 · 7 + 5 = 19.',
                  },
                ],
              },
              {
                id: 'met-breuken',
                context: 'Los de vergelijking op in ℝ.',
                expression: '(x + 1)/2 + x/3 = 5',
                variables: ['x'],
                steps: [
                  {
                    prompt: 'Welke waarde heeft x?',
                    expected: '27/5',
                    hint: 'Vermenigvuldig beide leden met het kgv 6 en werk daarna de haakjes weg.',
                    explanation: 'Vermenigvuldig met 6: 3(x + 1) + 2x = 30. Dan is 3x + 3 + 2x = 30, dus 5x = 27 en x = 27/5 = 5,4.',
                  },
                  {
                    prompt: 'Controleer: bereken (x + 1)/2 + x/3 voor x = 5,4.',
                    expected: '5',
                    hint: 'Vul x = 5,4 in: (5,4 + 1)/2 + 5,4/3.',
                    explanation: '(6,4)/2 + 5,4/3 = 3,2 + 1,8 = 5.',
                  },
                ],
              },
              {
                id: 'twee-leden',
                context: 'Los de vergelijking op in ℝ.',
                expression: '5 - 2x = 3x + 15',
                variables: ['x'],
                steps: [
                  {
                    prompt: 'Welke waarde heeft x?',
                    expected: '-2',
                    hint: 'Breng de x-termen naar één lid: −2x − 3x, en de getallen naar het andere: 15 − 5.',
                    explanation: '5 − 2x = 3x + 15 geeft −2x − 3x = 15 − 5, dus −5x = 10 en x = −2.',
                  },
                  {
                    prompt: 'Controleer: bereken het linkerlid 5 − 2x voor x = −2.',
                    expected: '9',
                    hint: 'Vul x = −2 in: 5 − 2 · (−2).',
                    explanation: '5 + 4 = 9. Het rechterlid is 3 · (−2) + 15 = −6 + 15 = 9.',
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Los op in ℝ', heading: 'Los op in je schrift en controleer.',
          instructions: [
            'Los op in ℝ: 4(x − 1) − 3 = 2x + 7.',
            'Los op in ℝ: (x + 3)/4 − x/2 = 1.',
            'Los op in ℝ: 2x/3 + 1 = x/6 + 3.',
            'Los op in ℝ: 0,5x + 3 = 2x − 6.',
            'Een feestzaal A kost €150 vast en €8 per persoon. Feestzaal B kost €250 vast en €6 per persoon. Bij hoeveel personen kosten beide zalen evenveel? Stel een vergelijking op en geef een antwoordzin.',
            'Een leerling lost 2(x + 3) = 10 op en schrijft: 2x + 3 = 10, dus 2x = 7 en x = 3,5. Wat gaat er fout? Los zelf correct op.',
          ],
          extraInstructions: [
            'Los op in ℝ: (2x − 1)/3 − (x − 2)/4 = 1.',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Kies de juiste oplossing',
          prompt: String.raw`Los op in ℝ: \(\frac{x + 2}{3} + \frac{x}{2} = 4\). Welke waarde van \(x\) is juist?`,
          options: [String.raw`\(x = 4\)`, String.raw`\(x = \frac{22}{5}\)`, String.raw`\(x = 0\)`, String.raw`\(x = 20\)`],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
