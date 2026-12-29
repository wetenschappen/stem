// Wiskunde 4e jaar · II-WisS''-d LPD 29 (de grafiek van een tweedegraadsfunctie).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
const model = { p: 2, q: -3, domain: [-3.5, 7.5], range: [-6.5, 2.5] }

export const board = {
  subject: 'Wiskunde',
  title: 'Hoe teken je de grafiek van een tweedegraadsfunctie vanuit het voorschrift?',
  objectives: [
    { prefix: 'Ik kan de top ', verb: 'aflezen', suffix: ' uit de topvorm f(x) = a(x − p)² + q.' },
    { prefix: 'Ik kan de top ', verb: 'berekenen', suffix: ' met p = −b/(2a) en q = f(p).' },
    { prefix: 'Ik kan de parabool ', verb: 'tekenen', suffix: ' met de top, de symmetrieas en een extra punt.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'top-uit-grafiek',
              prompt: String.raw`De grafiek hiernaast hoort bij \(f(x) = (x + 1)^2 + 2\). Lees de top T af en bereken \(f(0)\). Ligt het punt \((0; 3)\) op de grafiek?`,
              visualization: {
                type: 'quadratic-function', a: 1, p: -1, q: 2, domain: [-4, 5], range: [-2, 7],
                description: 'Assenstelsel met gelijke schalen. Een dalparabool met de top aangeduid met T.',
              },
              answer: String.raw`De top is \(T(-1; 2)\): de kwadraatterm \((x + 1)^2 = (x - (-1))^2\) is 0 bij \(x = -1\), en dan is \(f(-1) = 2\). Verder is \(f(0) = (0 + 1)^2 + 2 = 1 + 2 = 3\). Het punt \((0; 3)\) ligt dus op de grafiek.`,
            },
            {
              id: 'top-berekenen',
              prompt: String.raw`Bereken de top van \(f(x) = x^2 - 2x - 3\) met \(p = -\frac{b}{2a}\). Welke waarden vind je voor \(p\) en \(q\)?`,
              answer: String.raw`Hier is \(a = 1\), \(b = -2\) en \(c = -3\). \(p = -\frac{-2}{2 \cdot 1} = 1\). Dan is \(q = f(1) = 1^2 - 2 \cdot 1 - 3 = 1 - 2 - 3 = -4\). De top is \(T(1; -4)\).`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'De grafiek van een tweedegraadsfunctie',
          slides: [
            {
              layout: 'title', title: 'De grafiek van een tweedegraadsfunctie',
              subtitle: 'Van f(x) = a(x − p)² + q naar de top en de parabool, en terug met p = −b/(2a).',
            },
            {
              layout: 'predict', title: 'Waar ligt de top?',
              question: 'Gegeven f(x) = 2(x − 2)² − 3. Voor welke x is de kwadraatterm zo klein mogelijk? Welke y-waarde hoort daarbij?',
              revealText: 'De kwadraatterm (x − 2)² is minimaal 0 bij x = 2. Dan is f(2) = 0 − 3 = −3. De top is T(2; −3).',
            },
            {
              layout: 'definition', title: 'De topvorm',
              term: 'Topvorm f(x) = a(x − p)² + q',
              formula: 'f(x) = a(x − p)² + q',
              explanation: 'In de topvorm lees je de top direct af: T(p; q). De parabool is het beeld van y = x², verschoven en eventueel gespiegeld of uitgerokken.',
              conditions: [
                'De top is T(p; q).',
                'a &gt; 0: dalparabool, de top is het minimum. a &lt; 0: bergparabool, de top is het maximum.',
                'a ≠ 0; bij |a| &gt; 1 is de parabool smaller dan y = x², bij |a| &lt; 1 breder.',
                'De symmetrieas is de verticale rechte x = p.',
              ],
              examples: [
                { formula: 'f(x) = 2(x − 2)² − 3', note: 'top T(2; −3), a = 2: dalparabool, smaller dan y = x²' },
              ],
            },
            {
              layout: 'quadratic-figure', title: 'De parabool van f(x) = 2(x − 2)² − 3',
              figure: {
                ...model, a: 2,
                description: 'Assenstelsel met gelijke schalen. Een dalparabool met top T(2; −3).',
              },
              caption: String.raw`De parabool opent omhoog (\(a = 2 > 0\)) en heeft top \(T(2; -3)\). De symmetrieas is de rechte \(x = 2\).`,
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: van ax² + bx + c naar topvorm',
              steps: [
                { formula: String.raw`\(f(x) = 2x^2 - 8x + 5\)`, annotation: 'Hier is a = 2, b = −8 en c = 5.' },
                { formula: String.raw`\(p = -\frac{b}{2a} = -\frac{-8}{2 \cdot 2} = \frac{8}{4} = 2\)`, annotation: 'De x-coördinaat van de top.' },
                { formula: String.raw`\(q = f(2) = 2 \cdot 2^2 - 8 \cdot 2 + 5 = 8 - 16 + 5 = -3\)`, annotation: 'Vul p in het voorschrift in.' },
                { formula: String.raw`\(f(x) = 2(x - 2)^2 - 3\)`, annotation: 'Topvorm met top T(2; −3). Controle: 2(x − 2)² − 3 = 2x² − 8x + 5.' },
              ],
            },
            {
              layout: 'steps', title: 'Tekenen met top, symmetrie en een extra punt',
              steps: [
                { text: 'Bepaal de top: T(2; −3). Zet dat punt in het assenstelsel.' },
                { text: 'Teken de symmetrieas: de verticale rechte x = 2.' },
                { text: 'Kies een extra x, bijvoorbeeld x = 0: f(0) = 2(−2)² − 3 = 8 − 3 = 5. Het spiegelbeeld is (4; 5), want 0 en 4 liggen even ver van 2.' },
                { text: 'Kies nog een punt: f(1) = 2(−1)² − 3 = −1 en f(3) = 2 · 1² − 3 = −1.' },
                { text: 'Verbind de punten met een vloeiende dalparabool door de top.' },
              ],
            },
            {
              layout: 'quadratic-figure', title: 'Van y = x² naar a = 2',
              figure: {
                ...model, a: 2, reference: 1,
                description: 'Assenstelsel met gelijke schalen. Twee dalparabolen met dezelfde top T(2; −3): de streeplijn heeft a = 1, de volle lijn heeft a = 2.',
              },
              caption: String.raw`Streeplijn: \(y = (x - 2)^2 - 3\) (\(a = 1\)). Volle lijn: \(f(x) = 2(x - 2)^2 - 3\) (\(a = 2\)). Dezelfde top \(T(2; -3)\), maar de volle parabool is smaller: één eenheid naast de top is de stijging tweemaal zo groot.`,
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'Topvorm: f(x) = a(x − p)² + q → top T(p; q) direct aflezen.',
                'Standaardvorm: f(x) = ax² + bx + c → p = −b/(2a) en q = f(p).',
                'a &gt; 0: dalparabool; a &lt; 0: bergparabool. De symmetrieas is x = p.',
                'Gebruik de top, symmetrische punten en een extra punt om de parabool te tekenen.',
              ],
              keyTakeaway: 'Bepaal eerst de top, teken dan symmetrische punten aan weerszijden van de symmetrieas.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Onderzoek de parabool met top T(2; −3)',
          heading: 'Verander a en voorspel wat er gebeurt.',
          prompt: String.raw`Begin met \(f(x) = (x - 2)^2 - 3\). Voorspel eerst wat er gebeurt als a van 1 naar −1 gaat en daarna als a van 1 naar 2 gaat. Test je voorspelling pas daarna met de schuifregelaar en controleer de formule.`,
          lab: {
            type: 'quadratic-function',
            ...model,
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Top, topvorm en schets',
          heading: 'Werk in je schrift.',
          instructions: [
            String.raw`Bepaal de top en de openingsrichting van \(f(x) = (x - 3)^2 + 1\). Schets de parabool met twee extra punten.`,
            String.raw`Zet om naar topvorm en geef de top: \(f(x) = x^2 - 6x + 5\). Controleer met twee symmetrische punten.`,
            String.raw`Zet om naar topvorm en geef de top: \(f(x) = -2x^2 + 4x + 1\). Is de top een maximum of een minimum?`,
            String.raw`Bepaal de top van \(f(x) = 3x^2 + 6x + 1\) en schets de parabool.`,
            String.raw`Een bal wordt opgeworpen. Zijn hoogte in meter na \(t\) seconden is \(h(t) = -5t^2 + 20t + 1\). Wat is de maximale hoogte en na hoeveel seconden bereikt de bal die? Schets de baan.`,
            String.raw`Foutenanalyse: een leerling berekent bij \(f(x) = x^2 + 4x + 1\): \(p = -\frac{b}{2a} = -\frac{4}{2} = -2\) en schrijft: “de top is \(T(-2; -2)\)”. Wat gaat er fout? Verbeter.`,
          ],
          extraInstructions: [
            String.raw`Bepaal de top en het voorschrift in topvorm van \(f(x) = -x^2 + 8x - 12\). Bereken daarna ook de nulwaarden.`,
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Bereken de top',
          prompt: String.raw`Wat is de top van \(f(x) = 2x^2 + 4x - 1\)?`,
          options: [
            String.raw`\(T(-1; -3)\)`,
            String.raw`\(T(1; 5)\)`,
            String.raw`\(T(-1; -1)\)`,
            String.raw`\(T(-1; 5)\)`,
          ],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
