// Wiskunde 1e graad A-stroom · I-Wis-a LPD 25 (omtrek en oppervlakte van vlakke figuren).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe bereken je de omtrek en de oppervlakte van een vlakke figuur?',
  objectives: [
    { prefix: 'Ik kan ', verb: 'de omtrek en de oppervlakte van een rechthoek, vierkant, driehoek, parallellogram, ruit en trapezium berekenen', suffix: ' met de juiste formule.' },
    { prefix: 'Ik kan ', verb: 'de omtrek en de oppervlakte van een cirkel berekenen', suffix: ' met π ≈ 3,14.' },
    { prefix: 'Ik kan ', verb: 'de juiste formule en eenheid kiezen', suffix: ' bij een samengestelde figuur.' },
  ],
  tools: {
    rekenmachine: {
      title: 'Uitkomst controleren',
      link: { label: 'GeoGebra rekenmachine', href: 'https://www.geogebra.org/scientific' },
      instruction: 'Gebruik een komma voor decimalen en vergeet de eenheid niet te controleren.',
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
              id: 'rechthoek',
              prompt: 'Een rechthoek heeft lengte 8 cm en breedte 5 cm. Bereken de oppervlakte en noteer de eenheid.',
              visualization: { type: 'arithmetic', expression: '8 * 5' },
              answer: '8 · 5 = 40 cm². De oppervlakte is het aantal vierkantjes van 1 cm bij 1 cm die in de rechthoek passen.',
            },
            {
              id: 'omtrek-of-oppervlakte',
              prompt: 'Een vierkant heeft zijde 6 cm. Bereken de omtrek. Leg uit het verschil tussen omtrek en oppervlakte.',
              answer: 'Omtrek = 4 · 6 = 24 cm: dat is de lengte van de rand rond de figuur. De oppervlakte zou 6² = 36 cm² zijn: dat is het vlak binnen de figuur.',
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Omtrek en oppervlakte van vlakke figuren',
          slides: [
            {
              layout: 'title', title: 'Omtrek en oppervlakte van vlakke figuren',
              subtitle: 'De formule kiezen, invullen en de juiste eenheid schrijven.',
            },
            {
              layout: 'predict', title: 'Waarom is de oppervlakte van een driehoek de helft?',
              question: 'Een rechthoek is 8 cm lang en 5 cm breed. Teken daarin een driehoek met dezelfde basis en hoogte. Hoe groot is de oppervlakte van de driehoek?',
              revealText: 'De rechthoek heeft oppervlakte 8 · 5 = 40 cm². Een diagonaal verdeelt de rechthoek in twee gelijke driehoeken, dus één driehoek is de helft: 40 : 2 = 20 cm². Formule: oppervlakte driehoek = (basis · hoogte) : 2.',
            },
            {
              layout: 'definition', title: 'Omtrek en oppervlakte',
              term: 'Omtrek en oppervlakte',
              explanation: 'De omtrek is de lengte van de rand rond een figuur. De oppervlakte is de maat van het vlak binnen de figuur.',
              conditions: [
                'Omtrek: tel alle zijden op of gebruik de formule; eenheid in lengte-eenheden (cm, m, km).',
                'Oppervlakte: gebruik de formule; eenheid in vierkante eenheden (cm², m², km²).',
                'De hoogte bij een driehoek, parallellogram, ruit en trapezium is de loodrechte afstand tussen basis en overstaande zijde.',
                'Bij een cirkel: omtrek = 2 · π · r en oppervlakte = π · r², met π ≈ 3,14.',
              ],
              examples: [
                { formula: 'Rechthoek 8 cm × 5 cm: omtrek 2 · (8 + 5) = 26 cm', note: 'oppervlakte 8 · 5 = 40 cm²' },
                { formula: 'Cirkel met r = 4 cm: omtrek 2 · 3,14 · 4 = 25,12 cm', note: 'oppervlakte 3,14 · 4² = 50,24 cm²' },
              ],
            },
            {
              layout: 'properties', title: 'De formules: driehoek, rechthoek, vierkant, parallellogram',
              properties: [
                { label: 'Driehoek', value: 'Oppervlakte = (basis · hoogte) : 2. Omtrek = som van de drie zijden.' },
                { label: 'Rechthoek', value: 'Oppervlakte = lengte · breedte. Omtrek = 2 · (lengte + breedte).' },
                { label: 'Vierkant', value: 'Oppervlakte = zijde². Omtrek = 4 · zijde.' },
                { label: 'Parallellogram', value: 'Oppervlakte = basis · hoogte. Omtrek = 2 · (basis + andere zijde).' },
              ],
              summary: 'De hoogte staat altijd loodrecht op de basis.',
            },
            {
              layout: 'properties', title: 'De formules: ruit, trapezium en cirkel',
              properties: [
                { label: 'Ruit', value: 'Oppervlakte = (d1 · d2) : 2 of zijde · hoogte. Omtrek = 4 · zijde.' },
                { label: 'Trapezium', value: 'Oppervlakte = ((a + c) · h) : 2. Omtrek = som van de vier zijden.' },
                { label: 'Cirkel', value: 'Oppervlakte = π · r². Omtrek = 2 · π · r, met π ≈ 3,14.' },
              ],
              summary: 'Bij een trapezium zijn a en c de twee evenwijdige zijden en is h de hoogte.',
            },
            {
              layout: 'equation-solver', title: 'Driehoek en parallellogram',
              steps: [
                { formula: String.raw`\(A_{\text{driehoek}} = \frac{b \cdot h}{2} = \frac{8 \cdot 5}{2} = 20\)`, annotation: 'De driehoek is de helft van een rechthoek met dezelfde basis en hoogte: 8 · 5 = 40, gedeeld door 2 is 20 cm².' },
                { formula: String.raw`\(A_{\text{parallellogram}} = b \cdot h = 6 \cdot 4 = 24\)`, annotation: 'Verschuif een driehoek: het parallellogram wordt een rechthoek met dezelfde basis en hoogte: 6 · 4 = 24 cm².' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Ruit en trapezium',
              steps: [
                { formula: String.raw`\(A_{\text{ruit}} = \frac{d_1 \cdot d_2}{2} = \frac{6 \cdot 8}{2} = 24\)`, annotation: 'De diagonalen zijn 6 cm en 8 cm: 6 · 8 : 2 = 24 cm².' },
                { formula: String.raw`\(P_{\text{ruit}} = 4 \cdot 5 = 20\)`, annotation: 'Een ruit heeft vier even lange zijden: bij zijde 5 cm is de omtrek 20 cm.' },
                { formula: String.raw`\(A_{\text{trapezium}} = \frac{(a + c) \cdot h}{2} = \frac{(6 + 10) \cdot 4}{2} = 32\)`, annotation: 'Evenwijdige zijden 6 cm en 10 cm, hoogte 4 cm: (6 + 10) · 4 : 2 = 32 cm².' },
                { formula: String.raw`\(P_{\text{trapezium}} = 6 + 5 + 10 + 5 = 26\)`, annotation: 'Tel de vier zijden op: 26 cm.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Cirkel: omtrek en oppervlakte (straal 4 cm)',
              steps: [
                { formula: String.raw`\(C = 2 \cdot \pi \cdot r = 2 \cdot 3,14 \cdot 4\)`, annotation: 'De omtrek van een cirkel: 2 · π · r.' },
                { formula: String.raw`\(C = 25,12\)`, annotation: '2 · 3,14 = 6,28 en 6,28 · 4 = 25,12 cm.' },
                { formula: String.raw`\(A = \pi \cdot r^2 = 3,14 \cdot 4^2\)`, annotation: 'De oppervlakte: π · straal². Eerst 4² = 16.' },
                { formula: String.raw`\(A = 3,14 \cdot 16 = 50,24\)`, annotation: 'De oppervlakte is 50,24 cm².' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Waarom deze formules?',
              steps: [
                { formula: String.raw`\(A_{\text{driehoek}} = \frac{b \cdot h}{2}\)`, annotation: 'Een rechthoek b · h wordt door een diagonaal in twee gelijke driehoeken verdeeld.' },
                { formula: String.raw`\(A_{\text{parallellogram}} = b \cdot h\)`, annotation: 'Knip een driehoek aan één kant weg en leg hem aan de andere kant: je krijgt een rechthoek met dezelfde basis en hoogte.' },
                { formula: String.raw`\(A_{\text{ruit}} = \frac{d_1 \cdot d_2}{2}\)`, annotation: 'De ruit is de helft van de omhullende rechthoek met zijden d1 en d2.' },
                { formula: String.raw`\(A_{\text{trapezium}} = \frac{(a + c) \cdot h}{2}\)`, annotation: 'De gemiddelde lengte van de evenwijdige zijden is (a + c) : 2; vermenigvuldig met de hoogte.' },
              ],
            },
            {
              layout: 'comparison', title: 'Omtrek of oppervlakte?',
              left: {
                title: 'Omtrek',
                content: 'Lengte van de rand rond de figuur. Tel de zijden op of gebruik de omtrekformule. Eenheid: cm, m, ...',
                example: 'Rechthoek 8 cm × 5 cm: 2 · (8 + 5) = 26 cm',
              },
              right: {
                title: 'Oppervlakte',
                content: 'Grootte van het vlak binnen de figuur. Gebruik de oppervlakteformule. Eenheid: cm², m², ...',
                example: 'Rechthoek 8 cm × 5 cm: 8 · 5 = 40 cm²',
              },
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'Omtrek = de rand (cm, m, ...); oppervlakte = het vlak (cm², m², ...).',
                'Driehoek: A = (basis · hoogte) : 2.',
                'Rechthoek: A = l · b en P = 2 · (l + b); vierkant: A = z² en P = 4 · z.',
                'Parallellogram: A = b · h; ruit: A = (d1 · d2) : 2; trapezium: A = ((a + c) · h) : 2.',
                'Cirkel: C = 2 · π · r en A = π · r², met π ≈ 3,14.',
              ],
              keyTakeaway: 'Kies eerst de figuur en de gevraagde grootheid (omtrek of oppervlakte) en schrijf daarna de eenheid.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Bereken omtrek en oppervlakte',
          heading: 'Reken eerst op papier.',
          prompt: 'Gebruik voor de cirkel π ≈ 3,14. Typ alleen het getal en druk op Controleer.',
          lab: {
            type: 'arithmetic',
            problems: [
              {
                id: 'rechthoek',
                expression: '2 * (8 + 5)',
                steps: [
                  {
                    prompt: String.raw`Bereken de omtrek van een rechthoek van 8 cm op 5 cm: \(2 \cdot (8 + 5)\). Typ het getal in cm.`,
                    expected: '2 * (8 + 5)',
                    hint: 'Tel eerst 8 + 5 op en vermenigvuldig daarna met 2.',
                    explanation: 'Omtrek = 2 · (8 + 5) = 2 · 13 = 26 cm.',
                  },
                  {
                    prompt: String.raw`Bereken de oppervlakte van dezelfde rechthoek: \(8 \cdot 5\). Typ het getal in cm².`,
                    expected: '8 * 5',
                    hint: 'Vermenigvuldig lengte en breedte.',
                    explanation: 'Oppervlakte = 8 · 5 = 40 cm².',
                  },
                ],
              },
              {
                id: 'driehoek',
                expression: '(8 * 5) / 2',
                steps: [
                  {
                    prompt: String.raw`Bereken de oppervlakte van een driehoek met basis 8 cm en hoogte 5 cm: \((8 \cdot 5) : 2\). Typ het getal in cm².`,
                    expected: '(8 * 5) / 2',
                    hint: 'Vermenigvuldig basis en hoogte en deel door 2.',
                    explanation: 'Oppervlakte = (8 · 5) : 2 = 40 : 2 = 20 cm².',
                  },
                ],
              },
              {
                id: 'trapezium',
                expression: '((6 + 10) / 2) * 4',
                steps: [
                  {
                    prompt: String.raw`Bereken de oppervlakte van een trapezium met evenwijdige zijden 6 cm en 10 cm en hoogte 4 cm: \(\frac{(6 + 10) \cdot 4}{2}\). Typ het getal in cm².`,
                    expected: '((6 + 10) / 2) * 4',
                    hint: 'Tel 6 en 10 op, vermenigvuldig met 4 en deel door 2.',
                    explanation: 'Oppervlakte = ((6 + 10) · 4) : 2 = (16 · 4) : 2 = 32 cm².',
                  },
                ],
              },
              {
                id: 'cirkel',
                expression: '3,14 * 4^2',
                steps: [
                  {
                    prompt: String.raw`Bereken de omtrek van een cirkel met straal 4 cm: \(2 \cdot 3,14 \cdot 4\). Typ het getal in cm.`,
                    expected: '2 * 3,14 * 4',
                    hint: 'Vermenigvuldig 2, 3,14 en 4.',
                    explanation: 'Omtrek = 2 · 3,14 · 4 = 25,12 cm.',
                  },
                  {
                    prompt: String.raw`Bereken de oppervlakte van dezelfde cirkel: \(3,14 \cdot 4^2\). Typ het getal in cm².`,
                    expected: '3,14 * 4^2',
                    hint: 'Bereken eerst 4² = 16 en vermenigvuldig dan met 3,14.',
                    explanation: 'Oppervlakte = 3,14 · 16 = 50,24 cm².',
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Bereken in context', heading: 'Bereken in je schrift.',
          instructions: [
            'Bereken de omtrek en de oppervlakte van een vierkant met zijde 7 cm.',
            'Bereken de oppervlakte van een parallellogram met basis 9 cm en hoogte 5 cm. Bereken ook de omtrek als de andere zijde 6 cm is.',
            'Bereken de oppervlakte van een ruit met diagonalen 8 cm en 6 cm. Bereken ook de omtrek als één zijde 5 cm is.',
            'Bereken de oppervlakte van een trapezium met evenwijdige zijden 12 cm en 8 cm en hoogte 5 cm. Bereken ook de omtrek als de twee schuine zijden elk 6 cm zijn.',
            'Een raam heeft de vorm van een rechthoek van 100 cm op 60 cm met daaraan een halve cirkel op de korte zijde. De diameter van de halve cirkel is 60 cm (straal 30 cm). Gebruik π ≈ 3,14. Bereken de oppervlakte van het glazen raam.',
            'Een leerling berekent voor een rechthoek van 8 cm op 5 cm: "Omtrek = 8 · 5 = 40 cm; oppervlakte = 2 · (8 + 5) = 26 cm²." Wat verwisselt de leerling? Verbeter en schrijf de juiste eenheden.',
          ],
          extraInstructions: [
            'Een cirkelvormig zwembad met straal 3 m ligt in een rechthoekige tuin van 8 m op 6 m. Bereken de oppervlakte van het gras rond het zwembad (π ≈ 3,14). Bereken ook de omtrek van het zwembad.',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Bereken de oppervlakte',
          prompt: 'Bereken de oppervlakte van een driehoek met basis 12 cm en hoogte 7 cm.',
          visualization: { type: 'arithmetic', expression: '(12 * 7) / 2' },
          options: [
            String.raw`\(84\ \text{cm}^2\)`,
            String.raw`\(42\ \text{cm}^2\)`,
            String.raw`\(42\ \text{cm}\)`,
            String.raw`\(19\ \text{cm}^2\)`,
          ],
          answerIndex: 1,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
