// Wiskunde 2e graad doorstroomfinaliteit · II-WisS''-d LPD 11 (sinus, cosinus en tangens).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
const rightTriangle = () => ({
  type: 'polygon',
  vertices: [[2, 1], [8, 1], [8, 5.5]],
  vertexLabels: ['A', 'B', 'C'],
  sideLabels: ['4 cm', '3 cm', '5 cm'],
  angleLabels: [{ at: 0, text: 'α' }],
  rightAngles: [1],
  description: 'Rechthoekige driehoek ABC met een rechte hoek bij B. |AB| = 4 cm, |BC| = 3 cm en |CA| = 5 cm. Hoek A is aangeduid met α.',
})

export const board = {
  subject: 'Wiskunde',
  title: 'Hoe bereken je zijden en hoeken met sinus, cosinus en tangens?',
  objectives: [
    { prefix: 'Ik kan ', verb: 'sinus, cosinus en tangens bepalen', suffix: ' in een rechthoekige driehoek.' },
    { prefix: 'Ik kan de grondformule ', verb: 'toepassen', suffix: ' om een goniometrisch getal te berekenen.' },
    { prefix: 'Ik kan zijden en scherpe hoeken ', verb: 'berekenen', suffix: ' met behulp van sinus, cosinus en tangens.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'soh-cah-toa',
              prompt: 'In een rechthoekige driehoek: welke verhouding is de sinus van een scherpe hoek? En de cosinus? En de tangens? Gebruik de woorden overstaande, aanliggende en schuine zijde.',
              answer: 'sin α = overstaande zijde / schuine zijde; cos α = aanliggende zijde / schuine zijde; tan α = overstaande zijde / aanliggende zijde. Onthoud: SOH CAH TOA. De schuine zijde ligt tegenover de rechte hoek.',
            },
            {
              id: 'verhoudingen-6-8-10',
              prompt: 'Een rechthoekige driehoek heeft rechthoekszijden 6 cm en 8 cm en schuine zijde 10 cm. Wat is de sinus van de hoek tegenover de zijde van 6 cm? En de cosinus van die hoek?',
              answer: 'sin α = 6/10 = 3/5 = 0,6 en cos α = 8/10 = 4/5 = 0,8. Controle: 6² + 8² = 36 + 64 = 100 = 10².',
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Sinus, cosinus en tangens',
          slides: [
            {
              layout: 'title', title: 'Sinus, cosinus en tangens',
              subtitle: 'Gebruik SOH CAH TOA in rechthoekige driehoeken en de grondformule sin²α + cos²α = 1.',
            },
            {
              layout: 'predict', title: 'Kan sin α groter zijn dan 1?',
              question: 'Een rechthoekige driehoek heeft schuine zijde 10 cm en overstaande zijde 6 cm bij hoek α. Hoe groot is sin α? Kan sin α groter zijn dan 1?',
              revealText: 'sin α = overstaande / schuine = 6/10 = 3/5 = 0,6. Nee, sin α kan niet groter zijn dan 1: de overstaande zijde is altijd hoogstens even lang als de schuine zijde.',
            },
            {
              layout: 'definition', title: 'SOH CAH TOA',
              term: 'Sinus, cosinus en tangens',
              explanation: 'In een rechthoekige driehoek kies je een scherpe hoek α. De zijde tegenover α is de overstaande zijde; de zijde die aan α grenst (en niet de schuine zijde is) is de aanliggende zijde; de zijde tegenover de rechte hoek is de schuine zijde.',
              conditions: [
                'SOH: sin α = overstaande zijde / schuine zijde',
                'CAH: cos α = aanliggende zijde / schuine zijde',
                'TOA: tan α = overstaande zijde / aanliggende zijde',
                'De schuine zijde is de langste zijde en ligt tegenover de rechte hoek.',
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: hoek van 35°',
              steps: [
                { formula: String.raw`\(\cos 35^\circ = \frac{PQ}{PR} = \frac{PQ}{8}\)`, annotation: 'In △PQR is ∠Q = 90° en ∠P = 35°; PR = 8 cm is de schuine zijde.' },
                { formula: String.raw`\(PQ = 8 \cdot \cos 35^\circ \approx 6{,}55\ \text{cm}\)`, annotation: 'De aanliggende rechthoekszijde bij hoek P.' },
                { formula: String.raw`\(\sin 35^\circ = \frac{QR}{PR} = \frac{QR}{8}\)`, annotation: 'QR is de overstaande rechthoekszijde bij hoek P.' },
                { formula: String.raw`\(QR = 8 \cdot \sin 35^\circ \approx 4{,}59\ \text{cm}\)`, annotation: 'Controle met Pythagoras: 6,55² + 4,59² ≈ 64 = 8².' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: de hoek berekenen',
              steps: [
                { formula: String.raw`\(\tan \alpha = \frac{\text{overstaande}}{\text{aanliggende}} = \frac{3}{4} = 0{,}75\)`, annotation: 'Kies de verhouding waarvan je beide zijden kent.' },
                { formula: String.raw`\(\alpha = \tan^{-1}(0{,}75) \approx 36{,}87^\circ\)`, annotation: 'Met de rekenmachine: tan⁻¹ of arctan.' },
                { formula: String.raw`\(\sin \alpha = \frac{3}{5} = 0{,}6 \Rightarrow \alpha \approx 36{,}87^\circ\)`, annotation: 'Controle met de schuine zijde: sin⁻¹(0,6).' },
                { formula: String.raw`\(\cos \alpha = \frac{4}{5} = 0{,}8 \Rightarrow \alpha \approx 36{,}87^\circ\)`, annotation: 'Ook cos⁻¹(0,8) geeft dezelfde hoek.' },
              ],
            },
            {
              layout: 'steps', title: 'Bewijs van de grondformule via Pythagoras',
              steps: [
                { text: 'In een rechthoekige driehoek met rechthoekszijden a en b en schuine zijde c geldt de stelling van Pythagoras: a² + b² = c².' },
                { text: 'Deel beide leden door c² (c ≠ 0): a²/c² + b²/c² = 1.' },
                { text: 'Herschrijf als (a/c)² + (b/c)² = 1.' },
                { text: 'Voor de hoek α tegenover a geldt sin α = a/c en cos α = b/c. Daarom is sin²α + cos²α = 1.' },
                { text: 'Controle met de zijden 3, 4 en 5: (3/5)² + (4/5)² = 9/25 + 16/25 = 25/25 = 1.' },
              ],
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'SOH: sin α = overstaande / schuine',
                'CAH: cos α = aanliggende / schuine',
                'TOA: tan α = overstaande / aanliggende',
                'sin²α + cos²α = 1 voor elke hoek α.',
                'Zijde berekenen: vermenigvuldig de schuine zijde met sin α of cos α. Hoek berekenen: gebruik sin⁻¹, cos⁻¹ of tan⁻¹.',
              ],
              keyTakeaway: 'Kies altijd eerst de rechte hoek en benoem de schuine zijde; daarna kies je SOH, CAH of TOA.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Bereken in de rechthoekige driehoek', heading: 'Bekijk de driehoek en bereken.',
          prompt: 'In de figuur is hoek B een rechte hoek en is α hoek A. Reken eerst op papier en druk daarna op Controleer.',
          lab: {
            type: 'geometry',
            tasks: [
              {
                id: 'sin-alpha',
                kind: 'number',
                prompt: String.raw`Bereken \(\sin \alpha\) in de figuur. Typ een breuk of een decimaal getal.`,
                figure: rightTriangle(),
                expected: '3/5',
                hint: String.raw`\(\sin \alpha = \frac{\text{overstaande zijde}}{\text{schuine zijde}}\).`,
                explanation: String.raw`De overstaande zijde van \(\alpha\) is BC = 3 cm; de schuine zijde is AC = 5 cm. Dus \(\sin \alpha = \frac{3}{5} = 0{,}6\).`,
              },
              {
                id: 'cos-alpha',
                kind: 'number',
                prompt: String.raw`Bereken \(\cos \alpha\) in de figuur. Typ een breuk of een decimaal getal.`,
                figure: rightTriangle(),
                expected: '4/5',
                hint: String.raw`\(\cos \alpha = \frac{\text{aanliggende zijde}}{\text{schuine zijde}}\).`,
                explanation: String.raw`De aanliggende zijde van \(\alpha\) is AB = 4 cm; de schuine zijde is AC = 5 cm. Dus \(\cos \alpha = \frac{4}{5} = 0{,}8\).`,
              },
              {
                id: 'tan-alpha',
                kind: 'number',
                prompt: String.raw`Bereken \(\tan \alpha\) in de figuur. Typ een breuk of een decimaal getal.`,
                figure: rightTriangle(),
                expected: '3/4',
                hint: String.raw`\(\tan \alpha = \frac{\text{overstaande zijde}}{\text{aanliggende zijde}}\).`,
                explanation: String.raw`De overstaande zijde van \(\alpha\) is BC = 3 cm; de aanliggende zijde is AB = 4 cm. Dus \(\tan \alpha = \frac{3}{4} = 0{,}75\).`,
              },
              {
                id: 'grondformule',
                kind: 'number',
                prompt: String.raw`Bereken \(\sin^2 \alpha + \cos^2 \alpha\) met de waarden uit de figuur. Typ een getal of een breuk.`,
                figure: rightTriangle(),
                expected: '(3/5)^2 + (4/5)^2',
                hint: String.raw`Gebruik \(\sin \alpha = \frac{3}{5}\) en \(\cos \alpha = \frac{4}{5}\).`,
                explanation: String.raw`\((3/5)^2 + (4/5)^2 = 9/25 + 16/25 = 25/25 = 1\). Dat is de grondformule \(\sin^2\alpha + \cos^2\alpha = 1\).`,
              },
              {
                id: 'schuine-zijde',
                kind: 'choice',
                prompt: 'Welke zijde is in de figuur de schuine zijde ten opzichte van de rechte hoek bij B?',
                figure: rightTriangle(),
                choices: ['AB', 'BC', 'AC', 'Geen van deze'],
                answerIndex: 2,
                hint: 'De schuine zijde ligt tegenover de rechte hoek.',
                explanation: 'De rechte hoek is bij B; de zijde tegenover B is AC. AC = 5 cm is de schuine zijde (hypotenusa).',
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Bereken en controleer', heading: 'Werk in je schrift.',
          instructions: [
            'In een rechthoekige driehoek zijn de rechthoekszijden 5 cm en 12 cm en is de schuine zijde 13 cm. Bereken sin α, cos α en tan α voor de hoek α tegenover de zijde van 5 cm.',
            'In een rechthoekige driehoek zijn de zijden 6 cm, 8 cm en 10 cm. Bereken sin β voor de hoek β tegenover de zijde van 8 cm.',
            'Gegeven: sin α = 0,6 en α is een scherpe hoek. Bereken cos α met de grondformule.',
            'Een ladder van 12 m leunt tegen een muur en maakt met de grond een hoek van 35°. Bereken hoe hoog de ladder tegen de muur komt en hoe ver de voet van de muur staat. Rond af op 0,01 m.',
            'In een rechthoekige driehoek zijn de overstaande zijde 7 cm en de aanliggende zijde 24 cm. Bereken de hoek α in graden, afgerond op 0,01°.',
            'Een leerling berekent bij een rechthoekige driehoek met schuine zijde 10 cm en aanliggende zijde 8 cm: sin α = 8/10 = 0,8. Wat is fout? Geef de juiste berekening.',
          ],
          extraInstructions: [
            'In een rechthoekige driehoek is tan α = 3/4. Bereken sin α en cos α zonder de hoek te berekenen. Tip: kies overstaande zijde 3k en aanliggende zijde 4k.',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Bereken de sinus',
          prompt: String.raw`In een rechthoekige driehoek ABC met een rechte hoek bij B geldt: \(AB = 12\ \text{cm}\) en \(AC = 15\ \text{cm}\). Hoe groot is \(\sin \angle ACB\)?`,
          options: ['3/5', '4/5', '3/4', '4/3'],
          answerIndex: 1,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
