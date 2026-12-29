// Wiskunde 4e jaar · II-WisS''-d LPD B5 (afstand tot een rechte en hoek tussen rechten).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe bereken je de afstand van een punt tot een rechte en de hoek tussen twee rechten?',
  objectives: [
    { prefix: 'Ik kan de ', verb: 'afstand', suffix: ' van een punt tot een rechte berekenen met de afstandsformule.' },
    { prefix: 'Ik kan de ', verb: 'hoek', suffix: ' tussen twee snijdende rechten berekenen met hun richtingscoëfficiënten.' },
    { prefix: 'Ik kan de ', verb: 'loodrechte stand', suffix: ' van twee rechten controleren met het product van hun richtingscoëfficiënten.' },
  ],
  tools: {
    rekenmachine: {
      title: 'Hoeken en afstanden controleren',
      link: { label: 'GeoGebra rekenmachine', href: 'https://www.geogebra.org/scientific' },
      instruction: 'Zet de rekenmachine op graden (°) om tan⁻¹ te berekenen.',
    },
  },
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'absolute-waarde',
              prompt: 'Bereken |2 · (−3) + 4|. Leg uit waarom een afstand nooit negatief kan zijn.',
              visualization: { type: 'arithmetic', expression: 'abs(2 * (-3) + 4)' },
              answer: String.raw`\(|2\cdot(-3)+4|=|-6+4|=|-2|=2\). Een afstand is een lengte, dus altijd positief of 0; de absolute waarde laat het teken verdwijnen.`,
            },
            {
              id: 'loodrecht',
              prompt: 'Wat is de richtingscoëfficiënt van y = 3x − 2? Welke richtingscoëfficiënt heeft een rechte die loodrecht op deze rechte staat? Leg uit.',
              answer: String.raw`De richtingscoëfficiënt is \(3\). Loodrechte rechten hebben een product van \(-1\): \(3\cdot m_2=-1\), dus \(m_2=-\frac{1}{3}\).`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Afstand en hoek tussen rechten',
          slides: [
            {
              layout: 'title', title: 'Afstand en hoek tussen rechten',
              subtitle: 'De afstandsformule van een punt tot een rechte en de hoek tussen twee rechten.',
            },
            {
              layout: 'predict', title: 'Welke hoek is groter?',
              question: 'Rechte r: y = x, rechte s: y = x + 1 en rechte t: y = 2x. Welke hoek is groter: tussen r en s of tussen r en t?',
              revealText: 'Tussen y = x en y = x + 1 is de hoek 0°: evenwijdige rechten hebben dezelfde richtingscoëfficiënt. Tussen y = x en y = 2x is tan θ = |1 − 2| / (1 + 1·2) = 1/3, dus θ ≈ 18,4°.',
            },
            {
              layout: 'definition', title: 'De afstandsformule',
              term: 'Afstand van een punt tot een rechte',
              formula: 'd(P, r) = |a·x₀ + b·y₀ + c| / √(a² + b²)',
              explanation: 'Voor het punt P(x₀; y₀) en de rechte r met vergelijking a·x + b·y + c = 0.',
              conditions: [
                'Schrijf de vergelijking eerst als a·x + b·y + c = 0 (alles naar één lid).',
                'De absolute waarde maakt de afstand positief, ook als P aan de andere kant van de rechte ligt.',
                'De noemer √(a² + b²) is de lengte van de normaalvector (a; b).',
                'Ligt P op de rechte, dan is a·x₀ + b·y₀ + c = 0 en is d = 0.',
              ],
              examples: [
                { formula: 'P(1; 2), r: 3x + 4y − 5 = 0', note: 'd = |3·1 + 4·2 − 5| / √(3² + 4²) = 6/5 = 1,2' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: afstand van een punt tot een rechte',
              steps: [
                { formula: String.raw`\(a=3,\quad b=4,\quad c=-5\)`, annotation: 'Uit 3x + 4y − 5 = 0, met P(1; 2).' },
                { formula: String.raw`\(d=\frac{|3\cdot 1+4\cdot 2-5|}{\sqrt{3^2+4^2}}\)`, annotation: 'Vul x₀ = 1 en y₀ = 2 in.' },
                { formula: String.raw`\(d=\frac{|3+8-5|}{\sqrt{9+16}}=\frac{|6|}{5}\)`, annotation: 'Teller: 3 + 8 − 5 = 6; noemer: √25 = 5.' },
                { formula: String.raw`\(d=\frac{6}{5}=1{,}2\)`, annotation: 'De afstand is 1,2 eenheden en is positief.' },
              ],
            },
            {
              layout: 'definition', title: 'De hoek tussen twee rechten',
              term: 'Hoek tussen twee snijdende rechten',
              formula: 'tan θ = |(m₁ − m₂) / (1 + m₁·m₂)|',
              explanation: 'Voor twee snijdende rechten met richtingscoëfficiënten m₁ en m₂ die niet loodrecht op elkaar staan, geeft deze formule de tangens van de scherpe hoek θ tussen de rechten.',
              conditions: [
                'De formule werkt voor rechten met een richtingscoëfficiënt (geen verticale rechten).',
                'De absolute waarde maakt θ de scherpe hoek tussen 0° en 90°.',
                'Als 1 + m₁·m₂ = 0, dan is θ = 90°: de rechten staan loodrecht.',
                'Evenwijdige rechten hebben m₁ = m₂ en θ = 0°.',
              ],
              examples: [
                { formula: 'm₁ = 1, m₂ = 3', note: 'tan θ = |1 − 3| / (1 + 3) = 2/4 = 1/2, dus θ ≈ 26,6°' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: hoek tussen twee rechten',
              steps: [
                { formula: String.raw`\(m_1=2,\quad m_2=3\)`, annotation: 'De rechten zijn y = 2x + 1 en y = 3x − 4.' },
                { formula: String.raw`\(\tan\theta=\left|\frac{m_1-m_2}{1+m_1m_2}\right|=\left|\frac{2-3}{1+2\cdot 3}\right|\)`, annotation: 'Vul m₁ = 2 en m₂ = 3 in.' },
                { formula: String.raw`\(\tan\theta=\frac{1}{7}\)`, annotation: '|−1| / 7 = 1/7.' },
                { formula: String.raw`\(\theta\approx 8{,}13^\circ\)`, annotation: 'Met de rekenmachine in graden: tan⁻¹(1/7) ≈ 8,13°.' },
              ],
            },
            {
              layout: 'steps', title: 'Evenwijdig en loodrecht',
              steps: [
                { text: 'Evenwijdige rechten: m₁ = m₂. Hun hoek is 0°.' },
                { text: 'Loodrechte rechten: m₁ · m₂ = −1. Dan is 1 + m₁·m₂ = 0 en is de hoek 90°.' },
                { text: 'Voorbeeld: y = 2x + 1 en y = −(1/2)x + 3: 2 · (−1/2) = −1, dus loodrecht.' },
                { text: 'Een horizontale rechte y = 3 heeft m = 0. Een verticale rechte x = 3 heeft geen richtingscoëfficiënt.' },
              ],
            },
            {
              layout: 'steps', title: 'Let op bij het invullen',
              steps: [
                { text: 'Breng ax + by + c = 0 eerst in die vorm: y = 2x + 3 wordt 2x − y + 3 = 0.' },
                { text: 'Laat de absolute strepen nooit weg: een afstand is niet negatief.' },
                { text: 'In de noemer staat √(a² + b²), niet √(a + b) en niet a² + b².' },
                { text: 'Bij de hoek tussen twee rechten staat het product m₁·m₂ in de noemer onder 1 + m₁·m₂.' },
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
          id: 'lab', kind: 'lab', title: 'Bereken afstanden en hoeken',
          heading: 'Bereken eerst op papier.',
          prompt: String.raw`Reken eerst op papier en typ daarna de exacte waarde (een breuk of een geheel getal). Een afgeronde decimaal wordt alleen aanvaard als de waarde exact is.`,
          lab: {
            type: 'arithmetic',
            problems: [
              {
                id: 'afstand-punt-rechte',
                expression: 'abs(3*2 + 4*3 - 5) / sqrt(3^2 + 4^2)',
                steps: [
                  {
                    prompt: String.raw`Bereken de afstand van P(2; 3) tot de rechte 3x + 4y − 5 = 0. Bereken eerst de teller: |3·2 + 4·3 − 5|.`,
                    expected: 'abs(3*2 + 4*3 - 5)',
                    hint: 'Vul x = 2 en y = 3 in: 3·2 + 4·3 − 5.',
                    explanation: '3·2 + 4·3 − 5 = 6 + 12 − 5 = 13; |13| = 13.',
                  },
                  {
                    prompt: 'Bereken nu de afstand: |3·2 + 4·3 − 5| / √(3² + 4²).',
                    expected: 'abs(3*2 + 4*3 - 5) / sqrt(3^2 + 4^2)',
                    hint: 'De noemer is √(3² + 4²) = √25 = 5.',
                    explanation: 'd = 13/5 = 2,6 (exact 13/5).',
                  },
                ],
              },
              {
                id: 'afstand-oorsprong',
                expression: 'abs(6*0 + 8*0 - 10) / sqrt(6^2 + 8^2)',
                steps: [
                  {
                    prompt: 'Bereken de afstand van O(0; 0) tot de rechte 6x + 8y − 10 = 0.',
                    expected: 'abs(6*0 + 8*0 - 10) / sqrt(6^2 + 8^2)',
                    hint: 'Vul x = 0 en y = 0 in: de teller is |−10| = 10.',
                    explanation: 'd = 10 / √(36 + 64) = 10/10 = 1.',
                  },
                ],
              },
              {
                id: 'hoek-tussen-rechten',
                expression: 'abs(2 - 1) / (1 + 2 * 1)',
                steps: [
                  {
                    prompt: 'De rechten y = x + 1 en y = 2x hebben richtingscoëfficiënten 1 en 2. Bereken tan θ = |m₁ − m₂| / (1 + m₁·m₂).',
                    expected: 'abs(2 - 1) / (1 + 2 * 1)',
                    hint: 'm₁ = 1 en m₂ = 2: vul in |1 − 2| / (1 + 1·2).',
                    explanation: 'tan θ = 1/3; dus θ ≈ 18,4°. Typ de exacte waarde 1/3.',
                  },
                ],
              },
              {
                id: 'loodrecht',
                expression: '-2 * (1/2)',
                steps: [
                  {
                    prompt: 'De rechten y = −2x + 1 en y = (1/2)x + 3 zijn loodrecht. Controleer: bereken m₁ · m₂.',
                    expected: '-2 * (1/2)',
                    hint: 'Vermenigvuldig de twee richtingscoëfficiënten.',
                    explanation: '(−2) · (1/2) = −1: het product is −1, dus de rechten zijn loodrecht.',
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Bereken en controleer',
          heading: 'Werk in je schrift.',
          instructions: [
            'Bereken de afstand van P(4; −1) tot de rechte 3x − 4y + 5 = 0.',
            'Bereken de afstand van A(5; 0), een punt op de x-as, tot de rechte 2x + 3y − 6 = 0.',
            'Bereken de afstand van B(−1; 4) tot de horizontale rechte y = 2. Schrijf de vergelijking eerst als y − 2 = 0 en leg uit waarom de uitkomst overeenkomt met het verticale verschil.',
            'Welke hoek maken de rechten y = 2x en y = (1/3)x? Bereken tan θ en herken de hoek.',
            'Een robotarm beweegt langs de rechte 4x + 3y − 12 = 0. Een sensor staat in S(2; 5). Bereken de afstand van de sensor tot de baan van de robotarm.',
            'Een leerling berekent de afstand van P(1; −1) tot de rechte 3x + 4y − 3 = 0 als (3·1 + 4·(−1) − 3) / √(3² + 4²) = −4/5 = −0,8. Wat gaat fout? Verbeter.',
          ],
          extraInstructions: [
            'Bereken de hoek tussen y = 2x + 3 en y = −x + 1. Controleer daarna of y = 2x + 3 loodrecht staat op y = −(1/2)x + 5.',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Bereken de afstand',
          prompt: 'Bereken de afstand van het punt P(1; 4) tot de rechte 4x − 3y + 5 = 0.',
          options: [String.raw`\(-\frac{3}{5}\)`, String.raw`\(\frac{3}{\sqrt{7}}\)`, String.raw`\(\frac{3}{5}\)`, String.raw`\(\frac{3}{25}\)`],
          answerIndex: 2,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
