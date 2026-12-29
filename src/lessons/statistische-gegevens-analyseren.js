// Wiskunde 2e graad · II-WisS''-d LPD 39 (statistische gegevens analyseren).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
const wachtDotplot = { type: 'dotplot', values: [4, 5, 5, 6, 30], axisLabel: 'wachttijd (min)' }
const scheefDotplot = { type: 'dotplot', values: [1, 2, 2, 3, 3, 3, 4, 4, 5, 9], axisLabel: 'aantal boeken per leerling' }

export const board = {
  subject: 'Wiskunde',
  title: 'Hoe herken je misleidende diagrammen en statistische gegevens?',
  objectives: [
    { prefix: 'Ik kan misleidingen in diagrammen ', verb: 'herkennen', suffix: ', zoals een afgeknotte y-as en percentages die niet kloppen.' },
    { prefix: 'Ik kan het verschil tussen het rekenkundig gemiddelde en de mediaan ', verb: 'verklaren', suffix: ', zeker bij een uitschieter.' },
    { prefix: 'Ik kan ontbrekende informatie ', verb: 'opsporen', suffix: ' en de vorm van een verdeling beschrijven.' },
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
              prompt: 'De puntenstrook toont de wachttijden 3, 4, 4, 5 en 20 minuten. Bereken het gemiddelde en de mediaan. Welke waarde valt op?',
              visualization: {
                type: 'dot-plot', values: [3, 4, 4, 5, 20], domain: [0, 22], axisLabel: 'wachttijd (min)',
              },
              answer: String.raw`Het gemiddelde is \((3+4+4+5+20):5 = 36:5 = 7{,}2\) min. De mediaan is de middelste waarde na het ordenen: 4 min. De waarde 20 valt op: ze ligt ver van de andere vier metingen en trekt het gemiddelde omhoog.`,
            },
            {
              id: 'percentages',
              prompt: 'Een cirkeldiagram toont vier sectoren met 35 %, 25 %, 20 % en 15 %. Wat valt op? Wat zou het totaal moeten zijn?',
              answer: String.raw`De som is \(35 + 25 + 20 + 15 = 95\%\). Een cirkeldiagram stelt een geheel voor en moet samen 100 % zijn; er ontbreekt dus 5 % of er is fout afgerond.`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Misleidingen herkennen',
          slides: [
            {
              layout: 'title',
              title: 'Misleidende diagrammen en gegevens',
              subtitle: 'Kijk verder dan de vorm: controleer as, schaal, percentages en welke maat je gebruikt.',
            },
            {
              layout: 'predict', title: 'Welke staaf lijkt veel groter?',
              question: 'Een staafdiagram toont de verkoop van drie filialen: 94, 96 en 98 fietsen. De verticale as begint bij 90. Wat valt op?',
              revealText: 'De staven lijken grote verschillen te tonen, maar de verkoop verschilt maar 4 fietsen (94 tot 98). De y-as begint bij 90, waardoor de verschillen worden uitvergroot.',
            },
            {
              layout: 'steps', title: 'Vier soorten misleiding',
              steps: [
                { text: 'Afgeknotte y-as: de verticale as begint niet bij 0. Kleine verschillen lijken groot. Controleer altijd de ondergrens en de schaal van de as.' },
                { text: 'Foutief percentage: controleer of de percentages samen 100 % zijn en bereken een percentage altijd van het juiste totaal.' },
                { text: 'Verkeerde maat: bij een uitschieter is het gemiddelde niet representatief; de mediaan beschrijft de meeste waarnemingen beter.' },
                { text: 'Ontbrekende informatie: zonder legenda, eenheid, aantal waarnemingen of periode kan je een diagram niet goed interpreteren.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Gemiddelde en mediaan bij een uitschieter',
              steps: [
                { formula: String.raw`\(4,\ 5,\ 5,\ 6,\ 30\)`, annotation: 'Eerst ordenen: er zijn 5 waarden.' },
                { formula: String.raw`\(\text{gemiddelde} = \frac{4+5+5+6+30}{5} = \frac{50}{5} = 10\)`, annotation: 'De som is 50; gedeeld door 5 metingen is 10.' },
                { formula: String.raw`\(\text{mediaan} = 5\)`, annotation: 'De middelste (derde) waarde is 5.' },
                { formula: String.raw`\(10 \ne 5\)`, annotation: 'De uitschieter 30 trekt het gemiddelde omhoog; de mediaan blijft bij de meeste metingen.' },
              ],
            },
            {
              layout: 'steps', title: 'Vorm van de verdeling en uitschieters',
              steps: [
                { text: 'Klokvormig (symmetrisch): de waarden liggen rond een centrum, met ongeveer evenveel links als rechts. Gemiddelde en mediaan liggen dicht bij elkaar.' },
                { text: 'Scheef naar rechts: een lange staart van hoge waarden. Het gemiddelde is groter dan de mediaan.' },
                { text: 'Scheef naar links: een lange staart van lage waarden. Het gemiddelde is kleiner dan de mediaan.' },
                { text: 'Uitschieter: een waarde die ver van de rest ligt. Gebruik dan ook de mediaan, de kwartielen en de boxplot.' },
              ],
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'Controleer bij elk diagram waar de verticale as begint.',
                'Tel percentages op: samen 100 %, en reken altijd van het juiste totaal.',
                'Vergelijk gemiddelde en mediaan: bij een uitschieter verschillen ze sterk.',
                'Kijk of er legenda, eenheid, aantal waarnemingen en periode staan.',
              ],
              keyTakeaway: 'Vraag bij elk diagram: waar begint de as, waarop zijn de percentages berekend, welke maat past bij de data en wat ontbreekt?',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Onderzoek de misleiding en de maten',
          heading: 'Bekijk de figuur en oordeel kritisch.',
          prompt: 'Bekijk de figuur, reken op papier en kies het juiste antwoord of typ je getal. Druk daarna op Controleer.',
          lab: {
            type: 'data',
            tasks: [
              {
                id: 'afgeknotte-as',
                kind: 'choice',
                prompt: 'Wat misleidt in dit staafdiagram?',
                figure: {
                  type: 'bar',
                  categories: ['Winkel A', 'Winkel B', 'Winkel C'],
                  values: [94, 96, 98],
                  baseline: 90,
                  yMax: 100,
                  unit: 'fietsen',
                  title: 'Verkochte fietsen in drie winkels',
                },
                choices: [
                  'De verticale as begint bij 90 in plaats van bij 0, dus de verschillen lijken veel groter.',
                  'De percentages tellen niet op tot 100 %.',
                  'De waarde 90 is een uitschieter in de gegevens.',
                  'De mediaan ligt ver van het gemiddelde.',
                ],
                answerIndex: 0,
                hint: 'Kijk waar de verticale as begint en vergelijk met de getallen 94, 96 en 98.',
                explanation: String.raw`De y-as begint bij 90: de staven verschillen maar 2 fietsen per stap, maar lijken bijna de volledige hoogte te verschillen. Het gemiddelde en de mediaan van 94, 96 en 98 zijn beide 96; 90 is geen meting maar de ondergrens van de as.`,
              },
              {
                id: 'gemiddelde',
                kind: 'number',
                prompt: 'Bereken het rekenkundig gemiddelde van de wachttijden.',
                figure: wachtDotplot,
                expected: '10',
                unit: 'min',
                hint: 'Tel alle waarden op en deel door 5.',
                explanation: String.raw`De som is \(4+5+5+6+30=50\). Er zijn 5 metingen: \(50 : 5 = 10\) min.`,
              },
              {
                id: 'mediaan',
                kind: 'number',
                prompt: 'Bepaal de mediaan van de wachttijden.',
                figure: wachtDotplot,
                expected: '5',
                unit: 'min',
                hint: 'Orden de waarden en neem de middelste.',
                explanation: String.raw`Geordend: 4, 5, 5, 6, 30. De middelste waarde is 5 min.`,
              },
              {
                id: 'welke-maat',
                kind: 'choice',
                prompt: 'Welke maat beschrijft de meeste wachttijden beter?',
                figure: wachtDotplot,
                choices: [
                  'De mediaan (5 min), want 30 is een uitschieter en trekt het gemiddelde omhoog.',
                  'Het gemiddelde (10 min), want je gebruikt dan alle metingen.',
                  'De variatiebreedte (26 min), want die beschrijft één typische wachttijd.',
                  'De modus (30 min), want de grootste waarde valt op.',
                ],
                answerIndex: 0,
                hint: 'Vier van de vijf wachttijden liggen tussen 4 en 6 minuten.',
                explanation: 'De mediaan is 5 min: vier van de vijf metingen liggen tussen 4 en 6 minuten. De 30 trekt het gemiddelde naar 10 omhoog en maakt de variatiebreedte 26 groot. De modus is 5 (twee keer), niet 30.',
              },
              {
                id: 'scheve-verdeling',
                kind: 'choice',
                prompt: 'Welke vorm heeft deze verdeling?',
                figure: scheefDotplot,
                choices: [
                  'Klokvormig (symmetrisch), met het gemiddelde in het midden.',
                  'Scheef naar rechts, met een lange staart van hoge waarden.',
                  'Scheef naar links, met een lange staart van lage waarden.',
                  'Uniform, want elke waarde komt even vaak voor.',
                ],
                answerIndex: 1,
                hint: 'Kijk aan welke kant de waarden ver van het centrum liggen.',
                explanation: String.raw`De waarden zijn 1, 2, 2, 3, 3, 3, 4, 4, 5 en 9. De waarde 9 ligt ver van de rest: er is een lange staart naar rechts. Het gemiddelde is 3,6 en de mediaan is 3; het gemiddelde is groter dan de mediaan. Dat past bij een rechtsscheve verdeling.`,
              },
              {
                id: 'ontbrekende-info',
                kind: 'choice',
                prompt: 'Wat is het probleem met deze tabel van een cirkeldiagram?',
                figure: {
                  type: 'table',
                  headers: ['Categorie', 'Percentage'],
                  rows: [['Bus', '35 %'], ['Fiets', '25 %'], ['Te voet', '20 %'], ['Step', '15 %']],
                  caption: 'Vervoermiddelen van de leerlingen (afgerond)',
                },
                choices: [
                  'De som van de percentages is 95 % in plaats van 100 %; er ontbreekt dus 5 % of er is fout afgerond.',
                  'Er ontbreekt een legenda: zonder legenda weet je niet welke sector bij welke categorie hoort.',
                  'De percentages zijn niet omgerekend naar aantallen; daarom kan je geen cirkeldiagram tekenen.',
                  'De kleinste sector is 15 % en dat is te klein om te tekenen.',
                ],
                answerIndex: 0,
                hint: 'Tel de percentages op.',
                explanation: '35 + 25 + 20 + 15 = 95 %. Een volledig cirkeldiagram telt 360° en 100 %; er ontbreekt 5 % of de percentages zijn verkeerd afgerond.',
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Analyseer de gegevens', heading: 'Werk in je schrift.',
          instructions: [
            'Een staafdiagram toont de verkoop per filiaal: A 94, B 96 en C 98 fietsen. De y-as loopt van 90 tot 100. Wat misleidt? Bereken het echte verschil tussen C en A en hoeveel keer hoger staaf C visueel lijkt (hoogte boven de baseline 90).',
            'De wachttijden (min) zijn 4, 5, 5, 6, 8 en 30. Bereken het gemiddelde, de mediaan, de modus, Q1, Q3 en de IQR. Welke maten beschrijven de meeste wachttijden het best? Verklaar.',
            'Een cirkeldiagram van 40 leerlingen heeft de aantallen bus 12, fiets 20 en te voet 8. Een leerling noteerde de percentages bus 25 %, fiets 50 % en te voet 25 %. Controleer elk percentage en verbeter.',
            'De scores zijn 2, 3, 3, 3, 4, 4, 5, 5, 6 en 15. Bereken het gemiddelde en de mediaan. Beschrijf de vorm van de verdeling en wijs de uitschieter aan.',
            'Twee klassen hebben beide een gemiddelde van 7. In klas A is de mediaan 7; in klas B is de mediaan 6. In welke klas is het gemiddelde waarschijnlijk opgetrokken door een hoge uitschieter? Leg uit.',
            'Een leerling ziet “35 %” bij de bus in een cirkeldiagram van 80 leerlingen en schrijft: “Dus 35 leerlingen nemen de bus.” Wat is de fout? Bereken het juiste aantal.',
          ],
          extraInstructions: [
            'Neem de reeks 4, 5, 5, 6 en 30. Vervang 30 door 8. Bereken het nieuwe gemiddelde en de nieuwe mediaan. Leg uit waarom het gemiddelde zoveel daalt en de mediaan niet verandert.',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Beoordeel de verdeling',
          prompt: 'De puntenstrook toont de scores van acht leerlingen: 3, 4, 4, 4, 5, 5, 6 en 20. Welke uitspraak is juist?',
          visualization: {
            type: 'dot-plot',
            values: [3, 4, 4, 4, 5, 5, 6, 20],
            domain: [0, 22],
            axisLabel: 'score (punten)',
          },
          options: [
            'Het gemiddelde is groter dan de mediaan door de uitschieter 20.',
            'Het gemiddelde en de mediaan zijn gelijk, want de verdeling is symmetrisch.',
            'De mediaan is groter dan het gemiddelde, omdat 4 drie keer voorkomt.',
            'De uitschieter 20 verandert de mediaan, maar niet het gemiddelde.',
          ],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
