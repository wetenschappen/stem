// Wiskunde 2e jaar · geïnspireerd op Nando 2 M1 (transformaties van het vlak: rotatie).
// Alle roosterfiguren, voorbeelden en opdrachten zijn eigen materiaal.
const grid = [14, 9]
const points = [[3, 2], [5, 2], [4, 4]]
const center = [6, 5]
const rule = { kind: 'rotation', angle: 90, center }
const recallGrid = [14, 6]
const recallPoints = [[2, 2], [5, 2], [4, 4]]

export const board = {
  subject: 'Wiskunde',
  title: 'Wat gebeurt er als je een driehoek 90° draait?',
  objectives: [
    { prefix: 'Ik kan een figuur ', verb: 'roteren', suffix: ' over 90° in tegenwijzerzin rond een centrum M.' },
    { prefix: 'Ik kan de coördinaten van het ', verb: 'beeld', suffix: ' berekenen.' },
    { prefix: 'Ik kan uitleggen wat ', verb: 'gelijk blijft', suffix: ' bij een draaiing: lengte, vorm en omloopzin.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'voorkennis', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'coordinaten',
              prompt: 'Op een rooster liggen A(3; 2) en B(6; 2). Hoeveel vakjes liggen A en B uit elkaar? Wat zijn de coördinaten van A als je A 3 vakjes naar links verschuift?',
              answer: 'A en B liggen 3 vakjes uit elkaar: van x = 3 tot x = 6. Na 3 vakjes naar links is A = (0; 2).',
            },
            {
              id: 'spiegelen',
              prompt: 'Spiegel de driehoek om de verticale as s op kolom 7. Wat zijn de coördinaten van A′?',
              visualization: {
                type: 'triangle-figure', grid: recallGrid, points: recallPoints,
                rule: { kind: 'reflection', axis: 'vertical', at: 7 }, showImage: false,
                description: 'Rooster van 14 bij 6 vakjes met driehoek ABC: A(2; 2), B(5; 2), C(4; 4). De verticale spiegelas s staat op kolom 7.',
              },
              answer: 'A′(12; 2): A ligt 5 vakjes links van s en het beeld A′ ligt 5 vakjes rechts van s, op dezelfde hoogte.',
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Draaien om een centrum',
          slides: [
            {
              layout: 'title', title: 'Draaien om een centrum',
              subtitle: 'Draai een figuur 90° in tegenwijzerzin (tegen de klok) rond een vast punt M.',
            },
            {
              layout: 'predict', title: 'Draai het punt A om O',
              question: 'Draai het punt A(2; 1) 90° in tegenwijzerzin om de oorsprong O(0; 0). Waar komt A′ terecht?',
              revealText: 'A′(−1; 2). De afstand tot O blijft gelijk en de richting draait een kwartslag in tegenwijzerzin.',
            },
            {
              layout: 'triangle-figure', title: 'Draaien over 90° rond M(6; 5)',
              figure: {
                grid, points, rule, showGuide: true,
                description: 'Rooster van 14 bij 9 vakjes met driehoek ABC: A(3; 2), B(5; 2), C(4; 4) en het centrum M(6; 5). Het beeld A′B′C′ heeft A′(9; 2), B′(9; 4), C′(7; 3).',
              },
              caption: 'Elk punt draait 90° in tegenwijzerzin rond M. A(3; 2) wordt A′(9; 2), B(5; 2) wordt B′(9; 4) en C(4; 4) wordt C′(7; 3).',
            },
            {
              layout: 'steps', title: 'Zo bereken je het beeld bij een draaiing van 90°',
              steps: [
                { text: 'Bereken voor elk hoekpunt de verschillen dx = x − c en dy = y − d met het centrum M(c; d).' },
                { text: 'Bij 90° in tegenwijzerzin: dx′ = −dy en dy′ = dx.' },
                { text: 'Het beeldpunt is (c + dx′; d + dy′).' },
                { text: 'Controleer: de afstand van elk punt tot M blijft gelijk en de lengtes van de zijden blijven gelijk.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Voorbeeld: hoekpunt A(3; 2) rond M(6; 5)',
              steps: [
                { formula: String.raw`\(A(3; 2),\ M(c; d) = M(6; 5)\)`, annotation: 'Bepaal eerst dx en dy van A tot M.' },
                { formula: String.raw`\(dx = 3 - 6 = -3,\quad dy = 2 - 5 = -3\)`, annotation: 'dx = x − c en dy = y − d.' },
                { formula: String.raw`\(dx' = -dy = 3,\quad dy' = dx = -3\)`, annotation: 'Bij 90° in tegenwijzerzin draaien de verschillen.' },
                { formula: String.raw`\(A' = (6 + 3;\ 5 - 3) = (9;\ 2)\)`, annotation: 'Controle: A en A′ liggen even ver van M.' },
              ],
            },
            {
              layout: 'steps', title: 'Wat blijft gelijk bij een draaiing?',
              steps: [
                { text: 'De lengte van elke zijde blijft gelijk: driehoek ABC en het beeld A′B′C′ zijn congruent.' },
                { text: 'De vorm en de omloopzin blijven gelijk, in tegenstelling tot een spiegeling om een as.' },
                { text: 'De afstand van elk punt tot het centrum M blijft gelijk.' },
                { text: 'Het centrum M blijft op zijn plaats: M is een dekpunt. De draaihoek is voor elk punt dezelfde (hier 90° in tegenwijzerzin).' },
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
          id: 'lab', kind: 'lab', title: 'Draai de driehoek om M',
          heading: 'Draai de driehoek 90° in tegenwijzerzin rond M(6; 5).',
          prompt: 'Voorspel eerst wat gelijk blijft tussen ABC en A′B′C′. Beweeg daarna punt A en controleer wat er met de afstand tot M en met de lengtes gebeurt.',
          promptEmphasis: ['Voorspel', 'punt A'],
          lab: { type: 'transformations', grid, points, limits: { x: [2, 4], y: [2, 3] }, rules: [rule] },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Draai en bereken', heading: 'Teken en bereken in je schrift.',
          instructions: [
            'Teken een rooster van 14 bij 9 vakjes; tel de kolommen en rijen vanaf 0 linksonder. Teken de driehoek A(3; 2), B(5; 2), C(4; 4) en het centrum M(6; 5). Draai de driehoek 90° in tegenwijzerzin rond M en teken het beeld A′B′C′.',
            'Bereken de coördinaten van A′, B′ en C′ na een draaiing van 90° in tegenwijzerzin rond M(6; 5).',
            'Draai het punt P(2; 1) 90° in tegenwijzerzin om O(0; 0). Bereken P′.',
            'Draai het punt Q(5; 2) 90° in tegenwijzerzin om M(3; 3). Bereken Q′.',
            'Leg uit wat gelijk blijft bij een draaiing en wat verandert in vergelijking met een spiegeling om een as.',
            'Een leerling draait A(3; 2) 90° in tegenwijzerzin om M(6; 5) en schrijft A′(3; 8). Hij bewaart x en rekent alleen y′ = 5 + 3 = 8. Wat is fout? Verbeter.',
          ],
          extraInstructions: [
            'Draai A(3; 2) 90° in tegenwijzerzin om M(6; 5) en daarna nog eens 90° in tegenwijzerzin om M(6; 5). Waar kom je uit? Welke draaiing is dat in één keer?',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Bereken het beeld van A',
          prompt: 'Wat is het beeld van A(4; 2) na een draaiing van 90° in tegenwijzerzin rond M(7; 5)?',
          visualization: {
            type: 'triangle-figure', grid, points: [[4, 2], [6, 2], [5, 4]],
            rule: { kind: 'rotation', angle: 90, center: [7, 5] }, showImage: false,
            description: 'Rooster van 14 bij 9 vakjes met driehoek ABC: A(4; 2), B(6; 2), C(5; 4) en het centrum M(7; 5).',
          },
          options: ['(10; 2)', '(4; 8)', '(3; −3)', '(10; 8)'],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
