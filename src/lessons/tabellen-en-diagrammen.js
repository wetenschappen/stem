// Wiskunde 1e graad · I-Wis-a LPD 35 (informatie uit tabellen en diagrammen).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
const sportBar = {
  type: 'bar',
  categories: ['Voetbal', 'Tennis', 'Zwemmen'],
  values: [12, 7, 9],
  baseline: 0,
  yMax: 15,
  unit: 'leerlingen',
  title: 'Sportkeuze in de klas',
}

const vervoerPie = {
  type: 'pie',
  categories: ['Bus', 'Fiets', 'Te voet'],
  values: [10, 15, 5],
  title: 'Vervoer naar school',
}

const temperatuurLine = {
  type: 'line',
  labels: ['Jan', 'Feb', 'Mrt', 'Apr', 'Mei'],
  values: [16, 18, 15, 17, 20],
  unit: '°C',
  title: 'Watertemperatuur in het zwembad',
}

export const board = {
  subject: 'Wiskunde',
  title: 'Hoe lees en bereken je gegevens uit tabellen en diagrammen?',
  objectives: [
    { prefix: 'Ik kan ', verb: 'gegevens aflezen', suffix: ' uit een tabel, een staafdiagram, een cirkeldiagram en een lijndiagram.' },
    { prefix: 'Ik kan ', verb: 'met gegevens rekenen', suffix: ' zoals een tijdsverschil, een prijs of een percentage berekenen.' },
    { prefix: 'Ik kan ', verb: 'de juiste voorstellingswijze kiezen', suffix: ' voor een situatie en mijn keuze verklaren.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'tabel-lezen',
              prompt: 'Een trein vertrekt om 08:12 in Gent en komt aan om 08:47 in Brugge. Hoeveel minuten duurt de rit? Leg uit hoe je rekent.',
              answer: String.raw`Van 08:12 tot 08:47 zijn er \(47 - 12 = 35\) minuten. Je kijkt hoeveel minuten na 8 uur vertrek en aankomst liggen en trekt de beginminuten af van de eindminuten.`,
            },
            {
              id: 'staaf-lezen',
              prompt: 'In een staafdiagram staan de sporten van een klas: voetbal 12 leerlingen, tennis 7 leerlingen en zwemmen 9 leerlingen. Welke sport heeft het grootste aantal? Hoeveel leerlingen verschil is er met de kleinste sport?',
              answer: String.raw`Voetbal heeft het grootste aantal: 12 leerlingen. De kleinste groep is tennis met 7 leerlingen. Het verschil is \(12 - 7 = 5\) leerlingen.`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Lezen en rekenen met tabellen en diagrammen',
          slides: [
            {
              layout: 'title',
              title: 'Tabellen en diagrammen',
              subtitle: 'Lees de gegevens af, reken ermee en kies de juiste voorstelling.',
            },
            {
              layout: 'predict', title: 'Welk diagram past bij een verloop in de tijd?',
              question: 'Je wilt de temperatuur per maand tonen. Kies je een tabel, een staafdiagram, een cirkeldiagram of een lijndiagram? Waarom?',
              revealText: 'Een lijndiagram: de maanden staan in tijdsvolgorde en de lijn toont hoe de temperatuur stijgt of daalt. Een staafdiagram vergelijkt losse categorieën en een cirkeldiagram toont delen van een geheel.',
            },
            {
              layout: 'steps', title: 'Eerst goed lezen: tabel en diagram',
              steps: [
                { text: 'Lees altijd de titel, de legenda, de eenheden en de opschriften van de assen. Zonder die informatie kan je een tabel of diagram verkeerd interpreteren.' },
                { text: 'In een tabel zoek je de rij en de kolom die bij de vraag horen. Controleer de eenheid: minuten, euro, leerlingen, °C …' },
                { text: 'In een staafdiagram is de hoogte van de staaf het aantal per categorie; de categorieën staan los naast elkaar.' },
                { text: 'In een cirkeldiagram toont elke sector een deel van het geheel. Alle sectoren samen zijn 100 %.' },
                { text: 'In een lijndiagram staan de punten in volgorde verbonden; zo zie je het verloop.' },
              ],
            },
            {
              layout: 'value-table', title: 'Prijslijst in de kantine',
              xLabel: 'Product', yLabel: 'Prijs',
              rows: [
                { x: 'Broodje', y: '€ 2,40' },
                { x: 'Soep', y: '€ 3,10' },
                { x: 'Koffie', y: '€ 1,80' },
              ],
              calculation: '2 broodjes + 1 soep: 2 × € 2,40 + € 3,10 = € 7,90',
              note: 'Betalen met € 10 → € 10 − € 7,90 = € 2,10 terug.',
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: van tabel naar berekening',
              steps: [
                { formula: String.raw`\(2 \times 2{,}40 = 4{,}80\)`, annotation: 'Twee broodjes kosten € 4,80.' },
                { formula: String.raw`\(4{,}80 + 3{,}10 = 7{,}90\)`, annotation: 'Samen met één soep kost het € 7,90.' },
                { formula: String.raw`\(10 - 7{,}90 = 2{,}10\)`, annotation: 'Je betaalt met € 10 en krijgt € 2,10 terug.' },
                { formula: String.raw`\(40 + 5 = 45\)`, annotation: 'Bus van 09:20 tot 10:05: 40 minuten tot 10 uur en nog 5 minuten, samen 45 minuten.' },
              ],
            },
            {
              layout: 'steps', title: 'Cirkeldiagram en lijndiagram',
              steps: [
                { text: 'Cirkeldiagram: 12 van de 40 leerlingen nemen de bus. Het percentage is 12 : 40 = 0,3 = 30 %. Het aantal en het totaal lees je in de tabel naast het diagram.' },
                { text: 'Controle: de percentages van alle sectoren samen zijn 100 %.' },
                { text: 'Lijndiagram: tussen januari (4 °C) en februari (6 °C) stijgt de temperatuur met 6 − 4 = 2 °C.' },
                { text: 'Tussen maart (11 °C) en april (8 °C) daalt ze: 8 − 11 = −3 °C. Bij een daling is nieuw − oud negatief.' },
              ],
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'Lees eerst titel, legenda, eenheden en assen.',
                'Zoek de juiste rij of kolom en controleer de eenheid.',
                'Reken stap voor stap en zet de eenheid bij je antwoord.',
              ],
              keyTakeaway: 'Een tabel of diagram geeft pas betekenis als je weet wat elke rij, staaf, sector of punt voorstelt.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Lees en bereken uit de figuren',
          heading: 'Lees eerst de figuur en reken dan.',
          prompt: 'Bekijk de figuur, reken op papier en typ je antwoord of kies de juiste uitspraak. Druk daarna op Controleer.',
          lab: {
            type: 'data',
            tasks: [
              {
                id: 'treintijd',
                kind: 'number',
                prompt: 'Hoeveel minuten duurt de rit van Gent naar Brugge?',
                figure: {
                  type: 'table',
                  headers: ['Halte', 'Tijd'],
                  rows: [['Gent', '08:12'], ['Brugge', '08:47']],
                  caption: 'Spoorboekje · trein naar Brugge',
                },
                expected: '35',
                unit: 'min',
                hint: 'Om 08:12 is het 12 minuten na 8 uur; om 08:47 is het 47 minuten na 8 uur.',
                explanation: String.raw`De tijd van 08:12 tot 08:47 is \(47 - 12 = 35\) minuten.`,
              },
              {
                id: 'prijslijst',
                kind: 'number',
                prompt: 'Hoeveel kosten 3 broodjes?',
                figure: {
                  type: 'table',
                  headers: ['Product', 'Prijs'],
                  rows: [['Broodje', '€ 2,40'], ['Soep', '€ 3,10'], ['Koffie', '€ 1,80']],
                  caption: 'Prijslijst · leerlingenrestaurant',
                },
                expected: '7,2',
                unit: '€',
                hint: 'Zoek de prijs van één broodje in de tabel en vermenigvuldig met 3.',
                explanation: String.raw`Eén broodje kost € 2,40. Drie broodjes kosten \(3 \times 2{,}40 = 7{,}20\), dus € 7,20.`,
              },
              {
                id: 'hoogste-sport',
                kind: 'choice',
                prompt: 'Welke sport heeft de meeste leerlingen?',
                figure: sportBar,
                choices: ['Voetbal', 'Tennis', 'Zwemmen'],
                answerIndex: 0,
                hint: 'Kijk welke staaf het hoogst is.',
                explanation: 'De staaf van voetbal is het hoogst: 12 leerlingen. Tennis heeft er 7 en zwemmen 9.',
              },
              {
                id: 'fiets-percentage',
                kind: 'number',
                prompt: 'Hoeveel procent van de leerlingen komt met de fiets?',
                figure: vervoerPie,
                expected: '50',
                unit: '%',
                hint: 'Tel eerst alle leerlingen op en bereken daarna 15 van 30 als percentage.',
                explanation: String.raw`Er zijn \(10+15+5=30\) leerlingen. De fietsers zijn 15 van de 30: \(\frac{15}{30} \times 100 = 50\%\).`,
              },
              {
                id: 'temperatuur-verandering',
                kind: 'number',
                prompt: 'Met hoeveel °C verandert de temperatuur van februari tot maart? Typ het getal met het juiste teken.',
                figure: temperatuurLine,
                expected: '-3',
                unit: '°C',
                hint: 'Bereken nieuw − oud: 15 − 18.',
                explanation: String.raw`Van februari (18 °C) tot maart (15 °C): \(15 - 18 = -3\). De temperatuur daalt met 3 °C; de verandering is −3 °C.`,
              },
              {
                id: 'beste-voorstelling',
                kind: 'choice',
                prompt: 'Je wilt tonen hoe het aantal bezoekers van maandag tot zaterdag verandert. Welke voorstelling kies je het best?',
                figure: {
                  type: 'table',
                  headers: ['Dag', 'Bezoekers'],
                  rows: [['Ma', 40], ['Di', 55], ['Wo', 48], ['Do', 60], ['Vr', 72], ['Za', 90]],
                  caption: 'Bezoekers van het zwembad',
                },
                choices: [
                  'Een cirkeldiagram, want je ziet elk deel van het totaal.',
                  'Een lijndiagram, want de dagen staan in volgorde en je ziet het verloop.',
                  'Een tabel zonder assen, want je wilt vooral de losse getallen tonen.',
                ],
                answerIndex: 1,
                hint: 'De dagen staan in volgorde; je wilt de verandering tonen.',
                explanation: 'Een lijndiagram verbindt de waarden in de volgorde van de dagen en toont zo het verloop. Een cirkeldiagram toont delen van een geheel (samen 100 %) en past hier niet.',
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Lees, reken en kies', heading: 'Werk in je schrift.',
          instructions: [
            'Bus 14 vertrekt om 09:20 en komt aan om 10:05. Hoeveel minuten duurt de rit? Leg uit.',
            'In de prijslijst kosten broodjes € 2,40, soep € 3,10 en koffie € 1,80. Je koopt 2 broodjes en 1 soep en betaalt met € 10. Hoeveel kost het en hoeveel krijg je terug?',
            'Een staafdiagram toont het aantal leerlingen per sport: voetbal 12, tennis 7, zwemmen 9, turnen 5. Hoeveel leerlingen doen aan een sport mee? Wat is het verschil tussen de grootste en de kleinste groep?',
            'Een cirkeldiagram toont de vervoermiddelen van 40 leerlingen: bus 12, fiets 20, te voet 8. Bereken per groep het percentage en controleer dat ze samen 100 % geven.',
            'Het aantal museumbezoekers per maand staat in een lijndiagram: jan 120, feb 150, mrt 210, apr 180, mei 260, jun 300. In welke maand zijn er het meeste bezoekers? Bereken de verandering van maart tot april (nieuw − oud).',
            'Een leerling leest in een cirkeldiagram “25 %” bij de fietsers. Er zijn 60 leerlingen. Hij schrijft: “Dus 25 leerlingen komen met de fiets.” Wat is de fout? Bereken het juiste aantal.',
          ],
          extraInstructions: [
            'Een staafdiagram van een winkel begint op de y-as bij 45. De verkoop is maandag 46, dinsdag 50 en woensdag 48 stuks. Leg uit waarom het diagram de verschillen overdrijft. Welk percentage van de getekende schaal (45 tot en met 50) is het verschil tussen maandag en dinsdag?',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Lees de puntenstrook',
          prompt: 'De puntenstrook toont de prijzen van acht broodjes. Hoeveel procent van de broodjes kostte € 3?',
          visualization: {
            type: 'dot-plot',
            values: [2, 2, 2, 2, 3, 3, 3, 4],
            domain: [0, 5],
            axisLabel: 'prijs (€)',
          },
          options: ['50 %', '33,3 %', '37,5 %', '3 %'],
          answerIndex: 2,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
