// Wiskunde 1e graad A-stroom · I-Wis-a LPD 6 (als-dan en als-en-slechts-als).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Wanneer geldt “als p, dan q” en wanneer heb je “als en slechts als” nodig?',
  objectives: [
    { prefix: 'Ik kan het verschil ', verb: 'uitleggen', suffix: ' tussen een implicatie, de omgekeerde implicatie en een equivalentie.' },
    { prefix: 'Ik kan een wiskundige uitspraak ', verb: 'beoordelen', suffix: ' met een eigenschap of met een tegenvoorbeeld.' },
    { prefix: 'Ik kan de waarheidswaarde van ', verb: 'bepalen', suffix: ' bij deelbaarheidsuitspraken en mijn antwoord motiveren.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'deelbaarheid',
              prompt: 'Wanneer is een geheel getal deelbaar door 2, door 3 en door 5? Geef bij elk een voorbeeld en een niet-voorbeeld.',
              answer: String.raw`Deelbaar door 2: het getal is even, bv. 14; 15 is niet deelbaar door 2. Deelbaar door 3: de som van de cijfers is deelbaar door 3, bv. 27 (\(2+7=9\)); 25 is niet deelbaar door 3. Deelbaar door 5: het getal eindigt op 0 of 5, bv. 35; 32 is niet deelbaar door 5.`,
            },
            {
              id: 'vierkant',
              prompt: 'Bekijk: “Als een figuur een vierkant is, dan heeft het vier zijden.” Wat is het gegeven en wat is het gevolg? Is de omgekeerde uitspraak “Als een figuur vier zijden heeft, dan is het een vierkant” altijd waar? Leg uit.',
              answer: 'Het gegeven is “de figuur is een vierkant” en het gevolg is “de figuur heeft vier zijden”. De omgekeerde uitspraak is niet altijd waar: een rechthoek heeft vier zijden maar is geen vierkant, omdat niet alle zijden even lang zijn.',
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Implicatie, omkering en equivalentie',
          slides: [
            {
              layout: 'title', title: 'Als-dan en als-en-slechts-als',
              subtitle: 'Wat een implicatie zegt, wat de omkering niet zegt en wanneer een equivalentie nodig is.',
            },
            {
              layout: 'predict', title: 'Klopt de omkering?',
              question: 'Een getal is deelbaar door 6, dus het is deelbaar door 3. Geldt het ook omgekeerd: als een getal deelbaar is door 3, dan is het deelbaar door 6?',
              revealText: 'Nee. 3 is deelbaar door 3, maar niet door 6. De omkering is dus niet altijd waar: 3 is een tegenvoorbeeld.',
            },
            {
              layout: 'equation-solver', title: 'De implicatie p ⇒ q',
              steps: [
                { formula: String.raw`\(p \Rightarrow q\)`, annotation: String.raw`Als p, dan q: p is het gegeven, q is het gevolg. \(6 \mid n\) betekent: 6 is een deler van n.` },
                { formula: String.raw`\(6 \mid n \Rightarrow 3 \mid n\)`, annotation: 'Als een getal deelbaar is door 6, dan is het deelbaar door 3: waar, want 6 = 2 · 3.' },
                { formula: String.raw`\(3 \mid n \Rightarrow 6 \mid n\)`, annotation: 'De omgekeerde implicatie is niet altijd waar: 3 is deelbaar door 3 maar niet door 6.' },
                { formula: String.raw`\(n = 3:\ 3 \mid 3 \text{ en } 3 \nmid 6\)`, annotation: 'Eén tegenvoorbeeld is genoeg om de omgekeerde implicatie te weerleggen.' },
              ],
            },
            {
              layout: 'steps', title: 'Wanneer is een implicatie onwaar?',
              steps: [
                { text: 'Een implicatie p ⇒ q is alleen onwaar als p waar is en q onwaar is.' },
                { text: 'Is p onwaar, dan is de implicatie altijd waar: de voorwaarde doet zich dan niet voor.' },
                { text: 'Om een implicatie te weerleggen zoek je één geval met p waar en q onwaar: een tegenvoorbeeld.' },
                { text: 'De omgekeerde implicatie q ⇒ p hoort er niet automatisch bij: p ⇒ q maakt q ⇒ p niet waar.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'De equivalentie p ⇔ q',
              steps: [
                { formula: String.raw`\(p \Leftrightarrow q\)`, annotation: 'p als en slechts als q: zowel p ⇒ q als q ⇒ p gelden.' },
                { formula: String.raw`\(10 \mid n \Leftrightarrow 2 \mid n \land 5 \mid n\)`, annotation: 'Een getal is deelbaar door 10 als en slechts als het deelbaar is door 2 en door 5.' },
                { formula: String.raw`\(10 \mid n \Rightarrow 2 \mid n \land 5 \mid n\)`, annotation: 'Want 10 = 2 · 5: elk veelvoud van 10 is deelbaar door 2 en door 5.' },
                { formula: String.raw`\(2 \mid n \land 5 \mid n \Rightarrow 10 \mid n\)`, annotation: 'Omgekeerd: als n deelbaar is door 2 en door 5, dan is n een veelvoud van 10.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: een equivalentie weerleggen',
              steps: [
                { formula: String.raw`\(8 \mid n \Leftrightarrow 2 \mid n \land 4 \mid n\)`, annotation: 'Klopt deze equivalentie? Controleer beide richtingen.' },
                { formula: String.raw`\(8 \mid n \Rightarrow 2 \mid n \land 4 \mid n\)`, annotation: 'Waar: als n = 8k, dan is n = 2(4k) en n = 4(2k).' },
                { formula: String.raw`\(n = 4\)`, annotation: '4 is deelbaar door 2 en door 4: de rechterkant is waar.' },
                { formula: String.raw`\(8 \nmid 4\)`, annotation: '4 is niet deelbaar door 8: de linkerkant is onwaar. De equivalentie is niet altijd waar; 4 is een tegenvoorbeeld.' },
              ],
            },
            {
              layout: 'steps', title: 'Zo beoordeel je een uitspraak',
              steps: [
                { text: 'Lees wat het gegeven (p) en het gevolg (q) is.' },
                { text: 'Bij “als p, dan q”: zoek een geval met p waar en q onwaar. Vind je het, dan is de uitspraak niet altijd waar en is dat geval een tegenvoorbeeld.' },
                { text: 'Vind je geen tegenvoorbeeld, dan is de uitspraak nog niet bewezen: je moet een eigenschap of algemene redenering geven.' },
                { text: 'Bij “p als en slechts als q”: controleer beide richtingen, p ⇒ q én q ⇒ p.' },
                { text: 'Besluit met één beoordeling: altijd waar, niet altijd waar of nooit waar.' },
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
          id: 'lab', kind: 'lab', title: 'Beoordeel de uitspraken',
          heading: 'Lees en redeneer eerst op papier.',
          prompt: 'Bepaal voor elke uitspraak of ze altijd waar, niet altijd waar of nooit waar is. Zoek bij “niet altijd waar” een tegenvoorbeeld en controleer je antwoord in het lab.',
          lab: {
            type: 'logic',
            tasks: [
              {
                id: 'zes-dan-drie', kind: 'statement',
                prompt: 'Als een getal deelbaar is door 6, dan is het deelbaar door 3.',
                choices: ['Altijd waar', 'Niet altijd waar', 'Nooit waar'],
                answerIndex: 0,
                hint: 'Neem een voorbeeld zoals 12 en schrijf 6 als 2 · 3.',
                explanation: String.raw`Elk veelvoud van 6 heeft de vorm \(6k = 3 \cdot (2k)\). Het is dus altijd deelbaar door 3. De uitspraak is altijd waar.`,
              },
              {
                id: 'drie-dan-zes', kind: 'statement',
                prompt: 'Als een getal deelbaar is door 3, dan is het deelbaar door 6.',
                choices: ['Altijd waar', 'Niet altijd waar', 'Nooit waar'],
                answerIndex: 1,
                hint: 'Zoek een getal dat deelbaar is door 3 maar niet door 6.',
                explanation: '3 is deelbaar door 3, maar niet door 6. De omkering van “6 ⇒ 3” is dus niet altijd waar: 3 is een tegenvoorbeeld.',
              },
              {
                id: 'vier-niet-zes', kind: 'counterexample',
                prompt: 'Geef een getal dat deelbaar is door 4, maar niet door 6.',
                variable: 'n',
                valid: 'n mod 4 == 0 and n mod 6 != 0',
                hint: 'Neem een veelvoud van 4 en controleer of het deelbaar is door 6.',
                explanation: '4 is deelbaar door 4 en niet door 6, dus 4 is een goed tegenvoorbeeld. Ook 8, 16 of 20 werken. 12 werkt niet: 12 is deelbaar door 4 én door 6.',
              },
              {
                id: 'tien-equivalentie', kind: 'statement',
                prompt: 'Een getal is deelbaar door 10 als en slechts als het deelbaar is door 2 en door 5.',
                choices: ['Altijd waar', 'Niet altijd waar', 'Nooit waar'],
                answerIndex: 0,
                hint: 'Controleer beide richtingen: 10 ⇒ 2 en 5, en (2 en 5) ⇒ 10.',
                explanation: String.raw`Als \(10 \mid n\), dan is \(n = 10k = 2(5k) = 5(2k)\), dus deelbaar door 2 en door 5. Omgekeerd: als 2 | n en 5 | n, dan is n een veelvoud van \(\operatorname{kgv}(2,5)=10\). Beide richtingen gelden: altijd waar.`,
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Beoordeel en verklaar', heading: 'Werk in je schrift.',
          instructions: [
            String.raw`Bepaal of de uitspraak altijd waar, niet altijd waar of nooit waar is: “Als een getal deelbaar is door 12, dan is het deelbaar door 4 en door 6.” Motiveer.`,
            String.raw`Bepaal of de uitspraak altijd waar, niet altijd waar of nooit waar is: “Als een getal deelbaar is door 4 en door 6, dan is het deelbaar door 24.” Geef bij “niet altijd waar” een tegenvoorbeeld.`,
            String.raw`Schrijf van “Als een driehoek gelijkbenig is, dan heeft hij twee gelijke hoeken.” de omgekeerde implicatie op en beoordeel beide implicaties.`,
            String.raw`Een geheel getal is een veelvoud van 6 als en slechts als het een veelvoud is van 2 en van 3. Leg beide richtingen uit.`,
            String.raw`Op een muziekplatform staat: “Je krijgt korting als en slechts als je minstens 30 liedjes hebt beluisterd én je account minstens 1 maand oud is.” Welke twee voorwaarden horen bij “korting krijgen”? Is “korting krijgen ⇒ minstens 30 liedjes beluisterd” waar? En “minstens 30 liedjes beluisterd ⇒ korting krijgen”? Leg uit.`,
            String.raw`Een leerling schrijft: “Als n deelbaar is door 4, dan is n deelbaar door 2. Dus als n deelbaar is door 2, dan is n deelbaar door 4.” Welke fout maakt de leerling? Geef een tegenvoorbeeld en verbeter.`,
          ],
          extraInstructions: [
            String.raw`Onderzoek: is “Een getal is deelbaar door 6 als en slechts als het deelbaar is door 2 en door 3” waar? Waarom lukt dezelfde redenering niet voor “deelbaar door 24 als en slechts als deelbaar door 4 en door 6”?`,
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Beoordeel de uitspraken',
          prompt: String.raw`Welke uitspraak over de deelbaarheid van een geheel getal \(n\) is waar?`,
          options: [
            String.raw`Als \(9 \mid n\) en \(4 \mid n\), dan is \(36 \mid n\).`,
            String.raw`Als \(12 \mid n\), dan is \(24 \mid n\).`,
            String.raw`Als \(6 \mid n\), dan is \(18 \mid n\).`,
            String.raw`Als \(9 \mid n\), dan is \(6 \mid n\).`,
          ],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
