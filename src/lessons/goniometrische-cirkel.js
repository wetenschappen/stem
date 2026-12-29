// Wiskunde 4e jaar · II-WisS''-d LPD 15+ (georiënteerde hoeken op de goniometrische cirkel).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe lees je sin α, cos α en tan α af op de goniometrische cirkel?',
  objectives: [
    { prefix: 'Ik kan bij een georiënteerde hoek α het punt P op de goniometrische cirkel ', verb: 'aanwijzen', suffix: ' en de coördinaten als (cos α; sin α) noteren.' },
    { prefix: 'Ik kan sin α, cos α en tan α ', verb: 'berekenen', suffix: ' als exacte waarde van speciale hoeken, ook bij negatieve hoeken en hoeken groter dan 360°.' },
    { prefix: 'Ik kan de tekens van sin α, cos α en tan α ', verb: 'bepalen', suffix: ' in elk kwadrant en daaraan de ligging van P herkennen.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'eenheidscirkel',
              prompt: String.raw`Een punt P ligt op de cirkel met middelpunt O(0; 0) en straal 1. De coördinaten van P zijn \((0,6; 0,8)\). Toon met de stelling van Pythagoras dat \(|OP| = 1\).`,
              answer: String.raw`\(|OP|^2 = 0,6^2 + 0,8^2 = 0,36 + 0,64 = 1\), dus \(|OP| = \sqrt{1} = 1\). Het punt P ligt daardoor precies op de cirkel met middelpunt O en straal 1.`,
            },
            {
              id: 'georiënteerd',
              prompt: String.raw`Hoeveel graden draai je tegenwijzerzin om van de positieve x-as bij \(150^\circ\) te komen? Hoe noteer je een hoek van \(30^\circ\) in wijzerzin?`,
              answer: String.raw`Je draait \(150^\circ\) tegenwijzerzin (positieve zin). Een hoek van \(30^\circ\) in wijzerzin noteer je als \(-30^\circ\): de draairichting is omgekeerd.`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'De goniometrische cirkel',
          slides: [
            {
              layout: 'title', title: 'De goniometrische cirkel',
              subtitle: 'Hoe bepaal je sin α, cos α en tan α met de cirkel met straal 1?',
            },
            {
              layout: 'definition', title: 'Wat is de goniometrische cirkel?',
              term: 'De goniometrische cirkel',
              formula: 'x² + y² = 1',
              explanation: 'De cirkel met middelpunt O(0; 0) en straal 1. Bij een georiënteerde hoek α hoort één punt P: tegenwijzerzin is positief, wijzerzin negatief.',
              conditions: [
                'De straal is 1: OP = 1.',
                'P ligt op de cirkel bij de hoek α, gemeten vanaf de positieve x-as.',
                'De coördinaten van P zijn (x_P; y_P) = (cos α; sin α).',
              ],
            },
            {
              layout: 'predict', title: 'Waar ligt P bij 150°?',
              question: 'P ligt op de goniometrische cirkel bij α = 150°. In welk kwadrant ligt P? Welk teken hebben sin α en cos α?',
              revealText: '150° ligt tussen 90° en 180°: P ligt in kwadrant II. Daar is x negatief en y positief, dus cos 150° is negatief en sin 150° is positief.',
            },
            {
              layout: 'steps', title: 'De coördinaten van P',
              steps: [
                { text: 'Op de goniometrische cirkel is de straal 1. Bij de georiënteerde hoek α hoort het punt P(cos α; sin α).' },
                { text: 'De eerste coördinaat is de cosinus: cos α = x_P.' },
                { text: 'De tweede coördinaat is de sinus: sin α = y_P.' },
                { text: 'De tangens is het quotiënt: tan α = y_P / x_P = sin α / cos α, voor cos α ≠ 0.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: α = −30°',
              steps: [
                {
                  formula: String.raw`\(-30^\circ\)`,
                  annotation: '30° in wijzerzin vanaf de positieve x-as: de georiënteerde hoek is −30°.',
                },
                {
                  formula: String.raw`\(P\left(\cos(-30^\circ);\ \sin(-30^\circ)\right)=\left(\frac{\sqrt{3}}{2};\ -\frac{1}{2}\right)\)`,
                  annotation: 'De referentiehoek is 30°. P ligt in kwadrant IV: x is positief, y is negatief.',
                },
                {
                  formula: String.raw`\(\sin(-30^\circ)=-\frac{1}{2},\quad \cos(-30^\circ)=\frac{\sqrt{3}}{2}\)`,
                  annotation: 'Lees y_P af voor de sinus en x_P voor de cosinus.',
                },
                {
                  formula: String.raw`\(\tan(-30^\circ)=\frac{-1/2}{\sqrt{3}/2}=-\frac{\sqrt{3}}{3}\)`,
                  annotation: 'Deel y_P door x_P en maak de noemer wortelvrij: −1/√3 = −√3/3.',
                },
              ],
            },
            {
              layout: 'equation-solver', title: 'Waarom is sin 390° = sin 30°?',
              steps: [
                {
                  formula: String.raw`\(390^\circ = 360^\circ + 30^\circ\)`,
                  annotation: 'Eén volledige draai van 360° brengt je terug bij de positieve x-as.',
                },
                {
                  formula: String.raw`\(P_{390^\circ} = P_{30^\circ}\)`,
                  annotation: 'Na 360° + 30° sta je op hetzelfde punt P als na 30°: de cirkel is gesloten.',
                },
                {
                  formula: String.raw`\(\sin 390^\circ = y_P = \sin 30^\circ = \frac{1}{2}\)`,
                  annotation: 'Ook cos 390° = cos 30° = √3/2 en tan 390° = tan 30° = √3/3.',
                },
                {
                  formula: String.raw`\(\sin(\alpha + k\cdot 360^\circ) = \sin\alpha\)`,
                  annotation: 'Voor elk geheel getal k geeft α + k·360° hetzelfde punt P, dus dezelfde sinus, cosinus en tangens.',
                },
              ],
            },
            {
              layout: 'steps', title: 'Speciale hoeken in het eerste kwadrant',
              steps: [
                { text: '0°: sin 0° = 0, cos 0° = 1, tan 0° = 0.' },
                { text: '30°: sin 30° = 1/2, cos 30° = √3/2, tan 30° = √3/3.' },
                { text: '45°: sin 45° = √2/2, cos 45° = √2/2, tan 45° = 1.' },
                { text: '60°: sin 60° = √3/2, cos 60° = 1/2, tan 60° = √3.' },
                { text: '90°: sin 90° = 1, cos 90° = 0. tan 90° bestaat niet, want je zou door 0 delen.' },
              ],
            },
            {
              layout: 'steps', title: 'De tekens in de vier kwadranten',
              steps: [
                { text: 'Kwadrant I (0° tot 90°): x_P &gt; 0 en y_P &gt; 0, dus sin α &gt; 0, cos α &gt; 0 en tan α &gt; 0.' },
                { text: 'Kwadrant II (90° tot 180°): x_P &lt; 0 en y_P &gt; 0, dus sin α &gt; 0, cos α &lt; 0 en tan α &lt; 0.' },
                { text: 'Kwadrant III (180° tot 270°): x_P &lt; 0 en y_P &lt; 0, dus sin α &lt; 0, cos α &lt; 0 en tan α &gt; 0.' },
                { text: 'Kwadrant IV (270° tot 360°): x_P &gt; 0 en y_P &lt; 0, dus sin α &lt; 0, cos α &gt; 0 en tan α &lt; 0.' },
                { text: 'Op de assen is één coördinaat 0: bij 90° en 270° is cos α = 0 en bestaat tan α niet.' },
              ],
            },
            {
              layout: 'steps', title: 'Alle speciale hoeken herkennen',
              steps: [
                { text: 'Eerste kwadrant: 0°, 30°, 45°, 60° en 90°.' },
                { text: 'Tweede kwadrant: 120° = 180° − 60°, 135° = 180° − 45°, 150° = 180° − 30°. De sinus is positief, de cosinus negatief.' },
                { text: 'Derde kwadrant: 210° = 180° + 30°, 225° = 180° + 45°, 240° = 180° + 60°. Sinus en cosinus zijn negatief.' },
                { text: 'Vierde kwadrant: 300° = 360° − 60°, 315° = 360° − 45°, 330° = 360° − 30°. De sinus is negatief, de cosinus positief.' },
                { text: 'Op de assen: 180° geeft P(−1; 0) en 270° geeft P(0; −1). Bij 0° en 360° is P(1; 0).' },
              ],
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'Op de goniometrische cirkel heeft P bij de hoek α de coördinaten P(cos α; sin α).',
                'cos α = x_P, sin α = y_P en tan α = y_P / x_P = sin α / cos α (als cos α ≠ 0).',
                'Hoeken die een veelvoud van 360° verschillen, geven hetzelfde punt P: α + k · 360°.',
                'Het teken van sin α, cos α en tan α hangt af van het kwadrant van P.',
              ],
              keyTakeaway: 'Teken P op de cirkel, lees de tekens af en gebruik daarna de exacte waarde van de referentiehoek.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Bepaal op de goniometrische cirkel',
          heading: 'Bepaal eerst op papier.',
          prompt: 'Gebruik de figuur, bepaal de exacte waarde en typ die in. Je mag breuken en sqrt(3) schrijven, zoals 1/2 of sqrt(3)/2.',
          lab: {
            type: 'trigonometry',
            tasks: [
              {
                id: 'sinus-150', kind: 'value',
                prompt: 'Bepaal de exacte waarde van sin 150°.',
                angle: 150, asked: 'sin', expected: '1/2', referenceAngle: 30,
                hint: 'De supplementaire hoek is 30°. In kwadrant II is de sinus positief.',
                explanation: String.raw`150° ligt in kwadrant II, dus de sinus is positief. De supplementaire hoek is 30°: \(\sin 150^\circ = \sin 30^\circ = \frac{1}{2}\).`,
              },
              {
                id: 'cosinus-210', kind: 'value',
                prompt: 'Bepaal de exacte waarde van cos 210°.',
                angle: 210, asked: 'cos', expected: '-sqrt(3)/2', referenceAngle: 30,
                hint: '210° = 180° + 30°. In kwadrant III is de cosinus negatief.',
                explanation: String.raw`210° ligt in kwadrant III, dus de cosinus is negatief. Met referentiehoek 30°: \(\cos 210^\circ = -\cos 30^\circ = -\frac{\sqrt{3}}{2}\).`,
              },
              {
                id: 'tangens-135', kind: 'value',
                prompt: 'Bepaal de exacte waarde van tan 135°.',
                angle: 135, asked: 'tan', expected: '-1', referenceAngle: 45,
                hint: '135° = 180° − 45°. In kwadrant II is de tangens negatief.',
                explanation: String.raw`\(\tan 135^\circ = \frac{\sin 135^\circ}{\cos 135^\circ} = \frac{\sqrt{2}/2}{-\sqrt{2}/2} = -1\). In kwadrant II zijn sinus en cosinus tegengesteld van teken, dus de tangens is negatief.`,
              },
              {
                id: 'sinus-90', kind: 'value',
                prompt: 'Bepaal de exacte waarde van sin 90°.',
                angle: 90, asked: 'sin', expected: '1',
                hint: 'Bij 90° ligt P op de positieve y-as.',
                explanation: String.raw`Bij \(90^\circ\) ligt P op de positieve y-as: \(P(0; 1)\). Dus \(\sin 90^\circ = y_P = 1\) en \(\cos 90^\circ = 0\).`,
              },
              {
                id: 'sinus-min-30', kind: 'value',
                prompt: 'Bepaal de exacte waarde van sin(−30°).',
                angle: -30, asked: 'sin', expected: '-1/2', referenceAngle: 30,
                hint: '30° in wijzerzin: P ligt in kwadrant IV. Daar is de sinus negatief.',
                explanation: String.raw`Bij \(-30^\circ\) draai je 30° in wijzerzin: P ligt in kwadrant IV en de sinus is negatief. \(\sin(-30^\circ) = -\sin 30^\circ = -\frac{1}{2}\).`,
              },
              {
                id: 'kwadrant-ii', kind: 'choice',
                prompt: 'In welk kwadrant liggen de hoeken α waarvoor sin α positief is en cos α negatief?',
                angle: 150, referenceAngle: 30,
                choices: ['I', 'II', 'III', 'IV'], answerIndex: 1,
                hint: 'sin α = y_P is positief (boven de x-as) en cos α = x_P is negatief (links van de y-as).',
                explanation: String.raw`\(\sin\alpha = y_P > 0\) betekent: P ligt boven de x-as. \(\cos\alpha = x_P < 0\) betekent: P ligt links van de y-as. Linksboven is kwadrant II.`,
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Bereken en verklaar', heading: 'Werk in je schrift.',
          instructions: [
            String.raw`Bepaal zonder rekenmachine de exacte waarden van \(\sin 120^\circ\), \(\cos 120^\circ\) en \(\tan 120^\circ\). Gebruik de referentiehoek \(60^\circ\) en controleer de tekens in kwadrant II.`,
            String.raw`Bepaal exact: \(\sin 225^\circ\), \(\cos 225^\circ\) en \(\tan 225^\circ\). In welk kwadrant ligt \(225^\circ\)?`,
            String.raw`Bepaal exact: \(\sin(-60^\circ)\), \(\cos(-60^\circ)\) en \(\tan(-60^\circ)\). Leg uit wat een negatieve hoek betekent.`,
            String.raw`Herleid \(750^\circ\) tot een hoek tussen \(0^\circ\) en \(360^\circ\) en bepaal daarna \(\sin 750^\circ\) en \(\cos 750^\circ\).`,
            String.raw`Een leerling schrijft: “\(\sin 150^\circ = -\frac{1}{2}\), want \(150^\circ\) ligt in het tweede kwadrant.” Wat gaat er fout? Verbeter de berekening en leg uit welk teken de sinus in kwadrant II heeft.`,
            String.raw`Een radarantenne draait tegenwijzerzin vanaf de positieve x-as. Na een draaiing van \(\alpha = 240^\circ\) wijst de antenne naar het punt P op de eenheidscirkel. In welk kwadrant ligt P? Bepaal exact de coördinaten van P en de waarde van \(\tan 240^\circ\).`,
          ],
          extraInstructions: [
            String.raw`Voor welke hoeken \(\alpha\) in \(\left[0^\circ, 360^\circ\right[\) is \(\tan\alpha\) niet gedefinieerd? Leg uit met de coördinaten van P op de goniometrische cirkel.`,
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Bepaal de exacte waarde',
          prompt: String.raw`Bepaal de exacte waarde van \(\sin 495^\circ\).`,
          options: [
            String.raw`\(\frac{\sqrt{2}}{2}\)`,
            String.raw`\(-\frac{\sqrt{3}}{2}\)`,
            String.raw`\(-\frac{\sqrt{2}}{2}\)`,
            String.raw`\(\frac{1}{2}\)`,
          ],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
