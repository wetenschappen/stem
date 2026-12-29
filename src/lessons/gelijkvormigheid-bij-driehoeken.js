// Wiskunde 3e jaar · II-WisS''-d LPD 9 (gelijkvormigheidskenmerken van driehoeken).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe herken en gebruik je gelijkvormige driehoeken?',
  objectives: [
    { prefix: 'Ik kan de ', verb: 'gelijkvormigheidskenmerken', suffix: ' van driehoeken herkennen en benoemen.' },
    { prefix: 'Ik kan de ', verb: 'gelijkvormigheidsfactor', suffix: ' bepalen en het verschil met congruentie uitleggen.' },
    { prefix: 'Ik kan ontbrekende zijden ', verb: 'berekenen', suffix: ' bij gelijkvormige driehoeken, ook met de stelling van Thales.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'derde-hoek',
              prompt: 'Een driehoek heeft twee hoeken van 55° en 65°. Hoe groot is de derde hoek?',
              visualization: { type: 'arithmetic', expression: '180 - 55 - 65' },
              answer: String.raw`De som van de hoeken van een driehoek is \(180^\circ\), dus de derde hoek is \(180^\circ - 55^\circ - 65^\circ = 60^\circ\).`,
            },
            {
              id: 'evenwijdige-lijnen',
              prompt: 'Twee evenwijdige rechten worden gesneden door een derde rechte. Welke hoeken zijn even groot? Waarom heb je dat nodig bij driehoeken?',
              answer: String.raw`Bij evenwijdige rechten en een snijlijn zijn overstaande hoeken, corresponderende hoeken (F-hoeken) en verwisselende binnenhoeken (Z-hoeken) even groot. Daardoor kan je in twee driehoeken gelijke overeenkomstige hoeken aantonen: precies nodig om te besluiten dat de driehoeken gelijkvormig zijn (kenmerk AA).`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Gelijkvormige driehoeken',
          slides: [
            {
              layout: 'title', title: 'Gelijkvormige driehoeken',
              subtitle: 'Zelfde vorm, misschien andere grootte: herken, bepaal de factor en bereken zijden.',
            },
            {
              layout: 'predict', title: 'Zelfde vorm, andere grootte?',
              question: 'Twee driehoeken hebben dezelfde hoeken van 50°, 60° en 70°. De kleinste heeft zijden 4 cm, 5 cm en 6 cm. Kan de andere driehoek groter zijn en toch gelijkvormig zijn?',
              revealText: 'Ja. Overeenkomstige hoeken zijn gelijk, dus de driehoeken zijn gelijkvormig. De tweede driehoek is een vergroting: elke zijde wordt met dezelfde gelijkvormigheidsfactor k vermenigvuldigd.',
            },
            {
              layout: 'definition', title: 'Wanneer zijn twee driehoeken gelijkvormig?',
              term: 'Gelijkvormige driehoeken',
              explanation: 'Twee driehoeken zijn gelijkvormig als hun overeenkomstige hoeken gelijk zijn. Dan zijn ook de verhoudingen van de overeenkomstige zijden gelijk.',
              conditions: [
                'AA: twee overeenkomstige hoeken zijn gelijk. De derde hoek is dan ook gelijk, want de som is 180°.',
                'ZZZ: de verhoudingen van de drie paren overeenkomstige zijden zijn gelijk.',
                'ZHZ: twee overeenkomstige zijden en de ingesloten hoek zijn gelijk.',
                'Zet overeenkomstige zijden in dezelfde volgorde: AB bij DE, BC bij EF, AC bij DF.',
              ],
              examples: [
                { formula: '4 : 6 = 5 : 7,5 = 8 : 12', note: 'dezelfde verhoudingen, dus k = 1,5' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: de ontbrekende zijde',
              steps: [
                { formula: String.raw`\(|AB|=4 \;\leftrightarrow\; |DE|=6\)`, annotation: 'Gegeven: AB = 4, BC = 5, AC = 8 en DE = 6, DF = 12. AB hoort bij DE.' },
                { formula: String.raw`\(k=\frac{|DE|}{|AB|}=\frac{6}{4}=1{,}5\)`, annotation: 'Gelijkvormigheidsfactor k = tweede driehoek : eerste driehoek.' },
                { formula: String.raw`\(|EF|=k\cdot |BC|=1{,}5\cdot 5=7{,}5\)`, annotation: 'Vermenigvuldig de overeenkomstige zijde BC met k.' },
                { formula: String.raw`\(\frac{|EF|}{|BC|}=\frac{7{,}5}{5}=1{,}5\)`, annotation: 'Controle: de verhouding is opnieuw 1,5. Dus EF = 7,5 cm.' },
              ],
            },
            {
              layout: 'steps', title: 'De gelijkvormigheidskenmerken',
              steps: [
                { text: 'AA (of AAA): twee overeenkomstige hoeken zijn gelijk. De derde is dan ook gelijk, want de som van de hoeken is 180°.' },
                { text: 'ZZZ: de verhoudingen van de drie paren overeenkomstige zijden zijn gelijk: AB/DE = BC/EF = AC/DF.' },
                { text: 'ZHZ: twee overeenkomstige zijden en de ingesloten hoek zijn gelijk.' },
                { text: 'Congruentie is een bijzonder geval: gelijkvormig met k = 1. Alle overeenkomstige zijden zijn dan even lang.' },
              ],
            },
            {
              layout: 'comparison', title: 'Gelijkvormig of congruent?',
              left: {
                title: 'Gelijkvormig',
                content: 'Zelfde vorm, grootte mag verschillen. Overeenkomstige hoeken zijn gelijk; de zijden zijn evenredig met gelijkvormigheidsfactor k.',
                example: '4 cm, 5 cm, 8 cm → 6 cm, 7,5 cm, 12 cm (k = 1,5)',
              },
              right: {
                title: 'Congruent',
                content: 'Zelfde vorm én zelfde grootte. Alle overeenkomstige zijden zijn even lang: k = 1.',
                example: '4 cm, 5 cm, 8 cm → 4 cm, 5 cm, 8 cm (k = 1)',
              },
            },
            {
              layout: 'steps', title: 'Stelling van Thales (evenwijdige lijnen)',
              steps: [
                { text: 'In driehoek ABC snijdt een rechte evenwijdig met BC de zijden AB en AC in D en E.' },
                { text: 'Dan is driehoek ADE gelijkvormig met driehoek ABC: de hoeken bij A vallen samen en de evenwijdige lijnen geven gelijke hoeken.' },
                { text: 'De overeenkomstige zijden geven: AD/AB = AE/AC = DE/BC.' },
                { text: 'Omgekeerd: als AD/AB = AE/AC, dan is DE evenwijdig met BC.' },
              ],
            },
            {
              layout: 'predict', title: 'Toepassen in een context',
              question: 'Een paal van 3 m werpt een schaduw van 4 m. Op hetzelfde moment werpt een boom een schaduw van 16 m. Hoe hoog is de boom?',
              revealText: 'De zonnestralen zijn evenwijdig, dus de driehoeken (paal–schaduw en boom–schaduw) zijn gelijkvormig. k = 16 : 4 = 4, dus de boom is 4 · 3 = 12 m hoog.',
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'Gelijkvormig = gelijke overeenkomstige hoeken en evenredige overeenkomstige zijden.',
                'Gelijkvormigheidsfactor k = zijde tweede driehoek : overeenkomstige zijde eerste driehoek.',
                'Congruent = gelijkvormig met k = 1.',
                'Thales: een rechte evenwijdig met één zijde snijdt een gelijkvormige kleinere driehoek af.',
              ],
              keyTakeaway: 'Zet overeenkomstige zijden onder elkaar in een verhoudingstabel: zo word je geen factor of zijde verwisselen.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Bereken met gelijkvormigheid',
          heading: 'Bereken eerst op papier.',
          prompt: String.raw`Reken eerst op papier. Typ daarna het getal of de exacte breuk. De controle vergelijkt alleen de exacte waarde. Let op de volgorde van de overeenkomstige zijden: dat bepaalt de gelijkvormigheidsfactor.`,
          lab: {
            type: 'arithmetic',
            problems: [
              {
                id: 'ontbrekende-zijde',
                expression: '6 * 4 / 3',
                steps: [
                  {
                    prompt: String.raw`De driehoeken zijn gelijkvormig. De eerste heeft zijden 3 cm, 4 cm en 6 cm; de tweede heeft overeenkomstige zijden 6 cm, \(x\) en 12 cm. Bereken \(x\).`,
                    expected: '6 * 4 / 3',
                    hint: 'Bepaal eerst de gelijkvormigheidsfactor: 6 : 3 = 2. Vermenigvuldig daarna 4 met die factor.',
                    explanation: String.raw`De factor is \(\frac{6}{3}=2\), want 6 hoort bij 3. Dus \(x=4\cdot 2=8\). Controle: \(12=6\cdot 2\).`,
                  },
                ],
              },
              {
                id: 'factor-1-5',
                expression: '8 * 1.5',
                steps: [
                  {
                    prompt: String.raw`De gelijkvormigheidsfactor is 1,5. Een zijde van de eerste driehoek is 8 cm. Bereken de overeenkomstige zijde van de tweede driehoek.`,
                    expected: '8 * 1.5',
                    hint: 'Vermenigvuldig de zijde met de gelijkvormigheidsfactor: 8 · 1,5.',
                    explanation: '8 · 1,5 = 12, dus 12 cm.',
                  },
                ],
              },
              {
                id: 'factor-bepalen',
                expression: '10 / 4',
                steps: [
                  {
                    prompt: String.raw`De zijden 4 cm en 6 cm van de eerste driehoek horen bij twee zijden van de tweede driehoek. De zijde die bij 4 cm hoort, is 10 cm. Bereken de gelijkvormigheidsfactor.`,
                    expected: '10 / 4',
                    hint: 'k = overeenkomstige zijde tweede driehoek : overeenkomstige zijde eerste driehoek.',
                    explanation: 'k = 10 : 4 = 2,5.',
                  },
                  {
                    prompt: 'Bereken nu de zijde van de tweede driehoek die bij 6 cm hoort.',
                    expected: '6 * 10 / 4',
                    hint: 'Vermenigvuldig 6 met de gelijkvormigheidsfactor 2,5.',
                    explanation: '6 · 2,5 = 15, dus 15 cm.',
                  },
                ],
              },
              {
                id: 'thales',
                expression: '4 * 5 / 3',
                steps: [
                  {
                    prompt: String.raw`Twee evenwijdige lijnen snijden twee halfrechten. Op de ene halfrechte meten we 3 cm en 4 cm, op de andere 5 cm en \(y\) cm (in dezelfde volgorde). Bereken \(y\) met de stelling van Thales. Typ de exacte breuk.`,
                    expected: '4 * 5 / 3',
                    hint: 'De verhoudingen zijn gelijk: 3/5 = 4/y, dus y = 4 · 5 / 3.',
                    explanation: String.raw`\(y=\frac{4\cdot 5}{3}=\frac{20}{3}\) cm. Een afgeronde decimaal is niet exact: typ de breuk 20/3.`,
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Bereken en verklaar',
          heading: 'Werk in je schrift.',
          instructions: [
            String.raw`De driehoeken \(ABC\) en \(DEF\) zijn gelijkvormig: \(AB=4\) cm, \(BC=6\) cm, \(AC=9\) cm en \(DE=8\) cm, \(EF=12\) cm. Bereken de gelijkvormigheidsfactor en de zijde \(DF\).`,
            String.raw`Zijn de driehoeken met zijden 6 cm, 8 cm en 10 cm en de driehoeken met zijden 3 cm, 4 cm en 5 cm gelijkvormig? Bereken de drie verhoudingen en beslis.`,
            String.raw`Een stok van 1,5 m werpt een schaduw van 2 m. Op hetzelfde ogenblik werpt een boom een schaduw van 12 m. Hoe hoog is de boom? Verklaar waarom de twee driehoeken gelijkvormig zijn.`,
            String.raw`In driehoek \(ABC\) is \(DE \parallel BC\), met \(D\) op \(AB\) en \(E\) op \(AC\). Gegeven: \(AD=6\) cm, \(DB=3\) cm en \(AE=8\) cm. Bereken \(EC\) en \(AC\). Bereken daarna \(DE\) als \(BC=15\) cm.`,
            String.raw`Een leerling berekent bij gelijkvormige driehoeken met zijden \(3\), \(4\), \(5\) en \(6\), \(x\), \(y\): \(x=\frac{4\cdot 3}{6}=2\). Wat gaat fout? Verbeter de berekening en bereken ook \(y\).`,
            String.raw`Beslis voor elk paar of de driehoeken gelijkvormig, congruent of geen van beide zijn: (a) zijden 4, 5, 6 en 4, 5, 6; (b) zijden 4, 5, 6 en 8, 10, 12; (c) zijden 4, 5, 6 en 4, 5, 7.`,
          ],
          extraInstructions: [
            String.raw`Een landmeter wil de breedte van een rivier bepalen. Op de overkant staat een boom \(A\). Op de eigen oever kiest hij het punt \(B\) loodrecht tegenover \(A\). Langs de oever meet hij \(BX=20\) m en \(XC=10\) m, met \(X\) tussen \(B\) en \(C\). Vanuit \(C\) wandelt hij 12 m loodrecht van de rivier weg tot in \(D\). De lijn van \(D\) door \(X\) gaat precies naar de boom \(A\). Verklaar eerst waarom driehoek \(ABX\) gelijkvormig is met driehoek \(DCX\) en bereken daarna de breedte van de rivier.`,
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Bereken de ontbrekende zijde',
          prompt: String.raw`Twee driehoeken zijn gelijkvormig. De zijden van de eerste driehoek zijn 5 cm, 7 cm en 8 cm. In de tweede driehoek hoort bij de zijde van 5 cm een zijde van 10 cm. Hoe lang is de zijde die hoort bij de zijde van 8 cm?`,
          options: [String.raw`\(8\) cm`, String.raw`\(16\) cm`, String.raw`\(4\) cm`, String.raw`\(20\) cm`],
          answerIndex: 1,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
