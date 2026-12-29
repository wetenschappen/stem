// Wiskunde 1e graad A-stroom · I-Wis-a LPD 22 (meetkundige objecten construeren).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe construeer je figuren met passer, liniaal en geodriehoek?',
  objectives: [
    { prefix: 'Ik kan een cirkel ', verb: 'construeren', suffix: ' met gegeven middelpunt en straal.' },
    { prefix: 'Ik kan een driehoek ', verb: 'construeren', suffix: ' met drie gegeven zijlengtes en controleren of dat kan.' },
    { prefix: 'Ik kan de middelloodlijn van een lijnstuk ', verb: 'construeren', suffix: ' met passer en liniaal.' },
  ],
  tools: {
    geogebra: {
      title: 'Zelf een constructie maken',
      link: { label: 'GeoGebra Meetkunde', href: 'https://www.geogebra.org/geometry' },
      instruction: 'Gebruik de cirkel met middelpunt en straal en de rechte om je constructie te controleren.',
    },
  },
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'driehoek-construeren',
              prompt: 'Welke instrumenten gebruik je om een driehoek te construeren als je de drie zijlengtes kent? Leg kort uit hoe je te werk gaat.',
              answer: 'Je gebruikt een passer en een liniaal (of meetlat). Je tekent eerst één zijde, bijvoorbeeld AB = 7 cm. Dan zet je de passerpunt in A en teken je een cirkelboog met straal AC = 5 cm, en in B een cirkelboog met straal BC = 6 cm. Het snijpunt van de twee bogen is C. Je verbindt A, B en C. Dat lukt alleen als elke zijde korter is dan de som van de andere twee.',
            },
            {
              id: 'cirkel-straal',
              prompt: 'Een cirkel heeft straal 4 cm. Hoe groot is de diameter? Welk instrument gebruik je om zo’n cirkel te tekenen?',
              answer: 'De diameter is 2 × 4 cm = 8 cm. Je tekent de cirkel met een passer: de punt zet je in het middelpunt en je stelt de opening in op 4 cm (de straal). Dan draai je de passer rond.',
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Construeren met passer en liniaal',
          slides: [
            {
              layout: 'title', title: 'Construeren met passer en liniaal',
              subtitle: 'Teken figuren met gegeven eigenschappen, precies en controleerbaar.',
            },
            {
              layout: 'predict', title: 'Kan deze driehoek bestaan?',
              question: 'Je wil een driehoek construeren met zijden 3 cm, 4 cm en 8 cm. Lukt dat met passer en liniaal?',
              revealText: 'Nee. 3 + 4 = 7 is kleiner dan 8. De twee cirkelbogen om de uiteinden van de zijde van 8 cm zouden elkaar niet snijden. In een driehoek is elke zijde korter dan de som van de andere twee.',
            },
            {
              layout: 'definition', title: 'Construeren',
              term: 'Construeren',
              explanation: 'Iets precies tekenen met de juiste instrumenten en met gegeven eigenschappen.',
              conditions: [
                'Met passer en liniaal: een cirkel met gegeven middelpunt en straal, de middelloodlijn, de bissectrice, een driehoek met drie gegeven zijden en een ruit met gegeven zijde.',
                'Met meetlat en geodriehoek: een gegeven hoek tekenen, evenwijdige en loodrechte rechten tekenen.',
                'Een constructie is juist als de figuur aan alles voldoet wat gegeven is: lengtes, hoeken en ligging.',
              ],
            },
            {
              layout: 'steps', title: 'Stappenplan: driehoek met drie gegeven zijden',
              steps: [
                { text: 'Teken met de liniaal de eerste zijde, bijvoorbeeld AB = 7 cm.' },
                { text: 'Zet de passerpunt in A en teken een cirkelboog met straal AC = 5 cm.' },
                { text: 'Zet de passerpunt in B en teken een cirkelboog met straal BC = 6 cm.' },
                { text: 'Het snijpunt van de twee cirkelbogen is C. Verbind A met C en B met C.' },
                { text: 'Controleer de drie zijlengtes. Snijden de bogen elkaar niet, dan kan de driehoek niet bestaan.' },
              ],
            },
            {
              layout: 'steps', title: 'Stappenplan: middelloodlijn van AB',
              steps: [
                { text: 'Teken het lijnstuk AB.' },
                { text: 'Kies een passeropening die groter is dan de helft van |AB|.' },
                { text: 'Teken een cirkelboog met middelpunt A en met dezelfde opening een cirkelboog met middelpunt B.' },
                { text: 'De twee bogen snijden in twee punten. Verbind die twee punten met een rechte.' },
                { text: 'Controleer: de rechte staat loodrecht op AB en gaat door het midden van AB.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: cirkel, diameter en hoek',
              steps: [
                { formula: String.raw`\(r = 3\ \text{cm}\)`, annotation: 'De straal is 3 cm.' },
                { formula: String.raw`\(d = 2 \cdot r = 2 \times 3 = 6\ \text{cm}\)`, annotation: 'De diameter is twee keer de straal.' },
                { formula: String.raw`\(180^\circ - 35^\circ = 145^\circ\)`, annotation: 'De supplementaire hoek van 35° is 145°: samen 180°.' },
                { formula: String.raw`\(3 + 4 = 7 < 8\)`, annotation: 'Daarom bestaat een driehoek met zijden 3 cm, 4 cm en 8 cm niet.' },
              ],
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'Cirkel: passer met de straal als opening; diameter = 2 × straal.',
                'Driehoek met 3 zijden: twee cirkelbogen met de gegeven zijlengtes als stralen.',
                'Driehoek mogelijk? Elke zijde is korter dan de som van de andere twee.',
                'Middelloodlijn: twee gelijke cirkelbogen om de eindpunten, rechte door de twee snijpunten.',
                'Passer en liniaal voor cirkels en afstanden; meetlat en geodriehoek voor lengtes, hoeken en evenwijdige of loodrechte rechten.',
              ],
              keyTakeaway: 'Controleer na elke constructie alle gegeven eigenschappen.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Kies de juiste constructie', heading: 'Bedenk eerst je constructie en controleer daarna.',
          prompt: 'Lees de figuur en de opgave. Kies of bereken het juiste antwoord en druk op Controleer.',
          lab: {
            type: 'geometry',
            tasks: [
              {
                id: 'driehoek-5-6-7-constructie',
                kind: 'choice',
                prompt: 'Je wil driehoek ABC tekenen met |AB| = 7 cm, |BC| = 6 cm en |CA| = 5 cm. Welke constructie met passer en liniaal lukt?',
                figure: {
                  type: 'polygon',
                  vertices: [[1, 1], [8, 1], [3.7, 5.2]],
                  vertexLabels: ['A', 'B', 'C'],
                  sideLabels: ['7 cm', '6 cm', '5 cm'],
                  description: 'Driehoek ABC met |AB| = 7 cm, |BC| = 6 cm en |CA| = 5 cm.',
                },
                choices: [
                  'Teken AB = 7 cm, dan een cirkelboog om A met straal 5 cm en een cirkelboog om B met straal 6 cm; hun snijpunt is C.',
                  'Teken AB = 7 cm, dan een cirkelboog om A met straal 6 cm en een cirkelboog om B met straal 5 cm; hun snijpunt is C.',
                  'Teken AB = 7 cm en dan een cirkel om A met straal 7 cm; het snijpunt met de cirkel om B met straal 5 cm is C.',
                  'Dat lukt niet zonder de hoeken te kennen: met passer en liniaal kun je geen driehoek tekenen.',
                ],
                answerIndex: 0,
                hint: 'Om C te vinden zoek je een punt dat 5 cm van A en 6 cm van B ligt.',
                explanation: 'C ligt 5 cm van A (cirkel om A met straal AC = 5 cm) en 6 cm van B (cirkel om B met straal BC = 6 cm). Het snijpunt van beide cirkelbogen is C.',
              },
              {
                id: 'driehoeksongelijkheid',
                kind: 'choice',
                prompt: 'Welke drie lengtes kunnen samen géén driehoek vormen?',
                figure: {
                  type: 'polygon',
                  vertices: [[1, 1], [8, 1], [3.7, 5.2]],
                  vertexLabels: ['A', 'B', 'C'],
                  sideLabels: ['7 cm', '6 cm', '5 cm'],
                  description: 'Driehoek ABC met |AB| = 7 cm, |BC| = 6 cm en |CA| = 5 cm als voorbeeld van een geldige driehoek.',
                },
                choices: ['3 cm, 4 cm, 5 cm', '3 cm, 4 cm, 8 cm', '5 cm, 6 cm, 7 cm', '6 cm, 8 cm, 10 cm'],
                answerIndex: 1,
                hint: 'In een driehoek is de langste zijde altijd korter dan de som van de andere twee zijden.',
                explanation: '3 + 4 = 7 en dat is kleiner dan 8. De twee kortste zijden samen zijn korter dan de langste zijde, dus de cirkelbogen zouden elkaar niet snijden: 3 cm, 4 cm en 8 cm vormen geen driehoek. Bij 3, 4 en 5 is 3 + 4 = 7 groter dan 5.',
              },
              {
                id: 'cirkel-diameter',
                kind: 'number',
                prompt: 'Een cirkel heeft middelpunt O en straal 3 cm. Hoe groot is de diameter? Typ alleen het getal in cm.',
                figure: {
                  type: 'circle',
                  points: [{ angle: 0, label: 'A' }, { angle: 120, label: 'B' }],
                  segments: [['O', 'A']],
                  description: 'Cirkel met middelpunt O en punten A en B op de cirkel. De straal OA meet 3 cm.',
                },
                expected: '2 * 3',
                unit: 'cm',
                hint: 'De diameter is twee keer de straal.',
                explanation: String.raw`De diameter is twee keer de straal: \(d = 2 \cdot r = 2 \times 3 = 6\ \text{cm}\).`,
              },
              {
                id: 'middelloodlijn',
                kind: 'choice',
                prompt: 'Welke stappen horen bij de constructie van de middelloodlijn van lijnstuk AB met passer en liniaal?',
                figure: {
                  type: 'polygon',
                  vertices: [[2, 2], [8, 2], [5, 6]],
                  vertexLabels: ['A', 'B', 'C'],
                  description: 'Driehoek ABC met de horizontale zijde AB. De vraag gaat over de middelloodlijn van lijnstuk AB.',
                },
                choices: [
                  'Teken twee cirkelbogen met middelpunt A en middelpunt B en dezelfde straal groter dan de helft van AB; verbind de twee snijpunten.',
                  'Teken één cirkel om A met straal AB en verbind A met het snijpunt met de lijn AB.',
                  'Meet het midden van AB en teken daar een cirkel met straal AB.',
                  'Trek door A een lijn loodrecht op AB.',
                ],
                answerIndex: 0,
                hint: 'De middelloodlijn staat loodrecht op AB en gaat door het midden van AB.',
                explanation: 'Je kiest een straal die groter is dan de helft van AB en tekent twee cirkelbogen: één om A en één om B. De twee snijpunten liggen even ver van A als van B. De rechte door die twee snijpunten is de middelloodlijn: ze staat loodrecht op AB en gaat door het midden van AB.',
              },
              {
                id: 'supplementaire-hoek',
                kind: 'number',
                prompt: 'Je tekent een hoek van 35° met je geodriehoek. Hoeveel graden bedraagt de supplementaire hoek? Typ alleen het getal.',
                figure: {
                  type: 'polygon',
                  vertices: [[2, 1], [8, 1], [5, 5]],
                  vertexLabels: ['A', 'B', 'C'],
                  angleLabels: [{ at: 0, text: '35°' }],
                  description: 'Driehoek ABC met hoek A = 35°.',
                },
                expected: '180 - 35',
                unit: '°',
                hint: 'Twee supplementaire hoeken vormen samen een gestrekte hoek van 180°.',
                explanation: String.raw`De supplementaire hoek vormt met \(35^\circ\) een gestrekte hoek: \(180^\circ - 35^\circ = 145^\circ\).`,
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Construeer en beschrijf', heading: 'Werk in je schrift met passer, liniaal en geodriehoek.',
          instructions: [
            'Teken met passer en liniaal een cirkel met middelpunt M en straal 2,5 cm. Bereken de diameter in millimeter.',
            'Teken het lijnstuk AB = 6 cm en construeer de middelloodlijn. Leg uit waarom elk punt op de middelloodlijn even ver van A als van B ligt.',
            'Teken een hoek van 40° met je geodriehoek. Hoe groot is de supplementaire hoek?',
            'Construeer met passer en liniaal een driehoek met zijden 4 cm, 5 cm en 6 cm. Beschrijf je stappen.',
            'Je maakt een ruitvormig karton met zijde 3 cm en een hoek van 60°. Welke constructie met passer en liniaal gebruik je?',
            'Een leerling wil een driehoek tekenen met zijden 2 cm, 3 cm en 6 cm. De cirkelbogen snijden niet. Wat is de oorzaak? Verbeter de langste zijde zodat de driehoek wel kan bestaan (kies een geheel aantal cm).',
          ],
          extraInstructions: [
            'Construeer een driehoek met zijden 3 cm, 4 cm en 5 cm. Waarom is die driehoek rechthoekig? Leg uit met de stelling van Pythagoras.',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Welke driehoek kan je construeren?',
          prompt: 'Welke driehoek kan met passer en liniaal geconstrueerd worden?',
          options: ['2 cm, 3 cm, 6 cm', '4 cm, 5 cm, 9 cm', '6 cm, 8 cm, 11 cm', '1 cm, 2 cm, 4 cm'],
          answerIndex: 2,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
