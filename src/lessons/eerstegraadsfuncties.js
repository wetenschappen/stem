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
      time: '15 min',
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
              answer: 'Beide rechten stijgen; g is steiler. Ze snijden de y-as op dezelfde plaats, in (0; 1).',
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
                { text: 'a is de richtingscoëfficiënt: bij a > 0 stijgt de rechte, bij a < 0 daalt ze en bij a = 0 loopt ze horizontaal.' },
                { text: 'b is de y-waarde waar de rechte de y-as snijdt: het punt (0; b).' },
                { text: 'Bij a ≠ 0 heeft de rechte één nulpunt: het snijpunt met de x-as. De x-waarde daarvan is de nulwaarde.' },
                { text: 'De tekentabel toont het teken van f(x) links en rechts van de nulwaarde: onder de x-as is f(x) < 0, boven de x-as is f(x) > 0.' },
              ],
            },
            {
              layout: 'linear-function',
              title: 'Lees de rechte af',
              figure: { a: 2, b: -1, domain: [-3, 3], range: [-3, 3] },
              caption: String.raw`De rechte van \(f(x) = 2x - 1\) stijgt, want \(a = 2 > 0\).`,
              observations: [
                String.raw`Bij \(x = 0\) is \(f(0) = -1\): de rechte snijdt de y-as in \((0; -1)\).`,
                String.raw`De rechte snijdt de x-as tussen \(x = 0\) en \(x = 1\). Daar is \(f(x) = 0\).`,
                String.raw`Rechts van dat snijpunt gaat de rechte omhoog: daar is \(f(x)\) positief.`,
              ],
            },
            {
              layout: 'value-table',
              title: 'Waardentabel van f(x) = 2x − 1',
              formula: 'f(x) = 2x − 1',
              rows: [
                { x: '−1', y: '−3' },
                { x: '0', y: '−1' },
                { x: '1', y: '1', highlight: true },
                { x: '2', y: '3' },
              ],
              calculation: 'f(1) = 2 · 1 − 1 = 1',
            },
            {
              layout: 'equation-solver',
              title: 'Bereken de nulwaarde',
              steps: [
                { formula: String.raw`\(0=2x-1\)`, annotation: 'Stel f(x) = 0: het nulpunt ligt op de x-as.' },
                { formula: String.raw`\(2x=1\)`, annotation: 'Tel 1 op bij beide leden.' },
                { formula: String.raw`\(x=\frac{1}{2}\)`, annotation: 'Deel beide leden door 2. De nulwaarde is x = 1/2 = 0,5.' },
                { formula: String.raw`\(f\left(\frac{1}{2}\right)=2\cdot\frac{1}{2}-1=1-1=0\)`, annotation: 'Controle: het nulpunt is (1/2; 0).' },
              ],
            },
            {
              layout: 'sign-table',
              title: 'Tekentabel van f(x) = 2x − 1',
              a: 2,
              b: -1,
              caption: String.raw`Omdat \(a = 2 > 0\) stijgt de rechte. Links van de nulwaarde (\(x < 1/2\)) ligt de grafiek onder de x-as, dus \(f(x) < 0\). Rechts (\(x > 1/2\)) ligt ze boven de x-as, dus \(f(x) > 0\). Bij een dalende rechte (\(a < 0\)) zijn de tekens omgekeerd.`,
              note: String.raw`Controle met de waardentabel: \(f(0) = -1 < 0\) en \(f(1) = 1 > 0\).`,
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
      time: '30 min',
      cards: [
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
            'Stel de tekentabel van f(x) = 2x − 3 op: schrijf x < nulwaarde, x = nulwaarde en x > nulwaarde in de bovenste rij en vul in de onderste rij −, 0 of + in.',
            'Leg met de grafiek (en controleer met een waarde uit je waardentabel) uit waarom de tekens links en rechts van de nulwaarde verschillen.',
          ],
          instructionEmphasis: [
            ['waardentabel'],
            ['assenstelsel', 'punten'],
            ['rechte', 'snijpunt met de y-as'],
            ['nulwaarde', 'controleer'],
            ['tekentabel', '−, 0 of +'],
            ['links', 'rechts', 'verschillen'],
          ],
          extraInstructions: ['Teken op hetzelfde assenstelsel ook g(x) = 2x + 3. Vergelijk de richting en het snijpunt met de y-as.'],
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
          options: ['In (0; 4).', 'In (2; 0).', 'In (−2; 0).', 'In (0; −2).'],
          answerIndex: 1,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Terug naar de doelen' },
      ],
    },
  ],
}
