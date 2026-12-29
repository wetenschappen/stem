// Wiskunde 2e graad doorstroomfinaliteit · II-WisS''-d LPD K1 (eigenschappen van de cirkel).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe gebruik je eigenschappen van een cirkel om lengtes en hoeken te berekenen?',
  objectives: [
    { prefix: 'Ik kan het verband tussen middelpuntshoek en omtrekshoek ', verb: 'toepassen', suffix: ' om een ontbrekende hoek te berekenen.' },
    { prefix: 'Ik kan met de straal en het apothema ', verb: 'berekenen', suffix: ' hoe lang een koorde is.' },
    { prefix: 'Ik kan eigenschappen van een raaklijn ', verb: 'gebruiken', suffix: ' om een lengte te berekenen.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'middelpuntshoek-omtrekshoek',
              prompt: 'Wat is het verband tussen een middelpuntshoek en een omtrekshoek die op dezelfde boog staan?',
              answer: 'De omtrekshoek is de helft van de middelpuntshoek die op dezelfde boog staat: ∠ACB = ½ ∠AOB. Als de middelpuntshoek 80° is, is de omtrekshoek 40°.',
            },
            {
              id: 'raaklijn',
              prompt: 'Een raaklijn raakt een cirkel in punt A. Wat weet je over de hoek tussen de raaklijn en de straal OA? Waarom is een raaklijn geen snijlijn?',
              answer: 'De raaklijn staat loodrecht op de straal OA in het raakpunt: de hoek is 90°. Een raaklijn heeft precies één gemeenschappelijk punt met de cirkel, het raakpunt A. Een snijlijn heeft twee gemeenschappelijke punten met de cirkel.',
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Eigenschappen van de cirkel',
          slides: [
            {
              layout: 'title', title: 'Eigenschappen van de cirkel',
              subtitle: 'Middelpuntshoek en omtrekshoek, apothema en koorde, raaklijn en raaklijnstukken.',
            },
            {
              layout: 'predict', title: 'Hoe lang is de koorde?',
              question: 'Een cirkel heeft straal 5 cm. Een koorde ligt op 3 cm van het middelpunt. Hoe lang is de koorde?',
              revealText: 'De loodrechte vanuit O naar de koorde deelt de koorde in twee gelijke stukken. Met Pythagoras: halve koorde = √(5² − 3²) = √(25 − 9) = √16 = 4 cm. De volledige koorde is 2 × 4 = 8 cm.',
            },
            {
              layout: 'properties', title: 'Eigenschappen van de cirkel',
              properties: [
                { label: 'Drie punten', value: 'Door drie niet-collineaire punten gaat juist één cirkel. Het middelpunt is het snijpunt van de middelloodlijnen van de verbindingslijnstukken.' },
                { label: 'Apothema en koorde', value: 'Het apothema is de loodrechte afstand van het middelpunt O tot een koorde. Het deelt de koorde in twee gelijke stukken: r² = d² + (k/2)².' },
                { label: 'Middelpuntshoek en omtrekshoek', value: 'Een middelpuntshoek is twee keer zo groot als de omtrekshoek die op dezelfde boog staat: ∠AOB = 2 · ∠ACB.' },
                { label: 'Raaklijn', value: 'De raaklijn in A staat loodrecht op de straal OA.' },
                { label: 'Twee raaklijnen', value: 'De twee raaklijnstukken vanuit een punt P buiten de cirkel aan dezelfde cirkel zijn even lang.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: hoeken',
              steps: [
                { formula: String.raw`\(\angle AOB = 130^\circ\)`, annotation: 'De middelpuntshoek op boog AB.' },
                { formula: String.raw`\(\angle ACB = \frac{1}{2}\cdot\angle AOB\)`, annotation: 'De omtrekshoek op dezelfde boog is de helft.' },
                { formula: String.raw`\(\angle ACB = \frac{130^\circ}{2} = 65^\circ\)`, annotation: 'Dus 65°.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: koorde en apothema',
              steps: [
                { formula: String.raw`\(r^2 = d^2 + \left(\frac{k}{2}\right)^2\)`, annotation: 'Pythagoras in de halve driehoek met straal r, apothema d en halve koorde k/2.' },
                { formula: String.raw`\(5^2 = 3^2 + \left(\frac{k}{2}\right)^2\)`, annotation: 'Invullen: r = 5 cm en d = 3 cm.' },
                { formula: String.raw`\(\left(\frac{k}{2}\right)^2 = 25 - 9 = 16\)`, annotation: 'Dus is k/2 = 4 cm.' },
                { formula: String.raw`\(k = 2 \cdot 4 = 8\ \text{cm}\)`, annotation: 'De volledige koorde is 8 cm.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: raaklijnstuk',
              steps: [
                { formula: String.raw`\(OA \perp AP\)`, annotation: 'De raaklijn in A staat loodrecht op de straal OA.' },
                { formula: String.raw`\(OP^2 = OA^2 + AP^2\)`, annotation: 'Pythagoras in de rechthoekige driehoek OAP.' },
                { formula: String.raw`\(10^2 = 6^2 + AP^2\)`, annotation: 'Invullen: OP = 10 cm en OA = 6 cm.' },
                { formula: String.raw`\(AP = \sqrt{100 - 36} = \sqrt{64} = 8\ \text{cm}\)`, annotation: 'Het raaklijnstuk meet 8 cm.' },
              ],
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'Door drie niet-collineaire punten gaat juist één cirkel.',
                'Het apothema staat loodrecht op de koorde en deelt ze in twee gelijke stukken: r² = d² + (k/2)².',
                'Omtrekshoek = ½ · middelpuntshoek op dezelfde boog.',
                'Raaklijn ⊥ straal in het raakpunt.',
                'De twee raaklijnstukken vanuit één punt zijn even lang.',
              ],
              keyTakeaway: 'Zoek bij elke opgave de rechthoekige driehoek of de boog die bij beide hoeken hoort.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Bereken met de eigenschappen van de cirkel', heading: 'Bekijk de cirkel en bereken.',
          prompt: 'Reken eerst op papier. Typ daarna je antwoord of kies de juiste eigenschap en druk op Controleer.',
          lab: {
            type: 'geometry',
            tasks: [
              {
                id: 'middelpuntshoek-130',
                kind: 'number',
                prompt: 'De middelpuntshoek AOB meet 130°. Bereken de omtrekshoek ACB die op dezelfde boog AB staat. Typ alleen het getal in graden.',
                figure: {
                  type: 'circle',
                  points: [{ angle: 0, label: 'A' }, { angle: 130, label: 'B' }, { angle: 250, label: 'C' }],
                  segments: [['O', 'A'], ['O', 'B'], ['C', 'A'], ['C', 'B']],
                  angles: [
                    { vertex: 'O', from: 'A', to: 'B', label: '130°' },
                    { vertex: 'C', from: 'A', to: 'B', label: '?' },
                  ],
                  description: 'Cirkel met middelpunt O. De punten A en B liggen op de cirkel en de middelpuntshoek AOB meet 130°. Punt C ligt op de cirkel en vormt de omtrekshoek ACB.',
                },
                expected: '130 / 2',
                unit: '°',
                hint: 'De omtrekshoek is de helft van de middelpuntshoek die op dezelfde boog staat.',
                explanation: String.raw`\(\angle ACB = \frac{1}{2}\cdot\angle AOB = \frac{130^\circ}{2} = 65^\circ\).`,
              },
              {
                id: 'koorde-apothema',
                kind: 'number',
                prompt: 'Een cirkel heeft straal 5 cm. De afstand van het middelpunt O tot de koorde AB (het apothema) is 3 cm. Bereken de lengte van de koorde AB. Typ alleen het getal in cm.',
                figure: {
                  type: 'circle',
                  points: [{ angle: 126.87, label: 'A' }, { angle: 233.13, label: 'B' }],
                  segments: [['A', 'B'], ['O', 'A'], ['O', 'B']],
                  description: 'Cirkel met middelpunt O. De koorde AB is getekend, net als de stralen OA en OB. De straal is 5 cm en de afstand van O tot de koorde AB (het apothema) is 3 cm.',
                },
                expected: '2 * sqrt(5^2 - 3^2)',
                unit: 'cm',
                hint: String.raw`Het apothema staat loodrecht op de koorde en deelt ze in twee gelijke stukken. Gebruik Pythagoras: \(r^2 = d^2 + (\text{halve koorde})^2\).`,
                explanation: String.raw`De halve koorde is \(\sqrt{5^2 - 3^2} = \sqrt{25 - 9} = \sqrt{16} = 4\ \text{cm}\). De volledige koorde is \(2 \times 4 = 8\ \text{cm}\).`,
              },
              {
                id: 'raaklijn-eigenschap',
                kind: 'choice',
                prompt: 'Welke eigenschap geldt voor de raaklijn t in het punt A aan de cirkel?',
                figure: {
                  type: 'circle',
                  points: [{ angle: 0, label: 'A' }, { angle: 120, label: 'B' }],
                  segments: [['O', 'A']],
                  tangentAt: 'A',
                  description: 'Cirkel met middelpunt O en raakpunt A. De straal OA en de raaklijn t in A zijn getekend.',
                },
                choices: [
                  'De raaklijn t staat loodrecht op de straal OA.',
                  'De raaklijn t is evenwijdig met de straal OA.',
                  'De raaklijn t gaat door het middelpunt O.',
                  'De raaklijn t snijdt de cirkel in twee punten.',
                ],
                answerIndex: 0,
                hint: 'Vergelijk de richting van t met de richting van de straal OA.',
                explanation: String.raw`Een raaklijn raakt de cirkel in precies één punt: het raakpunt A. Daar staat de raaklijn loodrecht op de straal naar het raakpunt: \(t \perp OA\).`,
              },
              {
                id: 'twee-raaklijnen',
                kind: 'number',
                prompt: 'Vanuit een punt P buiten de cirkel vertrekken twee raaklijnen aan de cirkel met straal 6 cm. De afstand OP is 10 cm. Hoe lang is één raaklijnstuk van P tot het raakpunt? Typ alleen het getal in cm.',
                figure: {
                  type: 'circle',
                  points: [{ angle: 0, label: 'A' }, { angle: 120, label: 'B' }],
                  segments: [['O', 'A']],
                  tangentAt: 'A',
                  description: 'Cirkel met middelpunt O en raaklijn in A. Een punt P ligt op de raaklijn buiten de cirkel; |OP| = 10 cm en de straal is 6 cm.',
                },
                expected: 'sqrt(10^2 - 6^2)',
                unit: 'cm',
                hint: 'De raaklijn staat loodrecht op de straal. Je krijgt een rechthoekige driehoek met schuine zijde OP = 10 cm en rechthoekszijde OA = 6 cm.',
                explanation: String.raw`In de rechthoekige driehoek OAP is \(\angle OAP = 90^\circ\), \(OA = 6\ \text{cm}\) en \(OP = 10\ \text{cm}\). Pythagoras: \(AP^2 = 10^2 - 6^2 = 100 - 36 = 64\), dus \(AP = 8\ \text{cm}\). De twee raaklijnstukken vanuit P zijn even lang: elk 8 cm.`,
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Reken en redeneer op papier', heading: 'Werk in je schrift.',
          instructions: [
            'De middelpuntshoek op boog AB meet 80°. Hoe groot is de omtrekshoek die op boog AB staat?',
            'Een omtrekshoek meet 37°. Hoe groot is de middelpuntshoek die op dezelfde boog staat?',
            'Een ronde plaat heeft straal 13 cm. Een koorde ligt 5 cm van het middelpunt. Hoe lang is de koorde?',
            'Vanuit een punt P buiten een cirkel met straal 9 cm is OP = 15 cm. Hoe lang is een raaklijnstuk van P aan de cirkel?',
            'Door drie niet-collineaire punten A, B en C gaat precies één cirkel. Hoe vind je het middelpunt met passer en liniaal?',
            'Een leerling zegt: de raaklijn in A staat evenwijdig met de straal OA. Wat is fout? Verbeter.',
          ],
          extraInstructions: [
            'Twee raaklijnen vanuit P met r = 9 cm en OP = 15 cm vormen met O en de raakpunten A en B de vierhoek OAPB. Bereken de omtrek van OAPB.',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Bereken de koorde',
          prompt: 'Een cirkel heeft straal 10 cm. Een koorde ligt 6 cm van het middelpunt. Hoe lang is die koorde?',
          options: ['8 cm', '12 cm', '16 cm', '20 cm'],
          answerIndex: 2,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
