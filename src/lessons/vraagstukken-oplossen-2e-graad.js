// Wiskunde 3e jaar · II-WisS''-d LPD 2 (vraagstukken en problemen oplossen).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe zet je een vraagstuk om in een vergelijking en los je het op?',
  objectives: [
    { prefix: 'Ik kan uit een vraagstuk de gegevens halen en ', verb: 'een onbekende kiezen', suffix: '.' },
    { prefix: 'Ik kan een vergelijking of verband ', verb: 'opstellen en exact oplossen', suffix: '.' },
    { prefix: 'Ik kan mijn antwoord ', verb: 'controleren', suffix: ' in de context en met een antwoordzin geven.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'omtrek',
              prompt: String.raw`Een rechthoek is \(8\ \text{cm}\) lang en \(5\ \text{cm}\) breed. Bereken de omtrek en de oppervlakte. Welke formule gebruik je voor de omtrek?`,
              visualization: { type: 'arithmetic', expression: '2 * (8 + 5)' },
              answer: String.raw`Omtrek: \(2\cdot(8+5)=2\cdot 13=26\ \text{cm}\). Oppervlakte: \(8\cdot 5=40\ \text{cm}^2\). De formule voor de omtrek van een rechthoek is \(2\cdot(l+b)\).`,
            },
            {
              id: 'vergelijking',
              prompt: String.raw`Los de vergelijking \(3x+4=19\) op. Welke bewerking doe je eerst aan beide leden?`,
              answer: String.raw`Trek eerst aan beide leden 4 af: \(3x=19-4\), dus \(3x=15\). Deel daarna beide leden door 3: \(x=5\). Controle: \(3\cdot 5+4=15+4=19\).`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Van verhaal naar vergelijking',
          slides: [
            {
              layout: 'title', title: 'Vraagstukken oplossen',
              subtitle: 'Lees, kies een onbekende, maak een model, reken en controleer.',
            },
            {
              layout: 'predict', title: 'De omtrek van een rechthoek',
              question: 'Een rechthoek heeft omtrek 30 cm en lengte 9 cm. Wat is de breedte? Schrijf je berekening.',
              revealText: 'De omtrek is 2 · (l + b) = 30, dus 2 · (9 + b) = 30. Dan 18 + 2b = 30, dus 2b = 12 en b = 6 cm. Controle: 2 · (9 + 6) = 30 cm.',
            },
            {
              layout: 'steps', title: 'Een stappenplan voor elk vraagstuk',
              steps: [
                { text: 'Lees het vraagstuk twee keer en markeer de gegevens en de vraag. Zet bij elk gegeven de eenheid.' },
                { text: 'Kies een onbekende en geef ze een letter: bijvoorbeeld b = de breedte in cm.' },
                { text: 'Stel een vergelijking of formule op die de situatie beschrijft.' },
                { text: 'Los de vergelijking op met de balansmethode: dezelfde bewerking aan beide leden.' },
                { text: 'Controleer het antwoord in de oorspronkelijke situatie en met de eenheden.' },
                { text: 'Schrijf een antwoordzin: het antwoord, de eenheid en wat het betekent.' },
              ],
            },
            {
              layout: 'steps', title: 'Drie heuristieken die helpen',
              steps: [
                { text: 'Maak een schets en schrijf de gegevens erbij. Een tekening toont welke relatie je nodig hebt.' },
                { text: 'Probeer een getal en controleer: zo ontdek je welk verband de situatie beschrijft.' },
                { text: 'Zoek een tussenstap: wat kun je eerst berekenen om daarna de gevraagde grootheid te vinden?' },
                { text: 'Controleer met een tweede manier: vul je antwoord terug in en bereken beide leden apart.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: de omtrek van een rechthoek',
              steps: [
                { formula: String.raw`\(2\cdot(12+b)=40\)`, annotation: 'Omtrek 40 cm en lengte 12 cm; b is de breedte in cm.' },
                { formula: String.raw`\(24+2b=40\)`, annotation: 'Werk de haakjes weg.' },
                { formula: String.raw`\(2b=16\)`, annotation: 'Trek 24 af van beide leden.' },
                { formula: String.raw`\(b=8\ \text{cm}\)`, annotation: 'Controle: 2 · (12 + 8) = 40 cm.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: een vraagstuk met twee soorten personen',
              steps: [
                { formula: String.raw`\(10x+6\cdot(18-x)=140\)`, annotation: '18 personen: x volwassenen aan € 10 en de rest kinderen aan € 6. De opbrengst is € 140.' },
                { formula: String.raw`\(10x+108-6x=140\)`, annotation: 'Werk de haakjes weg: 6 · 18 = 108 en 6 · (−x) = −6x.' },
                { formula: String.raw`\(4x=32\)`, annotation: 'Vereenvoudig: 10x − 6x = 4x en 140 − 108 = 32.' },
                { formula: String.raw`\(x=8\)`, annotation: 'Er zijn 8 volwassenen en 18 − 8 = 10 kinderen. Controle: 10 · 8 + 6 · 10 = 80 + 60 = 140 euro.' },
              ],
            },
            {
              layout: 'steps', title: 'Controleer en antwoord',
              steps: [
                { text: 'Vul je antwoord terug in de oorspronkelijke formule of vergelijking en bereken beide leden.' },
                { text: 'Controleer de eenheid en of het antwoord realistisch is (een lengte of aantal kan niet negatief zijn).' },
                { text: 'Sluit af met een volledige antwoordzin: wie of wat, de waarde en de eenheid.' },
              ],
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'Markeer eerst de gegevens en de vraag; kies dan een onbekende.',
                'Zet het verhaal om in een vergelijking en los de vergelijking op met de balansmethode.',
                'Controleer in de context en geef een antwoordzin met eenheid.',
              ],
              keyTakeaway: 'Een vraagstuk is opgelost als de vergelijking, de berekening, de controle en de antwoordzin kloppen.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Reken de tussenstappen van het vraagstuk uit',
          heading: 'Stel eerst de vergelijking of het verband op papier op.',
          prompt: String.raw`Typ na elke stap de uitkomst zonder eenheid. De controle vergelijkt de exacte waarde.`,
          lab: {
            type: 'arithmetic',
            problems: [
              {
                id: 'omtrek-rechthoek',
                expression: '(34 - 2 * 10) / 2',
                steps: [
                  {
                    prompt: String.raw`Een rechthoek heeft omtrek 34 cm en lengte 10 cm. Bereken eerst de twee lengten samen: \(2\cdot 10\).`,
                    expected: '2 * 10',
                    hint: 'De omtrek bestaat uit twee lengten en twee breedten.',
                    explanation: String.raw`\(2\cdot 10=20\) cm.`,
                  },
                  {
                    prompt: String.raw`Trek die af van de omtrek: \(34-2\cdot 10\).`,
                    expected: '34 - 2 * 10',
                    hint: 'De twee breedten samen zijn even lang.',
                    explanation: String.raw`\(34-20=14\) cm: dat is \(2\cdot b\).`,
                  },
                  {
                    prompt: String.raw`Bereken één breedte: \((34-2\cdot 10):2\). Typ de uitkomst in cm.`,
                    expected: '(34 - 2 * 10) / 2',
                    hint: 'Deel 14 door 2.',
                    explanation: String.raw`\(b=14:2=7\) cm. Controle: \(2\cdot(10+7)=34\) cm.`,
                  },
                ],
              },
              {
                id: 'getal-en-kwadraat',
                expression: '5^2',
                steps: [
                  {
                    prompt: String.raw`We onderzoeken \(x^2=3x+10\) voor \(x=5\). Bereken het linkerlid: \(5^2\).`,
                    expected: '5^2',
                    hint: 'Vervang x door 5.',
                    explanation: String.raw`\(5^2=25\).`,
                  },
                  {
                    prompt: String.raw`Bereken het rechterlid: \(3\cdot 5+10\).`,
                    expected: '3 * 5 + 10',
                    hint: 'Eerst 3 · 5, daarna + 10.',
                    explanation: String.raw`\(3\cdot 5+10=15+10=25\).`,
                  },
                  {
                    prompt: String.raw`Bereken het verschil tussen beide leden: \(5^2-(3\cdot 5+10)\). Typ 0 als beide leden gelijk zijn.`,
                    expected: '5^2 - (3 * 5 + 10)',
                    hint: 'Trek het rechterlid af van het linkerlid.',
                    explanation: String.raw`\(25-25=0\), dus \(x=5\) is een oplossing van \(x^2=3x+10\).`,
                  },
                ],
              },
              {
                id: 'spaarrekening',
                expression: '800 * 1.02^2',
                steps: [
                  {
                    prompt: String.raw`Je zet € 800 op een spaarrekening aan 2% per jaar. Bereken de rente na één jaar: 2% van 800 euro.`,
                    expected: '0.02 * 800',
                    hint: '2% = 0,02.',
                    explanation: String.raw`\(0{,}02\cdot 800=16\) euro.`,
                  },
                  {
                    prompt: String.raw`Bereken het saldo na één jaar: \(800\cdot 1{,}02\).`,
                    expected: '800 * 1.02',
                    hint: '800 + 16 = 816.',
                    explanation: String.raw`\(800\cdot 1{,}02=816\) euro.`,
                  },
                  {
                    prompt: String.raw`Bereken het saldo na twee jaar met samengestelde rente: \(800\cdot 1{,}02^2\). Typ de uitkomst in euro.`,
                    expected: '800 * 1.02^2',
                    hint: String.raw`Vermenigvuldig het saldo na één jaar opnieuw met 1,02: \(816\cdot 1{,}02\).`,
                    explanation: String.raw`\(800\cdot 1{,}02^2=800\cdot 1{,}0404=832{,}32\) euro.`,
                  },
                ],
              },
              {
                id: 'gemiddelde-snelheid',
                expression: '375 / (150 / 2)',
                steps: [
                  {
                    prompt: String.raw`Een auto rijdt 150 km in 2 uur. Bereken de gemiddelde snelheid: \(150:2\). Typ de uitkomst in km/u.`,
                    expected: '150 / 2',
                    hint: 'Deel de afstand door de tijd.',
                    explanation: String.raw`\(150:2=75\) km/u.`,
                  },
                  {
                    prompt: String.raw`Hoeveel uur duurt 375 km aan 75 km/u? Bereken \(375:75\). Typ de tijd in uur.`,
                    expected: '375 / 75',
                    hint: 'Deel de afstand door de snelheid.',
                    explanation: String.raw`\(375:75=5\) uur. Controle: \(75\cdot 5=375\) km.`,
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Los de vraagstukken op',
          heading: 'Werk in je schrift. Schrijf bij elk vraagstuk een vergelijking, de berekening, een controle en een antwoordzin.',
          instructions: [
            String.raw`Een rechthoek heeft omtrek \(46\ \text{cm}\) en lengte \(15\ \text{cm}\). Bereken de breedte. Schrijf de vergelijking op en controleer.`,
            String.raw`De oppervlakte van een driehoek is \(48\ \text{cm}^2\). De basis is \(12\ \text{cm}\). Bereken de hoogte met de formule \(A=\frac{b\cdot h}{2}\).`,
            String.raw`De som van twee opeenvolgende gehele getallen is 41. Welke twee getallen zijn dat? Stel een vergelijking op.`,
            String.raw`Bij een bowlingbaan kost formule A € 6 per spel. Formule B kost € 20 inschrijving plus € 2 per spel. Vanaf hoeveel spellen is formule B goedkoper? Stel een vergelijking op en controleer.`,
            String.raw`Je zet € 1200 op een spaarrekening aan 1,5% per jaar. Bereken het saldo na één jaar en na twee jaar met samengestelde rente. Rond af op twee decimalen.`,
            String.raw`Foutenanalyse: een leerling lost \(2x+5=3x-4\) op en schrijft als oplossing \(x=1\). Controleer \(x=1\) in beide leden en verbeter de oplossing.`,
          ],
          extraInstructions: [
            String.raw`Een vader is nu 40 jaar en zijn dochter 10 jaar. Over hoeveel jaar is de vader twee keer zo oud als zijn dochter? Stel een vergelijking op en controleer.`,
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Bereken de breedte',
          prompt: String.raw`Een rechthoek heeft omtrek \(50\ \text{cm}\) en lengte \(16\ \text{cm}\). Bereken de breedte.`,
          visualization: { type: 'arithmetic', expression: '(50 - 2 * 16) / 2' },
          options: [String.raw`\(9\ \text{cm}\)`, String.raw`\(18\ \text{cm}\)`, String.raw`\(17\ \text{cm}\)`, String.raw`\(34\ \text{cm}\)`],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
