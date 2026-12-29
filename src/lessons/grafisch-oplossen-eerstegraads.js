// Wiskunde 2e graad · II-WisS''-d LPD 25 (vergelijkingen en ongelijkheden grafisch oplossen).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
const figuurFG = {
  range: { x: [-3, 5], y: [-2, 6] },
  points: [],
  lines: [
    { p: [0, 1], d: [1, 1], label: 'f' },
    { p: [0, 5], d: [1, -1], label: 'g' },
  ],
  description: 'Assenstelsel met de rechten f: y = x + 1 en g: y = −x + 5.',
}
const figuurPQ = {
  range: { x: [-2, 5], y: [-3, 3] },
  points: [],
  lines: [
    { p: [0, 2], d: [1, -1], label: 'p' },
    { p: [4, 0], d: [1, 1], label: 'q' },
  ],
  description: 'Assenstelsel met de rechten p: y = −x + 2 en q: y = x − 4.',
}

export const board = {
  subject: 'Wiskunde',
  title: 'Hoe los je een eerstegraadsvergelijking of -ongelijkheid grafisch op?',
  objectives: [
    { prefix: 'Ik kan de oplossing van ', verb: 'f(x) = g(x)', suffix: ' aflezen als de x-coördinaat van het snijpunt.' },
    { prefix: 'Ik kan met de ligging van twee grafieken ', verb: 'bepalen', suffix: ' voor welke x geldt dat f(x) ≤ g(x) of f(x) > g(x).' },
    { prefix: 'Ik kan de grafische oplossing ', verb: 'noteren', suffix: ' als een interval of als een opsomming van getallen.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'snijpunt',
              prompt: 'Hoe bereken je het snijpunt van de rechten y = 2x + 1 en y = −x + 7?',
              answer: String.raw`Stel de twee uitdrukkingen gelijk: \(2x+1=-x+7\), dus \(3x=6\) en \(x=2\). Dan is \(y=2\cdot2+1=5\). Het snijpunt is \((2; 5)\).`,
            },
            {
              id: 'halfvlak',
              prompt: 'Wat betekent de ongelijkheid y ≤ 2x + 1 voor een punt (x; y) in het vlak? Beschrijf de ligging ten opzichte van de rechte.',
              answer: String.raw`Voor elk punt op of onder de rechte \(y=2x+1\) geldt \(y\le 2x+1\): het is het halfvlak onder de rechte, inclusief de rechte zelf. Voor \(y>2x+1\) ligt het punt strikt boven de rechte.`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Grafisch oplossen',
          slides: [
            {
              layout: 'title', title: 'Grafisch oplossen',
              subtitle: 'Het snijpunt geeft de oplossing van f(x) = g(x); de ligging van de grafieken geeft de ongelijkheid.',
            },
            {
              layout: 'predict', title: 'Waar is f groter dan g?',
              question: 'Gegeven f(x) = 2x + 1 en g(x) = −x + 4. Voor welke x is f(x) = g(x)? En voor welke x is f(x) > g(x)?',
              revealText: 'f(x) = g(x) bij het snijpunt: 2x + 1 = −x + 4 → 3x = 3 → x = 1. Rechts van x = 1 ligt de stijgende rechte f boven g, dus f(x) > g(x) voor x > 1.',
            },
            {
              layout: 'definition', title: 'Grafisch oplossen',
              term: 'Vergelijking en ongelijkheid bij grafieken',
              explanation: 'De oplossing van f(x) = g(x) is de x-coördinaat van het snijpunt van de grafieken. Voor een ongelijkheid vergelijk je welke grafiek hoger ligt: f(x) ≤ g(x) betekent dat de grafiek van f op dezelfde hoogte of lager ligt dan die van g.',
              conditions: [
                'Snijpunt: f(x) = g(x) geeft de grens van de oplossing.',
                'f(x) ≤ g(x): de grafiek van f ligt op dezelfde hoogte of lager dan die van g.',
                'f(x) &gt; g(x): de grafiek van f ligt strikt hoger dan die van g.',
                'De oplossing is een interval of een verzameling getallen; schrijf de grens exact en let op ≤ of &lt;.',
              ],
              examples: [
                { formula: 'f(x) = 2x + 1, g(x) = −x + 4', note: 'snijpunt bij x = 1; er is één oplossing van f(x) = g(x)' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld',
              steps: [
                { formula: String.raw`\(f(x)=2x+1,\quad g(x)=-x+4\)`, annotation: 'twee rechten' },
                { formula: String.raw`\(2x+1=-x+4\)`, annotation: 'snijpunt: stel gelijk' },
                { formula: String.raw`\(3x=3\Rightarrow x=1\)`, annotation: 'de grens is x = 1; dan is f(1) = g(1) = 3' },
                { formula: String.raw`\(f(x)>g(x)\Leftrightarrow x>1\)`, annotation: 'rechts van het snijpunt ligt f boven g, want f stijgt (2) en g daalt (−1)' },
              ],
            },
            {
              layout: 'comparison', title: 'Aflezen op de grafiek',
              left: {
                title: 'f(x) ≤ g(x)',
                content: 'De grafiek van f ligt op of onder de grafiek van g. Dat is links van x = 1, inclusief x = 1: het interval ]−∞, 1].',
              },
              right: {
                title: 'f(x) > g(x)',
                content: 'De grafiek van f ligt strikt boven de grafiek van g. Dat is rechts van x = 1, exclusief x = 1: het interval ]1, +∞[.',
              },
            },
            {
              layout: 'steps', title: 'Stappenplan',
              steps: [
                { text: 'Teken of herken de grafieken van f en g.' },
                { text: 'Zoek het snijpunt: los f(x) = g(x) op of lees de x-coördinaat af.' },
                { text: 'Kijk welke grafiek boven de andere ligt aan weerszijden van het snijpunt.' },
                { text: 'Schrijf de oplossing als interval; let op ≤ (grens inbegrepen) en < (grens niet inbegrepen).' },
                { text: 'Controleer met een proefwaarde uit het interval.' },
              ],
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'f(x) = g(x): de oplossing is de x-coördinaat van het snijpunt.',
                'f(x) ≤ g(x): f ligt op of onder g. f(x) > g(x): f ligt boven g.',
                'Oplossing als interval: ]−∞, a] bij ≤, ]a, +∞[ bij >, enzovoort.',
              ],
              keyTakeaway: 'Lees de ligging af ten opzichte van het snijpunt en controleer met een proefwaarde.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Lees de grafieken af', heading: 'Zoek eerst het snijpunt.',
          prompt: 'Bepaal de oplossing op papier, typ of kies je antwoord en druk op Controleer.',
          lab: {
            type: 'vector',
            tasks: [
              {
                id: 'snijpunt', kind: 'components',
                prompt: 'Bepaal de coördinaten van het snijpunt P van f en g.',
                figure: figuurFG,
                expected: [2, 3],
                hint: 'Lees de x-coördinaat en de y-coördinaat af waar de twee rechten elkaar kruisen.',
                explanation: 'f(x) = x + 1 en g(x) = −x + 5. Gelijkstellen: x + 1 = −x + 5 → 2x = 4 → x = 2; dan y = 2 + 1 = 3. Het snijpunt is P(2; 3).',
              },
              {
                id: 'x-snijpunt', kind: 'number',
                prompt: 'Voor welke x is p(x) = q(x)? Geef de x-coördinaat van het snijpunt.',
                figure: figuurPQ,
                expected: '3',
                hint: 'Lees de x-coördinaat af van het snijpunt van p en q.',
                explanation: 'p(x) = −x + 2 en q(x) = x − 4. Gelijkstellen: −x + 2 = x − 4 → 6 = 2x → x = 3. Dan is y = −1. De oplossing van p(x) = q(x) is x = 3.',
              },
              {
                id: 'f-groter-dan-g', kind: 'choice',
                prompt: 'Voor welke x is f(x) > g(x)?',
                figure: figuurFG,
                choices: ['x < 2', 'x > 2', 'x ≤ 2', 'x ≥ 2'],
                answerIndex: 1,
                hint: 'Kijk rechts van het snijpunt welke grafiek hoger ligt.',
                explanation: 'Voor x > 2 ligt de grafiek van f boven die van g. Bijvoorbeeld x = 3: f(3) = 4 en g(3) = 2, en 4 > 2. Voor x = 2 zijn ze gelijk, dus x = 2 hoort niet bij f(x) > g(x).',
              },
              {
                id: 'interval-ongelijkheid', kind: 'choice',
                prompt: 'Welke ongelijkheid hoort bij het interval ]−∞, 2]?',
                figure: figuurFG,
                choices: ['f(x) ≤ g(x)', 'f(x) ≥ g(x)', 'f(x) < g(x)', 'f(x) > g(x)'],
                answerIndex: 0,
                hint: 'Bij een gesloten grens hoort ≤ of ≥; kijk links van het snijpunt welke grafiek lager ligt.',
                explanation: 'f(x) ≤ g(x) betekent dat f op of onder g ligt. Dat gebeurt voor x ≤ 2, het interval ]−∞, 2]. De grens x = 2 hoort erbij omdat f(2) = g(2) = 3.',
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Los grafisch op', heading: 'Werk in je schrift.',
          instructions: [
            'Gegeven f(x) = 2x − 1 en g(x) = −x + 5. Los f(x) = g(x) grafisch op en controleer algebraïsch.',
            'Voor welke x is 2x − 1 ≤ −x + 5? Schrijf de oplossing als interval.',
            'Voor welke x is 2x − 1 > −x + 5? Schrijf de oplossing als interval.',
            'Los grafisch op: 3x + 2 = x + 6. Los daarna 3x + 2 ≤ x + 6 op en schrijf de oplossing als interval.',
            'Fitnessclub A kost €20 inschrijving en €5 per maand: f(x) = 5x + 20. Club B kost €10 inschrijving en €10 per maand: g(x) = 10x + 10. Voor welke x (aantal maanden) is club A goedkoper of even duur? Los grafisch en algebraïsch op.',
            'Foutenanalyse: een leerling schrijft bij de grafieken van f en g “f(x) ≤ g(x) voor x ≤ 2, dus het interval is ]−∞, 2[”. Wat is fout? Geef het juiste interval en verklaar met x = 2.',
          ],
          extraInstructions: [
            'Voor welke x is f(x) < g(x) als f(x) = −2x + 4 en g(x) = x − 2? Los grafisch op, schrijf de oplossing als interval en controleer met een proefwaarde.',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Lees de ongelijkheid af',
          prompt: String.raw`Voor welke x is \(f(x)>g(x)\)?`,
          visualization: {
            type: 'linear-system',
            first: { a: 1, b: -1 },
            second: { a: -2, b: 5 },
            domain: [-2, 4],
            range: [-2, 4],
            description: 'Grafiek van f(x) = x − 1 en g(x) = −2x + 5.',
          },
          options: ['x ≤ 2', 'x < 2', 'x > 2', 'x ≥ 2'],
          answerIndex: 2,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
