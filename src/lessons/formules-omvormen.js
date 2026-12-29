// Wiskunde 2e graad doorstroomfinaliteit · II-WisS''-d LPD 20 (een variabele uitdrukken in een andere).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe druk je bij een formule één variabele uit in functie van de andere?',
  objectives: [
    { prefix: 'Ik kan ', verb: 'een lineaire formule omvormen', suffix: ' naar een andere variabele.' },
    { prefix: 'Ik kan ', verb: 'een kwadratische formule omvormen', suffix: ' en daarbij de nodige deling en vierkantswortel correct uitvoeren.' },
    { prefix: 'Ik kan ', verb: 'een omgevormde formule controleren', suffix: ' door waarden terug in te vullen.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'rechthoek',
              prompt: String.raw`De oppervlakte van een rechthoek is \(A = l \cdot b\). Bereken \(l\) als \(A = 24\) cm² en \(b = 6\) cm.`,
              answer: String.raw`\(l = A : b = 24 : 6 = 4\) cm. Controle: \(4 \cdot 6 = 24\).`,
            },
            {
              id: 'vergelijking',
              prompt: String.raw`Los op: \(3x - 2 = 10\).`,
              answer: String.raw`\(3x = 10 + 2 = 12\), dus \(x = 12 : 3 = 4\).`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Eén variabele uitdrukken in een andere',
          slides: [
            {
              layout: 'title', title: 'Formules omvormen',
              subtitle: 'Maak één variabele vrij door aan beide leden dezelfde bewerkingen toe te passen.',
            },
            {
              layout: 'predict', title: 'Welke bewerking eerst?',
              question: 'Uit A = l · w wil je l uitdrukken. Wat doe je met beide leden?',
              revealText: 'Deel beide leden door w (met w ≠ 0): A / w = l, dus l = A / w.',
            },
            {
              layout: 'equation-solver', title: 'Voorbeeld 1: een lineaire formule',
              steps: [
                { formula: String.raw`\(y = 3x - 2\)`, annotation: 'We willen x uitdrukken in functie van y.' },
                { formula: String.raw`\(y + 2 = 3x\)`, annotation: 'Tel 2 op bij beide leden.' },
                { formula: String.raw`\(\frac{y + 2}{3} = x\)`, annotation: 'Deel beide leden door 3.' },
                { formula: String.raw`\(x = \frac{y + 2}{3}\)`, annotation: 'Controle met x = 2: y = 3 · 2 − 2 = 4 en (4 + 2)/3 = 2.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Voorbeeld 2: een kwadratische formule',
              steps: [
                { formula: String.raw`\(A = \pi r^2\)`, annotation: 'Oppervlakte van een cirkel; druk r uit in functie van A.' },
                { formula: String.raw`\(\frac{A}{\pi} = r^2\)`, annotation: 'Deel beide leden door π (π ≠ 0).' },
                { formula: String.raw`\(r = \sqrt{\frac{A}{\pi}}\)`, annotation: 'Neem de positieve vierkantswortel, want r is een lengte (r ≥ 0).' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Voorbeeld 3: m uit E = mc²',
              steps: [
                { formula: String.raw`\(E = m \cdot c^2\)`, annotation: 'Druk m uit in functie van E en c.' },
                { formula: String.raw`\(\frac{E}{c^2} = m\)`, annotation: 'Deel beide leden door c² (c ≠ 0).' },
                { formula: String.raw`\(m = \frac{E}{c^2}\)`, annotation: 'Controle met m = 2 en c = 3: E = 2 · 9 = 18 en 18/9 = 2.' },
              ],
            },
            {
              layout: 'steps', title: 'Stappenplan',
              steps: [
                { text: 'Bepaal welke variabele je wil isoleren.' },
                { text: 'Werk haakjes weg als de variabele in een haakje staat.' },
                { text: 'Breng alle termen met de variabele naar één lid en de andere termen naar het andere lid.' },
                { text: 'Deel door de coëfficiënt van de variabele; haal daarna de vierkantswortel als de variabele gekwadrateerd is.' },
              ],
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'Wat je aan het ene lid doet, doe je ook aan het andere lid.',
                'A = l · w geeft l = A / w (w ≠ 0).',
                'A = πr² geeft r = √(A/π) (r ≥ 0).',
                'E = mc² geeft m = E / c² (c ≠ 0).',
              ],
              keyTakeaway: 'Controleer je omgevormde formule altijd met getallen.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Druk één variabele uit',
          heading: 'Vorm de formule om.',
          prompt: 'Vorm de formule eerst op papier om en typ dan de nieuwe formule. Controleer daarna met de opgegeven getallen. Typ pi voor π en sqrt( ) voor de vierkantswortel.',
          lab: {
            type: 'algebra',
            problems: [
              {
                id: 'rechthoek',
                context: String.raw`Voor een rechthoek geldt: oppervlakte = lengte · breedte, of \(A = l \cdot w\).`,
                expression: 'A = l * w',
                variables: ['A', 'w'],
                steps: [
                  {
                    prompt: String.raw`Druk \(l\) uit in functie van \(A\) en \(w\).`,
                    expected: 'A / w',
                    hint: 'Deel beide leden door w (w ≠ 0).',
                    explanation: String.raw`\(A = l \cdot w\), dus \(l = \frac{A}{w}\).`,
                  },
                  {
                    prompt: String.raw`Controleer: bereken \(l\) als \(A = 24\) en \(w = 6\).`,
                    expected: '4',
                    hint: 'Vul A = 24 en w = 6 in: 24 : 6.',
                    explanation: '24 : 6 = 4. Controle: 4 · 6 = 24.',
                  },
                ],
              },
              {
                id: 'lineair',
                context: 'Druk x uit in functie van y.',
                expression: 'y = 3x - 2',
                variables: ['y'],
                steps: [
                  {
                    prompt: String.raw`Druk \(x\) uit in functie van \(y\).`,
                    expected: '(y + 2) / 3',
                    hint: 'Tel eerst 2 op bij beide leden en deel daarna door 3.',
                    explanation: String.raw`\(y = 3x - 2\), dus \(y + 2 = 3x\) en \(x = \frac{y + 2}{3}\).`,
                  },
                  {
                    prompt: 'Controleer: bereken x als y = 4.',
                    expected: '2',
                    hint: 'Vul y = 4 in: (4 + 2) : 3.',
                    explanation: '(4 + 2) : 3 = 6 : 3 = 2. Dan is 3 · 2 − 2 = 4.',
                  },
                ],
              },
              {
                id: 'energie',
                context: String.raw`De formule \(E = m \cdot c^2\) geeft de energie van een massa m bij lichtsnelheid c.`,
                expression: 'E = m * c^2',
                variables: ['E', 'c'],
                steps: [
                  {
                    prompt: String.raw`Druk \(m\) uit in functie van \(E\) en \(c\).`,
                    expected: 'E / c^2',
                    hint: 'Deel beide leden door c² (c ≠ 0).',
                    explanation: String.raw`\(E = m \cdot c^2\), dus \(m = \frac{E}{c^2}\).`,
                  },
                  {
                    prompt: 'Controleer: bereken m als E = 18 en c = 3.',
                    expected: '2',
                    hint: 'Vul E = 18 en c = 3 in: 18 : 3².',
                    explanation: '3² = 9 en 18 : 9 = 2. Controle: 2 · 3² = 18.',
                  },
                ],
              },
              {
                id: 'cirkel',
                context: String.raw`De oppervlakte van een cirkel is \(A = \pi \cdot r^2\).`,
                expression: 'A = pi * r^2',
                variables: ['A'],
                steps: [
                  {
                    prompt: String.raw`Druk \(r\) uit in functie van \(A\) (met r ≥ 0).`,
                    expected: 'sqrt(A / pi)',
                    hint: 'Deel eerst door π en neem daarna de vierkantswortel.',
                    explanation: String.raw`\(A = \pi r^2\), dus \(r^2 = \frac{A}{\pi}\) en \(r = \sqrt{\frac{A}{\pi}}\).`,
                  },
                  {
                    prompt: String.raw`Controleer: bereken \(r\) als \(A = 9\pi\).`,
                    expected: '3',
                    hint: 'Vul A = 9π in: sqrt(9π / π).',
                    explanation: String.raw`\(9\pi : \pi = 9\) en \(\sqrt{9} = 3\). Controle: \(\pi \cdot 3^2 = 9\pi\).`,
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Vorm de formules om', heading: 'Werk in je schrift.',
          instructions: [
            'Uit O = 4z volgt z = … Druk z uit in functie van O en bereken z als O = 36 cm.',
            'Uit v = s / t volgt t = … Druk t uit in functie van s en v. Bereken t als s = 120 km en v = 60 km/h.',
            'Uit y = 5x + 3 volgt x = … Controleer je formule voor y = 18.',
            'Uit P = 2(l + b) volgt b = … Druk b uit in functie van P en l. Bereken b als P = 20 cm en l = 6 cm.',
            'Een cirkelvormig vijvertje heeft oppervlakte A = 16π m². Welke straal r hoort erbij? Gebruik A = πr².',
            'Een leerling vormt y = 2x + 6 om en schrijft x = (y + 6)/2. Wat gaat er fout? Geef de juiste uitdrukking voor x.',
          ],
          extraInstructions: [
            'In een stroomkring geldt U = R · I. Druk R uit in functie van U en I. Bereken R als U = 230 V en I = 0,5 A.',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Kies de juiste formule',
          prompt: String.raw`De oppervlakte van een driehoek is \(A = \frac{b \cdot h}{2}\). Welke uitdrukking geeft \(h\) in functie van \(A\) en \(b\)?`,
          options: [
            String.raw`\(h = \frac{2A}{b}\)`,
            String.raw`\(h = \frac{A}{2b}\)`,
            String.raw`\(h = \frac{2b}{A}\)`,
            String.raw`\(h = \frac{A}{b}\)`,
          ],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
