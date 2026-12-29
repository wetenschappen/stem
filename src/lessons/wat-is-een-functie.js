// Wiskunde 4e jaar · II-WisS''-d LPD 21 (wat is een functie?).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Wat is een functie en hoe herken je ze in tabel, grafiek, voorschrift en verwoording?',
  objectives: [
    { prefix: 'Ik kan ', verb: 'uitleggen', suffix: ' wat een functie is: bij elke invoer hoort precies één uitvoer.' },
    { prefix: 'Ik kan bij een functie ', verb: 'schakelen', suffix: ' tussen verwoording, tabel, grafiek en voorschrift.' },
    { prefix: 'Ik kan ', verb: 'controleren', suffix: ' of een tabel of verband een functie is door een invoer met twee verschillende uitvoerwaarden op te sporen.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'functiewaarde',
              prompt: String.raw`De grafiek hiernaast hoort bij \(f(x) = 2x - 1\). Bereken \(f(2)\). Ligt het punt \((2; 3)\) op de grafiek? Leg uit.`,
              visualization: { type: 'linear-function', a: 2, b: -1, domain: [-2, 3], range: [-4, 4] },
              answer: String.raw`\(f(2) = 2 \cdot 2 - 1 = 4 - 1 = 3\). Het punt \((2; 3)\) ligt dus op de grafiek: bij de invoer \(x = 2\) hoort de uitvoer \(y = 3\). De rechte door \((0; -1)\) met richtingscoëfficiënt 2 gaat inderdaad door \((2; 3)\).`,
            },
            {
              id: 'automaat',
              prompt: 'Een automaat vermenigvuldigt elk getal met 3 en trekt er daarna 2 af. Welke uitvoer geeft de automaat voor de invoer 5? Welke invoer hoort bij de uitvoer 10?',
              answer: String.raw`Voor de invoer 5: \(3 \cdot 5 - 2 = 15 - 2 = 13\). Bij de uitvoer 10: \(3x - 2 = 10\), dus \(3x = 12\) en \(x = 4\). Controle: \(3 \cdot 4 - 2 = 10\).`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Wat is een functie?',
          slides: [
            {
              layout: 'title', title: 'Wat is een functie?',
              subtitle: 'Van invoer naar precies één uitvoer, in verwoording, tabel, grafiek en voorschrift.',
            },
            {
              layout: 'predict', title: 'Is deze tabel een functie?',
              question: 'Een tabel geeft: x = 1 → y = 4; x = 2 → y = 5; x = 1 → y = 6. Stelt deze tabel een functie y = f(x) voor? Leg uit.',
              revealText: 'Nee. De invoer 1 heeft twee verschillende uitvoerwaarden: 4 en 6. Bij een functie hoort bij elke invoer precies één uitvoer.',
            },
            {
              layout: 'definition', title: 'Wat is een functie?',
              term: 'Functie',
              formula: 'y = f(x)',
              explanation: 'Een functie koppelt aan elke invoer x uit het domein precies één uitvoer y = f(x). De invoer heet de onafhankelijke variabele, de uitvoer de afhankelijke variabele.',
              conditions: [
                'Bij elke invoer x hoort precies één uitvoer f(x).',
                'Twee verschillende invoeren mogen dezelfde uitvoer hebben.',
                'Eén invoer mag nooit twee verschillende uitvoerwaarden hebben.',
                'De grafiek slaagt de verticale test: elke verticale rechte snijdt de grafiek hoogstens één keer.',
              ],
              examples: [
                { formula: 'f(x) = 2x + 1', note: 'f(3) = 2 · 3 + 1 = 7' },
                { formula: 'x² + y² = 25', note: 'bij x = 3 is y = 4 of y = −4: geen functie y = f(x)' },
              ],
            },
            {
              layout: 'linear-function', title: 'De grafiek van f(x) = 2x + 1',
              figure: { a: 2, b: 1, domain: [-4, 4], range: [-6, 6] },
              caption: String.raw`Bij de invoer \(x = 1\) hoort de uitvoer \(f(1) = 3\): het punt \((1; 3)\) ligt op de rechte.`,
              observations: [
                String.raw`De rechte snijdt de y-as in \((0; 1)\): \(f(0) = 1\).`,
                String.raw`De nulwaarde is \(x = -\frac{1}{2}\): \(2x + 1 = 0\) geeft \(2x = -1\).`,
                String.raw`Elke verticale rechte snijdt de grafiek hoogstens één keer: dit is de grafiek van een functie.`,
              ],
            },
            {
              layout: 'value-table', title: 'Tabel van functiewaarden bij f(x) = 2x + 1',
              formula: 'f(x) = 2x + 1',
              rows: [
                { x: '−2', y: '−3' },
                { x: '−1', y: '−1' },
                { x: '0', y: '1' },
                { x: '1', y: '3', highlight: true },
                { x: '2', y: '5' },
              ],
              calculation: 'f(1) = 2 · 1 + 1 = 3',
              note: 'Bij x = 1 hoort precies één y-waarde: 3. Twee verschillende x-waarden mogen wel dezelfde y-waarde hebben.',
            },
            {
              layout: 'equation-solver', title: 'Zo bereken je f(2)',
              steps: [
                { formula: String.raw`\(f(x) = 2x + 1\)`, annotation: String.raw`Het voorschrift met invoer \(x\).` },
                { formula: String.raw`\(f(2) = 2 \cdot 2 + 1\)`, annotation: String.raw`Vervang \(x\) door 2.` },
                { formula: String.raw`\(f(2) = 4 + 1 = 5\)`, annotation: 'Vermenigvuldig eerst, tel daarna op.' },
                { formula: String.raw`\((2; 5)\)`, annotation: 'Het punt op de grafiek: invoer 2, uitvoer 5.' },
              ],
            },
            {
              layout: 'steps', title: 'Vier representaties van dezelfde functie',
              steps: [
                { text: 'Verwoording: verdubbel de invoer en tel er 1 bij.' },
                { text: 'Tabel: x = −2, −1, 0, 1, 2 geeft y = −3, −1, 1, 3, 5.' },
                { text: 'Grafiek: de rechte door (0; 1) en (1; 3), met richtingscoëfficiënt 2.' },
                { text: 'Voorschrift: f(x) = 2x + 1.' },
              ],
            },
            {
              layout: 'comparison', title: 'Wel een functie of geen functie?',
              left: {
                title: 'Wel een functie',
                content: 'Bij elke invoer hoort precies één uitvoer. In de tabel x = −1 → y = 1; x = 0 → y = 0; x = 1 → y = 1 heeft elke x één y. Dat de uitvoer 1 twee keer voorkomt, mag.',
                example: 'x = 0 → y = 0 en alleen 0',
              },
              right: {
                title: 'Geen functie',
                content: 'Bij één invoer horen twee verschillende uitvoerwaarden. Bij de cirkel x² + y² = 25 hoort bij x = 3 zowel y = 4 als y = −4, want 3² + 4² = 25 en 3² + (−4)² = 25.',
                example: 'x² + y² = 25: x = 3 geeft y = 4 of y = −4',
              },
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'Een functie geeft bij elke invoer precies één uitvoer: y = f(x).',
                'Invoer x is de onafhankelijke variabele; uitvoer y is de afhankelijke variabele.',
                'Verwoording, tabel, grafiek en voorschrift beschrijven dezelfde functie op verschillende manieren.',
                'Een tabel is geen functie als dezelfde x twee verschillende y-waarden heeft; een grafiek is geen functie als een verticale rechte ze meer dan één keer snijdt.',
              ],
              keyTakeaway: 'Controleer telkens: heeft elke invoer precies één uitvoer?',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Onderzoek f(x) = 2x + 1',
          heading: 'Verander a en b en vergelijk de tabel met het voorschrift.',
          prompt: String.raw`Begin met \(f(x) = 2x + 1\). Ga naar het tabblad Tabel en kies \(x = -2, -1, 0, 1\) en \(2\): noteer de y-waarden. Verander daarna b van 1 naar 3: wat verandert er in de tabel en in de grafiek? Verander tenslotte a van 2 naar 0: wat gebeurt er?`,
          lab: {
            type: 'linear-function',
            a: 2,
            b: 1,
            aMin: -4,
            aMax: 4,
            bMin: -6,
            bMax: 6,
            step: 0.5,
            domain: [-4, 4],
            range: [-5, 5],
            tableValues: [-2, -1, 0, 1, 2],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Schakel tussen de vier representaties',
          heading: 'Werk in je schrift.',
          instructions: [
            String.raw`Van tabel naar voorschrift: \(x = 0 \to y = 2\), \(x = 1 \to y = 5\), \(x = 2 \to y = 8\) en \(x = 3 \to y = 11\). Stel het voorschrift \(f(x) = ax + b\) op en leg uit hoe je \(a\) en \(b\) vindt.`,
            String.raw`Van verwoording naar tabel: een fietsverhuur vraagt € 4 basiskost en € 1,50 per uur. Schrijf het voorschrift \(f(x)\) met \(x\) het aantal uren. Vul de tabel in voor \(x = 0, 1, 2\) en \(4\) en bereken de kost voor 3 uur.`,
            String.raw`Hoort deze tabel bij een functie? \(x = 1 \to y = 3\); \(x = 2 \to y = 5\); \(x = 1 \to y = 7\). Leg uit. Verander één x-waarde zodat de tabel wel een functie wordt en geef het bijbehorende voorschrift.`,
            String.raw`Een vierkant heeft zijde \(x\) en oppervlakte \(A(x) = x^2\). Vul de tabel in voor \(x = 1, 2, 3, 4\). Is \(A\) een functie van \(x\)? Waarom wel of niet?`,
            String.raw`Gegeven \(f(x) = -3x + 7\). Bereken \(f(0)\), \(f(2)\) en de nulwaarde. Controleer of \(f(1) = 4\).`,
            String.raw`Foutenanalyse: een leerling ziet de tabel \(x = -1 \to y = 3\), \(x = 0 \to y = 5\), \(x = 1 \to y = 3\) en zegt: “Dit is geen functie, want de y-waarde 3 komt twee keer voor.” Wat gaat er fout? Verbeter.`,
          ],
          extraInstructions: [
            String.raw`De cirkel heeft vergelijking \(x^2 + y^2 = 25\). Toon met \(x = 0\), \(x = 3\) en \(x = 5\) aan dat \(y\) geen functie van \(x\) is. Geef telkens alle y-waarden.`,
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Herken de functie',
          prompt: 'Welke tabel stelt een functie y = f(x) voor?',
          options: [
            'x = 1 → y = 4; x = 2 → y = 5; x = 1 → y = 6',
            'x = 1 → y = 4; x = 2 → y = 4; x = 3 → y = 4',
            'x = 0 → y = 0; x = 0 → y = 2; x = 2 → y = 4',
            'x = 3 → y = 1; x = 4 → y = 2; x = 4 → y = 5',
          ],
          answerIndex: 1,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
