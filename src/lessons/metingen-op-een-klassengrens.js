// Wiskunde 3e jaar · geïnspireerd op Nando 3 M16 (data en onzekerheid: klassen en histogram).
// Tweede les op dezelfde bouwsteen, met de nadruk op metingen die op een klassengrens vallen.
// Alle voorbeelden, metingen en antwoorden zijn eigen materiaal.
const classes = [
  { lower: 10, upper: 15 },
  { lower: 15, upper: 20 },
  { lower: 20, upper: 25 },
  { lower: 25, upper: 30 },
]
const values = [12, 15, 16, 18, 20, 21, 23, 25, 26, 27, 28, 29]
const frequencies = [1, 3, 3, 5]
const exitClasses = [
  { lower: 10, upper: 15 },
  { lower: 15, upper: 20 },
  { lower: 20, upper: 25 },
  { lower: 25, upper: 30 },
]

export const board = {
  subject: 'Wiskunde',
  title: 'Wat gebeurt er als een meting precies op een klassengrens valt?',
  objectives: [
    { prefix: 'Ik kan een meting op een klassengrens in de juiste klasse ', verb: 'plaatsen', suffix: ' met de regel [a, b[: de ondergrens hoort erbij, de bovengrens niet.' },
    { prefix: 'Ik kan het effect van die keuze op het histogram ', verb: 'uitleggen', suffix: ' als frequenties veranderen.' },
    { prefix: 'Ik kan aantallen uit een histogram ', verb: 'aflezen', suffix: ' en opeenvolgende klassen optellen.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'klasse',
              prompt: String.raw`Wat betekent \(15 \le x < 20\)? Welk interval hoort daarbij? Hoort 15 erbij? Hoort 20 erbij?`,
              answer: String.raw`Alle getallen van 15 tot en met bijna 20. Het interval is \([15, 20[\). 15 hoort erbij (ondergrens), 20 niet (bovengrens).`,
            },
            {
              id: 'tellen',
              prompt: 'In de klasse [10, 15[ zitten de metingen 10, 11, 12, 12 en 14. Hoeveel metingen zijn dat? Welke waarde komt het vaakst voor?',
              answer: 'Dat zijn 5 metingen. De waarde 12 komt het vaakst voor: twee keer.',
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'De grens tussen twee klassen',
          slides: [
            {
              layout: 'title', title: 'Metingen op een klassengrens',
              subtitle: 'De klasse [a, b[ helpt om elke meting eenduidig te plaatsen.',
            },
            {
              layout: 'predict', title: 'In welke klasse hoort 15?',
              question: 'Je groepeert in [10, 15[, [15, 20[, [20, 25[ en [25, 30[. In welke klasse hoort de meting 15?',
              revealText: 'In [15, 20[. De ondergrens 15 hoort erbij. [10, 15[ eindigt vóór 15: de bovengrens hoort er niet meer bij.',
            },
            {
              layout: 'histogram', title: 'Het histogram bij de metingen',
              figure: {
                classes, frequencies, xLabel: 'tijd (min)', yLabel: 'frequentie',
                description: 'Histogram met vier klassen van 10 tot 30 minuten: [10, 15[ heeft 1 meting, [15, 20[ heeft er 3, [20, 25[ heeft er 3 en [25, 30[ heeft er 5.',
              },
              caption: String.raw`De staven raken elkaar. In [15, 20[ zitten 15, 16 en 18: 3 metingen. De klasse [25, 30[ heeft de grootste frequentie: 5.`,
            },
            {
              layout: 'value-table', title: 'Frequentietabel van de metingen',
              formula: 'tijd (min)',
              xLabel: 'Klasse',
              yLabel: 'Frequentie',
              rows: [
                { x: '[10, 15[', y: '1' },
                { x: '[15, 20[', y: '3' },
                { x: '[20, 25[', y: '3' },
                { x: '[25, 30[', y: '5' },
              ],
              calculation: '1 + 3 + 3 + 5 = 12 metingen',
              note: '15 hoort bij [15, 20[: de ondergrens hoort erbij. 20 hoort bij [20, 25[ en niet meer bij [15, 20[.',
            },
            {
              layout: 'steps', title: 'Zo plaats je een meting op een grens',
              steps: [
                { text: 'Kijk naar de klasse [a, b[: de ondergrens a hoort erbij (a ≤ x) en de bovengrens b niet (x &lt; b).' },
                { text: 'Is de meting gelijk aan de grens? Dan hoort ze bij de klasse die op die grens begint.' },
                { text: 'Voorbeeld: 20 hoort bij [20, 25[ en niet bij [15, 20[.' },
                { text: 'Tel daarna de frequenties per klasse en teken de staven tegen elkaar.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'De meting 20 plaatsen',
              steps: [
                { formula: String.raw`\(\left[15, 20\right[: 15 \le x < 20\)`, annotation: String.raw`20 valt hierbuiten: \(20 < 20\) is onwaar.` },
                { formula: String.raw`\(\left[20, 25\right[: 20 \le x < 25\)`, annotation: '20 valt hierin: de ondergrens hoort erbij.' },
                { formula: String.raw`\(20 \in \left[20, 25\right[\)`, annotation: 'De meting 20 van de 12 metingen hoort bij [20, 25[: frequentie 3.' },
                { formula: String.raw`\(\text{extra meting } 20:\ 3 \to 4\)`, annotation: 'Voeg je een extra meting 20 toe, dan telt [20, 25[ er 4.' },
              ],
            },
            {
              layout: 'steps', title: 'Aantallen aflezen en vergelijken',
              steps: [
                { text: 'Hoeveel metingen in één klasse? Lees de hoogte van die staaf af: [15, 20[ heeft 3 metingen.' },
                { text: 'Hoeveel metingen kleiner dan 20? Tel de klassen [10, 15[ en [15, 20[ op: 1 + 3 = 4.' },
                { text: 'Hoeveel metingen in het totaal? Tel alle staven op: 1 + 3 + 3 + 5 = 12.' },
                { text: 'De modale klasse is de klasse met de grootste frequentie: [25, 30[ met 5 metingen.' },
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
          id: 'lab', kind: 'lab', title: 'Plaats de metingen, ook op de grenzen',
          heading: 'Groepeer elke meting in de juiste klasse.',
          prompt: 'Klik op de klasse waarin de getoonde meting hoort. Let op de metingen die precies op een klassengrens vallen. Daarna lees je aantallen af uit het histogram.',
          lab: {
            type: 'histogram',
            classes,
            values,
            questions: [
              {
                prompt: 'Hoeveel metingen zitten in de klasse [15, 20[?',
                answer: 3,
                hint: 'Tel de metingen die minstens 15 en minder dan 20 zijn.',
                explanation: '15, 16 en 18 liggen in [15, 20[: dat zijn 3 metingen. De meting 15 hoort hier al bij, want 15 is de ondergrens.',
              },
              {
                prompt: 'Hoeveel metingen zijn kleiner dan 20?',
                answer: 4,
                hint: 'Tel de klassen [10, 15[ en [15, 20[ op.',
                explanation: 'In [10, 15[ zit 1 meting (12) en in [15, 20[ zitten 3 metingen: samen 4 metingen.',
              },
              {
                prompt: 'Hoeveel metingen zitten in de klasse met de grootste frequentie?',
                answer: 5,
                hint: 'Kijk welke staaf het hoogst is.',
                explanation: 'De hoogste staaf is [25, 30[: die klasse telt 25, 26, 27, 28 en 29, dus 5 metingen.',
              },
            ],
            xLabel: 'tijd (min)',
            yLabel: 'frequentie',
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Plaats, teken en vergelijk', heading: 'Werk in je schrift.',
          instructions: [
            'Een frequentietabel geeft: [10, 15[: 4; [15, 20[: 7; [20, 25[: 5; [25, 30[: 6. Hoeveel metingen zijn er kleiner dan 15? En kleiner dan 20?',
            'Bij dezelfde tabel: hoeveel metingen zijn er minstens 20? En hoeveel metingen zijn er in totaal?',
            'Een nieuwe meting 15 wordt toegevoegd. In welke klasse komt ze? Hoe veranderen de frequenties?',
            'Een nieuwe meting 30 wordt toegevoegd bij de klassen tot [25, 30[. In welke klasse komt ze? Leg uit met de ondergrens en de bovengrens.',
            'Teken het histogram bij de tabel van opgave 1 en arceer de klasse [15, 20[.',
            'Een leerling plaatst de meting 25 in de klasse [20, 25[. Wat is fout? Verbeter.',
          ],
          extraInstructions: [
            'Voeg de metingen 15, 20 en 25 toe aan de tabel van opgave 1. Hoeveel metingen telt elke klasse daarna?',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Een meting van 20 erbij',
          prompt: 'In welke klasse hoort 20 en hoeveel metingen telt die klasse daarna?',
          visualization: {
            type: 'histogram', classes: exitClasses, frequencies: [3, 7, 4, 8],
            xLabel: 'tijd (min)', yLabel: 'frequentie',
            description: 'Histogram met vier klassen: [10, 15[ heeft 3 metingen, [15, 20[ heeft er 7, [20, 25[ heeft er 4 en [25, 30[ heeft er 8.',
          },
          options: [
            '[20, 25[, daarna 5',
            '[15, 20[, daarna 8',
            '[20, 25[, daarna 4',
            '[25, 30[, daarna 9',
          ],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
