// Wiskunde 2e graad doorstroomfinaliteit · II-WisS''-d LPD 36 (waarheidstabellen).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe bepaal je met een waarheidstabel of een logische uitspraak altijd waar is?',
  objectives: [
    { prefix: 'Ik kan de waarheidswaarde van samenstellingen met ¬, ∧, ∨, ⇒ en ⇔ ', verb: 'bepalen', suffix: ' met behulp van een waarheidstabel.' },
    { prefix: 'Ik kan ', verb: 'controleren', suffix: ' of twee logische uitspraken equivalent zijn door hun waarheidstabellen te vergelijken.' },
    { prefix: 'Ik kan ', verb: 'herkennen', suffix: ' of een uitspraak een tautologie, een contradictie of geen van beide is.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'negatie-conjunctie',
              prompt: 'Als een uitspraak A waar is, wat is dan de waarheidswaarde van ¬A? En als A onwaar is? Wat is de waarheidswaarde van A ∧ B als A waar is en B onwaar?',
              answer: 'Als A waar is, is ¬A onwaar; als A onwaar is, is ¬A waar. A ∧ B is onwaar als B onwaar is: een conjunctie is alleen waar als beide delen waar zijn.',
            },
            {
              id: 'combinaties',
              prompt: 'Hoeveel verschillende combinaties van waar (W) en onwaar (O) zijn er voor twee uitspraken A en B? Schrijf ze alle vier op.',
              answer: 'Vier combinaties: (A = W, B = W), (A = W, B = O), (A = O, B = W) en (A = O, B = O). In het algemeen zijn er 2^n combinaties voor n uitspraken.',
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Vijf bewerkingen in een waarheidstabel',
          slides: [
            {
              layout: 'title', title: 'Waarheidstabellen',
              subtitle: 'De waarden van ¬A, A ∧ B, A ∨ B, A ⇒ B en A ⇔ B systematisch in een tabel.',
            },
            {
              layout: 'predict', title: 'Wat is A ⇒ B als A onwaar is?',
              question: 'A is onwaar en B is onwaar. Is de implicatie A ⇒ B dan waar of onwaar?',
              revealText: 'Waar. Een implicatie A ⇒ B is alleen onwaar als A waar is en B onwaar is. Is A onwaar, dan is de implicatie altijd waar (vacuüm waar).',
            },
            {
              layout: 'steps', title: 'De vijf basisbewerkingen',
              steps: [
                { text: '¬A (negatie): waar als A onwaar is, onwaar als A waar is.' },
                { text: 'A ∧ B (conjunctie): waar alleen als A én B waar zijn.' },
                { text: 'A ∨ B (disjunctie): waar als minstens één van beide waar is.' },
                { text: 'A ⇒ B (implicatie): onwaar alleen als A waar en B onwaar is; anders waar.' },
                { text: 'A ⇔ B (equivalentie): waar als A en B dezelfde waarheidswaarde hebben.' },
              ],
            },
            {
              layout: 'steps', title: 'De volledige tabel voor twee uitspraken (W = waar, O = onwaar)',
              steps: [
                { text: 'A = W, B = W: ¬A = O; A ∧ B = W; A ∨ B = W; A ⇒ B = W; A ⇔ B = W.' },
                { text: 'A = W, B = O: ¬A = O; A ∧ B = O; A ∨ B = W; A ⇒ B = O; A ⇔ B = O.' },
                { text: 'A = O, B = W: ¬A = W; A ∧ B = O; A ∨ B = W; A ⇒ B = W; A ⇔ B = O.' },
                { text: 'A = O, B = O: ¬A = W; A ∧ B = O; A ∨ B = O; A ⇒ B = W; A ⇔ B = W.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'A ⇒ B is hetzelfde als ¬A ∨ B',
              steps: [
                { formula: String.raw`\(A=\text{W}, B=\text{W}: \neg A \lor B = \text{O} \lor \text{W} = \text{W}\)`, annotation: 'A ⇒ B = W.' },
                { formula: String.raw`\(A=\text{W}, B=\text{O}: \neg A \lor B = \text{O} \lor \text{O} = \text{O}\)`, annotation: 'A ⇒ B = O.' },
                { formula: String.raw`\(A=\text{O}, B=\text{W}: \neg A \lor B = \text{W} \lor \text{W} = \text{W}\)`, annotation: 'A ⇒ B = W.' },
                { formula: String.raw`\(A=\text{O}, B=\text{O}: \neg A \lor B = \text{W} \lor \text{O} = \text{W}\)`, annotation: 'A ⇒ B = W. De kolommen zijn identiek: A ⇒ B ⇔ ¬A ∨ B.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'De contrapositie: A ⇒ B ⇔ ¬B ⇒ ¬A',
              steps: [
                { formula: String.raw`\(A=\text{W}, B=\text{W}: A\Rightarrow B = \text{W}\)`, annotation: '¬B = O en ¬A = O, dus ¬B ⇒ ¬A = W.' },
                { formula: String.raw`\(A=\text{W}, B=\text{O}: A\Rightarrow B = \text{O}\)`, annotation: '¬B = W en ¬A = O, dus ¬B ⇒ ¬A = O.' },
                { formula: String.raw`\(A=\text{O}, B=\text{W}: A\Rightarrow B = \text{W}\)`, annotation: '¬B = O en ¬A = W, dus ¬B ⇒ ¬A = W.' },
                { formula: String.raw`\(A=\text{O}, B=\text{O}: A\Rightarrow B = \text{W}\)`, annotation: '¬B = W en ¬A = W, dus ¬B ⇒ ¬A = W. De kolommen zijn identiek.' },
              ],
            },
            {
              layout: 'steps', title: 'Tautologie, contradictie en equivalentie',
              steps: [
                { text: 'Tautologie: altijd waar, in elke rij van de tabel W. Voorbeeld: A ∨ ¬A.' },
                { text: 'Contradictie: altijd onwaar, in elke rij O. Voorbeeld: A ∧ ¬A.' },
                { text: 'Geen van beide: soms waar, soms onwaar. Voorbeeld: A ∧ B.' },
                { text: 'Twee uitspraken zijn equivalent als hun kolommen in de waarheidstabel in elke rij gelijk zijn, bv. A ⇒ B en ¬A ∨ B.' },
                { text: 'Zo controleer je een bewering over alle gevallen: je vult alle 2^n rijen in.' },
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
          id: 'lab', kind: 'lab', title: 'Vul de waarheidstabellen in',
          heading: 'Bepaal eerst de waarheidswaarden op papier.',
          prompt: 'Vul per rij de kolom in. Klik op een cel om te wisselen tussen Waar en Onwaar. Controleer daarna.',
          lab: {
            type: 'logic',
            tasks: [
              {
                id: 'implicatie', kind: 'table',
                prompt: 'Vul de waarheidstabel voor A ⇒ B in.',
                variables: ['A', 'B'],
                columns: ['A ⇒ B'],
                rows: [
                  { values: [true, true], expected: [true] },
                  { values: [true, false], expected: [false] },
                  { values: [false, true], expected: [true] },
                  { values: [false, false], expected: [true] },
                ],
                hint: 'A ⇒ B is alleen onwaar als A waar is en B onwaar is.',
                explanation: 'Alleen in de rij A waar, B onwaar is de implicatie onwaar. In de andere gevallen is A ⇒ B waar.',
              },
              {
                id: 'disjunctie-negatie', kind: 'table',
                prompt: 'Vul de waarheidstabel voor ¬A ∨ B in.',
                variables: ['A', 'B'],
                columns: ['¬A ∨ B'],
                rows: [
                  { values: [true, true], expected: [true] },
                  { values: [true, false], expected: [false] },
                  { values: [false, true], expected: [true] },
                  { values: [false, false], expected: [true] },
                ],
                hint: 'Bereken eerst ¬A en pas daarna de disjunctie.',
                explanation: '¬A ∨ B is onwaar alleen als ¬A onwaar (A waar) en B onwaar is. Dat is dezelfde rij als bij A ⇒ B: beide uitspraken zijn equivalent.',
              },
              {
                id: 'equivalentie', kind: 'table',
                prompt: 'Vul de waarheidstabel voor A ⇔ B in.',
                variables: ['A', 'B'],
                columns: ['A ⇔ B'],
                rows: [
                  { values: [true, true], expected: [true] },
                  { values: [true, false], expected: [false] },
                  { values: [false, true], expected: [false] },
                  { values: [false, false], expected: [true] },
                ],
                hint: 'A ⇔ B is waar als A en B dezelfde waarheidswaarde hebben.',
                explanation: 'A ⇔ B is waar in de rijen W/W en O/O, en onwaar in W/O en O/W. Dat is precies wanneer (A ⇒ B) ∧ (B ⇒ A) waar is.',
              },
              {
                id: 'drie-variabelen', kind: 'table',
                prompt: 'Vul de waarheidstabel voor A ⇒ (B ∨ C) in.',
                variables: ['A', 'B', 'C'],
                columns: ['A ⇒ (B ∨ C)'],
                rows: [
                  { values: [true, true, true], expected: [true] },
                  { values: [true, true, false], expected: [true] },
                  { values: [true, false, true], expected: [true] },
                  { values: [true, false, false], expected: [false] },
                  { values: [false, true, true], expected: [true] },
                  { values: [false, true, false], expected: [true] },
                  { values: [false, false, true], expected: [true] },
                  { values: [false, false, false], expected: [true] },
                ],
                hint: 'Bereken eerst B ∨ C en daarna A ⇒ (B ∨ C).',
                explanation: 'De enige rij met A ⇒ (B ∨ C) onwaar is A waar en B ∨ C onwaar, dus B onwaar en C onwaar.',
              },
              {
                id: 'tautologie', kind: 'statement',
                prompt: 'De uitspraak A ∨ ¬A is een tautologie.',
                choices: ['Altijd waar', 'Niet altijd waar', 'Nooit waar'],
                answerIndex: 0,
                hint: 'Vul beide waarden van A in.',
                explanation: 'Als A waar is, is A ∨ ¬A waar; als A onwaar is, is ¬A waar. De disjunctie is dus altijd waar: een tautologie.',
              },
              {
                id: 'contradictie', kind: 'statement',
                prompt: 'De uitspraak A ∧ ¬A is een tautologie.',
                choices: ['Altijd waar', 'Niet altijd waar', 'Nooit waar'],
                answerIndex: 2,
                hint: 'Kan A tegelijk waar en onwaar zijn?',
                explanation: 'Als A waar is, is ¬A onwaar; als A onwaar is, is ¬A waar. In beide gevallen is A ∧ ¬A onwaar. Het is dus nooit een tautologie, maar een contradictie.',
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Bouw de tabellen', heading: 'Werk in je schrift.',
          instructions: [
            'Maak de waarheidstabel voor ¬A ∨ ¬B en vergelijk met ¬(A ∧ B). Zijn ze equivalent? Formuleer de regel van De Morgan.',
            'Maak de waarheidstabel voor A ∧ (B ∨ C) en noteer de kolom.',
            'Toon met een waarheidstabel aan dat (A ⇒ B) ∧ (B ⇒ A) equivalent is met A ⇔ B.',
            'Wat is een tautologie? Geef een voorbeeld en controleer het met een waarheidstabel. Geef daarnaast een contradictie en controleer die ook.',
            'Bepaal of (A ∨ B) ∧ ¬A equivalent is met B ∧ ¬A. Maak daarvoor de volledige waarheidstabel.',
            'Foutenanalyse bij een online formulier: het formulier geeft een foutmelding als “het wachtwoord is fout OF de e-mail is niet ingevuld”. Stel W = het wachtwoord is juist en E = de e-mail is ingevuld. Een leerling beweert: “Als W waar is en E onwaar is, is er geen foutmelding, want het wachtwoord is juist.” Klopt dat? En wat als W onwaar is en E waar? Maak de volledige waarheidstabel voor ¬W ∨ ¬E en leg uit.',
          ],
          extraInstructions: [
            'Is de uitspraak ((A ⇒ B) ∧ (B ⇒ C)) ⇒ (A ⇒ C) een tautologie? Maak de volledige waarheidstabel met drie variabelen.',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Equivalentie herkennen',
          prompt: String.raw`Welke uitspraak is equivalent met \(\neg(A \lor B)\)?`,
          options: [
            String.raw`\(\neg A \lor \neg B\)`,
            String.raw`\(\neg A \land \neg B\)`,
            String.raw`\(A \land B\)`,
            String.raw`\(A \Rightarrow B\)`,
          ],
          answerIndex: 1,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
