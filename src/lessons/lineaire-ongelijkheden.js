// Wiskunde 3e jaar · geïnspireerd op Nando 3 M8 (ongelijkheden).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
const bound = (lower, upper, includeLower, includeUpper) => ({ lower, upper, includeLower, includeUpper })
const line = (domain, divisions, interval, description) => ({ domain, divisions, marks: [], interval, description })

const recallFigure = line([-2, 2], 2, bound(null, 1, false, true),
  'Getallenas van −2 tot 2 met twee gelijke stukken per eenheid en een aangeduid interval dat naar links doorloopt.')
const firstFigure = line([-1, 5], 1, bound(null, 4, false, true),
  'Getallenas van −1 tot 5 met elk streepje één eenheid en een aangeduid interval dat naar links doorloopt.')
const secondFigure = line([-3, 2], 2, bound(-3, null, false, false),
  'Getallenas van −3 tot 2 met twee gelijke stukken per eenheid en een aangeduid interval dat naar rechts doorloopt.')
const exitFigure = line([-2, 2], 2, bound(-1, null, true, false),
  'Getallenas van −2 tot 2 met twee gelijke stukken per eenheid. Het aangeduide interval begint bij −1/2 (inbegrepen) en loopt naar rechts door.')

export const board = {
  subject: 'Wiskunde',
  title: 'Hoe los je een lineaire ongelijkheid op en schrijf je de oplossing als interval?',
  objectives: [
    { prefix: 'Ik kan een lineaire ongelijkheid ', verb: 'oplossen', suffix: ' met dezelfde bewerkingen op beide leden.' },
    { prefix: 'Ik kan het ongelijkheidsteken ', verb: 'omkeren', suffix: ' als ik door een negatief getal deel.' },
    { prefix: 'Ik kan de oplossing ', verb: 'controleren', suffix: ' met de grens en een testgetal en als interval schrijven.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'vergelijking',
              prompt: String.raw`Los op: \(-2x + 5 = 11\).`,
              answer: String.raw`Trek 5 af van beide leden: \(-2x=6\). Deel beide leden door \(-2\): \(x=-3\). Controle: \(-2\cdot(-3)+5=6+5=11\).`,
            },
            {
              id: 'interval',
              prompt: 'Welk interval is aangeduid? Schrijf ook de bijbehorende ongelijkheid.',
              visualization: { type: 'number-line', ...recallFigure },
              answer: String.raw`Het interval is \(]-\infty, \frac{1}{2}]\), of \(x \le \frac{1}{2}\). Bij 2 verdelingen per eenheid is 1 streepje rechts van nul \(\frac{1}{2}\). De grens is gesloten, dus \(\frac{1}{2}\) hoort erbij.`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Los op en keer het teken om',
          slides: [
            { layout: 'title', title: 'Lineaire ongelijkheden', subtitle: 'Los op, draai het teken om bij negatief delen en schrijf de oplossing als interval.' },
            {
              layout: 'predict', title: 'Delen door een negatief getal',
              question: 'Klopt deze stap? Uit 8 &gt; 4 volgt −4 &gt; −2.',
              revealText: 'Nee. 8 : (−2) = −4 en 4 : (−2) = −2, maar −4 &lt; −2. Delen door een negatief getal keert het ongelijkheidsteken om.',
            },
            {
              layout: 'equation-solver', title: 'Voorbeeld 1: positieve coëfficiënt',
              steps: [
                { formula: String.raw`\(2x - 3 \le 5\)`, annotation: 'Tel 3 op bij beide leden.' },
                { formula: String.raw`\(2x \le 8\)`, annotation: 'Deel beide leden door 2.' },
                { formula: String.raw`\(x \le 4\)`, annotation: String.raw`2 is positief, dus het teken \(\le\) blijft.` },
                { formula: String.raw`\(]-\infty, 4]\)`, annotation: 'De oplossing als interval: de grens 4 hoort erbij.' },
              ],
            },
            {
              layout: 'number-line', title: 'Voorbeeld 1 op de getallenas',
              figure: firstFigure,
              caption: String.raw`De oplossing van voorbeeld 1 is \(x\le 4\), het interval \(]-\infty, 4]\). De grens \(4\) is inbegrepen. Controle: vul \(x=4\) in: \(2\cdot4-3=5\), en \(5\le 5\) klopt. Testgetal \(x=0\): \(2\cdot0-3=-3\le 5\) klopt.`,
            },
            {
              layout: 'equation-solver', title: 'Voorbeeld 2: delen door een negatief getal',
              steps: [
                { formula: String.raw`\(-2x + 1 < 4\)`, annotation: 'Trek 1 af van beide leden.' },
                { formula: String.raw`\(-2x < 3\)`, annotation: 'Deel beide leden door −2.' },
                { formula: String.raw`\(x > -\frac{3}{2}\)`, annotation: String.raw`−2 is negatief: \(<\) keert om naar \(>\).` },
                { formula: String.raw`\(]-\frac{3}{2}, +\infty[\)`, annotation: String.raw`De grens \(-\frac{3}{2}\) hoort er niet bij: open haak links.` },
              ],
            },
            {
              layout: 'number-line', title: 'Voorbeeld 2 op de getallenas',
              figure: secondFigure,
              caption: String.raw`De grens op 3 streepjes links is \(-\frac{3}{2}=-1{,}5\) (2 verdelingen per eenheid). De oplossing \(x>-\frac{3}{2}\) geeft \(]-\frac{3}{2}, +\infty[\). Controle: \(x=-\frac{3}{2}\) geeft \(4<4\), onwaar; testgetal \(x=0\) geeft \(1<4\), waar.`,
            },
            {
              layout: 'steps', title: 'Controleer met de grens en een testgetal',
              steps: [
                { text: 'Los de ongelijkheid op zoals een vergelijking, maar neem het ongelijkheidsteken mee.' },
                { text: 'Deel of vermenigvuldig je door een negatief getal? Keer dan het teken om. Uit −2x &lt; 3 wordt x &gt; −3/2.' },
                { text: 'Controleer de grens: vul de grenswaarde in. Bij ≤ of ≥ hoort de grens erbij; bij &lt; of &gt; niet.' },
                { text: 'Kies een testgetal in de oplossing en vul het in de beginongelijkheid in. Schrijf de oplossing als interval, met Vlaamse haken: ]a, b] of [a, +∞[.' },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Los op en kies het interval',
          heading: 'Los eerst op papier op.',
          prompt: String.raw`Los eerst op papier op, controleer de grens en een testgetal, schrijf de oplossing als interval en kies dan. De as tekent je keuze; met Controleer zie je of ze juist is.`,
          lab: {
            type: 'intervals',
            tasks: [
              {
                prompt: String.raw`Los op: \(2x + 1 \le 5\). Welk interval is de oplossing?`,
                domain: [-2, 4],
                divisions: 1,
                choices: [
                  bound(null, 2, false, false),
                  bound(null, 2, false, true),
                  bound(2, null, true, false),
                  bound(null, 3, false, true),
                ],
                answerIndex: 1,
                hint: String.raw`Trek eerst 1 af van beide leden en deel daarna door 2. Bij \(\le\) hoort de grens erbij.`,
                explanation: String.raw`\(2x+1\le 5\) → \(2x\le 4\) → \(x\le 2\), dus \(]-\infty, 2]\). Controle: \(x=2\) geeft \(5\le 5\) (waar); \(x=0\) geeft \(1\le 5\) (waar); \(x=3\) geeft \(7\le 5\) (onwaar).`,
              },
              {
                prompt: String.raw`Los op: \(-3x + 4 < 1\). Welk interval is de oplossing?`,
                domain: [-2, 4],
                divisions: 1,
                choices: [
                  bound(1, null, true, false),
                  bound(null, 1, false, false),
                  bound(1, null, false, false),
                  bound(null, 1, false, true),
                ],
                answerIndex: 2,
                hint: 'Je deelt door −3. Keer het teken om en kijk of 1 erbij hoort bij <.',
                explanation: String.raw`\(-3x+4<1\) → \(-3x<-3\). Delen door \(-3\) keert het teken om: \(x>1\), dus \(]1, +\infty[\). Controle: \(x=1\) geeft \(1<1\) (onwaar); \(x=2\) geeft \(-2<1\) (waar).`,
              },
              {
                prompt: String.raw`Los op: \(-2x + 3 \ge 0\). Welk interval is de oplossing?`,
                domain: [-2, 2],
                divisions: 2,
                choices: [
                  bound(null, -3, false, true),
                  bound(null, 3, false, false),
                  bound(3, null, true, false),
                  bound(null, 3, false, true),
                ],
                answerIndex: 3,
                hint: String.raw`Bij 2 verdelingen per eenheid is 3 streepjes \(\frac{3}{2}\). Let op het teken bij ≥ na het delen door −2.`,
                explanation: String.raw`\(-2x+3\ge 0\) → \(-2x\ge -3\). Delen door \(-2\) keert het teken om: \(x\le \frac{3}{2}\), dus \(]-\infty, \frac{3}{2}]\). De grens is gesloten. Controle: \(x=\frac{3}{2}\) geeft \(0\ge 0\) (waar); \(x=2\) geeft \(-1\ge 0\) (onwaar).`,
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Los op en controleer', heading: 'Los de ongelijkheden in je schrift op.',
          instructions: [
            String.raw`Los op en schrijf de oplossing als interval: \(2x - 5 \le 3\).`,
            String.raw`Los op en schrijf de oplossing als interval: \(-4x + 1 > 9\).`,
            String.raw`Los op en schrijf de oplossing als interval: \(5 - 2x \ge 2\).`,
            String.raw`Los op en schrijf de oplossing als interval: \(3x + 1 < 3\).`,
            'Een tank bevat 12 liter water. Elke minuut stroomt er 2 liter uit. Je wilt dat er minstens 2 liter overblijft. Stel een ongelijkheid op voor de tijd t in minuten, los op en schrijf de oplossing als interval. Hoeveel minuten kun je hoogstens wachten?',
            String.raw`Een leerling schrijft bij \(-3x > 6\): \(x > -2\). Is dat juist? Verbeter, controleer met de grens \(-2\) en een testgetal.`,
          ],
          extraInstructions: [
            String.raw`Los op: \(-4x - 1 < 5\). Schrijf de oplossing als interval en controleer met de grens en twee testgetallen, één links en één rechts van de grens.`,
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Welke ongelijkheid past bij het interval?',
          prompt: 'Welke ongelijkheid heeft als oplossing het interval op de getallenas?',
          visualization: { type: 'number-line', ...exitFigure },
          options: [
            String.raw`\(-4x + 1 \ge 3\)`,
            String.raw`\(4x + 1 \le 3\)`,
            String.raw`\(-4x + 1 \le 3\)`,
            String.raw`\(-4x + 1 < 3\)`,
          ],
          answerIndex: 2,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
