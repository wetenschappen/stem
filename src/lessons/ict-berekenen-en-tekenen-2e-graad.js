// Wiskunde 3e jaar · II-WisS''-d LPD 3 (berekenen en tekenen met ICT).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe gebruik je ICT om te berekenen en te tekenen?',
  objectives: [
    { prefix: 'Ik kan met een spreadsheet een tabel met functiewaarden ', verb: 'berekenen', suffix: '.' },
    { prefix: 'Ik kan met GeoGebra of Desmos de grafiek van een functie ', verb: 'tekenen en controleren', suffix: '.' },
    { prefix: 'Ik kan een ICT-resultaat ', verb: 'controleren', suffix: ' met een eigen berekening.' },
  ],
  tools: {
    rekenmachine: {
      title: 'Berekenen controleren',
      link: { label: 'GeoGebra rekenmachine', href: 'https://www.geogebra.org/scientific' },
      instruction: 'Typ een berekening in en gebruik haakjes rond negatieve getallen.',
    },
    geogebra: {
      title: 'Grafiek tekenen',
      link: { label: 'GeoGebra', href: 'https://www.geogebra.org/graphing' },
      instruction: String.raw`Voer \(f(x)=2x+1\) in.`,
    },
    desmos: {
      title: 'Grafiek vergelijken',
      link: { label: 'Desmos', href: 'https://www.desmos.com/calculator' },
      instruction: String.raw`Voer \(f(x)=2x+1\) en \(g(x)=x^2-2x\) in onder elkaar.`,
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
              id: 'functiewaarde',
              prompt: String.raw`Voor \(f(x)=2x+1\): bereken \(f(3)\) en \(f(-1)\). Welke getallen vul je in de formule in?`,
              visualization: { type: 'arithmetic', expression: '2 * 3 + 1' },
              answer: String.raw`Je vervangt x door 3 en door (−1). \(f(3)=2\cdot 3+1=7\) en \(f(-1)=2\cdot(-1)+1=-2+1=-1\).`,
            },
            {
              id: 'spreadsheet',
              prompt: String.raw`Je wilt in een spreadsheet een tabel maken voor \(f(x)=x^2-2x\). Welke twee kolommen heb je nodig? Welke formule typ je in de tweede kolom als de x-waarde in cel A2 staat?`,
              answer: 'Je hebt een kolom met de x-waarden (in kolom A) en een kolom met de functiewaarden f(x) (in kolom B) nodig. In cel B2 typ je de formule =A2^2-2*A2. Daarna kopieer je de formule naar de cellen eronder zodat elke x-waarde automatisch meegerekend wordt.',
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Berekenen en tekenen met ICT',
          slides: [
            {
              layout: 'title', title: 'Berekenen en tekenen met ICT',
              subtitle: 'Rekenmachine, spreadsheet en GeoGebra of Desmos.',
            },
            {
              layout: 'predict', title: 'Een formule in een spreadsheet',
              question: 'Je typt in cel B2 de formule =2*A2+1 en cel A2 bevat het getal 3. Wat verschijnt er in B2? Wat verandert er als A2 het getal 5 wordt?',
              revealText: 'B2 toont 7, want 2 · 3 + 1 = 7. Bij A2 = 5 toont B2 de waarde 11, want de formule verwijst naar de cel A2 en rekent automatisch opnieuw. Zo maak je in één keer een volledige tabel.',
            },
            {
              layout: 'steps', title: 'Drie hulpmiddelen en hun taak',
              steps: [
                { text: 'Rekenmachine (GeoGebra wetenschappelijk): één berekening uitvoeren en een uitkomst snel controleren.' },
                { text: 'Spreadsheet: een tabel met veel x-waarden en bijbehorende functiewaarden berekenen met één formule. Je vult de formule één keer in en sleept ze naar beneden.' },
                { text: 'GeoGebra of Desmos: de grafiek van een functie tekenen, de snijpunten met de assen aflezen en je tabel controleren.' },
              ],
            },
            {
              layout: 'value-table', title: 'Tabel bij f(x) = 2x + 1',
              formula: 'f(x) = 2x + 1',
              xLabel: 'x', yLabel: 'f(x)',
              rows: [
                { x: '−2', y: '−3' },
                { x: '−1', y: '−1' },
                { x: '0', y: '1' },
                { x: '1', y: '3' },
                { x: '2', y: '5', highlight: true },
              ],
              calculation: 'f(2) = 2 · 2 + 1 = 5',
              note: 'In een spreadsheet typ je in B2 de formule =2*A2+1 en sleep je de formule naar beneden.',
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: f(x) = 2x + 1',
              steps: [
                { formula: String.raw`\(f(x)=2x+1\)`, annotation: 'Kies enkele x-waarden voor de tabel.' },
                { formula: String.raw`\(f(-2)=2\cdot(-2)+1=-3\)`, annotation: 'Vul x = −2 in; denk aan de haakjes.' },
                { formula: String.raw`\(f(0)=2\cdot 0+1=1\)`, annotation: 'Het snijpunt met de y-as is (0; 1).' },
                { formula: String.raw`\(f(2)=2\cdot 2+1=5\)`, annotation: 'De punten (−2; −3), (0; 1) en (2; 5) liggen op één rechte.' },
              ],
            },
            {
              layout: 'steps', title: 'Zo werk je met de spreadsheet en met GeoGebra',
              steps: [
                { text: 'Spreadsheet: zet de x-waarden in kolom A. Typ in B2 de formule met =, bijvoorbeeld =2*A2+1, en kopieer ze naar beneden. Controleer de eerste cel met de hand.' },
                { text: 'GeoGebra of Desmos: typ f(x)=2x+1 en druk op Enter. Kijk waar de rechte de y-as snijdt en controleer met je tabel.' },
                { text: 'Controleer de tabel: hoort bij x = 0 de waarde 1? Klopt de richting van de rechte met de helling 2? Bij elke stap van 1 in x stijgt f(x) met 2.' },
                { text: 'Lees snijpunten af en bevestig ze met een berekening: f(x) = 0 geeft 2x + 1 = 0, dus x = −1/2.' },
              ],
            },
            {
              layout: 'steps', title: 'Wat controleer je altijd?',
              steps: [
                { text: 'Reken minstens één tabelwaarde met de hand na en vergelijk met het scherm.' },
                { text: 'Controleer de snijpunten met de assen: f(0) is het snijpunt met de y-as; f(x) = 0 geeft het snijpunt met de x-as.' },
                { text: 'Controleer de eenheid en de afronding. Een rekenmachine toont soms veel decimalen; rond pas op het einde af.' },
              ],
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'De rekenmachine rekent snel, maar je controleert het resultaat met een schatting of een handberekening.',
                'In een spreadsheet verwijst een formule naar cellen (=2*A2+1), zodat de tabel automatisch opnieuw rekent.',
                'In GeoGebra of Desmos teken je de grafiek en lees je snijpunten en tabelwaarden af.',
              ],
              keyTakeaway: 'Gebruik ICT om te berekenen en te tekenen, en controleer altijd met een eigen berekening.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Bereken de functiewaarden',
          heading: 'Bereken eerst op papier, controleer daarna eventueel met ICT.',
          prompt: String.raw`Typ na elke stap de uitkomst zonder eenheid. De controle vergelijkt de exacte waarde.`,
          lab: {
            type: 'arithmetic',
            problems: [
              {
                id: 'functiewaarde-kwadratisch',
                expression: '3^2 - 2 * 3',
                steps: [
                  {
                    prompt: String.raw`Voor \(f(x)=x^2-2x\) bereken je \(f(3)\). Bereken eerst \(x^2=3^2\).`,
                    expected: '3^2',
                    hint: 'Vervang x door 3.',
                    explanation: String.raw`\(3^2=9\).`,
                  },
                  {
                    prompt: String.raw`Bereken nu \(2x=2\cdot 3\).`,
                    expected: '2 * 3',
                    hint: 'Vermenigvuldig 2 met 3.',
                    explanation: String.raw`\(2\cdot 3=6\).`,
                  },
                  {
                    prompt: String.raw`Bereken \(f(3)=3^2-2\cdot 3\).`,
                    expected: '3^2 - 2 * 3',
                    hint: 'Trek 6 af van 9.',
                    explanation: String.raw`\(f(3)=9-6=3\). In de spreadsheet zou je =A2^2-2*A2 zien.`,
                  },
                ],
              },
              {
                id: 'functiewaarde-lineair-negatief',
                expression: '2 * (-2) + 1',
                steps: [
                  {
                    prompt: String.raw`Voor \(f(x)=2x+1\) bereken je \(f(-2)\). Bereken eerst \(2x=2\cdot(-2)\).`,
                    expected: '2 * (-2)',
                    hint: 'Zet −2 tussen haakjes.',
                    explanation: String.raw`\(2\cdot(-2)=-4\).`,
                  },
                  {
                    prompt: String.raw`Bereken \(f(-2)=2\cdot(-2)+1\).`,
                    expected: '2 * (-2) + 1',
                    hint: '−4 + 1.',
                    explanation: String.raw`\(f(-2)=-4+1=-3\).`,
                  },
                ],
              },
              {
                id: 'tabelwaarde',
                expression: '3 * 2 - 4',
                steps: [
                  {
                    prompt: String.raw`Een tabel met \(x=2\) en \(f(x)=3x-4\). Bereken eerst \(3x=3\cdot 2\).`,
                    expected: '3 * 2',
                    hint: 'Vermenigvuldig 3 met 2.',
                    explanation: String.raw`\(3\cdot 2=6\).`,
                  },
                  {
                    prompt: String.raw`Bereken \(f(2)=3\cdot 2-4\).`,
                    expected: '3 * 2 - 4',
                    hint: 'Trek 4 af van 6.',
                    explanation: String.raw`\(f(2)=6-4=2\).`,
                  },
                ],
              },
              {
                id: 'percentage',
                expression: '12,5% * 240',
                steps: [
                  {
                    prompt: String.raw`Bereken 1% van 240: \(240:100\).`,
                    expected: '240 / 100',
                    hint: 'Procent betekent per honderd.',
                    explanation: String.raw`\(240:100=2{,}4\), dus 1% is 2,4.`,
                  },
                  {
                    prompt: String.raw`Bereken 12,5% van 240: \(12{,}5\%\cdot 240\).`,
                    expected: '12,5% * 240',
                    hint: 'Vermenigvuldig 12,5 met 2,4.',
                    explanation: String.raw`\(12{,}5\cdot 2{,}4=30\). In een spreadsheet typ je =12,5%*240.`,
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Bereken, teken en controleer met ICT',
          heading: 'Werk in je schrift. Gebruik een spreadsheet en GeoGebra of Desmos waar dat gevraagd wordt en controleer steeds met een berekening.',
          instructions: [
            String.raw`ICT: maak in een spreadsheet een tabel voor \(f(x)=x^2-4\) voor \(x=-3,-2,-1,0,1,2,3\). Welke formule typ je? Geef de volledige tabel en controleer twee waarden met de hand.`,
            String.raw`ICT: teken in GeoGebra of Desmos de grafiek van \(f(x)=-x+4\). Bereken met de hand de snijpunten met de assen en controleer ze op de grafiek.`,
            String.raw`ICT: maak in een spreadsheet een tabel voor \(g(x)=3x-5\) voor \(x=0,1,2,3,4\). Lees af voor welke \(x\) je \(g(x)=7\) krijgt en controleer met een vergelijking.`,
            String.raw`Een winkel geeft 7,5% korting op een bestelling van € 1250. Bereken de korting met de rekenmachine en controleer met de hand.`,
            String.raw`ICT: teken in GeoGebra of Desmos \(f(x)=x^2\) en \(g(x)=x+2\) in hetzelfde venster. Lees de snijpunten af en controleer beide coördinaten met de formules.`,
            String.raw`Foutenanalyse: een leerling typt in een spreadsheet =2^A2+1 in plaats van =2*A2+1. Bij A2 = 3 toont het werkblad 9 in plaats van 7. Leg uit wat er fout is. Welke waarde toont het werkblad bij A2 = 4?`,
          ],
          extraInstructions: [
            String.raw`ICT: maak in een spreadsheet een tabel voor de oppervlakte van een rechthoek met omtrek \(20\ \text{cm}\). Voor \(l=1,2,\ldots,9\) is \(b=10-l\) en \(A=l\cdot b\). Bereken A voor elke lengte en zoek de grootste oppervlakte.`,
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Lees de spreadsheet af',
          prompt: 'In een spreadsheet staat in cel A2 het getal 3 en in cel B2 de formule =A2^2+2*A2-5. Welke waarde toont B2?',
          visualization: { type: 'arithmetic', expression: '3^2 + 2 * 3 - 5' },
          options: [String.raw`\(10\)`, String.raw`\(4\)`, String.raw`\(20\)`, String.raw`\(-2\)`],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
