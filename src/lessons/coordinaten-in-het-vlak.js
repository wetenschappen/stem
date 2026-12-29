// Wiskunde 1e jaar · I-Wis-a LPD 28 (coördinaten in het vlak).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe lees en plaats je punten met coördinaten in het vlak?',
  objectives: [
    { prefix: 'Ik kan ', verb: 'coördinaten aflezen', suffix: ' uit een assenstelsel en ze in de juiste volgorde noteren.' },
    { prefix: 'Ik kan een punt ', verb: 'plaatsen', suffix: ' bij gegeven coördinaten en het kwadrant benoemen.' },
    { prefix: 'Ik kan ', verb: 'uitleggen', suffix: ' wat de coördinaten betekenen van een punt op de assen of in de oorsprong.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'coordinaten',
              prompt: String.raw`Wat betekent het koppel \((4; -2)\) als coördinaten van een punt P in het vlak? Hoe vind je P in een assenstelsel?`,
              answer: String.raw`De x-coördinaat is \(4\): ga 4 eenheden naar rechts langs de x-as. De y-coördinaat is \(-2\): ga daarna 2 eenheden naar beneden, evenwijdig met de y-as. P ligt dus 4 eenheden rechts en 2 eenheden onder de oorsprong, in het vierde kwadrant.`,
            },
            {
              id: 'assen',
              prompt: 'Welke coördinaten heeft de oorsprong O? Wat weet je van de x-coördinaat van elk punt op de y-as?',
              answer: String.raw`De oorsprong is het snijpunt van de x-as en de y-as: \(O(0; 0)\). Elk punt op de y-as ligt op de verticale as, dus daar is de x-coördinaat \(0\): een punt op de y-as heeft de vorm \((0; y)\).`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Coördinaten in het vlak',
          slides: [
            {
              layout: 'title', title: 'Coördinaten in het vlak',
              subtitle: 'Elk punt krijgt een koppel (x; y): eerst horizontaal, dan verticaal.',
            },
            {
              layout: 'predict', title: 'Waar ligt P(−3; 2)?',
              question: 'Het punt P heeft x = −3 en y = 2. In welk kwadrant ligt P? Leg uit met de ligging ten opzichte van de assen.',
              revealText: 'P ligt in het tweede kwadrant: x = −3 ligt links van de y-as en y = 2 ligt boven de x-as. In het tweede kwadrant is x negatief en y positief.',
            },
            {
              layout: 'definition', title: 'De coördinaten van een punt',
              term: 'Coördinaten van een punt',
              explanation: 'De x-coördinaat zegt hoeveel eenheden je horizontaal van de y-as vertrekt: positief naar rechts, negatief naar links. De y-coördinaat zegt hoeveel eenheden je verticaal van de x-as vertrekt: positief omhoog, negatief omlaag. Je schrijft altijd eerst x en daarna y: P(x; y).',
              conditions: [
                'Op de x-as is y = 0.',
                'Op de y-as is x = 0.',
                'De oorsprong O is het snijpunt van beide assen: O(0; 0).',
              ],
              examples: [
                { formula: 'A(3; 2)', note: '3 rechts en 2 omhoog: eerste kwadrant' },
                { formula: 'B(−3; 2)', note: '3 links en 2 omhoog: tweede kwadrant' },
              ],
            },
            {
              layout: 'properties', title: 'De vier kwadranten',
              properties: [
                { label: 'Eerste kwadrant', value: 'x &gt; 0 en y &gt; 0: rechtsboven.' },
                { label: 'Tweede kwadrant', value: 'x &lt; 0 en y &gt; 0: linksboven.' },
                { label: 'Derde kwadrant', value: 'x &lt; 0 en y &lt; 0: linksonder.' },
                { label: 'Vierde kwadrant', value: 'x &gt; 0 en y &lt; 0: rechtsonder.' },
                { label: 'Op de assen', value: 'Als x = 0 of y = 0 ligt het punt op een as en niet in een kwadrant.' },
              ],
            },
            {
              layout: 'realworld', title: 'Coördinaten buiten de les',
              context: 'Op een plattegrond en op een schaakbord gebruik je dezelfde dubbele aanduiding: eerst de horizontale plaats, daarna de verticale plaats.',
              example: 'Op een schaakbord staat het veld d4 in de kolom d en de rij 4: eerst de kolom, dan de rij.',
              consequence: 'Verwissel je de twee gegevens, dan kom je op een ander veld of een ander punt terecht.',
              takeaway: 'Noteer altijd eerst de horizontale coördinaat en daarna de verticale.',
            },
            {
              layout: 'steps', title: 'Zo lees je een punt af',
              steps: [
                { text: 'Zoek de positie van het punt op de horizontale as: dat is de x-coördinaat.' },
                { text: 'Zoek de positie op de verticale as: dat is de y-coördinaat.' },
                { text: 'Noteer het koppel als (x; y), met de x-waarde eerst.' },
                { text: 'Controleer: vanaf de oorsprong ga je x eenheden horizontaal en daarna y eenheden verticaal.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: het punt T(−2; 3)',
              steps: [
                { formula: String.raw`\(x=-2\)`, annotation: 'Start in de oorsprong O en ga 2 eenheden naar links langs de x-as.' },
                { formula: String.raw`\(y=3\)`, annotation: 'Ga van daar 3 eenheden omhoog, evenwijdig met de y-as.' },
                { formula: String.raw`\(T(-2; 3)\)`, annotation: 'T ligt links van de y-as en boven de x-as: tweede kwadrant.' },
                { formula: String.raw`\((-2; 3)\ne(3; -2)\)`, annotation: 'De volgorde is belangrijk: de x-coördinaat staat altijd eerst.' },
              ],
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'Coördinaat: P(x; y) — eerst de horizontale x-coördinaat, daarna de verticale y-coördinaat.',
                'Eerste kwadrant (+, +), tweede (−, +), derde (−, −), vierde (+, −).',
                'Op de x-as is y = 0; op de y-as is x = 0; de oorsprong is O(0; 0).',
              ],
              keyTakeaway: 'Op een plattegrond of schaakbord werkt het net zo: eerst de horizontale plaats, dan de verticale.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Lees coördinaten af', heading: 'Lees eerst op papier en vul dan in.',
          prompt: 'Lees de figuur of bepaal het punt, typ de coördinaten in en druk op Controleer.',
          lab: {
            type: 'vector',
            tasks: [
              {
                id: 'punt-p', kind: 'point',
                prompt: 'Lees de coördinaten van punt P af in de figuur.',
                figure: {
                  range: { x: [-4, 5], y: [-3, 4] },
                  points: [{ at: [3, 2], label: 'P' }],
                  vectors: [],
                  description: 'Assenstelsel met raster en beide assen. Punt P is aangeduid met een stip en de letter P.',
                },
                expected: [3, 2],
                hint: 'Tel vanaf de y-as naar rechts en vanaf de x-as omhoog.',
                explanation: 'P ligt 3 eenheden rechts van de y-as en 2 eenheden boven de x-as: P(3; 2).',
              },
              {
                id: 'punt-q', kind: 'point',
                prompt: 'Lees de coördinaten van punt Q af in de figuur.',
                figure: {
                  range: { x: [-4, 5], y: [-3, 4] },
                  points: [{ at: [-2, -1], label: 'Q' }],
                  vectors: [],
                  description: 'Assenstelsel met raster en beide assen. Punt Q is aangeduid met een stip en de letter Q.',
                },
                expected: [-2, -1],
                hint: 'Q ligt links van de y-as en onder de x-as: beide coördinaten zijn negatief.',
                explanation: 'Q ligt 2 eenheden links van de y-as en 1 eenheid onder de x-as: Q(−2; −1).',
              },
              {
                id: 'kwadrant', kind: 'choice',
                prompt: 'In welk kwadrant ligt het punt P(−3; 2)?',
                choices: ['Eerste kwadrant', 'Tweede kwadrant', 'Derde kwadrant', 'Vierde kwadrant'],
                answerIndex: 1,
                hint: 'Kijk naar de tekens: x = −3 is negatief en y = 2 is positief.',
                explanation: 'P(−3; 2) heeft x = −3 (links van de y-as) en y = 2 (boven de x-as): het tweede kwadrant.',
              },
              {
                id: 'punt-s', kind: 'point',
                prompt: 'Lees de coördinaten van punt S af. S ligt op de x-as.',
                figure: {
                  range: { x: [-4, 5], y: [-3, 4] },
                  points: [{ at: [-3, 0], label: 'S' }],
                  vectors: [],
                  description: 'Assenstelsel met raster en beide assen. Punt S ligt op de horizontale as.',
                },
                expected: [-3, 0],
                hint: 'Op de x-as is de y-coördinaat 0.',
                explanation: 'S ligt 3 eenheden links van de oorsprong op de x-as: S(−3; 0). Op de x-as is y = 0.',
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Lees af en plaats punten', heading: 'Werk in je schrift.',
          instructions: [
            'Op de plattegrond van een speeltuin ligt de ingang I op (2; 1), de schommel S op (−3; 4) en de picknickbank B op (0; −2). In welk kwadrant of op welke as ligt elk punt?',
            'Teken een assenstelsel met beide assen van −5 tot 5. Zet de punten A(−4; 3), B(2; 5), C(4; −1) en D(−1; −3) erin en noteer bij elk punt het kwadrant.',
            'Punt P heeft de coördinaten (−3; 0), punt Q heeft (0; 4) en punt R heeft (0; 0). Leg voor elk punt uit of het in een kwadrant ligt of op een as.',
            'Een punt ligt 2 eenheden links van de y-as en 5 eenheden onder de x-as. Schrijf de coördinaten op en zeg in welk kwadrant het ligt.',
            'Op een schaakbord noemen we de kolommen a tot h van links naar rechts en de rijen 1 tot 8 van onder naar boven. Welk veld ligt 3 kolommen rechts van a en 4 rijen boven 1? Leg uit wat overeenkomt met de coördinaten (x; y) van een punt.',
            'Foutenanalyse: een leerling schrijft voor een punt dat 3 eenheden boven de oorsprong op de y-as ligt: (3; 0). Wat is fout? Geef de juiste coördinaten en leg uit waarom de volgorde belangrijk is.',
          ],
          extraInstructions: [
            'Punt K heeft x = −2 en een positieve y-coördinaat die het dubbele is van de absolute waarde van x. Geef de coördinaten van K en het kwadrant. Wat gebeurt er met het kwadrant als je de twee coördinaten verwisselt?',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Bepaal het punt',
          prompt: 'Welke coördinaten heeft het punt dat 4 eenheden links van de y-as en 3 eenheden onder de x-as ligt?',
          options: ['(4; −3)', '(−3; −4)', '(−4; 3)', '(−4; −3)'],
          answerIndex: 3,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
