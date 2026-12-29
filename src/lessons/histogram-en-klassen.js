// Wiskunde 3e jaar · geïnspireerd op Nando 3 M16 (data en onzekerheid: gegevens groeperen en
// voorstellen). Alle voorbeelden, metingen en antwoorden zijn eigen materiaal.
const classes = [
  { lower: 0, upper: 10 },
  { lower: 10, upper: 20 },
  { lower: 20, upper: 30 },
  { lower: 30, upper: 40 },
]
const values = [12, 8, 25, 20, 35, 15, 39, 22, 30, 28, 37, 32]
const frequencies = [1, 2, 4, 5]
const exitClasses = [
  { lower: 0, upper: 10 },
  { lower: 10, upper: 20 },
  { lower: 20, upper: 30 },
  { lower: 30, upper: 40 },
]

export const board = {
  subject: 'Wiskunde',
  title: 'Hoe groepeer je metingen in klassen en lees je een histogram af?',
  objectives: [
    { prefix: 'Ik kan een klasse zoals [a, b[ ', verb: 'lezen', suffix: ' en de ondergrens, de bovengrens en de klassenbreedte benoemen.' },
    { prefix: 'Ik kan metingen in klassen ', verb: 'groeperen', suffix: ' en het histogram opbouwen.' },
    { prefix: 'Ik kan aantallen uit een histogram ', verb: 'aflezen', suffix: ' voor één klasse en voor meerdere klassen samen.' },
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
              prompt: String.raw`Wat betekent de klasse \([10, 20[\)? Hoort 10 erbij? Hoort 20 erbij? Hoe groot is de klassenbreedte?`,
              answer: String.raw`\([10, 20[\) bevat alle getallen van 10 tot en met bijna 20: \(10 \le x < 20\). 10 hoort erbij (de ondergrens), 20 hoort er niet meer bij (de bovengrens). De klassenbreedte is \(20 - 10 = 10\).`,
            },
            {
              id: 'frequentie',
              prompt: 'In een lijst staan de metingen 12, 15, 15, 18 en 20. Hoeveel metingen zijn er? Welke waarde komt het vaakst voor?',
              answer: 'Er zijn 5 metingen. De waarde 15 komt het vaakst voor: twee keer. Die waarde is de modus.',
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Van metingen naar een histogram',
          slides: [
            {
              layout: 'title', title: 'Van metingen naar een histogram',
              subtitle: 'Groepeer in klassen, bouw het histogram op en lees het af.',
            },
            {
              layout: 'predict', title: 'In welke klasse hoort 20?',
              question: 'Je groepeert metingen in de klassen [0, 10[, [10, 20[, [20, 30[ en [30, 40[. In welke klasse hoort de meting 20?',
              revealText: 'In [20, 30[: de ondergrens 20 hoort erbij en de bovengrens 30 niet. Wie 20 in [10, 20[ zet, vergeet dat de bovengrens niet meer bij die klasse hoort.',
            },
            {
              layout: 'steps', title: 'Waarom groeperen in klassen?',
              steps: [
                { text: 'Bij veel verschillende metingen zou een aparte frequentie per waarde onoverzichtelijk zijn. We groeperen de metingen in klassen.' },
                { text: 'Een klasse is een halfopen interval: [20, 30[ betekent 20 ≤ x &lt; 30. De ondergrens 20 hoort erbij, de bovengrens 30 niet.' },
                { text: 'De klassenbreedte is de bovengrens min de ondergrens: 30 − 20 = 10.' },
                { text: 'Het klassenmidden is het gemiddelde van de ondergrens en de bovengrens: (20 + 30) : 2 = 25.' },
              ],
            },
            {
              layout: 'value-table', title: 'Frequentietabel van de studieduur',
              formula: 'tijd (min)',
              xLabel: 'Klasse',
              yLabel: 'Frequentie',
              rows: [
                { x: '[0, 10[', y: '1' },
                { x: '[10, 20[', y: '2' },
                { x: '[20, 30[', y: '4' },
                { x: '[30, 40[', y: '5' },
              ],
              calculation: '1 + 2 + 4 + 5 = 12 metingen',
              note: '20 is de ondergrens van [20, 30[: de meting 20 hoort bij die klasse. 30 is de ondergrens van [30, 40[.',
            },
            {
              layout: 'histogram', title: 'Het histogram',
              figure: {
                classes, frequencies, xLabel: 'tijd (min)', yLabel: 'frequentie',
                description: 'Histogram met vier klassen van 0 tot 40 minuten: [0, 10[ heeft 1 meting, [10, 20[ heeft er 2, [20, 30[ heeft er 4 en [30, 40[ heeft er 5.',
              },
              caption: String.raw`De staven raken elkaar. De hoogte van een staaf is de frequentie; de breedte is de klassenbreedte (10 min). De klasse [30, 40[ heeft de grootste frequentie: 5.`,
            },
            {
              layout: 'steps', title: 'Zo lees je het histogram af',
              steps: [
                { text: 'De horizontale as toont de klassen [0, 10[, [10, 20[, …; de verticale as toont de frequentie.' },
                { text: 'Hoeveel metingen in één klasse? Lees de hoogte van die staaf af: in [20, 30[ zijn er 4.' },
                { text: 'Hoeveel metingen minder dan 20? Tel de staven van [0, 10[ en [10, 20[ op: 1 + 2 = 3.' },
                { text: 'Welke klasse heeft de meeste metingen? Dat is de modale klasse: [30, 40[ met 5 metingen.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Van meting naar klasse',
              steps: [
                { formula: String.raw`\(8 \in \left[0, 10\right[\)`, annotation: '8 ligt tussen 0 en 10: frequentie 1.' },
                { formula: String.raw`\(12, 15 \in \left[10, 20\right[\)`, annotation: '12 en 15 liggen tussen 10 en 20: frequentie 2.' },
                { formula: String.raw`\(20, 22, 25, 28 \in \left[20, 30\right[\)`, annotation: '20 hoort erbij, 30 niet: frequentie 4.' },
                { formula: String.raw`\(30, 32, 35, 37, 39 \in \left[30, 40\right[\)`, annotation: '30 is de ondergrens van de laatste klasse: frequentie 5.' },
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
          id: 'lab', kind: 'lab', title: 'Bouw het histogram op',
          heading: 'Groepeer elke meting in de juiste klasse.',
          prompt: 'Klik op de klasse waarin de getoonde meting hoort. Het histogram groeit mee. Als alle metingen gegroepeerd zijn, beantwoord je vragen bij het histogram.',
          lab: {
            type: 'histogram',
            classes,
            values,
            questions: [
              {
                prompt: 'Hoe groot is de klassenbreedte?',
                answer: 10,
                hint: 'Trek de ondergrens van een klasse af van de bovengrens.',
                explanation: 'Elke klasse gaat van 0 tot 10, van 10 tot 20, enzovoort: de klassenbreedte is 10.',
              },
              {
                prompt: 'Hoeveel metingen zitten in de klasse [20, 30[?',
                answer: 4,
                hint: 'Tel de metingen die minstens 20 en minder dan 30 zijn.',
                explanation: String.raw`20, 22, 25 en 28 liggen in \([20, 30[\): dat zijn 4 metingen. De hoogte van de derde staaf is 4.`,
              },
              {
                prompt: 'Hoeveel metingen zijn kleiner dan 20?',
                answer: 3,
                hint: 'Tel de staven van [0, 10[ en [10, 20[ op.',
                explanation: 'In [0, 10[ zit 1 meting (8) en in [10, 20[ zitten 2 metingen (12 en 15): samen 3 metingen.',
              },
            ],
            xLabel: 'tijd (min)',
            yLabel: 'frequentie',
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Groepeer en teken', heading: 'Werk in je schrift.',
          instructions: [
            'De metingen 6, 8, 11, 15, 16, 19, 20, 23, 27, 31, 34 en 38 zijn de studieduur in minuten van 12 leerlingen. Groepeer ze in de klassen [0, 10[, [10, 20[, [20, 30[ en [30, 40[. Maak een frequentietabel.',
            'Teken het histogram bij opgave 1: de klassen op de horizontale as, de frequentie op de verticale as. Welke klasse heeft de grootste frequentie?',
            'Bij welke klasse hoort de meting 20? Leg uit met de ondergrens en de bovengrens.',
            'Hoeveel leerlingen studeerden minder dan 20 minuten? En hoeveel minstens 20 minuten?',
            'Hoe groot is de klassenbreedte? Wat is het klassenmidden van [20, 30[?',
            'Een leerling groepeert de meting 30 in de klasse [20, 30[. Wat is fout? Verbeter.',
          ],
          extraInstructions: [
            'Er is nog een leerling die 39 minuten studeerde. In welke klasse hoort die? Hoe groot is de frequentie van die klasse daarna? Welke klasse is dan de modale klasse?',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Lees het histogram af',
          prompt: 'Hoeveel metingen zijn er minder dan 20?',
          visualization: {
            type: 'histogram', classes: exitClasses, frequencies: [4, 6, 7, 3],
            xLabel: 'tijd (min)', yLabel: 'frequentie',
            description: 'Histogram met vier klassen: [0, 10[ heeft 4 metingen, [10, 20[ heeft er 6, [20, 30[ heeft er 7 en [30, 40[ heeft er 3.',
          },
          options: ['10', '6', '17', '20'],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
