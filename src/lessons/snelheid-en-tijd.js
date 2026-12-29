// Wiskunde 2e jaar · omgekeerd evenredig verband bij een vaste afstand.
// Alle voorbeelden, opdrachten en antwoorden zijn eigen materiaal.
const model = {
  type: 'inverse-proportion',
  c: 60,
  x: 15,
  xMin: 5,
  xMax: 60,
  step: 5,
  domain: [0, 65],
  range: [0, 13],
  symbolX: 'v',
  symbolY: 't',
  nameX: 'snelheid',
  nameY: 'tijd',
  unitX: 'km/h',
  unitY: 'uur',
  xLabel: 'v (km/h)',
  yLabel: 't (uur)',
  tableValues: [5, 10, 15, 20, 30, 60],
}

export const board = {
  subject: 'Wiskunde',
  title: 'Hoe veranderen snelheid en tijd bij een vaste afstand?',
  objectives: [
    {
      prefix: 'Ik kan het verband tussen snelheid en tijd bij een vaste afstand ',
      verb: 'herkennen',
      suffix: ' als omgekeerd evenredig.',
    },
    {
      prefix: 'Ik kan de reistijd ',
      verb: 'berekenen',
      suffix: ' met t = afstand ÷ v en de eenheden km en uur.',
    },
    {
      prefix: 'Ik kan met het constante product ',
      verb: 'uitleggen',
      suffix: ' waarom meer snelheid minder tijd vraagt.',
    },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'voorkennis', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'afstand',
              prompt: String.raw`Een auto rijdt \(2\ \text{uur}\) aan \(45\ \text{km/h}\). Hoeveel kilometer legt hij af? Schrijf de bewerking met eenheden.`,
              promptEmphasis: ['kilometer', 'eenheden'],
              answer: String.raw`De afstand is \(\text{snelheid} \cdot \text{tijd} = 45\ \text{km/h} \cdot 2\ \text{h} = 90\ \text{km}\). De eenheid \(\text{km/h} \cdot \text{h}\) wordt km.`,
            },
            {
              id: 'per-uur',
              prompt: String.raw`Een fietser legt \(12\ \text{km}\) af in \(15\ \text{minuten}\). Hoeveel kilometer legt hij in één uur af? Leg je omrekening uit.`,
              promptEmphasis: ['één uur', 'omrekening'],
              answer: String.raw`15 minuten is \(\frac{1}{4}\) uur. In vier kwartieren legt hij \(4 \cdot 12 = 48\ \text{km}\) af, dus \(12 \div 0{,}25 = 48\ \text{km/h}\).`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Een vaste afstand',
          slides: [
            {
              layout: 'title',
              title: 'Snelheid en tijd bij vaste afstand',
              subtitle: 'Zelfde afstand, andere snelheid: wat gebeurt er met de tijd?',
            },
            {
              layout: 'predict',
              title: 'Voorspel de tijd',
              question: 'Een auto rijdt 60 km aan 30 km/h. Hoe lang duurt de rit? Wat gebeurt er met de tijd als de snelheid verdubbelt naar 60 km/h?',
              revealText: '60 ÷ 30 = 2 uur. 60 ÷ 60 = 1 uur. Als de snelheid verdubbelt, halveert de tijd. Het product v · t = 60 km blijft gelijk.',
            },
            {
              layout: 'steps',
              title: 'Eerst een uitgewerkt voorbeeld',
              steps: [
                { text: 'Een rit is 60 km lang. De afstand blijft gelijk: s = v · t = 60 km. Daaruit volgt t = 60 ÷ v.' },
                { text: 'Kies v = 20 km/h. Dan is t = 60 ÷ 20 = 3 uur. Controle: 20 km/h × 3 uur = 60 km.' },
                { text: 'Kies v = 40 km/h. Dan is t = 60 ÷ 40 = 1,5 uur. Controle: 40 km/h × 1,5 uur = 60 km.' },
                { text: 'De snelheid verdubbelt van 20 naar 40 km/h, maar de tijd halveert van 3 naar 1,5 uur. Het product v · t = 60 km blijft gelijk: omgekeerd evenredig.' },
              ],
            },
            {
              layout: 'value-table',
              title: 'Waardentabel: vaste afstand 60 km',
              formula: 'v · t = 60',
              xLabel: 'v (km/h)',
              yLabel: 't (uur)',
              rows: [
                { x: '5', y: '12' },
                { x: '10', y: '6' },
                { x: '15', y: '4', highlight: true },
                { x: '20', y: '3' },
                { x: '30', y: '2' },
                { x: '60', y: '1' },
              ],
              calculation: 'v · t = 15 · 4 = 60 km',
              note: 'In elke kolom is v · t = 60 km. Wordt v groter, dan wordt t kleiner.',
            },
            {
              layout: 'equation-solver',
              title: 'Bereken de ontbrekende tijd',
              steps: [
                {
                  formula: String.raw`\(v \cdot t = 60\)`,
                  annotation: 'De afstand is vast: 60 km.',
                },
                {
                  formula: String.raw`\(t = \dfrac{60}{v}\)`,
                  annotation: 'Deel de afstand door de snelheid.',
                },
                {
                  formula: String.raw`\(v = 12\ \text{km/h} \Rightarrow t = \dfrac{60}{12} = 5\ \text{uur}\)`,
                  annotation: String.raw`Controle: \(12 \cdot 5 = 60\ \text{km}\).`,
                },
                {
                  formula: String.raw`\(v = 50\ \text{km/h} \Rightarrow t = \dfrac{60}{50} = 1{,}2\ \text{uur}\)`,
                  annotation: String.raw`\(1{,}2\ \text{uur} = 1\ \text{uur en } 12\ \text{minuten}\). Controle: \(50 \cdot 1{,}2 = 60\ \text{km}\).`,
                },
              ],
            },
            {
              layout: 'steps',
              title: 'Recht evenredig of omgekeerd evenredig?',
              steps: [
                { text: 'Bij vaste afstand 60 km is het product v · t = 60 km constant. Verdubbelt v, dan halveert t.' },
                { text: 'Bij vaste snelheid 20 km/h is s = 20 · t. Het quotiënt s ÷ t = 20 km/h blijft gelijk: recht evenredig.' },
                { text: 'Zo herken je het verschil: bereken het product bij omgekeerd evenredig, het quotiënt bij recht evenredig.' },
                { text: 'Let op de eenheden: km/h, uur en km. Onthoud: 30 minuten = 0,5 uur en 15 minuten = 0,25 uur.' },
              ],
            },
            {
              layout: 'predict',
              title: 'Nog een snelheid',
              question: 'Een rit van 60 km wordt aan 24 km/h afgelegd. Hoe lang duurt de rit in uur en in minuten?',
              revealText: '60 ÷ 24 = 2,5 uur. Dat is 2 uur en 30 minuten (0,5 × 60 = 30 minuten). Controle: 24 · 2,5 = 60 km.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Onderzoek de rit van 60 km',
          heading: 'Verander de snelheid van de rit.', headingEmphasis: ['snelheid'],
          prompt: String.raw`Voorspel eerst: als je de snelheid \(v\) verdubbelt, wat gebeurt er dan met de tijd \(t\)? Schuif daarna met de schuifregelaar en controleer of het product \(v \cdot t\) gelijk blijft aan \(60\ \text{km}\). Noteer je voorspelling en je controle in je schrift.`,
          promptEmphasis: ['Voorspel', 'verdubbelt', 'product'],
          lab: { ...model },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Oefen en pas toe',
          heading: 'Werk in je schrift. Schrijf bij elke berekening de eenheden.',
          headingEmphasis: ['eenheden'],
          instructions: [
            'Een auto legt 120 km af. Vul aan voor v = 30, 40, 60 en 80 km/h: bereken telkens t = 120 ÷ v in uur. Bereken ook v · t en controleer of je 120 km krijgt.',
            'Dezelfde rit van 120 km wordt aan 24 km/h afgelegd. Bereken de tijd in uur. Daarna rijdt de auto 100 km/h: bereken de tijd in uur en reken om naar uren en minuten.',
            'Een wielerclub rijdt 36 km. Bereken de tijd bij v = 12 km/h en bij v = 18 km/h. Bereken telkens v · t. Leg uit waarom het verband omgekeerd evenredig is.',
            'Een trein rijdt met een constante snelheid van 90 km/h. Vul de tabel aan voor t = 1, 2 en 3 uur: bereken de afstand s. Is hier het product of het quotiënt constant? Is dit recht evenredig of omgekeerd evenredig? Leg uit.',
            'Onderzoek deze koppels (snelheid, tijd): (20 km/h; 3 uur), (30 km/h; 2 uur) en (40 km/h; 2 uur). Welke koppels horen bij dezelfde vaste afstand? Toon je controle met het product.',
            'Een bestelwagen moet 150 km afleggen. Aan 50 km/h duurt de rit 3 uur. De chauffeur wil er 2,5 uur over doen. Welke snelheid heeft hij dan nodig? Controleer met v · t = 150 km en geef een antwoordzin.',
            'Ontwerp zelf een rit van 72 km. Kies drie verschillende snelheden waarmee je precies een geheel aantal uren of een half uur aflegt. Maak een tabel met v, t en v · t en controleer of het product telkens 72 km is.',
          ],
          instructionEmphasis: [
            ['120 km', 'v · t'],
            ['24 km/h', 'uren en minuten'],
            ['36 km', 'v · t', 'omgekeerd evenredig'],
            ['90 km/h', 'product of het quotiënt', 'recht evenredig of omgekeerd evenredig'],
            ['zelfde vaste afstand', 'product'],
            ['150 km', '2,5 uur', 'antwoordzin'],
            ['72 km', 'drie verschillende snelheden', 'v · t'],
          ],
          extraInstructions: [
            'Een bus vertrekt om 8:00 uur en rijdt 60 km aan 40 km/h. Direct daarna rijdt hij dezelfde 60 km terug aan 60 km/h. Hoe laat komt de bus aan? Hoe laat is hij terug? Leg uit waarom de terugweg korter duurt.',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Kies de snelheid',
          prompt: 'Een vrachtwagen legt 120 km af in 2 uur. Welke constante snelheid heeft hij nodig om dezelfde 120 km in 1,5 uur af te leggen?',
          promptEmphasis: ['dezelfde 120 km', '1,5 uur'],
          options: ['60 km/h', '80 km/h', '90 km/h', '180 km/h'],
          answerIndex: 1,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
