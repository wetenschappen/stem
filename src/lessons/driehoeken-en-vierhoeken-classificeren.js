// Wiskunde 1e graad A-stroom · I-Wis-a LPD 19 (driehoeken en vierhoeken classificeren).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe classificeer je driehoeken en vierhoeken?',
  objectives: [
    { prefix: 'Ik kan driehoeken ', verb: 'classificeren', suffix: ' naar hun zijden: gelijkzijdig, gelijkbenig of ongelijkbenig.' },
    { prefix: 'Ik kan driehoeken ', verb: 'classificeren', suffix: ' naar hun hoeken: scherp-, recht- of stomphoekig.' },
    { prefix: 'Ik kan vierhoeken ', verb: 'herkennen', suffix: ' aan hun zijden, hoeken en diagonalen.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'soorten-driehoeken',
              prompt: 'Welke soorten driehoeken ken je volgens de lengtes van hun zijden? Welke volgens hun hoeken?',
              answer: 'Naar de zijden: gelijkzijdig (drie even lange zijden), gelijkbenig (twee even lange zijden) en ongelijkbenig (drie verschillende zijden). Naar de hoeken: scherphoekig (alle hoeken kleiner dan 90°), rechthoekig (één rechte hoek van 90°) en stomphoekig (één stompe hoek groter dan 90°).',
            },
            {
              id: 'vierkant-rechthoek',
              prompt: 'Wat weet je over de zijden, de hoeken en de diagonalen van een vierkant? En van een rechthoek?',
              answer: 'Een vierkant heeft vier even lange zijden en vier rechte hoeken. Zijn diagonalen zijn even lang, staan loodrecht op elkaar en snijden elkaar in het midden. Een rechthoek heeft vier rechte hoeken en overstaande zijden die even lang en evenwijdig zijn. Zijn diagonalen zijn even lang en snijden elkaar in het midden; ze staan niet loodrecht op elkaar (behalve bij een vierkant).',
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Driehoeken en vierhoeken classificeren',
          slides: [
            {
              layout: 'title', title: 'Driehoeken en vierhoeken classificeren',
              subtitle: 'Kijk naar zijden, hoeken en diagonalen en geef de juiste naam.',
            },
            {
              layout: 'predict', title: 'Welke soort driehoek?',
              question: 'Een driehoek heeft zijden 6 cm, 6 cm en 4 cm. Hoe heet hij volgens zijn zijden? En volgens zijn hoeken?',
              revealText: 'Gelijkbenig, want twee zijden zijn even lang (6 cm). Hij is scherphoekig: de grootste zijde is 6 cm en 6² + 4² = 36 + 16 = 52 is groter dan 6² = 36, dus de grootste hoek is kleiner dan 90°.',
            },
            {
              layout: 'definition', title: 'Soorten driehoeken',
              term: 'Classificatie van driehoeken',
              explanation: 'Je classificeert een driehoek op twee manieren: naar zijn zijden en naar zijn hoeken.',
              conditions: [
                'Naar de zijden: gelijkzijdig (3 even lange zijden), gelijkbenig (2 even lange zijden), ongelijkbenig (3 verschillende zijden).',
                'Naar de hoeken: scherphoekig (alle hoeken kleiner dan 90°), rechthoekig (één hoek van 90°), stomphoekig (één hoek groter dan 90°).',
                'De som van de hoeken van een driehoek is 180°. Daarom kan een driehoek hoogstens één rechte of stompe hoek hebben.',
              ],
              examples: [
                { formula: '3 cm, 4 cm, 5 cm', note: 'ongelijkbenig en rechthoekig (3² + 4² = 5²)' },
                { formula: '5 cm, 5 cm, 5 cm', note: 'gelijkzijdig en scherphoekig (60°, 60°, 60°)' },
              ],
            },
            {
              layout: 'properties', title: 'Vierhoeken vergelijken',
              properties: [
                { label: 'Vierkant', value: '4 even lange zijden, 4 rechte hoeken, 4 symmetrieassen; diagonalen even lang en loodrecht.' },
                { label: 'Rechthoek', value: 'Overstaande zijden even lang en evenwijdig, 4 rechte hoeken; diagonalen even lang.' },
                { label: 'Ruit', value: '4 even lange zijden, overstaande hoeken even groot; diagonalen staan loodrecht.' },
                { label: 'Parallellogram', value: 'Overstaande zijden even lang en evenwijdig; diagonalen snijden elkaar in het midden.' },
                { label: 'Trapezium', value: 'Precies één paar evenwijdige zijden (in deze les).' },
                { label: 'Vlieger', value: 'Twee paar aanliggende even lange zijden; één symmetrieas.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: zijden 3 cm, 4 cm, 5 cm',
              steps: [
                { formula: String.raw`\(3^2 + 4^2 = 9 + 16 = 25\)`, annotation: 'Kwadrateer de twee kortere zijden en tel op.' },
                { formula: String.raw`\(5^2 = 25\)`, annotation: 'Kwadrateer de langste zijde.' },
                { formula: String.raw`\(3^2 + 4^2 = 5^2\)`, annotation: 'Volgens Pythagoras is de hoek tegenover de zijde van 5 cm een rechte hoek: rechthoekig.' },
                { formula: String.raw`\(3 \ne 4 \text{ en } 4 \ne 5\)`, annotation: 'Alle zijden verschillen: de driehoek is ongelijkbenig.' },
              ],
            },
            {
              layout: 'steps', title: 'Zo classificeer je een vierhoek',
              steps: [
                { text: 'Vergelijk de vier zijden: zijn ze alle vier even lang? Dan is de vierhoek een vierkant of een ruit.' },
                { text: 'Controleer de hoeken: vier rechte hoeken? Dan is het een vierkant (als alle zijden gelijk zijn) of een rechthoek.' },
                { text: 'Kijk naar evenwijdigheid: twee paar overstaande evenwijdige zijden? Dan is het een parallellogram (met rechte hoeken: rechthoek of vierkant).' },
                { text: 'Precies één paar evenwijdige zijden? Dan is het een trapezium.' },
                { text: 'Twee paar aanliggende even lange zijden, maar niet alle vier even lang? Dan is het een vlieger.' },
              ],
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'Driehoek naar zijden: gelijkzijdig, gelijkbenig, ongelijkbenig.',
                'Driehoek naar hoeken: scherphoekig, rechthoekig, stomphoekig.',
                'Grootste zijde c: c² = a² + b² → rechthoekig; c² > a² + b² → stomphoekig; c² &lt; a² + b² → scherphoekig.',
                'Vierhoeken herken je aan zijden, hoeken, diagonalen en symmetrie.',
              ],
              keyTakeaway: 'Een vierkant is een bijzondere rechthoek én een bijzondere ruit.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Classificeer de figuur', heading: 'Bekijk de eigenschappen en classificeer.',
          prompt: 'Lees de zijden, hoeken en tekens in de figuur. Kies of typ daarna je antwoord en druk op Controleer.',
          lab: {
            type: 'geometry',
            tasks: [
              {
                id: 'driehoek-5-5-6',
                kind: 'choice',
                prompt: 'Welke soort driehoek is ABC op basis van de zijden?',
                figure: {
                  type: 'polygon',
                  vertices: [[2, 1], [8, 1], [5, 5]],
                  vertexLabels: ['A', 'B', 'C'],
                  sideLabels: ['6 cm', '5 cm', '5 cm'],
                  equalSides: [[1, 2]],
                  description: 'Driehoek ABC met |AB| = 6 cm, |BC| = 5 cm en |CA| = 5 cm. De zijden BC en CA hebben elk één streepje.',
                },
                choices: ['Gelijkzijdige driehoek', 'Gelijkbenige driehoek', 'Ongelijkbenige driehoek', 'Rechthoekige driehoek'],
                answerIndex: 1,
                hint: 'Kijk naar de lengtes van de drie zijden.',
                explanation: 'AB = 6 cm, BC = 5 cm en CA = 5 cm. Twee zijden zijn even lang, de derde is verschillend: ABC is een gelijkbenige driehoek.',
              },
              {
                id: 'driehoek-3-4-5',
                kind: 'choice',
                prompt: 'Welke soort driehoek is ABC?',
                figure: {
                  type: 'polygon',
                  vertices: [[2, 1], [8, 1], [8, 5.5]],
                  vertexLabels: ['A', 'B', 'C'],
                  sideLabels: ['4 cm', '3 cm', '5 cm'],
                  rightAngles: [1],
                  description: 'Driehoek ABC met |AB| = 4 cm, |BC| = 3 cm en |CA| = 5 cm. Bij hoek B staat een vierkantje voor de rechte hoek.',
                },
                choices: ['Scherphoekige driehoek', 'Rechthoekige driehoek', 'Stomphoekige driehoek', 'Gelijkzijdige driehoek'],
                answerIndex: 1,
                hint: 'Kijk naar het vierkantje bij hoek B.',
                explanation: 'Hoek B is 90°: ABC is een rechthoekige driehoek. De zijden kloppen: 3² + 4² = 9 + 16 = 25 = 5².',
              },
              {
                id: 'vierkant',
                kind: 'text',
                prompt: 'Welke vierhoek is ABCD? Typ de naam.',
                figure: {
                  type: 'polygon',
                  vertices: [[2, 1], [7, 1], [7, 6], [2, 6]],
                  vertexLabels: ['A', 'B', 'C', 'D'],
                  sideLabels: ['5 cm', '5 cm', '5 cm', '5 cm'],
                  rightAngles: [0, 1, 2, 3],
                  equalSides: [[0, 1, 2, 3]],
                  description: 'Vierhoek ABCD met vier zijden van 5 cm en vier rechte hoeken.',
                },
                expected: 'vierkant',
                alsoAccepted: ['een vierkant'],
                hint: 'Alle vier de zijden zijn even lang en alle hoeken zijn 90°.',
                explanation: 'ABCD heeft vier even lange zijden (5 cm) en vier rechte hoeken (90°): ABCD is een vierkant.',
              },
              {
                id: 'parallellogram',
                kind: 'choice',
                prompt: 'Welke vierhoek is ABCD? De overstaande zijden zijn evenwijdig.',
                figure: {
                  type: 'polygon',
                  vertices: [[2, 1], [8, 1], [7, 5], [1, 5]],
                  vertexLabels: ['A', 'B', 'C', 'D'],
                  sideLabels: ['6 cm', '4 cm', '6 cm', '4 cm'],
                  parallelSides: [[0, 2], [1, 3]],
                  description: 'Vierhoek ABCD met |AB| = |CD| = 6 cm en |BC| = |AD| = 4 cm. De pijltjes tonen dat AB evenwijdig is met CD en BC evenwijdig is met AD.',
                },
                choices: ['Rechthoek', 'Ruit', 'Parallellogram', 'Trapezium'],
                answerIndex: 2,
                hint: 'Beide paren overstaande zijden zijn evenwijdig en de zijden zijn niet allemaal even lang.',
                explanation: 'AB ∥ CD en BC ∥ AD, en de overstaande zijden zijn even lang (6 cm en 4 cm). Er zijn geen rechte hoeken. ABCD is een parallellogram.',
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Classificeer en leg uit', heading: 'Werk in je schrift.',
          instructions: [
            'Classificeer een driehoek met zijden 5 cm, 12 cm en 13 cm naar zijden en naar hoeken. Controleer met 5² + 12² = 13².',
            'Een driehoek heeft drie zijden van 7 cm. Welke hoeken heeft hij? Leg uit.',
            'Een vierhoek heeft vier even lange zijden van 6 cm, maar geen rechte hoeken. Welke vierhoek is het? Waarom is het geen vierkant?',
            'Een vierhoek heeft precies één paar evenwijdige zijden. Hoe heet die vierhoek?',
            'Een vlieger heeft de vorm van een vierhoek met AB = AD = 5 cm en BC = CD = 7 cm. Welke vierhoek is het? Hoeveel symmetrieassen heeft hij?',
            'Een leerling zegt: elke ruit is een vierkant. Klopt dat? Geef een tegenvoorbeeld.',
          ],
          extraInstructions: [
            'Bij een vierhoek zijn de diagonalen even lang en snijden ze elkaar in het midden. De zijden zijn niet allemaal even lang. Welke vierhoek is het? Leg uit.',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Classificeer de driehoek',
          prompt: 'Een driehoek heeft zijden 4 cm, 6 cm en 8 cm. Welke uitspraak is juist?',
          options: [
            'Ongelijkbenige en scherphoekige driehoek',
            'Ongelijkbenige en rechthoekige driehoek',
            'Ongelijkbenige en stomphoekige driehoek',
            'Gelijkbenige en stomphoekige driehoek',
          ],
          answerIndex: 2,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
