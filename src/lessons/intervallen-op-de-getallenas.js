// Wiskunde 3e jaar · geïnspireerd op Nando 3 M2 (intervallen).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
const bound = (lower, upper, includeLower, includeUpper) => ({ lower, upper, includeLower, includeUpper })
const line = (domain, divisions, interval, description) => ({ domain, divisions, marks: [], interval, description })

const recallFigure = line([-2, 2], 2, bound(-3, 3, false, true),
  'Getallenas van −2 tot 2 met twee gelijke stukken per eenheid en een aangeduid interval.')
const boundedFigure = line([-3, 3], 1, bound(-2, 1, false, true),
  'Getallenas van −3 tot 3 met elk streepje één eenheid en een aangeduid begrensd interval.')
const fractionFigure = line([-2, 2], 2, bound(-3, 1, true, false),
  'Getallenas van −2 tot 2 met twee gelijke stukken per eenheid en een aangeduid begrensd interval.')
const halfLineFigure = line([-3, 3], 1, bound(1, null, false, false),
  'Getallenas van −3 tot 3 met elk streepje één eenheid en een aangeduid interval dat naar rechts doorloopt.')
const exitFigure = line([-2, 2], 2, bound(1, 3, true, false),
  'Getallenas van −2 tot 2 met twee gelijke stukken per eenheid en een aangeduid interval.')

export const board = {
  subject: 'Wiskunde',
  title: 'Hoe vertaal je tussen getallenas, interval en ongelijkheid?',
  objectives: [
    { prefix: 'Ik kan de grenzen van een interval ', verb: 'aflezen', suffix: ' op de getallenas, ook bij halve getallen.' },
    { prefix: 'Ik kan een ongelijkheid ', verb: 'vertalen', suffix: ' naar de passende intervalnotatie.' },
    { prefix: 'Ik kan ', verb: 'bepalen', suffix: ' of een grens bij het interval hoort en dat met de juiste haak en het juiste ongelijkheidsteken aangeven.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Lees de getallenas', thinkSeconds: 40,
          questions: [
            {
              id: 'grenzen',
              prompt: 'Lees de twee grenzen af op de getallenas. Welke getallen horen bij de linker- en de rechtergrens?',
              visualization: { type: 'number-line', ...recallFigure },
              answer: String.raw`Elk streepje is \(\frac{1}{2}\) waard, want één eenheid is in twee gelijke stukken verdeeld. De linkergrens staat 3 streepjes links van nul: \(-\frac{3}{2}=-1{,}5\). De rechtergrens staat 3 streepjes rechts van nul: \(\frac{3}{2}=1{,}5\).`,
            },
            {
              id: 'vergelijken',
              prompt: String.raw`Vergelijk \(-\frac{3}{2}\) en \(\frac{1}{2}\). Vul aan met \(<\) of \(>\) en leg je keuze uit.`,
              answer: String.raw`\(-\frac{3}{2}<\frac{1}{2}\). \(-\frac{3}{2}\) ligt links van 0 en \(\frac{1}{2}\) ligt rechts van 0. Op de getallenas ligt het kleinste getal links.`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Van as naar interval en ongelijkheid',
          slides: [
            { layout: 'title', title: 'Intervallen op de getallenas', subtitle: 'Grenzen aflezen, een ongelijkheid schrijven en open of gesloten haken kiezen.' },
            {
              layout: 'predict', title: 'Hoort de grens erbij?',
              question: 'Bij het interval ]−2, 1] is de stip bij −2 open en de stip bij 1 vol. Hoort −2 bij het interval? En 1?',
              revealText: '−2 hoort er niet bij: open stip en het strikte teken &lt; in −2 &lt; x. 1 hoort er wel bij: volle stip en het teken ≤ in x ≤ 1.',
            },
            {
              layout: 'number-line', title: 'Begrensd interval: één grens open, één gesloten',
              figure: boundedFigure,
              caption: String.raw`Bij \(-2\) is de grens open (niet inbegrepen) en bij \(1\) is ze gesloten (inbegrepen). Je schrijft \(]-2, 1]\), of \(-2<x\le 1\). Links staat een open haak, rechts een gesloten haak.`,
            },
            {
              layout: 'number-line', title: 'Halve grenzen bij twee verdelingen per eenheid',
              figure: fractionFigure,
              caption: String.raw`Elk streepje is \(\frac{1}{2}\) waard. De linkergrens staat 3 streepjes links: \(-\frac{3}{2}=-1{,}5\), en hoort erbij. De rechtergrens staat 1 streepje rechts: \(\frac{1}{2}=0{,}5\), en hoort er niet bij. Zo krijg je \([-\frac{3}{2}, \frac{1}{2}[\), of \(-\frac{3}{2}\le x<\frac{1}{2}\).`,
            },
            {
              layout: 'number-line', title: 'Halfrechte: alleen een linkergrens',
              figure: halfLineFigure,
              caption: String.raw`De getallen zijn groter dan \(1\). De grens \(1\) hoort er niet bij (open stip), dus \(x>1\) en \(]1, +\infty[\). Bij \(+\infty\) hoort altijd een open haak.`,
            },
            {
              layout: 'equation-solver', title: 'Van ongelijkheid naar interval',
              steps: [
                { formula: String.raw`\(-2 < x \le 1\)`, annotation: String.raw`\(x\) is groter dan \(-2\) en hoogstens \(1\).` },
                { formula: String.raw`\(-2 < x\)`, annotation: String.raw`Bij \(-2\) staat \(<\): \(-2\) hoort er niet bij.` },
                { formula: String.raw`\(x \le 1\)`, annotation: String.raw`Bij \(1\) staat \(\le\): \(1\) hoort erbij.` },
                { formula: String.raw`\(]-2, 1]\)`, annotation: 'Links een open haak, rechts een gesloten haak.' },
              ],
            },
            {
              layout: 'steps', title: 'Zo vertaal je heen en terug',
              steps: [
                { text: 'Lees de grenzen op de as af. Bij een breuk deel je het aantal streepjes door het aantal verdelingen per eenheid.' },
                { text: 'Grens inbegrepen? Gebruik ≤ of ≥ en een gesloten haak: [ links en ] rechts.' },
                { text: 'Grens niet inbegrepen? Gebruik &lt; of &gt; en een open haak: ] links en [ rechts.' },
                { text: 'Halfrechte: x &gt; 1 hoort bij ]1, +∞[; x ≤ 4 hoort bij ]−∞, 4]. Bij −∞ en +∞ staat altijd een open haak.' },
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
          id: 'lab', kind: 'lab', title: 'Kies het juiste interval',
          heading: 'Bepaal eerst het interval op papier.',
          prompt: String.raw`Noteer eerst op papier het interval met Vlaamse haken, bijvoorbeeld \(]-2, 1]\), en kies dan. De as tekent je keuze; met Controleer zie je of ze juist is.`,
          lab: {
            type: 'intervals',
            tasks: [
              {
                prompt: String.raw`Welk interval hoort bij de ongelijkheid \(-1 < x \le 2\)?`,
                domain: [-3, 3],
                divisions: 1,
                choices: [
                  bound(-1, 2, true, true),
                  bound(-1, 2, false, false),
                  bound(-1, 2, false, true),
                  bound(-1, 2, true, false),
                ],
                answerIndex: 2,
                hint: String.raw`Kijk naar het teken naast elk getal: \(<\) geeft een open grens, \(\le\) geeft een gesloten grens.`,
                explanation: String.raw`\(-1 < x \le 2\): bij \(-1\) staat \(<\), dus \(-1\) hoort er niet bij: open haak links. Bij \(2\) staat \(\le\), dus \(2\) hoort erbij: gesloten haak rechts. Het interval is \(]-1, 2]\).`,
              },
              {
                prompt: String.raw`Welk interval hoort bij de ongelijkheid \(x \le -\frac{3}{2}\)?`,
                domain: [-2, 2],
                divisions: 2,
                choices: [
                  bound(null, -3, false, false),
                  bound(null, -3, false, true),
                  bound(-3, null, true, false),
                  bound(null, 3, false, true),
                ],
                answerIndex: 1,
                hint: String.raw`Bij \(x \le -\frac{3}{2}\) is er geen linkergrens. De grens \(-\frac{3}{2}\) zelf hoort er wel bij.`,
                explanation: String.raw`\(x \le -\frac{3}{2}\): alle getallen kleiner dan of gelijk aan \(-\frac{3}{2}\). Er is geen linkergrens; bij \(-\infty\) hoort altijd een open haak. De grens hoort erbij (\(\le\)): \(]-\infty, -\frac{3}{2}]\). Bij 2 verdelingen per eenheid staat de grens 3 streepjes links: \(-1{,}5\).`,
              },
              {
                prompt: String.raw`Welk interval hoort bij de ongelijkheid \(-\frac{1}{2} < x \le \frac{3}{2}\)?`,
                domain: [-2, 2],
                divisions: 2,
                choices: [
                  bound(-1, 3, true, false),
                  bound(-1, 3, false, false),
                  bound(1, 3, false, true),
                  bound(-1, 3, false, true),
                ],
                answerIndex: 3,
                hint: String.raw`Bij 2 verdelingen per eenheid is elk streepje \(\frac{1}{2}\) waard. De linkergrens ligt 1 streepje links van nul, de rechtergrens 3 streepjes rechts.`,
                explanation: String.raw`Bij 2 verdelingen per eenheid is elk streepje \(\frac{1}{2}\) waard. Links: 1 streepje links, dus \(-\frac{1}{2}\), open (\(<\)). Rechts: 3 streepjes rechts, dus \(\frac{3}{2}\), gesloten (\(\le\)). Het interval is \(]-\frac{1}{2}, \frac{3}{2}]\).`,
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Vertaal en pas toe', heading: 'Werk in je schrift.',
          instructions: [
            String.raw`Schrijf het interval bij elke ongelijkheid en schets het op een getallenas: \(-3 < x \le 2\); \(x \ge -\frac{1}{2}\); \(x < 3\).`,
            String.raw`Schrijf de ongelijkheid bij elk interval: \([-2, 1[\); \(]-\infty, \frac{3}{2}]\); \(]-1, 4]\).`,
            String.raw`Hoort \(-2\) bij \([-2, 1[\)? Hoort \(1\) bij \([-2, 1[\)? Hoort \(\frac{3}{2}\) bij \(]-\infty, \frac{3}{2}]\)? Verklaar telkens met de haak en met \(<\) of \(\le\).`,
            'De temperatuur T in een koelruimte moet minstens 2 °C en minder dan 6 °C zijn. Schrijf de ongelijkheid en het interval.',
            'Een pakket mag maximaal 25 kg wegen. Schrijf de massa m in kg als ongelijkheid en als interval.',
            String.raw`Een leerling schrijft bij \(x \ge 1\): \(]-\infty, 1]\). Wat gaat er fout? Verbeter en teken het juiste interval.`,
          ],
          extraInstructions: [
            String.raw`Op een getallenas met 4 verdelingen per eenheid staan de grenzen op 5 streepjes links en 3 streepjes rechts van nul. De linkergrens hoort er niet bij, de rechtergrens wel. Welk interval hoort daarbij? Schrijf de grenzen als exacte breuken en de oplossing als ongelijkheid.`,
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Lees het interval af',
          prompt: 'Welk interval is aangeduid op de getallenas?',
          visualization: { type: 'number-line', ...exitFigure },
          options: [
            String.raw`\(]\frac{1}{2}, \frac{3}{2}[\)`,
            String.raw`\([\frac{1}{2}, \frac{3}{2}]\)`,
            String.raw`\([\frac{1}{2}, \frac{3}{2}[\)`,
            String.raw`\(]\frac{1}{2}, \frac{3}{2}]\)`,
          ],
          answerIndex: 2,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
