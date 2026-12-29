// Wiskunde 2e jaar · geïnspireerd door Nando 2 M1 (transformaties van het vlak).
// De voorbeelden, roosterfiguren en opdrachten zijn zelf gemaakt.
const grid = [14, 6]
const points = [[2, 2], [5, 2], [4, 4]]
const mirror = { kind: 'reflection', axis: 'vertical', at: 7 }
const shift = { kind: 'translation', vector: [7, 1] }
const mirrorFigure = { grid, points, rule: mirror }

export const board = {
  subject: 'Wiskunde',
  title: 'Wat blijft gelijk bij spiegelen en verschuiven?',
  objectives: [
    { prefix: 'Ik kan een driehoek ', verb: 'spiegelen', suffix: ' op een rooster.' },
    { prefix: 'Ik kan een driehoek ', verb: 'verschuiven', suffix: ' volgens een pijl.' },
    { prefix: 'Ik kan de lengte en omloopzin ', verb: 'vergelijken', suffix: ' vóór en na.' },
  ],
  tools: {
    geogebra: { title: 'Zelf een spiegelbeeld construeren', link: { label: 'GeoGebra Meetkunde', href: 'https://www.geogebra.org/geometry' } },
  },
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Tel de vakjes', thinkSeconds: 40,
          questions: [
            {
              id: 'afstand', prompt: 'Hoe ver ligt A van de spiegelas s?',
              answer: '5 vakjes. Tel horizontaal van A naar de verticale as.',
              visualization: {
                type: 'triangle-figure', ...mirrorFigure, showImage: false,
                description: 'Rooster van 14 bij 6 vakjes met driehoek ABC: A(2; 2), B(5; 2), C(4; 4). De verticale spiegelas s staat op kolom 7.',
              },
            },
            {
              id: 'zijde', prompt: 'Je schuift A en B allebei 3 vakjes naar rechts. Wat gebeurt er met de lengte van AB?',
              answer: 'De lengte blijft gelijk: beide eindpunten bewegen even ver in dezelfde richting.',
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Van origineel naar beeld',
          slides: [
            { layout: 'title', title: 'Spiegelen en verschuiven', subtitle: 'Wat blijft gelijk? Wat verandert?' },
            {
              layout: 'triangle-figure', title: 'Spiegelen om een as',
              figure: {
                ...mirrorFigure, showGuide: true,
                description: 'Rooster van 14 bij 6 vakjes met de verticale spiegelas s op kolom 7. Driehoek ABC heeft A(2; 2), B(5; 2), C(4; 4); het spiegelbeeld A′B′C′ heeft A′(12; 2), B′(9; 2), C′(10; 4).',
              },
              caption: 'A en A′ liggen op gelijke afstand van s. De verbinding AA′ staat loodrecht op s.',
            },
            {
              layout: 'triangle-figure', title: 'Verschuiven volgens een pijl',
              figure: {
                grid, points, rule: shift, showGuide: true,
                description: 'Rooster van 14 bij 6 vakjes. Driehoek ABC heeft A(2; 2), B(5; 2), C(4; 4); het beeld A′B′C′ heeft A′(9; 3), B′(12; 3), C′(11; 5). Een pijl loopt van A naar A′.',
              },
              caption: 'Verplaats elk hoekpunt 7 vakjes naar rechts en 1 vakje omhoog.',
            },
            {
              layout: 'steps', title: 'Vergelijk het origineel en het beeld',
              steps: [
                { text: 'De overeenkomstige zijden en hoeken blijven even groot bij beide transformaties.' },
                { text: 'Volg A → B → C rond het origineel en A′ → B′ → C′ rond het beeld. Dat is de omloopzin.' },
                { text: 'Bij spiegelen keert de omloopzin om. Bij verschuiven blijft die gelijk.' },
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
          id: 'lab', kind: 'lab', title: 'Voorspel en vergelijk', heading: 'Wat blijft gelijk?',
          prompt: 'Voorspel wat gelijk blijft tussen ABC en A′B′C′. Verplaats daarna punt A en vergelijk.',
          promptEmphasis: ['Voorspel', 'punt A'],
          lab: { type: 'transformations', grid, points, limits: { x: [1, 3], y: [1, 4] }, rules: [mirror, shift] },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Teken beide beelden', heading: 'Teken en vergelijk in je schrift.',
          instructions: [
            'Teken een rooster van 14 vakjes breed en 6 hoog. Tel kolommen en rijen vanaf 0 linksonder.',
            'Teken de driehoek A(2; 1), B(4; 1), C(3; 4) en de verticale spiegelas s door kolom 7.',
            'Teken het spiegelbeeld. Schrijf bij elk hoekpunt van het beeld zijn naam met een accent.',
            'Schuif nu de oorspronkelijke driehoek 6 vakjes naar rechts en 1 omhoog. Vergelijk bij beide beelden de lengte van AB en de omloopzin.',
          ],
          extraInstructions: ['Kies een punt op s. Leg uit waarom het bij de spiegeling niet beweegt.'],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Vergelijk de omloopzin', prompt: 'Wat doet deze spiegeling met de vorm en de omloopzin?',
          visualization: {
            type: 'triangle-figure', ...mirrorFigure, points: [[2, 1], [5, 3], [3, 4]],
            description: 'Rooster van 14 bij 6 vakjes met de verticale spiegelas s op kolom 7. Driehoek ABC heeft A(2; 1), B(5; 3), C(3; 4); het spiegelbeeld A′B′C′ heeft A′(12; 1), B′(9; 3), C′(11; 4).',
          },
          options: ['Even groot; de omloopzin blijft gelijk.', 'Even groot; de omloopzin keert om.', 'Het beeld wordt groter.', 'Het beeld wordt kleiner.'],
          answerIndex: 1,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Verklaar het verschil' },
      ],
    },
  ],
}
