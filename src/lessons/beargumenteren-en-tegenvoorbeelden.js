// Wiskunde 2e graad doorstroomfinaliteit · II-WisS''-d LPD 4 (beargumenteren met eigenschappen of tegenvoorbeeld).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe bewijs je dat een uitspraak altijd waar is of weerleg je ze met één tegenvoorbeeld?',
  objectives: [
    { prefix: 'Ik kan het verschil ', verb: 'uitleggen', suffix: ' tussen een bewering en een vermoeden en aangeven wanneer een bewijs of een tegenvoorbeeld nodig is.' },
    { prefix: 'Ik kan een wiskundige uitspraak ', verb: 'beoordelen', suffix: ' met een eigenschap of met een tegenvoorbeeld.' },
    { prefix: 'Ik kan mijn redenering ', verb: 'gestructureerd opschrijven', suffix: ' met gegeven, conclusie en verantwoording.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'oneven-product',
              prompt: 'Is het product van twee oneven getallen oneven? Leg uit met een algemene schrijfwijze.',
              answer: String.raw`Ja. Schrijf de oneven getallen als \(2m+1\) en \(2n+1\). Het product is \((2m+1)(2n+1)=4mn+2m+2n+1=2(2mn+m+n)+1\): 2 keer een geheel getal plus 1, dus oneven. Voorbeeld: \(3 \cdot 5 = 15\).`,
            },
            {
              id: 'vermoeden',
              prompt: 'Een leerling meet de hoeken van één driehoek en vindt samen 180°. Is dat een bewijs dat de hoeken van elke driehoek samen 180° zijn? Leg uit.',
              answer: 'Nee. Eén meting bij één driehoek is een vermoeden: het maakt de uitspraak aannemelijk, maar bewijst niets voor alle driehoeken. Een bewijs redeneert voor alle gevallen, bijvoorbeeld met een algemene eigenschap.',
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Eigenschap of tegenvoorbeeld',
          slides: [
            {
              layout: 'title', title: 'Beargumenteren met eigenschappen of tegenvoorbeeld',
              subtitle: 'Een bewering geldt voor alle gevallen; één tegenvoorbeeld weerlegt ze.',
            },
            {
              layout: 'predict', title: 'Is één voorbeeld genoeg?',
              question: 'Je controleert de uitspraak “voor elk geheel getal n is n² − n deelbaar door 2” voor n = 1, 2, 3 en 4. Klopt het voor elke waarde? Mag je nu besluiten dat de uitspraak voor alle gehele getallen geldt?',
              revealText: 'De controle klopt voor 1, 2, 3 en 4 (0, 2, 6, 12), maar voorbeelden bewijzen nog niets voor alle getallen. Met de eigenschap n² − n = n(n − 1) zie je: van twee opeenvolgende gehele getallen is er altijd één even, dus het product is altijd even.',
            },
            {
              layout: 'steps', title: 'Bewering, vermoeden en tegenvoorbeeld',
              steps: [
                { text: 'Een bewering is een uitspraak die waar of onwaar is, vaak voor alle getallen of figuren: “voor elk geheel getal n …”.' },
                { text: 'Een vermoeden is een uitspraak die je nog niet bewezen hebt. Voorbeelden maken een vermoeden aannemelijk, maar bewijzen het niet.' },
                { text: 'Een tegenvoorbeeld is één geval waarvoor de voorwaarde geldt en het besluit niet. Eén tegenvoorbeeld weerlegt een universele uitspraak onmiddellijk.' },
                { text: 'Een bewijs met een eigenschap vertaalt de situatie naar een algemene vorm en geldt voor alle gevallen.' },
              ],
            },
            {
              layout: 'steps', title: 'Vier uitspraken beoordelen',
              steps: [
                { text: 'De som van twee oneven getallen is even: waar. (2m+1) + (2n+1) = 2(m+n+1).' },
                { text: 'Alle priemgetallen zijn oneven: niet waar. Tegenvoorbeeld: 2 is priem en even.' },
                { text: 'Als x² > 4, dan x > 2: niet waar. Tegenvoorbeeld: x = −3, want (−3)² = 9 > 4 maar −3 > 2 is onwaar.' },
                { text: 'Voor elk reëel getal a is a² ≥ a: niet waar. Tegenvoorbeeld: a = 1/2, want (1/2)² = 1/4 &lt; 1/2.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt bewijs: de som van twee oneven getallen is even',
              steps: [
                { formula: String.raw`\(n=2m+1,\ p=2k+1\)`, annotation: 'm en k zijn willekeurige gehele getallen: niet één geval, maar alle oneven getallen.' },
                { formula: String.raw`\(n+p=(2m+1)+(2k+1)\)` },
                { formula: String.raw`\(=2m+2k+2\)` },
                { formula: String.raw`\(=2(m+k+1)\)`, annotation: 'm + k + 1 is een geheel getal, dus de som is even.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt tegenvoorbeeld: x² > 4 ⇒ x > 2?',
              steps: [
                { formula: String.raw`\(x=-3\)`, annotation: 'Kies een concreet getal.' },
                { formula: String.raw`\(x^2=(-3)^2=9\)`, annotation: '9 > 4: de voorwaarde is vervuld.' },
                { formula: String.raw`\(-3>2\)`, annotation: 'Onwaar: −3 is kleiner dan 2. Het gevolg is dus onwaar.' },
                { formula: String.raw`\(x^2>4 \not\Rightarrow x>2\)`, annotation: 'Eén tegenvoorbeeld volstaat om de uitspraak te weerleggen.' },
              ],
            },
            {
              layout: 'steps', title: 'Zo schrijf je een gestructureerd argument',
              steps: [
                { text: 'Geef het gegeven: wat is de voorwaarde (bv. x is een reëel getal met x² > 4)?' },
                { text: 'Geef de conclusie: wat zou daaruit moeten volgen (bv. x > 2)?' },
                { text: 'Bij een bewijs: schrijf de algemene vorm (2m+1, 2k+1, x, …) en reken of redeneer tot de conclusie.' },
                { text: 'Bij een tegenvoorbeeld: kies één concreet geval, controleer dat het gegeven geldt en dat de conclusie niet geldt.' },
                { text: 'Besluit: de uitspraak is waar (bewezen) of niet altijd waar (tegenvoorbeeld).' },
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
          id: 'lab', kind: 'lab', title: 'Beoordeel of weerleg',
          heading: 'Zoek eerst op papier naar een eigenschap of een tegenvoorbeeld.',
          prompt: 'Beoordeel elke uitspraak. Bij de twee tegenvoorbeeld-opgaven typ je één concreet getal dat de uitspraak weerlegt.',
          lab: {
            type: 'logic',
            tasks: [
              {
                id: 'som-oneven', kind: 'statement',
                prompt: 'De som van twee oneven getallen is even.',
                choices: ['Altijd waar', 'Niet altijd waar', 'Nooit waar'],
                answerIndex: 0,
                hint: 'Schrijf elk oneven getal als 2m + 1 en tel op.',
                explanation: '(2m+1) + (2k+1) = 2m + 2k + 2 = 2(m+k+1). Dat is 2 keer een geheel getal, dus altijd even.',
              },
              {
                id: 'priemgetallen', kind: 'statement',
                prompt: 'Alle priemgetallen zijn oneven.',
                choices: ['Altijd waar', 'Niet altijd waar', 'Nooit waar'],
                answerIndex: 1,
                hint: 'Kijk ook naar het kleinste priemgetal.',
                explanation: '2 is een priemgetal en 2 is even. De uitspraak is dus niet altijd waar; 2 is een tegenvoorbeeld.',
              },
              {
                id: 'x2-groter-dan-4', kind: 'counterexample',
                prompt: 'Voor elk reëel getal n geldt: als n² > 4, dan n > 2. Geef een getal n dat de uitspraak weerlegt.',
                variable: 'n',
                valid: 'n^2 > 4 and n <= 2',
                hint: 'Zoek een negatief getal waarvan het kwadraat groter is dan 4.',
                explanation: 'n = −3: (−3)² = 9 > 4, maar −3 ≤ 2. De uitspraak is dus niet altijd waar. Ook −4 of −5 werken.',
              },
              {
                id: 'a2-groter-dan-a', kind: 'counterexample',
                prompt: 'Voor elk reëel getal a is a² ≥ a. Geef een getal a dat de uitspraak weerlegt.',
                variable: 'a',
                valid: 'a^2 < a',
                hint: 'Kijk eens tussen 0 en 1, bijvoorbeeld een getal met één decimaal.',
                explanation: 'a = 0,5: a² = 0,25 en 0,25 < 0,5. De uitspraak a² ≥ a is dus onwaar. Elk getal tussen 0 en 1 werkt.',
              },
              {
                id: 'een-voorbeeld-geen-bewijs', kind: 'statement',
                prompt: 'Om te bewijzen dat de som van twee even getallen even is voor alle even getallen, is één voorbeeld zoals 4 + 6 = 10 voldoende.',
                choices: ['Ja, één kloppend voorbeeld is voldoende.', 'Nee, een voorbeeld maakt een uitspraak alleen aannemelijk; een bewijs geldt voor alle gevallen.', 'Nee, je hebt minstens honderd voorbeelden nodig.'],
                answerIndex: 1,
                hint: 'Denk aan het verschil tussen een vermoeden en een bewijs.',
                explanation: 'Eén voorbeeld (of veel voorbeelden) maakt een algemene uitspraak alleen aannemelijk. Om te bewijzen schrijf je bijvoorbeeld n = 2m en p = 2k en toon je n + p = 2(m + k).',
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Bewijs of weerleg', heading: 'Werk in je schrift.',
          instructions: [
            'Bewijs of weerleg: de som van drie opeenvolgende gehele getallen is deelbaar door 3.',
            'Onderzoek: voor elk reëel getal x geldt x² ≥ 2x. Is dat altijd waar? Geef een tegenvoorbeeld als het niet waar is.',
            'Bewijs of weerleg beide richtingen: “Als een positief geheel getal op 0 eindigt, dan is het deelbaar door 2 en door 5.” En omgekeerd: “Als een positief geheel getal deelbaar is door 2 en door 5, dan eindigt het op 0.”',
            'Is de uitspraak “Alle vierhoeken met vier gelijke zijden zijn vierkanten” waar? Geef een tegenvoorbeeld of bewijs. Bedenk een ruit met zijden van 5 cm en hoeken van 60° en 120°.',
            'Een leerling controleert “alle priemgetallen zijn oneven” bij 3, 5, 7, 11 en 13 en besluit dat de uitspraak waar is. Welke redeneerfout maakt de leerling? Verbeter met een tegenvoorbeeld.',
            'In een klas zijn de punten van twee groepjes: groep A: 4 en 10 (gemiddelde 7); groep B: 6 en 6 (gemiddelde 6). Een leerling besluit: “Dus elke leerling van groep A scoorde hoger dan elke leerling van groep B.” Is dat besluit juist? Geef een tegenvoorbeeld en verklaar.',
          ],
          extraInstructions: [
            'Onderzoek voor welke gehele getallen n geldt dat n² − n deelbaar is door 2. Bewijs je antwoord met een eigenschap.',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Zoek het tegenvoorbeeld',
          prompt: String.raw`Een leerling beweert: “Voor elk reëel getal \(x\) geldt \(x^2 \ge x + 1\).” Welk getal is een tegenvoorbeeld?`,
          options: [
            String.raw`\(x=-2\)`,
            String.raw`\(x=-1\)`,
            String.raw`\(x=1\)`,
            String.raw`\(x=2\)`,
          ],
          answerIndex: 2,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
