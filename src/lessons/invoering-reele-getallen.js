// Wiskunde 2e graad doorstroomfinaliteit · II-WisS''-d LPD 5 (invoering van de reële getallen).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Waarom heb je naast breuken ook reële getallen nodig op de getallenas?',
  objectives: [
    { prefix: 'Ik kan breuken ', verb: 'omzetten', suffix: ' in een eindige of oneindig repeterende decimale vorm en het repeterende blok herkennen.' },
    { prefix: 'Ik kan rationale en irrationale getallen ', verb: 'onderscheiden', suffix: ' en op de getallenas situeren.' },
    { prefix: 'Ik kan uitleggen ', verb: 'waarom', suffix: ' √2 niet als breuk te schrijven is en waarom de reële getallen de getallenas vervolledigen.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'breuk-naar-decimaal',
              prompt: 'Schrijf 3/4, 1/5 en 7/8 als decimaal getal. Welke noemers hebben deze breuken? Wat valt je op?',
              answer: '3/4 = 0,75; 1/5 = 0,2; 7/8 = 0,875. De noemers zijn 4 = 2², 5 en 8 = 2³: ze hebben alleen de priemfactoren 2 en/of 5. Daardoor stopt de decimale vorm.',
            },
            {
              id: 'sqrt2-tussen',
              prompt: 'Ligt √2 tussen 1,4 en 1,5? Leg uit door te kwadrateren.',
              answer: 'Ja. 1,4² = 1,96 en 1,5² = 2,25. Omdat 1,96 < 2 < 2,25 en de vierkantswortel voor positieve getallen stijgt, is 1,4 < √2 < 1,5.',
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Van breuk naar decimaal getal en naar ℝ',
          slides: [
            {
              layout: 'title', title: 'Invoering van de reële getallen',
              subtitle: 'Van breuken en decimale vormen naar de volledige getallenas.',
            },
            {
              layout: 'predict', title: 'Wat is 1/3 als decimaal getal?',
              question: 'Schrijf 1/3 als decimaal getal. Stopt de reeks cijfers ooit?',
              revealText: '1/3 = 0,333… De rest bij deling door 3 blijft steeds 1: 10 : 3 = 3 rest 1, en opnieuw 10 : 3 = 3 rest 1. Het cijfer 3 herhaalt zich oneindig.',
            },
            {
              layout: 'steps', title: 'Eindige en oneindige decimale vorm',
              steps: [
                { text: 'Eindige decimale vorm: de noemer (na vereenvoudigen) heeft alleen priemfactoren 2 en/of 5. Voorbeelden: 1/4 = 0,25; 7/20 = 0,35; 3/8 = 0,375.' },
                { text: 'Andere noemers geven een oneindige decimale vorm die vanaf een bepaald cijfer herhaalt: 1/3 = 0,333…; 1/6 = 0,1666…; 1/7 = 0,142857142857…' },
                { text: 'Het repeterende blok van 1/7 is 142857 (6 cijfers). De periode is de lengte van dat blok.' },
                { text: 'Ook een eindige decimaal kan je met een repeterend blok schrijven: 1/4 = 0,25000… Elk rationaal getal heeft dus een eindige of oneindig repeterende decimale vorm.' },
              ],
            },
            {
              layout: 'equation-solver', title: '1/7 als decimaal getal',
              steps: [
                { formula: String.raw`\(1 : 7 = 0\ \text{rest}\ 1\)`, annotation: 'Noteer 0 en werk verder met de rest 1.' },
                { formula: String.raw`\(10 : 7 = 1\ \text{rest}\ 3\)`, annotation: 'Eerste cijfer na de komma: 1.' },
                { formula: String.raw`\(30 : 7 = 4\ \text{rest}\ 2\)`, annotation: 'Tweede cijfer: 4. De resten bepalen alle volgende cijfers.' },
                { formula: String.raw`\(\frac{1}{7}=0{,}142857142857\ldots\)`, annotation: 'De resten 1, 3, 2, 6, 4, 5 keren terug; het blok 142857 herhaalt zich oneindig.' },
              ],
            },
            {
              layout: 'equation-solver', title: '√2 op de getallenas',
              steps: [
                { formula: String.raw`\(1{,}4^2 = 1{,}96 < 2\)` },
                { formula: String.raw`\(1{,}5^2 = 2{,}25 > 2\)`, annotation: 'Dus 1,4 < √2 < 1,5.' },
                { formula: String.raw`\(1{,}41^2 = 1{,}9881 < 2\)` },
                { formula: String.raw`\(1{,}42^2 = 2{,}0164 > 2\)`, annotation: 'Dus 1,41 < √2 < 1,42. De decimalen van √2 stoppen nooit en herhalen zich niet in een vast blok: √2 is irrationaal.' },
              ],
            },
            {
              layout: 'steps', title: 'Rationale en irrationale getallen',
              steps: [
                { text: 'Rationale getallen ℚ: te schrijven als p/q met p en q gehele getallen en q ≠ 0. Voorbeelden: 3, −7/4, 0,25, 1/3.' },
                { text: 'Elk rationaal getal heeft een eindige of een oneindig repeterende decimale vorm.' },
                { text: 'Irrationele getallen: niet als breuk te schrijven, zoals √2 en π. Hun decimale vorm stopt nooit en herhaalt zich niet regelmatig.' },
                { text: 'De reële getallen ℝ zijn de rationale samen met de irrationale getallen: samen vullen ze de getallenas volledig. Tussen twee verschillende reële getallen ligt altijd nog een reëel getal.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Waarom is √2 geen breuk?',
              steps: [
                { formula: String.raw`\(\sqrt{2}=\frac{p}{q}\)`, annotation: 'Veronderstel het tegendeel: p en q zijn gehele getallen, q ≠ 0 en de breuk is onvereenvoudigbaar (ggd(p, q) = 1).' },
                { formula: String.raw`\(2=\frac{p^2}{q^2}\ \Rightarrow\ p^2=2q^2\)`, annotation: 'Kwadrateer beide leden en vermenigvuldig met q².' },
                { formula: String.raw`\(p^2\ \text{is even}\ \Rightarrow\ p\ \text{is even}\)`, annotation: 'Want het kwadraat van een oneven getal is oneven. Schrijf p = 2k.' },
                { formula: String.raw`\(4k^2=2q^2\ \Rightarrow\ q^2=2k^2\ \Rightarrow\ q\ \text{is even}\)`, annotation: 'Dan zijn p en q beide even: tegenspraak met ggd(p, q) = 1. Dus √2 is niet rationaal.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Is 0,999… gelijk aan 1?',
              steps: [
                { formula: String.raw`\(x = 0{,}999\ldots\)` },
                { formula: String.raw`\(10x = 9{,}999\ldots = 9 + x\)`, annotation: 'Vermenigvuldig met 10: de komma schuift één plaats op.' },
                { formula: String.raw`\(9x = 9\)`, annotation: 'Trek x van beide leden af.' },
                { formula: String.raw`\(x = 1\)`, annotation: 'Dus 0,999… en 1 zijn twee schrijfwijzen van hetzelfde getal.' },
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
          id: 'lab', kind: 'lab', title: 'Breuken en decimale vormen',
          heading: 'Schrijf eerst op papier.',
          prompt: 'Bepaal de decimale vorm of zoek een getal tussen de grenzen. Typ bij de invoeropgave een decimaal getal (een komma mag).',
          lab: {
            type: 'logic',
            tasks: [
              {
                id: 'eindige-decimaal', kind: 'statement',
                prompt: 'Elke breuk heeft een eindige decimale vorm.',
                choices: ['Altijd waar', 'Niet altijd waar', 'Nooit waar'],
                answerIndex: 1,
                hint: 'Schrijf 1/3 als decimaal getal.',
                explanation: '1/3 = 0,333… heeft geen eindige decimale vorm. Een breuk heeft pas een eindige decimale vorm als de noemer (na vereenvoudiging) alleen factoren 2 en/of 5 bevat.',
              },
              {
                id: 'sqrt2-rationaal', kind: 'statement',
                prompt: String.raw`\(\sqrt{2}\) is een rationaal getal.`,
                choices: ['Altijd waar', 'Niet altijd waar', 'Nooit waar'],
                answerIndex: 2,
                hint: 'Kan je √2 als breuk p/q schrijven?',
                explanation: 'Nee: het bewijs uit het ongerijmde toont dat √2 niet als p/q met gehele p en q te schrijven is. √2 is irrationaal, dus de uitspraak is nooit waar.',
              },
              {
                id: 'tussen-een-derde-en-034', kind: 'counterexample',
                prompt: String.raw`Geef een rationaal getal tussen \(\frac{1}{3}\) en \(0{,}34\).`,
                variable: 'n',
                valid: 'n > 1/3 and n < 0.34',
                hint: 'Zoek een getal tussen 0,333… en 0,340.',
                explanation: 'Bijvoorbeeld 0,334: 0,333… < 0,334 < 0,34. Elk decimaal getal is rationaal: 0,334 = 334/1000 = 167/500.',
              },
              {
                id: 'nul-komma-negen-negen', kind: 'statement',
                prompt: 'Bij 0,999… hoort het getal 1.',
                choices: ['Altijd waar', 'Niet altijd waar', 'Nooit waar'],
                answerIndex: 0,
                hint: 'Stel x = 0,999… en bereken 10x − x.',
                explanation: 'Stel x = 0,999…; dan 10x = 9,999… = 9 + x. Dus 9x = 9 en x = 1. De uitspraak is altijd waar: 0,999… is een andere schrijfwijze voor 1.',
              },
              {
                id: 'decimaal-1-7', kind: 'order',
                prompt: 'Orden de stappen om 1/7 als repeterende decimaal te berekenen.',
                steps: [
                  'Noteer de rest bij 1 : 7 = 0: de rest is 1.',
                  'Vermenigvuldig de rest met 10 en deel opnieuw: 10 : 7 = 1, rest 3. Schrijf 1 na de komma.',
                  'Herhaal met de resten: 30 : 7 = 4 rest 2; 20 : 7 = 2 rest 6; 60 : 7 = 8 rest 4; 40 : 7 = 5 rest 5; 50 : 7 = 7 rest 1.',
                  'De rest 1 keert terug, dus het blok 142857 herhaalt zich: 1/7 = 0,142857142857…',
                ],
                hint: 'Bij lange deling: vermenigvuldig de rest telkens met 10 en deel opnieuw.',
                explanation: 'De cijfers zijn de quotiënten 1, 4, 2, 8, 5, 7. Omdat de rest 1 opnieuw verschijnt, herhaalt de cyclus zich met periode 6.',
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Reken en vergelijk', heading: 'Werk in je schrift.',
          instructions: [
            'Schrijf als decimaal getal en geef aan of de decimale vorm eindig is of oneindig repeterend. Noteer het repeterende blok: 3/8; 5/6; 2/11.',
            'Toon aan dat 1/13 een repeterende decimale heeft en bepaal de periode. Bereken de resten stap voor stap.',
            'Leg uit waarom 1/6 = 0,1666… en 1/12 = 0,08333… repeterend zijn. Welke noemers geven een eindige decimale vorm?',
            'Bewijs dat 0,272727… gelijk is aan 3/11.',
            'Plaats √2, √3, π en 22/7 op de getallenas. Welke zijn rationaal en welke irrationaal? Geef van elk een benadering in twee decimalen en controleer √2 en √3 met kwadrateren.',
            'Foutenanalyse in een context: Een werkblad vraagt om een getal tussen 1/3 en 0,34. Een leerling kiest 0,333. Is dat juist? En 334/1000? Leg uit.',
          ],
          extraInstructions: [
            'Is het getal 0,142857142857… gelijk aan 1/7? Bewijs met x = 0,142857142857….',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Kies de juiste uitspraak',
          prompt: 'Welke uitspraak over decimale vormen is waar?',
          options: [
            'Elk rationaal getal heeft een eindige decimale vorm.',
            'Het getal 0,123123123… is rationaal: het is gelijk aan 123/999 = 41/333.',
            '√2 is rationaal, want 1,414 = 1414/1000.',
            'π is rationaal, want 22/7 benadert π.',
          ],
          answerIndex: 1,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
