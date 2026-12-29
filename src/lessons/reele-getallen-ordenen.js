// Wiskunde 3e jaar · II-WisS''-d LPD 6 (reële getallen ordenen).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe orden je reële getallen zoals √2, π en breuken?',
  objectives: [
    { prefix: 'Ik kan rationale en irrationale getallen ', verb: 'onderscheiden', suffix: ' en herkennen.' },
    { prefix: 'Ik kan reële getallen ', verb: 'ordenen', suffix: ' met de symbolen <, >, ≤ en ≥ en op de getallenas plaatsen.' },
    { prefix: 'Ik kan twee getallen ', verb: 'vergelijken', suffix: ' door te kwadrateren of af te ronden.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'breuken',
              prompt: String.raw`Zet \(\frac{1}{3}\) en \(\frac{22}{7}\) om naar een decimaal getal (afgerond op drie decimalen). Welk van de twee is groter?`,
              visualization: { type: 'arithmetic', expression: '22/7' },
              answer: String.raw`\(\frac{1}{3}=0{,}333\ldots\approx 0{,}333\) en \(\frac{22}{7}=3{,}142857\ldots\approx 3{,}143\). Dus is \(\frac{22}{7}\) groter. Merk op: \(\frac{22}{7}\approx 3{,}143\) is iets groter dan \(\pi\approx 3{,}14159\).`,
            },
            {
              id: 'tussen-gehele-getallen',
              prompt: String.raw`Bereken \(12^2\), \(13^2\) en \(14^2\). Tussen welke twee opeenvolgende gehele getallen ligt \(\sqrt{170}\)?`,
              answer: String.raw`\(12^2=144\), \(13^2=169\) en \(14^2=196\). Omdat \(144<170<196\) is \(12<\sqrt{170}<13\). Het getal \(\sqrt{170}\) ligt dus tussen 12 en 13 (numeriek ongeveer 13,04).`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Orden door te kwadrateren',
          slides: [
            {
              layout: 'title', title: 'Reële getallen ordenen',
              subtitle: 'Breuken, decimalen, wortels en π op één getallenas.',
            },
            {
              layout: 'predict', title: 'Is √2 groter of kleiner dan 1,5?',
              question: 'Is √2 groter of kleiner dan 1,5? Hoe kun je dat zeker weten zonder de wortel te berekenen?',
              revealText: '1,5² = 2,25 en 2,25 > 2, dus √2 < 1,5. Ook 1,4² = 1,96 < 2, dus 1,4 < √2. Daarom ligt √2 tussen 1,4 en 1,5.',
            },
            {
              layout: 'steps', title: 'Rationale en irrationale getallen',
              steps: [
                { text: 'Een rationaal getal kun je als breuk van twee gehele getallen schrijven: 1/3, 0,75 = 3/4, −5, √9 = 3. De decimale vorm is eindig of repeterend.' },
                { text: 'Een irrationaal getal kun je niet als zo’n breuk schrijven: √2, π. De decimale vorm is niet eindig en niet repeterend.' },
                { text: 'De reële getallen zijn alle getallen op de getallenas: de rationale en de irrationale samen.' },
                { text: 'Ordenen doe je met < (kleiner dan), > (groter dan), ≤ (kleiner dan of gelijk aan) en ≥ (groter dan of gelijk aan).' },
              ],
            },
            {
              layout: 'comparison', title: 'Positieve en negatieve getallen: let op het teken',
              left: {
                title: 'Positieve getallen',
                content: 'Bij positieve getallen bewaart kwadrateren de orde: als 0 < a < b, dan is a² < b². Daarom mag je uit a² < b² besluiten dat a < b voor a, b ≥ 0.',
                example: '1,4² = 1,96 < 2 < 2,25 = 1,5², dus 1,4 < √2 < 1,5',
              },
              right: {
                title: 'Negatieve getallen',
                content: 'Bij negatieve getallen keert de orde om: −5 < −4, maar (−5)² = 25 > 16 = (−4)². Om −√20 te plaatsen: 4² = 16 < 20 < 25 = 5², dus 4 < √20 < 5 en dus −5 < −√20 < −4.',
                example: '−√20 ≈ −4,47 ligt tussen −5 en −4',
              },
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: √2 situeren',
              steps: [
                { formula: String.raw`\(1{,}4^2=1{,}96\)`, annotation: 'Bereken het kwadraat van de ondergrens.' },
                { formula: String.raw`\(1{,}5^2=2{,}25\)`, annotation: 'Bereken het kwadraat van de bovengrens.' },
                { formula: String.raw`\(1{,}96<2<2{,}25\)`, annotation: 'Het getal 2 ligt tussen beide kwadraten.' },
                { formula: String.raw`\(1{,}4<\sqrt{2}<1{,}5\)`, annotation: 'Voor positieve getallen bewaart kwadrateren de orde.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: −√20 situeren',
              steps: [
                { formula: String.raw`\(4^2=16\)`, annotation: 'Kwadraat van 4.' },
                { formula: String.raw`\(5^2=25\)`, annotation: 'Kwadraat van 5.' },
                { formula: String.raw`\(16<20<25\ \Rightarrow\ 4<\sqrt{20}<5\)`, annotation: '√20 ligt tussen 4 en 5.' },
                { formula: String.raw`\(-5<-\sqrt{20}<-4\)`, annotation: 'Vermenigvuldig met −1: de ongelijkheid keert om. −√20 ≈ −4,47.' },
              ],
            },
            {
              layout: 'steps', title: 'Plaatsen en vergelijken op de getallenas',
              steps: [
                { text: 'Ken de veelgebruikte waarden: √2 ≈ 1,414; π ≈ 3,14159; 22/7 ≈ 3,142857; 1/3 ≈ 0,333.' },
                { text: 'Vergelijk met kwadraten: 1,4² = 1,96 < 2 < 2,25 = 1,5², dus 1,4 < √2 < 1,5.' },
                { text: 'Voor negatieve getallen: bepaal eerst de positieve wortel en keer daarna de orde om.' },
                { text: 'Controleer: een kleiner getal ligt links op de getallenas.' },
              ],
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'Voor a, b ≥ 0 geldt: a < b geeft a² < b², en omgekeerd.',
                'Voor negatieve getallen keert de ongelijkheid om bij kwadrateren.',
                'Tussen welke opeenvolgende gehele getallen? Zoek n² < x < (n + 1)².',
                '√2 ≈ 1,414; π ≈ 3,14159; 22/7 ≈ 3,142857; 1/3 ≈ 0,333.',
              ],
              keyTakeaway: 'Kwadraten geven de grenzen; bij negatieve getallen draai je de orde om.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Bereken de kwadraten en orden',
          heading: 'Bereken eerst op papier en typ dan de uitkomst.',
          prompt: String.raw`Typ na elke stap de uitkomst zonder eenheid. De controle vergelijkt de exacte waarde.`,
          lab: {
            type: 'arithmetic',
            problems: [
              {
                id: 'wortel-2-situeren',
                expression: '1.4^2',
                steps: [
                  {
                    prompt: String.raw`Bereken \(1{,}4^2\).`,
                    expected: '1.4^2',
                    hint: '1,4 · 1,4.',
                    explanation: '1,4² = 1,96.',
                  },
                  {
                    prompt: String.raw`Bereken \(1{,}5^2\).`,
                    expected: '1.5^2',
                    hint: '1,5 · 1,5.',
                    explanation: '1,5² = 2,25. Omdat 1,96 < 2 < 2,25 ligt √2 tussen 1,4 en 1,5.',
                  },
                ],
              },
              {
                id: 'grootste-getal-kleiner-dan-wortel-30',
                expression: '5^2',
                steps: [
                  {
                    prompt: String.raw`Bereken \(5^2\).`,
                    expected: '5^2',
                    hint: '5 · 5.',
                    explanation: '5² = 25.',
                  },
                  {
                    prompt: String.raw`Bereken \(6^2\).`,
                    expected: '6^2',
                    hint: '6 · 6.',
                    explanation: '6² = 36.',
                  },
                  {
                    prompt: String.raw`Bereken het grootste gehele getal dat kleiner is dan \(\sqrt{30}\). Typ het getal.`,
                    expected: '5',
                    hint: '30 ligt tussen 25 en 36, dus √30 ligt tussen 5 en 6.',
                    explanation: '25 < 30 < 36, dus 5 < √30 < 6 (√30 ≈ 5,48). Het grootste gehele getal kleiner dan √30 is 5.',
                  },
                ],
              },
              {
                id: 'kleinste-getal-groter-dan-wortel-50',
                expression: '7^2',
                steps: [
                  {
                    prompt: String.raw`Bereken \(7^2\).`,
                    expected: '7^2',
                    hint: '7 · 7.',
                    explanation: '7² = 49.',
                  },
                  {
                    prompt: String.raw`Bereken \(8^2\).`,
                    expected: '8^2',
                    hint: '8 · 8.',
                    explanation: '8² = 64.',
                  },
                  {
                    prompt: String.raw`Bereken het kleinste gehele getal dat groter is dan \(\sqrt{50}\). Typ het getal.`,
                    expected: '8',
                    hint: '50 ligt tussen 49 en 64.',
                    explanation: '49 < 50 < 64, dus 7 < √50 < 8 (√50 ≈ 7,07). Het kleinste gehele getal groter dan √50 is 8.',
                  },
                ],
              },
              {
                id: 'min-wortel-20',
                expression: '4^2',
                steps: [
                  {
                    prompt: String.raw`Bereken \(4^2\).`,
                    expected: '4^2',
                    hint: '4 · 4.',
                    explanation: '4² = 16.',
                  },
                  {
                    prompt: String.raw`Bereken \(5^2\).`,
                    expected: '5^2',
                    hint: '5 · 5.',
                    explanation: '5² = 25.',
                  },
                  {
                    prompt: String.raw`Uit \(4^2=16\) en \(5^2=25\) volgt \(4<\sqrt{20}<5\). Keer de tekens om: \(-5<-\sqrt{20}<-4\). Typ het rechtergrenseinde van dat interval, het grotere gehele getal.`,
                    expected: '-4',
                    hint: '−√20 ≈ −4,47, dus het ligt tussen −5 en −4.',
                    explanation: '−√20 ≈ −4,47. Daarom is −5 < −√20 < −4: het rechtergrenseinde is −4.',
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Orden en vergelijk',
          heading: 'Werk in je schrift. Schrijf telkens de kwadraten op die je vergelijkt.',
          instructions: [
            String.raw`Orden van klein naar groot met het teken <: \(-\sqrt{9}\), \(-2{,}5\), \(\frac{1}{2}\), \(\sqrt{4}\), \(\frac{7}{3}\). Leg kort uit.`,
            String.raw`Een vierkant terras heeft oppervlakte \(41\ \text{m}^2\). De zijlengte is \(\sqrt{41}\ \text{m}\). Tussen welke twee opeenvolgende gehele getallen ligt die zijlengte? Toon met kwadraten.`,
            String.raw`Tussen welke twee opeenvolgende gehele getallen ligt \(-\sqrt{30}\)? Toon met kwadraten en let op het teken.`,
            String.raw`Vergelijk door te kwadrateren: ligt \(\sqrt{7}\) tussen 2,6 en 2,7? Bereken \(2{,}6^2\) en \(2{,}7^2\) en besluit.`,
            String.raw`Plaats deze getallen op de getallenas en schrijf ze in stijgende volgorde: \(-\sqrt{4}\), \(-\frac{1}{2}\), \(0\), \(\frac{1}{3}\), \(\sqrt{2}\), \(\pi\), \(\frac{22}{7}\).`,
            String.raw`Foutenanalyse: een leerling schrijft: “\(\sqrt{16}<x<\sqrt{25}\), dus x kan 20 zijn.” Klopt dat? Verbeter. Ligt −20 tussen \(-\sqrt{25}\) en \(-\sqrt{16}\)? Leg uit.`,
          ],
          extraInstructions: [
            String.raw`Voor welke positieve getallen \(x\) is \(\sqrt{x}>x\)? En voor welke positieve getallen is \(\sqrt{x}<x\)? Test met \(x=\frac{1}{4}\), \(x=1\), \(x=4\) en \(x=9\) en verklaar.`,
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Tussen welke gehele getallen?',
          prompt: String.raw`Tussen welke twee opeenvolgende gehele getallen ligt \(-\sqrt{40}\)?`,
          options: [
            String.raw`Tussen \(-7\) en \(-6\)`,
            String.raw`Tussen \(-6\) en \(-5\)`,
            String.raw`Tussen \(6\) en \(7\)`,
            String.raw`Tussen \(-49\) en \(-36\)`,
          ],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
