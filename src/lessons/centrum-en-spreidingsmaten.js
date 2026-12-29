// Wiskunde 2e graad · II-WisS''-d LPD 38 (centrum- en spreidingsmaten).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
const fietsSeries = [4, 6, 6, 8, 9, 12]
const scoreSeries = [5, 5, 5, 9, 9, 9]
const exitSeries = [2, 4, 4, 5, 8, 9, 9, 13]

const fietsDotplot = { type: 'dotplot', values: fietsSeries, axisLabel: 'fietsafstand (km)' }
const scoreDotplot = { type: 'dotplot', values: scoreSeries, axisLabel: 'score (punten)' }
const fietsBoxplot = { type: 'boxplot', values: fietsSeries, unit: 'km', title: 'Fietsafstand van de leerlingen (km)' }

export const board = {
  subject: 'Wiskunde',
  title: 'Hoe beschrijf je een reeks met centrum- en spreidingsmaten?',
  objectives: [
    { prefix: 'Ik kan de centrummaten gemiddelde, mediaan en modus ', verb: 'berekenen', suffix: ' en vergelijken.' },
    { prefix: 'Ik kan de spreidingsmaten variatiebreedte, kwartielen, interkwartielafstand, populatievariantie en populatiestandaardafwijking ', verb: 'berekenen', suffix: '.' },
    { prefix: 'Ik kan de juiste maat ', verb: 'kiezen', suffix: ' en mijn keuze verklaren, ook bij een uitschieter.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'gemiddelde-mediaan',
              prompt: 'De puntenstrook toont de scores 3, 5, 5, 8 en 9. Bereken het rekenkundig gemiddelde en de mediaan. Leg uit.',
              visualization: {
                type: 'dot-plot', values: [3, 5, 5, 8, 9], domain: [0, 10], axisLabel: 'score (punten)',
              },
              answer: String.raw`Het gemiddelde is \((3+5+5+8+9):5 = 30:5 = 6\). De mediaan: geordend is de reeks 3, 5, 5, 8, 9; de middelste waarde is 5.`,
            },
            {
              id: 'modus-variatiebreedte',
              prompt: 'Bepaal de modus en de variatiebreedte van de reeks 2, 2, 4, 5, 5, 5 en 7. Leg uit.',
              answer: String.raw`De modus is 5, want 5 komt drie keer voor en 2 maar twee keer. De variatiebreedte is \(7 - 2 = 5\): de grootste waarde is 7 en de kleinste is 2.`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Centrum- en spreidingsmaten stap voor stap',
          slides: [
            {
              layout: 'title',
              title: 'Centrum- en spreidingsmaten',
              subtitle: 'Waar ligt het midden en hoe ver liggen de waarden uit elkaar?',
            },
            {
              layout: 'predict', title: 'Wat gebeurt met het gemiddelde?',
              question: 'De reeks is 2, 4, 4, 5, 7, 8. De waarde 8 wordt vervangen door 18. Wat gebeurt er met het gemiddelde en met de mediaan?',
              revealText: 'Het gemiddelde stijgt van 5 naar 40 : 6 ≈ 6,67. De mediaan blijft (4 + 5) : 2 = 4,5, omdat de vervangen waarde nog steeds de grootste is.',
            },
            {
              layout: 'steps', title: 'Centrummaten voor 2, 4, 4, 5, 7, 8',
              steps: [
                { text: 'Rekenkundig gemiddelde: som van alle waarden gedeeld door het aantal. (2 + 4 + 4 + 5 + 7 + 8) : 6 = 30 : 6 = 5.' },
                { text: 'Mediaan: sorteer de waarden; bij een even aantal neem je het gemiddelde van de twee middelste: (4 + 5) : 2 = 4,5.' },
                { text: 'Modus: de waarde die het vaakst voorkomt. 4 komt twee keer voor; de modus is 4.' },
              ],
            },
            {
              layout: 'steps', title: 'Spreidingsmaten voor dezelfde reeks',
              steps: [
                { text: 'Variatiebreedte: maximum − minimum = 8 − 2 = 6.' },
                { text: 'Kwartielen: de onderste helft is 2, 4, 4 met Q1 = 4; de bovenste helft is 5, 7, 8 met Q3 = 7.' },
                { text: 'Interkwartielafstand (IQR) = Q3 − Q1 = 7 − 4 = 3. De helft van de waarden ligt tussen Q1 en Q3.' },
                { text: 'Spreidingsmaten zeggen hoe ver de waarden rond het centrum liggen.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Populatievariantie en -standaardafwijking stap voor stap',
              steps: [
                { formula: String.raw`\(\bar{x} = \frac{2+4+4+5+7+8}{6} = 5\)`, annotation: 'Eerst het rekenkundig gemiddelde.' },
                { formula: String.raw`\((2-5)^2+(4-5)^2+(4-5)^2+(5-5)^2+(7-5)^2+(8-5)^2 = 24\)`, annotation: 'Kwadrateer elke afwijking van het gemiddelde en tel op: 9 + 1 + 1 + 0 + 4 + 9 = 24.' },
                { formula: String.raw`\(\sigma^2 = \frac{24}{6} = 4\)`, annotation: 'Deel door N = 6, het aantal waarden van de volledige populatie. Niet door 5.' },
                { formula: String.raw`\(\sigma = \sqrt{4} = 2\)`, annotation: 'De standaardafwijking is de vierkantswortel van de variantie.' },
              ],
            },
            {
              layout: 'steps', title: 'Interpreteren en kiezen',
              steps: [
                { text: 'Gemiddelde en mediaan zeggen waar het centrum ligt; variantie, standaardafwijking, variatiebreedte en IQR zeggen hoe groot de spreiding is.' },
                { text: 'De standaardafwijking heeft dezelfde eenheid als de metingen; de variantie heeft de eenheid in het kwadraat.' },
                { text: 'Een uitschieter trekt het gemiddelde en de standaardafwijking sterk. De mediaan en de kwartielen veranderen weinig.' },
                { text: 'Bij een scheve reeks of een uitschieter beschrijven mediaan en IQR vaak beter waar de meeste waarden liggen.' },
              ],
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'Centrummaten: gemiddelde, mediaan en modus.',
                'Spreidingsmaten: variatiebreedte, kwartielen, IQR, populatievariantie en -standaardafwijking.',
                'Populatievariantie: som van de gekwadrateerde afwijkingen gedeeld door N.',
              ],
              keyTakeaway: 'Reken eerst het gemiddelde, daarna de afwijkingen; deel de som van de kwadrateren van de afwijkingen door N.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Bereken de maten uit de figuur',
          heading: 'Lees de figuur en reken in je schrift.',
          prompt: 'Bekijk de puntenstrook of de boxplot, reken op papier en typ je antwoord. Druk daarna op Controleer.',
          lab: {
            type: 'data',
            tasks: [
              {
                id: 'gemiddelde',
                kind: 'number',
                prompt: 'Bereken het rekenkundig gemiddelde van de metingen.',
                figure: fietsDotplot,
                expected: '7,5',
                unit: 'km',
                hint: 'Tel alle waarden op en deel door 6.',
                explanation: String.raw`De som is \(4+6+6+8+9+12=45\). Er zijn 6 metingen: \(45 : 6 = 7{,}5\) km.`,
              },
              {
                id: 'mediaan',
                kind: 'number',
                prompt: 'Bepaal de mediaan van de metingen.',
                figure: fietsDotplot,
                expected: '7',
                unit: 'km',
                hint: 'Bij 6 metingen is de mediaan het gemiddelde van de 3e en de 4e waarde na het ordenen.',
                explanation: String.raw`Geordend: 4, 6, 6, 8, 9, 12. De twee middelste waarden zijn 6 en 8: \(\frac{6+8}{2}=7\) km.`,
              },
              {
                id: 'modus',
                kind: 'number',
                prompt: 'Bepaal de modus van de metingen.',
                figure: fietsDotplot,
                expected: '6',
                unit: 'km',
                hint: 'De modus is de waarde die het vaakst voorkomt.',
                explanation: 'De waarde 6 komt twee keer voor; alle andere waarden één keer. De modus is 6 km.',
              },
              {
                id: 'variatiebreedte',
                kind: 'number',
                prompt: 'Bereken de variatiebreedte van de metingen.',
                figure: fietsDotplot,
                expected: '8',
                unit: 'km',
                hint: 'Trek de kleinste waarde af van de grootste.',
                explanation: String.raw`De grootste waarde is 12 en de kleinste is 4: \(12 - 4 = 8\) km.`,
              },
              {
                id: 'iqr',
                kind: 'number',
                prompt: 'Bereken de interkwartielafstand (IQR) uit de boxplot. Typ de IQR in km.',
                figure: fietsBoxplot,
                expected: '3',
                unit: 'km',
                hint: 'Lees Q1 af aan de linkerkant van de box en Q3 aan de rechterkant. Dan is IQR = Q3 − Q1.',
                explanation: String.raw`De box loopt van \(Q_1 = 6\) tot \(Q_3 = 9\), met mediaan 7. De interkwartielafstand is \(Q_3 - Q_1 = 9 - 6 = 3\) km.`,
              },
              {
                id: 'variantie',
                kind: 'number',
                prompt: 'Bereken de populatievariantie van deze scores.',
                figure: scoreDotplot,
                expected: '4',
                tolerance: 0.01,
                unit: 'punten²',
                hint: 'Het gemiddelde is 7. Kwadrateer elke afwijking en deel door N = 6, niet door 5.',
                explanation: String.raw`Het gemiddelde is \((5+5+5+9+9+9):6=7\). De afwijkingen zijn −2 (drie keer) en +2 (drie keer), dus de gekwadrateerde afwijkingen zijn 4 (zes keer): \(\sigma^2=\frac{4+4+4+4+4+4}{6}=\frac{24}{6}=4\). Je deelt door \(N=6\), niet door \(N-1=5\). De standaardafwijking is \(\sqrt{4}=2\).`,
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Bereken en vergelijk', heading: 'Werk in je schrift.',
          instructions: [
            'De fietsafstanden (km) van zes leerlingen zijn 6, 8, 8, 11, 12 en 15. Bereken het gemiddelde, de mediaan, de modus en de variatiebreedte.',
            'Gebruik dezelfde reeks 6, 8, 8, 11, 12 en 15. Bepaal Q1, Q3 en de interkwartielafstand (IQR).',
            'Bereken voor de reeks 6, 8, 8, 11, 12 en 15 de populatievariantie en de populatiestandaardafwijking. Toon alle tussenstappen.',
            'Vervang 15 door 40. De nieuwe reeks is 6, 8, 8, 11, 12 en 40. Bereken het gemiddelde en de mediaan. Welke maat verandert het sterkst? Verklaar.',
            'Een leerling berekent de populatievariantie van 6, 8, 8, 11, 12 en 15 als 54 : 5 = 10,8. Wat gaat er fout? Geef de juiste variantie en standaardafwijking.',
            'Twee koerierdiensten leveren gemiddeld even lang: 30 minuten. Dienst A heeft een standaardafwijking van 4 minuten, dienst B een standaardafwijking van 15 minuten. Welke dienst is regelmatiger? Verklaar met het gemiddelde en de standaardafwijking.',
          ],
          extraInstructions: [
            'Voeg aan de reeks 6, 8, 8, 11, 12 en 15 een extra meting van 10 toe. De reeks is dan 6, 8, 8, 10, 11, 12 en 15. Bereken het gemiddelde, de mediaan, de populatievariantie en de populatiestandaardafwijking. Wat is er veranderd?',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Bepaal de interkwartielafstand',
          prompt: 'De puntenstrook toont de scores 2, 4, 4, 5, 8, 9, 9 en 13. Wat is de interkwartielafstand (IQR)?',
          visualization: {
            type: 'dot-plot',
            values: exitSeries,
            domain: [0, 14],
            axisLabel: 'score (punten)',
          },
          options: ['4', '5', '9', '11'],
          answerIndex: 1,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
