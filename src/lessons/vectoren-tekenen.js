// Wiskunde 2e graad · II-WisS''-d LPD 13 (vectoren tekenen).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
const figureUV = {
  range: { x: [-4, 6], y: [-3, 5] },
  points: [],
  vectors: [
    { name: 'u', from: [0, 0], to: [3, 1] },
    { name: 'v', from: [0, 0], to: [1, 2] },
  ],
  description: 'Assenstelsel met de vectoren u en v die beide in de oorsprong beginnen. u eindigt in (3, 1) en v eindigt in (1, 2).',
}
const figureChain = {
  range: { x: [-4, 6], y: [-3, 5] },
  points: [
    { at: [0, 0], label: 'A' },
    { at: [3, 1], label: 'B' },
    { at: [4, 3], label: 'C' },
    { at: [1, 2], label: 'D' },
  ],
  vectors: [
    { name: 'u', from: [0, 0], to: [3, 1] },
    { name: 'v', from: [3, 1], to: [4, 3] },
  ],
  description: 'Assenstelsel met de punten A, B, C en D en de vectoren u van A naar B en v van B naar C.',
}

export const board = {
  subject: 'Wiskunde',
  title: 'Hoe teken en bereken je de som en een scalair veelvoud van vectoren?',
  objectives: [
    { prefix: 'Ik kan een vector ', verb: 'tekenen', suffix: ' als een pijl met zijn componenten.' },
    { prefix: 'Ik kan de som van twee vectoren ', verb: 'berekenen', suffix: ' en kop-aan-staart tekenen.' },
    { prefix: 'Ik kan een vector met een getal ', verb: 'vermenigvuldigen', suffix: ' en de nulvector en de tegengestelde vector herkennen.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'vector',
              prompt: 'Wat is een vector? Welke gegevens heeft een vector in het vlak nodig om getekend te worden?',
              answer: String.raw`Een vector is een verschuiving met een lengte, een richting en een zin, voorgesteld door een pijl. In het vlak leggen de componenten \((x, y)\) de horizontale en de verticale verschuiving vast: \(x\) naar rechts (of links als \(x\) negatief is) en \(y\) omhoog (of omlaag als \(y\) negatief is).`,
            },
            {
              id: 'punt-naar-punt',
              prompt: 'De punten A en B hebben coördinaten A(1; 3) en B(4; 5). Welke vector gaat van A naar B?',
              answer: String.raw`\(\overrightarrow{AB}=(4-1,\ 5-3)=(3,\ 2)\). De horizontale verandering is \(3\) en de verticale verandering is \(2\).`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Vectoren tekenen',
          slides: [
            {
              layout: 'title', title: 'Vectoren tekenen',
              subtitle: 'Een vector is een pijl: hij heeft een lengte, een richting en een zin.',
            },
            {
              layout: 'predict', title: 'Wat gebeurt er bij 2u en bij −u?',
              question: 'De vector u = (3, 2). De vector 2u is tweemaal zo lang en houdt dezelfde richting en zin. Welke componenten heeft 2u? En −u?',
              revealText: '2u = (2 · 3, 2 · 2) = (6, 4). −u = (−3, −2): de pijl is even lang, maar wijst naar de tegenovergestelde kant.',
            },
            {
              layout: 'definition', title: 'Vector en componenten',
              term: 'Vector in het vlak',
              explanation: 'Een vector stelt een verschuiving voor. We noteren hem met componenten als u = (u₁, u₂) of als een pijl van een beginpunt naar een eindpunt. De eerste component is de horizontale verschuiving, de tweede component is de verticale verschuiving.',
              conditions: [
                'De pijl wijst van het beginpunt naar het eindpunt (de kop).',
                'Dezelfde verschuiving op een andere plaats is dezelfde vrije vector.',
                'De lengte van de vector is de afstand tussen begin- en eindpunt.',
              ],
              examples: [
                { formula: 'u = (3, 2)', note: '3 naar rechts en 2 omhoog' },
                { formula: 'v = (−1, 4)', note: '1 naar links en 4 omhoog' },
              ],
            },
            {
              layout: 'steps', title: 'De som u + v kop-aan-staart',
              steps: [
                { text: 'Teken u vanaf een beginpunt.' },
                { text: 'Teken v vanaf de kop van u: dat heet kop-aan-staart.' },
                { text: 'De vector van het begin van u naar de kop van v is de som u + v.' },
                { text: 'In coördinaten: u + v = (u₁ + v₁, u₂ + v₂).' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: u + v',
              steps: [
                { formula: String.raw`\(u=(3, 2),\quad v=(-1, 4)\)`, annotation: 'de componenten van beide vectoren' },
                { formula: String.raw`\(u+v=(3+(-1),\ 2+4)\)`, annotation: 'tel de eerste componenten op en daarna de tweede componenten' },
                { formula: String.raw`\(3+(-1)=2,\quad 2+4=6\)`, annotation: 'controleer elke component apart' },
                { formula: String.raw`\(u+v=(2, 6)\)`, annotation: 'het resultaat: van het begin van u tot de kop van v' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Scalair vermenigvuldigen: k · u',
              steps: [
                { formula: String.raw`\(2u=(2\cdot3,\ 2\cdot2)=(6, 4)\)`, annotation: 'k = 2 > 0: dezelfde richting en zin, de pijl is twee keer zo lang.' },
                { formula: String.raw`\(-3u=(-3\cdot3,\ -3\cdot2)=(-9, -6)\)`, annotation: 'k = −3 < 0: de richting blijft, maar de zin keert om; de pijl is drie keer zo lang.' },
                { formula: String.raw`\(0u=(0, 0)\)`, annotation: 'k = 0: je krijgt de nulvector, een pijl met lengte 0.' },
                { formula: String.raw`\(k\cdot u=(k\cdot u_1,\ k\cdot u_2)\)`, annotation: 'vermenigvuldig elke component met hetzelfde getal k.' },
              ],
            },
            {
              layout: 'properties', title: 'Bijzondere vectoren',
              properties: [
                { label: 'Nulvector', value: 'o = (0, 0): geen verschuiving, de pijl heeft lengte 0.' },
                { label: 'Tegengestelde vector', value: '−u = (−u₁, −u₂): even lang, tegenovergestelde zin.' },
                { label: 'Som', value: 'u + v = (u₁ + v₁, u₂ + v₂), getekend kop-aan-staart.' },
                { label: 'Scalair veelvoud', value: 'k · u = (k · u₁, k · u₂).' },
              ],
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'Een vector is een pijl; de componenten (x, y) leggen de verschuiving vast.',
                'u + v teken je kop-aan-staart: begin van u tot kop van v.',
                'k · u: bij k > 0 dezelfde zin, bij k < 0 tegengestelde zin en bij k = 0 de nulvector.',
              ],
              keyTakeaway: 'Dezelfde vector mag je overal in het vlak tekenen: alleen lengte, richting en zin tellen.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Reken met vectoren', heading: 'Bepaal eerst op papier.',
          prompt: 'Lees de vectoren in de figuur af, bereken de gevraagde vector en druk op Controleer.',
          lab: {
            type: 'vector',
            tasks: [
              {
                id: 'som', kind: 'components',
                prompt: 'Bepaal de componenten van u + v.',
                figure: figureUV,
                expected: [4, 3],
                hint: 'Tel de x-componenten op en daarna de y-componenten.',
                explanation: 'u = (3, 1) en v = (1, 2), dus u + v = (3 + 1, 1 + 2) = (4, 3).',
              },
              {
                id: 'dubbel', kind: 'components',
                prompt: 'Bepaal de componenten van 2u.',
                figure: figureUV,
                expected: [6, 2],
                hint: 'Vermenigvuldig elke component van u met 2.',
                explanation: '2u = (2 · 3, 2 · 1) = (6, 2). De pijl is twee keer zo lang en wijst in dezelfde zin.',
              },
              {
                id: 'verschil', kind: 'components',
                prompt: 'Bepaal de componenten van u − v.',
                figure: figureUV,
                expected: [2, -1],
                hint: 'Trek de x-componenten van elkaar af en daarna de y-componenten.',
                explanation: 'u − v = (3 − 1, 1 − 2) = (2, −1).',
              },
              {
                id: 'kop-aan-staart', kind: 'choice',
                prompt: 'De vectoren u en v zijn kop-aan-staart getekend. Welk punt is de kop van de som u + v?',
                figure: figureChain,
                choices: ['A', 'B', 'C', 'D'],
                answerIndex: 2,
                hint: 'De som begint waar u begint en eindigt waar v eindigt.',
                explanation: 'u gaat van A naar B en v gaat van B naar C. De som u + v gaat van A naar C, dus de kop is C.',
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Teken en bereken', heading: 'Werk in je schrift.',
          instructions: [
            'Teken in een assenstelsel de vectoren a = (3, 2) en b = (1, −2) vanuit de oorsprong. Teken daarna a + b kop-aan-staart en noteer de componenten van a + b.',
            'Gegeven u = (2, −1) en v = (−3, 4). Bereken u + v, u − v en 3u.',
            'Teken u = (2, 1). Teken daarna 2u, −u en 0u. Leg uit wat er verandert in lengte, richting en zin.',
            'Wat is de tegengestelde vector van w = (−4, 3)? Bereken daarna w + (−w). Welke vector is dat?',
            'Een drone vertrekt vanaf punt A. Hij vliegt eerst de vector p = (4, 3) en daarna q = (−1, 5), in meters. Waar staat de drone ten opzichte van A? Teken beide vluchten kop-aan-staart.',
            'Foutenanalyse: een leerling tekent u en v vanaf hetzelfde beginpunt en verbindt de kop van u met de kop van v. Leg uit waarom die pijl niet u + v is. Welke vector stelt de pijl dan wel voor?',
          ],
          extraInstructions: [
            'Een leerling beweert: “−2u is korter dan u, want er staat een minteken.” Is dat juist? Verklaar met u = (3, 1) en bereken −2u en de lengte van beide vectoren.',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Bereken de som',
          prompt: 'Gegeven u = (4, −1) en v = (−2, 5). Welke vector is u + v?',
          options: ['(2, 4)', '(6, −6)', '(2, −6)', '(−8, −5)'],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
