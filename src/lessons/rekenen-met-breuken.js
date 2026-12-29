// Wiskunde 1e jaar · geïnspireerd op Nando 1 M14 (rekenen met breuken).
// Alle voorbeelden, opdrachten en antwoorden zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe tel je breuken met verschillende noemers op en trek je ze af?',
  objectives: [
    { prefix: 'Ik kan breuken ', verb: 'gelijknamig maken', suffix: ' door teller en noemer met hetzelfde getal te vermenigvuldigen.' },
    { prefix: 'Ik kan breuken met verschillende noemers ', verb: 'optellen en aftrekken', suffix: ' met een exacte uitkomst.' },
    { prefix: 'Ik kan ', verb: 'uitleggen', suffix: ' waarom een afgeronde decimaal niet exact gelijk is aan een breuk.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Reken met wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'zelfde-noemer',
              prompt: 'Bereken de som en leg uit waarom de noemer 7 blijft.',
              visualization: { type: 'arithmetic', expression: '2/7 + 3/7' },
              answer: String.raw`\(\frac{5}{7}\). Je hebt 2 zevenden en 3 zevenden: samen 5 zevenden. De stukjes zijn even groot, dus je telt alleen de tellers op: \(2+3=5\). De noemer 7 blijft staan.`,
            },
            {
              id: 'gelijkwaardig',
              prompt: String.raw`Zijn \(\frac{2}{3}\) en \(\frac{6}{9}\) even groot? Leg uit.`,
              answer: String.raw`Ja. \(\frac{2}{3}=\frac{2\cdot3}{3\cdot3}=\frac{6}{9}\). Je vermenigvuldigt teller en noemer met hetzelfde getal 3, dus de waarde blijft gelijk.`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Maak gelijknamig en reken exact',
          slides: [
            { layout: 'title', title: 'Rekenen met breuken', subtitle: 'Maak gelijknamig, reken exact en vergelijk de waarde.' },
            {
              layout: 'predict', title: 'Mag je tellers en noemers gewoon optellen?',
              question: 'Een leerling schrijft 1/2 + 1/5 = 2/7. Klopt dat?',
              revealText: 'Nee. 1/2 = 5/10 en 1/5 = 2/10, dus 1/2 + 1/5 = 7/10. Noemers mag je niet optellen: de stukjes moeten eerst even groot zijn.',
            },
            {
              layout: 'steps', title: 'Wat ken je al, wat is nieuw?',
              steps: [
                { text: 'Voorkennis: breuken met dezelfde noemer tel je op of trek je af door alleen de tellers te bewerken. De noemer blijft.' },
                { text: 'Voorkennis: gelijkwaardige breuken zoals 2/10 en 1/5 hebben dezelfde waarde.' },
                { text: 'Nieuw: bij verschillende noemers maak je de breuken eerst gelijknamig met een gemeenschappelijke noemer.' },
                { text: 'Ook bij een negatieve breuk of een negatief resultaat werkt dezelfde methode: rationale getallen kunnen positief of negatief zijn.' },
              ],
            },
            {
              layout: 'steps', title: 'Zo maak je breuken gelijknamig',
              steps: [
                { text: 'Kies een gemeenschappelijke noemer, bij voorkeur het kleinste gemeenschappelijke veelvoud (k.g.v.) van de noemers.' },
                { text: 'Vermenigvuldig teller én noemer met hetzelfde getal. De waarde blijft gelijk: 2/5 = (2 · 2)/(5 · 2) = 4/10.' },
                { text: 'Vervang de breuken en tel daarna alleen de tellers op of trek ze af. De noemer blijft staan.' },
                { text: 'Typ een breuk online als teller/noemer, bijvoorbeeld 5/8. De controle vergelijkt de exacte waarde.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Optellen: maak eerst gelijknamig',
              steps: [
                { formula: String.raw`\(\frac{2}{5}+\frac{1}{2}\)`, annotation: 'De noemers 5 en 2 verschillen. Het k.g.v. van 5 en 2 is 10.' },
                { formula: String.raw`\(\frac{2}{5}=\frac{2\cdot2}{5\cdot2}=\frac{4}{10}\)`, annotation: 'Vermenigvuldig teller en noemer met 2.' },
                { formula: String.raw`\(\frac{1}{2}=\frac{1\cdot5}{2\cdot5}=\frac{5}{10}\)`, annotation: 'Vermenigvuldig teller en noemer met 5.' },
                { formula: String.raw`\(\frac{4}{10}+\frac{5}{10}=\frac{9}{10}\)`, annotation: 'Tel alleen de tellers op: 4 + 5 = 9. De noemer blijft 10.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Aftrekken: maak eerst gelijknamig',
              steps: [
                { formula: String.raw`\(\frac{7}{8}-\frac{1}{2}\)`, annotation: 'De noemers 8 en 2 verschillen. 8 is een veelvoud van 2, dus kies noemer 8.' },
                { formula: String.raw`\(\frac{1}{2}=\frac{1\cdot4}{2\cdot4}=\frac{4}{8}\)`, annotation: 'Vermenigvuldig teller en noemer met 4.' },
                { formula: String.raw`\(\frac{7}{8}-\frac{4}{8}=\frac{3}{8}\)`, annotation: 'Trek alleen de tellers af: 7 - 4 = 3. De noemer blijft 8.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Negatief resultaat',
              steps: [
                { formula: String.raw`\(\frac{3}{8}-\frac{5}{6}\)`, annotation: 'De noemers 8 en 6 verschillen. Het k.g.v. van 8 en 6 is 24.' },
                { formula: String.raw`\(\frac{3}{8}=\frac{3\cdot3}{8\cdot3}=\frac{9}{24}\)`, annotation: 'Vermenigvuldig teller en noemer met 3.' },
                { formula: String.raw`\(\frac{5}{6}=\frac{5\cdot4}{6\cdot4}=\frac{20}{24}\)`, annotation: 'Vermenigvuldig teller en noemer met 4.' },
                { formula: String.raw`\(\frac{9}{24}-\frac{20}{24}=-\frac{11}{24}\)`, annotation: 'Trek de tellers af: 9 - 20 = -11. De uitkomst is negatief, want 5/6 is groter dan 3/8.' },
              ],
            },
            {
              layout: 'steps', title: 'Exact of afgerond?',
              steps: [
                { text: 'Een breuk is een exact getal: 2/3 is precies twee derden.' },
                { text: 'Als decimaal is 2/3 = 0,666…: een repeterende decimaal, dus geen eindige decimaal is exact gelijk.' },
                { text: '0,67 is dus niet exact gelijk aan 2/3. Het lab aanvaardt een breuk of een exacte decimaal: 0,5 is bijvoorbeeld precies 1/2.' },
                { text: 'Gelijke waarden mag je ook anders schrijven: 4/10 = 2/5. Vereenvoudigen oefen je op papier in B2.' },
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
          id: 'lab', kind: 'lab', title: 'Maak gelijknamig en reken',
          heading: 'Maak eerst gelijknamig op papier.',
          prompt: 'Werk op papier vóór je typt. De controle vergelijkt alleen de exacte waarde: een gelijkwaardige schrijfwijze wordt ook als juist aanvaard, ook als de opdracht een bepaalde noemer vraagt.',
          lab: {
            type: 'arithmetic',
            problems: [
              {
                id: 'gelijknamig-optellen',
                expression: '1/3 + 1/6',
                steps: [
                  {
                    prompt: String.raw`Werk eerst op papier: \(\frac{1}{3}=\frac{?}{6}\). Noteer de breuk met noemer 6 in je schrift en typ daarna de exacte waarde voor de controle. Een gelijkwaardige schrijfwijze wordt ook aanvaard.`,
                    expected: '1/3',
                    hint: 'De noemer moet 6 worden. Vermenigvuldig teller en noemer met hetzelfde getal.',
                    explanation: String.raw`\(\frac{1}{3}=\frac{1\cdot2}{3\cdot2}=\frac{2}{6}\). Teller en noemer zijn met 2 vermenigvuldigd; de waarde bleef gelijk.`,
                  },
                  {
                    prompt: String.raw`Noteer de som met noemer 6 in je schrift: \(\frac{2}{6}+\frac{1}{6}\). Typ de exacte uitkomst.`,
                    expected: '1/2',
                    hint: 'Tel alleen de tellers op. De noemer blijft staan.',
                    explanation: String.raw`\(\frac{2}{6}+\frac{1}{6}=\frac{3}{6}=\frac{1}{2}\). De breuken \(\frac{3}{6}\) en \(\frac{1}{2}\) hebben dezelfde exacte waarde.`,
                  },
                ],
              },
              {
                id: 'gelijknamig-aftrekken',
                expression: '3/4 - 1/6',
                steps: [
                  {
                    prompt: String.raw`Werk eerst op papier: \(\frac{3}{4}=\frac{?}{12}\). Noteer de breuk met noemer 12 in je schrift en typ daarna de exacte waarde voor de controle.`,
                    expected: '3/4',
                    hint: 'De noemer 4 moet 12 worden. Vermenigvuldig teller en noemer met hetzelfde getal.',
                    explanation: String.raw`\(\frac{3}{4}=\frac{3\cdot3}{4\cdot3}=\frac{9}{12}\).`,
                  },
                  {
                    prompt: String.raw`Schrijf \(\frac{1}{6}\) in je schrift met noemer 12: \(\frac{1}{6}=\frac{?}{12}\). Typ de exacte waarde.`,
                    expected: '1/6',
                    hint: 'De noemer 6 moet 12 worden. Vermenigvuldig teller en noemer met hetzelfde getal.',
                    explanation: String.raw`\(\frac{1}{6}=\frac{1\cdot2}{6\cdot2}=\frac{2}{12}\).`,
                  },
                  {
                    prompt: String.raw`Trek nu af: \(\frac{9}{12}-\frac{2}{12}\). Typ de exacte breuk als teller/noemer, niet een afgeronde decimaal.`,
                    expected: '7/12',
                    hint: 'Trek alleen de tellers af. De noemer 12 blijft staan; typ de exacte breuk.',
                    explanation: String.raw`\(\frac{9}{12}-\frac{2}{12}=\frac{7}{12}\). Als decimaal is dit \(0{,}5833\ldots\): een repeterende decimaal. De exacte uitkomst is \(\frac{7}{12}\).`,
                  },
                ],
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Oefen en pas toe',
          heading: 'Maak gelijknamig en reken in je schrift.',
          instructions: [
            String.raw`Bereken \(\frac{1}{4}+\frac{1}{6}\). Schrijf de gelijknamige breuken op. Leg uit waarom 0,42 niet exact gelijk is aan de uitkomst.`,
            String.raw`Bereken \(\frac{5}{6}-\frac{2}{15}\). Schrijf de gelijknamige breuken op. Geef de uitkomst in de eenvoudigste vorm.`,
            String.raw`Bereken \(\frac{1}{2}+\frac{1}{4}+\frac{1}{8}\). Leg uit welke gemeenschappelijke noemer je hebt gekozen.`,
            String.raw`Bereken \(\frac{1}{4}-\frac{2}{3}\). Is de uitkomst positief of negatief? Verklaar je antwoord.`,
            String.raw`Bereken \(-\frac{1}{5}+\frac{1}{2}\). Schrijf de uitkomst in de eenvoudigste vorm.`,
            String.raw`Een fles bevat \(\frac{3}{4}\) liter sap. Je schenkt \(\frac{2}{5}\) liter in een glas. Hoeveel liter sap blijft er in de fles? Bereken exact en geef een antwoordzin.`,
          ],
          extraInstructions: [
            String.raw`Bereken \(\frac{2}{6}+\frac{1}{3}\). Schrijf de uitkomst eerst met noemer 6 en daarna in de eenvoudigste vorm. Leg uit waarom beide schrijfwijzen hetzelfde getal voorstellen.`,
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Bereken de som',
          prompt: 'Bereken de som exact.',
          visualization: { type: 'arithmetic', expression: '2/3 + 3/4' },
          options: [
            String.raw`\(\frac{5}{7}\)`,
            String.raw`\(\frac{11}{12}\)`,
            String.raw`\(\frac{17}{12}\)`,
            String.raw`\(\frac{5}{12}\)`,
          ],
          answerIndex: 2,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
