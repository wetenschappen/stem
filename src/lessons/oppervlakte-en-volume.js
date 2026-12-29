// Wiskunde 1e graad A-stroom · I-Wis-a LPD 27 (oppervlakte en volume van ruimtefiguren).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe bereken je de oppervlakte en het volume van een kubus, balk en cilinder?',
  objectives: [
    { prefix: 'Ik kan ', verb: 'de oppervlakte van een kubus, balk en cilinder berekenen', suffix: ' als de som van de grensvlakken.' },
    { prefix: 'Ik kan ', verb: 'het volume berekenen', suffix: ' als de oppervlakte van het grondvlak keer de hoogte.' },
    { prefix: 'Ik kan ', verb: 'rekenen met de eenheden cm², cm³, dm³ en liter', suffix: ' en daarbij 1 dm³ = 1 L gebruiken.' },
  ],
  tools: {
    rekenmachine: {
      title: 'Uitkomst controleren',
      link: { label: 'GeoGebra rekenmachine', href: 'https://www.geogebra.org/scientific' },
      instruction: 'Gebruik een komma voor decimalen en controleer ook de eenheid.',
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
              id: 'kubusvolume',
              prompt: 'Een kubus heeft ribbe 3 cm. Hoeveel kleine kubusjes van 1 cm³ passen erin? Bereken met een macht.',
              visualization: { type: 'arithmetic', expression: '3^3' },
              answer: '3³ = 3 · 3 · 3 = 27, dus er passen 27 kubusjes van 1 cm³ in: het volume is 27 cm³.',
            },
            {
              id: 'balkvolume',
              prompt: 'Een balk heeft lengte 4 cm, breedte 3 cm en hoogte 5 cm. Bereken het volume.',
              answer: '4 · 3 · 5 = 60 cm³. Eerst de oppervlakte van het grondvlak: 4 · 3 = 12 cm², daarna 12 · 5 = 60 cm³.',
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Oppervlakte en volume van ruimtefiguren',
          slides: [
            {
              layout: 'title', title: 'Oppervlakte en volume van ruimtefiguren',
              subtitle: 'Kubus, balk en cilinder.',
            },
            {
              layout: 'predict', title: 'Hoeveel zijvlakken heeft een kubus?',
              question: 'Een kubus heeft ribbe 3 cm. Hoeveel zijvlakken heeft hij en hoe groot is de oppervlakte van één zijvlak? Wat is dus de totale oppervlakte?',
              revealText: 'Een kubus heeft 6 even grote vierkante zijvlakken. Eén zijvlak: 3² = 9 cm². Totale oppervlakte: 6 · 9 = 54 cm².',
            },
            {
              layout: 'definition', title: 'Oppervlakte en volume',
              term: 'Oppervlakte en volume',
              explanation: 'De oppervlakte van een ruimtefiguur is de som van de oppervlakten van alle grensvlakken. Het volume is de grootte van de ruimte binnenin de figuur.',
              conditions: [
                'Volume van een balk of kubus: volume = oppervlakte van het grondvlak · hoogte = l · b · h.',
                'Volume van een cilinder: volume = π · r² · h (oppervlakte van het grondvlak keer de hoogte).',
                'Oppervlakte van een kubus: 6 · z².',
                'Oppervlakte van een balk: 2 · (l · b + l · h + b · h).',
                'Oppervlakte van een cilinder: 2 · π · r² + 2 · π · r · h (twee grondvlakken + mantel).',
                '1 dm³ = 1 L en 1 cm³ = 1 mL.',
              ],
              examples: [
                { formula: 'Kubus met ribbe 3 cm: V = 3³ = 27 cm³', note: 'A = 6 · 3² = 54 cm²' },
                { formula: 'Balk 4 × 3 × 5 cm: V = 4 · 3 · 5 = 60 cm³', note: 'A = 2 · (12 + 20 + 15) = 94 cm²' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Kubus met ribbe 3 cm',
              steps: [
                { formula: String.raw`\(V = z^3 = 3^3 = 27\)`, annotation: 'Volume = ribbe · ribbe · ribbe = 27 cm³.' },
                { formula: String.raw`\(A = 6 \cdot z^2 = 6 \cdot 3^2 = 6 \cdot 9 = 54\)`, annotation: 'Zes even grote vierkante zijvlakken: 54 cm².' },
                { formula: String.raw`\(V = 27\ \text{cm}^3\) en \(A = 54\ \text{cm}^2\)`, annotation: 'Let op de eenheden: volume in cm³, oppervlakte in cm².' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Balk 4 cm × 3 cm × 5 cm',
              steps: [
                { formula: String.raw`\(V = l \cdot b \cdot h = 4 \cdot 3 \cdot 5 = 60\)`, annotation: 'Eerst het grondvlak: 4 · 3 = 12 cm²; dan 12 · 5 = 60 cm³.' },
                { formula: String.raw`\(A = 2 \cdot (l \cdot b + l \cdot h + b \cdot h)\)`, annotation: 'Twee vlakken van 4 × 3, twee van 4 × 5 en twee van 3 × 5.' },
                { formula: String.raw`\(A = 2 \cdot (12 + 20 + 15) = 2 \cdot 47 = 94\)`, annotation: 'Totale oppervlakte 94 cm².' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Cilinder met straal 2 cm en hoogte 5 cm (π ≈ 3,14)',
              steps: [
                { formula: String.raw`\(V = \pi \cdot r^2 \cdot h = 3,14 \cdot 2^2 \cdot 5\)`, annotation: 'Grondvlak: π · r² = 3,14 · 4 = 12,56 cm².' },
                { formula: String.raw`\(V = 12,56 \cdot 5 = 62,8\)`, annotation: 'Vermenigvuldig met de hoogte: 62,8 cm³.' },
                { formula: String.raw`\(A_{\text{mantel}} = 2 \cdot \pi \cdot r \cdot h = 2 \cdot 3,14 \cdot 2 \cdot 5 = 62,8\)`, annotation: 'De mantel is een uitgerolde rechthoek: omtrek van de cirkel · hoogte = 12,56 · 5 = 62,8 cm².' },
                { formula: String.raw`\(A = 2 \cdot 3,14 \cdot 2^2 + 62,8 = 25,12 + 62,8 = 87,92\)`, annotation: 'Oppervlakte = twee grondvlakken (2 · 12,56 = 25,12) + mantel = 87,92 cm².' },
              ],
            },
            {
              layout: 'comparison', title: 'Volume of oppervlakte?',
              left: {
                title: 'Oppervlakte',
                content: 'Som van de grensvlakken. Je berekent elk vlak en telt ze op. Eenheid: cm², m².',
                example: 'Kubus ribbe 3: 6 · 3² = 54 cm²',
              },
              right: {
                title: 'Volume',
                content: 'De ruimte binnenin: oppervlakte van het grondvlak keer de hoogte. Eenheid: cm³, dm³, m³.',
                example: 'Kubus ribbe 3: 3³ = 27 cm³',
              },
            },
            {
              layout: 'equation-solver', title: 'Eenheden omrekenen',
              steps: [
                { formula: String.raw`\(1\ \text{dm}^3 = 1\ \text{L}\)`, annotation: 'Een kubus van 10 cm op 10 cm op 10 cm is 1 dm³.' },
                { formula: String.raw`\(1\ \text{dm}^3 = 10 \cdot 10 \cdot 10 = 1000\ \text{cm}^3\)`, annotation: 'Dus 1 L = 1000 cm³ = 1000 mL.' },
                { formula: String.raw`\(1\ \text{cm}^3 = 1\ \text{mL}\)`, annotation: 'En 1 m³ = 1000 dm³ = 1000 L.' },
              ],
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'Kubus: V = z³ en A = 6 · z².',
                'Balk: V = l · b · h en A = 2 · (l · b + l · h + b · h).',
                'Cilinder: V = π · r² · h, mantel = 2 · π · r · h en A = 2 · π · r² + 2 · π · r · h.',
                '1 dm³ = 1 L, 1 cm³ = 1 mL en 1 dm³ = 1000 cm³.',
                'Volume in cm³, oppervlakte in cm².',
              ],
              keyTakeaway: 'Bereken eerst het grondvlak en vermenigvuldig daarna met de hoogte; verwar oppervlakte en volume niet.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Bereken oppervlakte en volume',
          heading: 'Reken eerst op papier.',
          prompt: 'Gebruik voor de cilinder π ≈ 3,14. Typ alleen het getal en druk op Controleer.',
          lab: {
            type: 'arithmetic',
            problems: [
              {
                id: 'kubus',
                expression: '3^3',
                steps: [
                  {
                    prompt: String.raw`Bereken het volume van een kubus met ribbe 3 cm: \(3^3\). Typ het getal in cm³.`,
                    expected: '3^3',
                    hint: 'Ribbe · ribbe · ribbe = 3 · 3 · 3.',
                    explanation: 'Volume = 3³ = 27 cm³.',
                  },
                  {
                    prompt: String.raw`Bereken de oppervlakte van dezelfde kubus: \(6 \cdot 3^2\). Typ het getal in cm².`,
                    expected: '6 * 3^2',
                    hint: 'Eerst 3² = 9, dan 6 · 9.',
                    explanation: 'Oppervlakte = 6 · 9 = 54 cm².',
                  },
                ],
              },
              {
                id: 'balk',
                expression: '4 * 3 * 5',
                steps: [
                  {
                    prompt: String.raw`Bereken het volume van een balk van 4 cm op 3 cm op 5 cm: \(4 \cdot 3 \cdot 5\). Typ het getal in cm³.`,
                    expected: '4 * 3 * 5',
                    hint: 'Vermenigvuldig lengte, breedte en hoogte.',
                    explanation: 'Volume = 4 · 3 · 5 = 60 cm³.',
                  },
                  {
                    prompt: String.raw`Bereken de oppervlakte van dezelfde balk: \(2 \cdot (4 \cdot 3 + 4 \cdot 5 + 3 \cdot 5)\). Typ het getal in cm².`,
                    expected: '2 * (4*3 + 4*5 + 3*5)',
                    hint: 'Bereken eerst 12 + 20 + 15 = 47 en vermenigvuldig met 2.',
                    explanation: 'Oppervlakte = 2 · 47 = 94 cm².',
                  },
                ],
              },
              {
                id: 'cilinder-volume',
                expression: '3,14 * 2^2 * 5',
                steps: [
                  {
                    prompt: String.raw`Bereken het volume van een cilinder met straal 2 cm en hoogte 5 cm (π ≈ 3,14): \(3,14 \cdot 2^2 \cdot 5\). Typ het getal in cm³.`,
                    expected: '3,14 * 2^2 * 5',
                    hint: 'Eerst 2² = 4, dan 3,14 · 4 = 12,56 en 12,56 · 5.',
                    explanation: 'Volume = 3,14 · 4 · 5 = 12,56 · 5 = 62,8 cm³.',
                  },
                ],
              },
              {
                id: 'cilinder-oppervlakte',
                expression: '2 * 3,14 * 2 * 5',
                steps: [
                  {
                    prompt: String.raw`Bereken de mantel van dezelfde cilinder: \(2 \cdot 3,14 \cdot 2 \cdot 5\). Typ het getal in cm².`,
                    expected: '2 * 3,14 * 2 * 5',
                    hint: 'De mantel is de omtrek van de cirkel keer de hoogte: 2 · π · r · h.',
                    explanation: 'Mantel = 2 · 3,14 · 2 · 5 = 62,8 cm².',
                  },
                  {
                    prompt: String.raw`Bereken de totale oppervlakte: twee grondvlakken (\(2 \cdot 3,14 \cdot 2^2\)) plus de mantel. Typ het getal in cm².`,
                    expected: '2 * 3,14 * 2^2 + 2 * 3,14 * 2 * 5',
                    hint: 'Twee grondvlakken: 2 · 3,14 · 4 = 25,12; plus 62,8.',
                    explanation: 'Oppervlakte = 25,12 + 62,8 = 87,92 cm².',
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Bereken oppervlakte en volume', heading: 'Bereken in je schrift.',
          instructions: [
            'Bereken het volume en de oppervlakte van een kubus met ribbe 4 cm.',
            'Bereken het volume en de oppervlakte van een balk met lengte 6 cm, breedte 4 cm en hoogte 2 cm.',
            'Bereken het volume van een cilinder met straal 3 cm en hoogte 10 cm (π ≈ 3,14).',
            'Een balkvormige doos meet 30 cm op 20 cm op 15 cm. Bereken het volume in cm³, dm³ en liter.',
            'Een aquarium is een balk van 60 cm lang, 30 cm breed en 40 cm hoog. Hoeveel liter water bevat het als het tot 35 cm hoogte gevuld is?',
            'Een leerling berekent voor een kubus met ribbe 3 cm: "Oppervlakte = 3³ = 27 cm³ en volume = 6 · 3² = 54 cm²." Wat verwisselt de leerling? Verbeter met de juiste eenheden. En hij berekent de oppervlakte van een balk 4 × 3 × 5 als 4 · 3 + 4 · 5 + 3 · 5 = 47 cm². Wat vergeet hij?',
          ],
          extraInstructions: [
            'Een kubus met ribbe 6 cm heeft een cilindervormig gat met straal 2 cm over de volle hoogte (π ≈ 3,14). Bereken het volume dat overblijft.',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Bereken het volume',
          prompt: 'Een balkvormige doos is 10 cm lang, 5 cm breed en 4 cm hoog. Hoeveel bedraagt het volume?',
          visualization: { type: 'arithmetic', expression: '10 * 5 * 4' },
          options: [
            String.raw`\(200\ \text{cm}^3\)`,
            String.raw`\(200\ \text{cm}^2\)`,
            String.raw`\(220\ \text{cm}^3\)`,
            String.raw`\(110\ \text{cm}^3\)`,
          ],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
