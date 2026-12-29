// Wiskunde 4e jaar · II-WisS''-d LPD 30 (het voorschrift van een parabool vanuit de grafiek).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe stel je het voorschrift van een parabool op vanuit de grafiek?',
  objectives: [
    { prefix: 'Ik kan de top ', verb: 'aflezen', suffix: ' uit de grafiek en de topvorm f(x) = a(x − p)² + q invullen.' },
    { prefix: 'Ik kan de parameter ', verb: 'a berekenen', suffix: ' met één extra punt en het voorschrift controleren.' },
    { prefix: 'Ik kan het voorschrift ', verb: 'opstellen', suffix: ' vanuit de nulpunten met de vorm a(x − x₁)(x − x₂).' },
  ],
  tools: {
    geogebra: {
      title: 'Parabool controleren',
      link: { label: 'Desmos grafiekenrekenmachine', href: 'https://www.desmos.com/calculator' },
      instruction: 'Voer je voorschrift in en controleer of de top en het extra punt kloppen.',
    },
  },
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'kwadraat-verschil',
              prompt: 'Bereken (4 − 1)² en (1 − 4)². Waarom zijn beide uitkomsten gelijk?',
              visualization: { type: 'arithmetic', expression: '(4 - 1)^2' },
              answer: String.raw`\((4-1)^2=3^2=9\) en \((1-4)^2=(-3)^2=9\). Een kwadraat is altijd positief of nul: het teken van het grondtal verdwijnt.`,
            },
            {
              id: 'top-aflezen',
              prompt: 'Wat is de top van de parabool met voorschrift f(x) = (x − 3)² + 2? Wat is de kleinste functiewaarde?',
              answer: String.raw`De top is \(T(3; 2)\), want \((x-3)^2\) is minimaal 0 bij \(x=3\); dan is \(f(3)=0+2=2\). De kleinste functiewaarde is 2 en de parabool opent naar boven (\(a=1>0\)).`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Het voorschrift van een parabool',
          slides: [
            {
              layout: 'title', title: 'Het voorschrift van een parabool vanuit de grafiek',
              subtitle: 'Lees de top af en gebruik één extra punt om a te bepalen.',
            },
            {
              layout: 'predict', title: 'Is a groter of kleiner dan 1?',
              question: 'Een parabool heeft top T(1; 2) en gaat door P(3; 10). Is de parabool breder of smaller dan de basisparabool y = x²?',
              revealText: 'a = (10 − 2)/(3 − 1)² = 8/4 = 2. Omdat a = 2 > 1 is de parabool smaller (steiler) dan y = x².',
            },
            {
              layout: 'definition', title: 'De topvorm',
              term: 'Topvorm van een tweedegraadsfunctie',
              formula: 'f(x) = a(x − p)² + q',
              explanation: 'De grafiek is een parabool met top T(p; q). De parameter a bepaalt de richting en de breedte: a > 0 opent naar boven, a < 0 opent naar beneden.',
              conditions: [
                'Lees de top af: p is de x-coördinaat en q is de y-coördinaat.',
                'Vul een extra punt P(x_P; y_P) in: y_P = a(x_P − p)² + q.',
                'Los a op: a = (y_P − q) / (x_P − p)², met x_P ≠ p.',
                'Controleer het resultaat met een ander punt van de grafiek.',
              ],
              examples: [
                { formula: 'T(1; −2), P(3; 2)', note: 'a = (2 − (−2))/(3 − 1)² = 4/4 = 1, dus f(x) = (x − 1)² − 2' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: van grafiek naar voorschrift',
              steps: [
                { formula: String.raw`\(f(x) = a(x - 1)^2 - 2\)`, annotation: 'De top is T(1; −2), dus p = 1 en q = −2.' },
                { formula: String.raw`\(2 = a(3 - 1)^2 - 2\)`, annotation: 'De parabool gaat door P(3; 2): vul x = 3 en y = 2 in.' },
                { formula: String.raw`\(2 = 4a - 2 \Rightarrow 4a = 4 \Rightarrow a = 1\)`, annotation: 'Los a op: 2 + 2 = 4 en 4 : 4 = 1.' },
                { formula: String.raw`\(f(x) = (x - 1)^2 - 2\)`, annotation: 'Controle: f(0) = (−1)² − 2 = −1, dus (0; −1) ligt op de grafiek.' },
              ],
            },
            {
              layout: 'steps', title: 'Stappenplan bij een grafiek',
              steps: [
                { text: 'Herken de vorm: een parabool heeft voorschrift f(x) = a(x − p)² + q.' },
                { text: 'Lees de top T(p; q) af uit de grafiek: je kent p en q.' },
                { text: 'Zoek één extra duidelijk punt P(x_P; y_P) op de grafiek (bijvoorbeeld het snijpunt met de y-as).' },
                { text: 'Bereken a = (y_P − q) / (x_P − p)² en controleer met nog een punt.' },
                { text: 'Schrijf het volledige voorschrift met de gevonden waarden van a, p en q.' },
              ],
            },
            {
              layout: 'definition', title: 'De vorm met nulpunten (extra)',
              term: 'Nulpuntenvorm',
              formula: 'f(x) = a(x − x₁)(x − x₂)',
              explanation: 'Snijdt de parabool de x-as in x₁ en x₂, dan kun je het voorschrift ook schrijven als f(x) = a(x − x₁)(x − x₂).',
              conditions: [
                'x₁ en x₂ zijn de nulpunten: de snijpunten met de x-as, waar f(x) = 0.',
                'Vul een extra punt P in: y_P = a(x_P − x₁)(x_P − x₂).',
                'Dan is a = y_P / ((x_P − x₁)(x_P − x₂)).',
              ],
              examples: [
                { formula: 'nulpunten 1 en 5, P(3; 4)', note: 'a = 4 / ((3 − 1)(3 − 5)) = 4 / (−4) = −1' },
              ],
            },
            {
              layout: 'comparison', title: 'Twee vormen',
              left: {
                title: 'Topvorm',
                content: 'Gebruik de top T(p; q) en één extra punt.',
                example: 'f(x) = a(x − p)² + q',
              },
              right: {
                title: 'Nulpuntenvorm',
                content: 'Gebruik de nulpunten x₁ en x₂ en één extra punt.',
                example: 'f(x) = a(x − x₁)(x − x₂)',
              },
            },
            {
              layout: 'predict', title: 'Controle',
              question: 'Een parabool heeft top T(2; −1). Ligt het punt (4; 3) op de parabool als a = 1?',
              revealText: 'Ja: f(4) = 1·(4 − 2)² − 1 = 4 − 1 = 3. Het punt (4; 3) ligt op de parabool.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Bepaal a en controleer',
          heading: 'Bereken eerst op papier.',
          prompt: String.raw`Reken eerst op papier en typ daarna de exacte waarde. Let op de haakjes bij een negatief getal en bij een kwadraat.`,
          lab: {
            type: 'arithmetic',
            problems: [
              {
                id: 'a-bepalen-1',
                expression: '(3 - (-1)) / (4 - 2)^2',
                steps: [
                  {
                    prompt: 'Een parabool heeft top T(2; −1) en gaat door P(4; 3). Bereken a = (y_P − q) / (x_P − p)².',
                    expected: '(3 - (-1)) / (4 - 2)^2',
                    hint: 'Vul p = 2, q = −1, x_P = 4 en y_P = 3 in.',
                    explanation: 'a = (3 − (−1)) / (4 − 2)² = 4 / 4 = 1.',
                  },
                ],
              },
              {
                id: 'controle-1',
                expression: '1 * (3 - 2)^2 - 1',
                steps: [
                  {
                    prompt: 'Controleer met x = 3: bereken 1 · (3 − 2)² − 1. Welke y-waarde hoort bij x = 3?',
                    expected: '1 * (3 - 2)^2 - 1',
                    hint: 'Vul x = 3 in: f(3) = 1·(3 − 2)² − 1.',
                    explanation: 'f(3) = 1 − 1 = 0, dus (3; 0) ligt op de parabool.',
                  },
                ],
              },
              {
                id: 'a-bepalen-2',
                expression: '(0 - 4) / (1 - (-1))^2',
                steps: [
                  {
                    prompt: 'Een parabool heeft top T(−1; 4) en gaat door P(1; 0). Bereken a.',
                    expected: '(0 - 4) / (1 - (-1))^2',
                    hint: 'Let op: 1 − (−1) = 2.',
                    explanation: 'a = (0 − 4) / (1 − (−1))² = −4 / 4 = −1; de parabool opent naar beneden.',
                  },
                ],
              },
              {
                id: 'nulpunten',
                expression: '4 / ((3 - 1) * (3 - 5))',
                steps: [
                  {
                    prompt: 'Een parabool heeft nulpunten 1 en 5 en gaat door P(3; 4). Bereken a uit 4 = a(3 − 1)(3 − 5).',
                    expected: '4 / ((3 - 1) * (3 - 5))',
                    hint: 'Bereken eerst (3 − 1)(3 − 5) = 2 · (−2) = −4.',
                    explanation: 'a = 4 / (−4) = −1, dus f(x) = −(x − 1)(x − 5).',
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Stel de voorschriften op',
          heading: 'Werk in je schrift.',
          instructions: [
            'Een parabool heeft top T(1; 4) en gaat door P(3; 0). Stel het voorschrift op in de topvorm.',
            'Een parabool heeft top T(−2; −3) en gaat door P(0; 1). Stel het voorschrift op.',
            'De grafiek van een tweedegraadsfunctie is een parabool met top T(4; −2) en gaat door het punt (2; 6). Stel het voorschrift op en controleer met de top.',
            'Een parabool heeft nulpunten −2 en 4 en gaat door P(0; −8). Stel het voorschrift op in de nulpuntenvorm en bepaal de top.',
            'Een bal wordt omhoog geworpen. De hoogte in meter na x meter horizontale afstand is een parabolische baan met hoogste punt T(3; 4). Bij x = 0 is de hoogte 1 m, dus P(0; 1). Stel het voorschrift op.',
            'Een leerling heeft top T(2; −1) en P(4; 3) en schrijft a = (3 − (−1)) / (4 − 2) = 2. Wat gaat fout? Verbeter.',
          ],
          extraInstructions: [
            'Een parabool heeft top T(2; 5) en nulpunten 0 en 4. Stel het voorschrift op in de topvorm én in de nulpuntenvorm. Controleer dat beide vormen hetzelfde voorschrift geven.',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Welk voorschrift hoort bij de parabool?',
          prompt: 'Een parabool heeft top T(−1; 2) en gaat door P(1; −2). Welk voorschrift hoort bij deze parabool?',
          visualization: {
            type: 'quadratic-function', a: -1, p: -1, q: 2, domain: [-6, 4], range: [-4, 6],
            description: 'De parabool heeft top T(−1; 2) en gaat door P(1; −2). De coördinaten staan ook in de opgave.',
          },
          options: [
            String.raw`\(f(x) = (x+1)^2 + 2\)`,
            String.raw`\(f(x) = -(x-1)^2 + 2\)`,
            String.raw`\(f(x) = -2(x+1)^2 + 2\)`,
            String.raw`\(f(x) = -(x+1)^2 + 2\)`,
          ],
          answerIndex: 3,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
