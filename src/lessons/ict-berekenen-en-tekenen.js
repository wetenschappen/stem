// Wiskunde 1e graad A-stroom · I-Wis-a LPD 3 (Berekenen en tekenen met ICT).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe gebruik je ICT om te rekenen en een grafiek te tekenen?',
  objectives: [
    { prefix: 'Ik kan een berekening met de rekenmachine ', verb: 'uitvoeren', suffix: ' en het resultaat met een schatting controleren.' },
    { prefix: 'Ik kan in een spreadsheet een ', verb: 'tabel met een formule maken', suffix: ' en de waarden aflezen.' },
    { prefix: 'Ik kan met GeoGebra of Desmos de ', verb: 'grafiek tekenen', suffix: ' van een eerstegraadsfunctie en aflezen.' },
  ],
  tools: {
    rekenmachine: {
      title: 'Berekenen controleren',
      link: { label: 'GeoGebra rekenmachine', href: 'https://www.geogebra.org/scientific' },
      instruction: 'Typ een berekening in met komma of punt en gebruik haakjes waar nodig.',
    },
    geogebra: {
      title: 'Grafiek tekenen',
      link: { label: 'GeoGebra', href: 'https://www.geogebra.org/graphing' },
      instruction: String.raw`Voer \(y = 2x + 1\) in.`,
    },
    desmos: {
      title: 'Grafiek vergelijken',
      link: { label: 'Desmos', href: 'https://www.desmos.com/calculator' },
      instruction: 'Voer de formule in als y = 2x + 1 en wijzig daarna één getal.',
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
              id: 'rekenmachine',
              prompt: 'Je typt in de rekenmachine 7,2 × 3,5. Schat eerst de uitkomst. Bereken daarna exact. Hoe controleer je of je geen typfout maakte?',
              visualization: { type: 'arithmetic', expression: '7.2 * 3.5' },
              answer: String.raw`Schatting: \(7 \times 3{,}5 = 24{,}5\) of \(7 \times 4 = 28\), dus de uitkomst ligt rond 25. Exact: \(7{,}2 \times 3{,}5 = 25{,}2\). De exacte uitkomst ligt dicht bij de schatting, dus er is vermoedelijk geen typfout. Je kunt ook de deling controleren: \(25{,}2 : 3{,}5 = 7{,}2\).`,
            },
            {
              id: 'spreadsheet',
              prompt: 'Waarom gebruik je voor een tabel met veel x-waarden liever een spreadsheet dan een rekenmachine? Leg uit.',
              answer: 'In een spreadsheet typ je de formule één keer. Als je de formule naar beneden sleept, rekent de spreadsheet alle waarden automatisch uit. Bovendien kun je de tabel direct als grafiek voorstellen en wijzig je een getal meteen overal.',
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Reken, maak een tabel en teken met ICT',
          slides: [
            { layout: 'title', title: 'Berekenen en tekenen met ICT', subtitle: 'Rekenmachine, spreadsheet en GeoGebra: reken, teken en controleer.' },
            {
              layout: 'predict', title: 'Wat gebeurt er in GeoGebra?',
              question: 'Je typt 2x + 1 in het invoervak van GeoGebra. Wat verschijnt er op het tekenvlak?',
              revealText: 'GeoGebra tekent de rechte y = 2x + 1. Het punt (0; 1) ligt op de rechte en bij x = 1 is y = 3.',
            },
            {
              layout: 'steps', title: 'Welk ICT-middel gebruik je waarvoor?',
              steps: [
                { text: 'Rekenmachine: één berekening exact uitvoeren, bijvoorbeeld 1236 : 24.' },
                { text: 'Spreadsheet: een tabel met veel waarden, bijvoorbeeld de formule =2*A2+1, en een grafiek van de tabel.' },
                { text: 'GeoGebra of Desmos: een functie tekenen en aflezen, bijvoorbeeld y = 2x + 1.' },
                { text: 'Controleer altijd: schatting, eenheid en het aantal decimalen.' },
              ],
            },
            {
              layout: 'value-table', title: 'Waardentabel van y = 2x + 1',
              xLabel: 'x', yLabel: 'y = 2x + 1',
              formula: 'y = 2x + 1',
              rows: [
                { x: '−2', y: '−3' },
                { x: '−1', y: '−1' },
                { x: '0', y: '1' },
                { x: '1', y: '3', highlight: true },
                { x: '2', y: '5' },
              ],
              calculation: 'y = 2 · 1 + 1 = 3 bij x = 1.',
            },
            {
              layout: 'equation-solver', title: 'Zo maak je deze tabel in een spreadsheet',
              steps: [
                { formula: String.raw`\(A2 = -2\)`, annotation: 'Typ in cel A2 de eerste x-waarde: −2. Vul daarna −1, 0, 1 en 2 aan.' },
                { formula: String.raw`\(B2 = 2 \cdot A2 + 1\)`, annotation: 'Typ in cel B2 de formule =2*A2+1.' },
                { formula: String.raw`\(B2 = 2 \cdot (-2) + 1 = -3\)`, annotation: 'De spreadsheet berekent −3. Vul de formule naar beneden aan: −3, −1, 1, 3, 5.' },
                { formula: String.raw`\(y = 2x + 1\)`, annotation: 'Selecteer de kolommen A en B en maak een spreidingsdiagram (of typ 2x+1 in GeoGebra).' },
              ],
            },
            {
              layout: 'steps', title: 'Zo lees je de grafiek en de tabel af',
              steps: [
                { text: 'De punten uit de tabel liggen op één rechte: bij elke stap van 1 in x stijgt y met 2.' },
                { text: 'Snijpunt met de y-as: (0; 1), want 2 · 0 + 1 = 1.' },
                { text: 'Nulpunt: 2x + 1 = 0 geeft x = −0,5. De rechte snijdt de x-as tussen x = −1 en x = 0.' },
              ],
            },
            {
              layout: 'predict', title: 'Waarom haakjes bij de rekenmachine?',
              question: 'Je wilt 2,5 + 0,75 vermenigvuldigen met 4. Wat geeft de rekenmachine als je 2,5+0,75*4 typt? En wat moet je typen om 13 te krijgen?',
              revealText: 'Zonder haakjes rekent de rekenmachine eerst 0,75 × 4 = 3 uit: 2,5 + 3 = 5,5. Met haakjes: (2,5+0,75)*4 = 3,25 × 4 = 13.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Voer de berekening uit en controleer', heading: 'Bereken, controleer en typ dan je antwoord.',
          prompt: 'Bereken eerst op papier of met ICT. Typ daarna de exacte berekening of het tussenresultaat. Controleer elk resultaat met een schatting.',
          lab: {
            type: 'arithmetic',
            problems: [
              {
                id: 'vermenigvuldigen',
                expression: '48.7 * 21.2',
                steps: [
                  {
                    prompt: 'Schat eerst: 50 × 20 = 1000. Typ nu de exacte berekening 48,7 × 21,2.',
                    expected: '48.7 * 21.2',
                    hint: 'Reken 487 × 212 = 103 244 en plaats de komma: twee cijfers na de komma.',
                    explanation: '48,7 × 21,2 = 1032,44. De schatting 1000 ligt dicht bij 1032,44.',
                  },
                  {
                    prompt: 'Controleer met afgeronde factoren: bereken 49 × 21.',
                    expected: '49 * 21',
                    hint: '49 × 21 = 50 × 21 − 21 = 1050 − 21.',
                    explanation: '49 × 21 = 1029. 1029 ligt dicht bij 1032,44, dus de exacte uitkomst is aannemelijk.',
                  },
                ],
              },
              {
                id: 'delen',
                expression: '1236 / 24',
                steps: [
                  {
                    prompt: 'Typ de deling: 1236 : 24.',
                    expected: '1236 / 24',
                    hint: '24 × 50 = 1200, dus de uitkomst is iets meer dan 50.',
                    explanation: '1236 : 24 = 51,5.',
                  },
                  {
                    prompt: 'Controleer: vermenigvuldig de uitkomst opnieuw met 24. Bereken 51,5 × 24.',
                    expected: '51.5 * 24',
                    hint: 'Delen en vermenigvuldigen heffen elkaar op.',
                    explanation: '51,5 × 24 = 1236. De deling klopt.',
                  },
                ],
              },
              {
                id: 'haakjes',
                expression: '(2.5 + 0.75) * 4',
                steps: [
                  {
                    prompt: 'Bereken eerst wat tussen de haakjes staat: 2,5 + 0,75.',
                    expected: '2.5 + 0.75',
                    hint: '2,50 + 0,75.',
                    explanation: '2,5 + 0,75 = 3,25.',
                  },
                  {
                    prompt: 'Vermenigvuldig dat resultaat met 4. Typ de volledige berekening met haakjes.',
                    expected: '(2.5 + 0.75) * 4',
                    hint: '3,25 × 4 = 13.',
                    explanation: '3,25 × 4 = 13. Zonder haakjes rekent de rekenmachine eerst 0,75 × 4 uit: 2,5 + 3 = 5,5.',
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Reken en teken met ICT', heading: 'Werk met de rekenmachine, een spreadsheet of GeoGebra.',
          instructions: [
            'Een tafel is 78,6 cm lang en 34,5 cm breed. Bereken de oppervlakte met de rekenmachine: 78,6 × 34,5. Een pak papier heeft 1584 bladen in 36 gelijke pakketten: hoeveel bladen zitten er in één pakket? Controleer beide met een schatting.',
            'Bereken met de rekenmachine: (7,2 − 2,45) × 5 en 7,2 − 2,45 × 5. Vergelijk de uitkomsten en leg uit waarom ze verschillen.',
            'Maak in een spreadsheet een tabel voor y = 3x − 2 met x = −2, −1, 0, 1, 2. Typ in B2 de formule =3*A2-2. Geef de volledige tabel.',
            'Maak bij de tabel van opdracht 3 een spreidingsdiagram. Beschrijf wat je ziet en haal drie punten uit de grafiek die ook in de tabel staan.',
            'Typ in GeoGebra y = −2x + 3. Geef de coördinaten van het snijpunt met de y-as en voor welke x de y-waarde 0 is.',
            'Foutenanalyse: een leerling wil 15 % van 240 berekenen en typt 240 * 15 in de rekenmachine. Hij krijgt 3600 en zegt dat 15 % van 240 gelijk is aan 3600. Wat gaat er fout? Welke invoer is correct?',
          ],
          extraInstructions: [
            'Onderzoek met een spreadsheet of GeoGebra: maak de tabel van y = 2x + 1 voor x = 0, 1, 2, 3, 4, 5, 6 en bereken de som van alle y-waarden. Gebruik de functie SOM. Controleer nadien met een berekening.',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Controleer het resultaat van de rekenmachine',
          prompt: 'Je typt met de rekenmachine 18,4 × 7,5. Welke uitkomst is juist?',
          visualization: { type: 'arithmetic', expression: '18.4 * 7.5' },
          options: ['128,8', '13,8', '138', '1380'],
          answerIndex: 2,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
