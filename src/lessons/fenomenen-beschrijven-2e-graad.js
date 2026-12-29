// Wiskunde 3e jaar · II-WisS''-d LPD 1 (fenomenen beschrijven).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe beschrijf je een fenomeen met een wiskundig model?',
  objectives: [
    { prefix: 'Ik kan een fenomeen ', verb: 'herkennen', suffix: ' als lineair, kwadratisch, omgekeerd evenredig of een verhouding.' },
    { prefix: 'Ik kan bij een fenomeen de passende formule ', verb: 'opstellen', suffix: ' en een waarde berekenen.' },
    { prefix: 'Ik kan formule, tabel, grafiek en betekenis in een context ', verb: 'met elkaar vergelijken', suffix: '.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'zaalverhuur',
              prompt: String.raw`Een sportzaal kost € 15 vast plus € 6 per uur. Hoeveel kost 4 uur? Welke formule past bij de prijs \(p\) in functie van het aantal uren \(t\)?`,
              visualization: { type: 'arithmetic', expression: '6 * 4 + 15' },
              answer: String.raw`\(6\cdot 4+15=24+15=39\). Vier uur kost € 39. De formule is \(p(t)=6t+15\): € 15 vast en € 6 per uur. Dat is een lineair verband.`,
            },
            {
              id: 'vaste-oppervlakte',
              prompt: String.raw`Een rechthoek heeft een vaste oppervlakte van \(24\ \text{cm}^2\). Bereken de breedte als de lengte \(6\ \text{cm}\) is en als de lengte \(8\ \text{cm}\) is. Wat gebeurt er met de breedte als de lengte groter wordt?`,
              answer: String.raw`Bij \(l=6\ \text{cm}\): \(b=24:6=4\ \text{cm}\). Bij \(l=8\ \text{cm}\): \(b=24:8=3\ \text{cm}\). Het product \(l\cdot b=24\ \text{cm}^2\) blijft gelijk: als de lengte groter wordt, wordt de breedte kleiner. Dat is een omgekeerd evenredig verband \(b=\frac{24}{l}\).`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Van fenomeen naar model',
          slides: [
            {
              layout: 'title', title: 'Fenomenen beschrijven',
              subtitle: 'Van een situatie naar een formule, een tabel en een grafiek.',
            },
            {
              layout: 'predict', title: 'Een taxirit',
              question: 'Een taxirit kost € 3 startprijs en € 2 per kilometer. Hoeveel betaal je voor 10 km? En voor 20 km? Verdubbelt de prijs als de rit verdubbelt?',
              revealText: '10 km: 2 · 10 + 3 = 23 euro. 20 km: 2 · 20 + 3 = 43 euro. De prijs verdubbelt niet (23 wordt 43), want de startprijs van € 3 blijft er altijd bij. Het model is de lineaire functie f(x) = 2x + 3 met x het aantal km.',
            },
            {
              layout: 'steps', title: 'Welk model past bij welk fenomeen?',
              steps: [
                { text: 'Lineair verband: een vaste startwaarde plus een vast bedrag per eenheid, f(x) = ax + b. Voorbeelden: taxirit, abonnement, zaalverhuur.' },
                { text: 'Kwadratisch verband: de grootheid verandert met het kwadraat, f(x) = ax² + bx + c. Voorbeelden: de hoogte van een vallend voorwerp h(t) = 20t − 5t², de vorm van een brugboog.' },
                { text: 'Omgekeerd evenredig verband: het product van twee grootheden blijft constant, f(x) = c/x. Voorbeelden: vaste oppervlakte l · b = 60, tijd = afstand : snelheid.' },
                { text: 'Verhouding of percentage: gemiddelde snelheid = afstand : tijd; korting = percentage × prijs.' },
              ],
            },
            {
              layout: 'value-table', title: 'Waardentabel bij de taxirit',
              formula: 'f(x) = 2x + 3',
              xLabel: 'x (km)', yLabel: 'f(x) (euro)',
              rows: [
                { x: '0', y: '3' },
                { x: '2', y: '7' },
                { x: '4', y: '11' },
                { x: '6', y: '15' },
                { x: '8', y: '19', highlight: true },
              ],
              calculation: 'f(8) = 2 · 8 + 3 = 19',
              note: 'Per 2 km komt er € 4 bij. De grafiek is een rechte die de y-as snijdt in (0; 3).',
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: de taxirit',
              steps: [
                { formula: String.raw`\(f(x)=2x+3\)`, annotation: 'x is het aantal km, f(x) is de prijs in euro.' },
                { formula: String.raw`\(f(8)=2\cdot 8+3=19\)`, annotation: 'Een rit van 8 km kost € 19.' },
                { formula: String.raw`\(2x+3=25\)`, annotation: 'Welke afstand hoort bij € 25? Stel de vergelijking op.' },
                { formula: String.raw`\(2x=22\ \Rightarrow\ x=11\)`, annotation: 'Voor € 25 rijd je 11 km.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: een vallend voorwerp',
              steps: [
                { formula: String.raw`\(h(t)=20t-5t^2\)`, annotation: 'h is de hoogte in meter, t is de tijd in seconde.' },
                { formula: String.raw`\(h(3)=20\cdot 3-5\cdot 3^2\)`, annotation: 'Vervang t door 3.' },
                { formula: String.raw`\(h(3)=60-45\)`, annotation: '20 · 3 = 60 en 5 · 3² = 5 · 9 = 45.' },
                { formula: String.raw`\(h(3)=15\ \text{m}\)`, annotation: 'Na 3 seconden is het voorwerp 15 m hoog.' },
              ],
            },
            {
              layout: 'steps', title: 'Van fenomeen naar formule, tabel en grafiek',
              steps: [
                { text: 'Benoem de twee grootheden: wat verandert er en wat moet je berekenen? Kies bij elke grootheid de eenheid.' },
                { text: 'Zoek het type verband: is er een vaste startwaarde (lineair), verandert het met het kwadraat (kwadratisch), blijft het product constant (omgekeerd evenredig) of is het een verhouding?' },
                { text: 'Stel de formule op en controleer de eenheden.' },
                { text: 'Maak een tabel met enkele waarden en zet de punten in een assenstelsel.' },
                { text: 'Lees de gevraagde waarde af of bereken ze met de formule. Sluit af met een antwoordzin en een eenheid.' },
              ],
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'Lineair: f(x) = ax + b — een vaste startwaarde en een constante toename.',
                'Kwadratisch: f(x) = ax² + bx + c — de verandering gaat met het kwadraat.',
                'Omgekeerd evenredig: f(x) = c/x — het product blijft constant.',
                'Verhouding: gemiddelde snelheid = afstand : tijd.',
              ],
              keyTakeaway: 'Eerst herken je het model, daarna bereken je met de formule en controleer je in de context.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Bereken met het model',
          heading: 'Bereken eerst op papier en typ dan de uitkomst.',
          prompt: String.raw`Kies bij elke opgave het juiste model (lineair, omgekeerd evenredig, kwadratisch of een verhouding). Typ na elke stap de uitkomst zonder eenheid. De controle vergelijkt de exacte waarde.`,
          lab: {
            type: 'arithmetic',
            problems: [
              {
                id: 'taxirit',
                expression: '2 * 8 + 3',
                steps: [
                  {
                    prompt: String.raw`Een taxirit kost € 3 startprijs en € 2 per km. Bereken eerst de ritprijs zonder starttarief: \(2\cdot 8\).`,
                    expected: '2 * 8',
                    hint: 'Vermenigvuldig het tarief per km met het aantal km.',
                    explanation: String.raw`\(2\cdot 8=16\) euro.`,
                  },
                  {
                    prompt: String.raw`Tel de startprijs erbij: \(2\cdot 8+3\). Typ de prijs in euro zonder eenheid.`,
                    expected: '2 * 8 + 3',
                    hint: String.raw`\(16+3=19\).`,
                    explanation: String.raw`\(f(8)=2\cdot 8+3=19\) euro.`,
                  },
                ],
              },
              {
                id: 'vaste-oppervlakte',
                expression: '60 / 12',
                steps: [
                  {
                    prompt: String.raw`Een rechthoek heeft oppervlakte \(60\ \text{cm}^2\) en lengte \(12\ \text{cm}\). Bereken de breedte: \(60:12\). Typ de uitkomst in cm.`,
                    expected: '60 / 12',
                    hint: 'De oppervlakte is lengte maal breedte: zoek het getal dat maal 12 gelijk is aan 60.',
                    explanation: String.raw`\(60:12=5\), dus de breedte is 5 cm.`,
                  },
                  {
                    prompt: String.raw`Controleer: bereken \(l\cdot b=12\cdot 5\). Typ de uitkomst in cm².`,
                    expected: '12 * 5',
                    hint: 'Vermenigvuldig de lengte met de breedte.',
                    explanation: String.raw`\(12\cdot 5=60\ \text{cm}^2\): het product blijft constant.`,
                  },
                ],
              },
              {
                id: 'vallend-voorwerp',
                expression: '20 * 3 - 5 * 3^2',
                steps: [
                  {
                    prompt: String.raw`De hoogte van een voorwerp is \(h(t)=20t-5t^2\) in meter. Bereken eerst de macht: \(3^2\).`,
                    expected: '3^2',
                    hint: String.raw`\(3\cdot 3\).`,
                    explanation: String.raw`\(3^2=9\).`,
                  },
                  {
                    prompt: String.raw`Bereken \(20\cdot 3\).`,
                    expected: '20 * 3',
                    hint: 'Vermenigvuldig 20 met 3.',
                    explanation: String.raw`\(20\cdot 3=60\).`,
                  },
                  {
                    prompt: String.raw`Bereken nu de hoogte na 3 s: \(20\cdot 3-5\cdot 3^2\). Typ de uitkomst in meter.`,
                    expected: '20 * 3 - 5 * 3^2',
                    hint: String.raw`Eerst \(5\cdot 9=45\), daarna \(60-45\).`,
                    explanation: String.raw`\(h(3)=20\cdot 3-5\cdot 3^2=60-45=15\) m.`,
                  },
                ],
              },
              {
                id: 'gemiddelde-snelheid',
                expression: '240 / 3',
                steps: [
                  {
                    prompt: String.raw`Een auto rijdt 240 km in 3 uur. Bereken de gemiddelde snelheid: \(240:3\). Typ de uitkomst in km/u.`,
                    expected: '240 / 3',
                    hint: 'Deel de afstand door de tijd.',
                    explanation: String.raw`\(240:3=80\), dus 80 km/u.`,
                  },
                  {
                    prompt: String.raw`Controleer: bereken de afstand bij 80 km/u gedurende 3 uur: \(80\cdot 3\).`,
                    expected: '80 * 3',
                    hint: 'Snelheid maal tijd geeft afstand.',
                    explanation: String.raw`\(80\cdot 3=240\) km: de controle klopt.`,
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Kies het model en bereken',
          heading: 'Werk in je schrift. Noteer bij elke opgave het type verband en een antwoordzin met eenheid.',
          instructions: [
            String.raw`Een taxibedrijf rekent € 4 startprijs en € 1,50 per km. Stel de formule op voor de prijs \(p\) van een rit van \(x\) km. Bereken de prijs voor 10 km. Hoeveel km rij je voor € 25?`,
            String.raw`Een rechthoek heeft oppervlakte \(72\ \text{cm}^2\). Bereken de breedte bij een lengte van 9 cm en bij een lengte van 12 cm. Stel de formule op. Wat gebeurt er met de breedte als de lengte halveert?`,
            String.raw`Een bal valt van \(45\ \text{m}\) hoogte. Zijn hoogte is \(h(t)=45-5t^2\) (meter, \(t\) in seconden). Bereken \(h(2)\) en \(h(3)\). Wanneer raakt de bal de grond?`,
            String.raw`Een treinkaart kost € 18. De prijs stijgt met 4%. Bereken de nieuwe prijs en de vermenigvuldigingsfactor.`,
            String.raw`Foutenanalyse: een leerling beweert: “Bij \(f(x)=3x+5\) verdubbelt \(f(x)\) ook als \(x\) verdubbelt.” Klopt dat? Controleer met \(x=2\) en \(x=4\).`,
            String.raw`Sportclub A vraagt € 25 inschrijving plus € 5 per les. Sportclub B vraagt € 45 inschrijving plus € 3 per les. Stel beide formules op. Bij hoeveel lessen kosten ze evenveel? Hoeveel betaal je dan?`,
          ],
          extraInstructions: [
            String.raw`De remweg van een auto is bij benadering \(s=0{,}01v^2\) (in meter), met \(v\) in km/u. Bereken de remweg bij 40, 60 en 80 km/u. Wat gebeurt er met de remweg als de snelheid verdubbelt van 40 naar 80 km/u?`,
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Bereken de hoogte van de boog',
          prompt: String.raw`Een boog heeft de vorm \(y=-0{,}5x^2+4x\) (\(x\) en \(y\) in meter). Hoe hoog is de boog bij \(x=4\ \text{m}\)?`,
          visualization: { type: 'arithmetic', expression: '-0.5 * 4^2 + 4 * 4' },
          options: [String.raw`\(8\ \text{m}\)`, String.raw`\(24\ \text{m}\)`, String.raw`\(14\ \text{m}\)`, String.raw`\(-8\ \text{m}\)`],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
