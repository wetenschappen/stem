// Wiskunde 1e graad A-stroom · I-Wis-a LPD 18 (meetkundige eigenschappen in het vlak: hoekensom).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe bereken je ontbrekende hoeken met de hoekensom van driehoeken en vierhoeken?',
  objectives: [
    { prefix: 'Ik kan de hoekensom in een driehoek ', verb: 'gebruiken', suffix: ' om een ontbrekende hoek te berekenen.' },
    { prefix: 'Ik kan hoeken in gelijkbenige en gelijkzijdige driehoeken ', verb: 'berekenen', suffix: '.' },
    { prefix: 'Ik kan de hoekensom in een vierhoek en het verband tussen nevenhoeken ', verb: 'gebruiken', suffix: ' om hoeken te berekenen.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'hoekensom',
              prompt: 'Hoe groot is de som van de hoeken van een driehoek? En van een vierhoek? Leg uit hoe je een vierhoek herleidt tot driehoeken.',
              answer: 'In een driehoek is de som van de hoeken 180°. In een vierhoek is de som 360°. Je trekt één diagonaal in de vierhoek: die verdeelt de vierhoek in twee driehoeken, dus 2 × 180° = 360°.',
            },
            {
              id: 'gelijkbenig-gelijkzijdig',
              prompt: 'Een gelijkbenige driehoek heeft een tophoek van 50°. Hoe groot zijn de basishoeken? En hoe groot zijn de hoeken van een gelijkzijdige driehoek?',
              answer: 'De twee basishoeken zijn even groot: (180° − 50°) : 2 = 130° : 2 = 65°. Elke basishoek is 65°. In een gelijkzijdige driehoek zijn de drie hoeken even groot: 180° : 3 = 60°, dus 60°, 60° en 60°.',
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Hoekensom in driehoeken en vierhoeken',
          slides: [
            {
              layout: 'title', title: 'Hoekensom in driehoeken en vierhoeken',
              subtitle: 'Bereken ontbrekende hoeken met 180°, 360° en de eigenschappen van gelijkbenige driehoeken.',
            },
            {
              layout: 'predict', title: 'Kan dat?',
              question: 'Kan een driehoek hoeken hebben van 70°, 70° en 40°? Hoe heet die driehoek?',
              revealText: 'Ja: 70° + 70° + 40° = 180°. De driehoek is gelijkbenig (twee gelijke hoeken) en scherphoekig (alle hoeken zijn kleiner dan 90°).',
            },
            {
              layout: 'definition', title: 'Hoekensom',
              term: 'Hoekensom van een driehoek en van een vierhoek',
              explanation: 'De som van de hoeken hangt af van het aantal hoeken van de figuur.',
              conditions: [
                'Driehoek: ∠A + ∠B + ∠C = 180°.',
                'Vierhoek: ∠A + ∠B + ∠C + ∠D = 360°, want een diagonaal verdeelt de vierhoek in twee driehoeken (2 × 180°).',
                'Gelijkbenige driehoek: de twee basishoeken zijn even groot.',
                'Gelijkzijdige driehoek: drie even grote hoeken van 60°.',
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: driehoek en vierhoek',
              steps: [
                { formula: String.raw`\(\angle A + \angle B + \angle C = 180^\circ\)`, annotation: 'Hoekensom van een driehoek.' },
                { formula: String.raw`\(\angle C = 180^\circ - 70^\circ - 50^\circ = 60^\circ\)`, annotation: 'De derde hoek van een driehoek met hoeken 70° en 50°.' },
                { formula: String.raw`\(\angle A + \angle B + \angle C + \angle D = 360^\circ\)`, annotation: 'Hoekensom van een vierhoek.' },
                { formula: String.raw`\(\angle D = 360^\circ - 100^\circ - 80^\circ - 90^\circ = 90^\circ\)`, annotation: 'De vierde hoek van een vierhoek met hoeken 100°, 80° en 90°.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: gelijkbenige driehoek',
              steps: [
                { formula: String.raw`\(\angle C = 40^\circ\)`, annotation: 'De tophoek van de gelijkbenige driehoek.' },
                { formula: String.raw`\(\angle A = \angle B\)`, annotation: 'De basishoeken zijn even groot.' },
                { formula: String.raw`\(\angle A + \angle B = 180^\circ - 40^\circ = 140^\circ\)`, annotation: 'De twee basishoeken samen.' },
                { formula: String.raw`\(\angle A = \angle B = 140^\circ : 2 = 70^\circ\)`, annotation: 'Elke basishoek is 70°.' },
              ],
            },
            {
              layout: 'angle-figure', title: 'Nevenhoeken bij evenwijdige rechten',
              figure: {
                rays: [0, 115, 180],
                arcs: [{ from: 0, to: 1, label: '115°' }, { from: 1, to: 2, label: '65°' }],
                description: 'Een gestrekte hoek van 180° is verdeeld in twee nevenhoeken: 115° en 65°.',
              },
              caption: String.raw`De twee nevenhoeken meten \(115^\circ\) en \(65^\circ\): samen \(180^\circ\). Dus \(180^\circ - 115^\circ = 65^\circ\).`,
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'Driehoek: ∠A + ∠B + ∠C = 180°.',
                'Vierhoek: ∠A + ∠B + ∠C + ∠D = 360°.',
                'Gelijkbenige driehoek: basishoeken even groot.',
                'Gelijkzijdige driehoek: drie hoeken van 60°.',
                'Nevenhoeken (bij evenwijdige rechten): samen 180°.',
              ],
              keyTakeaway: 'Schrijf altijd eerst de som op en vul daarna de gekende hoeken in.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Bereken de ontbrekende hoek', heading: 'Bekijk de figuur en bereken de hoek.',
          prompt: 'Reken eerst op papier. Typ daarna het aantal graden in en druk op Controleer.',
          lab: {
            type: 'geometry',
            tasks: [
              {
                id: 'derde-hoek-driehoek',
                kind: 'number',
                prompt: 'In driehoek ABC meet hoek A 70° en hoek B 50°. Bereken hoek C. Typ alleen het getal in graden.',
                figure: {
                  type: 'polygon',
                  vertices: [[2, 1], [8, 1], [3.8, 6]],
                  vertexLabels: ['A', 'B', 'C'],
                  angleLabels: [{ at: 0, text: '70°' }, { at: 1, text: '50°' }, { at: 2, text: '?' }],
                  description: 'Driehoek ABC met hoek A = 70° en hoek B = 50°. Hoek C is gevraagd.',
                },
                expected: '180 - 70 - 50',
                unit: '°',
                hint: 'De som van de hoeken van een driehoek is 180°.',
                explanation: String.raw`\(\angle C = 180^\circ - 70^\circ - 50^\circ = 60^\circ\).`,
              },
              {
                id: 'basishoek-gelijkbenig',
                kind: 'number',
                prompt: 'Driehoek ABC is gelijkbenig met |CA| = |CB|. De tophoek C meet 40°. Bereken de grootte van een basishoek (hoek A). Typ alleen het getal in graden.',
                figure: {
                  type: 'polygon',
                  vertices: [[3, 1], [7, 1], [5, 6.5]],
                  vertexLabels: ['A', 'B', 'C'],
                  equalSides: [[1, 2]],
                  angleLabels: [{ at: 2, text: '40°' }, { at: 0, text: '?' }, { at: 1, text: '?' }],
                  description: 'Gelijkbenige driehoek ABC met |CA| = |CB|. De tophoek C meet 40°. De basishoeken A en B zijn gevraagd.',
                },
                expected: '(180 - 40) / 2',
                unit: '°',
                hint: 'De twee basishoeken zijn even groot en samen 180° − 40°.',
                explanation: String.raw`De basishoeken A en B zijn even groot: \(\angle A + \angle B = 180^\circ - 40^\circ = 140^\circ\). Dus \(\angle A = 140^\circ : 2 = 70^\circ\).`,
              },
              {
                id: 'vierde-hoek-vierhoek',
                kind: 'number',
                prompt: 'In vierhoek ABCD meet hoek B 90°, hoek C 100° en hoek D 80°. Bereken hoek A. Typ alleen het getal in graden.',
                figure: {
                  type: 'polygon',
                  vertices: [[2, 1], [8, 1], [8, 5], [2, 6]],
                  vertexLabels: ['A', 'B', 'C', 'D'],
                  angleLabels: [{ at: 1, text: '90°' }, { at: 2, text: '100°' }, { at: 3, text: '80°' }, { at: 0, text: '?' }],
                  description: 'Vierhoek ABCD met hoek B = 90°, hoek C = 100° en hoek D = 80°. Hoek A is gevraagd.',
                },
                expected: '360 - 100 - 80 - 90',
                unit: '°',
                hint: 'De som van de hoeken van een vierhoek is 360°.',
                explanation: String.raw`\(\angle A = 360^\circ - 90^\circ - 100^\circ - 80^\circ = 90^\circ\).`,
              },
              {
                id: 'evenwijdige-hoeken-115',
                kind: 'number',
                prompt: 'Twee evenwijdige rechten worden gesneden door een schuine rechte. De hoek rechtsboven bij het bovenste snijpunt meet 115°. Bereken de hoek linksboven bij hetzelfde snijpunt. Typ alleen het getal in graden.',
                figure: {
                  type: 'parallel-lines',
                  angles: { topRight: '115°', topLeft: '?' },
                  description: 'Twee evenwijdige horizontale rechten gesneden door een schuine snijlijn. De hoek rechtsboven bij het bovenste snijpunt is 115°. De hoek linksboven bij hetzelfde snijpunt is gevraagd.',
                },
                expected: '180 - 115',
                unit: '°',
                hint: 'De hoeken rechtsboven en linksboven liggen langs dezelfde rechte en vormen samen een gestrekte hoek van 180°.',
                explanation: String.raw`De hoeken rechtsboven en linksboven zijn nevenhoeken: samen \(180^\circ\). Dus \(180^\circ - 115^\circ = 65^\circ\). Controle: linksboven is verwisselend buitenhoek met rechtsonder.`,
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Bereken en verklaar', heading: 'Werk in je schrift.',
          instructions: [
            'Een driehoek heeft hoeken van 85° en 45°. Bereken de derde hoek.',
            'Een gelijkbenige driehoek heeft een tophoek van 110°. Bereken de basishoeken.',
            'Bewijs dat alle hoeken van een gelijkzijdige driehoek 60° zijn.',
            'Een vierhoek heeft hoeken van 120°, 70° en 90°. Bereken de vierde hoek.',
            'Een fotolijst is een vierhoek met drie rechte hoeken. Hoe groot is de vierde hoek? Welke vierhoek kan het zijn?',
            'Een leerling berekent bij een gelijkbenige driehoek met tophoek 40° de basishoek als 180° − 40° = 140°. Wat is fout? Verbeter.',
          ],
          extraInstructions: [
            'De hoeken van een driehoek zijn 2x, 3x en 4x. Bereken x en de drie hoeken.',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Bereken hoek R',
          prompt: 'In driehoek PQR meet hoek P 35° en is hoek Q twee keer zo groot als hoek P. Hoe groot is hoek R?',
          options: ['70°', '75°', '105°', '145°'],
          answerIndex: 1,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
