// Wiskunde 1e graad A-stroom · I-Wis-a LPD 37 (algoritme ontwerpen en debuggen).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe ontwerp en verbeter je een algoritme dat een probleem stap voor stap oplost?',
  objectives: [
    { prefix: 'Ik kan een probleem ', verb: 'opdelen', suffix: ' in kleinere stappen en die als algoritme in pseudocode of als stroomdiagram beschrijven.' },
    { prefix: 'Ik kan de stappen van een algoritme ', verb: 'in de juiste volgorde zetten', suffix: ' en uitleggen wat het algoritme met invoer doet.' },
    { prefix: 'Ik kan een fout in een algoritme ', verb: 'opsporen', suffix: ' door de stappen met een concreet voorbeeld te doorlopen en daarna te verbeteren.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'ggd',
              prompt: 'Wat is de grootste gemeenschappelijke deler (ggd) van 12 en 18? En van 15 en 28? Leg uit hoe je die bepaalt.',
              answer: 'ggd(12, 18) = 6: de gemeenschappelijke delers van 12 en 18 zijn 1, 2, 3 en 6; 6 is de grootste. ggd(15, 28) = 1: 15 = 3 · 5 en 28 = 2² · 7 hebben geen gemeenschappelijke priemfactor, dus de grootste gemeenschappelijke deler is 1.',
            },
            {
              id: 'mediaan',
              prompt: 'Je hebt de getallen 7, 3, 9 en 4. Wat is de mediaan? Leg uit hoe je die bepaalt.',
              answer: 'Eerst sorteren: 3, 4, 7, 9. Er zijn vier (een even aantal) getallen, dus neem het gemiddelde van de twee middelste: (4 + 7) / 2 = 5,5. De mediaan is 5,5.',
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Van probleem naar algoritme',
          slides: [
            {
              layout: 'title', title: 'Algoritme ontwerpen en debuggen',
              subtitle: 'Van probleem naar stappen, en van stappen naar een algoritme dat je kan controleren en verbeteren.',
            },
            {
              layout: 'predict', title: 'Wat doet dit algoritme?',
              question: 'Herhaal zolang a ≠ b: als a > b, vervang dan a door a − b; anders vervang b door b − a. Geef daarna a terug. Wat is de uitkomst voor a = 18 en b = 12?',
              revealText: '6. (18, 12) → (6, 12) → (6, 6). Nu is a = b, dus stopt het algoritme met a = 6. Dat is ggd(18, 12).',
            },
            {
              layout: 'steps', title: 'Vier denkstappen (computationeel denken)',
              steps: [
                { text: 'Decompositie: verdeel het probleem in kleinere deelproblemen. De mediaan bepalen = sorteren, tellen en het middelste getal of paar nemen.' },
                { text: 'Patroonherkenning: zoek wat terugkeert. Bij 1/7 herhaalt de rest zich na 6 stappen; bij de ggd herhaalt het aftrekken zich.' },
                { text: 'Abstractie: laat details weg die niet tellen. Euclides werkt voor elke positieve a en b, niet alleen voor 18 en 12.' },
                { text: 'Algoritme: schrijf de stappen ondubbelzinnig op in pseudocode (a ← a − b, zolang …, als … dan …) of als stroomdiagram (ruit voor een voorwaarde, pijlen voor de volgorde).' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Euclides: doorloop de stappen voor (18, 12)',
              steps: [
                { formula: String.raw`\((a,b)=(18,12)\)`, annotation: 'a ≠ b en a > b: a wordt 18 − 12 = 6.' },
                { formula: String.raw`\((a,b)=(6,12)\)`, annotation: 'a ≠ b en a < b: b wordt 12 − 6 = 6.' },
                { formula: String.raw`\((a,b)=(6,6)\)`, annotation: 'a = b: het algoritme stopt.' },
                { formula: String.raw`\(\operatorname{ggd}(18,12)=6\)`, annotation: 'De gemeenschappelijke waarde is de grootste gemeenschappelijke deler.' },
              ],
            },
            {
              layout: 'steps', title: 'De mediaan van een lijst: stappenplan',
              steps: [
                { text: 'Sorteer de getallen van klein naar groot.' },
                { text: 'Tel het aantal getallen n.' },
                { text: 'Is n oneven? Neem het getal op positie (n + 1) / 2.' },
                { text: 'Is n even? Neem het gemiddelde van de getallen op posities n / 2 en n / 2 + 1.' },
                { text: 'Voorbeeld: 7, 3, 9, 4 → gesorteerd 3, 4, 7, 9; n = 4 → (4 + 7) / 2 = 5,5.' },
              ],
            },
            {
              layout: 'steps', title: 'Debuggen: wat doet dit algoritme met [4, 9, 3]?',
              steps: [
                { text: 'grootste ← lijst[1] = 4.' },
                { text: 'x = 4: is 4 &lt; 4? Nee, grootste blijft 4.' },
                { text: 'x = 9: is 9 &lt; 4? Nee, grootste blijft 4.' },
                { text: 'x = 3: is 3 &lt; 4? Ja, grootste wordt 3.' },
                { text: 'Resultaat: 3, terwijl het grootste getal 9 is. De vergelijking moet x > grootste zijn.' },
              ],
            },
            {
              layout: 'steps', title: 'Zo debug je een algoritme',
              steps: [
                { text: 'Kies een concrete invoer en doorloop elke stap met de werkelijke waarden (trace).' },
                { text: 'Schrijf de tussenwaarden naast de stappen op.' },
                { text: 'Vergelijk je resultaat met wat je verwacht.' },
                { text: 'Zoek de eerste stap waar het misgaat en verbeter de voorwaarde, de volgorde of de opdracht.' },
                { text: 'Test opnieuw, ook met een randgeval (bv. een lijst met gelijke getallen of een invoer met 0).' },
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
          id: 'lab', kind: 'lab', title: 'Orden en debug',
          heading: 'Denk eerst na: welke stap moet eerst?',
          prompt: 'Orden de stappen, beantwoord de vragen over de algoritmen en vul de waarheidstabel voor de beslisregel in. Controleer na elke opgave.',
          lab: {
            type: 'logic',
            tasks: [
              {
                id: 'euclides', kind: 'order',
                prompt: 'Orden de stappen van het algoritme van Euclides om de ggd van twee positieve gehele getallen te vinden.',
                steps: [
                  'Kies twee positieve gehele getallen a en b.',
                  'Herhaal zolang a ≠ b: als a > b, vervang dan a door a − b; anders vervang b door b − a.',
                  'Geef a terug: als a = b, is a de grootste gemeenschappelijke deler.',
                ],
                hint: 'Je trekt steeds het kleinere getal van het grotere af tot beide gelijk zijn.',
                explanation: 'Je start met a en b. Zolang a ≠ b: als a > b trek je b van a af; anders trek je a van b af. Zodra a = b, is die gemeenschappelijke waarde de ggd.',
              },
              {
                id: 'mediaan', kind: 'order',
                prompt: 'Orden de stappen om de mediaan van een lijst getallen te bepalen.',
                steps: [
                  'Sorteer de getallen van klein naar groot.',
                  'Tel het aantal getallen n.',
                  'Als n oneven is, neem het getal op positie (n + 1) / 2.',
                  'Als n even is, bereken het gemiddelde van de getallen op posities n / 2 en n / 2 + 1.',
                  'Geef het resultaat terug: dat is de mediaan.',
                ],
                hint: 'Eerst sorteren, dan het aantal tellen, dan kiezen tussen oneven en even.',
                explanation: 'De mediaan is het middelste getal na sortering. Bij een oneven aantal is dat één getal; bij een even aantal is het het gemiddelde van de twee middelste getallen.',
              },
              {
                id: 'wat-doet-euclides', kind: 'statement',
                prompt: 'Wat berekent het algoritme dat het kleinste van twee getallen van het grootste aftrekt tot ze gelijk zijn?',
                choices: ['Het kleinste gemene veelvoud', 'De grootste gemene deler', 'De som van de twee getallen'],
                answerIndex: 1,
                hint: 'Test met 18 en 12: je komt uit op 6.',
                explanation: 'Bij (18, 12) krijg je (6, 12), dan (6, 6) en stop je met 6 = ggd(18, 12). Het algoritme berekent de grootste gemene deler.',
              },
              {
                id: 'fout-in-max', kind: 'statement',
                prompt: 'Een algoritme zoekt het grootste getal: grootste ← lijst[1]; voor elk getal x: als x < grootste, dan grootste ← x. Wat is fout?',
                choices: ['De vergelijking moet x > grootste zijn.', 'Je moet de lijst eerst van groot naar klein sorteren.', 'Niets: het algoritme werkt correct.'],
                answerIndex: 0,
                hint: 'Test met de lijst [4, 9, 3].',
                explanation: 'Met [4, 9, 3] blijft grootste 4 tot x = 3, dan wordt grootste 3. Je krijgt 3 in plaats van 9. Je moet alleen overschrijven als x groter is dan grootste: x > grootste.',
              },
              {
                id: 'beslisregel', kind: 'table',
                prompt: 'A = de code is juist; B = de deur is vergrendeld. De deur gaat alleen open als de code juist is en de deur niet vergrendeld is. Vul de waarheidstabel in voor “Deur gaat open”.',
                variables: ['A', 'B'],
                columns: ['Deur gaat open'],
                rows: [
                  { values: [true, true], expected: [false] },
                  { values: [true, false], expected: [true] },
                  { values: [false, true], expected: [false] },
                  { values: [false, false], expected: [false] },
                ],
                hint: 'De deur gaat open als A waar is en B tegelijk onwaar is: A ∧ ¬B.',
                explanation: 'Alleen in de rij A waar, B onwaar is de code juist en is de deur niet vergrendeld: de deur gaat open. In de andere drie rijen niet.',
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Ontwerp, traceer en verbeter', heading: 'Werk in je schrift.',
          instructions: [
            'Beschrijf een algoritme in pseudocode dat van drie getallen de grootste waarde teruggeeft. Test het met 7, 12 en 5.',
            'Schrijf het algoritme van Euclides in pseudocode en voer het uit voor 48 en 18. Noteer elke tussenstand (a, b).',
            'Bepaal de mediaan van [12, 5, 9, 7, 15, 3] met het stappenplan. Toon de sortering en de berekening.',
            'Zoek de fout in dit algoritme om de som van een lijst te berekenen: som ← lijst[1]; voor i = 2 tot n: som ← lijst[i]. Welke stap is fout? Verbeter en test met [3, 5, 2].',
            'Een slimme thermostaat gebruikt: als temperatuur < 18 °C, dan verwarming AAN; anders verwarming UIT. Wat doet de thermostaat bij 15 °C, 18 °C en 21 °C? Waarom is 18 °C een grensgeval? Beschrijf hoe je dit als stroomdiagram tekent.',
            'Een leerling schrijft een algoritme om het kleinste getal te vinden: kleinste ← lijst[1]; voor elk getal x in lijst: als x > kleinste, dan kleinste ← x. Wat geeft het algoritme voor [8, 3, 5]? Welke fout maakt de leerling en hoe verbeter je het?',
          ],
          extraInstructions: [
            'Ontwerp een algoritme dat een lijst sorteert door herhaald het kleinste element van het nog niet gesorteerde deel te zoeken en vooraan te zetten (selectiesortering). Schrijf de stappen in pseudocode en voer ze uit op [5, 2, 4].',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Traceer het algoritme',
          prompt: 'Bekijk het algoritme: a ← 7; b ← 4; zolang a ≠ b: als a > b dan a ← a − b, anders b ← b − a; geef a terug. Wat geeft het algoritme?',
          options: ['1', '3', '4', '7'],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
