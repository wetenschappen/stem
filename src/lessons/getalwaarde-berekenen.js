// Wiskunde 2e jaar · I-Wis-a LPD 30 (getalwaarde van een uitdrukking).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe bereken je de getalwaarde van een uitdrukking?',
  objectives: [
    { prefix: 'Ik kan ', verb: 'een getal invullen', suffix: ' voor een letter, met haakjes rond negatieve getallen.' },
    { prefix: 'Ik kan de getalwaarde ', verb: 'berekenen', suffix: ' met de juiste volgorde van bewerkingen.' },
    { prefix: 'Ik kan een formule met de getalwaarde ', verb: 'gebruiken', suffix: ' om een oppervlakte of een volume te berekenen.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Reken met wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'volgorde',
              prompt: String.raw`Bereken \(2+3\cdot 4\). Welke bewerking doe je eerst en waarom?`,
              visualization: { type: 'arithmetic', expression: '2 + 3 * 4' },
              answer: String.raw`De uitkomst is \(14\). Je doet eerst de vermenigvuldiging: \(3\cdot 4=12\). Daarna tel je op: \(2+12=14\). Vermenigvuldigen gaat voor optellen.`,
            },
            {
              id: 'haakjes',
              prompt: String.raw`Bereken \((-3)^2\) en \(-3^2\). Zijn de uitkomsten gelijk? Leg uit.`,
              answer: String.raw`\((-3)^2=(-3)\cdot(-3)=9\), want de haakjes horen bij het grondtal. Bij \(-3^2\) hoort het minteken niet bij het kwadraat: \(-3^2=-(3\cdot 3)=-9\). De uitkomsten zijn dus niet gelijk.`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Vervang de letters door getallen',
          slides: [
            {
              layout: 'title', title: 'Getalwaarde van een uitdrukking',
              subtitle: 'Vervang elke letter door haar getal en reken in de juiste volgorde.',
            },
            {
              layout: 'predict', title: 'Eerst haakjes rond een negatief getal',
              question: 'Wat is de getalwaarde van 3x + 1 voor x = −2?',
              revealText: '3x + 1 voor x = −2 wordt 3 · (−2) + 1 = −6 + 1 = −5. Schrijf rond een negatief getal altijd haakjes: 3 · (−2), niet 3 · −2.',
            },
            {
              layout: 'steps', title: 'Zo bereken je een getalwaarde',
              steps: [
                { text: 'Schrijf de uitdrukking opnieuw met haakjes rond elk negatief getal: 3x² − 2x + 1 voor x = −2 wordt 3 · (−2)² − 2 · (−2) + 1.' },
                { text: 'Reken eerst alle machten uit: (−2)² = (−2) · (−2) = 4.' },
                { text: 'Reken daarna de vermenigvuldigingen uit: 3 · 4 = 12 en −2 · (−2) = +4.' },
                { text: 'Reken ten slotte op van links naar rechts: 12 + 4 + 1 = 17.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: 3x² − 2x + 1 voor x = −2',
              steps: [
                { formula: String.raw`\(3x^2-2x+1\)`, annotation: 'De uitdrukking met de letter x.' },
                { formula: String.raw`\(3\cdot(-2)^2-2\cdot(-2)+1\)`, annotation: 'Vervang x door (−2), met haakjes.' },
                { formula: String.raw`\(3\cdot 4+4+1\)`, annotation: '(−2)² = 4 en −2 · (−2) = +4.' },
                { formula: String.raw`\(12+4+1=17\)`, annotation: 'De getalwaarde is 17.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: 2a + 3b voor a = 4 en b = −5',
              steps: [
                { formula: String.raw`\(2a+3b\)`, annotation: 'Vervang a door 4 en b door (−5).' },
                { formula: String.raw`\(2\cdot 4+3\cdot(-5)\)`, annotation: 'Zet haakjes rond −5.' },
                { formula: String.raw`\(8+(-15)\)`, annotation: 'Bereken de vermenigvuldigingen.' },
                { formula: String.raw`\(8-15=-7\)`, annotation: 'De getalwaarde is −7.' },
              ],
            },
            {
              layout: 'steps', title: 'Formules uit de context',
              steps: [
                { text: 'Oppervlakte van een rechthoek: O = l · b. Voor l = 7 en b = 3,5 is O = 7 · 3,5 = 24,5. De oppervlakte is 24,5 cm².' },
                { text: 'Volume van een balk: V = l · b · h. Voor l = 4, b = 2,5 en h = 3 is V = 4 · 2,5 · 3 = 30. Het volume is 30 cm³.' },
                { text: 'Controleer altijd de eenheid: een oppervlakte in cm², een volume in cm³.' },
              ],
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'Vervang elke letter door haar getal en zet haakjes rond negatieve getallen.',
                'Reken eerst de machten uit, daarna de vermenigvuldigingen en delingen, en ten slotte optellen en aftrekken.',
                'Een formule uit een context: schrijf de eenheid bij je antwoord.',
              ],
              keyTakeaway: 'Vervangen, rekenen in de juiste volgorde en controleren.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Bereken de getalwaarde',
          heading: 'Vervang eerst op papier, reken dan in de juiste volgorde.',
          prompt: String.raw`Typ na elke stap de uitkomst. Rond een negatief getal in je berekening altijd tussen haakjes. De controle vergelijkt de exacte waarde.`,
          lab: {
            type: 'arithmetic',
            problems: [
              {
                id: 'kwadratische-uitdrukking',
                expression: '3 * (-2)^2 - 2 * (-2) + 1',
                steps: [
                  {
                    prompt: String.raw`Bereken eerst de macht: \((-2)^2\).`,
                    expected: '(-2)^2',
                    hint: String.raw`\((-2)^2=(-2)\cdot(-2)\). Vermenigvuldig twee negatieve getallen.`,
                    explanation: String.raw`\((-2)^2=(-2)\cdot(-2)=4\).`,
                  },
                  {
                    prompt: String.raw`Bereken nu \(3\cdot 4\).`,
                    expected: '3 * 4',
                    hint: String.raw`Vervang \((-2)^2\) door 4 en vermenigvuldig met 3.`,
                    explanation: String.raw`\(3\cdot 4=12\).`,
                  },
                  {
                    prompt: String.raw`Bereken de volledige uitdrukking: \(3\cdot 4-2\cdot(-2)+1\).`,
                    expected: '3 * 4 - 2 * (-2) + 1',
                    hint: String.raw`\(-2\cdot(-2)=+4\). Reken daarna op van links naar rechts: \(12+4+1\).`,
                    explanation: String.raw`\(3\cdot 4-2\cdot(-2)+1=12+4+1=17\).`,
                  },
                ],
              },
              {
                id: 'twee-letters',
                expression: '2 * 4 + 3 * (-5)',
                steps: [
                  {
                    prompt: String.raw`Bereken \(2\cdot 4\).`,
                    expected: '2 * 4',
                    hint: 'Vervang a door 4.',
                    explanation: String.raw`\(2\cdot 4=8\).`,
                  },
                  {
                    prompt: String.raw`Bereken \(3\cdot(-5)\).`,
                    expected: '3 * (-5)',
                    hint: 'Positief maal negatief is negatief.',
                    explanation: String.raw`\(3\cdot(-5)=-15\).`,
                  },
                  {
                    prompt: String.raw`Bereken \(2\cdot 4+3\cdot(-5)\).`,
                    expected: '2 * 4 + 3 * (-5)',
                    hint: String.raw`Tel \(8\) en \((-15)\) op: \(8+(-15)=8-15\).`,
                    explanation: String.raw`\(2\cdot 4+3\cdot(-5)=8+(-15)=-7\).`,
                  },
                ],
              },
              {
                id: 'oppervlakte-rechthoek',
                expression: '7 * 3,5',
                steps: [
                  {
                    prompt: String.raw`Vervang \(l=7\) en \(b=3{,}5\) in \(O=l\cdot b\) en bereken. Typ de uitkomst in cm² zonder eenheid.`,
                    expected: '7 * 3,5',
                    hint: String.raw`\(7\cdot 3=21\) en \(7\cdot 0{,}5=3{,}5\); tel op: \(21+3{,}5\).`,
                    explanation: String.raw`\(O=7\cdot 3{,}5=24{,}5\). De oppervlakte is \(24{,}5\ \text{cm}^2\).`,
                  },
                ],
              },
              {
                id: 'twee-manieren',
                expression: '3^2 + 2 * 3 + 1',
                steps: [
                  {
                    prompt: String.raw`Bereken \(x^2+2x+1\) voor \(x=3\).`,
                    expected: '3^2 + 2 * 3 + 1',
                    hint: String.raw`Vervang x door 3: \(3^2+2\cdot 3+1\).`,
                    explanation: String.raw`\(3^2+2\cdot 3+1=9+6+1=16\).`,
                  },
                  {
                    prompt: String.raw`Bereken \((x+1)^2\) voor \(x=3\).`,
                    expected: '(3 + 1)^2',
                    hint: String.raw`Vervang x door 3: \((3+1)^2\).`,
                    explanation: String.raw`\((3+1)^2=4^2=16\). Beide uitdrukkingen geven 16 voor \(x=3\).`,
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Bereken de getalwaarde',
          heading: 'Werk in je schrift. Schrijf altijd de vervanging op met haakjes rond negatieve getallen.',
          instructions: [
            String.raw`Bereken de getalwaarde van \(4x-7\) voor \(x=5\) en voor \(x=-2\).`,
            String.raw`Bereken de getalwaarde van \(x^2-3x\) voor \(x=-4\). Let op de haakjes rond het negatieve getal.`,
            String.raw`Bereken de getalwaarde van \(2a+3b\) voor \(a=-4\) en \(b=3\).`,
            String.raw`De inhoud van een balk is \(V=l\cdot b\cdot h\). Een balk heeft \(l=4\ \text{cm}\), \(b=2{,}5\ \text{cm}\) en \(h=3\ \text{cm}\). Bereken het volume en geef de eenheid.`,
            String.raw`Foutenanalyse: een leerling berekent \(3x^2\) voor \(x=-2\) als \(3\cdot(-2)^2=3\cdot(-4)=-12\). Waar zit de fout? Verbeter de berekening en schrijf de juiste getalwaarde.`,
            String.raw`Bereken \((a+b)^2\) voor \(a=3\) en \(b=-5\). Bereken ook \(a^2+b^2\) voor dezelfde getallen. Zijn de uitkomsten gelijk? Leg uit.`,
          ],
          extraInstructions: [
            String.raw`Een vierkant heeft zijde \(s\) in cm. De oppervlakte is \(s^2\) en de omtrek is \(4s\). Bereken beide voor \(s=2{,}5\) en voor \(s=4\). Leg uit waarom de oppervlakte sneller toeneemt dan de omtrek.`,
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Bereken de getalwaarde',
          prompt: String.raw`Bereken de getalwaarde van \(2x^2+3x-1\) voor \(x=-3\).`,
          visualization: { type: 'arithmetic', expression: '2 * (-3)^2 + 3 * (-3) - 1' },
          options: [String.raw`\(8\)`, String.raw`\(26\)`, String.raw`\(-28\)`, String.raw`\(10\)`],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
