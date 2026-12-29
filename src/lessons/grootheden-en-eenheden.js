// Wiskunde 1e graad A-stroom · I-Wis-a LPD 5 (Grootheden en eenheden).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe herleid je grootheden en eenheden correct?',
  objectives: [
    { prefix: 'Ik kan de gepaste ', verb: 'grootheid en eenheid kiezen', suffix: ' bij lengte, oppervlakte, volume of inhoud, massa en tijd.' },
    { prefix: 'Ik kan courante eenheden ', verb: 'herleiden', suffix: ' met de juiste factor: × 10, × 100 of × 1000.' },
    { prefix: 'Ik kan het verband tussen ', verb: 'volume en inhoud gebruiken', suffix: ' met 1 dm³ = 1 L en 1 m³ = 1000 L.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'meter-en-vierkante-meter',
              prompt: 'Hoeveel centimeter is 1 meter? En hoeveel vierkante centimeter is 1 vierkante meter? Leg uit.',
              visualization: { type: 'arithmetic', expression: '100 * 100' },
              answer: String.raw`1 m = 100 cm. Voor 1 m² vermenigvuldig je twee lengtes: \(1\text{ m} \times 1\text{ m} = 100\text{ cm} \times 100\text{ cm} = 10\,000\text{ cm}^2\). Dus 1 m² = 10 000 cm².`,
            },
            {
              id: 'bank-schatten',
              prompt: 'Schat de lengte van je bank in de klas: in welke eenheid en hoeveel? En de oppervlakte van het bankblad? Leg uit waarom je schatting redelijk is.',
              answer: 'Een bank is ongeveer 1,8 m (180 cm) lang en 45 cm breed. Het bankblad is ongeveer 180 cm × 45 cm = 8100 cm² = 0,81 m². Een lengte schat je in m of cm, een oppervlakte in m² of cm²: dat zijn verschillende grootheden met verschillende eenheden.',
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Kies de juiste eenheid en herleid',
          slides: [
            { layout: 'title', title: 'Grootheden en eenheden', subtitle: 'Kies de juiste eenheid en herleid met de juiste factor.' },
            {
              layout: 'predict', title: 'Van liter naar kubieke centimeter',
              question: 'Een fles water bevat 1,5 L. Hoeveel dm³ en hoeveel cm³ is dat?',
              revealText: '1 L = 1 dm³, dus 1,5 L = 1,5 dm³. Omdat 1 dm³ = 1000 cm³, is 1,5 L = 1500 cm³.',
            },
            {
              layout: 'steps', title: 'Grootheid en eenheid horen bij elkaar',
              steps: [
                { text: 'Een grootheid is wat je meet: lengte, oppervlakte, volume of inhoud, massa, tijd.' },
                { text: 'Een eenheid is waarmee je meet: m, m², m³, L, kg, s.' },
                { text: 'Schrijf altijd de eenheid: 3,5 km, niet 3,5.' },
                { text: 'Kies een gepaste eenheid: de lengte van een bank in m, de inhoud van een emmer in L.' },
              ],
            },
            {
              layout: 'steps', title: 'Trappen en factoren',
              steps: [
                { text: 'Lengte: km → m → dm → cm → mm, elke trap × 10 (van km naar m is het × 1000).' },
                { text: 'Oppervlakte: km² → m² → dm² → cm² → mm², elke trap × 100.' },
                { text: 'Volume: m³ → dm³ → cm³, elke trap × 1000.' },
                { text: 'Inhoud: L → dL → cL → mL, elke trap × 10; 1 dm³ = 1 L en 1 cm³ = 1 mL.' },
                { text: 'Massa: kg → g → mg, elke trap × 1000; 1 ton = 1000 kg.' },
                { text: 'Tijd: 1 h = 60 min en 1 min = 60 s.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: 3,5 km naar meter',
              steps: [
                { formula: String.raw`\(3{,}5 \text{ km}\)`, annotation: 'Vertrek: 3,5 km.' },
                { formula: String.raw`\(3{,}5 \cdot 1000 = 3500\)`, annotation: 'km → m is drie trappen van 10: × 10 × 10 × 10 = × 1000.' },
                { formula: String.raw`\(3500 \text{ m}\)`, annotation: '3,5 km = 3500 m.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: 2,5 m² naar cm²',
              steps: [
                { formula: String.raw`\(2{,}5 \text{ m}^2\)`, annotation: 'Vertrek: 2,5 m².' },
                { formula: String.raw`\(2{,}5 \cdot 100 \cdot 100\)`, annotation: 'm² → dm² → cm²: twee trappen, elke trap × 100.' },
                { formula: String.raw`\(2{,}5 \cdot 10\,000 = 25\,000\)`, annotation: '2,5 × 10 000 = 25 000.' },
                { formula: String.raw`\(25\,000 \text{ cm}^2\)`, annotation: '2,5 m² = 25 000 cm².' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Volume en inhoud',
              steps: [
                { formula: String.raw`\(1 \text{ dm}^3 = 1 \text{ L}\)`, annotation: 'Een kubus van 1 dm bij 1 dm bij 1 dm bevat 1 liter.' },
                { formula: String.raw`\(1 \text{ m}^3 = 1000 \text{ dm}^3 = 1000 \text{ L}\)`, annotation: '1 m³ is 1000 dm³, dus 1000 L.' },
                { formula: String.raw`\(1 \text{ cm}^3 = 1 \text{ mL}\)`, annotation: '1 mL is een duizendste van een liter.' },
                { formula: String.raw`\(2{,}5 \text{ m}^3 = 2500 \text{ L}\)`, annotation: '2,5 × 1000 L = 2500 L.' },
              ],
            },
            {
              layout: 'steps', title: 'Maatbesef: kies een redelijke eenheid',
              steps: [
                { text: 'Lengte van een bank: 1,8 m (niet 1,8 km of 1,8 mm).' },
                { text: 'Oppervlakte van een klas: ongeveer 48 m².' },
                { text: 'Inhoud van een emmer: ongeveer 10 L.' },
                { text: 'Massa van een appel: ongeveer 150 g = 0,15 kg.' },
                { text: 'Duur van een les: 50 min = 3000 s.' },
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
          id: 'lab', kind: 'lab', title: 'Herleid de eenheden', heading: 'Bepaal eerst de factor op papier.',
          prompt: 'Kijk naar de trap: lengte × 10 per trap, oppervlakte × 100, volume × 1000. Typ daarna de berekening of het resultaat.',
          lab: {
            type: 'arithmetic',
            problems: [
              {
                id: 'km-naar-m',
                expression: '3.5 * 1000',
                steps: [
                  {
                    prompt: '3,5 km = ? m. Typ de berekening met de factor 1000.',
                    expected: '3.5 * 1000',
                    hint: 'Van km naar m: drie trappen van 10, dus × 1000.',
                    explanation: '3,5 km = 3,5 × 1000 m = 3500 m.',
                  },
                  {
                    prompt: 'Controle: herleid 3500 m terug naar km.',
                    expected: '3500 / 1000',
                    hint: 'Van m naar km deel je door 1000.',
                    explanation: '3500 m = 3500 : 1000 = 3,5 km. De controle klopt.',
                  },
                ],
              },
              {
                id: 'm2-naar-dm2',
                expression: '2.5 * 100',
                steps: [
                  {
                    prompt: '2,5 m² = ? dm². Typ de berekening.',
                    expected: '2.5 * 100',
                    hint: 'Tussen m² en dm² is er één trap: × 100.',
                    explanation: '2,5 m² = 250 dm².',
                  },
                  {
                    prompt: 'Hoeveel cm² is 250 dm²? Typ de berekening.',
                    expected: '250 * 100',
                    hint: 'Van dm² naar cm² is er opnieuw één trap: × 100.',
                    explanation: '250 dm² = 250 × 100 cm² = 25 000 cm². Dus 2,5 m² = 25 000 cm².',
                  },
                ],
              },
              {
                id: 'l-naar-ml',
                expression: '4.5 * 1000',
                steps: [
                  {
                    prompt: '4,5 L = ? mL. Typ de berekening.',
                    expected: '4.5 * 1000',
                    hint: '1 L = 1000 mL.',
                    explanation: '4,5 L = 4,5 × 1000 mL = 4500 mL.',
                  },
                  {
                    prompt: 'Hoeveel dm³ is 4,5 L? Typ de uitkomst.',
                    expected: '4.5',
                    hint: '1 dm³ = 1 L.',
                    explanation: '4,5 L = 4,5 dm³. Volume en inhoud passen bij elkaar: 1 dm³ = 1 L.',
                  },
                ],
              },
              {
                id: 'g-naar-kg',
                expression: '2500 / 1000',
                steps: [
                  {
                    prompt: '2500 g = ? kg. Typ de berekening.',
                    expected: '2500 / 1000',
                    hint: '1 kg = 1000 g.',
                    explanation: '2500 g = 2500 : 1000 = 2,5 kg.',
                  },
                  {
                    prompt: 'Controle: 2,5 kg = ? g. Typ de berekening.',
                    expected: '2.5 * 1000',
                    hint: 'Vermenigvuldig met 1000.',
                    explanation: '2,5 kg = 2,5 × 1000 g = 2500 g. De controle klopt.',
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Herleid en pas toe', heading: 'Schrijf altijd de eenheid bij je antwoord.',
          instructions: [
            'Kies de gepaste eenheid en vul aan: de lengte van je bank is ongeveer 1,8 ___; de oppervlakte van de klas is ongeveer 48 ___; de inhoud van een emmer is ongeveer 10 ___; de massa van een appel is ongeveer 150 ___.',
            'Herleid: 2,4 km = ? m; 750 cm = ? m; 0,8 m = ? mm.',
            'Herleid: 4,2 m² = ? cm²; 600 dm² = ? m².',
            'Herleid: 2,5 m³ = ? L; 750 mL = ? L; 3 dm³ = ? cm³.',
            'Een doos meet 40 cm bij 30 cm bij 20 cm. Bereken het volume in cm³ en daarna in L.',
            'Foutenanalyse: een leerling schrijft: “1 m² = 100 cm², want 1 m = 100 cm.” Wat gaat fout? Verbeter.',
          ],
          extraInstructions: [
            'Een zwembad is 8 m lang, 4 m breed en 1,5 m diep. Bereken het volume in m³ en de inhoud in L. Hoeveel uur duurt het vullen als er 2000 L per uur instroomt?',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Herleid van liter naar kubieke centimeter',
          prompt: 'Een maatbeker bevat 0,75 L water. Hoeveel cm³ water is dat?',
          visualization: { type: 'arithmetic', expression: '0.75 * 1000' },
          options: ['75 cm³', '750 cm³', '7500 cm³', '0,75 cm³'],
          answerIndex: 1,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
