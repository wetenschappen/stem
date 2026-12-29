// Wiskunde 3e jaar · II-WisS''-d LPD 10 (stelling van Pythagoras).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe gebruik je de stelling van Pythagoras in het vlak en in de ruimte?',
  objectives: [
    { prefix: 'Ik kan de stelling van Pythagoras ', verb: 'toepassen', suffix: ' om de schuine zijde van een rechthoekige driehoek te berekenen.' },
    { prefix: 'Ik kan een rechthoekszijde ', verb: 'berekenen', suffix: ' en met de omgekeerde stelling controleren of een driehoek rechthoekig is.' },
    { prefix: 'Ik kan de afstand tussen twee punten en de ', verb: 'ruimtediagonaal', suffix: ' van een balk berekenen.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'kwadraten',
              prompt: 'Bereken 6² + 8². En welk getal heeft als kwadraat dezelfde uitkomst?',
              visualization: { type: 'arithmetic', expression: '6^2 + 8^2' },
              answer: String.raw`\(6^2 + 8^2 = 36 + 64 = 100\). Omdat \(10^2 = 100\), is 10 het getal met dezelfde uitkomst: de schuine zijde van een rechthoekige driehoek met rechthoekszijden 6 cm en 8 cm is 10 cm.`,
            },
            {
              id: 'oppervlakte-vierkant',
              prompt: 'Wat is de oppervlakte van een vierkant met zijde 5 cm? En met zijde 12 cm? Leg het verband met het kwadraat.',
              answer: String.raw`De oppervlakte van een vierkant met zijde \(s\) is \(s^2\): \(5^2=25\) cm² en \(12^2=144\) cm². Het kwadraat in de stelling van Pythagoras stelt precies zo’n vierkant op een zijde voor.`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'De stelling van Pythagoras',
          slides: [
            {
              layout: 'title', title: 'De stelling van Pythagoras',
              subtitle: 'De som van de kwadraten van de rechthoekszijden is het kwadraat van de schuine zijde.',
            },
            {
              layout: 'predict', title: 'Hoe lang is de schuine zijde?',
              question: 'Een rechthoekige driehoek heeft rechthoekszijden 6 cm en 8 cm. Is de schuine zijde langer of korter dan 10 cm?',
              revealText: 'Precies 10 cm: 6² + 8² = 36 + 64 = 100 en √100 = 10. De schuine zijde is de langste zijde.',
            },
            {
              layout: 'definition', title: 'De stelling van Pythagoras',
              term: 'Stelling van Pythagoras',
              formula: 'a² + b² = c²',
              explanation: 'In een rechthoekige driehoek is de som van de kwadraten van de rechthoekszijden gelijk aan het kwadraat van de schuine zijde.',
              conditions: [
                'De driehoek heeft een rechte hoek van 90°.',
                'a en b zijn de rechthoekszijden: ze liggen aan de rechte hoek.',
                'c is de schuine zijde: ze ligt tegenover de rechte hoek en is altijd de langste zijde.',
              ],
              examples: [
                { formula: '3² + 4² = 9 + 16 = 25 = 5²', note: 'de schuine zijde is 5' },
              ],
            },
            {
              layout: 'equation-solver', title: 'De schuine zijde berekenen',
              steps: [
                { formula: String.raw`\(c^2 = 9^2 + 12^2\)`, annotation: 'De onbekende is de schuine zijde: kwadraten optellen.' },
                { formula: String.raw`\(c^2 = 81 + 144 = 225\)`, annotation: 'Reken de kwadraten eerst uit.' },
                { formula: String.raw`\(c = \sqrt{225} = 15\)`, annotation: 'Neem de positieve vierkantswortel: een lengte is positief.' },
                { formula: String.raw`\(15^2 = 225 = 9^2 + 12^2\)`, annotation: 'Controle: de schuine zijde is 15 cm.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Een rechthoekszijde berekenen',
              steps: [
                { formula: String.raw`\(13^2 = 5^2 + b^2\)`, annotation: 'De schuine zijde 13 ligt tegenover de rechte hoek; één rechthoekszijde is 5.' },
                { formula: String.raw`\(b^2 = 13^2 - 5^2 = 169 - 25 = 144\)`, annotation: 'Onbekende is een rechthoekszijde: aftrekken.' },
                { formula: String.raw`\(b = \sqrt{144} = 12\)`, annotation: 'De andere rechthoekszijde is 12 cm.' },
                { formula: String.raw`\(12^2 + 5^2 = 144 + 25 = 169 = 13^2\)`, annotation: 'Controle met de stelling.' },
              ],
            },
            {
              layout: 'steps', title: 'Schuine zijde of rechthoekszijde?',
              steps: [
                { text: 'Zoek eerst de rechte hoek. De zijden die eraan liggen zijn de rechthoekszijden; de zijde ertegenover is de schuine zijde (de langste).' },
                { text: 'Onbekende is de schuine zijde: optellen, c² = a² + b².' },
                { text: 'Onbekende is een rechthoekszijde: aftrekken, b² = c² − a².' },
                { text: 'Schrijf altijd de eenheid bij een lengte (cm, m, …) en controleer dat de schuine zijde de langste zijde is.' },
              ],
            },
            {
              layout: 'steps', title: 'De omgekeerde stelling van Pythagoras',
              steps: [
                { text: 'Omgekeerde stelling: als in een driehoek het kwadraat van de langste zijde gelijk is aan de som van de kwadraten van de twee andere zijden, dan is de driehoek rechthoekig.' },
                { text: 'Voorbeeld: zijden 6, 8 en 10. De langste zijde is 10 en 10² = 100.' },
                { text: '6² + 8² = 36 + 64 = 100. Omdat 100 = 100 is de driehoek rechthoekig.' },
                { text: 'De rechte hoek ligt tegenover de langste zijde (de zijde van 10).' },
              ],
            },
            {
              layout: 'definition', title: 'Afstand en ruimtediagonaal',
              term: 'Afstand tussen twee punten en ruimtediagonaal van een balk',
              explanation: 'Je past de stelling van Pythagoras twee keer toe: eerst in het vlak, dan in de ruimte.',
              conditions: [
                'Afstand tussen P(x₁; y₁) en Q(x₂; y₂): d = √((x₂ − x₁)² + (y₂ − y₁)²).',
                'Balk met lengte l, breedte b en hoogte h: d = √(l² + b² + h²).',
                'Eerst de vloerdiagonaal √(l² + b²), daarna de ruimtediagonaal √(vloerdiagonaal² + h²).',
              ],
              examples: [
                { formula: 'P(0; 0) en Q(6; 8)', note: 'd = √(6² + 8²) = √100 = 10' },
                { formula: 'balk 6 × 8 × 24', note: 'vloer = √(36 + 64) = 10; ruimte = √(10² + 24²) = √676 = 26' },
              ],
            },
            {
              layout: 'predict', title: 'Is deze driehoek rechthoekig?',
              question: 'Een driehoek heeft zijden 5 cm, 12 cm en 13 cm. Is hij rechthoekig?',
              revealText: 'Ja: 5² + 12² = 25 + 144 = 169 = 13². De rechte hoek ligt tegenover de zijde van 13 cm.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Bereken met Pythagoras',
          heading: 'Bereken eerst op papier.',
          prompt: String.raw`Bereken eerst op papier. Typ daarna de uitkomst. De controle vergelijkt de exacte waarde: gebruik de eenheid niet in het invoerveld, enkel het getal.`,
          lab: {
            type: 'arithmetic',
            problems: [
              {
                id: 'schuine-zijde',
                expression: 'sqrt(3^2 + 4^2)',
                steps: [
                  {
                    prompt: 'Een rechthoekige driehoek heeft rechthoekszijden 3 cm en 4 cm. Bereken eerst c² = 3² + 4².',
                    expected: '3^2 + 4^2',
                    hint: 'Vul de rechthoekszijden in: c² = a² + b².',
                    explanation: 'c² = 3² + 4² = 9 + 16 = 25.',
                  },
                  {
                    prompt: 'Bereken nu de schuine zijde c.',
                    expected: 'sqrt(3^2 + 4^2)',
                    hint: 'c is positief: c = √(c²) = √25.',
                    explanation: 'c = √25 = 5 cm.',
                  },
                ],
              },
              {
                id: 'rechthoekszijde',
                expression: 'sqrt(13^2 - 5^2)',
                steps: [
                  {
                    prompt: 'Een rechthoekige driehoek heeft schuine zijde 13 cm en één rechthoekszijde van 5 cm. Bereken eerst b² = 13² − 5².',
                    expected: '13^2 - 5^2',
                    hint: 'De onbekende is een rechthoekszijde: trek de kwadraten af.',
                    explanation: 'b² = 169 − 25 = 144.',
                  },
                  {
                    prompt: 'Bereken nu de andere rechthoekszijde b.',
                    expected: 'sqrt(13^2 - 5^2)',
                    hint: 'b = √144.',
                    explanation: 'b = 12 cm. Controle: 5² + 12² = 25 + 144 = 169 = 13².',
                  },
                ],
              },
              {
                id: 'afstand-punten',
                expression: 'sqrt((4 - 1)^2 + (6 - 2)^2)',
                steps: [
                  {
                    prompt: 'Bereken de afstand tussen P(1; 2) en Q(4; 6). Bereken eerst (4 − 1)².',
                    expected: '(4 - 1)^2',
                    hint: 'Dat is het kwadraat van het verschil in x-coördinaten.',
                    explanation: '(4 − 1)² = 3² = 9.',
                  },
                  {
                    prompt: 'Bereken nu de afstand d = √((4 − 1)² + (6 − 2)²).',
                    expected: 'sqrt((4 - 1)^2 + (6 - 2)^2)',
                    hint: '(6 − 2)² = 4² = 16.',
                    explanation: 'd = √(9 + 16) = √25 = 5.',
                  },
                ],
              },
              {
                id: 'balk',
                expression: 'sqrt(3^2 + 4^2 + 12^2)',
                steps: [
                  {
                    prompt: 'Een balk meet 3 cm × 4 cm × 12 cm. Bereken eerst de vloerdiagonaal: √(3² + 4²).',
                    expected: 'sqrt(3^2 + 4^2)',
                    hint: 'De lengte en de breedte zijn de rechthoekszijden van de vloer.',
                    explanation: '√(9 + 16) = √25 = 5 cm.',
                  },
                  {
                    prompt: 'Bereken nu de ruimtediagonaal: √(vloerdiagonaal² + 12²).',
                    expected: 'sqrt(3^2 + 4^2 + 12^2)',
                    hint: 'De vloerdiagonaal is 5 cm: vul in √(5² + 12²).',
                    explanation: '√(25 + 144) = √169 = 13 cm.',
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Bereken en controleer',
          heading: 'Werk in je schrift.',
          instructions: [
            'Een rechthoekige driehoek heeft rechthoekszijden 6 cm en 8 cm. Bereken de schuine zijde.',
            'Een rechthoekige driehoek heeft schuine zijde 17 cm en één rechthoekszijde van 8 cm. Bereken de andere rechthoekszijde.',
            'Bereken de afstand tussen A(−2; 1) en B(4; 9).',
            'Is een driehoek met zijden 9 cm, 12 cm en 15 cm rechthoekig? Controleer met de omgekeerde stelling en zeg tegenover welke zijde de rechte hoek ligt.',
            'Een balkvormige kartonnen doos meet 6 cm × 8 cm × 24 cm. Een lint loopt van een onderhoek naar de overliggende bovenhoek, dus langs de ruimtediagonaal. Bereken eerst de vloerdiagonaal en daarna de lengte van het lint.',
            'Een leerling berekent de andere rechthoekszijde van een rechthoekige driehoek met schuine zijde 10 cm en rechthoekszijde 6 cm als b² = 10² + 6² = 136, dus b ≈ 11,66. Wat gaat fout? Verbeter de berekening en geef de lengte met eenheid.',
          ],
          extraInstructions: [
            'Een ladder van 2,5 m staat tegen een muur. De voet van de ladder staat 0,7 m van de muur. Hoe hoog reikt de ladder tegen de muur? Reken stap voor stap en geef de uitkomst met eenheid.',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Bereken de diagonaal',
          prompt: 'Een rechthoek is 15 cm lang en 8 cm breed. Hoe lang is de diagonaal van de rechthoek?',
          options: [String.raw`\(23\) cm`, String.raw`\(\sqrt{161}\) cm`, String.raw`\(17\) cm`, String.raw`\(289\) cm`],
          answerIndex: 2,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
