// Wiskunde 2e jaar · geïnspireerd door Nando 2 M9 (omgekeerd evenredige
// verbanden). Alle voorbeelden, opdrachten en antwoorden zijn eigen materiaal.
const model = {
  type: 'inverse-proportion',
  c: 12,
  x: 3,
  xMin: 1,
  xMax: 12,
  step: 1,
  domain: [0, 13],
  range: [0, 13],
  symbolX: 'l',
  symbolY: 'b',
  nameX: 'lengte',
  nameY: 'breedte',
  unitX: 'cm',
  unitY: 'cm',
  xLabel: 'l (cm)',
  yLabel: 'b (cm)',
  tableValues: [1, 2, 3, 4, 6, 12],
}

export const board = {
  subject: 'Wiskunde',
  title: 'Hoe herken je een omgekeerd evenredig verband?',
  objectives: [
    {
      prefix: 'Ik kan ',
      verb: 'herkennen',
      suffix: ' of twee grootheden omgekeerd evenredig zijn door hun product te berekenen.',
    },
    {
      prefix: 'Ik kan een ontbrekende breedte ',
      verb: 'berekenen',
      suffix: ' met het constante product of met de formule b = oppervlakte ÷ l.',
    },
    {
      prefix: 'Ik kan het verschil met een recht evenredig verband ',
      verb: 'uitleggen',
      suffix: ' met een voorbeeld.',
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
              id: 'oppervlakte',
              prompt: String.raw`Een rechthoek is \(6\ \text{cm}\) lang en \(2\ \text{cm}\) breed. Hoe groot is de oppervlakte? Wat gebeurt er met de oppervlakte als je alleen de lengte verdubbelt?`,
              promptEmphasis: ['oppervlakte'],
              answer: String.raw`De oppervlakte is \(\text{lengte} \cdot \text{breedte} = 6 \cdot 2 = 12\ \text{cm}^2\). Als alleen de lengte verdubbelt van \(6\ \text{cm}\) naar \(12\ \text{cm}\) en de breedte \(2\ \text{cm}\) blijft, wordt de oppervlakte \(12 \cdot 2 = 24\ \text{cm}^2\): ze verdubbelt.`,
            },
            {
              id: 'prijs-per-schrift',
              prompt: 'Een pakket van 3 schriften kost €6. Hoeveel kost een pakket van 5 schriften als elk schrift even duur blijft? Welk quotiënt blijft gelijk?',
              promptEmphasis: ['quotiënt'],
              answer: 'Eén schrift kost 6 ÷ 3 = €2. Vijf schriften kosten 5 × 2 = €10. Het quotiënt prijs ÷ aantal blijft gelijk: 6 ÷ 3 = 2 en 10 ÷ 5 = 2. Daarom is dit een recht evenredig verband: als het aantal schriften groter wordt, wordt de prijs in dezelfde verhouding groter.',
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Een constant product',
          slides: [
            {
              layout: 'title',
              title: 'Omgekeerd evenredig verband',
              subtitle: 'Een vaste oppervlakte verbindt lengte en breedte.',
            },
            {
              layout: 'predict',
              title: 'Voorspel de breedte',
              question: 'Een rechthoek heeft oppervlakte 12 cm² en lengte 3 cm. Hoe breed is hij? Wat gebeurt er met de breedte als de lengte verdubbelt naar 6 cm?',
              revealText: 'Bij l = 3 cm is b = 12 ÷ 3 = 4 cm. Bij l = 6 cm is b = 12 ÷ 6 = 2 cm. De lengte verdubbelt, maar de breedte halveert. Het product l · b = 12 cm² blijft gelijk.',
            },
            {
              layout: 'steps',
              title: 'Eerst een uitgewerkt voorbeeld',
              steps: [
                { text: 'Een rechthoek heeft een vaste oppervlakte van 12 cm². Voor elke lengte l hoort er precies één breedte b bij: l · b = 12, dus b = 12 ÷ l.' },
                { text: 'Kies l = 2 cm. Dan is b = 12 ÷ 2 = 6 cm. Controle: 2 cm × 6 cm = 12 cm².' },
                { text: 'Kies l = 4 cm. Dan is b = 12 ÷ 4 = 3 cm. Controle: 4 cm × 3 cm = 12 cm².' },
                { text: 'Het product l · b is altijd 12 cm². Daarom is het verband omgekeerd evenredig: als l groter wordt, wordt b kleiner.' },
              ],
            },
            {
              layout: 'value-table',
              title: 'Waardentabel: vaste oppervlakte 12 cm²',
              formula: 'l · b = 12',
              xLabel: 'l (cm)',
              yLabel: 'b (cm)',
              rows: [
                { x: '1', y: '12' },
                { x: '2', y: '6' },
                { x: '3', y: '4', highlight: true },
                { x: '4', y: '3' },
                { x: '6', y: '2' },
                { x: '12', y: '1' },
              ],
              calculation: 'l · b = 3 · 4 = 12 cm²',
              note: 'In elke kolom is l · b = 12 cm². Verdubbelt l, dan halveert b.',
            },
            {
              layout: 'equation-solver',
              title: 'Bereken de ontbrekende breedte',
              steps: [
                {
                  formula: String.raw`\(l \cdot b = 12\)`,
                  annotation: 'De oppervlakte van de rechthoek is vast: 12 cm².',
                },
                {
                  formula: String.raw`\(b = \dfrac{12}{l}\)`,
                  annotation: 'Deel de oppervlakte door de lengte.',
                },
                {
                  formula: String.raw`\(l = 2\ \text{cm} \Rightarrow b = \dfrac{12}{2} = 6\ \text{cm}\)`,
                  annotation: String.raw`Controle: \(2 \cdot 6 = 12\ \text{cm}^2\).`,
                },
                {
                  formula: String.raw`\(l = 5\ \text{cm} \Rightarrow b = \dfrac{12}{5} = 2{,}4\ \text{cm}\)`,
                  annotation: String.raw`Controle: \(5 \cdot 2{,}4 = 12\ \text{cm}^2\).`,
                },
              ],
            },
            {
              layout: 'steps',
              title: 'Omgekeerd evenredig of recht evenredig?',
              steps: [
                { text: 'Recht evenredig: het quotiënt y ÷ x blijft gelijk. Voorbeeld: 3 schriften kosten €6, 6 schriften kosten €12.' },
                { text: 'Omgekeerd evenredig: het product x · y blijft gelijk. Bij oppervlakte 12 cm² is l · b = 12.' },
                { text: 'Bereken bij minstens twee koppels het product. Is het telkens 12 cm², dan is het verband omgekeerd evenredig.' },
                { text: 'Let op de eenheden: lengte en breedte in cm, oppervlakte in cm².' },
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
          id: 'lab', kind: 'lab', title: 'Onderzoek de rechthoek van 12 cm²',
          heading: 'Verander de lengte van de rechthoek.', headingEmphasis: ['lengte'],
          prompt: String.raw`Voorspel eerst: als je de lengte \(l\) verdubbelt, wat gebeurt er dan met de breedte \(b\)? Schuif daarna met de schuifregelaar en controleer of het product \(l \cdot b\) gelijk blijft aan \(12\ \text{cm}^2\). Noteer je voorspelling en je controle in je schrift.`,
          promptEmphasis: ['Voorspel', 'verdubbelt', 'product'],
          lab: { ...model },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Oefen en pas toe',
          heading: 'Werk in je schrift. Schrijf bij elke opgave het product of quotiënt dat je controleert.',
          headingEmphasis: ['product', 'quotiënt'],
          instructions: [
            'Een rechthoek heeft oppervlakte 12 cm². Vul aan voor l = 1, 2, 3, 4, 6 en 12 cm: bereken telkens b = 12 ÷ l. Schrijf de eenheid cm bij elke breedte.',
            'Een rechthoek heeft oppervlakte 20 cm². Bereken de breedte voor l = 4 cm, l = 5 cm en l = 10 cm. Bereken telkens l · b en controleer of je 20 cm² krijgt.',
            'Een rechthoek is 8 cm lang en 3 cm breed. Bereken de oppervlakte. De lengte wordt 12 cm en de oppervlakte blijft gelijk. Bereken de nieuwe breedte en controleer met het product.',
            'Onderzoek of deze koppels bij een omgekeerd evenredig verband passen. Bereken telkens het product: (a) l = 2 cm en b = 9 cm, daarna l = 3 cm en b = 6 cm; (b) l = 2 cm en b = 9 cm, daarna l = 4 cm en b = 3 cm. Leg uit.',
            'Een pakket van 4 schriften kost €12. Wat kost een pakket van 7 schriften bij dezelfde prijs per schrift? Welk kenmerk blijft constant: het quotiënt of het product? Is dit recht evenredig of omgekeerd evenredig?',
            'Een rechthoekige moestuin heeft oppervlakte 48 m². Hij is 8 m lang. Bereken de breedte. Bij dezelfde oppervlakte wordt de tuin 12 m lang. Bereken de nieuwe breedte en geef een antwoordzin.',
            'Ontwerp zelf drie verschillende rechthoeken met oppervlakte 36 cm². Geef telkens lengte en breedte in cm, bereken het product en leg uit waarom de breedte kleiner wordt als de lengte groter wordt.',
          ],
          instructionEmphasis: [
            ['12 cm²', 'eenheid cm'],
            ['20 cm²', 'controleer'],
            ['oppervlakte blijft gelijk', 'nieuwe breedte', 'product'],
            ['product', 'Leg uit'],
            ['quotiënt of het product', 'recht evenredig of omgekeerd evenredig'],
            ['48 m²', 'nieuwe breedte', 'antwoordzin'],
            ['drie verschillende rechthoeken', 'product', 'waarom'],
          ],
          extraInstructions: [
            'Een rechthoek heeft oppervlakte 18 cm². Maak een tabel voor l = 1, 2, 3, 6 en 9 cm. Teken de punten (l; b) in een assenstelsel met beide assen van 0 tot 18 cm. Leg uit waarom de grafiek daalt en de assen niet raakt.',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Kies de breedte',
          prompt: 'Een rechthoek heeft een vaste oppervlakte. Bij een lengte van 4 cm hoort een breedte van 9 cm. Welke breedte hoort bij een lengte van 6 cm?',
          promptEmphasis: ['vaste oppervlakte', 'lengte van 6 cm'],
          options: ['13,5 cm', '6 cm', '7 cm', '54 cm'],
          answerIndex: 1,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
