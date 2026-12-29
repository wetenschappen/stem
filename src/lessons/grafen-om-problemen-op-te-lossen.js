// Wiskunde 2de graad · II-WisS''-d LPD K3 (grafen om problemen op te lossen).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.

const networkGraph = {
  nodes: [
    { id: 'A', x: 1, y: 4 },
    { id: 'B', x: 4, y: 7 },
    { id: 'C', x: 5.5, y: 4.5 },
    { id: 'D', x: 8, y: 4 },
    { id: 'E', x: 6, y: 1.5 },
  ],
  edges: [
    ['A', 'B', 4],
    ['A', 'C', 2],
    ['B', 'C', 1],
    ['B', 'D', 5],
    ['C', 'D', 3],
    ['C', 'E', 9],
    ['D', 'E', 2],
  ],
  weighted: true,
  caption: 'De getallen bij de bogen zijn de afstanden in km.',
  description: 'Gewogen graaf met vijf knopen A tot E. De bogen en gewichten zijn AB 4, AC 2, BC 1, BD 5, CD 3, CE 9 en DE 2.',
}

export const board = {
  subject: 'Wiskunde',
  title: 'Hoe vind je het kortste pad, een Eulerspoor en een minimale opspannende boom in een graaf?',
  objectives: [
    { prefix: 'Ik kan met de graden van de knopen ', verb: 'bepalen', suffix: ' of een graaf een Eulerspoor of een Eulercircuit heeft.' },
    { prefix: 'Ik kan het ', verb: 'kortste pad', suffix: ' tussen twee knopen zoeken met de stappen van Dijkstra.' },
    { prefix: 'Ik kan ', verb: 'een minimale opspannende boom opstellen', suffix: ' met de stappen van Kruskal en een graaf kleuren met zo weinig mogelijk kleuren.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'buren-en-graden',
              prompt: 'In een netwerk zijn de knopen A, B, C en D verbonden door de bogen AB, BC, CD en DA. Wie zijn de buren van A en van C? Welke graad heeft elke knoop?',
              answer: 'De buren van A zijn B en D (bogen AB en DA). De buren van C zijn B en D (bogen BC en CD). Elke knoop hangt aan precies twee bogen, dus d(A) = d(B) = d(C) = d(D) = 2.',
            },
            {
              id: 'twee-routes',
              prompt: 'Je reist van P naar T. Route 1: P → Q → T duurt 5 + 4 = 9 min. Route 2: P → R → S → T duurt 2 + 3 + 3 = 8 min. Welke route is sneller en hoeveel minuten scheelt het? Hoe zou je dat aanpakken als er heel veel routes zijn?',
              answer: 'Route 2 is sneller: 8 minuten tegenover 9 minuten, dus 1 minuut verschil. Je vergelijkt de som van de gewichten van de routes. Bij veel routes kan je niet alles met de hand proberen: dan gebruik je een algoritme, zoals Dijkstra voor het kortste pad.',
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Van graaf naar oplossing',
          slides: [
            {
              layout: 'title', title: 'Grafen om problemen op te lossen',
              subtitle: 'Eulerspoor en Eulercircuit, het kortste pad met Dijkstra, de minimale opspannende boom met Kruskal en knoopkleuring.',
            },
            {
              layout: 'properties', title: 'Belangrijke woorden',
              properties: [
                { label: 'Wandeling', value: 'Een rij knopen en bogen die je kan volgen. Knopen en bogen mogen herhaald worden.' },
                { label: 'Pad', value: 'Een wandeling waarin geen enkele knoop herhaald wordt.' },
                { label: 'Cykel', value: 'Een gesloten pad: je start en eindigt in dezelfde knoop en geen andere knoop wordt herhaald.' },
                { label: 'Eulerspoor', value: 'Een wandeling die elke boog van de graaf precies één keer gebruikt, zonder terug te keren naar de start.' },
                { label: 'Eulercircuit', value: 'Een gesloten wandeling die elke boog van de graaf precies één keer gebruikt.' },
              ],
              summary: 'Spoor en circuit gaan over bogen; pad en cykel gaan over knopen.',
            },
            {
              layout: 'predict', title: 'De bruggen van Königsberg',
              question: 'In Königsberg zijn vier gebieden door zeven bruggen verbonden. De graden van de vier knopen zijn 5, 3, 3 en 3. Kan je een wandeling maken die elke brug precies één keer oversteekt?',
              revealText: 'Nee. Er zijn vier knopen met een oneven graad. Een Eulerspoor vraagt precies twee knopen met oneven graad en een Eulercircuit vraagt dat alle graden even zijn. Daarom bestaat zo een wandeling niet.',
            },
            {
              layout: 'equation-solver', title: 'Wanneer bestaat er een Eulerspoor of Eulercircuit?',
              steps: [
                { formula: String.raw`\(\text{circuit}: \text{alle graden even}\)`, annotation: 'Een Eulercircuit bestaat als alle graden even zijn én de graaf samenhangend is.' },
                { formula: String.raw`\(\text{spoor}: \text{precies 2 oneven graden}\)`, annotation: 'Een Eulerspoor bestaat als precies twee knopen oneven graad hebben én de graaf samenhangend is. Het spoor begint en eindigt in die twee knopen.' },
                { formula: String.raw`\(5+3+3+3=14\)`, annotation: 'Königsberg: vier oneven graden, dus geen Eulerspoor en geen Eulercircuit.' },
                { formula: String.raw`\(2+3+4+3+2=14=2\times 7\)`, annotation: 'Labgraaf: zeven bogen en precies twee oneven graden (B en D), dus er bestaat een Eulerspoor.' },
              ],
            },
            {
              layout: 'steps', title: 'Het kortste pad met Dijkstra',
              steps: [
                { text: 'Start bij A: d(A) = 0. De bogen vanuit A geven d(C) = 2 en d(B) = 4. De afstand tot D en E is nog oneindig.' },
                { text: 'Kies de knoop met de kleinste afstand die nog niet verwerkt is: C (2). Via C: d(B) = min(4, 2 + 1) = 3, d(D) = 2 + 3 = 5 en d(E) = 2 + 9 = 11.' },
                { text: 'Kies B (3). Via B zou d(D) = 3 + 5 = 8 zijn, maar 5 is kleiner, dus d(D) blijft 5.' },
                { text: 'Kies D (5). Via D: d(E) = min(11, 5 + 2) = 7.' },
                { text: 'Klaar: de kortste afstand van A naar E is 7 km, langs A → C → D → E (2 + 3 + 2 = 7).' },
              ],
            },
            {
              layout: 'steps', title: 'Een minimale opspannende boom met Kruskal',
              steps: [
                { text: 'Sorteer de bogen van klein naar groot gewicht: BC (1), AC (2), DE (2), CD (3), AB (4), BD (5), CE (9).' },
                { text: 'Kies BC (1): geen cykel. Kies AC (2): A wordt met B en C verbonden, nog geen cykel. Kies DE (2): D en E worden verbonden.' },
                { text: 'Kies CD (3): die verbindt de twee delen zonder een cykel. We hebben nu 4 bogen voor 5 knopen: de boom is klaar.' },
                { text: 'AB (4) zou de cykel A–B–C–A sluiten, BD (5) zou B–C–D–B sluiten en CE (9) zou C–D–E–C sluiten. Die bogen laten we weg.' },
                { text: 'Het totale gewicht is 1 + 2 + 2 + 3 = 8 km. Prim geeft dezelfde minimale opspannende boom, maar start bij één knoop en kiest telkens de goedkoopste boog naar een nieuwe knoop.' },
              ],
            },
            {
              layout: 'steps', title: 'Knopen kleuren',
              steps: [
                { text: 'Een knoopkleuring geeft elke knoop een kleur zodat twee knopen die door een boog verbonden zijn, altijd verschillende kleuren krijgen.' },
                { text: 'In de labgraaf vormen A, B en C een driehoek: AB, AC en BC zijn alle drie bogen. Drie knopen die elkaar onderling verbinden, vragen minstens 3 kleuren.' },
                { text: 'Drie kleuren volstaan: A en D kleur 1, B en E kleur 2 en C kleur 3. Controleer: elke boog verbindt twee verschillende kleuren.' },
                { text: 'Het minimum aantal kleuren is dus 3. Toepassing: vergaderzalen of zenders toewijzen zodat er geen conflicten zijn.' },
              ],
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'Eulerspoor: elke boog precies één keer, precies twee knopen met oneven graad, samenhangend.',
                'Eulercircuit: elke boog precies één keer en terug bij de start; alle graden even en samenhangend.',
                'Dijkstra: start bij de begin, kies telkens de knoop met de kleinste afstand en werk de afstanden bij. De kortste route is niet altijd de rechtstreekse boog.',
                'Kruskal: sorteer de bogen op gewicht en voeg ze toe zonder cykel tot alle knopen verbonden zijn.',
                'Knoopkleuring: verbonden knopen krijgen verschillende kleuren; het minimum aantal kleuren is het minimum dat je nodig hebt.',
              ],
              keyTakeaway: 'Bij elk probleem kies je eerst het juiste model: spoor, kortste pad, opspannende boom of kleuring.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Onderzoek het gewogen netwerk',
          heading: 'Analyseer de gewogen graaf.',
          prompt: 'De vijf knopen A tot E stellen steden voor. De gewichten zijn afstanden in km. Beantwoord elke vraag en druk daarna op Controleer.',
          lab: {
            type: 'graph',
            tasks: [
              {
                id: 'eulerspoor',
                kind: 'choice',
                prompt: 'Heeft deze graaf een Eulerspoor of een Eulercircuit?',
                graph: networkGraph,
                choices: [
                  'Er zijn precies twee knopen met oneven graad (B en D), dus er bestaat een Eulerspoor.',
                  'Alle knopen hebben even graad, dus er bestaat een Eulercircuit.',
                  'Er zijn vier knopen met oneven graad, dus er bestaat geen Eulerspoor.',
                ],
                answerIndex: 0,
                hint: 'Bepaal eerst de graad van elke knoop en tel daarna hoeveel graden oneven zijn.',
                explanation: 'd(A) = 2, d(B) = 3, d(C) = 4, d(D) = 3 en d(E) = 2. Precies B en D hebben een oneven graad, dus er bestaat een Eulerspoor (van B tot D of omgekeerd). Een Eulercircuit vraagt dat alle graden even zijn; dat is hier niet zo.',
              },
              {
                id: 'oneven-graden',
                kind: 'number',
                prompt: 'Hoeveel knopen van deze graaf hebben een oneven graad?',
                graph: networkGraph,
                expected: '2',
                hint: 'Tel de graden van A tot E en kijk welke oneven zijn.',
                explanation: 'De graden zijn A: 2, B: 3, C: 4, D: 3 en E: 2. Alleen B en D zijn oneven: dat zijn 2 knopen.',
              },
              {
                id: 'kortste-pad-lengte',
                kind: 'number',
                prompt: 'Wat is de lengte (in km) van het kortste pad van A naar E?',
                graph: networkGraph,
                expected: '7',
                hint: 'Vergelijk de routes via C en D met de routes via B en D.',
                explanation: 'A → C → D → E = 2 + 3 + 2 = 7. Dat is korter dan A → C → B → D → E = 2 + 1 + 5 + 2 = 10 en dan A → B → D → E = 4 + 5 + 2 = 11.',
              },
              {
                id: 'kortste-pad',
                kind: 'text',
                prompt: "Geef het kortste pad van A naar E. Noteer de letters in volgorde, gescheiden door pijlen of komma's.",
                graph: networkGraph,
                expected: 'A, C, D, E',
                alsoAccepted: ['A -> C -> D -> E'],
                hint: 'Begin bij A en tel bij elke stap het gewicht op.',
                explanation: 'Via C en D: A → C (2) → D (3) → E (2) geeft 7 km. Er is geen kortere route.',
              },
              {
                id: 'mst',
                kind: 'number',
                prompt: 'Wat is het totale gewicht (in km) van een minimaal opspannende boom van deze graaf (Kruskal)?',
                graph: networkGraph,
                expected: '8',
                hint: 'Sorteer de bogen van klein naar groot en voeg telkens een boog toe die geen cykel maakt.',
                explanation: 'Kruskal kiest BC (1), AC (2), DE (2) en CD (3). Samen: 1 + 2 + 2 + 3 = 8. Daarna zijn alle vijf knopen met vier bogen verbonden.',
              },
              {
                id: 'kleuring',
                kind: 'choice',
                prompt: 'Wat is het minimum aantal kleuren om deze graaf te kleuren, zodat twee verbonden knopen altijd een verschillende kleur hebben?',
                graph: networkGraph,
                choices: ['2', '3', '4'],
                answerIndex: 1,
                hint: 'Zoek een driehoek: drie knopen die allemaal met elkaar verbonden zijn.',
                explanation: 'A, B en C zijn alle drie met elkaar verbonden (bogen AB, AC en BC). Daardoor heb je minstens 3 kleuren nodig. Met 3 kleuren lukt het ook: A en D kleur 1, B en E kleur 2, C kleur 3. Het minimum is dus 3.',
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Los de problemen op', heading: 'Werk in je schrift.',
          instructions: [
            'De bruggen van Königsberg: vier gebieden hebben vier knopen met graden 5, 3, 3 en 3. Er zijn 7 bogen. (a) Hoeveel knopen hebben een oneven graad? (b) Kan je een wandeling maken die elke brug precies één keer oversteekt? Verklaar. (c) Kan je daarbij terug in je startpunt eindigen? Verklaar.',
            'Een wegennetwerk heeft vijf steden P, Q, R, S en T. De afstanden in km zijn: PQ = 5, PR = 2, RQ = 2, QS = 3, RS = 9, ST = 4, QT = 10 en RT = 12. Bepaal met Dijkstra de afstand en het kortste pad van P naar T. Schrijf de afstanden na elke stap op.',
            'Een kabelnetwerk verbindt vijf gebouwen A, B, C, D en E. De kosten in honderden euro zijn: AB = 4, AC = 5, BC = 3, BD = 6, CD = 2, CE = 7 en DE = 4. Welke bogen kiest Kruskal voor een minimaal opspannende boom? Wat is de totale kost? Verklaar waarom een volgende boog niet meer gekozen wordt.',
            'Een museum heeft vijf zalen A, B, C, D en E met deuren (bogen) AB, BC, CD, DE, EA en AC. (a) Welke zalen hebben een oneven graad? (b) Bestaat er een Eulerspoor? (c) Geef zo een spoor en zeg in welke zaal je start en eindigt.',
            'Een school plant vijf activiteiten A, B, C, D en E. Activiteiten die door dezelfde leerlingen gevolgd worden, kunnen niet tegelijk: dat zijn de paren AB, AC, BC, CD en DE. Wat is het minimum aantal tijdstippen? Geef een verdeling van de activiteiten over de tijdstippen en verklaar waarom minder niet kan.',
            'Foutenanalyse: een leerling past Kruskal toe op de graaf met de bogen AB (2), BC (3), AC (4) en CD (5). Hij kiest AB, BC, AC en CD en besluit dat de opspannende boom gewicht 14 heeft. Wat gaat er fout? Geef de juiste minimale opspannende boom en zijn gewicht.',
          ],
          extraInstructions: [
            'Een graaf heeft precies twee knopen van oneven graad, maar is niet samenhangend. Kan er toch een Eulerspoor bestaan? Verklaar met een voorbeeld van zo een graaf.',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Kortste pad',
          prompt: 'Een wegennetwerk heeft vier steden K, L, M en N. De afstanden in km zijn: KL = 5, KM = 2, LM = 2, MN = 4 en LN = 9. Wat is het kortste pad van K naar N?',
          options: [
            '6 via K → M → N',
            '11 via K → L → M → N',
            '13 via K → M → L → N',
            '14 via K → L → N',
          ],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
