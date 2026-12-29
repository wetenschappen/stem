// Wiskunde 1e jaar · geïnspireerd op Nando 1 M2 (de bissectrice van een hoek).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
const given = (from, to, label) => ({ from, to, label })
const asked = (from, to) => ({ from, to, label: '?', unknown: true })
const bisector = [{ ray: 1, label: 'b' }]

const recallRays = [0, 116, 180]
const sixtyRays = [0, 30, 60]
const exampleRays = [0, 38, 76]
const straightRays = [0, 90, 180]
const exitRays = [0, 24, 48]

export const board = {
  subject: 'Wiskunde',
  title: 'Hoe deel je een hoek in twee even grote hoeken?',
  objectives: [
    { prefix: 'Ik kan de bissectrice van een hoek ', verb: 'tekenen', suffix: ' met de gradenboog.' },
    { prefix: 'Ik kan de twee hoeken die de bissectrice maakt, ', verb: 'berekenen', suffix: ' en controleren dat ze even groot zijn.' },
    { prefix: 'Ik kan een onbekende hoek ', verb: 'berekenen', suffix: ' als ik de hele hoek of één helft ken.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'complement',
              prompt: 'Een hoek meet 68°. Hoeveel graden meet het complement? En het supplement? Leg uit.',
              answer: String.raw`Het complement is \(90^\circ - 68^\circ = 22^\circ\). Het supplement is \(180^\circ - 68^\circ = 112^\circ\).`,
            },
            {
              id: 'nevenhoek',
              prompt: 'Hoe groot is de onbekende hoek? Welke hoekrelatie gebruik je?',
              visualization: {
                type: 'angle-figure', rays: recallRays,
                arcs: [given(0, 1, '116°'), given(1, 2, '?')],
                description: 'Een gestrekte hoek van 180° is door een halfrechte verdeeld in twee hoeken. De ene hoek meet 116°; de andere hoek is gevraagd.',
              },
              answer: String.raw`De twee hoeken zijn nevenhoeken: samen vormen ze een gestrekte hoek van \(180^\circ\). Dus \(180^\circ - 116^\circ = 64^\circ\).`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'De bissectrice van een hoek',
          slides: [
            {
              layout: 'title', title: 'De bissectrice van een hoek',
              subtitle: 'Deel een hoek in twee even grote hoeken en controleer het.',
            },
            {
              layout: 'predict', title: 'Deel de hoek in twee gelijke delen',
              question: 'Een hoek van 60° wordt door zijn bissectrice in twee delen verdeeld. Hoe groot is elk deel?',
              revealText: '30°. De bissectrice maakt twee even grote hoeken: 60° : 2 = 30°.',
            },
            {
              layout: 'angle-figure', title: 'Twee even grote hoeken',
              figure: {
                rays: sixtyRays, rayLabels: bisector,
                arcs: [given(0, 1, '30°'), given(1, 2, '30°')],
                description: 'Een hoek van 60° met de bissectrice b door het hoekpunt. De bissectrice b deelt de hoek in twee hoeken van 30°.',
              },
              caption: String.raw`De rechte b gaat door het hoekpunt en deelt de hoek in twee even grote hoeken: \(30^\circ\) en \(30^\circ\). b is de bissectrice (deellijn) van de hoek.`,
            },
            {
              layout: 'definition', title: 'Wat is een bissectrice?',
              term: 'Bissectrice (deellijn) van een hoek',
              explanation: 'Een bissectrice van een hoek is de rechte door het hoekpunt die de hoek in twee even grote hoeken deelt.',
              conditions: [
                'De bissectrice gaat door het hoekpunt.',
                'De twee hoeken die ontstaan, zijn even groot: elk deel is de helft van de hele hoek.',
              ],
              examples: [
                { formula: '64° : 2 = 32°', note: 'de bissectrice maakt twee hoeken van 32°' },
                { formula: '180° : 2 = 90°', note: 'de bissectrice van een gestrekte hoek maakt twee rechte hoeken' },
              ],
            },
            {
              layout: 'angle-figure', title: 'Uitgewerkt voorbeeld: een hoek van 76°',
              figure: {
                rays: exampleRays, rayLabels: bisector,
                arcs: [given(0, 1, '38°'), given(1, 2, '38°'), given(0, 2, '76°')],
                description: 'Een hoek van 76° met bissectrice b. De twee delen zijn elk 38°.',
              },
              caption: String.raw`De bissectrice b deelt de hoek van \(76^\circ\) in twee even grote delen: \(76^\circ : 2 = 38^\circ\). Controle: \(38^\circ + 38^\circ = 76^\circ\).`,
            },
            {
              layout: 'steps', title: 'Zo teken je de bissectrice van een hoek',
              steps: [
                { text: 'Meet de grootte van de hoek met je gradenboog.' },
                { text: 'Deel de grootte door 2. Dat is de grootte van elk deel.' },
                { text: 'Plaats het nulpunt van je gradenboog op het hoekpunt, leg de tekenzijde op één been en plaats een hulppunt bij de halve hoek.' },
                { text: 'Teken de rechte door het hulppunt en het hoekpunt. Benoem ze b (of deellijn).' },
                { text: 'Duid de twee hoeken aan met even grote merktekens. Controleer: elk deel is de helft van de hele hoek.' },
              ],
            },
            {
              layout: 'angle-figure', title: 'De bissectrice van een gestrekte hoek',
              figure: {
                rays: straightRays, rayLabels: bisector,
                arcs: [given(0, 1, '90°'), given(1, 2, '90°')],
                description: 'Een gestrekte hoek van 180° met bissectrice b. De twee delen zijn elk 90°.',
              },
              caption: String.raw`Een gestrekte hoek is \(180^\circ\). De bissectrice maakt twee rechte hoeken van \(90^\circ\): \(180^\circ : 2 = 90^\circ\).`,
            },
            {
              layout: 'equation-solver', title: 'Van hele hoek naar helft en terug',
              steps: [
                { formula: String.raw`\(76^\circ : 2 = 38^\circ\)`, annotation: 'Halve hoek: deel de hele hoek door 2.' },
                { formula: String.raw`\(38^\circ + 38^\circ = 76^\circ\)`, annotation: 'Controle: beide delen samen zijn de hele hoek.' },
                { formula: String.raw`\(A_1 = A_2 = 38^\circ\)`, annotation: 'De bissectrice maakt twee even grote hoeken.' },
                { formula: String.raw`\(180^\circ : 2 = 90^\circ\)`, annotation: 'De bissectrice van een gestrekte hoek maakt twee rechte hoeken.' },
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
          id: 'lab', kind: 'lab', title: 'Bereken met de bissectrice',
          heading: 'Bereken eerst op papier.',
          prompt: 'De rechte b is altijd de bissectrice. Bereken eerst de onbekende hoek op papier, typ daarna je antwoord in graden en druk op Controleer.',
          lab: {
            type: 'angles',
            tasks: [
              {
                prompt: 'Bereken de tweede helft.',
                rays: [0, 28, 56], rayLabels: bisector,
                arcs: [given(0, 1, '28°'), asked(1, 2)],
                answer: 28,
                hint: 'De bissectrice deelt de hoek in twee even grote hoeken.',
                explanation: String.raw`De rechte b is de bissectrice: ze deelt de hoek in twee even grote hoeken. De tweede helft is dus ook \(28^\circ\).`,
              },
              {
                prompt: 'Bereken de hoek tussen b en een been.',
                rays: [0, 41, 82], rayLabels: bisector,
                arcs: [asked(0, 1), given(0, 2, '82°')],
                answer: 41,
                hint: 'De bissectrice deelt 82° in twee even grote hoeken.',
                explanation: String.raw`De bissectrice deelt de hoek in twee even grote helften: \(82^\circ : 2 = 41^\circ\). Controle: \(41^\circ + 41^\circ = 82^\circ\).`,
              },
              {
                prompt: 'Bereken de hele hoek.',
                rays: [0, 27, 54], rayLabels: bisector,
                arcs: [given(0, 1, '27°'), given(1, 2, '27°'), asked(0, 2)],
                answer: 54,
                hint: 'De twee helften zijn even groot. Tel ze op.',
                explanation: String.raw`De bissectrice maakt twee even grote helften van \(27^\circ\). De hele hoek is \(27^\circ + 27^\circ = 54^\circ\).`,
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Teken en bereken', heading: 'Werk in je schrift.',
          instructions: [
            'Teken in je schrift een hoek van 64° en teken de bissectrice b. Noteer de grootte van beide delen en controleer met je gradenboog.',
            'Een hoek meet 112°. Hoe groot zijn de twee hoeken die de bissectrice maakt? Controleer: samen 112°.',
            'De bissectrice van hoek B verdeelt B in twee hoeken van 29°. Hoe groot is hoek B?',
            'Teken een gestrekte hoek en de bissectrice. Hoe groot is elk deel? Welke soort hoek ontstaat er?',
            'Een leerling meet na het tekenen van de bissectrice van een hoek van 90° twee delen van 40° en 50°. Wat is er fout? Hoe groot zijn de delen echt?',
            'De bissectrice van hoek C maakt met elk been een hoek van 34°. Bereken het supplement van hoek C.',
          ],
          extraInstructions: [
            'Teken een hoek van 120° en de bissectrice. Teken daarna de bissectrice van één van de twee helften. Hoe groot zijn de drie hoeken die je dan hebt?',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Bereken de hele hoek',
          prompt: 'De rechte b is de bissectrice. Hoe groot is de hele hoek?',
          visualization: {
            type: 'angle-figure', rays: exitRays, rayLabels: bisector,
            arcs: [given(0, 1, '24°'), asked(1, 2)],
            description: 'Een hoek met bissectrice b. Eén helft meet 24°; de andere helft is niet aangeduid. Gevraagd is de hele hoek.',
          },
          options: ['48°', '24°', '12°', '66°'],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
