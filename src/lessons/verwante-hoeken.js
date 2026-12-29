// Wiskunde 4e jaar · II-WisS''-d LPD 16 (verwante hoeken).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe herleid je sin, cos en tan van verwante hoeken?',
  objectives: [
    { prefix: 'Ik kan de formules voor supplementaire, tegengestelde en complementaire hoeken en voor α + 180° ', verb: 'afleiden', suffix: ' uit de goniometrische cirkel.' },
    { prefix: 'Ik kan met verwante hoeken een goniometrische waarde ', verb: 'berekenen', suffix: ' als exacte waarde, met het juiste teken.' },
    { prefix: 'Ik kan een uitdrukking met verwante hoeken ', verb: 'vereenvoudigen', suffix: ' door de juiste formule toe te passen.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'supplement-complement',
              prompt: 'Wat zijn supplementaire hoeken? En complementaire hoeken? Geef van elk een voorbeeld.',
              answer: String.raw`Supplementaire hoeken zijn twee hoeken waarvan de som \(180^\circ\) is, bijvoorbeeld \(30^\circ\) en \(150^\circ\). Complementaire hoeken zijn twee hoeken waarvan de som \(90^\circ\) is, bijvoorbeeld \(30^\circ\) en \(60^\circ\).`,
            },
            {
              id: 'punt-op-cirkel',
              prompt: String.raw`P ligt op de goniometrische cirkel bij \(\alpha = 30^\circ\). Welke coördinaten heeft P? Hoe lees je daaruit \(\sin 30^\circ\) en \(\cos 30^\circ\) af?`,
              answer: String.raw`\(P(\cos 30^\circ; \sin 30^\circ) = \left(\frac{\sqrt{3}}{2}; \frac{1}{2}\right)\). De cosinus is de x-coördinaat: \(\cos 30^\circ = \frac{\sqrt{3}}{2}\). De sinus is de y-coördinaat: \(\sin 30^\circ = \frac{1}{2}\).`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Verwante hoeken op de cirkel',
          slides: [
            {
              layout: 'title', title: 'Verwante hoeken',
              subtitle: 'Hoe herleid je sin, cos en tan van verwante hoeken met de goniometrische cirkel?',
            },
            {
              layout: 'predict', title: 'Spiegel P om de y-as',
              question: 'P ligt op de goniometrische cirkel bij α = 30°. Je spiegelt P om de y-as. Welke hoek hoort bij het spiegelbeeld? Wat verandert er aan sin en cos?',
              revealText: 'Het spiegelbeeld hoort bij 180° − 30° = 150°. De y-coördinaat blijft gelijk, dus sin 150° = sin 30° = 1/2. De x-coördinaat verandert van teken, dus cos 150° = −cos 30° = −√3/2.',
            },
            {
              layout: 'steps', title: 'Supplementaire hoeken: 180° − α',
              steps: [
                { text: 'P bij de hoek α heeft coördinaten (cos α; sin α).' },
                { text: 'Het spiegelbeeld van P om de y-as heeft coördinaten (−cos α; sin α) en hoort bij de hoek 180° − α.' },
                { text: 'Dus sin(180° − α) = sin α en cos(180° − α) = −cos α.' },
                { text: 'Daarom is tan(180° − α) = sin(180° − α) / cos(180° − α) = −tan α.' },
              ],
            },
            {
              layout: 'steps', title: 'Tegengestelde hoeken: −α',
              steps: [
                { text: 'Het spiegelbeeld van P om de x-as heeft coördinaten (cos α; −sin α) en hoort bij de hoek −α.' },
                { text: 'De x-coördinaat blijft gelijk: cos(−α) = cos α.' },
                { text: 'De y-coördinaat verandert van teken: sin(−α) = −sin α.' },
                { text: 'Daarom is tan(−α) = sin(−α) / cos(−α) = −tan α.' },
              ],
            },
            {
              layout: 'steps', title: 'Complementaire hoeken: 90° − α',
              steps: [
                { text: 'De hoek 90° − α is het complement van α: samen vormen ze een rechte hoek van 90°.' },
                { text: 'Op de cirkel verwisselen de coördinaten: het punt bij 90° − α is (sin α; cos α). Dat is de symmetrie om de rechte y = x.' },
                { text: 'Dus sin(90° − α) = cos α en cos(90° − α) = sin α.' },
              ],
            },
            {
              layout: 'steps', title: 'Een halve draai: α + 180°',
              steps: [
                { text: 'Het punt P′ bij α + 180° ligt diametraal tegenover P, langs de rechte door O.' },
                { text: 'De coördinaten zijn (−cos α; −sin α): beide tekens veranderen.' },
                { text: 'Dus sin(α + 180°) = −sin α en cos(α + 180°) = −cos α.' },
                { text: 'Daarom is tan(α + 180°) = (−sin α) / (−cos α) = tan α.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: vereenvoudig sin(180° − α) + sin α',
              steps: [
                { formula: String.raw`\(\sin(180^\circ - \alpha) + \sin\alpha\)`, annotation: 'Vertrek van de uitdrukking.' },
                { formula: String.raw`\(=\sin\alpha + \sin\alpha\)`, annotation: 'Supplementaire hoeken: sin(180° − α) = sin α.' },
                { formula: String.raw`\(=2\sin\alpha\)`, annotation: 'Gelijke termen optellen.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: 150° als verwante hoek van 30°',
              steps: [
                {
                  formula: String.raw`\(\sin 150^\circ = \sin(180^\circ - 30^\circ) = \sin 30^\circ = \frac{1}{2}\)`,
                  annotation: 'Supplementaire hoeken: de sinus blijft gelijk.',
                },
                {
                  formula: String.raw`\(\cos 150^\circ = \cos(180^\circ - 30^\circ) = -\cos 30^\circ = -\frac{\sqrt{3}}{2}\)`,
                  annotation: 'Supplementaire hoeken: de cosinus wisselt van teken.',
                },
                {
                  formula: String.raw`\(\tan 150^\circ = \frac{\sin 150^\circ}{\cos 150^\circ} = \frac{1/2}{-\sqrt{3}/2} = -\frac{\sqrt{3}}{3}\)`,
                  annotation: 'De tangens is het quotiënt van sinus en cosinus.',
                },
              ],
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'Supplementaire hoeken: sin(180° − α) = sin α, cos(180° − α) = −cos α, tan(180° − α) = −tan α.',
                'Tegengestelde hoeken: sin(−α) = −sin α, cos(−α) = cos α, tan(−α) = −tan α.',
                'Complementaire hoeken: sin(90° − α) = cos α, cos(90° − α) = sin α.',
                'Een halve draai: sin(α + 180°) = −sin α, cos(α + 180°) = −cos α, tan(α + 180°) = tan α.',
              ],
              keyTakeaway: 'Je hoeft de formules niet van buiten te kennen: teken P, zoek het punt bij de verwante hoek en lees de coördinaten af.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Bereken met verwante hoeken',
          heading: 'Bepaal eerst op papier.',
          prompt: 'Zoek telkens de verwante hoek op de goniometrische cirkel, bepaal de exacte waarde en typ die in. Je mag breuken en sqrt(3) schrijven, zoals 1/2 of sqrt(3)/2.',
          lab: {
            type: 'trigonometry',
            tasks: [
              {
                id: 'sinus-150', kind: 'value',
                prompt: 'Bepaal de exacte waarde van sin 150°.',
                angle: 150, asked: 'sin', expected: '1/2', referenceAngle: 30,
                hint: '150° = 180° − 30°. Gebruik sin(180° − α) = sin α.',
                explanation: String.raw`\(150^\circ = 180^\circ - 30^\circ\), dus \(\sin 150^\circ = \sin(180^\circ - 30^\circ) = \sin 30^\circ = \frac{1}{2}\).`,
              },
              {
                id: 'cosinus-135', kind: 'value',
                prompt: 'Bepaal de exacte waarde van cos 135°.',
                angle: 135, asked: 'cos', expected: '-sqrt(2)/2', referenceAngle: 45,
                hint: '135° = 180° − 45°. Gebruik cos(180° − α) = −cos α.',
                explanation: String.raw`\(135^\circ = 180^\circ - 45^\circ\), dus \(\cos 135^\circ = \cos(180^\circ - 45^\circ) = -\cos 45^\circ = -\frac{\sqrt{2}}{2}\).`,
              },
              {
                id: 'sinus-min-45', kind: 'value',
                prompt: 'Bepaal de exacte waarde van sin(−45°).',
                angle: -45, asked: 'sin', expected: '-sqrt(2)/2', referenceAngle: 45,
                hint: 'Gebruik sin(−α) = −sin α.',
                explanation: String.raw`\(\sin(-45^\circ) = -\sin 45^\circ = -\frac{\sqrt{2}}{2}\). De hoek −45° ligt in kwadrant IV, waar de sinus negatief is.`,
              },
              {
                id: 'cosinus-120', kind: 'value',
                prompt: 'Bepaal de exacte waarde van cos 120°.',
                angle: 120, asked: 'cos', expected: '-1/2', referenceAngle: 60,
                hint: '120° = 180° − 60°. Gebruik cos(180° − α) = −cos α.',
                explanation: String.raw`\(120^\circ = 180^\circ - 60^\circ\), dus \(\cos 120^\circ = \cos(180^\circ - 60^\circ) = -\cos 60^\circ = -\frac{1}{2}\).`,
              },
              {
                id: 'tangens-225', kind: 'value',
                prompt: 'Bepaal de exacte waarde van tan 225°.',
                angle: 225, asked: 'tan', expected: '1', referenceAngle: 45,
                hint: '225° = 180° + 45°. Gebruik tan(α + 180°) = tan α.',
                explanation: String.raw`\(225^\circ = 180^\circ + 45^\circ\), dus \(\tan 225^\circ = \tan(45^\circ + 180^\circ) = \tan 45^\circ = 1\). In kwadrant III zijn sinus en cosinus beide negatief, dus hun quotiënt is positief.`,
              },
              {
                id: 'keuze-formule', kind: 'choice',
                prompt: 'Welke bewering is juist voor elke hoek α waarvoor de uitdrukking bestaat?',
                angle: 150, referenceAngle: 30,
                choices: [
                  String.raw`\(\sin(180^\circ - \alpha) = \sin\alpha\)`,
                  String.raw`\(\sin(180^\circ - \alpha) = -\sin\alpha\)`,
                  String.raw`\(\cos(180^\circ - \alpha) = \cos\alpha\)`,
                  String.raw`\(\tan(-\alpha) = \tan\alpha\)`,
                ],
                answerIndex: 0,
                hint: 'Bij 180° − α wijzigt alleen de x-coördinaat van teken; de y-coördinaat blijft gelijk.',
                explanation: String.raw`\(\sin(180^\circ - \alpha) = y_P = \sin\alpha\): P en zijn spiegelbeeld om de y-as hebben dezelfde y-coördinaat. De cosinus wisselt wel van teken en \(\tan(-\alpha) = -\tan\alpha\).`,
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Vereenvoudig en bereken', heading: 'Werk in je schrift.',
          instructions: [
            String.raw`Bereken exact met supplementaire hoeken: \(\sin 135^\circ\), \(\cos 135^\circ\) en \(\tan 135^\circ\).`,
            String.raw`Bereken exact met \(\alpha + 180^\circ\): \(\sin 210^\circ\), \(\cos 210^\circ\) en \(\tan 210^\circ\).`,
            String.raw`Vereenvoudig: \(\cos(180^\circ - \alpha) + \cos\alpha\).`,
            String.raw`Vereenvoudig: \(\cos(90^\circ - \alpha) - \sin(\alpha + 180^\circ)\).`,
            String.raw`Een windmolen heeft twee tegenoverliggende wieken. In het assenstelsel staat de eerste wiek onder een hoek van \(60^\circ\) met de positieve x-as. De tegenoverliggende wiek staat bij \(\alpha + 180^\circ = 240^\circ\). Bereken exact \(\sin 60^\circ\), \(\cos 60^\circ\), \(\sin 240^\circ\) en \(\cos 240^\circ\). Verklaar met de formules waarom de sinus en de cosinus van teken veranderen en waarom de tangens gelijk blijft.`,
            String.raw`Een leerling schrijft: “\(\sin(90^\circ - \alpha) = -\sin\alpha\) en \(\cos(-\alpha) = -\cos\alpha\).” Wat is fout? Verbeter beide formules.`,
          ],
          extraInstructions: [
            String.raw`Vereenvoudig: \(\sin(180^\circ - \alpha)\cdot\cos(-\alpha) + \cos(180^\circ - \alpha)\cdot\sin\alpha\).`,
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Vereenvoudig',
          prompt: String.raw`Vereenvoudig: \(\sin(-\alpha) + \sin(180^\circ + \alpha)\).`,
          options: [
            String.raw`\(-2\sin\alpha\)`,
            String.raw`\(0\)`,
            String.raw`\(2\sin\alpha\)`,
            String.raw`\(-2\cos\alpha\)`,
          ],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
