// Wiskunde 2e graad · II-WisS''-d LPD B3 (vergelijkingen van rechten opstellen).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
const figureTweePunten = {
  range: { x: [-1, 7], y: [-1, 7] },
  points: [{ at: [1, 2], label: 'P' }, { at: [4, 6], label: 'Q' }],
  lines: [{ p: [1, 2], d: [3, 4], label: 'a' }],
  description: 'Assenstelsel met de punten P(1, 2) en Q(4, 6) en de rechte a door beide punten.',
}
const figureRechteB = {
  range: { x: [-2, 5], y: [-1, 5] },
  points: [],
  lines: [{ p: [3, 0], d: [3, -2], label: 'b' }],
  description: 'Assenstelsel met de rechte b met vergelijking 2x + 3y − 6 = 0.',
}
const figureRechteC = {
  range: { x: [-5, 4], y: [-1, 5] },
  points: [],
  lines: [{ p: [-4, 0], d: [2, 1], label: 'c' }],
  description: 'Assenstelsel met de rechte c met vergelijking x − 2y + 4 = 0.',
}
const figureRechteA = {
  range: { x: [-3, 5], y: [-2, 5] },
  points: [{ at: [0, 3], label: 'P' }],
  lines: [{ p: [0, 3], d: [2, -1], label: 'a' }],
  description: 'Assenstelsel met de rechte a door het punt P(0, 3).',
}

export const board = {
  subject: 'Wiskunde',
  title: 'Hoe stel je de vergelijking van een rechte op en herken je er de richting en de normaal in?',
  objectives: [
    { prefix: 'Ik kan ', verb: 'een richtingsvector bepalen', suffix: ' bij een rechte door twee punten of met een vergelijking.' },
    { prefix: 'Ik kan een ', verb: 'vectoriële, parametrische en cartesische vergelijking', suffix: ' van een rechte opstellen en omvormen.' },
    { prefix: 'Ik kan de ', verb: 'normaalvector en de richtingsvector', suffix: ' afleiden uit de coëfficiënten van ux + vy + w = 0.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'vector-tussen-punten',
              prompt: 'Hoe bepaal je de componenten van de vector PQ als je de coördinaten van P en Q kent?',
              answer: String.raw`\(\overrightarrow{PQ}=Q-P=(x_Q-x_P,\ y_Q-y_P)\). Voor \(P(1; 2)\) en \(Q(4; 6)\) is \(\overrightarrow{PQ}=(4-1,\ 6-2)=(3,\ 4)\).`,
            },
            {
              id: 'loodrecht',
              prompt: 'Wanneer staan twee vectoren (a, b) en (c, d) loodrecht op elkaar? Herhaal de voorwaarde met het inproduct.',
              answer: String.raw`Twee vectoren staan loodrecht op elkaar als hun inproduct 0 is: \((a, b)\cdot(c, d)=a\cdot c+b\cdot d=0\). Voorbeeld: \((2, 3)\cdot(3, -2)=6-6=0\).`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Vergelijkingen van rechten',
          slides: [
            {
              layout: 'title', title: 'Vergelijkingen van rechten',
              subtitle: 'Vectorieel, parametrisch en cartesisch: drie schrijfwijzen voor dezelfde rechte.',
            },
            {
              layout: 'predict', title: 'Welke punten liggen op de rechte?',
              question: 'Een rechte heeft richtingsvector d = (2, −1) en gaat door P(0; 3). Welke punten liggen op de rechte voor t = 1 en t = 2?',
              revealText: 'Met de vectoriële vergelijking x = P + t · d: voor t = 1 krijg je (0; 3) + (2; −1) = (2; 2); voor t = 2 krijg je (0; 3) + 2 · (2; −1) = (4; 1). Elke waarde van t geeft een ander punt op dezelfde rechte.',
            },
            {
              layout: 'definition', title: 'Drie vormen van een rechte',
              term: 'Vectoriële, parametrische en cartesische vergelijking',
              explanation: 'Een rechte door het punt P(x₀; y₀) met richtingsvector d = (a, b): vectorieel P + t · d; parametrisch x = x₀ + a · t en y = y₀ + b · t; cartesisch ux + vy + w = 0.',
              conditions: [
                'De richtingsvector d = (a, b) is elke niet-nul vector die evenwijdig is met de rechte.',
                'Bij ux + vy + w = 0 is (u, v) een normaalvector en (v, −u) een richtingsvector.',
                'Een normaalvector staat loodrecht op de rechte; een richtingsvector ligt evenwijdig met de rechte.',
              ],
              examples: [
                { formula: 'd = (2, −1) → n = (1, 2)', note: 'want (1, 2) · (2, −1) = 2 − 2 = 0' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: de rechte door P(1; 2) en Q(4; 6)',
              steps: [
                { formula: String.raw`\(P(1; 2),\quad Q(4; 6)\)`, annotation: 'twee punten op de rechte' },
                { formula: String.raw`\(d=\overrightarrow{PQ}=(4-1,\ 6-2)=(3, 4)\)`, annotation: 'de richtingsvector: eindpunt min beginpunt' },
                { formula: String.raw`\(x=(1, 2)+t\cdot(3, 4)\)`, annotation: 'de vectoriële vergelijking met t ∈ ℝ' },
                { formula: String.raw`\(x=1+3t,\quad y=2+4t\)`, annotation: 'de parametrische vergelijking' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Van richtingsvector naar cartesische vergelijking',
              steps: [
                { formula: String.raw`\(d=(3,4)\)`, annotation: 'richtingsvector van de rechte' },
                { formula: String.raw`\(n=(4,-3)\)`, annotation: 'een normaalvector: (4, −3) · (3, 4) = 12 − 12 = 0' },
                { formula: String.raw`\(4x-3y+w=0\)`, annotation: 'de algemene vorm met normaalvector (u, v) = (4, −3)' },
                { formula: String.raw`\(4\cdot1-3\cdot2+w=0\Rightarrow w=2\)`, annotation: 'vul P(1; 2) in: 4 − 6 + w = 0. De vergelijking is 4x − 3y + 2 = 0.' },
              ],
            },
            {
              layout: 'properties', title: 'Coëfficiënten, normaalvector en richtingsvector',
              properties: [
                { label: 'Cartesische vergelijking', value: 'ux + vy + w = 0' },
                { label: 'Normaalvector', value: 'n = (u, v), loodrecht op de rechte.' },
                { label: 'Richtingsvector', value: 'd = (v, −u), evenwijdig met de rechte.' },
                { label: 'Controle', value: 'n · d = u · v + v · (−u) = 0.' },
                { label: 'Voorbeeld: 2x + 3y − 6 = 0', value: 'n = (2, 3) en d = (3, −2). Controle: 2 · 3 + 3 · (−2) = 0.' },
              ],
            },
            {
              layout: 'steps', title: 'Zo stel je een vergelijking op',
              steps: [
                { text: 'Met twee punten: bereken de richtingsvector d = Q − P.' },
                { text: 'Of gebruik een gegeven richting d = (a, b) rechtstreeks.' },
                { text: 'Vectorieel: x = P + t · d. Parametrisch: x = x_P + a · t en y = y_P + b · t.' },
                { text: 'Cartesisch: kies een normaalvector n = (u, v) met n · d = 0 en vul P in om w te bepalen.' },
                { text: 'Bij ux + vy + w = 0 lees je af: n = (u, v) en d = (v, −u).' },
              ],
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'Een rechte is vastgelegd door een punt en een richtingsvector.',
                'Richtingsvector d = Q − P; normaalvector n met n · d = 0.',
                'Bij ux + vy + w = 0: n = (u, v) en d = (v, −u).',
              ],
              keyTakeaway: 'Een richtingsvector ligt evenwijdig met de rechte; een normaalvector staat er loodrecht op.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Werk met richtingsvectoren', heading: 'Bepaal eerst op papier.',
          prompt: 'Bepaal de gevraagde vector of het gevraagde punt, typ je antwoord en druk op Controleer.',
          lab: {
            type: 'vector',
            tasks: [
              {
                id: 'richting-twee-punten', kind: 'components', direction: true,
                prompt: 'Bepaal een richtingsvector van de rechte a door P(1; 2) en Q(4; 6).',
                figure: figureTweePunten,
                expected: [3, 4],
                hint: 'De richtingsvector is Q − P: trek de coördinaten van P af van die van Q.',
                explanation: 'PQ = (4 − 1, 6 − 2) = (3, 4). Elk niet-nul scalair veelvoud van (3, 4), zoals (6, 8) of (−3, −4), is ook een geldige richtingsvector.',
              },
              {
                id: 'richting-vergelijking', kind: 'components', direction: true,
                prompt: 'Bepaal een richtingsvector van de rechte b met vergelijking 2x + 3y − 6 = 0.',
                figure: figureRechteB,
                expected: [3, -2],
                hint: 'Bij ux + vy + w = 0 is (v, −u) een richtingsvector.',
                explanation: 'Hier is (u, v) = (2, 3). Een richtingsvector is (v, −u) = (3, −2). Controle: 2 · 3 + 3 · (−2) = 0, dus de richting staat loodrecht op de normaalvector (2, 3).',
              },
              {
                id: 'punt-op-rechte', kind: 'point',
                prompt: 'Geef de coördinaten van het snijpunt van de rechte x − 2y + 4 = 0 met de x-as.',
                figure: figureRechteC,
                expected: [-4, 0],
                hint: 'Op de x-as is y = 0. Vul y = 0 in de vergelijking in.',
                explanation: 'Vul y = 0 in: x − 2 · 0 + 4 = 0, dus x = −4. Het snijpunt met de x-as is (−4; 0). Controle: −4 − 0 + 4 = 0.',
              },
              {
                id: 'cartesische-vergelijking', kind: 'choice',
                prompt: 'Welke cartesische vergelijking hoort bij de rechte door (0; 3) met richtingsvector (2, −1)?',
                figure: figureRechteA,
                choices: [
                  'x + 2y − 6 = 0',
                  '2x − y + 3 = 0',
                  'x + 2y + 6 = 0',
                  '2x + y − 3 = 0',
                ],
                answerIndex: 0,
                hint: 'Een normaalvector staat loodrecht op (2, −1). Vul daarna (0; 3) in om w te vinden.',
                explanation: 'Een richtingsvector is (2, −1), dus een normaalvector is (1, 2). De rechte heeft de vorm x + 2y + w = 0. Vul (0; 3) in: 0 + 6 + w = 0, dus w = −6. De vergelijking is x + 2y − 6 = 0.',
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Stel vergelijkingen op', heading: 'Werk in je schrift.',
          instructions: [
            'Stel de vectoriële en de parametrische vergelijking op van de rechte door A(2; 1) met richtingsvector d = (3, −2).',
            'Stel de cartesische vergelijking op van de rechte door B(−1; 4) en C(3; 2).',
            'Geef een punt en een richtingsvector van de rechte met vergelijking 2x − 3y + 6 = 0. Schrijf de vectoriële vergelijking op.',
            'Bepaal de normaalvector en een richtingsvector van de rechte 4x + y − 5 = 0. Ligt het punt (1; 1) op de rechte? Controleer.',
            'In een park ligt een recht wandelpad door de punten A(1; 1) en B(5; 4) op een plattegrond met kilometerroosters. Stel de cartesische vergelijking van het pad op.',
            'Foutenanalyse: een leerling schrijft bij de rechte 2x + 3y − 6 = 0: “de richtingsvector is (2, 3)”. Wat is fout? Geef een juiste richtingsvector en controleer met het inproduct.',
          ],
          extraInstructions: [
            'Stel de cartesische vergelijking op van de rechte door P(−2; 3) die evenwijdig is met 4x − 2y + 1 = 0. Bepaal eerst een richtingsvector en daarna een normaalvector.',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Welke vergelijking?',
          prompt: 'Welke cartesische vergelijking hoort bij de rechte door P(2; −1) met richtingsvector d = (3, 1)?',
          options: ['x − 3y − 5 = 0', '3x + y − 5 = 0', 'x − 3y + 5 = 0', 'x + 3y + 1 = 0'],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
