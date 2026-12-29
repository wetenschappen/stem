// Wiskunde 1e graad A-stroom · I-Wis-a LPD 17 (afronden en schatten).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe rond je af en hoe schat je een uitkomst?',
  objectives: [
    { prefix: 'Ik kan ', verb: 'een getal afronden', suffix: ' op eenheden, tienden of honderdsten.' },
    { prefix: 'Ik kan ', verb: 'zinvol afronden in een context', suffix: ' zoals geld of aantallen personen.' },
    { prefix: 'Ik kan ', verb: 'een uitkomst schatten', suffix: ' met ronde getallen en die schatting gebruiken als controle.' },
  ],
  tools: {
    rekenmachine: {
      title: 'Uitkomst controleren',
      link: { label: 'GeoGebra rekenmachine', href: 'https://www.geogebra.org/scientific' },
      instruction: 'Gebruik een komma voor decimalen en vergelijk de exacte uitkomst met je schatting.',
    },
  },
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Haal op wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'afronden',
              prompt: 'Rond 3,456 af op één cijfer na de komma en op twee cijfers na de komma.',
              visualization: { type: 'arithmetic', expression: '3,456' },
              answer: '3,5 en 3,46. Voor één cijfer na de komma kijk je naar de tweede decimaal (5): 5 is 5 of meer, dus 3,4 wordt 3,5. Voor twee cijfers na de komma kijk je naar de derde decimaal (6): 6 is 5 of meer, dus 3,45 wordt 3,46.',
            },
            {
              id: 'schatten',
              prompt: 'Schat 39 · 21 door beide factoren af te ronden op een tiental. Klopt de schatting als de exacte uitkomst 819 is?',
              answer: '40 · 20 = 800. De exacte uitkomst 819 ligt dicht bij 800, dus de schatting bevestigt de orde van grootte. Een schatting is niet exact: ze dient om fouten zoals een vergeten nul of een verkeerde bewerking op te sporen.',
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Afronden en schatten',
          slides: [
            {
              layout: 'title', title: 'Afronden en schatten',
              subtitle: 'Kijk naar het eerste cijfer dat wegvalt.',
            },
            {
              layout: 'predict', title: 'Rond 4,96 af op de eenheid: 4 of 5?',
              question: 'Rond 4,96 af op de eenheid. Is de uitkomst 4 of 5?',
              revealText: '5. De eenheid is 4 en het eerste cijfer dat wegvalt is de tiende: 9. Omdat 9 ≥ 5, wordt de eenheid één groter: 4 wordt 5.',
            },
            {
              layout: 'definition', title: 'Afronden',
              term: 'Afronden',
              formula: 'Kijk naar het eerste cijfer dat wegvalt.',
              explanation: 'Om af te ronden op een bepaalde plaats kijk je alleen naar het eerste cijfer rechts van die plaats.',
              conditions: [
                'Cijfer 0, 1, 2, 3 of 4 (kleiner dan 5): het cijfer ervoor blijft gelijk.',
                'Cijfer 5, 6, 7, 8 of 9 (5 of groter): het cijfer ervoor wordt één groter.',
                'Op eenheden: kijk naar de tienden. Op tienden: kijk naar de honderdsten. Op honderdsten: kijk naar de duizendsten.',
                'Rond pas op het einde af, niet bij tussenstappen.',
              ],
              examples: [
                { formula: '3,147 op tienden → 3,1', note: 'de honderdsten 4 is kleiner dan 5' },
                { formula: '3,147 op honderdsten → 3,15', note: 'de duizendsten 7 is 5 of meer' },
                { formula: '17,382 op tienden → 17,4', note: 'de honderdsten 8 is 5 of meer' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Afronden op verschillende plaatsen: 17,382',
              steps: [
                { formula: String.raw`\(17,382 \approx 17,4\)`, annotation: 'Op één cijfer na de komma (tienden): kijk naar 8, dus 17,3 wordt 17,4.' },
                { formula: String.raw`\(17,382 \approx 17,38\)`, annotation: 'Op twee cijfers na de komma (honderdsten): kijk naar 2, dus blijft 17,38.' },
                { formula: String.raw`\(17,382 \approx 17\)`, annotation: 'Op de eenheid: kijk naar 3, dus kleiner dan 5: blijft 17.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Zinvol afronden in contexten',
              steps: [
                { formula: String.raw`\(29 : 6 = 4,833\ldots\)`, annotation: '29 leerlingen verdelen over busjes van 6.' },
                { formula: String.raw`\(4,833\ldots \rightarrow 5\)`, annotation: 'Je hebt 5 busjes nodig: 4 busjes zijn te weinig (4 · 6 = 24). Rond hier naar boven af.' },
                { formula: String.raw`\(12,346 \rightarrow 12,35\)`, annotation: 'Geld rond je af op centen (twee cijfers na de komma): de duizendsten 6 is 5 of meer.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Schatten om te controleren: 48,7 · 21,2',
              steps: [
                { formula: String.raw`\(48,7 \approx 50\)`, annotation: 'Rond af op een tiental.' },
                { formula: String.raw`\(21,2 \approx 20\)`, annotation: 'Rond af op een tiental.' },
                { formula: String.raw`\(50 \cdot 20 = 1000\)`, annotation: 'De schatting is 1000.' },
                { formula: String.raw`\(48,7 \cdot 21,2 = 1032,44\)`, annotation: 'Exact: 1032,44. De schatting 1000 ligt dichtbij, dus de uitkomst is aannemelijk: afgerond op de eenheid 1032.' },
              ],
            },
            {
              layout: 'steps', title: 'Schatten om te controleren',
              steps: [
                { text: 'Rond de getallen af op ronde getallen (tientallen, honderdtallen, eenheden) en reken eenvoudig verder.' },
                { text: 'Vergelijk de schatting met de exacte uitkomst: ze moeten in dezelfde orde van grootte liggen.' },
                { text: 'Een schatting is geen exact antwoord; ze dient om grove fouten op te sporen, zoals een vergeten nul of een verkeerde bewerking.' },
                { text: 'Rond pas op het einde af als je een afgerond exact antwoord nodig hebt.' },
              ],
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'Afronden: kijk naar het eerste cijfer dat wegvalt. Kleiner dan 5: blijft; 5 of groter: één omhoog.',
                'Geld: afronden op centen (twee cijfers na de komma).',
                'Aantallen in context (busjes, personen): rond zinvol naar boven of naar beneden af.',
                'Schatten: ronde getallen gebruiken om de uitkomst te controleren.',
              ],
              keyTakeaway: 'Schat eerst en reken daarna exact; zo zie je meteen of je uitkomst aannemelijk is.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Rond af en schat',
          heading: 'Reken eerst op papier.',
          prompt: 'Werk elke stap eerst op papier uit. Typ decimalen met een komma en druk op Controleer.',
          lab: {
            type: 'arithmetic',
            problems: [
              {
                id: 'rond-tiende',
                expression: '17,382',
                steps: [
                  {
                    prompt: String.raw`Rond \(17,382\) af op één cijfer na de komma. Typ het afgeronde getal.`,
                    expected: '17,4',
                    hint: 'Kijk naar het eerste cijfer dat wegvalt: 8 (honderdsten).',
                    explanation: '17,382: de honderdsten 8 is 5 of meer, dus 17,3 wordt 17,4.',
                  },
                ],
              },
              {
                id: 'rond-eenheid',
                expression: '2,95',
                steps: [
                  {
                    prompt: String.raw`Rond \(2,95\) af op de eenheid. Typ het afgeronde getal.`,
                    expected: '3',
                    hint: 'Kijk naar de tiende: 9 is 5 of meer.',
                    explanation: '2,95: de tiende is 9, dus rond je 2 af naar boven: 3.',
                  },
                ],
              },
              {
                id: 'schatten',
                expression: '48,7 * 21,2',
                steps: [
                  {
                    prompt: String.raw`Schat \(48,7 \cdot 21,2\): rond beide factoren af op een tiental en vermenigvuldig. Typ de berekening, bijvoorbeeld 50 * 20.`,
                    expected: '50 * 20',
                    hint: '48,7 ≈ 50 en 21,2 ≈ 20.',
                    explanation: 'De schatting is 50 · 20 = 1000.',
                  },
                ],
              },
              {
                id: 'exact-en-afronden',
                expression: '48,7 * 21,2',
                steps: [
                  {
                    prompt: String.raw`Bereken nu de exacte uitkomst: \(48,7 \cdot 21,2\).`,
                    expected: '48,7 * 21,2',
                    hint: 'Vermenigvuldig beide decimale getallen.',
                    explanation: '48,7 · 21,2 = 1032,44.',
                  },
                  {
                    prompt: 'Rond de exacte uitkomst af op de eenheid. Typ het afgeronde getal.',
                    expected: '1032',
                    hint: 'Kijk naar de tiende: 4 is kleiner dan 5.',
                    explanation: '1032,44 afgerond op de eenheid is 1032. De schatting 1000 lag dichtbij.',
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Rond af en schat', heading: 'Reken in je schrift.',
          instructions: [
            String.raw`Rond af op de eenheid: \(7,62\), \(7,48\) en \(7,5\).`,
            String.raw`Rond af op één cijfer na de komma: \(3,247\) en \(3,253\). Rond \(3,247\) daarna ook af op twee cijfers na de komma.`,
            String.raw`Rond in euro's af op centen: \(12,346\) euro en \(5,995\) euro.`,
            String.raw`Schat eerst met ronde getallen en bereken daarna exact: \(31,8 \cdot 19,4\).`,
            'Een klas van 32 leerlingen gaat met busjes van 7 zitplaatsen naar een museum. Hoeveel busjes heb je minstens nodig? Reken uit en concludeer.',
            'Een leerling schrijft: "Rond 3,456 af op één cijfer na de komma: 3,4, want het eerste cijfer na de komma is 4." En hij schrijft "48,7 × 21,2 = 1000" als exacte uitkomst. Wat gaat er in beide zinnen fout? Verbeter.',
          ],
          extraInstructions: [
            'Een doos bevat 1250 stickers. Je vult zakjes met 24 stickers. Hoeveel volledige zakjes kun je vullen en hoeveel stickers blijven over? Moet je hier naar boven of naar beneden afronden?',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Rond af',
          prompt: String.raw`Rond \(2,347\) af op twee cijfers na de komma.`,
          visualization: { type: 'arithmetic', expression: '2,347' },
          options: [
            String.raw`\(2,34\)`,
            String.raw`\(2,35\)`,
            String.raw`\(2,3\)`,
            String.raw`\(2,4\)`,
          ],
          answerIndex: 1,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
