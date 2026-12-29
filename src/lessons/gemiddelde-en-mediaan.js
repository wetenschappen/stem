// Wiskunde 2e jaar · geïnspireerd door Nando 2 M11 (data interpreteren,
// voorstellen en vergelijken). Alle gegevens, opdrachten en antwoorden zijn eigen.
const start = { values: [2, 3, 3, 4, 8], domain: [0, 20], axisLabel: 'Wachttijd (min)' }

export const board = {
  subject: 'Wiskunde',
  title: 'Wat doet één uitschieter met het gemiddelde en de mediaan?',
  objectives: [
    { prefix: 'Ik kan een puntenstrook ', verb: 'aflezen', suffix: '.' },
    { prefix: 'Ik kan het gemiddelde en de mediaan ', verb: 'berekenen', suffix: '.' },
    { prefix: 'Ik kan het effect van een uitschieter ', verb: 'uitleggen', suffix: '.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Lees de puntenstrook', thinkSeconds: 40,
          questions: [
            {
              id: 'frequentie',
              prompt: 'Hoe vaak lees je 3 minuten af?',
              answer: 'Twee keer: boven 3 staan twee stippen.',
              visualization: { type: 'dot-plot', ...start },
            },
            {
              id: 'midden',
              prompt: 'Wat is de mediaan van 9, 3, 6, 2 en 5? Leg uit.',
              answer: 'Na het ordenen krijg je 2, 3, 5, 6 en 9. De middelste waarde is 5.',
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Twee manieren om het midden te bepalen',
          slides: [
            { layout: 'title', title: 'Gemiddelde en mediaan', subtitle: 'Wat verandert bij één uitschieter?' },
            {
              layout: 'steps', title: 'Twee manieren om het centrum te beschrijven',
              steps: [
                { text: 'Wachttijden: 6, 2 en 4 minuten. Voor het gemiddelde tel je alle waarden op en deel je door het aantal: (6 + 2 + 4) ÷ 3 = 4.' },
                { text: 'Voor de mediaan orden je de waarden: 2, 4, 6. De middelste waarde is 4.' },
                { text: 'Bij een even aantal neem je het gemiddelde van de twee middelste waarden. Bij 2, 4, 6, 8 is dat (4 + 6) ÷ 2 = 5.' },
              ],
            },
            {
              layout: 'predict', title: 'Voorspel het effect',
              question: 'In de rij 2, 4, 6 wordt de wachttijd 6 vervangen door 12 minuten. Welke centrummaat stijgt?',
              revealText: 'Het gemiddelde stijgt naar 6: de som wordt groter. De mediaan blijft 4: de middelste waarde verandert niet.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Onderzoek één uitschieter',
          heading: 'Lees de puntenstrook.',
          prompt: 'Elke stip is één wachttijd. Welke wachttijd valt op als uitschieter? Waarom?',
          lab: { type: 'statistics', ...start, changeIndex: 4, alternatives: [13, 18] },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Vergelijk twee situaties',
          heading: 'Onderzoek de wachttijden in je schrift.',
          instructions: [
            'Teken een puntenstrook voor deze wachttijden: 9, 4, 3, 5 en 4 minuten.',
            'Bereken het gemiddelde en bepaal de mediaan.',
            'Vervang 9 door 19 minuten. Bepaal beide centrummaten opnieuw.',
            'Welke centrummaat is het minst veranderd? Leg uit waarom.',
          ],
          extraInstructions: ['Voeg aan de tweede reeks een wachttijd van 5 minuten toe. Bepaal de mediaan van de zes wachttijden.'],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Wat verandert er?',
          prompt: 'Alleen de 7 wordt vervangen door 17. Wat stijgt?',
          visualization: { type: 'dot-plot', values: [1, 2, 2, 3, 7], domain: [0, 20], axisLabel: 'Wachttijd vóór de wijziging (min)' },
          options: ['Alleen de mediaan.', 'Beide.', 'Alleen het gemiddelde.', 'Geen van beide.'],
          answerIndex: 2,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Verklaar het verschil' },
      ],
    },
  ],
}
