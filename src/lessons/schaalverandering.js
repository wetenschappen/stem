// Wiskunde 3e jaar · II-WisS''-d LPD 8 (effect van schaalverandering).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe verandert een figuur als je de schaal vergroot of verkleint?',
  objectives: [
    { prefix: 'Ik kan het effect van een gelijkvormigheidsfactor k op lengte, oppervlakte en volume ', verb: 'bepalen', suffix: '.' },
    { prefix: 'Ik kan het verschil tussen de factor k, haar kwadraat k² en haar derde macht k³ ', verb: 'uitleggen', suffix: '.' },
    { prefix: 'Ik kan uit een oppervlakte- of volumeverhouding de gelijkvormigheidsfactor ', verb: 'berekenen', suffix: '.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'vierkant',
              prompt: String.raw`Een vierkant heeft zijde \(3\ \text{cm}\). Bereken de oppervlakte. De zijde wordt dubbel zo lang. Hoe groot is de nieuwe oppervlakte?`,
              visualization: { type: 'arithmetic', expression: '3^2' },
              answer: String.raw`De oppervlakte is \(3\cdot 3=3^2=9\ \text{cm}^2\). De nieuwe zijde is \(6\ \text{cm}\), dus de nieuwe oppervlakte is \(6^2=36\ \text{cm}^2=4\cdot 9\ \text{cm}^2\). De oppervlakte wordt 4 keer zo groot.`,
            },
            {
              id: 'kubus',
              prompt: String.raw`Een kubus heeft ribbe \(2\ \text{cm}\). Bereken de inhoud. De ribbe wordt 3 keer zo lang. Hoe groot is de nieuwe inhoud?`,
              answer: String.raw`De inhoud is \(2^3=2\cdot 2\cdot 2=8\ \text{cm}^3\). De nieuwe ribbe is \(6\ \text{cm}\), dus de nieuwe inhoud is \(6^3=216\ \text{cm}^3=27\cdot 8\ \text{cm}^3=3^3\cdot 8\ \text{cm}^3\). Het volume wordt 27 keer zo groot.`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Wat gebeurt er bij schaalverandering?',
          slides: [
            {
              layout: 'title', title: 'Effect van schaalverandering',
              subtitle: 'De vorm blijft gelijk; lengte × k, oppervlakte × k², volume × k³.',
            },
            {
              layout: 'predict', title: 'Een foto vergroten',
              question: 'Een foto van 10 cm bij 15 cm wordt vergroot met factor 2. De originele oppervlakte is 150 cm². Hoe groot is de nieuwe oppervlakte? Verdubbelt ze?',
              revealText: 'Nee, de oppervlakte wordt vier keer zo groot. De nieuwe afmetingen zijn 20 cm bij 30 cm, dus 20 · 30 = 600 cm². En 600 = 4 · 150 = 2² · 150.',
            },
            {
              layout: 'steps', title: 'Wat blijft en wat verandert?',
              steps: [
                { text: 'De vorm blijft gelijk: alle hoeken blijven even groot en de verhouding tussen de zijden blijft dezelfde. De figuren zijn gelijkvormig.' },
                { text: 'Lengte (en omtrek): wordt vermenigvuldigd met de gelijkvormigheidsfactor k.' },
                { text: 'Oppervlakte: wordt vermenigvuldigd met k². Elke lengte in de formule wordt k keer groter, dus twee lengten geven k · k = k².' },
                { text: 'Volume: wordt vermenigvuldigd met k³. Drie lengten geven k · k · k = k³.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: een foto vergroten met factor 2',
              steps: [
                { formula: String.raw`\(k=2\)`, annotation: 'De foto van 10 cm bij 15 cm wordt 2 keer zo groot.' },
                { formula: String.raw`\(10\cdot 2=20\ \text{cm}\)`, annotation: 'Nieuwe lengte.' },
                { formula: String.raw`\(15\cdot 2=30\ \text{cm}\)`, annotation: 'Nieuwe breedte.' },
                { formula: String.raw`\(150\ \text{cm}^2\to 600\ \text{cm}^2=4\cdot 150\ \text{cm}^2\)`, annotation: 'De oppervlakte wordt vermenigvuldigd met k² = 2² = 4.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: het volume van een kubus',
              steps: [
                { formula: String.raw`\(k=2\)`, annotation: 'Een kubus met ribbe 3 cm wordt met factor 2 vergroot.' },
                { formula: String.raw`\(3\cdot 2=6\ \text{cm}\)`, annotation: 'Nieuwe ribbe.' },
                { formula: String.raw`\(3^3=27\ \text{cm}^3\)`, annotation: 'Oorspronkelijke inhoud.' },
                { formula: String.raw`\(27\cdot 2^3=27\cdot 8=216\ \text{cm}^3\)`, annotation: 'Nieuwe inhoud = oorspronkelijke inhoud × k³.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Omgekeerd: van oppervlakte naar de factor',
              steps: [
                { formula: String.raw`\(k^2=9\)`, annotation: 'De oppervlakte wordt 9 keer groter.' },
                { formula: String.raw`\(k=\sqrt{9}=3\)`, annotation: 'De gelijkvormigheidsfactor is 3.' },
                { formula: String.raw`\(k^3=3^3=27\)`, annotation: 'Het volume wordt dan 27 keer groter.' },
                { formula: String.raw`\(4\ \text{cm}\cdot 3=12\ \text{cm}\)`, annotation: 'Elke lengte wordt 3 keer groter.' },
              ],
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'Vorm: blijft gelijk (de figuren zijn gelijkvormig).',
                'Lengte en omtrek: × k.',
                'Oppervlakte: × k².',
                'Volume: × k³.',
              ],
              keyTakeaway: 'Omgekeerd: k = √(oppervlakteverhouding) en k = ∛(volumeverhouding).',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Bereken het effect van de schaalverandering',
          heading: 'Bereken eerst op papier en typ dan de uitkomst.',
          prompt: String.raw`Typ na elke stap de uitkomst zonder eenheid. De controle vergelijkt de exacte waarde.`,
          lab: {
            type: 'arithmetic',
            problems: [
              {
                id: 'vierkant-vergroten',
                expression: '12^2',
                steps: [
                  {
                    prompt: String.raw`Vergroot een vierkant met zijde 4 cm met factor 3. Bereken de nieuwe zijde: \(4\cdot 3\). Typ de uitkomst in cm.`,
                    expected: '4 * 3',
                    hint: 'Vermenigvuldig de zijde met de gelijkvormigheidsfactor.',
                    explanation: String.raw`\(4\cdot 3=12\) cm.`,
                  },
                  {
                    prompt: String.raw`Bereken de nieuwe oppervlakte: \(12^2\). Typ de uitkomst in cm².`,
                    expected: '12^2',
                    hint: 'De oppervlakte van een vierkant is zijde².',
                    explanation: String.raw`\(12^2=144\ \text{cm}^2\).`,
                  },
                  {
                    prompt: String.raw`Controleer met de factor: \(4^2\cdot 3^2\). Typ de uitkomst in cm².`,
                    expected: '4^2 * 3^2',
                    hint: 'De originele oppervlakte is 4² = 16 cm²; vermenigvuldig met k² = 9.',
                    explanation: String.raw`\(4^2\cdot 3^2=16\cdot 9=144\ \text{cm}^2\): de oppervlakte wordt × 3² = × 9.`,
                  },
                ],
              },
              {
                id: 'rechthoek-vergroten',
                expression: '5 * 2.5',
                steps: [
                  {
                    prompt: String.raw`Een rechthoek van 5 cm bij 3 cm wordt 2,5 keer zo groot. Bereken de nieuwe lengte: \(5\cdot 2{,}5\). Typ de uitkomst in cm.`,
                    expected: '5 * 2.5',
                    hint: 'Vermenigvuldig 5 met 2,5.',
                    explanation: String.raw`\(5\cdot 2{,}5=12{,}5\) cm.`,
                  },
                  {
                    prompt: String.raw`Bereken de nieuwe breedte: \(3\cdot 2{,}5\). Typ de uitkomst in cm.`,
                    expected: '3 * 2.5',
                    hint: 'Vermenigvuldig 3 met 2,5.',
                    explanation: String.raw`\(3\cdot 2{,}5=7{,}5\) cm.`,
                  },
                  {
                    prompt: String.raw`Bereken de nieuwe oppervlakte: \((5\cdot 2{,}5)\cdot(3\cdot 2{,}5)\). Typ de uitkomst in cm².`,
                    expected: '(5 * 2.5) * (3 * 2.5)',
                    hint: 'Vermenigvuldig 12,5 met 7,5.',
                    explanation: String.raw`\(12{,}5\cdot 7{,}5=93{,}75\ \text{cm}^2\). Controle: \(15\cdot 2{,}5^2=15\cdot 6{,}25=93{,}75\ \text{cm}^2\).`,
                  },
                ],
              },
              {
                id: 'factor-uit-oppervlakte',
                expression: 'sqrt(9)',
                steps: [
                  {
                    prompt: String.raw`De oppervlakte wordt 9 keer zo groot. Bereken de gelijkvormigheidsfactor: \(\sqrt{9}\).`,
                    expected: 'sqrt(9)',
                    hint: String.raw`Zoek het positieve getal \(k\) met \(k^2=9\).`,
                    explanation: String.raw`\(k=\sqrt{9}=3\).`,
                  },
                  {
                    prompt: String.raw`Controleer: bereken \(k^2=3^2\).`,
                    expected: '3^2',
                    hint: 'Vermenigvuldig 3 met 3.',
                    explanation: String.raw`\(3^2=9\): de oppervlakte is inderdaad 9 keer groter.`,
                  },
                  {
                    prompt: String.raw`Hoeveel keer groter wordt het volume? Bereken \(k^3=3^3\).`,
                    expected: '3^3',
                    hint: '3 · 3 · 3.',
                    explanation: String.raw`\(3^3=27\): het volume wordt 27 keer groter.`,
                  },
                ],
              },
              {
                id: 'kubus-vergroten',
                expression: '8 * 2^3',
                steps: [
                  {
                    prompt: String.raw`Een kubus met inhoud \(8\ \text{cm}^3\) wordt met factor 2 vergroot. Bereken de volumefactor: \(2^3\).`,
                    expected: '2^3',
                    hint: 'Het volume wordt vermenigvuldigd met k³.',
                    explanation: String.raw`\(2^3=8\).`,
                  },
                  {
                    prompt: String.raw`Bereken de nieuwe inhoud: \(8\cdot 2^3\). Typ de uitkomst in cm³.`,
                    expected: '8 * 2^3',
                    hint: 'Vermenigvuldig 8 met 8.',
                    explanation: String.raw`\(8\cdot 2^3=8\cdot 8=64\ \text{cm}^3\). Controle: een kubus met inhoud 8 cm³ heeft ribbe 2 cm; de nieuwe ribbe is 4 cm en \(4^3=64\ \text{cm}^3\).`,
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Bereken het effect van schaalverandering',
          heading: 'Werk in je schrift. Schrijf telkens de factor, haar kwadraat of haar derde macht op.',
          instructions: [
            String.raw`Een rechthoek van \(8\ \text{cm}\) bij \(5\ \text{cm}\) wordt vergroot met factor 4. Bereken de nieuwe afmetingen en de nieuwe oppervlakte. Controleer met \(k^2\).`,
            String.raw`Een kubus met ribbe \(2\ \text{cm}\) wordt vergroot met factor 4. Bereken de nieuwe ribbe, de nieuwe oppervlakte (\(6\cdot\text{ribbe}^2\)) en de nieuwe inhoud. Controleer met \(k^2\) en \(k^3\).`,
            String.raw`De oppervlakte van een figuur wordt 25 keer zo groot. Bereken de gelijkvormigheidsfactor.`,
            String.raw`Het volume van een kubus wordt 27 keer zo groot. Bereken de gelijkvormigheidsfactor.`,
            String.raw`Een maquette van een huis heeft schaal 1 : 50. Het huis is in werkelijkheid \(12\ \text{m}\) lang, \(8\ \text{m}\) breed en \(6\ \text{m}\) hoog. Bereken de afmetingen van de maquette in cm.`,
            String.raw`Foutenanalyse: een leerling zegt: “Als een kubus met factor 2 wordt vergroot, wordt de inhoud ook 2 keer zo groot.” Wat is fout? Bereken de werkelijke factor en geef een voorbeeld met ribbe 1 cm en ribbe 2 cm.`,
          ],
          extraInstructions: [
            String.raw`Een balk van \(4\ \text{cm}\) bij \(3\ \text{cm}\) bij \(2\ \text{cm}\) wordt vergroot zodat de inhoud 8 keer groter wordt. Bereken de factor, de nieuwe afmetingen en de nieuwe oppervlakte. Gebruik \(O=2(lb+bh+hl)\).`,
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Effect op de oppervlakte',
          prompt: String.raw`Een vierkant met zijde \(5\ \text{cm}\) wordt vergroot met factor \(2{,}5\). Met welk getal wordt de oppervlakte vermenigvuldigd?`,
          visualization: { type: 'arithmetic', expression: '2.5^2' },
          options: [String.raw`\(6{,}25\)`, String.raw`\(2{,}5\)`, String.raw`\(5\)`, String.raw`\(15{,}625\)`],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
