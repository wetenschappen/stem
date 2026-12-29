// Wiskunde 4e jaar · II-WisS''-d LPD 32+ (tweedegraadsvergelijkingen en -ongelijkheden grafisch oplossen).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
const bound = (lower, upper, includeLower, includeUpper) => ({ lower, upper, includeLower, includeUpper })

export const board = {
  subject: 'Wiskunde',
  title: 'Hoe los je een tweedegraadsvergelijking of -ongelijkheid grafisch op?',
  objectives: [
    { prefix: 'Ik kan de nulwaarden van een tweedegraadsfunctie ', verb: 'aflezen', suffix: ' als de snijpunten van de parabool met de x-as.' },
    { prefix: 'Ik kan op de parabool ', verb: 'zien', suffix: ' waarvoor f(x) ≤ 0, f(x) < 0, f(x) ≥ 0 of f(x) > 0.' },
    { prefix: 'Ik kan de oplossing ', verb: 'noteren', suffix: ' als interval met de juiste open of gesloten haken.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'nulwaarden-grafiek',
              prompt: String.raw`De grafiek hiernaast hoort bij \(f(x) = x^2 - 4\). Waar snijdt de parabool de x-as? Voor welke x is \(f(x) < 0\)?`,
              visualization: {
                type: 'quadratic-function', a: 1, p: 0, q: -4, domain: [-5, 5], range: [-7, 3],
                description: 'Assenstelsel met gelijke schalen. Een dalparabool met de top aangeduid met T. De parabool snijdt de x-as in twee punten.',
              },
              answer: String.raw`\(f(x) = 0\) geeft \(x^2 - 4 = 0\), dus \(x^2 = 4\) en \(x = 2\) of \(x = -2\). De snijpunten met de x-as zijn \((2; 0)\) en \((-2; 0)\). Tussen die waarden ligt de parabool onder de x-as: \(f(x) < 0\) voor \(-2 < x < 2\), dus het interval \(]-2, 2[\).`,
            },
            {
              id: 'vergelijking',
              prompt: String.raw`Los op: \(x^2 = 9\). Welke getallen zijn oplossingen? Hoeveel oplossingen heeft de vergelijking?`,
              answer: String.raw`\(x = 3\) en \(x = -3\), want \(3^2 = 9\) en \((-3)^2 = 9\). De vergelijking heeft twee oplossingen.`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Grafisch oplossen',
          slides: [
            {
              layout: 'title', title: 'Tweedegraadsvergelijkingen en -ongelijkheden grafisch',
              subtitle: 'Nulwaarden aflezen en het teken van f(x) zien aan de ligging van de parabool ten opzichte van de x-as.',
            },
            {
              layout: 'predict', title: 'Waar ligt de parabool onder de x-as?',
              question: 'Bekijk f(x) = (x − 1)² − 4. De nulwaarden zijn x = −1 en x = 3. Voor welke x ligt de parabool onder de x-as? Hoe schrijf je dat als interval?',
              revealText: 'De parabool is een dalparabool met top T(1; −4), onder de x-as. Het deel onder de x-as ligt tussen de nulwaarden: −1 &lt; x &lt; 3, dus het interval ]−1, 3[.',
            },
            {
              layout: 'quadratic-figure', title: 'De parabool van f(x) = x² − 2x − 3',
              figure: {
                a: 1, p: 1, q: -4, domain: [-4, 6], range: [-7, 3],
                description: 'Assenstelsel met gelijke schalen. Een dalparabool met top T(1; −4). De parabool snijdt de x-as in twee punten.',
              },
              caption: String.raw`De nulwaarden van \(f(x) = x^2 - 2x - 3\) zijn \(x = -1\) en \(x = 3\): dat zijn de snijpunten met de x-as. De top is \(T(1; -4)\).`,
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: nulwaarden en tekens',
              steps: [
                { formula: String.raw`\(x^2 - 2x - 3 = 0\)`, annotation: 'Snijpunten met de x-as: stel f(x) = 0.' },
                { formula: String.raw`\((x - 3)(x + 1) = 0\)`, annotation: 'Ontbind: 3 · (−1) = −3 en 3 + (−1) = 2.' },
                { formula: String.raw`\(x = 3 \text{ of } x = -1\)`, annotation: 'De nulwaarden: (−1; 0) en (3; 0).' },
                { formula: String.raw`\(f(0) = -3 < 0\)`, annotation: 'Bij x = 0 ligt de parabool onder de x-as.' },
              ],
            },
            {
              layout: 'comparison', title: 'Waar is f(x) negatief of positief?',
              left: {
                title: 'f(x) ≤ 0',
                content: 'De parabool ligt op of onder de x-as. Dat is tussen de nulwaarden, inclusief de nulwaarden: −1 ≤ x ≤ 3, dus het interval [−1, 3].',
                example: 'f(0) = −3 ≤ 0',
              },
              right: {
                title: 'f(x) > 0',
                content: 'De parabool ligt strikt boven de x-as. Dat zijn de twee buitenste delen: x &lt; −1 of x &gt; 3, dus ]−∞, −1[ ∪ ]3, +∞[.',
                example: 'f(4) = 5 > 0',
              },
            },
            {
              layout: 'steps', title: 'Stappenplan bij een tweedegraadsongelijkheid',
              steps: [
                { text: 'Teken of schets de parabool van f(x) = ax² + bx + c met de top, de nulwaarden en het teken van a.' },
                { text: 'Lees de nulwaarden af: dat zijn de snijpunten met de x-as.' },
                { text: 'Kijk waar de parabool onder de x-as ligt (f(x) &lt; 0) of boven de x-as (f(x) &gt; 0).' },
                { text: 'Bij ≤ of ≥ horen de nulwaarden erbij (gesloten haken); bij &lt; of &gt; niet (open haken).' },
                { text: 'Noteer de oplossing als interval(len) en controleer met een testgetal.' },
              ],
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'f(x) = 0: de nulwaarden zijn de snijpunten van de parabool met de x-as.',
                'f(x) &lt; 0: de parabool ligt onder de x-as; f(x) &gt; 0: de parabool ligt boven de x-as.',
                'Bij a &gt; 0 ligt de parabool onder de x-as tussen de nulwaarden; bij a &lt; 0 erbuiten.',
                'Bij ≤ en ≥ gebruik je gesloten haken, bij &lt; en &gt; open haken.',
              ],
              keyTakeaway: 'Lees de oplossing af op de grafiek en controleer met een testgetal tussen en buiten de nulwaarden.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Lees de oplossing af en kies het interval',
          heading: 'Schets eerst de parabool op papier.',
          prompt: String.raw`Schets eerst de parabool op papier, lees af waar ze onder of boven de x-as ligt en kies dan het juiste interval. Met Controleer zie je of je keuze juist is.`,
          lab: {
            type: 'intervals',
            tasks: [
              {
                prompt: String.raw`Welk interval stelt de oplossing voor van \(x^2 - 2x - 3 \le 0\)?`,
                domain: [-2, 4],
                divisions: 1,
                choices: [
                  bound(-1, 3, true, true),
                  bound(-1, 3, false, false),
                  bound(null, -1, false, true),
                  bound(3, null, true, false),
                ],
                answerIndex: 0,
                hint: String.raw`Ontbind: \(x^2 - 2x - 3 = (x - 3)(x + 1)\). De parabool opent naar boven en ligt onder de x-as tussen de nulwaarden.`,
                explanation: String.raw`\(x^2 - 2x - 3 = (x - 3)(x + 1)\), dus de nulwaarden zijn \(x = -1\) en \(x = 3\). Omdat \(a = 1 > 0\), ligt de parabool tussen de nulwaarden onder de x-as. Bij \(\le 0\) horen de nulwaarden erbij: \([-1, 3]\). Controle: \(x = 0\) geeft \(-3 \le 0\) (waar); \(x = 4\) geeft \(5 \le 0\) (onwaar).`,
              },
              {
                prompt: String.raw`Welk interval stelt de oplossing voor van \(x^2 - 6x + 5 < 0\)?`,
                domain: [0, 6],
                divisions: 1,
                choices: [
                  bound(1, 5, true, true),
                  bound(1, 5, false, false),
                  bound(null, 1, false, false),
                  bound(5, null, false, false),
                ],
                answerIndex: 1,
                hint: String.raw`Ontbind: \(x^2 - 6x + 5 = (x - 1)(x - 5)\). Bij \(< 0\) horen de nulwaarden er niet bij.`,
                explanation: String.raw`\((x - 1)(x - 5) = 0\) geeft \(x = 1\) en \(x = 5\). De parabool opent naar boven (\(a = 1 > 0\)) en ligt onder de x-as tussen 1 en 5. Omdat de ongelijkheid strikt is (\(<\)), horen 1 en 5 er niet bij: \(]1, 5[\). Controle: \(x = 3\) geeft \(-4 < 0\) (waar); \(x = 1\) geeft \(0 < 0\) (onwaar).`,
              },
              {
                prompt: String.raw`Welk interval stelt de oplossing voor van \(-x^2 + 4x - 3 \ge 0\)?`,
                domain: [-2, 4],
                divisions: 1,
                choices: [
                  bound(1, 3, true, true),
                  bound(1, 3, false, false),
                  bound(null, 1, false, true),
                  bound(3, null, true, false),
                ],
                answerIndex: 0,
                hint: 'Vermenigvuldig beide leden met −1 (het teken keert om) of onthoud: a = −1 < 0 is een bergparabool. De nulwaarden zijn 1 en 3.',
                explanation: String.raw`\(-x^2 + 4x - 3 = 0\) is hetzelfde als \(x^2 - 4x + 3 = 0\), dus \((x - 1)(x - 3) = 0\): de nulwaarden zijn 1 en 3. Omdat \(a = -1 < 0\), is de parabool een bergparabool en ligt ze tussen de nulwaarden boven de x-as. Bij \(\ge 0\) horen de nulwaarden erbij: \([1, 3]\). Controle: \(x = 2\) geeft \(1 \ge 0\) (waar); \(x = 0\) geeft \(-3 \ge 0\) (onwaar).`,
              },
              {
                prompt: String.raw`Welk interval stelt de oplossing voor van \(-x^2 + 2x + 3 > 0\)?`,
                domain: [-2, 4],
                divisions: 1,
                choices: [
                  bound(-1, 3, true, true),
                  bound(-1, 3, false, false),
                  bound(1, 3, true, true),
                  bound(3, null, false, false),
                ],
                answerIndex: 1,
                hint: String.raw`Los \(-x^2 + 2x + 3 = 0\) op door met −1 te vermenigvuldigen: \(x^2 - 2x - 3 = 0\). Let op: \(a < 0\) en de ongelijkheid is strikt.`,
                explanation: String.raw`\(-x^2 + 2x + 3 = 0\) is hetzelfde als \(x^2 - 2x - 3 = 0\), dus \((x - 3)(x + 1) = 0\): de nulwaarden zijn −1 en 3. De parabool is een bergparabool (\(a = -1 < 0\)) en ligt boven de x-as tussen de nulwaarden. Omdat de ongelijkheid strikt is (\(>\)), horen −1 en 3 er niet bij: \(]-1, 3[\). Controle: \(x = 0\) geeft \(3 > 0\) (waar); \(x = 3\) geeft \(0 > 0\) (onwaar).`,
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Los grafisch op',
          heading: 'Teken of schets de parabool in je schrift.',
          instructions: [
            String.raw`Teken de parabool van \(f(x) = x^2 - 4\) en los grafisch op: \(f(x) = 0\) en \(f(x) < 0\). Schrijf de oplossing als interval.`,
            String.raw`Teken de parabool van \(g(x) = x^2 - 4x + 3\) en los grafisch op: \(g(x) = 0\) en \(g(x) \le 0\). Schrijf de oplossing als interval.`,
            String.raw`Teken de parabool van \(h(x) = -x^2 + 2x + 8\) en los grafisch op: \(h(x) = 0\) en \(h(x) > 0\). Schrijf de oplossing als interval.`,
            String.raw`Teken de parabool van \(k(x) = x^2 + 2x + 1\) en los grafisch op: \(k(x) = 0\) en \(k(x) < 0\). Hoeveel oplossingen heeft \(k(x) < 0\)?`,
            String.raw`Een rechthoekige tuin heeft lengte \(x\) en breedte \(12 - x\). De oppervlakte is \(A(x) = x(12 - x) = -x^2 + 12x\). Voor welke \(x\) is de oppervlakte groter dan 27 m²? Teken de parabool en schrijf de oplossing als interval.`,
            String.raw`Foutenanalyse: een leerling lost grafisch op: \(-x^2 + 6x - 8 < 0\). De parabool snijdt de x-as in \(x = 2\) en \(x = 4\) en is een bergparabool. Hij schrijft: “oplossing: ]2, 4[”. Wat gaat er fout? Geef de juiste oplossing.`,
          ],
          extraInstructions: [
            String.raw`Los grafisch op: \(x^2 - 5x + 6 \ge 0\). Schrijf de oplossing als vereniging van twee intervallen en controleer met een testgetal.`,
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Lees de oplossing af',
          prompt: String.raw`De grafiek hiernaast hoort bij \(f(x) = -x^2 - 2x + 3\). Voor welke \(x\) is \(f(x) \ge 0\)?`,
          visualization: {
            type: 'quadratic-function', a: -1, p: -1, q: 4, domain: [-5, 5], range: [-2, 8],
            description: 'Assenstelsel met gelijke schalen. Een bergparabool met top T. De parabool snijdt de x-as in twee punten.',
          },
          options: [
            String.raw`\([-3, 1]\)`,
            String.raw`\(]-3, 1[\)`,
            String.raw`\(]-\infty, -3] \cup [1, +\infty[\)`,
            String.raw`\([-1, 3]\)`,
          ],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
