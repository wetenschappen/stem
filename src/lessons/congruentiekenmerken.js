// Wiskunde 1e graad A-stroom · I-Wis-a LPD 24 (congruentiekenmerken van driehoeken).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
const figure = (left, right, description) => ({
  type: 'congruence',
  triangles: [left, right],
  description,
})

export const board = {
  subject: 'Wiskunde',
  title: 'Hoe bewijs je dat twee driehoeken congruent zijn?',
  objectives: [
    { prefix: 'Ik kan de congruentiekenmerken ', verb: 'herkennen', suffix: ' ZZZ, ZHZ, HZH en ZZ90°.' },
    { prefix: 'Ik kan ', verb: 'onderzoeken', suffix: ' of twee driehoeken congruent zijn en de congruentie met ≅ noteren.' },
    { prefix: 'Ik kan uit een congruentie ', verb: 'besluiten', suffix: ' dat overeenkomstige zijden en hoeken even groot zijn.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'congruent-betekenis',
              prompt: 'Wanneer zijn twee figuren congruent? Welk symbool gebruik je?',
              answer: 'Twee figuren zijn congruent als ze precies dezelfde vorm en grootte hebben: alle overeenkomstige zijden en hoeken zijn even groot. Je kunt de ene figuur door verschuiven, draaien of spiegelen op de andere leggen. Het symbool is ≅, bijvoorbeeld △ABC ≅ △DEF. Let op de volgorde: A hoort bij D, B bij E en C bij F.',
            },
            {
              id: 'twee-zijden-hoek',
              prompt: 'Je kent van twee driehoeken twee zijden en de ingesloten hoek. Kun je besluiten dat ze congruent zijn? Waarom?',
              answer: 'Ja, als de overeenkomstige twee zijden even lang zijn en de hoek ertussen even groot is, zijn de driehoeken congruent: dat is het kenmerk ZHZ. De derde zijde ligt dan vast, want de twee cirkelbogen met de gegeven stralen snijden in precies één punt.',
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Congruentiekenmerken van driehoeken',
          slides: [
            {
              layout: 'title', title: 'Congruentiekenmerken van driehoeken',
              subtitle: 'Herken ZZZ, ZHZ, HZH en ZZ90° en gebruik het symbool ≅.',
            },
            {
              layout: 'predict', title: 'Twee gelijke zijden: genoeg?',
              question: 'Twee driehoeken hebben twee gelijke zijden. Zijn ze daarmee congruent?',
              revealText: 'Nee. Als de ingesloten hoek verschilt, is de derde zijde verschillend. Je hebt een derde gegeven nodig: de derde zijde (ZZZ), de ingesloten hoek (ZHZ), twee hoeken met de ingesloten zijde (HZH) of een rechte hoek met schuine zijde en rechthoekszijde (ZZ90°).',
            },
            {
              layout: 'definition', title: 'Congruente driehoeken',
              term: 'Congruente driehoeken',
              explanation: 'Twee driehoeken zijn congruent als alle overeenkomstige zijden en hoeken even groot zijn. Je schrijft △ABC ≅ △DEF: de volgorde geeft de overeenkomst aan (A ↔ D, B ↔ E, C ↔ F).',
              conditions: [
                'Overeenkomstige zijden zijn even lang.',
                'Overeenkomstige hoeken zijn even groot.',
                'Je kunt de ene driehoek door verschuiven, draaien of spiegelen op de andere leggen.',
              ],
            },
            {
              layout: 'properties', title: 'De vier congruentiekenmerken',
              properties: [
                { label: 'ZZZ', value: 'Drie overeenkomstige zijden zijn even lang.' },
                { label: 'ZHZ', value: 'Twee zijden en de ingesloten hoek zijn gelijk.' },
                { label: 'HZH', value: 'Twee hoeken en de ingesloten zijde zijn gelijk.' },
                { label: 'ZZ90°', value: 'Bij twee rechthoekige driehoeken zijn de schuine zijde en één rechthoekszijde gelijk.' },
                { label: 'Niet voldoende', value: 'Twee zijden en een niet-ingesloten hoek (ZZH) of alleen drie even grote hoeken bewijzen geen congruentie.' },
              ],
            },
            {
              layout: 'steps', title: 'Waarom werken de kenmerken?',
              steps: [
                { text: 'ZZZ: met de drie zijlengtes snijden de twee cirkelbogen met de gegeven stralen elkaar in precies één punt. De driehoek ligt volledig vast.' },
                { text: 'ZHZ: twee zijden en de ingesloten hoek leggen het derde hoekpunt vast; daardoor is ook de derde zijde bepaald.' },
                { text: 'HZH: de derde hoek is 180° − de som van de twee gegeven hoeken. De ingesloten zijde tussen de twee gegeven hoeken legt daarna de grootte vast.' },
                { text: 'ZZ90°: met de schuine zijde c en één rechthoekszijde a volgt de andere rechthoekszijde uit Pythagoras: b² = c² − a². Daarna zijn alle drie zijden gelijk.' },
                { text: 'Elk kenmerk bepaalt de hele driehoek: vorm én grootte.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: overeenkomstige gegevens',
              steps: [
                { formula: String.raw`\(\triangle ABC \cong \triangle DEF\)`, annotation: 'De volgorde van de letters geeft de overeenkomst aan.' },
                { formula: String.raw`\(AB = DE = 6\ \text{cm}\)`, annotation: 'Overeenkomstige zijden zijn even lang.' },
                { formula: String.raw`\(\angle B = \angle E = 90^\circ\)`, annotation: 'Overeenkomstige hoeken zijn even groot.' },
                { formula: String.raw`\(AC = DF = 10\ \text{cm}\)`, annotation: 'De schuine zijde komt overeen met de schuine zijde.' },
              ],
            },
            {
              layout: 'steps', title: 'Zo herken je het juiste kenmerk',
              steps: [
                { text: 'Markeer in beide driehoeken de gegevens: streepjes voor gelijke zijden, boogjes voor gelijke hoeken, een vierkantje voor 90°.' },
                { text: 'Drie zijden gekend? → ZZZ.' },
                { text: 'Twee zijden en de hoek daartussen? → ZHZ.' },
                { text: 'Twee hoeken en de zijde daartussen? → HZH.' },
                { text: 'Twee rechthoekige driehoeken met gelijke schuine zijde en één rechthoekszijde? → ZZ90°.' },
                { text: 'Let op de volgorde van de letters in △ABC ≅ △DEF: A hoort bij D, B bij E en C bij F.' },
              ],
            },
            {
              layout: 'comparison', title: 'Congruent en gelijkvormig',
              left: {
                title: 'Congruent (≅)',
                content: 'Zelfde vorm en zelfde grootte.<br>Alle overeenkomstige zijden en hoeken zijn even groot.<br>Bewijs met ZZZ, ZHZ, HZH of ZZ90°.',
                example: '△ABC ≅ △DEF betekent AB = DE, BC = EF en CA = FD.',
              },
              right: {
                title: 'Gelijkvormig',
                content: 'Zelfde vorm, maar niet noodzakelijk dezelfde grootte.<br>Overeenkomstige hoeken zijn even groot en de zijden zijn evenredig.<br>Een vergroting of verkleining geeft een gelijkvormige figuur.',
                example: 'Driehoeken met zijden 3, 4, 5 en 6, 8, 10 zijn gelijkvormig maar niet congruent.',
              },
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'ZZZ: drie overeenkomstige zijden gelijk.',
                'ZHZ: twee zijden en de ingesloten hoek gelijk.',
                'HZH: twee hoeken en de ingesloten zijde gelijk.',
                'ZZ90°: rechthoekige driehoeken met gelijke schuine zijde en één gelijke rechthoekszijde.',
                '△ABC ≅ △DEF: let op de volgorde van de hoekpunten.',
              ],
              keyTakeaway: 'ZZH (twee zijden en een niet-ingesloten hoek) is geen congruentiekenmerk.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Kies het congruentiekenmerk', heading: 'Vergelijk de gegevens in beide driehoeken.',
          prompt: 'Bekijk de twee figuren aandachtig. Welk kenmerk past? Kies en druk op Controleer.',
          lab: {
            type: 'geometry',
            tasks: [
              {
                id: 'zzz-5-6-7',
                kind: 'choice',
                prompt: 'Van twee driehoeken zijn de zijden gegeven. Zijn de driehoeken congruent? Welk congruentiekenmerk gebruik je?',
                figure: figure(
                  { vertexLabels: ['A', 'B', 'C'], sideLabels: ['5 cm', '6 cm', '7 cm'] },
                  { vertexLabels: ['D', 'E', 'F'], sideLabels: ['5 cm', '6 cm', '7 cm'] },
                  'Twee driehoeken ABC en DEF. Van elke driehoek zijn de drie zijden gegeven: 5 cm, 6 cm en 7 cm.',
                ),
                choices: ['ZZZ', 'ZHZ', 'HZH', 'ZZ90°'],
                answerIndex: 0,
                hint: 'Je kent van beide driehoeken alle drie de zijden.',
                explanation: String.raw`AB = DE = 5 cm, BC = EF = 6 cm en CA = FD = 7 cm. De drie overeenkomstige zijden zijn gelijk: \(\triangle ABC \cong \triangle DEF\) volgens ZZZ.`,
              },
              {
                id: 'zhz-4-6-50',
                kind: 'choice',
                prompt: 'Zijn de driehoeken ABC en DEF congruent? Welk congruentiekenmerk pas je toe?',
                figure: figure(
                  {
                    vertexLabels: ['A', 'B', 'C'], sideLabels: ['4 cm', '?', '6 cm'],
                    angleLabels: [{ at: 0, text: '50°' }],
                  },
                  {
                    vertexLabels: ['D', 'E', 'F'], sideLabels: ['4 cm', '?', '6 cm'],
                    angleLabels: [{ at: 0, text: '50°' }],
                  },
                  'Twee driehoeken ABC en DEF. In elke driehoek zijn twee zijden gegeven (4 cm en 6 cm) en de hoek tussen die twee zijden (50°). De derde zijde is onbekend.',
                ),
                choices: ['ZZZ', 'ZHZ', 'HZH', 'ZZ90°'],
                answerIndex: 1,
                hint: 'Kijk naar de twee zijden en de hoek daartussen.',
                explanation: String.raw`AB = DE = 4 cm, AC = DF = 6 cm en \(\angle A = \angle D = 50^\circ\), de hoek tussen die twee zijden. Volgens ZHZ is \(\triangle ABC \cong \triangle DEF\).`,
              },
              {
                id: 'hzh-60-70',
                kind: 'choice',
                prompt: 'Zijn de driehoeken ABC en DEF congruent? Welk congruentiekenmerk pas je toe?',
                figure: figure(
                  {
                    vertexLabels: ['A', 'B', 'C'], sideLabels: ['?', '5 cm', '?'],
                    angleLabels: [{ at: 1, text: '60°' }, { at: 2, text: '70°' }],
                  },
                  {
                    vertexLabels: ['D', 'E', 'F'], sideLabels: ['?', '5 cm', '?'],
                    angleLabels: [{ at: 1, text: '60°' }, { at: 2, text: '70°' }],
                  },
                  'Twee driehoeken ABC en DEF. In elke driehoek zijn twee hoeken gegeven (60° bij B en E, 70° bij C en F) en de zijde tussen die twee hoeken (5 cm). De andere zijden zijn onbekend.',
                ),
                choices: ['ZZZ', 'ZHZ', 'HZH', 'ZZ90°'],
                answerIndex: 2,
                hint: 'Kijk naar de twee hoeken en de zijde daartussen.',
                explanation: String.raw`In beide driehoeken zijn twee hoeken gelijk (60° en 70°) en is de ingesloten zijde gelijk: BC = EF = 5 cm. Volgens HZH is \(\triangle ABC \cong \triangle DEF\). De derde hoek is \(180^\circ - 60^\circ - 70^\circ = 50^\circ\).`,
              },
              {
                id: 'zz90-6-10',
                kind: 'choice',
                prompt: 'Beide driehoeken zijn rechthoekig. Zijn ze congruent? Welk congruentiekenmerk pas je toe?',
                figure: figure(
                  {
                    vertexLabels: ['A', 'B', 'C'], sideLabels: ['6 cm', '?', '10 cm'],
                    rightAngles: [1],
                  },
                  {
                    vertexLabels: ['D', 'E', 'F'], sideLabels: ['6 cm', '?', '10 cm'],
                    rightAngles: [1],
                  },
                  'Twee rechthoekige driehoeken ABC en DEF met een rechte hoek bij B en bij E. In elke driehoek is één rechthoekszijde 6 cm en de schuine zijde 10 cm. De andere rechthoekszijde is onbekend.',
                ),
                choices: ['ZZZ', 'ZHZ', 'HZH', 'ZZ90°'],
                answerIndex: 3,
                hint: 'De schuine zijde en één rechthoekszijde zijn gelijk.',
                explanation: String.raw`De schuine zijden AC = DF = 10 cm en één rechthoekszijde AB = DE = 6 cm zijn gelijk; de rechte hoek ligt bij B en E. Volgens ZZ90° is \(\triangle ABC \cong \triangle DEF\). Met Pythagoras is BC = EF = 8 cm.`,
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Bewijs en besluit', heading: 'Werk in je schrift.',
          instructions: [
            'Van driehoeken ABC en DEF weet je: AB = DE = 7 cm, BC = EF = 5 cm en CA = FD = 6 cm. Zijn ze congruent? Schrijf de congruentie met het symbool ≅.',
            'Van driehoeken ABC en DEF weet je: AB = DE = 5 cm, ∠A = ∠D = 40° en AC = DF = 8 cm. Welk kenmerk gebruik je? Welke zijde komt overeen met BC?',
            'Van driehoeken ABC en DEF weet je: ∠A = ∠D = 55°, ∠B = ∠E = 65° en AB = DE = 4 cm. Welk kenmerk gebruik je? Hoe groot zijn de derde hoeken?',
            'Een timmerman zaagt twee rechthoekige driehoeken met schuine zijde 13 cm en één rechthoekszijde 5 cm. Zijn ze congruent? Hoe lang is de andere rechthoekszijde?',
            'Twee driehoeken hebben zijden 4 cm en 6 cm en een hoek van 30° die niet tussen die twee zijden ligt. Kun je besluiten dat ze congruent zijn? Leg uit.',
            'Een leerling ziet dat ∠A = ∠D = 50° en ∠B = ∠E = 60° en besluit dat △ABC ≅ △DEF. Wat is fout? Wat ontbreekt?',
          ],
          extraInstructions: [
            'Leg uit waarom ZZ90° werkt. Gebruik de stelling van Pythagoras: in een rechthoekige driehoek geldt a² + b² = c² met c de schuine zijde. Als c en één rechthoekszijde a gelijk zijn in beide driehoeken, is de andere rechthoekszijde b ook gelijk. Waarom?',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Welk kenmerk past?',
          prompt: String.raw`In \(\triangle ABC\) en \(\triangle DEF\) geldt: \(\angle A = \angle D = 65^\circ\), \(\angle B = \angle E = 45^\circ\) en \(AC = DF = 8\ \text{cm}\). Welk congruentiekenmerk kun je gebruiken?`,
          options: ['ZZZ', 'ZHZ', 'HZH', 'ZZ90°'],
          answerIndex: 2,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
