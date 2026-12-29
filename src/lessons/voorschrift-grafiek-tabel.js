// Wiskunde 4e jaar · II-WisS''-d LPD 23 (voorschrift, grafiek, tabel en verwoording).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe bepaal je het voorschrift van een eerstegraadsfunctie uit een tabel, een grafiek of een verwoording?',
  objectives: [
    { prefix: 'Ik kan de richtingscoëfficiënt ', verb: 'berekenen', suffix: ' uit twee punten of uit een tabel: a = (y₂ − y₁)/(x₂ − x₁).' },
    { prefix: 'Ik kan het snijpunt met de y-as ', verb: 'bepalen', suffix: ' en zo het voorschrift f(x) = ax + b opstellen.' },
    { prefix: 'Ik kan een voorschrift ', verb: 'omzetten', suffix: ' in een tabel, een grafiek en een verwoording, en omgekeerd.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'functiewaarden',
              prompt: String.raw`De grafiek hiernaast hoort bij \(f(x) = 3x - 2\). Bereken \(f(1)\) en \(f(2)\). Hoe zie je in de grafiek dat de rechte stijgt?`,
              visualization: { type: 'linear-function', a: 3, b: -2, domain: [-2, 3], range: [-6, 6] },
              answer: String.raw`\(f(1) = 3 \cdot 1 - 2 = 1\) en \(f(2) = 3 \cdot 2 - 2 = 4\). De rechte stijgt omdat \(a = 3 > 0\): elke stap van 1 naar rechts geeft 3 eenheden omhoog. In de grafiek loopt de rechte van linksonder naar rechtsboven.`,
            },
            {
              id: 'twee-punten',
              prompt: 'Een rechte gaat door (0; 4) en (2; 10). Met hoeveel stijgt y als x met 1 toeneemt? Welk voorschrift hoort erbij?',
              answer: String.raw`Van \((0; 4)\) naar \((2; 10)\) stijgt \(y\) met \(10 - 4 = 6\), terwijl \(x\) met \(2 - 0 = 2\) toeneemt. Per eenheid is dat \(6 : 2 = 3\). De waarde bij \(x = 0\) is 4, dus \(b = 4\). Het voorschrift is \(f(x) = 3x + 4\). Controle: \(f(2) = 3 \cdot 2 + 4 = 10\).`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Van de ene voorstelling naar de andere',
          slides: [
            {
              layout: 'title', title: 'Voorschrift, grafiek, tabel en verwoording',
              subtitle: 'Elk eerstegraads verband is f(x) = ax + b. Van elke voorstelling ga je naar de andere.',
            },
            {
              layout: 'predict', title: 'Taxi: welke a en b?',
              question: 'Een taxi kost € 4 vaste kost en € 2 per kilometer. Wat zijn a en b in f(x) = ax + b? Voor hoeveel kilometer betaal je € 24?',
              revealText: 'a = 2 (euro per kilometer) en b = 4 (vaste kost), dus f(x) = 2x + 4. Bij € 24: 2x + 4 = 24 → 2x = 20 → x = 10 km.',
            },
            {
              layout: 'definition', title: 'De eerstegraadsfunctie f(x) = ax + b',
              term: 'Eerstegraadsfunctie f(x) = ax + b',
              formula: 'f(x) = ax + b',
              explanation: 'a is de richtingscoëfficiënt: de verandering van y per eenheid toename van x. b is het snijpunt met de y-as: f(0) = b.',
              conditions: [
                'a &gt; 0: de rechte stijgt; a &lt; 0: de rechte daalt; a = 0: constante functie.',
                'Uit twee punten (x₁; y₁) en (x₂; y₂): a = (y₂ − y₁)/(x₂ − x₁).',
                'b = f(0): de y-waarde bij x = 0, dus het snijpunt met de y-as is (0; b).',
                'Controle: vul een punt in het voorschrift in.',
              ],
              examples: [
                { formula: 'f(x) = 2x + 3', note: 'a = 2 en b = 3; f(2) = 7' },
              ],
            },
            {
              layout: 'linear-function', title: 'De rechte van f(x) = 2x + 3',
              figure: { a: 2, b: 3, domain: [-4, 4], range: [-6, 9] },
              caption: String.raw`De rechte van \(f(x) = 2x + 3\) snijdt de y-as in \((0; 3)\) en de x-as in \((-1{,}5; 0)\).`,
              observations: [
                String.raw`Bij \(x = 0\) is \(f(0) = 3\): het snijpunt met de y-as is \((0; 3)\), dus \(b = 3\).`,
                String.raw`Bij \(x = 1\) is \(f(1) = 5\) en bij \(x = 2\) is \(f(2) = 7\).`,
                String.raw`De rechte stijgt: elke eenheid naar rechts geeft 2 eenheden omhoog, dus \(a = 2\).`,
              ],
            },
            {
              layout: 'value-table', title: 'Tabel van f(x) = 2x + 3',
              formula: 'f(x) = 2x + 3',
              rows: [
                { x: '0', y: '3' },
                { x: '1', y: '5' },
                { x: '2', y: '7', highlight: true },
                { x: '3', y: '9' },
              ],
              calculation: 'a = (7 − 3) / (2 − 0) = 2 en b = f(0) = 3',
              note: 'De tabel toont ook meteen het snijpunt met de y-as: bij x = 0 hoort y = 3.',
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: van tabel naar voorschrift',
              steps: [
                { formula: String.raw`\(f(x) = ax + b\)`, annotation: 'We zoeken a en b.' },
                { formula: String.raw`\(a = \frac{y_2 - y_1}{x_2 - x_1} = \frac{7 - 3}{2 - 0} = 2\)`, annotation: 'Kies twee punten uit de tabel: (0; 3) en (2; 7).' },
                { formula: String.raw`\(b = f(0) = 3\)`, annotation: 'De y-waarde bij x = 0 is het snijpunt met de y-as.' },
                { formula: String.raw`\(f(x) = 2x + 3\)`, annotation: String.raw`Controle: \(f(2) = 2 \cdot 2 + 3 = 7\).` },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: van verwoording naar voorschrift',
              steps: [
                { formula: String.raw`\(f(x) = ax + b\)`, annotation: 'x = aantal uren, f(x) = prijs in euro.' },
                { formula: String.raw`\(a = 2\)`, annotation: 'Je betaalt € 2 per uur: de prijs stijgt 2 per uur.' },
                { formula: String.raw`\(b = 5\)`, annotation: 'Je betaalt € 5 vaste kost, ook bij 0 uur.' },
                { formula: String.raw`\(f(x) = 2x + 5\)`, annotation: String.raw`Controle: \(f(3) = 2 \cdot 3 + 5 = 11\), dus € 11 voor 3 uur.` },
              ],
            },
            {
              layout: 'steps', title: 'Van voorschrift naar tabel en grafiek',
              steps: [
                { text: 'Kies enkele x-waarden en bereken f(x) = 2x + 3: f(−1) = 1, f(0) = 3, f(1) = 5, f(2) = 7.' },
                { text: 'Schrijf de koppels in een tabel: (−1; 1), (0; 3), (1; 5), (2; 7).' },
                { text: 'Teken de assen, zet minstens twee punten in het rooster en trek de rechte erdoor.' },
                { text: 'Lees af op de grafiek: snijpunt met de y-as (0; 3) en nulwaarde x = −1,5.' },
              ],
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'Uit een tabel: a = (y₂ − y₁)/(x₂ − x₁) en b = de y-waarde bij x = 0.',
                'Uit een verwoording: a = de kost per eenheid of het tempo; b = de startwaarde bij x = 0.',
                'Uit een grafiek: b = het snijpunt met de y-as en a = Δy/Δx tussen twee punten.',
                'Uit een voorschrift: maak een tabel met enkele x-waarden en teken de punten.',
              ],
              keyTakeaway: 'a is de verandering per eenheid, b is de waarde bij x = 0. Controleer altijd met een punt.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Stel het voorschrift op',
          heading: 'Bepaal eerst a en b op papier.',
          prompt: 'Bepaal eerst a en b op papier en typ dan het voorschrift als ax + b. Druk daarna op Controleer.',
          lab: {
            type: 'algebra',
            problems: [
              {
                id: 'tabel-naar-voorschrift',
                context: String.raw`Een eerstegraadsfunctie heeft deze tabel: bij \(x = 0\) hoort \(y = 3\); bij \(x = 2\) hoort \(y = 7\).`,
                variables: ['x'],
                steps: [
                  {
                    prompt: 'Stel het voorschrift op in de vorm ax + b.',
                    expected: '2x + 3',
                    hint: String.raw`Bereken \(a = (7 - 3)/(2 - 0)\) en lees \(b\) af bij \(x = 0\).`,
                    explanation: String.raw`\(a = (7 - 3)/(2 - 0) = 4/2 = 2\) en \(b = f(0) = 3\), dus \(f(x) = 2x + 3\). Controle: \(f(2) = 2 \cdot 2 + 3 = 7\).`,
                  },
                  {
                    prompt: 'Wat is het snijpunt met de y-as? Geef de y-coördinaat.',
                    expected: '3',
                    hint: 'Het snijpunt met de y-as is (0; f(0)).',
                    explanation: String.raw`\(f(0) = 2 \cdot 0 + 3 = 3\), dus het snijpunt is \((0; 3)\).`,
                  },
                ],
              },
              {
                id: 'punt-en-helling',
                context: String.raw`Een rechte gaat door het punt \(A(1; -1)\) en heeft richtingscoëfficiënt \(a = -3\).`,
                variables: ['x'],
                steps: [
                  {
                    prompt: 'Stel het voorschrift op in de vorm ax + b.',
                    expected: '-3x + 2',
                    hint: String.raw`Vul \((x; y) = (1; -1)\) en \(a = -3\) in \(y = ax + b\).`,
                    explanation: String.raw`\(-1 = -3 \cdot 1 + b\), dus \(-1 = -3 + b\) en \(b = 2\). Het voorschrift is \(f(x) = -3x + 2\). Controle: \(f(1) = -3 + 2 = -1\).`,
                  },
                  {
                    prompt: 'Wat is het snijpunt met de y-as? Geef de y-coördinaat.',
                    expected: '2',
                    hint: 'In f(x) = ax + b is b de y-waarde van het snijpunt met de y-as.',
                    explanation: 'b = 2, dus het snijpunt is (0; 2).',
                  },
                ],
              },
              {
                id: 'vaste-kost',
                context: String.raw`Je betaalt € 5 vaste kost en € 2 per uur. Het bedrag in euro is \(f(x)\), met \(x\) het aantal uren.`,
                variables: ['x'],
                steps: [
                  {
                    prompt: 'Stel het voorschrift op.',
                    expected: '2x + 5',
                    hint: 'De kost per uur is a; de vaste kost is b (bij x = 0).',
                    explanation: 'Per uur komt er € 2 bij: a = 2. De vaste kost is € 5, ook bij 0 uur: b = 5. Dus f(x) = 2x + 5.',
                  },
                  {
                    prompt: 'Wat is het snijpunt met de y-as? Geef de y-coördinaat.',
                    expected: '5',
                    hint: 'Bij x = 0 betaal je alleen de vaste kost.',
                    explanation: String.raw`\(f(0) = 2 \cdot 0 + 5 = 5\), dus het snijpunt is \((0; 5)\).`,
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Stel voorschriften op en zet om',
          heading: 'Werk in je schrift.',
          instructions: [
            String.raw`Van tabel naar voorschrift: \(x = 0 \to y = -1\), \(x = 1 \to y = 2\), \(x = 2 \to y = 5\), \(x = 3 \to y = 8\). Stel het voorschrift \(f(x) = ax + b\) op en controleer met \(x = 3\).`,
            String.raw`Een rechte gaat door \((0; 4)\) en \((2; 0)\). Bepaal \(a\) en \(b\), het voorschrift en de nulwaarde.`,
            String.raw`Een sportclub vraagt € 25 inschrijvingsgeld en € 4 per les. Stel het voorschrift op met \(x\) het aantal lessen. Vul een tabel in voor \(x = 0, 1, 5\) en \(10\). Hoeveel betaal je voor 3 lessen?`,
            String.raw`Een kaars is 18 cm lang en brandt 3 cm per uur. Schrijf het voorschrift \(h(x)\) voor de lengte na \(x\) uur. Vul een tabel in voor \(x = 0, 2, 4\) en \(6\). Na hoeveel uur is de kaars op? Beschrijf het verband in woorden.`,
            String.raw`Gegeven \(f(x) = 4x - 6\). Bepaal het snijpunt met de y-as, de nulwaarde en twee punten op de grafiek.`,
            String.raw`Foutenanalyse: een leerling krijgt de tabel \(x = 0 \to y = 5\), \(x = 2 \to y = 11\) en schrijft: “a = (11 − 5)/2 = 6, dus f(x) = 6x + 5.” Wat gaat er fout? Verbeter het voorschrift en controleer.`,
          ],
          extraInstructions: [
            String.raw`Een rechte gaat door \((-1; 4)\) en \((3; -4)\). Bepaal het voorschrift, het snijpunt met de y-as en de nulwaarde.`,
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Welk voorschrift hoort bij de tabel?',
          prompt: String.raw`De tabel hoort bij een eerstegraadsfunctie: \(x = 1 \to y = 5\) en \(x = 3 \to y = 11\). Welk voorschrift hoort erbij?`,
          options: [
            String.raw`\(f(x) = 3x + 2\)`,
            String.raw`\(f(x) = 6x - 1\)`,
            String.raw`\(f(x) = 3x + 5\)`,
            String.raw`\(f(x) = 2x + 3\)`,
          ],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
