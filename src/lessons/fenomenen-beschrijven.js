// Wiskunde 1e graad A-stroom · I-Wis-a LPD 1 (Fenomenen beschrijven).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe beschrijf je een fenomeen uit het dagelijks leven met wiskunde?',
  objectives: [
    { prefix: 'Ik kan ', verb: 'wiskundige begrippen herkennen', suffix: ' in een verschijnsel uit de realiteit.' },
    { prefix: 'Ik kan een verschijnsel ', verb: 'weergeven', suffix: ' in een formule, tabel en berekening.' },
    { prefix: 'Ik kan een antwoord ', verb: 'formuleren', suffix: ' met de juiste eenheid en controle.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'weerbericht',
              prompt: 'Welke wiskundige begrippen herken je in een weerbericht? Noem er minstens drie en leg uit waar ze bij horen.',
              visualization: { type: 'arithmetic', expression: '-3 + 8' },
              answer: String.raw`In een weerbericht kom je onder meer deze wiskundige begrippen tegen: temperatuur in °C, ook negatieve getallen zoals \(-3\) °C; een stijging of daling, dat is optellen of aftrekken; een percentage zoals de kans op neerslag (procenten); een gemiddelde en een tabel of grafiek met de temperatuur per uur. De uitdrukking \(-3+8\) beschrijft een temperatuurstijging: van \(-3\) °C met 8 °C omhoog kom je op \(5\) °C.`,
            },
            {
              id: 'kwart-brood',
              prompt: 'Een brood kost € 2,40. Hoeveel kost een kwart brood? Leg je berekening uit.',
              answer: String.raw`Een kwart is \(\frac{1}{4}\) of 25 %. Je rekent \(2{,}40 : 4 = 0{,}60\), of \(2{,}40 \times \frac{1}{4} = 0{,}60\). Een kwart brood kost € 0,60.`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Van fenomeen naar formule en berekening',
          slides: [
            { layout: 'title', title: 'Fenomenen beschrijven', subtitle: 'Herken de wiskunde in wat je ziet.' },
            {
              layout: 'predict', title: 'Wat gebeurt er met de temperatuur?',
              question: 'Het is −4 °C om 8 u. De temperatuur stijgt elk uur met 2 °C. Wat is de temperatuur om 10 u?',
              revealText: 'Na 2 uur is de temperatuur 2 × 2 = 4 °C hoger: −4 + 4 = 0 °C. Om 10 u is het dus 0 °C.',
            },
            {
              layout: 'steps', title: 'Welke wiskundige begrippen zie je?',
              steps: [
                { text: 'Getallen en negatieve getallen: −4 °C ligt onder het vriespunt; 0 °C is het vriespunt.' },
                { text: 'Bewerkingen en verandering: stijgen is optellen, dalen is aftrekken.' },
                { text: 'Verhoudingen en procenten: een prijs per kg of een korting van 15 %.' },
                { text: 'Formules, tabellen en grafieken: hetzelfde verband in verschillende vormen.' },
                { text: 'Eenheden: °C, km, uur, kg, euro.' },
              ],
            },
            {
              layout: 'value-table', title: 'Temperatuur in een tabel',
              xLabel: 'tijd', yLabel: 'temperatuur (°C)',
              formula: 'T = −4 + 2 · t  (t in uren na 8 u)',
              rows: [
                { x: '8 u', y: '−4' },
                { x: '9 u', y: '−2' },
                { x: '10 u', y: '0', highlight: true },
                { x: '11 u', y: '2' },
                { x: '12 u', y: '4' },
              ],
              calculation: 'Bij 12 u is t = 4: T = −4 + 2 · 4 = 4 °C.',
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: de temperatuur om 12 u',
              steps: [
                { formula: String.raw`\(T(t) = -4 + 2t\)`, annotation: 'Formule: de starttemperatuur is −4 °C en elk uur komt er 2 °C bij.' },
                { formula: String.raw`\(T(4) = -4 + 2 \cdot 4\)`, annotation: 'Om 12 u is t = 4 uur na 8 u.' },
                { formula: String.raw`\(T(4) = -4 + 8 = 4\)`, annotation: 'Vermenigvuldig eerst: 2 · 4 = 8. Daarna: −4 + 8 = 4.' },
                { formula: String.raw`\(T(4) = 4\)`, annotation: 'Antwoordzin: om 12 u is de temperatuur 4 °C.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: korting in procenten',
              steps: [
                { formula: String.raw`\(15\% \text{ van } 80 = 0{,}15 \cdot 80 = 12\)`, annotation: 'Een jas van € 80 met 15 % korting: de korting is € 12.' },
                { formula: String.raw`\(80 - 12 = 68\)`, annotation: 'Trek de korting af van de oorspronkelijke prijs.' },
                { formula: String.raw`\(80 \cdot 0{,}85 = 68\)`, annotation: 'Controle: 100 % − 15 % = 85 %, dus 80 · 0,85 = 68.' },
                { formula: String.raw`\(68\)`, annotation: 'Antwoordzin: je betaalt € 68.' },
              ],
            },
            {
              layout: 'steps', title: 'Vijf stappen bij elk fenomeen',
              steps: [
                { text: '1. Lees het fenomeen en zoek de grootheden en eenheden.' },
                { text: '2. Kies het passende wiskundige begrip: getal, verhouding, procent of negatief getal.' },
                { text: '3. Schrijf een formule of maak een tabel.' },
                { text: '4. Bereken stap voor stap en controleer met een schatting.' },
                { text: '5. Schrijf een antwoordzin met de juiste eenheid.' },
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
          id: 'lab', kind: 'lab', title: 'Beschrijf het fenomeen en bereken', heading: 'Bereken eerst op papier.',
          prompt: 'Kies het passende wiskundige begrip, bereken stap voor stap en typ daarna je tussenresultaat. Een fout antwoord? Verbeter en controleer opnieuw.',
          lab: {
            type: 'arithmetic',
            problems: [
              {
                id: 'temperatuur',
                expression: '-3 + 8 - 12',
                steps: [
                  {
                    prompt: String.raw`Om 8 u is het \(-3\) °C. De temperatuur stijgt met \(8\) °C. Typ de nieuwe temperatuur.`,
                    expected: '-3 + 8',
                    hint: 'Ga vanaf −3 acht eenheden naar rechts op de getallenas.',
                    explanation: '−3 + 8 = 5. De temperatuur is nu 5 °C.',
                  },
                  {
                    prompt: String.raw`Daarna daalt de temperatuur met \(12\) °C. Typ de nieuwe temperatuur.`,
                    expected: '5 - 12',
                    hint: 'Ga vanaf 5 twaalf eenheden naar links: je komt onder 0.',
                    explanation: '5 − 12 = −7. De temperatuur is −7 °C.',
                  },
                ],
              },
              {
                id: 'aankoop',
                expression: '3 * 12.50 + 2 * 4.25',
                steps: [
                  {
                    prompt: 'Bereken de prijs van 3 bakjes tomaten aan € 12,50 per bakje.',
                    expected: '3 * 12.50',
                    hint: 'Vermenigvuldig het aantal met de prijs per bakje.',
                    explanation: '3 × 12,50 = 37,50. De tomaten kosten € 37,50.',
                  },
                  {
                    prompt: 'Bereken de prijs van 2 potten honing aan € 4,25 per pot.',
                    expected: '2 * 4.25',
                    hint: 'Vermenigvuldig het aantal met de prijs per pot.',
                    explanation: '2 × 4,25 = 8,50. De honing kost € 8,50.',
                  },
                  {
                    prompt: 'Bereken de totale prijs: tel beide bedragen op.',
                    expected: '3 * 12.50 + 2 * 4.25',
                    hint: 'Tel op: 37,50 + 8,50.',
                    explanation: '37,50 + 8,50 = 46. Je betaalt € 46.',
                  },
                ],
              },
              {
                id: 'snelheid',
                expression: '60 * (120 / 80)',
                steps: [
                  {
                    prompt: 'Een bus rijdt 120 km aan 80 km/u. Bereken de duur van de rit in uren: 120 : 80.',
                    expected: '120 / 80',
                    hint: 'Tijd = afstand : snelheid.',
                    explanation: '120 : 80 = 1,5. De rit duurt 1,5 uur.',
                  },
                  {
                    prompt: 'Een bestelwagen rijdt 1,5 uur aan 60 km/u. Bereken de afstand: 60 × 1,5.',
                    expected: '60 * 1.5',
                    hint: 'Afstand = snelheid × tijd.',
                    explanation: '60 × 1,5 = 90. De bestelwagen rijdt 90 km.',
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Beschrijf fenomenen', heading: 'Bereken en schrijf een antwoordzin.',
          instructions: [
            String.raw`Het is \(-6\) °C om 7 u. Om 13 u is het \(7\) °C. Hoeveel graden is de temperatuur gestegen? Welke bewerking gebruik je?`,
            String.raw`Je koopt 3,5 kg appelen aan € 2,40 per kg en betaalt met € 20. Hoeveel wisselgeld krijg je?`,
            String.raw`Een jas kost € 85. Je krijgt 20 % korting. Hoeveel betaal je? Schrijf je berekening op met de korting en een controle.`,
            String.raw`Een trein rijdt 180 km in 2,5 uur. Bereken de gemiddelde snelheid in km/u.`,
            String.raw`In een klas van 25 leerlingen komen er 15 met de fiets. Welk percentage van de klas komt met de fiets? Schrijf ook de breuk.`,
            String.raw`Foutenanalyse: een leerling schrijft: “Het was \(-2\) °C en het wordt 6 °C warmer, dus nu is het \(-8\) °C.” Wat gaat er fout? Verbeter de berekening en schrijf het juiste antwoord.`,
          ],
          extraInstructions: [
            String.raw`Een watertank bevat 180 L. Elk kwartier stroomt er 15 L water uit. Hoeveel liter zit er na 45 minuten nog in de tank? Na hoeveel tijd is de tank leeg? Maak een tabel.`,
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Bereken het saldo',
          prompt: 'Je bankrekening staat op −45 euro. Je stort 120 euro en betaalt daarna 30 euro met je kaart. Wat staat er nu op je rekening?',
          visualization: { type: 'arithmetic', expression: '-45 + 120 - 30' },
          options: ['€ 105', '€ 45', '€ 135', '€ 90'],
          answerIndex: 1,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
