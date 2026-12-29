// Wiskunde 1e jaar · geïnspireerd op Nando 1 M2 (meetkundige objecten in het vlak: hoeken).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
const given = (from, to, label) => ({ from, to, label })
const asked = (from, to) => ({ from, to, label: '?', unknown: true })

const recallRays = [0, 48, 180, 228]
const straightRays = [0, 117, 180]
const rightRays = [0, 35, 90]
const exitRays = [0, 126, 180, 306]

export const board = {
  subject: 'Wiskunde',
  title: 'Hoe bereken je een onbekende hoek bij snijdende rechten?',
  objectives: [
    { prefix: 'Ik kan hoeken ', verb: 'herkennen', suffix: ' als scherp, recht, stomp of gestrekt.' },
    { prefix: 'Ik kan een onbekende hoek ', verb: 'berekenen', suffix: ' met overstaande hoeken en nevenhoeken.' },
    { prefix: 'Ik kan mijn antwoord ', verb: 'controleren', suffix: ' met de som van de hoeken: 90°, 180° of 360°.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'soorten',
              prompt: 'Hoeveel graden meet een gestrekte hoek? En een volle hoek? Leg uit.',
              answer: String.raw`Een gestrekte hoek meet \(180^\circ\): dat is een halve draai, zoals langs een rechte lijn. Een volle hoek meet \(360^\circ\): één volledige draai rond één punt.`,
            },
            {
              id: 'rondom',
              prompt: 'De vier hoeken rond het snijpunt vormen samen een volle hoek. Hoek 1 meet 48°. Hoeveel graden moeten de drie andere hoeken samen meten?',
              visualization: {
                type: 'angle-figure', rays: recallRays,
                arcs: [given(0, 1, '1 = 48°'), given(1, 2, '2'), given(2, 3, '3'), given(3, 0, '4')],
                description: 'Twee rechten snijden elkaar. Rond het snijpunt zijn vier hoeken genummerd van 1 tot 4. Hoek 1 meet 48°.',
              },
              answer: String.raw`Samen rond het snijpunt is het een volle hoek van \(360^\circ\). De drie andere hoeken meten samen \(360^\circ - 48^\circ = 312^\circ\).`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Overstaande hoeken en nevenhoeken',
          slides: [
            {
              layout: 'title', title: 'Hoeken bij snijdende rechten',
              subtitle: 'Overstaande hoeken zijn even groot. Nevenhoeken zijn samen 180°. Complementaire hoeken zijn samen 90°.',
            },
            {
              layout: 'predict', title: 'Wat weet je over de hoek ertegenover?',
              question: 'Twee rechten snijden elkaar. Eén hoek meet 48°. Hoe groot is de overstaande hoek? En de aanliggende hoek?',
              revealText: 'De overstaande hoek is ook 48°: overstaande hoeken zijn even groot. De aanliggende hoek vormt met 48° een gestrekte hoek: 180° − 48° = 132°.',
            },
            {
              layout: 'angle-figure', title: 'Overstaande hoeken zijn even groot',
              figure: {
                rays: recallRays,
                arcs: [given(0, 1, '1 = 48°'), given(1, 2, '2 = 132°'), given(2, 3, '3 = 48°'), given(3, 0, '4 = 132°')],
                description: 'Twee rechten snijden elkaar. Hoek 1 meet 48°, hoek 2 meet 132°, hoek 3 meet 48° en hoek 4 meet 132°.',
              },
              caption: String.raw`Hoek 1 en hoek 3 zijn overstaande hoeken: beide \(48^\circ\). Hoek 2 en hoek 4 zijn ook overstaand: beide \(132^\circ\). Samen rond het snijpunt: \(48^\circ + 132^\circ + 48^\circ + 132^\circ = 360^\circ\).`,
            },
            {
              layout: 'angle-figure', title: 'Nevenhoeken vormen samen een gestrekte hoek',
              figure: {
                rays: straightRays,
                arcs: [given(0, 1, '117°'), given(1, 2, '63°')],
                description: 'Een gestrekte hoek van 180° is door een halfrechte verdeeld in twee hoeken: 117° en 63°.',
              },
              caption: String.raw`De halfrechte verdeelt een gestrekte hoek van \(180^\circ\) in twee nevenhoeken: \(117^\circ + 63^\circ = 180^\circ\).`,
            },
            {
              layout: 'angle-figure', title: 'Complementaire hoeken: samen 90°',
              figure: {
                rays: rightRays,
                arcs: [given(0, 1, '35°'), given(1, 2, '55°'), { from: 0, to: 2, label: '', square: true }],
                description: 'Een rechte hoek van 90° is door een halfrechte verdeeld in twee hoeken: 35° en 55°. Een rechtehoekteken duidt de hoek van 90° aan.',
              },
              caption: String.raw`De halfrechte verdeelt een rechte hoek van \(90^\circ\) in twee complementaire hoeken: \(35^\circ + 55^\circ = 90^\circ\).`,
            },
            {
              layout: 'equation-solver', title: 'Zo bereken je een onbekende hoek',
              steps: [
                { formula: String.raw`\(48^\circ + \alpha = 180^\circ\)`, annotation: String.raw`\(\alpha\) en \(48^\circ\) zijn nevenhoeken: samen een gestrekte hoek.` },
                { formula: String.raw`\(\alpha = 180^\circ - 48^\circ = 132^\circ\)`, annotation: String.raw`Trek de gekende hoek af van \(180^\circ\).` },
                { formula: String.raw`\(\beta = 48^\circ\)`, annotation: 'Overstaande hoeken zijn even groot.' },
                { formula: String.raw`\(48^\circ + 132^\circ + 48^\circ + 132^\circ = 360^\circ\)`, annotation: 'Controle: samen rond het snijpunt krijg je een volle hoek.' },
              ],
            },
            {
              layout: 'steps', title: 'Namen en sommen om te onthouden',
              steps: [
                { text: 'Overstaande hoeken: de benen liggen in elkaars verlengde. Overstaande hoeken zijn even groot.' },
                { text: 'Nevenhoeken: twee aanliggende hoeken die samen een gestrekte hoek vormen. Hun som is 180°.' },
                { text: 'Complementaire hoeken: hun som is 90°. Supplementaire hoeken: hun som is 180°.' },
                { text: 'Soorten hoeken: nulhoek (0°), scherpe hoek (tussen 0° en 90°), rechte hoek (90°), stompe hoek (tussen 90° en 180°), gestrekte hoek (180°) en volle hoek (360°).' },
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
          id: 'lab', kind: 'lab', title: 'Bereken de ontbrekende hoek',
          heading: 'Bereken eerst op papier.',
          prompt: 'Bereken eerst de ontbrekende hoek op papier. Typ dan de hoek in graden en druk op Controleer.',
          lab: {
            type: 'angles',
            tasks: [
              {
                prompt: 'Bereken hoek 3.',
                rays: recallRays,
                arcs: [given(0, 1, '1 = 48°'), given(1, 2, '2'), asked(2, 3), given(3, 0, '4')],
                answer: 48,
                hint: 'Hoek 3 is de overstaande hoek van hoek 1.',
                explanation: String.raw`Hoek 1 en hoek 3 zijn overstaande hoeken: hun benen liggen in elkaars verlengde. Ze zijn even groot, dus hoek 3 = \(48^\circ\).`,
              },
              {
                prompt: 'Bereken hoek 2.',
                rays: recallRays,
                arcs: [given(0, 1, '1 = 48°'), asked(1, 2), given(2, 3, '3'), given(3, 0, '4')],
                answer: 132,
                hint: 'Hoek 1 en hoek 2 zijn nevenhoeken: samen vormen ze een gestrekte hoek.',
                explanation: String.raw`Hoek 1 en hoek 2 zijn nevenhoeken: samen vormen ze een gestrekte hoek van \(180^\circ\). Dus hoek 2 = \(180^\circ - 48^\circ = 132^\circ\).`,
              },
              {
                prompt: 'Bereken de onbekende hoek.',
                rays: straightRays,
                arcs: [given(0, 1, '117°'), asked(1, 2)],
                answer: 63,
                hint: 'De twee hoeken vormen samen een gestrekte hoek van 180°.',
                explanation: String.raw`De twee nevenhoeken vormen samen een gestrekte hoek van \(180^\circ\). Dus \(180^\circ - 117^\circ = 63^\circ\).`,
              },
              {
                prompt: 'Bereken de onbekende hoek.',
                rays: rightRays,
                arcs: [given(0, 1, '35°'), asked(1, 2), { from: 0, to: 2, label: '', square: true }],
                answer: 55,
                hint: 'De twee hoeken vormen samen een rechte hoek van 90°.',
                explanation: String.raw`De twee hoeken zijn complementair: samen vormen ze een rechte hoek van \(90^\circ\). Dus \(90^\circ - 35^\circ = 55^\circ\).`,
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Bereken en verklaar', heading: 'Werk in je schrift.',
          instructions: [
            'Twee rechten snijden elkaar. Eén hoek meet 65°. Bereken de drie andere hoeken en controleer dat de vier hoeken samen 360° geven. Benoem telkens of je een overstaande hoek of een nevenhoek gebruikt.',
            'Twee nevenhoeken vormen samen een gestrekte hoek. Eén hoek meet 118°. Bereken de andere hoek.',
            'Twee hoeken zijn complementair. De ene hoek meet 37°. Bereken de andere hoek.',
            'Een gestrekte hoek wordt door een halfrechte in twee hoeken verdeeld. Eén hoek meet 52°. Bereken de andere hoek. Is die scherp, recht of stomp?',
            'Leg uit waarom overstaande hoeken even groot zijn. Gebruik de som van nevenhoeken (180°).',
            'Een leerling berekent bij een hoek van 63° de nevenhoek als 180° + 63° = 243°. Wat gaat er fout? Verbeter en controleer.',
          ],
          extraInstructions: [
            'Twee rechten snijden elkaar. Eén hoek is 3 keer zo groot als zijn nevenhoek. Bereken beide hoeken. (Tip: samen vormen ze 180°.)',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Bereken de hoek',
          prompt: 'Hoe groot is hoek 2?',
          visualization: {
            type: 'angle-figure', rays: exitRays,
            arcs: [given(0, 1, '1 = 126°'), asked(1, 2), given(2, 3, '3'), given(3, 0, '4')],
            description: 'Twee rechten snijden elkaar in één punt. Hoek 1 meet 126°. Hoek 2 ligt naast hoek 1, hoek 3 is overstaand met hoek 1 en hoek 4 ligt naast hoek 3. Hoek 2 is de gevraagde hoek.',
          },
          options: ['54°', '126°', '234°', '306°'],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
