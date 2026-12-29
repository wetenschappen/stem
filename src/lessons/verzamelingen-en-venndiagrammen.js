// Wiskunde 1e graad A-stroom · I-Wis-a LPD 7 (verzamelingen en venndiagrammen).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
const setA = [2, 4, 6, 8]
const setB = [3, 6, 9]

export const board = {
  subject: 'Wiskunde',
  title: 'Hoe beschrijf je verzamelingen met symbolen en een venndiagram?',
  objectives: [
    { prefix: 'Ik kan ', verb: 'herkennen', suffix: ' of een getal tot een verzameling behoort en dat noteren met ∈ of ∉.' },
    { prefix: 'Ik kan de ', verb: 'doorsnede, unie en het verschil', suffix: ' van twee verzamelingen berekenen en in een venndiagram aanduiden.' },
    { prefix: 'Ik kan ', verb: 'controleren', suffix: ' of een verzameling een deelverzameling van een andere is en mijn antwoord motiveren.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'getallen',
              prompt: String.raw`Welke getallen horen bij de natuurlijke getallen \(\mathbb{N}\)? En welke bij de gehele getallen \(\mathbb{Z}\)? Geef van elke verzameling een voorbeeld.`,
              answer: String.raw`De natuurlijke getallen zijn \(\mathbb{N}=\{0, 1, 2, 3, \ldots\}\): je telt vanaf 0, zonder negatieve getallen en zonder breuken. Bijvoorbeeld \(5\in\mathbb{N}\). De gehele getallen zijn \(\mathbb{Z}=\{\ldots, -2, -1, 0, 1, 2, \ldots\}\): alle natuurlijke getallen en hun tegengestelden. Bijvoorbeeld \(-3\in\mathbb{Z}\), maar \(-3\notin\mathbb{N}\). Elk natuurlijk getal is dus ook een geheel getal: \(\mathbb{N}\subset\mathbb{Z}\).`,
            },
            {
              id: 'delers',
              prompt: String.raw`Noteer de delers van 12 en de veelvouden van 3 die kleiner zijn dan of gelijk aan 12. Welke getallen staan in beide lijsten?`,
              answer: String.raw`De delers van 12 zijn \(1, 2, 3, 4, 6\) en \(12\): \(\{1, 2, 3, 4, 6, 12\}\). De veelvouden van 3 tot en met 12 zijn \(3, 6, 9\) en \(12\): \(\{3, 6, 9, 12\}\). In beide lijsten staan \(3, 6\) en \(12\): \(\{3, 6, 12\}\). Dat zijn de getallen die tegelijk een deler van 12 en een veelvoud van 3 zijn.`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Verzamelingen, elementen en venndiagrammen',
          slides: [
            {
              layout: 'title', title: 'Verzamelingen en venndiagrammen',
              subtitle: 'Elementen, doorsnede, unie, verschil en deelverzameling.',
            },
            {
              layout: 'predict', title: 'Welke getallen zitten in beide?',
              question: 'A = {2, 4, 6, 8} en B = {3, 6, 9}. Welke getallen zitten in A én in B? Welke getallen zitten in minstens één van beide verzamelingen?',
              revealText: 'In A én in B zit alleen 6. In minstens één van beide zitten 2, 3, 4, 6, 8 en 9: je neemt alle getallen uit A en B, en 6 maar één keer.',
            },
            {
              layout: 'definition', title: 'Wat is een verzameling?',
              term: 'Verzameling',
              formula: 'A = {2, 4, 6, 8}',
              explanation: 'Een verzameling is een geheel van onderscheiden voorwerpen of getallen. De getallen in de verzameling heten elementen. Je schrijft ze tussen accolades en elk element komt maar één keer voor; de volgorde heeft geen belang.',
              conditions: [
                '6 ∈ A: 6 is een element van A.',
                '5 ∉ A: 5 is geen element van A.',
                'De lege verzameling schrijf je als ∅ of { }.',
              ],
              examples: [
                { formula: 'A = {2, 4, 6, 8}', note: 'A bevat vier elementen: |A| = 4.' },
                { formula: 'B = {3, 6, 9}', note: 'B bevat drie elementen: |B| = 3.' },
              ],
            },
            {
              layout: 'comparison', title: 'Doorsnede en unie',
              left: {
                title: 'Doorsnede A ∩ B',
                content: 'De getallen die in A én in B zitten.',
                example: 'A ∩ B = {6}',
              },
              right: {
                title: 'Unie A ∪ B',
                content: 'De getallen die in A of in B zitten (of in beide). Elk getal maar één keer.',
                example: 'A ∪ B = {2, 3, 4, 6, 8, 9}',
              },
            },
            {
              layout: 'steps', title: 'Verschil en deelverzameling',
              steps: [
                { text: 'Verschil A \\ B: de getallen die in A zitten en niet in B. Voorbeeld: A = {2, 4, 6, 8} en B = {3, 6, 9}, dus A \\ B = {2, 4, 8}. 6 valt weg omdat 6 ook in B zit.' },
                { text: 'Deelverzameling: A ⊂ B betekent dat elk element van A ook in B zit.' },
                { text: 'Niet-deelverzameling: A ⊄ B betekent dat er minstens één element van A niet in B zit.' },
                { text: 'De lege verzameling is een deelverzameling van elke verzameling.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld',
              steps: [
                {
                  formula: String.raw`\(A \cap B = \{6\}\)`,
                  annotation: String.raw`De getallen die in \(A\) én in \(B\) zitten: \(6\).`,
                },
                {
                  formula: String.raw`\(A \cup B = \{2, 3, 4, 6, 8, 9\}\)`,
                  annotation: 'Alle getallen uit A of B, elk maar één keer.',
                },
                {
                  formula: String.raw`\(A \setminus B = \{2, 4, 8\}\)`,
                  annotation: String.raw`De getallen uit \(A\) die niet in \(B\) zitten: \(6\) valt weg.`,
                },
                {
                  formula: String.raw`\(\{2, 4\} \subset A\)`,
                  annotation: String.raw`Waar: \(2\) en \(4\) zitten in \(A\).`,
                },
              ],
            },
            {
              layout: 'definition', title: 'Getallenverzamelingen en het venndiagram',
              term: 'Getallenverzamelingen',
              formula: 'ℕ ⊂ ℤ ⊂ ℚ',
              explanation: 'In een venndiagram staat elke verzameling als een cirkel binnen een rechthoek. De rechthoek stelt het universum voor: alle elementen waarover je praat.',
              conditions: [
                'ℕ = {0, 1, 2, 3, …}: de natuurlijke getallen.',
                'ℤ = {…, −2, −1, 0, 1, 2, …}: de gehele getallen.',
                'ℚ = alle breuken a/b met a ∈ ℤ, b ∈ ℤ en b ≠ 0: de rationale getallen.',
              ],
              examples: [
                { formula: '−3 ∈ ℤ en −3 ∉ ℕ', note: '−3 is een geheel getal, maar geen natuurlijk getal.' },
                { formula: '1/2 ∈ ℚ en 1/2 ∉ ℤ', note: '1/2 is een breuk en dus geen geheel getal.' },
              ],
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                '∈ en ∉: een element zit wel of niet in een verzameling.',
                '⊂ en ⊄: de ene verzameling is wel of niet een deelverzameling van de andere.',
                'A ∩ B: in beide; A ∪ B: in minstens één; A \\ B: in A maar niet in B.',
                'In een venndiagram onderscheid je alleen A, A en B, alleen B en de regio buiten de cirkels.',
              ],
              keyTakeaway: 'Lees de vraag aandachtig: zoek je een element, een deelverzameling of een heel resultaat?',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Werk met verzamelingen',
          heading: 'Bepaal eerst op papier.',
          prompt: 'Kijk naar het venndiagram, bepaal eerst op papier je antwoord en vul het dan in.',
          lab: {
            type: 'sets',
            tasks: [
              {
                id: 'doorsnede',
                kind: 'membership',
                prompt: String.raw`Zit 6 in \(A \cap B\)?`,
                sets: { A: setA, B: setB },
                operation: 'intersection',
                element: 6,
                answer: true,
                hint: 'Zoek de getallen die in A én in B zitten.',
                explanation: String.raw`6 zit in A en in B, dus \(6 \in A \cap B\). Het antwoord is ja.`,
              },
              {
                id: 'unie',
                kind: 'list',
                prompt: String.raw`Schrijf \(A \cup B\) als een lijst getallen.`,
                sets: { A: setA, B: setB },
                operation: 'union',
                expected: [2, 3, 4, 6, 8, 9],
                hint: 'Neem alle getallen uit A en B. Schrijf elk getal maar één keer.',
                explanation: String.raw`\(A \cup B\) bevat alle getallen uit A of B: 2, 3, 4, 6, 8 en 9. Het getal 6 staat er maar één keer in.`,
              },
              {
                id: 'verschil',
                kind: 'list',
                prompt: String.raw`Schrijf \(A \setminus B\) als een lijst getallen.`,
                sets: { A: setA, B: setB },
                operation: 'difference',
                expected: [2, 4, 8],
                hint: 'Neem de getallen uit A die niet in B zitten.',
                explanation: String.raw`\(A \setminus B\) bevat de getallen uit A die niet in B zitten. Het getal 6 zit ook in B en valt weg. Je houdt 2, 4 en 8 over.`,
              },
              {
                id: 'deelverzameling',
                kind: 'subset',
                prompt: String.raw`Is \(B \subset A\)?`,
                sets: { A: setA, B: [2, 4] },
                subsetOf: 'B',
                answer: true,
                hint: 'Controleer of elk getal van B ook in A zit.',
                explanation: String.raw`Elk getal van \(B\) (2 en 4) zit ook in \(A\). Daarom is \(B \subset A\) waar. Het antwoord is ja.`,
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Bereken, teken en verklaar', heading: 'Werk in je schrift.',
          instructions: [
            String.raw`A is de verzameling van de delers van 12: \(A = \{1, 2, 3, 4, 6, 12\}\). B is de verzameling van de veelvouden van 3 tot en met 12: \(B = \{3, 6, 9, 12\}\). Bepaal \(A \cap B\), \(A \cup B\) en \(A \setminus B\).`,
            'Gegeven A = {2, 4, 6, 8} en B = {2, 4}. Vul aan met ⊂ of ⊄: {2, 4} … A; B … A; A … B; {6} … B. Verklaar telkens.',
            'Vul in met ∈ of ∉: −3 … ℕ; −3 … ℤ; 1/2 … ℚ; 0,75 … ℤ; 5 … ℚ; 0 … ℕ. Leg uit waarom ℕ ⊂ ℤ ⊂ ℚ.',
            'In een sportclub van 40 leden spelen 24 leden voetbal (V), 16 leden tennis (T) en 8 leden spelen beide sporten. (a) Hoeveel leden spelen minstens één van de twee sporten? (b) Hoeveel leden spelen geen van beide? (c) Hoeveel leden spelen alleen tennis?',
            String.raw`Een leerling zegt: “Als \(A = \{1, 2, 3\}\) en \(B = \{2, 3, 4\}\), dan is \(A \cap B = \{2, 3\}\) en \(A \setminus B = \{1, 3\}\).” Heeft de leerling gelijk? Welke fout wordt gemaakt? Verbeter beide resultaten.`,
            'Teken een venndiagram voor A = {1, 2, 4, 5} en B = {2, 3, 4, 6}. Schrijf elk getal in de juiste regio (alleen A, A en B, alleen B). Welke getallen staan in A ∩ B? En in A ∪ B?',
          ],
          extraInstructions: [
            String.raw`Binnen een universum van 25 elementen geldt: \(|A| = 14\), \(|B| = 11\) en \(|A \cap B| = 4\). Bereken \(|A \cup B|\), \(|A \setminus B|\) en het aantal elementen buiten \(A \cup B\). Controleer met de vier regio’s van het venndiagram.`,
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Bepaal het verschil',
          prompt: String.raw`\(A = \{1, 3, 5, 7, 9\}\) en \(B = \{3, 5, 8\}\). Wat is \(A \setminus B\)?`,
          options: [
            String.raw`\({1, 3, 5, 7, 9}\)`,
            String.raw`\({3, 5}\)`,
            String.raw`\({1, 7, 9}\)`,
            String.raw`\({8}\)`,
          ],
          answerIndex: 2,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
