// Wiskunde 4e jaar · II-WisS''-d LPD 34 (tweedegraadsongelijkheden).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
const bound = (lower, upper, includeLower, includeUpper) => ({ lower, upper, includeLower, includeUpper })

export const board = {
  subject: 'Wiskunde',
  title: 'Hoe los je een tweedegraadsongelijkheid algebraïsch op?',
  objectives: [
    { prefix: 'Ik kan de bijbehorende tweedegraadsvergelijking ', verb: 'oplossen', suffix: ' door te ontbinden of met de discriminant.' },
    { prefix: 'Ik kan een tekentabel ', verb: 'opstellen', suffix: ' en de tekens koppelen aan het teken van a.' },
    { prefix: 'Ik kan de oplossingsverzameling ', verb: 'noteren', suffix: ' als intervallen en controleren met een testgetal.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'nulwaarden-en-teken',
              prompt: String.raw`De grafiek hiernaast hoort bij \(f(x) = x^2 - 4x + 3\). Waar snijdt de parabool de x-as? Voor welke \(x\) is \(f(x) > 0\)?`,
              visualization: {
                type: 'quadratic-function', a: 1, p: 2, q: -1, domain: [-1, 5], range: [-4, 2],
                description: 'Assenstelsel met gelijke schalen. Een dalparabool met de top aangeduid met T. De parabool snijdt de x-as in twee punten.',
              },
              answer: String.raw`\(f(x) = 0\) geeft \(x^2 - 4x + 3 = 0\), dus \((x - 1)(x - 3) = 0\). De snijpunten met de x-as zijn \((1; 0)\) en \((3; 0)\). Omdat \(a = 1 > 0\) opent de parabool naar boven; ze ligt boven de x-as buiten de nulwaarden: \(x < 1\) of \(x > 3\).`,
            },
            {
              id: 'vergelijking',
              prompt: String.raw`Los op: \(x^2 - 5x + 6 = 0\). Welke oplossingen vind je?`,
              answer: String.raw`Ontbind: \((x - 2)(x - 3) = 0\), want \(2 \cdot 3 = 6\) en \(2 + 3 = 5\). Dus \(x = 2\) of \(x = 3\). Controle met de discriminant: \(D = (-5)^2 - 4 \cdot 1 \cdot 6 = 25 - 24 = 1 = 1^2\).`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Tweedegraadsongelijkheden oplossen',
          slides: [
            {
              layout: 'title', title: 'Tweedegraadsongelijkheden',
              subtitle: 'Vergelijking oplossen, tekentabel opstellen en de oplossing als intervallen noteren.',
            },
            {
              layout: 'predict', title: 'Waar is de parabool negatief?',
              question: 'Bij f(x) = x² − 7x + 10 is a = 1 en de nulwaarden zijn 2 en 5. Ligt de parabool tussen de nulwaarden boven of onder de x-as? Wat betekent dat voor f(x) &lt; 0?',
              revealText: 'Omdat a = 1 &gt; 0 opent de parabool naar boven. Tussen de nulwaarden ligt ze onder de x-as: voor 2 &lt; x &lt; 5 is f(x) &lt; 0.',
            },
            {
              layout: 'definition', title: 'Wat is een tweedegraadsongelijkheid?',
              term: 'Tweedegraadsongelijkheid',
              formula: 'ax² + bx + c ≤ 0, met a ≠ 0',
              explanation: 'Een ongelijkheid waarin de onbekende x in een kwadraat voorkomt. Je lost ze algebraïsch op door eerst de bijbehorende vergelijking f(x) = 0 op te lossen en daarna de tekens van f(x) te bepalen.',
              conditions: [
                'Breng alle termen naar één lid, zodat je ax² + bx + c ≤ 0 (of &lt;, ≥, &gt;) krijgt.',
                'Los de bijbehorende vergelijking f(x) = 0 op: nulwaarden of geen reële oplossing.',
                'Stel de tekentabel op: let op het teken van a en op de nulwaarden.',
                'Lees af waar het gevraagde teken optreedt en let op ≤ / ≥ (grenzen inbegrepen) tegenover &lt; / &gt; (grenzen niet inbegrepen).',
              ],
              examples: [
                { formula: 'x² − 7x + 10 ≤ 0', note: 'nulwaarden 2 en 5; a = 1 > 0; oplossing [2, 5]' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: x² − 7x + 10 ≤ 0',
              steps: [
                { formula: String.raw`\(x^2 - 7x + 10 = 0\)`, annotation: 'Los eerst de bijbehorende vergelijking op.' },
                { formula: String.raw`\((x - 2)(x - 5) = 0\)`, annotation: 'Zoek twee getallen met som −7 en product 10: −2 en −5.' },
                { formula: String.raw`\(x = 2 \text{ of } x = 5\)`, annotation: 'De nulwaarden zijn 2 en 5 (ook: D = (−7)² − 4 · 1 · 10 = 49 − 40 = 9).' },
                { formula: String.raw`\(f(3) = 9 - 21 + 10 = -2 < 0\)`, annotation: 'Tussen de nulwaarden is f(x) negatief.' },
              ],
            },
            {
              layout: 'value-table', title: 'Tekentabel van f(x) = x² − 7x + 10',
              formula: 'f(x) = x² − 7x + 10',
              xLabel: 'x',
              yLabel: 'f(x)',
              rows: [
                { x: 'x &lt; 2', y: '+' },
                { x: 'x = 2', y: '0' },
                { x: '2 &lt; x &lt; 5', y: '−', highlight: true },
                { x: 'x = 5', y: '0' },
                { x: 'x &gt; 5', y: '+' },
              ],
              calculation: 'Testwaarden: f(0) = 10 > 0; f(3) = 9 − 21 + 10 = −2 < 0; f(6) = 36 − 42 + 10 = 4 > 0',
              note: 'a = 1 &gt; 0: buiten de nulwaarden is f(x) positief, tussen de nulwaarden negatief. Voor f(x) ≤ 0 lees je af: 2 ≤ x ≤ 5, dus [2, 5].',
            },
            {
              layout: 'steps', title: 'Tekens bij a &gt; 0 en a &lt; 0',
              steps: [
                { text: 'a &gt; 0 (dalparabool): + buiten de nulwaarden, − tussen de nulwaarden: + 0 − 0 +.' },
                { text: 'a &lt; 0 (bergparabool): − buiten de nulwaarden, + tussen de nulwaarden: − 0 + 0 −.' },
                { text: 'Twee verschillende nulwaarden: het teken wisselt bij elke nulwaarde.' },
                { text: 'D = 0: één nulwaarde, de parabool raakt de x-as. D &lt; 0: geen nulwaarden, het teken blijft het teken van a.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Tweede voorbeeld: −x² + x + 6 ≥ 0',
              steps: [
                { formula: String.raw`\(-x^2 + x + 6 \ge 0\)`, annotation: 'a = −1 < 0: bergparabool.' },
                { formula: String.raw`\(x^2 - x - 6 \le 0\)`, annotation: 'Vermenigvuldig beide leden met −1: het teken keert om.' },
                { formula: String.raw`\((x - 3)(x + 2) \le 0\)`, annotation: 'De nulwaarden zijn −2 en 3.' },
                { formula: String.raw`\([-2, 3]\)`, annotation: 'Tussen de nulwaarden, inclusief: de oplossing is [−2, 3].' },
              ],
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'Los eerst f(x) = 0 op: nulwaarden of “geen reële oplossing”.',
                'Tekentabel: a &gt; 0 geeft + 0 − 0 +; a &lt; 0 geeft − 0 + 0 −.',
                '≤ 0: de negatieve streken én de nulwaarden; &lt; 0: alleen de negatieve streken.',
                'Noteer de oplossingsverzameling als intervallen en controleer met een testgetal.',
              ],
              keyTakeaway: 'Eerst nulwaarden, dan de tekens van a, dan aflezen welke streken bij het ongelijkheidsteken horen.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Los algebraïsch op en kies het interval',
          heading: 'Bepaal eerst de nulwaarden en de tekens.',
          prompt: String.raw`Los eerst op papier op: nulwaarden, tekens en het gevraagde interval. Kies dan het juiste interval en controleer met Controleer.`,
          lab: {
            type: 'intervals',
            tasks: [
              {
                prompt: String.raw`Los op: \(x^2 - 7x + 10 \le 0\). Welk interval is de oplossing?`,
                domain: [0, 6],
                divisions: 1,
                choices: [
                  bound(2, 5, true, true),
                  bound(2, 5, false, false),
                  bound(null, 2, false, true),
                  bound(5, null, true, false),
                ],
                answerIndex: 0,
                hint: String.raw`Ontbind: \(x^2 - 7x + 10 = (x - 2)(x - 5)\). \(a = 1 > 0\): de parabool ligt tussen de nulwaarden onder de x-as. Bij \(\le\) horen de nulwaarden erbij.`,
                explanation: String.raw`\((x - 2)(x - 5) = 0\) geeft de nulwaarden \(x = 2\) en \(x = 5\). Omdat \(a = 1 > 0\), is de parabool negatief tussen de nulwaarden en positief erbuiten. Bij \(\le 0\) horen 2 en 5 erbij: \([2, 5]\). Controle: \(x = 3\) geeft \(-2 \le 0\) (waar); \(x = 0\) geeft \(10 \le 0\) (onwaar).`,
              },
              {
                prompt: String.raw`Los op: \(x^2 - 7x + 10 < 0\). Welk interval is de oplossing?`,
                domain: [0, 6],
                divisions: 1,
                choices: [
                  bound(2, 5, true, true),
                  bound(2, 5, false, false),
                  bound(null, 2, false, false),
                  bound(5, null, false, false),
                ],
                answerIndex: 1,
                hint: String.raw`Dezelfde nulwaarden 2 en 5 als hiervoor, maar nu is de ongelijkheid strikt: \(<\) dus open haken.`,
                explanation: String.raw`De nulwaarden zijn 2 en 5 en \(a = 1 > 0\), dus de parabool ligt tussen de nulwaarden onder de x-as. Omdat de ongelijkheid strikt is, horen 2 en 5 er niet bij: \(]2, 5[\). Controle: \(x = 3\) geeft \(-2 < 0\) (waar); \(x = 2\) geeft \(0 < 0\) (onwaar).`,
              },
              {
                prompt: String.raw`Los op: \(-x^2 + x + 2 \ge 0\). Welk interval is de oplossing?`,
                domain: [-2, 3],
                divisions: 1,
                choices: [
                  bound(-1, 2, true, true),
                  bound(-1, 2, false, false),
                  bound(null, -1, false, true),
                  bound(2, null, true, false),
                ],
                answerIndex: 0,
                hint: 'Vermenigvuldig met −1: x² − x − 2 ≤ 0. Ontbind in (x − 2)(x + 1).',
                explanation: String.raw`\(-x^2 + x + 2 \ge 0\) is hetzelfde als \(x^2 - x - 2 \le 0\) (vermenigvuldig met −1 en keer het teken om). Dan is \((x - 2)(x + 1) \le 0\): de nulwaarden zijn −1 en 2. Met \(a = 1 > 0\) ligt de parabool van \(x^2 - x - 2\) onder de x-as tussen de nulwaarden, inclusief: \([-1, 2]\). Controle: \(x = 0\) geeft \(2 \ge 0\) (waar); \(x = 3\) geeft \(-4 \ge 0\) (onwaar).`,
              },
              {
                prompt: String.raw`Los op: \(x^2 - 4 < 0\). Welk interval is de oplossing?`,
                domain: [-3, 3],
                divisions: 1,
                choices: [
                  bound(-2, 2, true, true),
                  bound(-2, 2, false, false),
                  bound(null, -2, false, false),
                  bound(2, null, false, false),
                ],
                answerIndex: 1,
                hint: 'Ontbind als verschil van twee kwadraten: x² − 4 = (x − 2)(x + 2). Bij < 0 zijn de nulwaarden niet inbegrepen.',
                explanation: String.raw`\(x^2 - 4 = (x - 2)(x + 2)\), dus de nulwaarden zijn −2 en 2. Omdat \(a = 1 > 0\), ligt de parabool onder de x-as tussen de nulwaarden. Bij de strikte ongelijkheid \(<\) horen −2 en 2 er niet bij: \(]-2, 2[\). Controle: \(x = 0\) geeft \(-4 < 0\) (waar); \(x = 2\) geeft \(0 < 0\) (onwaar); \(x = 3\) geeft \(5 < 0\) (onwaar).`,
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Los de ongelijkheden op',
          heading: 'Los algebraïsch op in je schrift.',
          instructions: [
            String.raw`Los op: \(x^2 - 6x + 8 \le 0\).`,
            String.raw`Los op: \(x^2 - 2x - 3 > 0\).`,
            String.raw`Los op: \(-x^2 + 4x - 3 \le 0\).`,
            String.raw`Los op: \(2x^2 + x - 6 \ge 0\).`,
            String.raw`Een handelaar verkoopt een product aan prijs \(x\) euro. Zijn winst in euro is \(w(x) = -x^2 + 10x - 16\). Voor welke verkoopprijs is de winst minstens € 8? Noteer als interval.`,
            String.raw`Foutenanalyse: een leerling lost \(x^2 - 4x + 3 > 0\) op en schrijft: “nulwaarden 1 en 3, dus oplossing ]1, 3[”. Wat gaat er fout? Verbeter.`,
          ],
          extraInstructions: [
            String.raw`Los op: \(x^2 + 2x + 5 > 0\). Verklaar met de discriminant.`,
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Welke oplossingsverzameling is juist?',
          prompt: String.raw`Los op in \(\mathbb{R}\): \(x^2 - 3x - 4 > 0\). Welke oplossingsverzameling is juist?`,
          options: [
            String.raw`\(]-\infty, -1[ \cup ]4, +\infty[\)`,
            String.raw`\(]-1, 4[\)`,
            String.raw`\([-1, 4]\)`,
            String.raw`\(]-\infty, -1] \cup [4, +\infty[\)`,
          ],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
