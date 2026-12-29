// Wiskunde 2e graad · II-WisS''-d LPD 35 (telproblemen).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
const classCounts = { total: 30, A: 18, B: 12, both: 5 }

export const board = {
  subject: 'Wiskunde',
  title: 'Hoe los je telproblemen op met een boomdiagram, een venndiagram en de complementregel?',
  objectives: [
    { prefix: 'Ik kan het aantal mogelijkheden ', verb: 'berekenen', suffix: ' met de productregel en een boomdiagram.' },
    { prefix: 'Ik kan de ', verb: 'somregel', suffix: ' toepassen bij onsamenhangende gevallen.' },
    { prefix: 'Ik kan de ', verb: 'complementregel', suffix: ' gebruiken in een venndiagram: totaal − het complement.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'outfits',
              prompt: 'In een kledingwinkel zijn er 4 soorten T-shirts en 3 soorten broeken. Hoeveel verschillende outfits met één T-shirt en één broek zijn er? Leg uit.',
              answer: 'Je kiest eerst een T-shirt: 4 mogelijkheden. Bij elk T-shirt zijn er 3 broeken: 4 × 3 = 12 outfits. Het aantal combinaties is het product van het aantal keuzes per stap.',
            },
            {
              id: 'sport',
              prompt: 'In een klas van 25 leerlingen spelen 14 leerlingen graag een balsport (A) en 11 leerlingen graag een rachetsport (B). 5 leerlingen spelen graag beide. Hoeveel leerlingen spelen graag ten minste één van de twee? En hoeveel geen van beide?',
              answer: 'Je telt A en B op, maar de 5 leerlingen die beide spelen zou je dan dubbel tellen: |A ∪ B| = 14 + 11 − 5 = 20. Daarna gebruik je het complement: 25 − 20 = 5 leerlingen spelen geen van beide.',
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Boomdiagram, somregel, productregel en complementregel',
          slides: [
            {
              layout: 'title', title: 'Telproblemen: bomen, som en complement',
              subtitle: 'Boomdiagram, somregel, productregel en complementregel.',
            },
            {
              layout: 'predict', title: 'Hoeveel menu’s?',
              question: 'Je kiest één broodje (kaas, ham of ei) en één drankje (water of melk). Hoeveel verschillende combinaties zijn er? Schrijf ze eventueel even op.',
              revealText: '3 broodjes × 2 dranken = 6 combinaties: kaas-water, kaas-melk, ham-water, ham-melk, ei-water en ei-melk.',
            },
            {
              layout: 'definition', title: 'Boomdiagram en productregel',
              term: 'Productregel',
              formula: 'aantal = m × n (× …)',
              explanation: 'Je tekent de keuzes per groep als takken van een boomdiagram. Het aantal volledige wegen van de start tot een laatste tak is het product van het aantal opties in elke groep.',
              conditions: [
                'Gebruik de productregel bij en/en: eerst uit groep 1 én dan uit groep 2.',
                'Elke keuze uit groep 1 wordt gecombineerd met elke keuze uit de volgende groep.',
                'Bij drie groepen: vermenigvuldig de drie aantallen.',
              ],
              examples: [
                { formula: '3 broodjes × 2 dranken = 6', note: 'Zes combinaties met één broodje en één drankje.' },
                { formula: '2 voorgerechten × 3 hoofdgerechten × 2 desserts = 12', note: 'Twaalf menu’s.' },
              ],
            },
            {
              layout: 'comparison', title: 'Somregel of productregel?',
              left: {
                title: 'Somregel: of/of',
                content: 'De gevallen sluiten elkaar uit: je kiest óf uit de ene groep óf uit de andere.',
                example: '2 soorten thee of 3 soorten sap → 2 + 3 = 5 keuzes',
              },
              right: {
                title: 'Productregel: en/en',
                content: 'Je kiest uit beide groepen, na elkaar; elke combinatie telt.',
                example: '2 soorten thee en 3 soorten koekjes → 2 × 3 = 6 combinaties',
              },
            },
            {
              layout: 'steps', title: 'Tel met een venndiagram',
              steps: [
                { text: 'Teken twee cirkels A en B in een rechthoek (het universum). Schrijf het totaal in de rechthoek.' },
                { text: 'Alleen A: |A| − |A ∩ B|. Alleen B: |B| − |A ∩ B|.' },
                { text: 'De unie: |A ∪ B| = |A| + |B| − |A ∩ B|. De leerlingen die beide doen, tel je zo maar één keer.' },
                { text: 'Buiten A en B: totaal − |A ∪ B|. Dat is de complementregel.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Voorbeeld: sport in een klas',
              steps: [
                {
                  formula: String.raw`\(|U| = 30,\quad |V| = 18,\quad |T| = 12,\quad |V \cap T| = 5\)`,
                  annotation: 'Gegevens: 30 leerlingen, 18 voetballen, 12 tennissen, 5 doen beide.',
                },
                {
                  formula: String.raw`\(|V \cup T| = 18 + 12 - 5 = 25\)`,
                  annotation: 'Unie: leerlingen die minstens één van beide sporten spelen.',
                },
                {
                  formula: String.raw`\(|(V \cup T)^c| = 30 - 25 = 5\)`,
                  annotation: 'Complementregel: totaal − minstens één sport.',
                },
                {
                  formula: String.raw`\(13 + 5 + 7 + 5 = 30\)`,
                  annotation: 'Controle: alleen voetbal 13, beide 5, alleen tennis 7, geen van beide 5.',
                },
              ],
            },
            {
              layout: 'definition', title: 'De complementregel',
              term: 'Complement',
              formula: '|A^c| = |U| − |A|',
              explanation: 'Het complement van A zijn alle elementen van het universum die niet in A zitten. Om “geen van beide” te tellen, neem je het complement van de unie: buiten A en B = totaal − |A ∪ B|.',
              conditions: [
                'Het universum U bevat alle elementen waarover de vraag gaat.',
                '|A^c| = |U| − |A|.',
                '|(A ∪ B)^c| = |U| − |A ∪ B|.',
              ],
              examples: [
                { formula: '1 tot en met 50, niet deelbaar door 5', note: 'Deelbaar door 5: 50 : 5 = 10 getallen. Niet deelbaar: 50 − 10 = 40.' },
                { formula: '28 leerlingen, 19 sporten', note: 'Niet-sporters: 28 − 19 = 9.' },
              ],
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'Boomdiagram: teken elke keuze als tak; het aantal combinaties is het product van de aantallen opties.',
                'Productregel (en/en): vermenigvuldig de aantallen.',
                'Somregel (of/of, onsamenhangend): tel de aantallen op.',
                'Complementregel: totaal − het complement. In een venndiagram: buiten de cirkels = totaal − |A ∪ B|.',
              ],
              keyTakeaway: 'Kies je formule op basis van de woorden: en → ×, of → +, niet of geen → totaal − ….',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Tel met een boomdiagram en een venndiagram',
          heading: 'Bepaal eerst op papier.',
          prompt: 'In een klas van 30 leerlingen spelen 18 leerlingen voetbal (A), 12 leerlingen tennis (B) en 5 leerlingen beide sporten. Teken eventueel een boomdiagram of venndiagram op papier en vul dan je antwoord in.',
          lab: {
            type: 'sets',
            tasks: [
              {
                id: 'menu',
                kind: 'tree',
                prompt: 'Je kiest één broodje (kaas, ham of ei) en één drankje (water of melk). Hoeveel verschillende menu’s kan je samenstellen?',
                groups: [
                  { label: 'broodjes', options: ['kaas', 'ham', 'ei'] },
                  { label: 'dranken', options: ['water', 'melk'] },
                ],
                expected: 6,
                hint: 'Vermenigvuldig het aantal broodjes met het aantal dranken.',
                explanation: 'Met de productregel: 3 broodjes × 2 dranken = 6 menu’s.',
              },
              {
                id: 'minstens-een',
                kind: 'count',
                prompt: 'Hoeveel leerlingen spelen minstens één van de twee sporten?',
                counts: classCounts,
                ask: 'union',
                expected: 25,
                hint: 'Tel A en B op en trek de leerlingen die beide doen één keer af.',
                explanation: '|A ∪ B| = |A| + |B| − |A ∩ B| = 18 + 12 − 5 = 25.',
              },
              {
                id: 'geen-van-beide',
                kind: 'count',
                prompt: 'Hoeveel leerlingen spelen geen van beide sporten?',
                counts: classCounts,
                ask: 'neither',
                expected: 5,
                hint: 'Gebruik de complementregel: totaal − |A ∪ B|.',
                explanation: 'Eerst |A ∪ B| = 18 + 12 − 5 = 25. Daarna 30 − 25 = 5.',
              },
              {
                id: 'alleen-voetbal',
                kind: 'count',
                prompt: 'Hoeveel leerlingen spelen alleen voetbal (wel A, niet B)?',
                counts: classCounts,
                ask: 'onlyA',
                expected: 13,
                hint: 'Trek de leerlingen die beide sporten af van de leerlingen in A.',
                explanation: 'Alleen A = |A| − |A ∩ B| = 18 − 5 = 13.',
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Tel, teken en verklaar', heading: 'Werk in je schrift.',
          instructions: [
            'Een ijssalon heeft 3 soorten ijs (vanille, chocolade, aardbei) en 4 soorten toppings (nootjes, chocoladesaus, fruit, slagroom). Hoeveel verschillende ijsjes met één bol en één topping kan je maken? Teken een boomdiagram en controleer met de productregel.',
            'Voor een uitstap kies je één activiteit: ofwel een van de 3 tentoonstellingen in het museum, ofwel een van de 5 wandelingen in het park. Je doet er precies één. Hoeveel verschillende keuzes zijn er? Leg uit of je de somregel of de productregel gebruikt.',
            'Een restaurant biedt een menu met 2 voorgerechten, 3 hoofdgerechten en 2 desserts. (a) Hoeveel verschillende menu’s kan je samenstellen? (b) Hoeveel menu’s bevatten het dessert “fruit”?',
            'Hoeveel getallen van 1 tot en met 60 zijn niet deelbaar door 4? Gebruik de complementregel.',
            'In een klas van 32 leerlingen spelen 20 leerlingen voetbal (V) en 14 leerlingen basketbal (B). 6 leerlingen spelen beide. (a) Hoeveel leerlingen spelen minstens één van beide sporten? (b) Hoeveel leerlingen spelen geen van beide? (c) Hoeveel leerlingen spelen alleen basketbal? Teken het venndiagram.',
            'Een leerling redeneert: “Er zijn 4 soorten broodjes en 3 soorten dranken, dus er zijn 4 + 3 = 7 mogelijke combinaties.” Wat is fout? Verbeter met de productregel.',
          ],
          extraInstructions: [
            'In een klas van 30 leerlingen dragen 17 leerlingen een bril (B), 12 leerlingen een beugel (G) en 5 leerlingen dragen beide. (a) Hoeveel leerlingen dragen geen bril en geen beugel? (b) Hoeveel leerlingen dragen wel een bril maar geen beugel? Controleer met de complementregel en met de vier regio’s van het venndiagram.',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Geen van beide',
          prompt: 'In een jeugdhuis van 50 leden dansen 30 leden (A) en spelen 22 leden muziek (B). 8 leden doen beide. Hoeveel leden doen geen van beide?',
          options: ['28', '14', '6', '20'],
          answerIndex: 2,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
