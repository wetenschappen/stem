// Wiskunde 2e graad · II-WisS''-d LPD B4 (ligging van twee rechten).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
const figuurEvenwijdig = {
  range: { x: [-3, 4], y: [-4, 5] },
  points: [],
  lines: [
    { p: [0, 1], d: [1, 2], label: 'a' },
    { p: [0, -3], d: [1, 2], label: 'b' },
  ],
  description: 'Assenstelsel met de rechten a: y = 2x + 1 en b: y = 2x − 3.',
}
const figuurSamenvallend = {
  range: { x: [-1, 5], y: [-2, 5] },
  points: [],
  lines: [
    { p: [3, 0], d: [3, -2], label: 'c', labelAt: 0.28 },
    { p: [0, 2], d: [3, -2], label: 'd', labelAt: 0.72 },
  ],
  description: 'Assenstelsel met de rechten c: 2x + 3y = 6 en d: 4x + 6y = 12.',
}
const figuurLoodrecht = {
  range: { x: [-4, 4], y: [-3, 6] },
  points: [],
  lines: [
    { p: [0, 1], d: [1, 2], label: 'a' },
    { p: [0, 4], d: [2, -1], label: 'b' },
  ],
  description: 'Assenstelsel met de rechten a: y = 2x + 1 en b: y = −½x + 4.',
}
const figuurSnijpunt = {
  range: { x: [-3, 4], y: [-2, 6] },
  points: [],
  lines: [
    { p: [0, 2], d: [1, 1], label: 'f' },
    { p: [0, 5], d: [1, -2], label: 'g' },
  ],
  description: 'Assenstelsel met de rechten f: y = x + 2 en g: y = −2x + 5.',
}
const liggingKeuzes = ['Snijdend', 'Evenwijdig (verschillend)', 'Samenvallend', 'Loodrecht']

export const board = {
  subject: 'Wiskunde',
  title: 'Hoe bepaal je de ligging van twee rechten in het vlak?',
  objectives: [
    { prefix: 'Ik kan de onderlinge ligging van twee rechten ', verb: 'bepalen', suffix: ' als snijdend, evenwijdig of samenvallend.' },
    { prefix: 'Ik kan twee rechten ', verb: 'controleren', suffix: ' op loodrechte stand met richtingsvectoren, normaalvectoren of richtingscoëfficiënten.' },
    { prefix: 'Ik kan het snijpunt van twee snijdende rechten ', verb: 'berekenen', suffix: ' door het stelsel op te lossen.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'evenwijdig',
              prompt: 'Wanneer zijn twee rechten evenwijdig? En wanneer vallen ze samen?',
              answer: String.raw`Twee rechten zijn evenwijdig als ze dezelfde richting hebben: hun richtingsvectoren zijn veelvouden van elkaar (of hun richtingscoëfficiënten zijn gelijk). Ze zijn evenwijdig en verschillend als ze geen enkel punt gemeen hebben. Ze vallen samen als ze evenwijdig zijn én door hetzelfde punt gaan: dan hebben ze oneindig veel gemeenschappelijke punten.`,
            },
            {
              id: 'stelsel',
              prompt: 'Hoe los je het stelsel y = 2x + 1 en y = −x + 4 op? Wat stelt de oplossing voor?',
              answer: String.raw`Stel de twee uitdrukkingen gelijk: \(2x+1=-x+4\), dus \(3x=3\) en \(x=1\). Dan is \(y=2\cdot1+1=3\). De oplossing \((1; 3)\) is het snijpunt van beide rechten.`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Ligging van twee rechten',
          slides: [
            {
              layout: 'title', title: 'Ligging van twee rechten',
              subtitle: 'Snijdend, evenwijdig, samenvallend of loodrecht: de vergelijkingen verraden het meteen.',
            },
            {
              layout: 'predict', title: 'Hoeveel snijpunten?',
              question: 'Gegeven de rechten y = 2x + 1 en y = 2x − 3. Hoeveel snijpunten hebben deze rechten? Leg uit.',
              revealText: 'Geen enkel. Beide rechten hebben richtingscoëfficiënt 2: ze zijn evenwijdig. Omdat de y-snijpunten (1 en −3) verschillen, zijn het twee verschillende rechten die elkaar nooit snijden.',
            },
            {
              layout: 'definition', title: 'Onderlinge ligging van twee rechten',
              term: 'Onderlinge ligging',
              explanation: 'Twee rechten in het vlak kunnen elkaar snijden in één punt, evenwijdig zijn zonder gemeenschappelijk punt, of samenvallen (oneindig veel gemeenschappelijke punten). Loodrechte rechten zijn een bijzonder geval van snijdende rechten.',
              conditions: [
                'Evenwijdig (verschillend): richtingsvectoren zijn evenwijdig (gelijke richtingscoëfficiënt), maar de rechten hebben geen gemeenschappelijk punt.',
                'Samenvallend: de vergelijkingen stellen dezelfde rechte voor; één vergelijking is een veelvoud van de andere.',
                'Loodrecht: het inproduct van de richtingsvectoren is 0; bij y = a₁x + b₁ en y = a₂x + b₂ geldt a₁ · a₂ = −1.',
              ],
              examples: [
                { formula: 'y = 2x + 1 en y = −½x + 4', note: '2 · (−½) = −1: de rechten staan loodrecht op elkaar' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Snijpunt berekenen',
              steps: [
                { formula: String.raw`\(y=2x+1,\quad y=-x+4\)`, annotation: 'het stelsel van de twee rechten' },
                { formula: String.raw`\(2x+1=-x+4\)`, annotation: 'stel beide uitdrukkingen gelijk' },
                { formula: String.raw`\(3x=3\Rightarrow x=1\)`, annotation: 'los op naar x' },
                { formula: String.raw`\(y=2\cdot1+1=3\)`, annotation: 'vul x = 1 in: het snijpunt is (1; 3)' },
              ],
            },
            {
              layout: 'properties', title: 'Ligging afleiden uit de vergelijkingen',
              properties: [
                { label: 'y = 2x + 1 en y = 2x − 3', value: 'a₁ = a₂ = 2, b₁ ≠ b₂: evenwijdig (verschillend), geen snijpunt.' },
                { label: '2x + 3y = 6 en 4x + 6y = 12', value: 'de tweede vergelijking is 2 × de eerste: samenvallend, oneindig veel snijpunten.' },
                { label: 'y = 2x + 1 en y = −½x + 4', value: '2 · (−½) = −1: loodrecht; ze snijden elkaar.' },
                { label: '2x + y = 5 en x − y = 1', value: 'verschillende richting: snijdend in één punt.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Samenvallend controleren',
              steps: [
                { formula: String.raw`\(2x+3y=6\)`, annotation: 'eerste vergelijking' },
                { formula: String.raw`\(4x+6y=12\)`, annotation: 'tweede vergelijking' },
                { formula: String.raw`\(2\cdot(2x+3y)=2\cdot6\)`, annotation: 'vermenigvuldig de eerste vergelijking met 2' },
                { formula: String.raw`\(4x+6y=12\)`, annotation: 'dezelfde vergelijking: de rechten vallen samen' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Loodrecht controleren',
              steps: [
                { formula: String.raw`\(a_1=2\)`, annotation: 'richtingscoëfficiënt van y = 2x + 1' },
                { formula: String.raw`\(a_2=-\frac{1}{2}\)`, annotation: 'richtingscoëfficiënt van y = −½x + 4' },
                { formula: String.raw`\(a_1\cdot a_2=2\cdot\left(-\frac{1}{2}\right)=-1\)`, annotation: 'het product van de richtingscoëfficiënten is −1' },
                { formula: String.raw`\(a_1\cdot a_2=-1\)`, annotation: 'de rechten snijden elkaar onder een rechte hoek: ze zijn loodrecht.' },
              ],
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'Verschillende richtingen: de rechten zijn snijdend (één snijpunt).',
                'Gelijke richtingen en verschillende y-snijpunten: evenwijdig, geen snijpunt.',
                'Gelijke richtingen en gelijke y-snijpunten (of vergelijkingen die veelvouden zijn): samenvallend.',
                'Loodrecht: inproduct van de richtingsvectoren 0, of a₁ · a₂ = −1.',
              ],
              keyTakeaway: 'Vergelijk eerst de richtingen (of hellingen): verschillend geeft snijdend, gelijk geeft evenwijdig of samenvallend.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Bepaal de ligging', heading: 'Kijk eerst naar de vergelijkingen.',
          prompt: 'Bepaal de ligging of het snijpunt op papier, kies of typ je antwoord en druk op Controleer.',
          lab: {
            type: 'vector',
            tasks: [
              {
                id: 'evenwijdig', kind: 'choice',
                prompt: 'Wat is de onderlinge ligging van de rechten a: y = 2x + 1 en b: y = 2x − 3?',
                figure: figuurEvenwijdig,
                choices: liggingKeuzes,
                answerIndex: 1,
                hint: 'Vergelijk eerst de richtingscoëfficiënten en daarna de y-snijpunten.',
                explanation: 'Beide rechten hebben richtingscoëfficiënt 2: ze zijn evenwijdig. De y-snijpunten verschillen (1 en −3), dus ze vallen niet samen en hebben geen snijpunt.',
              },
              {
                id: 'samenvallend', kind: 'choice',
                prompt: 'Wat is de onderlinge ligging van de rechten c: 2x + 3y = 6 en d: 4x + 6y = 12?',
                figure: figuurSamenvallend,
                choices: liggingKeuzes,
                answerIndex: 2,
                hint: 'Vermenigvuldig de eerste vergelijking met 2 en vergelijk met de tweede.',
                explanation: '4x + 6y = 12 is precies 2 · (2x + 3y = 6). De twee vergelijkingen stellen dezelfde rechte voor: de rechten vallen samen en hebben oneindig veel gemeenschappelijke punten.',
              },
              {
                id: 'loodrecht', kind: 'choice',
                prompt: 'Wat is de onderlinge ligging van de rechten a: y = 2x + 1 en b: y = −½x + 4?',
                figure: figuurLoodrecht,
                choices: liggingKeuzes,
                answerIndex: 3,
                hint: 'Vermenigvuldig de twee richtingscoëfficiënten.',
                explanation: 'De richtingscoëfficiënten zijn 2 en −½, en 2 · (−½) = −1. De rechten snijden elkaar dus loodrecht.',
              },
              {
                id: 'snijpunt', kind: 'point',
                prompt: 'Lees het snijpunt P af van de rechten f: y = x + 2 en g: y = −2x + 5.',
                figure: figuurSnijpunt,
                expected: [1, 3],
                hint: 'Zoek het punt waar beide rechten elkaar kruisen en lees x en y af.',
                explanation: 'Gelijkstellen: x + 2 = −2x + 5 → 3x = 3 → x = 1; dan y = 1 + 2 = 3. Het snijpunt is P(1; 3).',
              },
              {
                id: 'richtingsvector', kind: 'components', direction: true,
                prompt: 'Bepaal een richtingsvector van de rechte f: y = x + 2.',
                figure: figuurSnijpunt,
                expected: [1, 1],
                hint: 'Schrijf f als x − y + 2 = 0 en gebruik (v, −u), of lees de richtingscoëfficiënt af.',
                explanation: 'Uit y = x + 2 volgt x − y + 2 = 0, dus (u, v) = (1, −1) en een richtingsvector is (v, −u) = (−1, −1). Dat is een veelvoud van (1, 1). Elk niet-nul veelvoud van (1, 1), zoals (2, 2), is juist.',
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Bepaal en bereken', heading: 'Werk in je schrift.',
          instructions: [
            'Bepaal de ligging van de rechten y = 3x − 2 en y = 3x + 5. Zijn ze loodrecht? Verklaar.',
            'Bepaal de ligging van de rechten 3x + 2y = 6 en 6x + 4y = 12. Hoeveel gemeenschappelijke punten hebben ze?',
            'Bepaal de ligging van de rechten y = −2x + 1 en y = ½x − 4. Zijn ze loodrecht? Bereken daarna hun snijpunt.',
            'Bereken het snijpunt van de rechten y = 2x − 1 en y = −x + 5.',
            'Bereken het snijpunt van de rechten 2x + y = 7 en x − y = 2.',
            'Twee taxi’s: Taxi Sneltaxi rekent y = 2x + 5 (in euro, x is het aantal km) en Taxi Voordelig rekent y = 1,5x + 8. Voor welke afstand kosten ze evenveel? Wat betekent de ligging van de rechten vóór en na dat punt?',
          ],
          extraInstructions: [
            'Bepaal voor welke waarde van k de rechten y = kx + 2 en y = −3x + 5 loodrecht op elkaar staan. Bereken daarna hun snijpunt exact.',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Bepaal de ligging',
          prompt: String.raw`Wat is de onderlinge ligging van de rechten \(f(x)=4x-1\) en \(g(x)=-\frac{1}{4}x+3\)?`,
          visualization: {
            type: 'linear-system',
            first: { a: 4, b: -1 },
            second: { a: -0.25, b: 3 },
            domain: [-2, 4],
            range: [-2, 4],
            description: 'Grafiek van f(x) = 4x − 1 en g(x) = −0,25x + 3.',
          },
          options: [
            'Evenwijdig (verschillend)',
            'Samenvallend',
            'Snijdend, maar niet loodrecht',
            'Loodrecht',
          ],
          answerIndex: 3,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
