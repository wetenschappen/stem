// Wiskunde 1e graad A-stroom · I-Wis-a LPD 4 (meetinstrumenten en hulpmiddelen).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe meet en noteer je een lengte of een hoek nauwkeurig?',
  objectives: [
    { prefix: 'Ik kan ', verb: 'het juiste meetinstrument kiezen', suffix: ' voor het meten van een lengte of een hoek.' },
    { prefix: 'Ik kan lengtes ', verb: 'omzetten', suffix: ' tussen millimeter en centimeter (1 cm = 10 mm).' },
    { prefix: 'Ik kan een meting ', verb: 'aflezen en afronden', suffix: ' tot op 1 mm of 1°.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'instrumenten',
              prompt: 'Welke grootheid meet je met een meetlat, een geodriehoek en een passer? Geef bij elk instrument aan wat je ermee doet.',
              answer: String.raw`Met een meetlat meet je een lengte in centimeter en millimeter. Met een geodriehoek meet en teken je hoeken in graden, en controleer je een rechte hoek. Met een passer teken je cirkels en breng je afstanden over. Onthoud: \(1 \text{ cm} = 10 \text{ mm}\).`,
            },
            {
              id: 'lengte-aflezen',
              prompt: 'Je meet een lijnstuk van 4,7 cm. Hoeveel millimeter is dat? Hoe lees je een meetlat correct af?',
              answer: '4,7 cm is 4,7 × 10 = 47 mm. Je legt het nulpunt van de meetlat op het beginpunt van het lijnstuk, kijkt loodrecht van boven op de schaal en leest het eindpunt af tot op 1 mm.',
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Meetinstrumenten en nauwkeurigheid',
          slides: [
            {
              layout: 'title', title: 'Meetinstrumenten en nauwkeurigheid',
              subtitle: 'Kies het juiste instrument, lees nauwkeurig af en noteer altijd de eenheid.',
            },
            {
              layout: 'predict', title: 'Welke instrumenten heb je nodig?',
              question: 'Je wil de lengte van een lijnstuk op de millimeter nauwkeurig bepalen en daarna een cirkel met die lengte als straal tekenen. Welke twee instrumenten gebruik je?',
              revealText: 'Een meetlat met millimeterindeling om de lengte af te lezen en een passer om de cirkel te tekenen. Je zet de passeropenening gelijk aan de gemeten straal.',
            },
            {
              layout: 'properties', title: 'Instrumenten en hun nauwkeurigheid',
              properties: [
                { label: 'Meetlat', value: 'Lengte in cm en mm; je leest af tot op 1 mm.' },
                { label: 'Geodriehoek', value: 'Hoeken in graden; je leest af tot op 1°. De rechtehoek van de geodriehoek is 90°.' },
                { label: 'Passer', value: 'Cirkels tekenen en afstanden overbrengen; de afstand tussen de punt en het potlood is de straal.' },
                { label: 'Eenheden', value: '1 cm = 10 mm · 1 m = 100 cm = 1000 mm.' },
              ],
            },
            {
              layout: 'steps', title: 'Zo lees je een meetlat af',
              steps: [
                { text: 'Leg het nulpunt (0) van de meetlat precies op het beginpunt van het lijnstuk. Begint de schaal niet bij 0, trek dan de beginwaarde af.' },
                { text: 'Kijk loodrecht van boven op de schaal. Sta je schuin, dan lees je een verkeerde waarde af.' },
                { text: 'Lees het eindpunt af tot op 1 millimeter en noteer de eenheid: mm, cm of m.' },
                { text: 'Rond pas op het einde af tot de nauwkeurigheid van het instrument: 1 mm bij een meetlat, 1° bij een geodriehoek.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: omrekenen en afronden',
              steps: [
                { formula: String.raw`\(5,4\ \text{cm} = 5,4 \times 10\ \text{mm}\)`, annotation: '1 cm is 10 mm, dus vermenigvuldig je met 10.' },
                { formula: String.raw`\(5,4 \times 10 = 54\ \text{mm}\)`, annotation: 'Zijde AB van 5,4 cm is dus 54 mm lang.' },
                { formula: String.raw`\(37,4\ \text{mm} \approx 37\ \text{mm}\)`, annotation: 'Op 1 mm nauwkeurig: 37,4 ligt dichter bij 37 dan bij 38.' },
                { formula: String.raw`\(37,6\ \text{mm} \approx 38\ \text{mm}\)`, annotation: '37,6 ligt dichter bij 38 dan bij 37.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: een hoek aanvullen tot 90°',
              steps: [
                { formula: String.raw`\(\angle A + \angle C = 90^\circ\)`, annotation: 'In een rechthoekige driehoek zijn de twee scherpe hoeken samen 90°.' },
                { formula: String.raw`\(42^\circ + \angle C = 90^\circ\)`, annotation: 'Hoek A meet 42° en hoek C is gevraagd.' },
                { formula: String.raw`\(\angle C = 90^\circ - 42^\circ = 48^\circ\)`, annotation: 'Er ontbreekt nog 48° tot een rechte hoek.' },
              ],
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'Lengte: meetlat (1 mm), passer (cirkel en straal), geodriehoek (1°).',
                '1 cm = 10 mm.',
                'Lees met je oog loodrecht boven de schaal en begin bij 0.',
                'Noteer altijd de eenheid en rond pas op het einde af.',
              ],
              keyTakeaway: '37,6 mm op 1 mm nauwkeurig is 38 mm.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Meet en reken na', heading: 'Kies of bereken het juiste antwoord.',
          prompt: 'Bekijk eerst de figuur. Reken op papier en druk daarna op Controleer.',
          lab: {
            type: 'geometry',
            tasks: [
              {
                id: 'lengte-in-mm',
                kind: 'number',
                prompt: String.raw`Hoe lang is zijde AB in millimeter? Typ alleen het getal.`,
                figure: {
                  type: 'polygon',
                  vertices: [[2, 1], [8, 1], [5, 5]],
                  vertexLabels: ['A', 'B', 'C'],
                  sideLabels: ['5,4 cm'],
                  description: 'Driehoek ABC met zijde AB = 5,4 cm.',
                },
                expected: '5.4 * 10',
                unit: 'mm',
                hint: 'Onthoud: 1 cm = 10 mm.',
                explanation: String.raw`\(5,4\ \text{cm} = 5,4 \times 10\ \text{mm} = 54\ \text{mm}\).`,
              },
              {
                id: 'hoek-aanvullen',
                kind: 'number',
                prompt: String.raw`In de figuur is hoek B een rechte hoek en meet hoek A 42°. Hoeveel graden meet hoek C? Typ alleen het getal.`,
                figure: {
                  type: 'polygon',
                  vertices: [[2, 1], [8, 1], [8, 6]],
                  vertexLabels: ['A', 'B', 'C'],
                  angleLabels: [{ at: 0, text: '42°' }, { at: 2, text: '?' }],
                  rightAngles: [1],
                  description: 'Driehoek ABC met een rechte hoek bij B en hoek A = 42°. Hoek C is gevraagd.',
                },
                expected: '90 - 42',
                unit: '°',
                hint: 'De twee scherpe hoeken van een rechthoekige driehoek zijn samen 90°.',
                explanation: String.raw`Hoek B is \(90^\circ\), dus \(\angle A + \angle C = 90^\circ\). Dan is \(\angle C = 90^\circ - 42^\circ = 48^\circ\).`,
              },
              {
                id: 'instrument-lengte',
                kind: 'choice',
                prompt: 'Welk instrument gebruik je om de lengte van zijde AB op de millimeter nauwkeurig te meten?',
                figure: {
                  type: 'polygon',
                  vertices: [[2, 1], [8, 1], [5, 5]],
                  vertexLabels: ['A', 'B', 'C'],
                  sideLabels: ['4,3 cm'],
                  description: 'Driehoek ABC met zijde AB = 4,3 cm.',
                },
                choices: ['Een meetlat met millimeterindeling', 'Een passer', 'Een geodriehoek met gradenboog', 'Een liniaal zonder schaalverdeling'],
                answerIndex: 0,
                hint: 'Je moet de lengte kunnen aflezen tot op 1 mm.',
                explanation: 'Een meetlat met millimeterindeling toont elke millimeter. Een passer gebruik je om cirkels te tekenen en afstanden over te brengen; een geodriehoek gebruik je vooral voor hoeken en een rechte hoek.',
              },
              {
                id: 'afronden-op-mm',
                kind: 'choice',
                prompt: 'De meetlat toont voor zijde AB 37,6 mm. Je leest af op 1 mm nauwkeurig. Welke aflezing geef je door?',
                figure: {
                  type: 'polygon',
                  vertices: [[2, 1], [8, 1], [5, 5]],
                  vertexLabels: ['A', 'B', 'C'],
                  sideLabels: ['37,6 mm'],
                  description: 'Driehoek ABC met zijde AB = 37,6 mm.',
                },
                choices: ['37 mm', '37,6 mm', '38 mm', '40 mm'],
                answerIndex: 2,
                hint: '37,6 mm ligt dichter bij 38 mm dan bij 37 mm.',
                explanation: '37,6 mm is 0,6 mm meer dan 37 mm en 0,4 mm minder dan 38 mm. Op 1 mm nauwkeurig rond je af naar 38 mm. 37,6 mm is te nauwkeurig voor een meetlat met millimeterindeling.',
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Meet, reken om en rond af', heading: 'Werk in je schrift.',
          instructions: [
            'Zet om: 3,5 cm = ? mm; 8 cm = ? mm; 46 mm = ? cm.',
            'Rond af op 1 mm: 23,4 mm; 23,6 mm; 23,9 mm.',
            'Een hoek meet 58°. Hoeveel graden ontbreekt er tot een rechte hoek?',
            'Je wil een cirkel tekenen met straal 2,5 cm. Welk instrument gebruik je? Hoe groot is de diameter in millimeter?',
            'Een potlood is 14,6 cm lang en een gum is 28 mm lang. Zet beide lengtes om naar millimeter en bereken het lengteverschil.',
            'Een leerling meet een lijnstuk van 5,3 cm en noteert 5,3 mm. Wat is haar fout? Verbeter en leg uit.',
          ],
          extraInstructions: [
            'Twee lijnstukken zijn 47 mm en 5,2 cm lang. Welk lijnstuk is langer? Hoeveel millimeter verschilt het?',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Zet om naar millimeter',
          prompt: 'Een lijnstuk meet 6,8 cm. Hoeveel millimeter is dat?',
          options: ['6,8 mm', '68 mm', '680 mm', '0,68 mm'],
          answerIndex: 1,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
