// Wiskunde 3e jaar · gebaseerd op de openbare methode Nando 3:
// M12 Eerstegraadsfuncties en constante functies, M15 Vergelijking van rechten.
// Alle teksten zijn zelf geschreven; er is geen cursusmateriaal overgenomen.
export const board = {
  subject: 'Wiskunde',
  title: 'Wat doen a en b met de grafiek van f(x) = ax + b?',
  objectives: [
    { prefix: 'Ik kan ', verb: 'aflezen', suffix: ' wat a en b met de rechte doen.' },
    { prefix: 'Ik kan de grafiek van f(x) = ax + b ', verb: 'tekenen', suffix: ' met een waardentabel.' },
    { prefix: 'Ik kan de nulwaarde ', verb: 'berekenen', suffix: ' en de tekentabel opstellen.' },
  ],
  tools: {
    geogebra: {
      title: 'Grafiek tekenen',
      link: { label: 'GeoGebra', href: 'https://www.geogebra.org/graphing' },
      instruction: String.raw`Voer \(f(x)=2x-3\) in.`,
    },
    desmos: {
      title: 'Grafieken vergelijken',
      link: { label: 'Desmos', href: 'https://www.desmos.com/calculator' },
      instruction: 'Voer twee functievoorschriften onder elkaar in.',
    },
  },
  phases: [
    {
      id: 'A',
      title: 'Instap',
      time: '5 min',
      cards: [
        {
          id: 'voorspel',
          kind: 'recall',
          title: 'Voorspel de helling',
          thinkSeconds: 40,
          questions: [
            {
              id: 'richting',
              visualization: { type: 'linear-function', a: 2, b: 1 },
              prompt: 'Hoe veranderen de y-waarden als je van links naar rechts langs deze rechte gaat? Hoe zie je dat?',
              promptEmphasis: ['y-waarden', 'Hoe zie je dat?'],
              answer: 'De y-waarden worden groter. Je ziet dat de rechte naar rechts omhoog loopt.',
            },
            {
              id: 'helling',
              prompt: 'Vergelijk f(x) = x + 1 met g(x) = 3x + 1. Wat verandert er aan de grafiek? Wat blijft gelijk?',
              promptEmphasis: ['f(x) = x + 1', 'g(x) = 3x + 1'],
              answer: 'Beide rechten stijgen; g is steiler. Ze snijden de y-as op dezelfde plaats, in (0, 1).',
            },
          ],
        },
        {
          id: 'uitleg',
          kind: 'presentation',
          title: 'Bekijk de rechte',
          slides: [
            { layout: 'title', title: 'Eerstegraadsfuncties', subtitle: 'De grafiek van f(x) = ax + b' },
            {
              layout: 'steps',
              title: 'Wat doen a en b?',
              steps: [
                { text: 'a is de richtingscoëfficiënt. Als a > 0 stijgt de rechte; als a < 0 daalt ze.' },
                { text: 'b is de y-waarde waar de rechte de y-as snijdt: het punt (0, b).' },
                { text: 'De rechte snijdt de x-as in het nulpunt. De x-waarde daarvan is de nulwaarde.' },
              ],
            },
            {
              layout: 'value-table',
              title: 'Waardentabel van f(x) = 2x − 1',
              formula: 'f(x) = 2x − 1',
              rows: [
                { x: '−1', y: '−3' },
                { x: '0', y: '−1' },
                { x: '1', y: '1' },
                { x: '2', y: '3' },
              ],
            },
            {
              layout: 'predict',
              title: 'Twee rechten',
              question: 'Twee rechten hebben dezelfde a, maar een verschillende b. Wat merk je op?',
              revealText: 'De rechten zijn evenwijdig. Ze hebben dezelfde richting, maar snijden de y-as in verschillende punten.',
            },
          ],
        },
      ],
    },
    {
      id: 'B',
      title: 'Verwerken',
      time: '10 min',
      cards: [
        {
          id: 'schets',
          kind: 'paper',
          title: 'Teken de grafiek',
          heading: 'Teken in je schrift de grafiek van f(x) = 2x − 3.',
          headingEmphasis: ['de grafiek'],
          instructions: [
            'Vul een waardentabel in voor x = −1, 0, 1, 2.',
            'Teken een assenstelsel en zet de punten erin.',
            'Teken de rechte en lees het snijpunt met de y-as af.',
            'Bereken de nulwaarde en controleer ze op je grafiek.',
          ],
          instructionEmphasis: [
            ['waardentabel'],
            ['assenstelsel', 'punten'],
            ['rechte', 'snijpunt met de y-as'],
            ['nulwaarde', 'controleer'],
          ],
          extraInstructions: ['Teken op hetzelfde assenstelsel ook g(x) = 2x + 3. Vergelijk de richting en het snijpunt met de y-as.'],
        },
        {
          id: 'lab',
          kind: 'lab',
          title: 'Ontdek wat a en b doen',
          heading: 'Verander a en b en kijk naar de grafiek.',
          headingEmphasis: ['a', 'b'],
          prompt: 'Wat gebeurt er met de rechte als je a verandert? Wat gebeurt er als je b verandert?',
          promptEmphasis: ['a', 'b'],
          lab: {
            type: 'linear-function',
            a: 2,
            b: -3,
            aMin: -4,
            aMax: 4,
            bMin: -6,
            bMax: 6,
            step: 0.5,
            domain: [-6, 6],
            range: [-6, 6],
            tableValues: [-2, -1, 0, 1, 2],
          },
        },
      ],
    },
    {
      id: 'C',
      title: 'Afsluiting',
      time: '5 min',
      cards: [
        {
          id: 'exit',
          kind: 'exit',
          title: 'Beantwoord het exitticket',
          visualization: { type: 'linear-function', a: -2, b: 4 },
          prompt: 'Waar snijdt de grafiek de x-as?',
          promptEmphasis: ['x-as'],
          options: ['In (0, 4).', 'In (2, 0).', 'In (−2, 0).', 'In (0, −2).'],
          answerIndex: 1,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Terug naar de doelen' },
      ],
    },
  ],
}
