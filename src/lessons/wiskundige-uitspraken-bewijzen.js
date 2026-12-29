// Wiskunde 2e graad doorstroomfinaliteit · II-WisS''-d LPD B1 (wiskundige uitspraken bewijzen).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe bewijs je een wiskundige uitspraak rechtstreeks of uit het ongerijmde?',
  objectives: [
    { prefix: 'Ik kan een rechtstreeks bewijs ', verb: 'opbouwen', suffix: ' door gegeven en conclusie in algemene vorm te schrijven.' },
    { prefix: 'Ik kan een bewijs uit het ongerijmde ', verb: 'herkennen en reconstrueren', suffix: ' door een tegenspraak af te leiden.' },
    { prefix: 'Ik kan bij elke tussenstap ', verb: 'verantwoorden', suffix: ' waarom ze geldt.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'even-oneven-vorm',
              prompt: 'Schrijf een willekeurig even getal en een willekeurig oneven getal in algemene vorm. Wat is de som van twee even getallen?',
              answer: 'Een even getal heeft de vorm 2m en een oneven getal de vorm 2n+1, met m en n gehele getallen. De som van twee even getallen is 2m + 2k = 2(m + k), dus weer even.',
            },
            {
              id: 'tegenspraak',
              prompt: 'Als een breuk p/q onvereenvoudigbaar is, wat weet je dan over p en q? Wat betekent een tegenspraak in een bewijs?',
              answer: 'Dan is de grootste gemeenschappelijke deler van p en q gelijk aan 1: ggd(p, q) = 1. Een tegenspraak betekent dat uit een veronderstelling iets volgt wat onmogelijk is (bv. dat een getal tegelijk even en oneven is). Dan moet de veronderstelling onwaar zijn.',
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Rechtstreeks bewijs en bewijs uit het ongerijmde',
          slides: [
            {
              layout: 'title', title: 'Wiskundige uitspraken bewijzen',
              subtitle: 'Rechtstreeks bewijs en bewijs uit het ongerijmde, met een reden bij elke stap.',
            },
            {
              layout: 'predict', title: 'Waarom is een voorbeeld geen bewijs?',
              question: 'Je controleert “de som van twee even getallen is even” met 2 + 4 = 6 en 10 + 14 = 24. Waarom is dat nog geen bewijs voor alle even getallen?',
              revealText: 'Voorbeelden maken het aannemelijk, maar tonen niet alle gevallen. Een bewijs werkt met willekeurige even getallen: 2m en 2k, dus 2m + 2k = 2(m + k), altijd even.',
            },
            {
              layout: 'equation-solver', title: 'Rechtstreeks bewijs: de som van twee even getallen is even',
              steps: [
                { formula: String.raw`\(n=2m,\ p=2k\)`, annotation: 'm en k zijn willekeurige gehele getallen: we nemen niet één geval.' },
                { formula: String.raw`\(n+p=2m+2k\)` },
                { formula: String.raw`\(=2(m+k)\)` },
                { formula: String.raw`\(n+p=2(m+k)\)`, annotation: 'm + k is een geheel getal, dus n + p is even. Besluit: de som van twee even getallen is even.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Het kwadraat van een oneven getal is oneven',
              steps: [
                { formula: String.raw`\(n=2k+1\)`, annotation: 'Elk oneven getal heeft deze vorm, met k een geheel getal.' },
                { formula: String.raw`\(n^2=(2k+1)^2=4k^2+4k+1\)`, annotation: 'Werk het kwadraat uit.' },
                { formula: String.raw`\(=2(2k^2+2k)+1\)`, annotation: 'Haal 2 buiten.' },
                { formula: String.raw`\(2(2k^2+2k)+1\)`, annotation: 'Dat is 2 keer een geheel getal plus 1, dus n² is oneven. Contrapositie: als n² even is, dan is n even.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Bewijs uit het ongerijmde: √2 is niet rationaal',
              steps: [
                { formula: String.raw`\(\sqrt{2}=\frac{p}{q}\)`, annotation: 'Veronderstel het tegendeel: p en q zijn gehele getallen, q ≠ 0 en ggd(p, q) = 1.' },
                { formula: String.raw`\(2=\frac{p^2}{q^2}\ \Rightarrow\ p^2=2q^2\)`, annotation: 'Kwadrateer en vermenigvuldig met q². Dus p² is even.' },
                { formula: String.raw`\(p=2k\ \Rightarrow\ 4k^2=2q^2\ \Rightarrow\ q^2=2k^2\)`, annotation: 'Want het kwadraat van een oneven getal is oneven, dus p is even. Dan is q² even en dus ook q even.' },
                { formula: String.raw`\(\text{ggd}(p,q)\ge 2\)`, annotation: 'Tegenspraak met ggd(p, q) = 1. Dus √2 is niet rationaal.' },
              ],
            },
            {
              layout: 'steps', title: 'Kies de juiste bewijsvorm',
              steps: [
                { text: 'Rechtstreeks bewijs: vertrek van de voorwaarde (bv. n is even, n = 2m) en werk tot de conclusie.' },
                { text: 'Bewijs uit het ongerijmde: veronderstel dat de conclusie niet waar is, werk tot een tegenspraak en besluit dat de oorspronkelijke uitspraak waar is.' },
                { text: 'Contrapositie: om “als P, dan Q” te bewijzen kan je “als niet Q, dan niet P” bewijzen. Dat is logisch equivalent.' },
                { text: 'Bij elke stap geef je een reden: een definitie, een rekenregel of een eerder bewezen eigenschap.' },
                { text: 'Een bewijs geldt voor alle gevallen; één controle met een getal is een controle, geen bewijs.' },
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
          id: 'lab', kind: 'lab', title: 'Orden de bewijzen',
          heading: 'Reconstrueer elk bewijs op papier.',
          prompt: 'Zet de stappen in de juiste volgorde, beoordeel de tussenstappen en controleer.',
          lab: {
            type: 'logic',
            tasks: [
              {
                id: 'som-even', kind: 'order',
                prompt: 'Orden de stappen van het rechtstreekse bewijs dat de som van twee even getallen even is.',
                steps: [
                  'Kies twee willekeurige even getallen en schrijf ze als 2m en 2k, met m en k gehele getallen.',
                  'Tel op: 2m + 2k.',
                  'Ontbind: 2m + 2k = 2(m + k).',
                  'Omdat m + k een geheel getal is, is 2(m + k) even. Besluit: de som is even.',
                ],
                hint: 'Begin met de algemene vorm van twee willekeurige even getallen.',
                explanation: 'Elke even getal is 2m of 2k. De som is 2m + 2k = 2(m + k), een evenveelvoud. Dat geldt voor alle even getallen, want m en k zijn willekeurig.',
              },
              {
                id: 'sqrt2', kind: 'order',
                prompt: 'Orden de stappen van het bewijs uit het ongerijmde dat √2 niet rationaal is.',
                steps: [
                  'Veronderstel dat √2 rationaal is: √2 = p/q met p en q gehele getallen, q ≠ 0 en ggd(p, q) = 1.',
                  'Kwadrateer: 2 = p²/q², dus p² = 2q². Dan is p² even.',
                  'Het kwadraat van een oneven getal is oneven, dus p is even: p = 2k.',
                  'Invullen: 4k² = 2q², dus q² = 2k². Dan is q ook even.',
                  'p en q zijn beide even, in tegenspraak met ggd(p, q) = 1. Dus √2 is niet rationaal.',
                ],
                hint: 'Je veronderstelt het tegendeel, schrijft de breuk onvereenvoudigbaar en leidt een tegenspraak af.',
                explanation: 'Uit √2 = p/q met ggd(p, q) = 1 volgt p² = 2q². Dan is p even, p = 2k, en dus q² = 2k², zodat q ook even is. Dat kan niet als ggd(p, q) = 1. De veronderstelling is dus onwaar: √2 is niet rationaal.',
              },
              {
                id: 'techniek-oneven-kwadraat', kind: 'statement',
                prompt: 'Om te bewijzen dat uit “n² is oneven” volgt dat “n oneven is”, welke aanpak past het best?',
                choices: [
                  'Een rechtstreeks bewijs door n = 2k+1 te schrijven',
                  'De contrapositie bewijzen: als n even is, dan is n² even',
                  'Een tegenvoorbeeld zoeken met n = 3',
                  'Voldoende voorbeelden n = 1, 3, 5 invullen',
                ],
                answerIndex: 1,
                hint: 'Welke vorm is makkelijker: uitgaan van n oneven of van n even?',
                explanation: 'De contrapositie: stel n even, n = 2k, dan n² = 4k² = 2(2k²), even. Daaruit volgt dat n² oneven ⇒ n oneven. Voorbeelden bewijzen niets; een tegenvoorbeeld zou de uitspraak weerleggen, maar ze is waar.',
              },
              {
                id: 'tussenstap-p-even', kind: 'statement',
                prompt: 'In het bewijs dat √2 niet rationaal is, leid je uit p² = 2q² af dat p even is. Is die tussenstap geldig?',
                choices: [
                  'Ja, want p² is even en het kwadraat van een oneven getal is oneven.',
                  'Nee, p kan ook oneven zijn.',
                  'Nee, je moet eerst q even kiezen.',
                  'Ja, maar alleen als p > 0.',
                ],
                answerIndex: 0,
                hint: 'Schrijf een oneven getal als 2k+1 en kwadrateer het.',
                explanation: 'p² = 2q² is even. Als p oneven was, p = 2k+1, dan p² = 4k²+4k+1 = 2(2k²+2k)+1, oneven. Dat is in tegenspraak met p² even. Dus p is even.',
              },
              {
                id: 'waarom-tegenspraak', kind: 'statement',
                prompt: 'In een bewijs uit het ongerijmde besluit je tot de oorspronkelijke uitspraak nadat je een tegenspraak hebt gevonden. Waarom?',
                choices: [
                  'Omdat de veronderstelling dat de uitspraak onwaar is dan niet kan kloppen.',
                  'Omdat een tegenspraak bewijst dat beide stellingen waar zijn.',
                  'Omdat een voorbeeld dan genoeg is.',
                  'Omdat je anders niet verder kan rekenen.',
                ],
                answerIndex: 0,
                hint: 'Je vertrekt van het tegendeel van wat je wil bewijzen.',
                explanation: 'Je veronderstelt het tegendeel, leidt daaruit iets onmogelijks af en besluit dat je veronderstelling onwaar was. Daardoor is de oorspronkelijke uitspraak waar.',
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Bewijs en reconstrueer', heading: 'Werk in je schrift.',
          instructions: [
            'Bewijs rechtstreeks: de som van twee oneven getallen is even.',
            'Bewijs rechtstreeks: het product van twee even getallen is deelbaar door 4.',
            'Bewijs uit het ongerijmde of via contrapositie: als n² even is, dan is n even.',
            'Foutenanalyse: Een leerling schrijft: “Bewijs dat de som van twee even getallen even is: neem 2 en 4, 2 + 4 = 6, dat is even.” Waarom is dit geen volledig bewijs? Verbeter met een algemeen bewijs.',
            'Reconstrueer het bewijs dat √2 niet rationaal is. Vul telkens de reden aan: (a) Waarom mag je schrijven √2 = p/q met ggd(p, q) = 1? (b) Waarom volgt uit p² = 2q² dat p even is? (c) Waarom is q daarna ook even? (d) Welke tegenspraak besluit het bewijs?',
            'Een leerling beweert: “De som van drie opeenvolgende paginanummers is altijd deelbaar door 3.” Bewijs dit.',
          ],
          extraInstructions: [
            'Bewijs uit het ongerijmde dat √3 niet rationaal is.',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Een tussenstap verantwoorden',
          prompt: String.raw`Bewijs uit het ongerijmde dat \(\sqrt{5}\) niet rationaal is: stel \(\sqrt{5}=\frac{p}{q}\) met ggd(p, q) = 1. Welke conclusie is juist na het kwadrateren en het wegwerken van de noemer?`,
          options: [
            String.raw`\(p^2=5q^2\), dus \(5 \mid p^2\) en omdat 5 priem is, \(5 \mid p\).`,
            String.raw`\(p^2=5q^2\), dus \(5 \mid q\) en dus \(q=5\).`,
            String.raw`\(p^2=5q^2\), dus \(p=5q\).`,
            String.raw`\(p^2=5q^2\), dus p en q zijn beide even.`,
          ],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
