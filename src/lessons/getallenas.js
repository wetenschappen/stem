// Wiskunde 1e jaar · geïnspireerd door Nando 1 M5 en M10. Eigen voorbeelden.
const figure = (domain, divisions, marks, description) => ({ domain, divisions, marks, description })
const mark = (label, tick, alternate = false) => ({ label, tick, alternate })
const recallLine = figure([-3, 3], 1, [mark('P', -2)], 'Getallenas van −3 tot 3 met elk streepje één eenheid. Punt P staat links van nul.')
const quarterLine = figure([-2, 2], 4, [mark('P', -3)], 'Getallenas van −2 tot 2 met vier gelijke stukken per eenheid. Punt P staat links van nul.')
const orderLine = figure([-3, 3], 1, [mark('A', -3), mark('B', -1, true)], 'Getallenas van −3 tot 3 met elk streepje één eenheid. Punt A staat op −3 en punt B op −1.')

export const board = {
  subject: 'Wiskunde',
  title: 'Hoe helpt de getallenas om getallen te vergelijken?',
  objectives: [
    { prefix: 'Ik kan negatieve getallen ', verb: 'aflezen', suffix: ' op de getallenas.' },
    { prefix: 'Ik kan breuken ', verb: 'plaatsen', suffix: ' op de getallenas.' },
    { prefix: 'Ik kan twee getallen ', verb: 'vergelijken', suffix: ' met < of >.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Lees de getallenas', thinkSeconds: 40,
          questions: [
            {
              id: 'punt', prompt: 'Welk getal hoort bij P?',
              visualization: { type: 'number-line', ...recallLine },
              answer: '−2. Je gaat vanaf nul twee eenheden naar links.',
            },
            {
              id: 'verdeling', prompt: 'Je verdeelt één eenheid in vier gelijke stukjes. Hoeveel is één stukje?',
              answer: String.raw`\(\frac{1}{4}\) van een eenheid. Vier stukjes samen zijn één eenheid.`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Tel vanaf nul',
          slides: [
            { layout: 'title', title: 'Getallen op de getallenas', subtitle: 'Links is kleiner. Rechts is groter.' },
            {
              layout: 'number-line', title: 'Links is kleiner', figure: orderLine,
              caption: String.raw`A ligt links van B. Dus \(-3 < -1\), ook al ligt \(-3\) verder van nul.`,
            },
            {
              layout: 'number-line', title: 'Plaats een negatieve breuk', figure: quarterLine,
              caption: String.raw`Verdeel elke eenheid in vier gelijke stukjes. Voor \(-\frac{3}{4}\) tel je vanaf nul drie stukjes naar links.`,
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Plaats en vergelijk', heading: 'Plaats P op de getallenas.',
          lab: {
            type: 'number-line',
            tasks: [
              { kind: 'place', domain: [-3, 3], divisions: 1, start: 0, target: -2 },
              { kind: 'place', domain: [-2, 2], divisions: 4, start: 0, target: -3 },
              { kind: 'compare', domain: [-2, 2], divisions: 4, a: -2, b: -3 },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Teken een getallenas', heading: 'Plaats en vergelijk in je schrift.',
          instructions: [
            'Teken een getallenas van −2 tot en met 2. Verdeel elke eenheid in vier gelijke stukjes.',
            String.raw`Plaats \(-\frac{5}{4},\ -\frac{1}{2},\ \frac{3}{4}\) en \(1\). Schrijf de getallen van klein naar groot.`,
            String.raw`Zet \(<\) of \(>\) tussen \(-\frac{5}{4}\) en \(-\frac{1}{2}\). Leg met je tekening uit waarom.`,
            'Het was ’s morgens −3 °C en ’s middags 1 °C. Teken beide temperaturen op een nieuwe as. Met hoeveel graden steeg de temperatuur?',
          ],
          extraInstructions: [String.raw`Voeg \(-\frac{2}{4}\) toe op je eerste as. Leg uit waarom dit op dezelfde plaats ligt als \(-\frac{1}{2}\).`],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Lees punt Q af', prompt: 'Welk getal hoort bij Q?',
          visualization: { type: 'number-line', ...figure([-1, 1], 3, [mark('Q', -2)], 'Getallenas van −1 tot 1 met drie gelijke stukken per eenheid. Punt Q staat links van nul.') },
          options: [String.raw`\(-\frac{1}{3}\)`, String.raw`\(\frac{2}{3}\)`, String.raw`\(-\frac{2}{3}\)`, String.raw`\(-2\)`],
          answerIndex: 2,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
