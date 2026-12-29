// Wiskunde 1e graad A-stroom · I-Wis-a LPD 2 (Vraagstukken en problemen oplossen).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe los je een vraagstuk stap voor stap op?',
  objectives: [
    { prefix: 'Ik kan ', verb: 'gegeven en gevraagde uit een vraagstuk halen', suffix: ' en opschrijven.' },
    { prefix: 'Ik kan een schets of tabel maken en een ', verb: 'heuristiek kiezen', suffix: ' om het probleem op te lossen.' },
    { prefix: 'Ik kan mijn berekening ', verb: 'controleren', suffix: ' en het antwoord met eenheid in een antwoordzin formuleren.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'drie-schriften',
              prompt: 'Je koopt 3 schriften van € 1,85. Hoeveel moet je betalen? Welke bewerking gebruik je?',
              visualization: { type: 'arithmetic', expression: '3 * 1.85' },
              answer: String.raw`Je betaalt \(3 \times 1{,}85 = 5{,}55\), dus € 5,55. Je gebruikt een vermenigvuldiging: aantal schriften × prijs per stuk.`,
            },
            {
              id: 'gemiddelde-snelheid',
              prompt: 'Een auto rijdt 180 km in 2 uur. Hoeveel kilometer rijdt hij gemiddeld per uur? Leg uit.',
              answer: String.raw`\(180 : 2 = 90\). De auto rijdt gemiddeld \(90\) km/u: je deelt de afstand door de tijd.`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Lees, schets, reken, controleer en antwoord',
          slides: [
            { layout: 'title', title: 'Vraagstukken oplossen', subtitle: 'Lees, schets, reken, controleer en antwoord.' },
            {
              layout: 'predict', title: 'Wat reken je eerst uit?',
              question: 'Je koopt 3 schriften van € 1,85 en betaalt met € 10. Hoeveel wisselgeld krijg je? Wat reken je eerst uit?',
              revealText: 'Eerst de prijs: 3 × 1,85 = 5,55. Dan het wisselgeld: 10 − 5,55 = 4,45. Je krijgt € 4,45 terug.',
            },
            {
              layout: 'steps', title: 'Het stappenplan',
              steps: [
                { text: '1. Gegeven en gevraagde: noteer wat je weet en wat je zoekt, met de eenheden.' },
                { text: '2. Schets of tabel: maak het probleem zichtbaar.' },
                { text: '3. Kies een heuristiek en bereken stap voor stap.' },
                { text: '4. Controleer: schatting, terugrekenen of de eenheid klopt.' },
                { text: '5. Antwoordzin: schrijf een volledige zin met eenheid.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt vraagstuk: wisselgeld',
              steps: [
                { formula: String.raw`\(3 \cdot 1{,}85 = 5{,}55\)`, annotation: 'Gegeven: 3 schriften van € 1,85. Prijs = aantal × prijs per stuk = € 5,55.' },
                { formula: String.raw`\(10 - 5{,}55 = 4{,}45\)`, annotation: 'Gevraagd: wisselgeld. Betaald bedrag − prijs = € 4,45.' },
                { formula: String.raw`\(5{,}55 + 4{,}45 = 10\)`, annotation: 'Controle: prijs + wisselgeld = betaald bedrag.' },
                { formula: String.raw`\(4{,}45\)`, annotation: 'Antwoordzin: je krijgt € 4,45 wisselgeld.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Gemiddelde snelheid',
              steps: [
                { formula: String.raw`\(v = \frac{s}{t}\)`, annotation: 'Formule: snelheid = afstand : tijd.' },
                { formula: String.raw`\(v = 45 : 2{,}5 = 18\)`, annotation: 'Afstand 45 km, tijd 2,5 uur.' },
                { formula: String.raw`\(18 \cdot 2{,}5 = 45\)`, annotation: 'Controle: snelheid × tijd = afstand. Antwoordzin: de fietser rijdt gemiddeld 18 km/u.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Werken van achter naar voor',
              steps: [
                { formula: String.raw`\((x + 7) \cdot 2 = 30\)`, annotation: 'Een getal: tel er 7 bij op en verdubbel het resultaat. Uitkomst: 30.' },
                { formula: String.raw`\(x + 7 = 30 : 2 = 15\)`, annotation: 'Werk van achter naar voor: deel eerst door 2.' },
                { formula: String.raw`\(x = 15 - 7 = 8\)`, annotation: 'Trek daarna 7 af.' },
                { formula: String.raw`\((8 + 7) \cdot 2 = 30\)`, annotation: 'Controle: vul 8 in en reken vooruit.' },
              ],
            },
            {
              layout: 'steps', title: 'Kies een heuristiek',
              steps: [
                { text: 'Stappenplan: gegeven en gevraagde → schets → berekening → controle → antwoordzin.' },
                { text: 'Maak een schets of tabel: een tekening of tabel maakt het probleem zichtbaar.' },
                { text: 'Deel het probleem op in kleinere stukken.' },
                { text: 'Onderzoek een bijzonder geval of maak een schatting.' },
                { text: 'Werk van achter naar voor: vertrek van het resultaat en doe de bewerkingen in omgekeerde orde.' },
                { text: 'Schrijf alle mogelijkheden op en schrap wat niet past.' },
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
          id: 'lab', kind: 'lab', title: 'Los het vraagstuk stap voor stap op', heading: 'Werk eerst op papier.',
          prompt: 'Noteer gegeven en gevraagde op papier, kies je berekening en typ daarna elk tussenresultaat. Controleer je antwoord met de eenheid.',
          lab: {
            type: 'arithmetic',
            problems: [
              {
                id: 'wisselgeld',
                expression: '10 - 3 * 1.85',
                steps: [
                  {
                    prompt: 'Je koopt 3 schriften van € 1,85. Bereken de prijs: 3 × 1,85.',
                    expected: '3 * 1.85',
                    hint: 'Vermenigvuldig het aantal schriften met de prijs per stuk.',
                    explanation: '3 × 1,85 = 5,55. De schriften kosten € 5,55.',
                  },
                  {
                    prompt: 'Je betaalt met € 10. Bereken het wisselgeld: 10 − 5,55.',
                    expected: '10 - 5.55',
                    hint: 'Wisselgeld = betaald bedrag − prijs.',
                    explanation: '10 − 5,55 = 4,45. Je krijgt € 4,45 terug.',
                  },
                ],
              },
              {
                id: 'gemiddelde-snelheid',
                expression: '45 / 2.5',
                steps: [
                  {
                    prompt: 'Een fietser rijdt 45 km in 2,5 uur. Bereken de gemiddelde snelheid in km/u: 45 : 2,5.',
                    expected: '45 / 2.5',
                    hint: 'Gemiddelde snelheid = afstand : tijd.',
                    explanation: '45 : 2,5 = 18. De gemiddelde snelheid is 18 km/u.',
                  },
                  {
                    prompt: 'Controleer: hoeveel km rijdt de fietser aan 18 km/u in 2,5 uur? Bereken 18 × 2,5.',
                    expected: '18 * 2.5',
                    hint: 'Afstand = snelheid × tijd. Je moet terug 45 km krijgen.',
                    explanation: '18 × 2,5 = 45. De controle klopt.',
                  },
                ],
              },
              {
                id: 'tuin',
                expression: '12 * 7.5',
                steps: [
                  {
                    prompt: 'Een tuin is 12 m lang en 7,5 m breed. Bereken de oppervlakte: 12 × 7,5.',
                    expected: '12 * 7.5',
                    hint: 'Oppervlakte van een rechthoek = lengte × breedte.',
                    explanation: '12 × 7,5 = 90. De tuin is 90 m² groot.',
                  },
                  {
                    prompt: 'Eén zak graszaden is genoeg voor 15 m². Bereken hoeveel zakken je nodig hebt: 90 : 15.',
                    expected: '90 / 15',
                    hint: 'Deel de oppervlakte door 15 m² per zak.',
                    explanation: '90 : 15 = 6. Je hebt 6 zakken nodig.',
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Los op en schrijf je heuristiek op', heading: 'Kies bij elk vraagstuk een heuristiek.',
          instructions: [
            'Een leerling koopt 4 broodjes van € 1,75 en 2 flessen water van € 1,20. Hij betaalt met € 20. Hoeveel wisselgeld krijgt hij? (Heuristiek: stappenplan en opdelen.)',
            'Als je een getal met 4 vermenigvuldigt en er dan 6 bij optelt, krijg je 34. Welk getal was het? (Heuristiek: van achter naar voor werken.)',
            'Een rechthoekige tuin is 8 m lang en 5 m breed. Rondom de tuin komt een hek aan € 12 per meter. Hoeveel kost het hek? (Heuristiek: schets maken.)',
            'Zoek alle tweetallen natuurlijke getallen (groter dan 0) waarvan de som 10 is en het product 24. Maak een tabel van alle mogelijkheden en schrap wat niet past. (Heuristiek: alle mogelijkheden opschrijven en elimineren.)',
            'Een wandelaar vertrekt om 9:20 en wandelt 12 km aan 4 km/u. Hoe laat komt hij aan? (Heuristiek: tijdlijn of schets + stappenplan.)',
            'Foutenanalyse: een leerling lost dit vraagstuk op: “Een fietser rijdt 30 km in 2 uur. Wat is de gemiddelde snelheid?” Hij schrijft 30 × 2 = 60 km/u. Wat gaat er fout? Verbeter de berekening.',
          ],
          extraInstructions: [
            'Een spaarpot bevat € 15. Elke week leg je € 4 bij. Na hoeveel weken heb je minstens € 40? Maak een tabel en controleer je antwoord.',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Bereken de prijs per persoon',
          prompt: 'Zes vrienden huren samen een kajak voor 2,5 uur. De huur kost € 18 per uur. Hoeveel betaalt elke vriend?',
          visualization: { type: 'arithmetic', expression: '18 * 2.5 / 6' },
          options: ['€ 45,00', '€ 3,00', '€ 7,50', '€ 6,00'],
          answerIndex: 2,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
