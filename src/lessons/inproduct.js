// Wiskunde 2e graad · II-WisS''-d LPD B2 (inproduct van vectoren).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
const figureInproduct = {
  range: { x: [-1, 5], y: [-3, 6] },
  points: [],
  vectors: [
    { name: 'u', from: [0, 0], to: [3, -2] },
    { name: 'v', from: [0, 0], to: [4, 5] },
  ],
  description: 'Assenstelsel met de vectoren u en v vanuit de oorsprong: u eindigt in (3, −2) en v eindigt in (4, 5).',
}
const figureZelf = {
  range: { x: [-1, 6], y: [-3, 2] },
  points: [],
  vectors: [{ name: 'u', from: [0, 0], to: [5, -2] }],
  description: 'Assenstelsel met de vector u van de oorsprong (0, 0) naar het punt (5, −2).',
}
const figureLoodrecht = {
  range: { x: [-2, 4], y: [-1, 4] },
  points: [],
  vectors: [{ name: 'u', from: [0, 0], to: [2, 3] }],
  description: 'Assenstelsel met de vector u van de oorsprong (0, 0) naar het punt (2, 3).',
}

export const board = {
  subject: 'Wiskunde',
  title: 'Hoe bereken je het inproduct van twee vectoren en wat zegt het over de hoek?',
  objectives: [
    { prefix: 'Ik kan het inproduct van twee vectoren ', verb: 'berekenen', suffix: ' met hun componenten.' },
    { prefix: 'Ik kan met het inproduct ', verb: 'controleren', suffix: ' of twee vectoren loodrecht op elkaar staan.' },
    { prefix: 'Ik kan de ingesloten hoek tussen twee vectoren ', verb: 'berekenen', suffix: ' met de inproductformule.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'norm',
              prompt: 'Hoe bereken je de lengte (norm) van de vector u = (x, y)?',
              answer: String.raw`Met de stelling van Pythagoras: \(\lvert u\rvert=\sqrt{x^2+y^2}\). Voor \(u=(3, 4)\) is \(\lvert u\rvert=\sqrt{3^2+4^2}=\sqrt{9+16}=\sqrt{25}=5\).`,
            },
            {
              id: 'cosinus',
              prompt: 'In een rechthoekige driehoek met hoek α: hoe bereken je cos α? Wat is cos α voor een rechthoekige driehoek met aanliggende rechthoekszijde 4 en schuine zijde 5?',
              answer: String.raw`\(\cos\alpha=\frac{\text{aanliggende rechthoekszijde}}{\text{schuine zijde}}\). Met aanliggende rechthoekszijde 4 en schuine zijde 5 is \(\cos\alpha=\frac{4}{5}=0{,}8\).`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Het inproduct van vectoren',
          slides: [
            {
              layout: 'title', title: 'Het inproduct van vectoren',
              subtitle: 'Het inproduct combineert twee vectoren tot één getal en vertelt iets over de hoek tussen beide.',
            },
            {
              layout: 'predict', title: 'Positief of negatief?',
              question: 'Gegeven u = (3, −2) en v = (4, 5). Wat is het inproduct u · v? Wat betekent een positief of negatief inproduct voor de hoek tussen u en v?',
              revealText: 'u · v = 3 · 4 + (−2) · 5 = 12 − 10 = 2. Omdat u · v = |u| · |v| · cos α en de normen positief zijn, is cos α positief: de hoek is scherp. Bij een negatief inproduct is cos α negatief en is de hoek stomp.',
            },
            {
              layout: 'definition', title: 'Het inproduct',
              term: 'Inproduct van twee vectoren',
              explanation: 'Het inproduct van twee vectoren u = (u₁, u₂) en v = (v₁, v₂) is het getal u · v = u₁v₁ + u₂v₂. Met de normen en de ingesloten hoek α geldt ook: u · v = |u| · |v| · cos α.',
              conditions: [
                'u · v = 0 als en alleen als u en v loodrecht op elkaar staan of als één van beide de nulvector is.',
                'u · v &gt; 0: de hoek is scherp (cos α &gt; 0). u · v &lt; 0: de hoek is stomp (cos α &lt; 0).',
                'u · v = v · u (commutatief) en u · (v + w) = u · v + u · w (distributief).',
                'k · (u · v) = (k · u) · v = u · (k · v) (scalair verband).',
              ],
              examples: [
                { formula: 'u = (3, −2), v = (4, 5)', note: 'u · v = 3 · 4 + (−2) · 5 = 12 − 10 = 2' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: het inproduct',
              steps: [
                { formula: String.raw`\(u=(3,-2),\quad v=(4,5)\)`, annotation: 'de componenten van beide vectoren' },
                { formula: String.raw`\(u\cdot v=3\cdot4+(-2)\cdot5\)`, annotation: 'vermenigvuldig de x-componenten en de y-componenten' },
                { formula: String.raw`\(u\cdot v=12-10\)`, annotation: 'reken elke term apart uit' },
                { formula: String.raw`\(u\cdot v=2\)`, annotation: 'het inproduct is 2' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Loodrecht?',
              steps: [
                { formula: String.raw`\(u=(2,3),\quad w=(3,-2)\)`, annotation: 'controleer of de vectoren loodrecht op elkaar staan' },
                { formula: String.raw`\(u\cdot w=2\cdot3+3\cdot(-2)\)`, annotation: 'x · x + y · y' },
                { formula: String.raw`\(u\cdot w=6-6=0\)`, annotation: 'het inproduct is 0' },
                { formula: String.raw`\(u\perp w\)`, annotation: 'ja: de vectoren staan loodrecht op elkaar' },
              ],
            },
            {
              layout: 'equation-solver', title: 'De hoek berekenen',
              steps: [
                { formula: String.raw`\(\lvert u\rvert=5,\quad \lvert v\rvert=4,\quad u\cdot v=12\)`, annotation: 'gegeven' },
                { formula: String.raw`\(\cos\alpha=\frac{u\cdot v}{\lvert u\rvert\lvert v\rvert}\)`, annotation: 'herschrijf de inproductformule' },
                { formula: String.raw`\(\cos\alpha=\frac{12}{5\cdot4}=\frac{12}{20}=\frac{3}{5}=0{,}6\)`, annotation: 'vul in en vereenvoudig' },
                { formula: String.raw`\(\alpha\approx 53{,}13^\circ\)`, annotation: 'gebruik de cosinusfunctie op je rekenmachine' },
              ],
            },
            {
              layout: 'steps', title: 'Eigenschappen van het inproduct',
              steps: [
                { text: 'Commutatief: u · v = v · u, want u₁v₁ + u₂v₂ = v₁u₁ + v₂u₂.' },
                { text: 'Distributief: u · (v + w) = u · v + u · w.' },
                { text: 'Scalair verband: (k · u) · v = k · (u · v) = u · (k · v).' },
                { text: 'Loodrechte vectoren: u · v = 0.' },
                { text: 'Hoek: cos α = (u · v) / (|u| · |v|), dus u · v = |u| · |v| · cos α.' },
              ],
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'u · v = u₁v₁ + u₂v₂ en u · v = |u| · |v| · cos α.',
                'u · v = 0 precies bij loodrechte vectoren (of de nulvector).',
                'Het teken van u · v zegt of de hoek scherp (> 0) of stomp (< 0) is.',
              ],
              keyTakeaway: 'Het inproduct is nul bij loodrechte vectoren; het teken van het inproduct bepaalt het teken van cos α.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Bereken het inproduct', heading: 'Reken eerst op papier.',
          prompt: 'Bereken op papier en typ je antwoord. Gebruik een komma voor een decimaal.',          lab: {
            type: 'vector',
            tasks: [
              {
                id: 'inproduct', kind: 'number',
                prompt: String.raw`Bereken het inproduct \(u\cdot v\) van de vectoren \(u=(3, -2)\) en \(v=(4, 5)\).`,
                figure: figureInproduct,
                expected: '3 * 4 + (-2) * 5',
                hint: 'Vermenigvuldig de x-componenten en de y-componenten en tel de resultaten op.',
                explanation: 'u · v = 3 · 4 + (−2) · 5 = 12 − 10 = 2.',
              },
              {
                id: 'inproduct-zichzelf', kind: 'number',
                prompt: 'Bereken u · u voor de vector u in de figuur.',
                figure: figureZelf,
                expected: '5 * 5 + (-2) * (-2)',
                hint: 'Vermenigvuldig elke component van u met zichzelf en tel op.',
                explanation: 'u · u = 5 · 5 + (−2) · (−2) = 25 + 4 = 29. Bij een vector geldt u · u = |u|².',
              },
              {
                id: 'loodrecht', kind: 'components',
                prompt: 'Bepaal de componenten van de vector w = (3, y) die loodrecht staat op u = (2, 3).',
                figure: figureLoodrecht,
                expected: [3, -2],
                hint: 'Stel u · w = 0: 2 · 3 + 3 · y = 0.',
                explanation: 'u · w = 2 · 3 + 3 · y = 6 + 3y. Loodrecht betekent u · w = 0, dus 3y = −6 en y = −2. Dus w = (3, −2). Controle: 2 · 3 + 3 · (−2) = 6 − 6 = 0.',
              },
              {
                id: 'inproduct-cosinus', kind: 'number',
                prompt: String.raw`Twee vectoren hebben \(\lvert u\rvert = 5\), \(\lvert v\rvert = 4\) en de ingesloten hoek \(\alpha\) voldoet aan \(\cos\alpha = \frac{3}{5}\). Bereken \(u\cdot v\).`,
                expected: '5 * 4 * 3/5',
                hint: 'Gebruik u · v = |u| · |v| · cos α.',
                explanation: String.raw`\(u\cdot v=\lvert u\rvert\cdot\lvert v\rvert\cdot\cos\alpha=5\cdot4\cdot\frac{3}{5}=12\).`,
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Reken en controleer', heading: 'Werk in je schrift.',
          instructions: [
            'Gegeven a = (2, 5) en b = (4, −1). Bereken het inproduct a · b.',
            'Zijn u = (−3, 2) en v = (4, 6) loodrecht op elkaar? Bereken het inproduct om te controleren.',
            'Gegeven a = (1, 3) en b = (−2, 4). Bereken a · b, |a|, |b| en cos α. Welke hoek α hoort daarbij?',
            'Gegeven u = (2, −1), v = (3, 4) en w = (−1, 2). Bereken u · (v + w) en u · v + u · w. Wat stel je vast?',
            'Een wagentje wordt met kracht F = (6, −2) (in N) over een verplaatsing s = (3, 4) (in m) verplaatst. De verrichte arbeid is W = F · s. Bereken W in joule.',
            'Foutenanalyse: een leerling berekent voor u = (3, 4) en v = (2, −1): u · v = 3 · 2 + 4 · (−1) = 6 + 4 = 10. Wat is fout? Verbeter de berekening.',
          ],
          extraInstructions: [
            'Gegeven u = (2, 3) en w = (3, −2). Toon aan dat u en w loodrecht op elkaar staan. Bereken daarna (u + w) · (u − w) en verklaar het resultaat met de normen.',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Inproduct en hoek',
          prompt: 'Gegeven a = (4, −3) en b = (2, 5). Welke uitspraak over het inproduct a · b is juist?',
          options: [
            'a · b = −7 en de hoek is stomp.',
            'a · b = 7 en de hoek is scherp.',
            'a · b = −7 en de hoek is scherp.',
            'a · b = 23 en de hoek is stomp.',
          ],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
