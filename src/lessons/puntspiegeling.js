// Wiskunde 2e jaar · geïnspireerd op Nando 2 M1 (transformaties van het vlak: puntspiegeling).
// Alle roosterfiguren, voorbeelden en opdrachten zijn eigen materiaal.
const grid = [14, 8]
const points = [[3, 2], [6, 2], [5, 4]]
const center = [7, 3]
const rule = { kind: 'point-reflection', center }
const recallGrid = [14, 6]
const recallPoints = [[2, 2], [5, 2], [4, 4]]

export const board = {
  subject: 'Wiskunde',
  title: 'Wat doet een puntspiegeling met een driehoek?',
  objectives: [
    { prefix: 'Ik kan een figuur ', verb: 'spiegelen', suffix: ' om een punt M.' },
    { prefix: 'Ik kan de coördinaten van het ', verb: 'beeld', suffix: ' berekenen met x′ = 2c − x en y′ = 2d − y.' },
    { prefix: 'Ik kan uitleggen waarom M het ', verb: 'midden', suffix: ' is van het lijnstuk tussen een punt P (P ≠ M) en zijn beeld P′.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'voorkennis', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'spiegelen',
              prompt: 'Spiegel het punt P(2; 5) om de verticale as door x = 4. Wat zijn de coördinaten van P′?',
              answer: 'P′(6; 5): de afstand tot de as blijft 2, maar P′ ligt aan de andere kant van x = 4. De y-coördinaat blijft gelijk.',
            },
            {
              id: 'verschuiven',
              prompt: 'Wat zijn de coördinaten van A′ na een verschuiving van A(2; 2) over 7 vakjes naar rechts en 1 vakje omhoog?',
              visualization: {
                type: 'triangle-figure', grid: recallGrid, points: recallPoints,
                rule: { kind: 'translation', vector: [7, 1] }, showImage: false,
                description: 'Rooster van 14 bij 6 vakjes met driehoek ABC: A(2; 2), B(5; 2), C(4; 4).',
              },
              answer: 'A′(9; 3): 2 + 7 = 9 voor de x-coördinaat en 2 + 1 = 3 voor de y-coördinaat.',
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Spiegelen om een punt',
          slides: [
            {
              layout: 'title', title: 'Puntspiegeling',
              subtitle: 'Spiegel een figuur om een punt M.',
            },
            {
              layout: 'predict', title: 'Spiegel P om M',
              question: 'Spiegel het punt P(2; 5) om M(4; 3). Waar komt P′ terecht?',
              revealText: 'P′(6; 1). M is het midden van PP′: (2 + 6) : 2 = 4 en (5 + 1) : 2 = 3.',
            },
            {
              layout: 'triangle-figure', title: 'Puntspiegeling om M(7; 3)',
              figure: {
                grid, points, rule, showGuide: true,
                description: 'Rooster van 14 bij 8 vakjes met driehoek ABC: A(3; 2), B(6; 2), C(5; 4) en het punt M(7; 3). Het beeld A′B′C′ heeft A′(11; 4), B′(8; 4), C′(9; 2).',
              },
              caption: 'M is het midden van AA′, BB′ en CC′. De driehoek maakt een halve draai (180°) om M.',
            },
            {
              layout: 'steps', title: 'Zo vind je het beeld bij een puntspiegeling om M(c; d)',
              steps: [
                { text: 'Bereken voor elk hoekpunt x′ = 2c − x en y′ = 2d − y.' },
                { text: 'M is het midden van het lijnstuk tussen een punt en zijn beeld: (x + x′) : 2 = c en (y + y′) : 2 = d.' },
                { text: 'Controleer: de lengtes van de zijden en de omloopzin blijven gelijk.' },
                { text: 'Een puntspiegeling om M is een draaiing van 180° rond het centrum M. M zelf blijft op zijn plaats: M is een dekpunt.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Voorbeeld: A(3; 2) om M(7; 3)',
              steps: [
                { formula: String.raw`\(A(3; 2),\ M(c; d) = M(7; 3)\)`, annotation: 'Gebruik M als midden van AA′.' },
                { formula: String.raw`\(x' = 2 \cdot 7 - 3 = 11\)`, annotation: 'x′ = 2c − x' },
                { formula: String.raw`\(y' = 2 \cdot 3 - 2 = 4\)`, annotation: 'y′ = 2d − y' },
                { formula: String.raw`\(A' = (11;\ 4)\)`, annotation: 'Controle: (3 + 11) : 2 = 7 en (2 + 4) : 2 = 3.' },
              ],
            },
            {
              layout: 'steps', title: 'Wat blijft gelijk bij een puntspiegeling?',
              steps: [
                { text: 'De lengte van elke zijde blijft gelijk: het origineel en het beeld zijn congruent.' },
                { text: 'De omloopzin blijft gelijk, net als bij een draaiing.' },
                { text: 'Voor elk punt P ≠ M liggen P en het beeld P′ op dezelfde afstand van M, aan weerszijden van M.' },
                { text: 'M zelf blijft op zijn plaats: M is een dekpunt. Twee keer spiegelen om hetzelfde punt geeft het origineel terug.' },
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
          id: 'lab', kind: 'lab', title: 'Spiegel de driehoek om M',
          heading: 'Spiegel de driehoek om M(7; 3).',
          prompt: 'Voorspel eerst wat gelijk blijft tussen ABC en A′B′C′. Beweeg daarna punt A en controleer of M het midden van AA′ blijft en of de lengtes gelijk blijven.',
          promptEmphasis: ['Voorspel', 'punt A'],
          lab: { type: 'transformations', grid, points, limits: { x: [2, 4], y: [1, 4] }, rules: [rule] },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Spiegel en bereken', heading: 'Teken en bereken in je schrift.',
          instructions: [
            'Teken een rooster van 14 bij 8 vakjes; tel de kolommen en rijen vanaf 0 linksonder. Teken de driehoek A(3; 2), B(6; 2), C(5; 4) en het punt M(7; 3). Spiegel de driehoek om M en teken het beeld A′B′C′.',
            'Bereken de coördinaten van A′, B′ en C′ na een puntspiegeling om M(7; 3).',
            'Spiegel het punt P(2; 5) om M(4; 3). Bereken P′ en controleer dat M het midden van PP′ is.',
            'Spiegel het punt Q(8; 1) om M(5; 4). Bereken Q′.',
            'Leg uit wat gelijk blijft bij een puntspiegeling.',
            'Een leerling spiegelt A(3; 2) om M(7; 3) en schrijft A′(4; 1): hij rekent 7 − 3 = 4 en 3 − 2 = 1. Wat is fout? Verbeter en controleer met het midden.',
          ],
          extraInstructions: [
            'Spiegel de driehoek A(3; 2), B(6; 2), C(5; 4) om M(7; 3). Spiegel daarna het beeld nog eens om M(7; 3). Waar kom je uit? Leg uit.',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Bereken het beeld van A',
          prompt: 'Wat is het beeld van A(4; 2) na een puntspiegeling om M(8; 5)?',
          visualization: {
            type: 'triangle-figure', grid, points: [[4, 2], [6, 2], [5, 4]],
            rule: { kind: 'point-reflection', center: [8, 5] }, showImage: false,
            description: 'Rooster van 14 bij 8 vakjes met driehoek ABC: A(4; 2), B(6; 2), C(5; 4) en het punt M(8; 5).',
          },
          options: ['(12; 8)', '(4; 3)', '(12; 3)', '(12; 7)'],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
