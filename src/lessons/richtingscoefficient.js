// Wiskunde 3e jaar · II-WisS''-d LPD 22 (richtingscoëfficiënt bij eerstegraadsfuncties).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe bepaal je de richtingscoëfficiënt van een eerstegraadsfunctie?',
  objectives: [
    { prefix: 'Ik kan de ', verb: 'richtingscoëfficiënt', suffix: ' bepalen uit een voorschrift, een tabel, twee punten of een grafiek.' },
    { prefix: 'Ik kan de richtingscoëfficiënt ', verb: 'interpreteren', suffix: ' als de verandering van y als x met 1 toeneemt.' },
    { prefix: 'Ik kan het ', verb: 'verband', suffix: ' uitleggen tussen de richtingscoëfficiënt en stijgen, dalen, constant zijn en evenwijdige rechten.' },
  ],
  tools: {
    geogebra: {
      title: 'Rechten tekenen en vergelijken',
      link: { label: 'Desmos grafiekenrekenmachine', href: 'https://www.desmos.com/calculator' },
      instruction: 'Voer f(x) = 2x + 1 en g(x) = 2x − 4 in en vergelijk de hellingen.',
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
              id: 'toename-per-eenheid',
              prompt: 'Een tabel geeft x = 0 → y = 2 en x = 5 → y = 12. Hoeveel neemt y toe als x met 5 toeneemt? Hoeveel per eenheid x?',
              visualization: { type: 'arithmetic', expression: '(12 - 2) / 5' },
              answer: String.raw`y neemt toe met \(12-2=10\) als x met 5 toeneemt. Per eenheid x is dat \(10:5=2\). Dat is precies de richtingscoëfficiënt (het hellingsgetal) van de rechte.`,
            },
            {
              id: 'functiewaarden',
              prompt: 'Voor f(x) = 3x − 5: bereken f(0), f(1) en f(2). Wat valt je op?',
              answer: String.raw`\(f(0)=-5\), \(f(1)=-2\) en \(f(2)=1\). Bij elke stap van x naar \(x+1\) stijgt y met 3: dat is de richtingscoëfficiënt \(a=3\).`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'De richtingscoëfficiënt',
          slides: [
            {
              layout: 'title', title: 'De richtingscoëfficiënt',
              subtitle: 'Bij f(x) = ax + b bepaalt a hoe de rechte loopt.',
            },
            {
              layout: 'predict', title: 'Evenwijdig?',
              question: 'Vergelijk f(x) = 2x + 1 en g(x) = 2x − 4. Zijn de rechten evenwijdig? Waarom?',
              revealText: 'Ja. Beide rechten hebben a = 2: dezelfde richtingscoëfficiënt betekent dezelfde richting. Alleen b verschilt, dus de rechten snijden de y-as in verschillende punten.',
            },
            {
              layout: 'definition', title: 'Wat is de richtingscoëfficiënt?',
              term: 'Richtingscoëfficiënt',
              formula: 'f(x) = a·x + b',
              explanation: 'De richtingscoëfficiënt a geeft aan hoeveel y verandert als x met 1 toeneemt. Het getal b is de functiewaarde bij x = 0.',
              conditions: [
                'a > 0: de rechte stijgt.',
                'a < 0: de rechte daalt.',
                'a = 0: de functie is constant, de grafiek is een horizontale rechte y = b.',
                'Evenwijdige rechten hebben dezelfde a.',
              ],
              examples: [
                { formula: 'f(x) = 3x − 2', note: 'a = 3, b = −2' },
                { formula: 'g(x) = −x + 5', note: 'a = −1, b = 5' },
                { formula: 'h(x) = 4', note: 'a = 0, b = 4 (constante functie)' },
              ],
            },
            {
              layout: 'steps', title: 'Vier manieren om a te bepalen',
              steps: [
                { text: 'Uit het voorschrift f(x) = ax + b: lees de coëfficiënt van x af.' },
                { text: 'Uit een tabel: kies twee rijen en bereken Δy / Δx = (y₂ − y₁) / (x₂ − x₁).' },
                { text: 'Uit twee punten A(x₁; y₁) en B(x₂; y₂): a = (y₂ − y₁) / (x₂ − x₁).' },
                { text: 'Uit de grafiek: ga tussen twee roosterpunten Δx naar rechts en tel Δy verticaal; a = Δy / Δx.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: twee punten',
              steps: [
                { formula: String.raw`\(a=\frac{y_B-y_A}{x_B-x_A}\)`, annotation: 'Gegeven: A(2; 1) en B(5; 10).' },
                { formula: String.raw`\(\Delta y = 10 - 1 = 9,\quad \Delta x = 5 - 2 = 3\)`, annotation: 'Verschil in y en verschil in x, in dezelfde volgorde!' },
                { formula: String.raw`\(a=\frac{9}{3}=3\)`, annotation: 'Per stap van 1 naar rechts gaat y 3 omhoog.' },
                { formula: String.raw`\(1=3\cdot 2+b \Rightarrow b=-5\)`, annotation: 'Controle: f(x) = 3x − 5 en f(5) = 15 − 5 = 10.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: een tabel',
              steps: [
                { formula: String.raw`\(\Delta y = 4 - 7 = -3\)`, annotation: 'Tabel: x = −1 → y = 7 en x = 0 → y = 4.' },
                { formula: String.raw`\(\Delta x = 0 - (-1) = 1\)`, annotation: 'Let op: 0 − (−1) = 1.' },
                { formula: String.raw`\(a=\frac{-3}{1}=-3\)`, annotation: 'De rechte daalt met 3 per eenheid x.' },
                { formula: String.raw`\(f(x)=-3x+4\)`, annotation: 'b = 4 omdat f(0) = 4; controle: f(1) = −3 + 4 = 1.' },
              ],
            },
            {
              layout: 'steps', title: 'Wat betekent de richtingscoëfficiënt?',
              steps: [
                { text: 'a is de toename van y als x met 1 toeneemt: a = Δy / Δx.' },
                { text: 'a = 2: elke stap van 1 naar rechts geeft 2 omhoog.' },
                { text: 'a = −1/2: elke stap van 1 naar rechts geeft een halve eenheid omlaag.' },
                { text: 'a = 0: de grafiek is horizontaal (constante functie).' },
                { text: 'Evenwijdige rechten hebben dezelfde a; hun b verschilt.' },
              ],
            },
            {
              layout: 'predict', title: 'Wat gebeurt er met y?',
              question: 'Bij f(x) = −3x + 4 neemt x met 1 toe. Wat gebeurt er met y?',
              revealText: 'y neemt met 3 af: a = −3 betekent Δy = −3 als Δx = 1.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Bereken de richtingscoëfficiënt',
          heading: 'Bereken eerst op papier.',
          prompt: String.raw`Reken eerst op papier en typ daarna de exacte waarde. De controle vergelijkt de exacte waarde: breuken en decimalen zoals 0,5 zijn gelijk aan elkaar, maar een fout teken niet.`,
          lab: {
            type: 'arithmetic',
            problems: [
              {
                id: 'twee-punten-1',
                expression: '(9 - 3) / (4 - 1)',
                steps: [
                  {
                    prompt: 'Een rechte gaat door A(1; 3) en B(4; 9). Bereken de richtingscoëfficiënt a = (y_B − y_A) / (x_B − x_A).',
                    expected: '(9 - 3) / (4 - 1)',
                    hint: 'Vul de coördinaten in: (9 − 3) / (4 − 1).',
                    explanation: 'a = 6 / 3 = 2.',
                  },
                ],
              },
              {
                id: 'twee-punten-2',
                expression: '(1 - 5) / (4 - 0)',
                steps: [
                  {
                    prompt: 'Een rechte gaat door A(0; 5) en B(4; 1). Bereken de richtingscoëfficiënt.',
                    expected: '(1 - 5) / (4 - 0)',
                    hint: 'Δy = 1 − 5 = −4 en Δx = 4 − 0 = 4.',
                    explanation: 'a = −4 / 4 = −1: de rechte daalt.',
                  },
                ],
              },
              {
                id: 'tabel',
                expression: '(-1 - 7) / (3 - (-1))',
                steps: [
                  {
                    prompt: 'De tabel geeft x = −1 → y = 7 en x = 3 → y = −1. Bereken a = (y₂ − y₁) / (x₂ − x₁).',
                    expected: '(-1 - 7) / (3 - (-1))',
                    hint: 'Let op de dubbele min: 3 − (−1) = 4.',
                    explanation: 'a = (−8) / 4 = −2.',
                  },
                ],
              },
              {
                id: 'verandering',
                expression: '-3 * 1',
                steps: [
                  {
                    prompt: 'Bij f(x) = −3x + 4: hoeveel verandert y als x met 1 toeneemt?',
                    expected: '-3 * 1',
                    hint: 'De richtingscoëfficiënt is de verandering van y per eenheid toename van x.',
                    explanation: 'a = −3: bij Δx = 1 is Δy = −3, dus y neemt met 3 af.',
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Bepaal en verklaar',
          heading: 'Werk in je schrift.',
          instructions: [
            'Bepaal a en b voor f(x) = 4x − 7, g(x) = −2x + 3 en h(x) = 5. Welke grafiek is horizontaal?',
            'Een functie heeft de tabel: x = −2, 0, 2, 4 en y = 9, 5, 1, −3. Bereken de richtingscoëfficiënt met twee rijen en stel het voorschrift op. Controleer met x = 4.',
            'Een rechte gaat door A(−1; −4) en B(3; 8). Bereken a en stel het voorschrift op (bereken b met het punt A).',
            'Een taxirit kost 10 euro starttarief plus 2,5 euro per kilometer. Het verband is f(x) = 2,5x + 10 met x in km en f(x) in euro. (a) Wat is de richtingscoëfficiënt en wat betekent die? (b) Hoeveel stijgt de prijs als je 4 km meer rijdt?',
            'Een rechte is evenwijdig met y = −3x + 7 en gaat door P(2; 5). Bepaal de richtingscoëfficiënt en stel het voorschrift op.',
            'Een leerling berekent de richtingscoëfficiënt van de rechte door A(2; 5) en B(5; 11) als (5 − 11) / (5 − 2) = −2. Wat gaat fout? Verbeter.',
          ],
          extraInstructions: [
            'Welke van de volgende tabellen hoort bij een eerstegraadsfunctie? Bereken telkens de verschillen in y bij een toename van 1 in x. Geef bij de juiste tabel ook het voorschrift. Tabel A: (0; 1), (1; 4), (2; 9), (3; 16). Tabel B: (0; 2), (1; 5), (2; 8), (3; 11). Tabel C: (0; 10), (1; 7), (2; 3), (3; 2).',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Bereken de richtingscoëfficiënt',
          prompt: 'Een rechte gaat door P(−2; 1) en Q(2; 9). Wat is de richtingscoëfficiënt van deze rechte?',
          options: [String.raw`\(-2\)`, String.raw`\(2\)`, String.raw`\(\frac{1}{2}\)`, String.raw`\(8\)`],
          answerIndex: 1,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
