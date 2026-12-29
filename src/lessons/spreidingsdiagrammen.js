// Wiskunde 2e graad · II-WisS''-d LPD 40 (spreidingsdiagrammen).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
const trendPoints = [[0, 3], [1, 6], [2, 6], [3, 8], [4, 12]]
const negativePoints = [[1, 9], [2, 8], [3, 6], [4, 5], [5, 3]]
const negative92Points = [[1, 13], [2, 10], [3, 10], [4, 9], [5, 8], [6, 3]]
const outlierPoints = [[1, 2], [2, 4], [3, 5], [4, 7], [5, 8], [6, 18]]
const parabolaPoints = [[-2, 4], [-1, 1], [0, 0], [1, 1], [2, 4]]
const secondTrendPoints = [[0, 2], [1, 2], [2, 5], [3, 6], [4, 5], [5, 7]]

export const board = {
  subject: 'Wiskunde',
  title: 'Hoe onderzoek je het verband tussen twee grootheden met een spreidingsdiagram?',
  objectives: [
    { prefix: 'Ik kan punten in een spreidingsdiagram ', verb: 'plaatsen en aflezen', suffix: ' bij twee numerieke grootheden.' },
    { prefix: 'Ik kan de trendlijn ', verb: 'gebruiken', suffix: ' om een waarde te voorspellen en het teken van de correlatie te bepalen.' },
    { prefix: 'Ik kan de sterkte van de correlatiecoëfficiënt r ', verb: 'interpreteren', suffix: ' en een niet-lineair verband herkennen.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'lijn-uit-tabel',
              prompt: 'In een tabel staan de punten (1; 4), (2; 7), (3; 10) en (4; 13). Met hoeveel stijgt y telkens als x met 1 toeneemt? Welke y hoort bij x = 5? Leg uit.',
              answer: String.raw`Bij elke stap van 1 in x stijgt y met \(7 - 4 = 3\). Het verband is \(y = 3x + 1\). Bij \(x = 5\) hoort \(y = 3 \cdot 5 + 1 = 16\).`,
            },
            {
              id: 'verband',
              prompt: 'Wat betekent een positieve correlatie tussen twee grootheden? Geef een voorbeeld.',
              answer: 'Een positieve correlatie betekent dat als de ene grootheid toeneemt, de andere gemiddeld ook toeneemt: de puntenwolk stijgt. Voorbeeld: hoe meer uren je studeert, hoe hoger het behaalde punt gemiddeld. Dat bewijst nog geen oorzaak en gevolg.',
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Van puntenwolk naar trendlijn en r',
          slides: [
            {
              layout: 'title',
              title: 'Spreidingsdiagrammen',
              subtitle: 'Twee numerieke grootheden samen in één assenstelsel: verband, trendlijn en correlatiecoëfficiënt r.',
            },
            {
              layout: 'predict', title: 'Wat is het teken van r?',
              question: 'De lengte en het gewicht van tien personen stijgen samen. Wat is het teken van de correlatiecoëfficiënt r?',
              revealText: 'Positief: als de lengte toeneemt, neemt het gewicht gemiddeld ook toe. r ligt tussen 0 en 1.',
            },
            {
              layout: 'steps', title: 'Wat is een spreidingsdiagram?',
              steps: [
                { text: 'Elk punt stelt één waarneming voor: de x-coördinaat is de eerste grootheid, de y-coördinaat de tweede.' },
                { text: 'De puntenwolk toont of er een verband is: stijgend, dalend of geen duidelijk verband.' },
                { text: 'Een uitschieter is een punt dat ver van de rest van de puntenwolk ligt.' },
                { text: 'Zet op beide assen een schaal en een label met de eenheid.' },
              ],
            },
            {
              layout: 'steps', title: 'De trendlijn en de correlatiecoëfficiënt r',
              steps: [
                { text: 'De trendlijn (rechte van de kleinste kwadraten) past zo goed mogelijk bij de puntenwolk. Je gebruikt ze om y te voorspellen voor een gegeven x.' },
                { text: 'r ligt altijd tussen −1 en 1. r > 0: positief verband (stijgende trendlijn). r < 0: negatief verband (dalende trendlijn). r = 0: geen lineair verband.' },
                { text: 'De absolute waarde |r| toont de sterkte: dicht bij 1 is sterk, ongeveer 0,5 is matig, dicht bij 0 is zwak.' },
                { text: 'Let op: r meet alleen een lineair verband. Een parabolisch verband kan r ≈ 0 hebben.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Trendlijn: voorspellen met y = 1,5x + 2',
              steps: [
                { formula: String.raw`\(y = 1{,}5x + 2\)`, annotation: 'Vergelijking van de trendlijn.' },
                { formula: String.raw`\(x = 4:\ y = 1{,}5 \cdot 4 + 2\)`, annotation: 'Vul de gegeven x in.' },
                { formula: String.raw`\(y = 6 + 2 = 8\)`, annotation: 'De trendlijn voorspelt y = 8 bij x = 4.' },
                { formula: String.raw`\(1{,}5 \cdot 0 + 2 = 2\)`, annotation: 'Bij x = 0 snijdt de trendlijn de y-as in (0; 2).' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Zo bereken je r',
              steps: [
                { formula: String.raw`\(r = \frac{\sum (x_i-\bar{x})(y_i-\bar{y})}{\sqrt{\sum (x_i-\bar{x})^2 \cdot \sum (y_i-\bar{y})^2}}\)`, annotation: 'De correlatiecoëfficiënt meet het teken en de sterkte van het lineaire verband.' },
                { formula: String.raw`\(\bar{x} = 2{,}5,\ \bar{y} = 4{,}5\)`, annotation: 'Voor de vier punten (1; 2), (2; 4), (3; 5) en (4; 7).' },
                { formula: String.raw`\(\sum (x_i-\bar{x})(y_i-\bar{y}) = 8,\quad \sum (x_i-\bar{x})^2 = 5,\quad \sum (y_i-\bar{y})^2 = 13\)`, annotation: 'De nodige sommen van de afwijkingen.' },
                { formula: String.raw`\(r = \frac{8}{\sqrt{5 \cdot 13}} \approx 0{,}99\)`, annotation: 'Sterk positief lineair verband.' },
              ],
            },
            {
              layout: 'steps', title: 'r bepalen met ICT en goed interpreteren',
              steps: [
                { text: 'GeoGebra: voer de x-waarden in kolom A en de y-waarden in kolom B in. Typ Correlatiecoëfficiënt(A1:A6, B1:B6) (Engels: CorrelationCoefficient) en maak een spreidingsdiagram van de punten.' },
                { text: 'Desmos: maak een tabel met x1 en y1, plot de punten en typ de regressie y1 ~ a·x1 + b. Desmos toont r²; het teken van r volgt uit de richting van de puntenwolk en r = teken(a)·√(r²).' },
                { text: 'Rekenmachine: zet STAT aan, voer de paren x en y in en kies LinReg(ax+b). Lees a, b en r af.' },
                { text: 'Controleer altijd het spreidingsdiagram: bij de punten (−2; 4), (−1; 1), (0; 0), (1; 1) en (2; 4) op y = x² is r = 0, hoewel er een duidelijk niet-lineair verband is. En correlatie is nog geen oorzaak en gevolg.' },
              ],
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'Teken eerst het spreidingsdiagram: twee numerieke assen met label en eenheid.',
                'De trendlijn voorspelt y voor een gegeven x.',
                'r ligt tussen −1 en 1: het teken geeft de richting, |r| de sterkte van het lineaire verband.',
                'r = 0 sluit een niet-lineair verband niet uit.',
              ],
              keyTakeaway: 'Bekijk altijd de puntenwolk samen met de trendlijn en r.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Lees en voorspel in het spreidingsdiagram',
          heading: 'Bekijk de puntenwolk en de trendlijn.',
          prompt: 'Lees de figuur, reken op papier en typ je antwoord of kies de juiste uitspraak. Druk daarna op Controleer.',
          lab: {
            type: 'data',
            tasks: [
              {
                id: 'voorspel-trendlijn',
                kind: 'number',
                prompt: 'Welke y voorspelt de trendlijn voor x = 4?',
                figure: {
                  type: 'scatter',
                  points: trendPoints,
                  trendLine: true,
                  xLabel: 'x',
                  yLabel: 'y',
                  xRange: [0, 5],
                  yRange: [0, 14],
                  title: 'Spreidingsdiagram met trendlijn',
                },
                expected: '11',
                hint: 'De trendlijn is de rechte van de kleinste kwadraten: het gemiddelde punt is (2; 7) en de helling is 2. Lees de waarde bij x = 4 op de rechte af.',
                explanation: String.raw`De trendlijn door deze punten is \(y = 2x + 3\): het gemiddelde punt is \((2; 7)\) en de helling is 2. Voor \(x = 4\): \(y = 2 \cdot 4 + 3 = 11\). Het punt \((4; 12)\) ligt boven de trendlijn, maar de voorspelling gebruikt de rechte.`,
              },
              {
                id: 'teken-correlatie',
                kind: 'choice',
                prompt: 'Welk teken heeft de correlatiecoëfficiënt r?',
                figure: {
                  type: 'scatter',
                  points: negativePoints,
                  trendLine: true,
                  xLabel: 'uren schermtijd',
                  yLabel: 'punten',
                  xRange: [0, 6],
                  yRange: [0, 10],
                  title: 'Schermtijd en punten',
                },
                choices: ['Positief (r > 0)', 'Negatief (r < 0)', 'Geen correlatie (r = 0)'],
                answerIndex: 1,
                hint: 'Als x toeneemt, wat doet y dan?',
                explanation: String.raw`De punten dalen: hoe meer uren schermtijd, hoe lager de punten. De correlatiecoëfficiënt is negatief (\(r \approx -0{,}99\)).`,
              },
              {
                id: 'sterkte-correlatie',
                kind: 'choice',
                prompt: 'Een dataset heeft correlatiecoëfficiënt r = −0,92. Welke uitspraak is juist?',
                figure: {
                  type: 'scatter',
                  points: negative92Points,
                  trendLine: true,
                  xLabel: 'x',
                  yLabel: 'y',
                  xRange: [0, 7],
                  yRange: [0, 14],
                  title: 'Spreidingsdiagram met r ≈ −0,92',
                },
                choices: [
                  'Sterk negatief lineair verband: als x toeneemt, daalt y ongeveer volgens een rechte.',
                  'Zwak negatief verband, want r is kleiner dan 0.',
                  'Sterk positief verband, want |r| is dicht bij 1.',
                  'Geen verband, want r is niet gelijk aan 1.',
                ],
                answerIndex: 0,
                hint: 'Kijk naar het teken (min) en naar de absolute waarde (0,92 is dicht bij 1).',
                explanation: String.raw`\(r = -0{,}92\): het minteken wijst op een negatief verband (dalende puntenwolk) en \(|r| = 0{,}92\) is dicht bij 1, dus het lineaire verband is sterk.`,
              },
              {
                id: 'uitschieter',
                kind: 'choice',
                prompt: 'Welk punt is een uitschieter in dit spreidingsdiagram?',
                figure: {
                  type: 'scatter',
                  points: outlierPoints,
                  xLabel: 'x',
                  yLabel: 'y',
                  xRange: [0, 7],
                  yRange: [0, 20],
                  title: 'Spreidingsdiagram met één afwijkend punt',
                },
                choices: ['(2; 4)', '(5; 8)', '(6; 18)', 'Er is geen uitschieter.'],
                answerIndex: 2,
                hint: 'Zoek het punt dat ver van de andere punten ligt.',
                explanation: 'De punten (1; 2), (2; 4), (3; 5), (4; 7) en (5; 8) stijgen regelmatig. Het punt (6; 18) ligt veel hoger dan bij die trend past (ongeveer y = 9 à 10) en is dus een uitschieter.',
              },
              {
                id: 'niet-lineair',
                kind: 'choice',
                prompt: 'De punten liggen op de parabool y = x². Wat is de correlatiecoëfficiënt ongeveer?',
                figure: {
                  type: 'scatter',
                  points: parabolaPoints,
                  xLabel: 'x',
                  yLabel: 'y',
                  xRange: [-3, 3],
                  yRange: [0, 5],
                  title: 'Spreidingsdiagram van y = x²',
                },
                choices: [
                  'Ongeveer 1, want er is een duidelijk verband.',
                  'Ongeveer 0, want het verband is niet lineair en symmetrisch.',
                  'Ongeveer −1, want de punten dalen daarna stijgen.',
                  'Ongeveer 0,5, want de helft van de punten stijgt.',
                ],
                answerIndex: 1,
                hint: 'De rechte van de kleinste kwadraten is horizontaal: de stijging links en rechts heft elkaar op.',
                explanation: String.raw`De punten liggen symmetrisch rond \(x=0\) op de parabool \(y=x^2\). De producten \((x-\bar{x})(y-\bar{y})\) heffen elkaar op: \(r=0\). Toch is er een duidelijk, niet-lineair verband; het spreidingsdiagram toont de vorm.`,
              },
              {
                id: 'tweede-trendlijn',
                kind: 'number',
                prompt: 'Welke y voorspelt de trendlijn voor x = 6?',
                figure: {
                  type: 'scatter',
                  points: secondTrendPoints,
                  trendLine: true,
                  xLabel: 'x',
                  yLabel: 'y',
                  xRange: [0, 7],
                  yRange: [0, 9],
                  title: 'Spreidingsdiagram met trendlijn',
                },
                expected: '8',
                hint: 'De trendlijn is de rechte van de kleinste kwadraten: het gemiddelde punt is (2,5; 4,5) en de helling is 1.',
                explanation: String.raw`De trendlijn door deze punten is \(y = x + 2\) (het gemiddelde punt is \((2{,}5; 4{,}5)\) en de helling is 1). Voor \(x = 6\): \(y = 6 + 2 = 8\).`,
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Onderzoek het verband', heading: 'Werk in je schrift.',
          instructions: [
            'Een leerling onderzoekt het verband tussen het aantal uren studie (x) en het behaalde punt (y). De punten zijn (1; 10), (2; 11), (3; 10), (4; 14), (5; 13) en (6; 16). Beschrijf de puntenwolk: stijgt of daalt ze? Is r positief of negatief? Bepaal r met GeoGebra of Desmos.',
            'Twee datasets hebben correlatiecoëfficiënt r = −0,92 (dataset A) en r = 0,65 (dataset B). Welke dataset heeft het sterkste lineaire verband? Verklaar met de absolute waarde van r en vermeld de richting.',
            'De regressierechte van uren studie (x) en punt (y) is y = 0,8x + 12,4. Een leerling schrijft: “Bij 5 uur studie is het punt 5 × 12,4 + 0,8.” Wat is de fout? Bereken het juiste voorspelde punt. Wat betekent het getal 12,4 en wat betekent de helling 0,8?',
            'Een dataset van tien punten ligt bijna op een stijgende rechte, behalve één punt dat veel hoger ligt. Leg uit wat dat uitschietpunt doet met de trendlijn en met r. Moet je dat punt altijd verwijderen? Leg uit.',
            'Een verband is parabolisch: de punten zijn (−2; 4), (−1; 1), (0; 0), (1; 1) en (2; 4). Leg uit waarom r = 0. Betekent r = 0 dat er geen verband is?',
            'Een ijsverkoop vergelijkt de temperatuur (°C) met het aantal verkochte ijsjes. De correlatiecoëfficiënt is r = 0,85. Is het verband positief of negatief? Is het sterk of matig? Mag je besluiten dat warmte de verkoop veroorzaakt? Verklaar.',
          ],
          extraInstructions: [
            'Gegeven de punten (0; 1), (1; 2), (2; 3) en (3; 4). Bepaal de trendlijn. Vervang daarna (3; 4) door (3; 10) en bepaal de nieuwe trendlijn en de nieuwe correlatiecoëfficiënt r met GeoGebra of met de formule. Wat is het effect van het nieuwe punt op de helling en op r?',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Interpreteer r',
          prompt: 'Voor een dataset van 15 punten vindt een leerling de correlatiecoëfficiënt r = 0,12. Welke conclusie is juist?',
          options: [
            'Er is een zwak positief lineair verband; bekijk zeker het spreidingsdiagram, want er kan een niet-lineair verband zijn.',
            'Er is een sterk positief verband, want r is positief.',
            'Er is zeker geen enkel verband, want r ligt dicht bij 0.',
            'De trendlijn daalt, want r is kleiner dan 0,5.',
          ],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
