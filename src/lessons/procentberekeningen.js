// Wiskunde 1e graad A-stroom · I-Wis-a LPD 13 (procentberekeningen).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe bereken je een percentage, een korting en een prijs met btw?',
  objectives: [
    { prefix: 'Ik kan ', verb: 'een percentage van een getal berekenen', suffix: ' door het percentage als decimaal getal te schrijven.' },
    { prefix: 'Ik kan ', verb: 'een korting en btw verrekenen', suffix: ' met de juiste vermenigvuldigingsfactor.' },
    { prefix: 'Ik kan ', verb: 'een percentage berekenen', suffix: ' en terugrekenen van een gegeven procentuele verandering.' },
  ],
  tools: {
    rekenmachine: {
      title: 'Uitkomst controleren',
      link: { label: 'GeoGebra rekenmachine', href: 'https://www.geogebra.org/scientific' },
      instruction: 'Gebruik een komma voor decimalen en controleer je afgeronde antwoorden.',
    },
  },
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Haal op wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'procent-van-getal',
              prompt: String.raw`Bereken \(20\%\) van \(150\). Leg uit hoe je het percentageteken omzet naar een decimaal getal.`,
              visualization: { type: 'arithmetic', expression: '20% * 150' },
              answer: String.raw`\(20\%\) van \(150\) is \(0,20 \cdot 150 = 30\). Je deelt 20 door 100: \(20 : 100 = 0,20\). Daarna vermenigvuldig je met 150: \(0,20 \cdot 150 = 30\). Je kunt ook eerst \(1\%\) berekenen: \(150 : 100 = 1,5\) en dan \(1,5 \cdot 20 = 30\).`,
            },
            {
              id: 'korting',
              prompt: 'Een jas kost € 80. Je krijgt 25% korting. Hoeveel euro korting krijg je en hoeveel betaal je daarna?',
              answer: String.raw`De korting is \(25\%\) van € 80: \(0,25 \cdot 80 = 20\). Je krijgt € 20 korting en betaalt \(80 - 20 = 60\) euro. Vlotte controle: je betaalt \(75\%\) van € 80, dus \(0,75 \cdot 80 = 60\) euro.`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Procent, korting en btw',
          slides: [
            {
              layout: 'title', title: 'Procentberekeningen',
              subtitle: 'Een percentage van een getal, korting, btw en terugrekenen.',
            },
            {
              layout: 'predict', title: 'Een prijs met korting',
              question: 'Een fiets kost € 200. Je krijgt 20% korting. Hoeveel betaal je? Hoe helpt de factor 0,8?',
              revealText: 'Je betaalt 100% − 20% = 80% van € 200: 200 · 0,8 = € 160. De factor 0,8 betekent «vermenigvuldig met 80%». Je kunt ook eerst de korting berekenen: 200 · 0,20 = 40 en dan 200 − 40 = 160.',
            },
            {
              layout: 'definition', title: 'Wat betekent procent?',
              term: 'Procent',
              formula: 'p% = p : 100',
              explanation: 'Eén procent (1%) is één honderdste van een geheel: 1% = 1/100 = 0,01. Het percentage van een getal bereken je door het percentage als decimaal getal te schrijven en te vermenigvuldigen.',
              conditions: [
                'p% van een getal g: (p : 100) · g, dus p% · g.',
                'Korting van p%: nieuwe prijs = oude prijs · (1 − p : 100).',
                'Btw van p% erbij: nieuwe prijs = oude prijs · (1 + p : 100).',
                'Hoeveel procent is deel d van geheel g? (d : g) · 100%.',
              ],
              examples: [
                { formula: '15% = 15/100 = 0,15', note: 'een percentage omzetten naar een decimaal getal' },
                { formula: '20% korting → factor 0,8', note: 'want 100% − 20% = 80% = 0,8' },
                { formula: '21% btw erbij → factor 1,21', note: 'want 100% + 21% = 121% = 1,21' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Een percentage van een getal: 15% van 240',
              steps: [
                { formula: String.raw`\(15\% = \frac{15}{100} = 0,15\)`, annotation: 'Zet het percentage om naar een decimaal getal: deel door 100.' },
                { formula: String.raw`\(0,15 \cdot 240 = 36\)`, annotation: 'Vermenigvuldig met het geheel.' },
                { formula: String.raw`\(240 : 100 \cdot 15 = 2,4 \cdot 15 = 36\)`, annotation: 'Of eerst 1% (240 : 100 = 2,4) en dan 15%.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Korting: 20% van € 85',
              steps: [
                { formula: String.raw`\(100\% - 20\% = 80\% = 0,8\)`, annotation: 'Na 20% korting betaal je 80% van de prijs.' },
                { formula: String.raw`\(85 \cdot 0,8 = 68\)`, annotation: 'Vermenigvuldig met de factor 0,8: je betaalt € 68.' },
                { formula: String.raw`\(85 - 0,20 \cdot 85 = 85 - 17 = 68\)`, annotation: 'Controle: eerst de korting (€ 17) en dan aftrekken geeft hetzelfde.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Btw erbij: 21% op € 200',
              steps: [
                { formula: String.raw`\(100\% + 21\% = 121\% = 1,21\)`, annotation: 'Bij btw komt 21% erbij: je betaalt 121% van de prijs.' },
                { formula: String.raw`\(1,21 \cdot 200 = 242\)`, annotation: 'De prijs met btw is € 242.' },
                { formula: String.raw`\(200 + 0,21 \cdot 200 = 200 + 42 = 242\)`, annotation: 'Controle: € 42 btw erbij geeft ook € 242.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Hoeveel procent is 18 van 60?',
              steps: [
                { formula: String.raw`\(\frac{18}{60} = 0,3\)`, annotation: 'Deel het deel door het geheel.' },
                { formula: String.raw`\(0,3 \cdot 100 = 30\)`, annotation: 'Vermenigvuldig met 100 om procent te krijgen.' },
                { formula: String.raw`\(18 : 60 \cdot 100 = 30\)`, annotation: 'Dus 18 is 30% van 60.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Terugrekenen: na 25% korting betaal je € 60',
              steps: [
                { formula: String.raw`\(100\% - 25\% = 75\% = 0,75\)`, annotation: 'Je betaalt 75% van de oorspronkelijke prijs.' },
                { formula: String.raw`\(0,75 \cdot x = 60\)`, annotation: 'De oorspronkelijke prijs x is onbekend.' },
                { formula: String.raw`\(x = 60 : 0,75 = 80\)`, annotation: 'Deel door de factor 0,75: de oorspronkelijke prijs was € 80.' },
                { formula: String.raw`\(80 \cdot 0,75 = 60\)`, annotation: 'Controle: 25% korting op € 80 geeft € 60.' },
              ],
            },
            {
              layout: 'summary', title: 'Vlotte werkwijzen',
              items: [
                'p% van een getal: (p : 100) · getal. Voorbeeld: 15% van 240 = 0,15 · 240 = 36.',
                'Korting van p%: vermenigvuldig met (1 − p : 100). 20% korting → × 0,8; 25% korting → × 0,75.',
                'Btw van p% erbij: vermenigvuldig met (1 + p : 100). 21% btw → × 1,21.',
                'Hoeveel procent is deel van geheel? deel : geheel · 100.',
                'Terugrekenen: oorspronkelijke prijs = nieuwe prijs : factor.',
              ],
              keyTakeaway: 'Kies eerst de juiste factor, vermenigvuldig en controleer met de omgekeerde bewerking.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Reken met procenten',
          heading: 'Werk eerst op papier.',
          prompt: 'Reken elke stap eerst op papier uit. Typ alleen getallen, breuken of een berekening, zonder €-teken, en druk op Controleer.',
          lab: {
            type: 'arithmetic',
            problems: [
              {
                id: 'korting',
                expression: '85 - 0,20 * 85',
                steps: [
                  {
                    prompt: String.raw`Bereken eerst de korting: \(20\%\) van € 85.`,
                    expected: '0,20 * 85',
                    hint: 'Zet 20% om naar 0,20 en vermenigvuldig met 85.',
                    explanation: String.raw`De korting is \(0,20 \cdot 85 = 17\) euro.`,
                  },
                  {
                    prompt: String.raw`Trek de korting af van de oude prijs: \(85 - 17\). Typ de nieuwe prijs in euro.`,
                    expected: '85 - 17',
                    hint: 'Verminder 85 met 17.',
                    explanation: String.raw`Je betaalt \(85 - 17 = 68\) euro. Sneller: \(85 \cdot 0,8 = 68\).`,
                  },
                ],
              },
              {
                id: 'btw',
                expression: '1,21 * 200',
                steps: [
                  {
                    prompt: String.raw`Bereken eerst de btw: \(21\%\) van € 200.`,
                    expected: '0,21 * 200',
                    hint: '21% = 0,21. Vermenigvuldig met 200.',
                    explanation: String.raw`De btw is \(0,21 \cdot 200 = 42\) euro.`,
                  },
                  {
                    prompt: String.raw`Tel de btw bij de prijs: \(200 + 42\). Typ de prijs met btw in euro.`,
                    expected: '200 + 42',
                    hint: '200 + 42 = 242.',
                    explanation: String.raw`De prijs met btw is \(200 + 42 = 242\) euro. Sneller: \(200 \cdot 1,21 = 242\).`,
                  },
                ],
              },
              {
                id: 'percentage',
                expression: '18 / 60 * 100',
                steps: [
                  {
                    prompt: String.raw`Bereken eerst het deel gedeeld door het geheel: \(18 : 60\).`,
                    expected: '18 / 60',
                    hint: 'Deel 18 door 60.',
                    explanation: String.raw`\(18 : 60 = 0,3\).`,
                  },
                  {
                    prompt: 'Zet de verhouding om naar procent: vermenigvuldig met 100. Typ het getal zonder %-teken.',
                    expected: '18 / 60 * 100',
                    hint: '0,3 · 100 = 30.',
                    explanation: String.raw`\(18 : 60 \cdot 100 = 30\). Dus 18 is \(30\%\) van 60.`,
                  },
                ],
              },
              {
                id: 'procent-van-getal',
                expression: '15% * 240',
                steps: [
                  {
                    prompt: String.raw`Zet \(15\%\) om naar een decimaal getal.`,
                    expected: '15%',
                    hint: '15% = 15 : 100.',
                    explanation: String.raw`\(15\% = 0,15\).`,
                  },
                  {
                    prompt: String.raw`Bereken \(15\%\) van 240: \(0,15 \cdot 240\).`,
                    expected: '0,15 * 240',
                    hint: 'Vermenigvuldig 0,15 met 240.',
                    explanation: String.raw`\(0,15 \cdot 240 = 36\). In de rekenmachine mag ook \(15\% \cdot 240 = 36\).`,
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Procenten in context', heading: 'Bereken in je schrift.',
          instructions: [
            String.raw`Bereken \(12\%\) van \(350\).`,
            'Een T-shirt kost € 45. Je krijgt 20% korting. Bereken het kortingsbedrag en de nieuwe prijs.',
            'Een laptop kost € 600 zonder btw. Bereken de prijs met 21% btw.',
            'Hoeveel procent is 24 van 80? Schrijf de uitkomst met een %-teken.',
            'Een klas van 25 leerlingen gaat naar een museum. De toegang kost € 12 per leerling. Voor 8 leerlingen is er 25% korting. Hoeveel betaalt de klas samen?',
            String.raw`Een leerling berekent de prijs na \(15\%\) korting op € 80 als \(80 \cdot 0,15 = 12\). Wat heeft de leerling berekend? Verbeter en geef de juiste nieuwe prijs.`,
          ],
          extraInstructions: [
            'Na 30% korting betaal je € 56. Bereken de oorspronkelijke prijs en controleer je antwoord.',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Bereken de nieuwe prijs',
          prompt: 'Een koelkast kost € 480. In de solden krijg je 15% korting. Hoeveel betaal je?',
          visualization: { type: 'arithmetic', expression: '480 - 0,15 * 480' },
          options: ['€ 72', '€ 408', '€ 432', '€ 552'],
          answerIndex: 1,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
