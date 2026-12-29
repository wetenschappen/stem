// Wiskunde 2e graad doorstroomfinaliteit · II-WisS''-d LPD 12 (onderlinge ligging in de ruimte).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
const cube = () => ({
  type: 'solid',
  shape: 'cube',
  labels: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
  description: 'Kubus ABCD.EFGH met ondervlak ABCD en bovenvlak EFGH. A ligt onder E, B onder F, C onder G en D onder H.',
})

export const board = {
  subject: 'Wiskunde',
  title: 'Hoe bepaal je de onderlinge ligging van rechten en vlakken in de ruimte?',
  objectives: [
    { prefix: 'Ik kan de onderlinge ligging van twee rechten ', verb: 'bepalen', suffix: ' in de ruimte: snijdend, evenwijdig, kruisend of samenvallend.' },
    { prefix: 'Ik kan de ligging van een rechte en een vlak ', verb: 'bepalen', suffix: ' in een kubus.' },
    { prefix: 'Ik kan de onderlinge ligging van twee vlakken ', verb: 'bepalen', suffix: ' en hun snijlijn benoemen.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'evenwijdig-kruisend',
              prompt: 'Wat betekent het dat twee rechten evenwijdig zijn? En wat is het verschil met kruisende rechten?',
              answer: 'Twee rechten zijn evenwijdig als ze in hetzelfde vlak liggen en elkaar nooit snijden: ze hebben overal dezelfde afstand, zoals AB en EF in een kubus. Kruisende rechten snijden elkaar ook niet, maar ze liggen niet in hetzelfde vlak, zoals AB en CG in een kubus. Samenvallende rechten vallen volledig op elkaar.',
            },
            {
              id: 'rechte-vlak',
              prompt: 'Wanneer is een rechte evenwijdig met een vlak? Wat is het verschil met een rechte die in het vlak ligt?',
              answer: 'Een rechte is (strikt) evenwijdig met een vlak als ze geen enkel punt met dat vlak gemeen heeft. Als elk punt van de rechte in het vlak ligt, dan ligt de rechte in het vlak. Een rechte kan een vlak ook snijden, eventueel loodrecht.',
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Onderlinge ligging in de ruimte',
          slides: [
            {
              layout: 'title', title: 'Onderlinge ligging in de ruimte',
              subtitle: 'Rechten, vlakken en hun snijpunten bekeken in de kubus ABCD.EFGH.',
            },
            {
              layout: 'predict', title: 'Welke ligging in de kubus?',
              question: 'In de kubus ABCD.EFGH: welke ligging hebben de ribben AB en CG? En de ribben AB en EF?',
              revealText: 'AB en EF zijn evenwijdig: ze liggen in het vlak ABEF en snijden elkaar nooit. AB en CG zijn kruisend: ze snijden elkaar niet en liggen niet in hetzelfde vlak.',
            },
            {
              layout: 'definition', title: 'Twee rechten in de ruimte',
              term: 'Onderlinge ligging van twee rechten',
              explanation: 'Twee rechten in de ruimte kunnen elkaar snijden, evenwijdig zijn of kruisend zijn.',
              conditions: [
                'Snijdend: ze hebben precies één gemeenschappelijk punt, bijvoorbeeld AB en BC in B.',
                'Evenwijdig: ze liggen in één vlak en snijden elkaar nooit, bijvoorbeeld AB en EF. Strikt evenwijdig betekent geen enkel gemeenschappelijk punt; samenvallend betekent dezelfde rechte.',
                'Kruisend: ze snijden elkaar niet en liggen niet in hetzelfde vlak, bijvoorbeeld AB en CG.',
                'Loodrecht snijdend: ze snijden elkaar in een rechte hoek van 90°, bijvoorbeeld AB en AE in A.',
              ],
            },
            {
              layout: 'properties', title: 'Rechte en vlak, en twee vlakken',
              properties: [
                { label: 'Rechte in een vlak', value: 'Alle punten van de rechte liggen in het vlak.' },
                { label: 'Rechte evenwijdig met een vlak', value: 'De rechte en het vlak hebben geen enkel punt gemeen.' },
                { label: 'Rechte snijdt een vlak', value: 'Ze hebben precies één snijpunt. Staat de rechte loodrecht op het vlak, dan staat ze loodrecht op elke rechte in het vlak door dat snijpunt.' },
                { label: 'Twee vlakken', value: 'Ze vallen samen, zijn evenwijdig (geen snijpunten) of snijden elkaar in een snijlijn.' },
                { label: 'Kubus ABCD.EFGH', value: 'Ondervlak ABCD, bovenvlak EFGH, zijvlakken ABFE, BCGF, CDHG en DAEH.' },
              ],
            },
            {
              layout: 'steps', title: 'De kubus als model',
              steps: [
                { text: 'Teken de kubus met ondervlak ABCD en bovenvlak EFGH: A onder E, B onder F, C onder G en D onder H.' },
                { text: 'Loodrecht snijdend: AB en AE snijden elkaar in A; AB en BC snijden elkaar in B.' },
                { text: 'Evenwijdig: AB en EF, AB en CD, AB en GH.' },
                { text: 'Kruisend: AB en CG, AB en DH.' },
                { text: 'Twee vlakken: ABCD ∥ EFGH; de vlakken ABFE en BCGF snijden elkaar in de rechte BF.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: ligging in de kubus',
              steps: [
                { formula: String.raw`\(AB \parallel EF\)`, annotation: 'Ze liggen in het vlak ABFE en snijden elkaar nooit.' },
                { formula: String.raw`\(AB \perp AE\)`, annotation: 'Ze snijden elkaar in A onder 90°.' },
                { formula: String.raw`\(AB \text{ en } CG \text{ kruisend}\)`, annotation: 'Geen gemeenschappelijk punt en niet in hetzelfde vlak.' },
                { formula: String.raw`\(AB \parallel \text{vlak } EFGH\)`, annotation: 'AB is evenwijdig met EF in het vlak EFGH en heeft geen punt met dat vlak gemeen.' },
              ],
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'Twee rechten: snijdend (één punt), evenwijdig (zelfde vlak, geen punt), kruisend (verschillende vlakken, geen punt) of samenvallend.',
                'Loodrecht snijdend: de hoek is 90°, bijvoorbeeld AB en AE.',
                'Rechte en vlak: de rechte ligt in het vlak, is evenwijdig met het vlak of snijdt het vlak in één punt.',
                'Twee vlakken: samenvallend, evenwijdig of snijdend in een snijlijn.',
                'In de kubus ABCD.EFGH: ondervlak ABCD en bovenvlak EFGH zijn evenwijdig.',
              ],
              keyTakeaway: 'Kijk altijd naar twee dingen: hebben ze een gemeenschappelijk punt, en liggen ze in hetzelfde vlak?',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Bepaal de ligging in de kubus', heading: 'Bekijk de kubus ABCD.EFGH en bepaal de ligging.',
          prompt: 'Gebruik de kubus: ondervlak ABCD, bovenvlak EFGH, A onder E, B onder F, C onder G, D onder H. Kies of bereken je antwoord en druk op Controleer.',
          lab: {
            type: 'geometry',
            tasks: [
              {
                id: 'ribben-kruisend',
                kind: 'choice',
                prompt: 'Wat is de onderlinge ligging van de ribben AB en CG?',
                figure: cube(),
                choices: ['Evenwijdig', 'Snijdend', 'Kruisend', 'Samenvallend'],
                answerIndex: 2,
                hint: 'Liggen AB en CG in hetzelfde vlak? Hebben ze een gemeenschappelijk punt?',
                explanation: 'AB ligt in het ondervlak ABCD en CG is een verticale ribbe. De twee ribben hebben geen gemeenschappelijk punt en zijn niet evenwijdig: ze liggen in verschillende vlakken. AB en CG zijn kruisend.',
              },
              {
                id: 'vlak-evenwijdig',
                kind: 'choice',
                prompt: 'Welke rechte is evenwijdig met het vlak ABCD?',
                figure: cube(),
                choices: ['AE', 'EF', 'BC', 'CG'],
                answerIndex: 1,
                hint: 'Zoek een rechte met dezelfde richting als een rechte in het vlak ABCD die het vlak zelf niet raakt.',
                explanation: 'EF is evenwijdig met AB (en AB ligt in het vlak ABCD). EF heeft geen enkel punt gemeen met het vlak ABCD: EF is evenwijdig met het vlak ABCD. AE en CG snijden het vlak loodrecht (in A en in C) en BC ligt in het vlak.',
              },
              {
                id: 'aantal-evenwijdig',
                kind: 'number',
                prompt: 'Hoeveel ribben van de kubus zijn evenwijdig met ribbe AB (zonder AB zelf)? Typ alleen het getal.',
                figure: cube(),
                expected: '3',
                unit: 'ribben',
                hint: 'Zoek alle ribben met dezelfde richting als AB: in het ondervlak en in het bovenvlak.',
                explanation: 'CD (in het ondervlak), EF en GH (in het bovenvlak) zijn evenwijdig met AB. Dat zijn 3 ribben.',
              },
              {
                id: 'rechte-vlak-evenwijdig',
                kind: 'choice',
                prompt: 'Wat is de onderlinge ligging van de rechte AB en het vlak EFGH?',
                figure: cube(),
                choices: [
                  'De rechte AB snijdt het vlak EFGH loodrecht.',
                  'De rechte AB is evenwijdig met het vlak EFGH.',
                  'De rechte AB ligt in het vlak EFGH.',
                  'De rechte AB snijdt het vlak EFGH onder een scherpe hoek.',
                ],
                answerIndex: 1,
                hint: 'AB en EF zijn evenwijdig en EF ligt in het vlak EFGH. Heeft AB een punt gemeen met dat vlak?',
                explanation: 'AB is evenwijdig met EF die in het bovenvlak EFGH ligt. AB heeft geen enkel punt gemeen met EFGH: AB is evenwijdig met het vlak EFGH.',
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Redeneer in de kubus', heading: 'Werk in je schrift.',
          instructions: [
            'In de kubus ABCD.EFGH: bepaal de onderlinge ligging van AB en EF; AB en CG; AB en BC; AB en AE.',
            'Een kubusvormig blok hout heeft de ribben van de kubus ABCD.EFGH. Hoeveel ribben zijn evenwijdig met AE (zonder AE zelf)? Welke?',
            'In de kubus: welke vlakken zijn evenwijdig met ABCD? Welke zijvlakken snijden elkaar in de rechte BF?',
            'Bepaal de ligging van de rechte AE en het vlak BCGF. Leg uit.',
            'Wat is het verschil tussen twee evenwijdige en twee samenvallende vlakken? Geef een voorbeeld uit de kubus.',
            'Een leerling zegt: AB en CG zijn evenwijdig, want ze kruisen elkaar niet in de tekening. Wat is fout?',
          ],
          extraInstructions: [
            'In een kubus: hoeveel ribben zijn er evenwijdig met AB, hoeveel snijden AB, en hoeveel zijn er kruisend met AB? Tel ze op en controleer dat je alle 11 andere ribben hebt.',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Rechte en vlak in de kubus',
          prompt: 'In de kubus ABCD.EFGH: wat is de onderlinge ligging van de rechte CG en het vlak ABCD?',
          options: [
            'De rechte CG ligt in het vlak ABCD.',
            'De rechte CG is evenwijdig met het vlak ABCD.',
            'De rechte CG snijdt het vlak ABCD loodrecht in C.',
            'De rechte CG snijdt het vlak ABCD in B.',
          ],
          answerIndex: 2,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
