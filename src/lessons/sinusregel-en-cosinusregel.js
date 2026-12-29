// Wiskunde 4e jaar · II-WisS''-d LPD 17 (sinusregel en cosinusregel).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe bereken je zijden en hoeken in een willekeurige driehoek?',
  objectives: [
    { prefix: 'Ik kan de ', verb: 'cosinusregel', suffix: ' toepassen om een zijde in een willekeurige driehoek te berekenen.' },
    { prefix: 'Ik kan de ', verb: 'sinusregel', suffix: ' toepassen en de mogelijke dubbelzinnigheid herkennen.' },
    { prefix: 'Ik kan ', verb: 'uitleggen', suffix: ' waarom de cosinusregel de stelling van Pythagoras veralgemeent.' },
  ],
  tools: {
    rekenmachine: {
      title: 'Sinus en cosinus berekenen',
      link: { label: 'GeoGebra rekenmachine', href: 'https://www.geogebra.org/scientific' },
      instruction: 'Zet de rekenmachine op graden (°). In het lab typ je exacte waarden zoals 1/2.',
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
              id: 'pythagoras',
              prompt: 'Bereken de schuine zijde van een rechthoekige driehoek met rechthoekszijden 5 cm en 12 cm.',
              visualization: { type: 'arithmetic', expression: 'sqrt(5^2 + 12^2)' },
              answer: String.raw`\(\sqrt{5^2+12^2}=\sqrt{25+144}=\sqrt{169}=13\) cm.`,
            },
            {
              id: 'bijzondere-hoeken',
              prompt: 'Wat is de exacte waarde van sin 30°? En van sin 150°? En van cos 60°?',
              answer: String.raw`\(\sin 30^\circ=\frac{1}{2}\), \(\sin 150^\circ=\frac{1}{2}\) en \(\cos 60^\circ=\frac{1}{2}\). Merk op dat \(\sin 30^\circ=\sin 150^\circ\): twee verschillende hoeken hebben dezelfde sinus.`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Sinusregel en cosinusregel',
          slides: [
            {
              layout: 'title', title: 'Sinusregel en cosinusregel',
              subtitle: 'Zijden en hoeken berekenen in elke driehoek, ook zonder rechte hoek.',
            },
            {
              layout: 'predict', title: 'Wanneer valt de derde term weg?',
              question: 'In driehoek ABC zijn b = 5, c = 5 en α = 60°. Hoe lang is a? Wat betekent dat voor de driehoek?',
              revealText: 'a² = 5² + 5² − 2·5·5·1/2 = 25 + 25 − 25 = 25, dus a = 5. Alle zijden zijn 5 cm: de driehoek is gelijkzijdig en alle hoeken zijn 60°.',
            },
            {
              layout: 'definition', title: 'De cosinusregel',
              term: 'Cosinusregel',
              formula: 'a² = b² + c² − 2 · b · c · cos α',
              explanation: 'In elke driehoek geldt: het kwadraat van een zijde is de som van de kwadraten van de andere twee zijden, verminderd met het dubbele product van die zijden en de cosinus van de ingesloten hoek.',
              conditions: [
                'α is de hoek tussen de zijden b en c, dus de hoek tegenover zijde a.',
                'Bij α = 90° is cos α = 0: de laatste term valt weg en krijg je a² = b² + c² (stelling van Pythagoras).',
                'Bij een scherpe hoek is cos α > 0: je trekt iets af, dus a is kleiner dan bij 90°.',
                'Bij een stompe hoek is cos α < 0: aftrekken van een negatief getal wordt optellen, dus a is groter dan bij 90°.',
              ],
              examples: [
                { formula: 'α = 60°: cos 60° = 1/2', note: 'a² = b² + c² − b·c' },
              ],
            },
            {
              layout: 'definition', title: 'De sinusregel',
              term: 'Sinusregel',
              formula: 'a / sin α = b / sin β = c / sin γ',
              explanation: 'In elke driehoek is de verhouding van een zijde tot de sinus van de tegenoverliggende hoek hetzelfde voor alle drie de zijden.',
              conditions: [
                'Zijde a ligt tegenover hoek α, b tegenover β en c tegenover γ.',
                'Gebruik de sinusregel als je twee hoeken en één zijde kent, of één hoek met haar overstaande zijde plus nog een zijde of hoek.',
                'Bij twee zijden en een niet-ingesloten hoek (SSA) kunnen er twee mogelijke driehoeken zijn: sin β = sin(180° − β).',
              ],
              examples: [
                { formula: 'sin 30° = sin 150° = 1/2', note: 'twee verschillende hoeken met dezelfde sinus' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld met de cosinusregel',
              steps: [
                { formula: String.raw`\(a^2 = b^2 + c^2 - 2bc\cos\alpha\)`, annotation: 'In driehoek ABC: b = 6, c = 10 en α = 60°.' },
                { formula: String.raw`\(a^2 = 6^2 + 10^2 - 2\cdot 6\cdot 10\cdot\cos 60^\circ\)`, annotation: 'Vul de gegevens in; cos 60° = 1/2.' },
                { formula: String.raw`\(a^2 = 36 + 100 - 120\cdot\frac{1}{2} = 136 - 60 = 76\)`, annotation: '2 · 6 · 10 · 1/2 = 60.' },
                { formula: String.raw`\(a = \sqrt{76} \approx 8{,}72\)`, annotation: 'De zijde a is positief: a ≈ 8,72 cm.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld met de sinusregel',
              steps: [
                { formula: String.raw`\(\frac{a}{\sin\alpha} = \frac{b}{\sin\beta}\)`, annotation: 'In driehoek ABC: α = 30°, β = 60° en a = 8.' },
                { formula: String.raw`\(\frac{8}{\sin 30^\circ} = \frac{b}{\sin 60^\circ}\)`, annotation: 'Vul de gegevens in.' },
                { formula: String.raw`\(b = \frac{8 \cdot \sin 60^\circ}{\sin 30^\circ} = \frac{8 \cdot \frac{\sqrt{3}}{2}}{\frac{1}{2}}\)`, annotation: 'Kruis vermenigvuldigen: b = a · sin β / sin α.' },
                { formula: String.raw`\(b = 8\sqrt{3} \approx 13{,}86\)`, annotation: 'Afgerond: b ≈ 13,86 cm.' },
              ],
            },
            {
              layout: 'steps', title: 'Welke regel kies je?',
              steps: [
                { text: 'Cosinusregel: je kent twee zijden en de ingesloten hoek → bereken de derde zijde.' },
                { text: 'Cosinusregel omgekeerd: je kent de drie zijden → bereken een hoek met cos α = (b² + c² − a²) / (2bc).' },
                { text: 'Sinusregel: je kent twee hoeken (de derde is 180° − som) en een zijde → bereken een andere zijde.' },
                { text: 'Sinusregel: je kent een hoek met haar overstaande zijde en nog een hoek of zijde → bereken het ontbrekende.' },
                { text: 'Kies de cosinusregel als je drie zijden kent of twee zijden met de ingesloten hoek; dan is er geen dubbelzinnigheid.' },
              ],
            },
            {
              layout: 'steps', title: 'Dubbelzinnig bij de sinusregel (SSA)',
              steps: [
                { text: 'De sinusregel geeft sin β = b · sin α / a.' },
                { text: 'Omdat sin β = sin(180° − β), kunnen er twee hoeken β passen: een scherpe en een stompe.' },
                { text: 'Controleer altijd of de som van de hoeken kleiner blijft dan 180°. Als dat voor beide kan, zijn er twee verschillende driehoeken.' },
                { text: 'Voorbeeld: α = 30°, a = 6 en b = 10 geeft sin β = 10 · 0,5 / 6 = 5/6, dus β ≈ 56,4° of β ≈ 123,6°. Beide passen.' },
              ],
            },
            {
              layout: 'predict', title: 'Controle bij 90°',
              question: 'In driehoek ABC zijn α = 90°, b = 8 en c = 15. Wat geeft de cosinusregel voor a²?',
              revealText: 'a² = 8² + 15² − 2·8·15·cos 90° = 64 + 225 − 0 = 289, dus a = 17. Bij 90° valt de derde term weg en krijg je precies de stelling van Pythagoras.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Bereken met de sinus- en cosinusregel',
          heading: 'Bereken eerst op papier.',
          prompt: String.raw`Gebruik de exacte waarden: \(\sin 30^\circ=\frac{1}{2}\), \(\sin 90^\circ=1\), \(\sin 150^\circ=\frac{1}{2}\), \(\cos 60^\circ=\frac{1}{2}\) en \(\cos 90^\circ=0\). Typ exacte waarden (breuken), geen afgeronde decimalen.`,
          lab: {
            type: 'arithmetic',
            problems: [
              {
                id: 'cosinusregel-a2',
                expression: '5^2 + 8^2 - 2 * 5 * 8 * 1/2',
                steps: [
                  {
                    prompt: String.raw`In driehoek ABC is \(b=5\), \(c=8\) en \(\alpha=60^\circ\). Bereken \(a^2\). Gebruik \(\cos 60^\circ=\frac{1}{2}\).`,
                    expected: '5^2 + 8^2 - 2 * 5 * 8 * 1/2',
                    hint: 'Vul in: a² = b² + c² − 2 · b · c · cos α.',
                    explanation: 'a² = 25 + 64 − 2 · 5 · 8 · 1/2 = 89 − 40 = 49.',
                  },
                  {
                    prompt: 'Bereken nu de zijde a.',
                    expected: 'sqrt(49)',
                    hint: 'a is positief: a = √(a²).',
                    explanation: 'a = √49 = 7 cm.',
                  },
                ],
              },
              {
                id: 'cosinusregel-90',
                expression: '3^2 + 4^2 - 2 * 3 * 4 * 0',
                steps: [
                  {
                    prompt: String.raw`In driehoek ABC is \(a=3\), \(b=4\) en \(\gamma=90^\circ\). Bereken \(c^2\) met de cosinusregel. Gebruik \(\cos 90^\circ=0\).`,
                    expected: '3^2 + 4^2 - 2 * 3 * 4 * 0',
                    hint: 'Bij 90° valt de laatste term weg: c² = a² + b².',
                    explanation: 'c² = 9 + 16 − 0 = 25.',
                  },
                  {
                    prompt: 'Bereken nu de zijde c.',
                    expected: 'sqrt(3^2 + 4^2 - 2 * 3 * 4 * 0)',
                    hint: 'c = √25.',
                    explanation: 'c = 5 cm: precies de stelling van Pythagoras.',
                  },
                ],
              },
              {
                id: 'sinusregel-30-90',
                expression: '5 * 1 / (1/2)',
                steps: [
                  {
                    prompt: String.raw`In driehoek ABC is \(\alpha=30^\circ\), \(\beta=90^\circ\) en \(a=5\). Bereken \(b\). Gebruik \(\sin 30^\circ=\frac{1}{2}\) en \(\sin 90^\circ=1\).`,
                    expected: '5 * 1 / (1/2)',
                    hint: 'b / sin β = a / sin α, dus b = a · sin β / sin α.',
                    explanation: 'b = 5 · 1 / (1/2) = 10 cm.',
                  },
                ],
              },
              {
                id: 'sinusregel-30-150',
                expression: '6 * (1/2) / (1/2)',
                steps: [
                  {
                    prompt: String.raw`In driehoek ABC is \(\alpha=30^\circ\), \(\beta=150^\circ\) en \(a=6\). Bereken \(b\). Gebruik \(\sin 30^\circ=\sin 150^\circ=\frac{1}{2}\).`,
                    expected: '6 * (1/2) / (1/2)',
                    hint: 'b = a · sin β / sin α.',
                    explanation: 'b = 6 · (1/2) / (1/2) = 6 cm. De hoeken verschillen (30° en 150°), maar hun sinus is gelijk.',
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Reken en verklaar',
          heading: 'Werk in je schrift.',
          instructions: [
            String.raw`In driehoek \(ABC\) is \(b=4\), \(c=7\) en \(\alpha=60^\circ\). Bereken \(a^2\) en \(a\) (afgerond op twee decimalen).`,
            String.raw`In driehoek \(ABC\) is \(b=6\) en \(c=8\). Bereken \(a^2\) en \(a\) voor (a) \(\alpha=90^\circ\) en (b) \(\alpha=60^\circ\). Vergelijk beide resultaten en leg uit waarom de cosinusregel een veralgemening van de stelling van Pythagoras is.`,
            String.raw`In driehoek \(ABC\) is \(\alpha=30^\circ\), \(\beta=45^\circ\) en \(a=6\). Bereken \(b\) exact en afgerond op twee decimalen.`,
            String.raw`In een driehoek zijn de zijden \(a=5\), \(b=6\) en \(c=7\). Bereken met de cosinusregel \(\cos\alpha\) en de hoek \(\alpha\) (afgerond op één decimaal).`,
            String.raw`Een mast van 12 m staat loodrecht op een vlakke vloer, met voetpunt \(F\). Twee kabels lopen van de top \(T\) naar punten \(A\) en \(B\) op de vloer. Gegeven: \(FA=5\) m, \(FB=9\) m en \(AB=10\) m. Bereken de lengte van beide kabels \(TA\) en \(TB\), en daarna de hoek tussen de kabels in \(T\) met de cosinusregel (afgerond op één decimaal).`,
            String.raw`Een leerling berekent in driehoek \(ABC\) met \(b=5\), \(c=8\) en \(\alpha=60^\circ\): \(a^2=5^2+8^2+2\cdot 5\cdot 8\cdot\frac{1}{2}=129\). Wat gaat fout? Verbeter de berekening en bereken ook \(a\).`,
          ],
          extraInstructions: [
            String.raw`In driehoek \(ABC\) is \(\alpha=30^\circ\), \(a=6\) en \(b=10\). Bereken \(\sin\beta\). Hoeveel verschillende driehoeken passen bij deze gegevens? Verklaar met de sinusregel en de hoekensom.`,
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Bereken de zijde',
          prompt: String.raw`In driehoek \(ABC\) zijn \(b=3\) cm, \(c=8\) cm en \(\alpha=60^\circ\). Hoe lang is de zijde \(a\)?`,
          options: [String.raw`\(7\) cm`, String.raw`\(\sqrt{73}\) cm`, String.raw`\(\sqrt{97}\) cm`, String.raw`\(11\) cm`],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
