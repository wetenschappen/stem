// Wiskunde 2de graad · II-WisS''-d LPD K2 (grafen als model).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.

const busGraph = {
  nodes: [
    { id: 'A', x: 1, y: 4 },
    { id: 'B', x: 3, y: 6 },
    { id: 'C', x: 5.5, y: 5 },
    { id: 'D', x: 7.5, y: 6.5 },
    { id: 'E', x: 3, y: 2 },
    { id: 'F', x: 8, y: 2 },
    { id: 'G', x: 9.5, y: 3.5 },
  ],
  edges: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['B', 'E'], ['F', 'G']],
  caption: 'De knopen stellen dorpen voor; de bogen stellen buslijnen voor.',
  description: 'Graaf met zeven dorpen A tot G en vijf bogen: AB, BC, CD, BE en FG.',
}

export const board = {
  subject: 'Wiskunde',
  title: 'Hoe lees je een netwerk als een graaf?',
  objectives: [
    { prefix: 'Ik kan ', verb: 'benoemen', suffix: ' wat de knopen en de bogen in een graaf voorstellen.' },
    { prefix: 'Ik kan de ', verb: 'buren en de graad', suffix: ' van een knoop bepalen.' },
    { prefix: 'Ik kan ', verb: 'onderzoeken', suffix: ' of een graaf samenhangend is en een wandeling van een pad onderscheiden.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'bereikbaarheid',
              prompt: 'Rond een ruilbeurs kunnen vier leerlingen A, B, C en D elkaar rechtstreeks bereiken volgens deze lijst: A–B, A–C en B–D. Wie kan B rechtstreeks bereiken? Hoeveel rechtstreekse contacten heeft B?',
              answer: 'B kan rechtstreeks bereikt worden door A (contact A–B) en door D (contact B–D). Dat zijn 2 rechtstreekse contacten. C staat niet rechtstreeks bij B: C kan B wel via A bereiken.',
            },
            {
              id: 'rechtstreeks-of-via',
              prompt: 'Leg met dezelfde lijst (A–B, A–C, B–D) het verschil uit tussen “rechtstreeks verbonden” en “via iemand anders verbonden”. Geef bij beide een voorbeeld.',
              answer: 'A en B zijn rechtstreeks verbonden, want A–B staat in de lijst. A en D zijn niet rechtstreeks verbonden, maar D is vanuit A via iemand anders bereikbaar: A → B → D. Je kan dus met iemand verbonden zijn langs een ketting van contacten, zonder een rechtstreeks contact.',
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Wat is een graaf?',
          slides: [
            {
              layout: 'title', title: 'Grafen als model',
              subtitle: 'Een netwerk beschrijven met knopen en bogen, en het daarna aflezen.',
            },
            {
              layout: 'predict', title: 'Buren en graad',
              question: 'In een graaf hangen aan knoop B de bogen AB, BC en BD. Wie zijn de buren van B en hoe groot is de graad van B?',
              revealText: 'De buren van B zijn A, C en D: dat zijn 3 knopen. De graad van B is 3, want er hangen 3 bogen aan B.',
            },
            {
              layout: 'definition', title: 'Wat is een graaf?',
              term: 'Graaf (netwerk)',
              explanation: 'Een graaf bestaat uit knopen en bogen. In een graaf als model stellen de knopen de dingen uit de situatie voor en de bogen de rechtstreekse relaties of verbindingen tussen die dingen.',
              conditions: [
                'Een knoop wordt voorgesteld door een punt of een cirkel met een label, bijvoorbeeld A.',
                'Een boog wordt voorgesteld door een lijn tussen twee knopen. We schrijven AB voor de boog tussen A en B.',
                'Twee knopen zijn buren als er een boog tussen hen hangt.',
                'De graad van een knoop is het aantal bogen dat aan die knoop hangt. We noteren dat als d(A) = 2.',
              ],
              examples: [
                { formula: 'd(B) = 3', note: 'aan B hangen drie bogen: AB, BC en BD' },
                { formula: 'AB = BA', note: 'een boog is ongericht: hij verbindt A en B in beide richtingen' },
              ],
            },
            {
              layout: 'steps', title: 'Een graaf opstellen uit een verhaaltje',
              steps: [
                { text: 'Lees het verhaaltje: vier dorpen A, B, C en D zijn verbonden door buslijnen A–B, B–C, C–D en A–D.' },
                { text: 'Kies wat de knopen voorstellen: hier elk dorp. Teken vier knopen en schrijf de letters erbij.' },
                { text: 'Teken voor elke rechtstreekse verbinding één boog: AB, BC, CD en AD.' },
                { text: 'Lees de graden af: d(A) = 2 (AB en AD), d(B) = 2 (AB en BC), d(C) = 2 (BC en CD), d(D) = 2 (CD en AD).' },
                { text: 'Controleer: de som van de graden is 2 + 2 + 2 + 2 = 8 en dat is 2 × 4 bogen. Elke boog telt bij twee knopen mee.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Graden berekenen en controleren',
              steps: [
                { formula: String.raw`\(d(A)=2\)`, annotation: 'A hangt aan AB en AC.' },
                { formula: String.raw`\(d(B)=3\)`, annotation: 'B hangt aan AB, BC en BD.' },
                { formula: String.raw`\(d(C)=2\)`, annotation: 'C hangt aan AC en BC.' },
                { formula: String.raw`\(d(A)+d(B)+d(C)+d(D)=2+3+2+1=8=2\cdot 4\)`, annotation: 'Controle: vier bogen, elke boog telt bij twee knopen mee.' },
              ],
            },
            {
              layout: 'value-table', title: 'Knopen en graden in een tabel',
              xLabel: 'knoop', yLabel: 'graad',
              rows: [
                { x: 'A', y: '2' },
                { x: 'B', y: '3' },
                { x: 'C', y: '2' },
                { x: 'D', y: '1' },
              ],
              note: 'De graaf heeft vier bogen: AB, AC, BC en BD. De som van de graden is 2 + 3 + 2 + 1 = 8 = 2 × 4.',
            },
            {
              layout: 'comparison', title: 'Wandeling of pad?',
              left: {
                title: 'Wandeling',
                content: 'Een rij knopen waarbij je telkens een boog volgt. Je mag knopen en bogen herhalen.',
                example: 'A → B → C → B → D',
              },
              right: {
                title: 'Pad',
                content: 'Een wandeling waarin geen enkele knoop herhaald wordt. Elk pad is ook een wandeling.',
                example: 'A → B → C → D',
              },
            },
            {
              layout: 'properties', title: 'Buren, graad en samenhang',
              properties: [
                { label: 'Buren van B', value: 'A, C en D: de knopen die met één boog aan B hangen.' },
                { label: 'Graad van B', value: 'd(B) = 3: het aantal bogen dat aan B hangt.' },
                { label: 'Samenhangend', value: 'Je kan van elke knoop naar elke andere knoop geraken door enkel bogen te volgen.' },
                { label: 'Samenhangende component', value: 'Een maximaal deel van de graaf waarin alle knopen met elkaar verbonden zijn.' },
              ],
              summary: 'De knopen en de bogen krijgen hun betekenis door de concrete situatie die ze voorstellen.',
            },
            {
              layout: 'realworld', title: 'Dezelfde graaf, een andere betekenis',
              context: 'Een graaf is een model: dezelfde tekening kan verschillende situaties voorstellen. Wat de knopen en de bogen betekenen, hangt af van de vraag.',
              example: 'In een sociaal netwerk zijn de knopen leerlingen en de bogen vriendschappen. In een transportnetwerk zijn de knopen haltes en de bogen buslijnen. In een stamboom zijn de knopen personen en verbindt elke boog een ouder met een kind.',
              consequence: 'In een wegennetwerk kan elke boog een gewicht krijgen, bijvoorbeeld de afstand in kilometer.',
              takeaway: 'Benoem bij elke graaf eerst wat de knopen en de bogen voorstellen.',
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'Een graaf bestaat uit knopen en bogen.',
                'De buren van een knoop zijn de knopen waarmee ze door één boog verbonden is.',
                'De graad van een knoop is het aantal bogen dat aan die knoop hangt. Tel daarvoor alleen de bogen aan die knoop, niet alle bogen van de graaf.',
                'De som van alle graden is 2 × het aantal bogen.',
                'Een graaf is samenhangend als je van elke knoop naar elke andere knoop kan geraken door bogen te volgen.',
              ],
              keyTakeaway: 'Benoem eerst de betekenis van de knopen en de bogen en lees daarna de graaf af.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Lees het busnetwerk',
          heading: 'Lees eerst de graaf aandachtig.',
          prompt: 'De knopen A tot G stellen zeven dorpen voor. De bogen zijn de rechtstreekse buslijnen. Beantwoord elke vraag en druk daarna op Controleer.',
          lab: {
            type: 'graph',
            tasks: [
              {
                id: 'graad-b',
                kind: 'number',
                prompt: 'Hoeveel graad heeft knoop B in het busnetwerk?',
                graph: busGraph,
                expected: '3',
                hint: 'Tel de bogen die aan dorp B hangen.',
                explanation: String.raw`Aan B hangen de bogen AB, BC en BE. Dat zijn 3 bogen, dus de graad van B is \(3\).`,
              },
              {
                id: 'buren-c',
                kind: 'text',
                prompt: "Welke dorpen zijn de buren van knoop C? Noteer de letters gescheiden door een komma.",
                graph: busGraph,
                expected: 'B, D',
                alsoAccepted: ['D, B'],
                hint: 'Kijk welke bogen precies aan C hangen.',
                explanation: 'Aan C hangen de bogen BC en CD. De buren van C zijn dus B en D.',
              },
              {
                id: 'samenhang',
                kind: 'choice',
                prompt: 'Is dit busnetwerk samenhangend?',
                graph: busGraph,
                choices: [
                  'Ja, van elk dorp kan je via buslijnen elk ander dorp bereiken.',
                  'Nee, de dorpen F en G vormen een apart deel dat niet met de rest verbonden is.',
                  'Nee, er is een dorp zonder buslijn.',
                ],
                answerIndex: 1,
                hint: 'Probeer van dorp A naar dorp F te geraken en volg alleen de bogen.',
                explanation: 'Van A kan je B, C, D en E bereiken, maar F en G zijn alleen met elkaar verbonden door de boog FG. De graaf heeft dus twee samenhangende componenten en is niet samenhangend.',
              },
              {
                id: 'pad-a-d',
                kind: 'text',
                prompt: "Geef een pad van A naar D zonder een knoop te herhalen. Noteer de letters in volgorde, gescheiden door komma's of pijlen.",
                graph: busGraph,
                expected: 'A, B, C, D',
                alsoAccepted: ['A -> B -> C -> D'],
                hint: 'Begin bij A en volg telkens een boog naar een dorp dat je nog niet bezocht.',
                explanation: 'A hangt alleen aan B, B is met C verbonden en C met D. Het enige pad zonder herhaling is A → B → C → D.',
              },
              {
                id: 'betekenis-boog',
                kind: 'choice',
                prompt: 'Wat betekent de boog CD in dit model?',
                graph: busGraph,
                choices: [
                  'Er is een rechtstreekse buslijn tussen dorp C en dorp D.',
                  'Er rijden samen twee bussen tussen dorp C en dorp D.',
                  'Dorp C en dorp D liggen op dezelfde plaats.',
                ],
                answerIndex: 0,
                hint: 'Kijk hoe de knopen en de bogen in het model gedefinieerd zijn.',
                explanation: 'De knopen zijn de dorpen en elke boog stelt één rechtstreekse buslijn voor. De boog CD betekent dus dat er een buslijn rijdt tussen C en D.',
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Werken met grafen', heading: 'Werk in je schrift.',
          instructions: [
            'Stel de graaf op uit het verhaaltje. Vier vrienden A, B, C en D spreken af om samen te sporten: A spreekt af met B en C; B spreekt af met C en D; C spreekt af met D. Teken de graaf, geef elke boog en vul de tabel in met voor elke knoop de graad. Hoeveel bogen heeft de graaf?',
            'Voor de graaf met de bogen AB, AC, BC, BD en DE: vul een tabel in met per knoop de buren en de graad. Is de graaf samenhangend? Verklaar.',
            'In de graaf van opgave 2: (a) geef een wandeling van A naar E waarin je knoop B twee keer bezoekt; (b) geef een pad van A naar E zonder herhaalde knoop. Leg het verschil uit.',
            'Een busnetwerk heeft haltes P, Q, R, S en T met de buslijnen PQ, QR, RS en ST. Tijdens werken valt de lijn RS weg. (a) Is het netwerk dan nog samenhangend? (b) Welke haltes zijn dan niet bereikbaar vanuit P? Teken de graaf met en zonder de lijn RS.',
            'Een graaf heeft 6 knopen en 8 bogen. Vijf knopen hebben graad 2, 2, 2, 3 en 3. Bereken de graad van de zesde knoop. Verklaar je berekening.',
            'Foutenanalyse: een leerling bekijkt een graaf met de bogen AB, BC, BE en CD en schrijft: “Knoop B heeft graad 4, want er zijn vier bogen.” (a) Wat gaat er fout? (b) Bepaal de juiste graad van B en van elke knoop. (c) Controleer met de som van de graden.',
          ],
          extraInstructions: [
            'Kan een graaf met 5 knopen bestaan waarin elke knoop graad 3 heeft? Leg uit met de som van de graden.',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Beoordeel de graaf',
          prompt: 'Een sportclub heeft vier ploegen K, L, M en N. Er werden wedstrijden gespeeld tussen K en L, tussen L en M, tussen M en N en tussen K en M. Welke uitspraak over deze graaf is juist?',
          options: [
            'De graaf is samenhangend en de graad van M is 3.',
            'De graaf is niet samenhangend, want N heeft maar één buur.',
            'De graad van M is 2, want M is alleen met L en N verbonden.',
            'De som van de graden is 4, want er zijn vier bogen.',
          ],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
