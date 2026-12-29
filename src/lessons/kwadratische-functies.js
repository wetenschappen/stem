// Wiskunde 4e jaar · geïnspireerd door Nando 4 M3. Alle proeven en figuren zijn eigen.
const domain = [-4.5, 6.5]
const range = [-5.5, 1.5]
const model = { p: 1, q: -2, domain, range }

export const board = {
  subject: 'Wiskunde',
  title: 'Wat verandert aan een parabool als a verandert?',
  objectives: [
    { prefix: 'Ik kan de openingsrichting ', verb: 'voorspellen', suffix: ' met het teken van a.' },
    { prefix: 'Ik kan de breedte ', verb: 'vergelijken', suffix: ' met |a|.' },
    { prefix: 'Ik kan ', verb: 'verklaren', suffix: ' waarom de top op zijn plaats blijft.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Lees de top af', thinkSeconds: 40,
          questions: [
            {
              id: 'top', prompt: 'Lees de top T af.',
              visualization: {
                type: 'quadratic-function', ...model, a: 1,
                description: 'Assenstelsel met gelijke schalen. Een parabool opent omhoog; de top is aangeduid met T.',
              },
              answer: 'T(1; −2). Lees eerst horizontaal de x-coördinaat af, daarna verticaal de y-coördinaat.',
            },
            {
              id: 'invoeren', prompt: String.raw`Wat krijg je voor \((x-1)^2\) als \(x=1\)? En als \(x=2\)?`,
              answer: String.raw`Bij \(x=1\) krijg je \(0^2=0\). Bij \(x=2\) krijg je \(1^2=1\).`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Verander alleen a',
          slides: [
            { layout: 'title', title: 'Kwadratische functies', subtitle: 'Eén vaste top, verschillende parabolen.' },
            {
              layout: 'quadratic-figure', title: 'Het teken bepaalt de richting',
              figure: {
                ...model, a: -1, reference: 1,
                description: 'Assenstelsel met gelijke schalen. Streeplijn: de parabool bij a = 1. Volle lijn: de parabool bij a = −1. Beide hebben top T(1; −2).',
              },
              caption: String.raw`Streeplijn: \(a=1\), een dalparabool. Volle lijn: \(a=-1\), een bergparabool. De breedte blijft gelijk.`,
            },
            {
              layout: 'quadratic-figure', title: 'De absolute waarde bepaalt de breedte',
              figure: {
                ...model, a: 2, reference: 1,
                description: 'Assenstelsel met gelijke schalen. Streeplijn: de parabool bij a = 1. Volle lijn: de parabool bij a = 2. Beide hebben top T(1; −2).',
              },
              caption: String.raw`Streeplijn: \(a=1\). Volle lijn: \(a=2\). Eén eenheid naast T ligt de volle lijn twee eenheden hoger dan T. De parabool is smaller.`,
            },
            {
              layout: 'steps', title: 'Waarom blijft de top staan?',
              steps: [
                { text: 'Neem f(x) = a(x − 1)² − 2. Vul x = 1 in.' },
                { text: 'De kwadraatterm is dan nul. Voor elke a geldt f(1) = −2.' },
                { text: 'Voor a ≠ 0 is T(1; −2) het laagste of hoogste punt. Bij a = 0 krijg je de horizontale rechte y = −2: die heeft geen top.' },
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
          id: 'lab', kind: 'lab', title: 'Voorspel en test', heading: 'Voorspel wat er verandert.',
          lab: { type: 'quadratic-function', ...model },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Bereken en schets', heading: 'Vergelijk de grafieken in je schrift.',
          instructions: [
            String.raw`Neem \(f(x)=a(x+1)^2+3\). Bereken voor \(a=-1\) en \(a=-2\) de functiewaarden bij \(x=-2,\ -1\) en \(0\).`,
            String.raw`Schets beide grafieken en noteer hun top. Leg met \((x+1)^2\) uit waarom de top op dezelfde plaats blijft.`,
            'Welke parabool is smaller? Gebruik de functiewaarden om uit te leggen waarom.',
            String.raw`Bereken wat van het voorschrift overblijft bij \(a=0\). Schets ook die grafiek en leg uit waarom ze geen top heeft.`,
          ],
          extraInstructions: [String.raw`Kies een waarde voor \(a\) waarvoor de parabool omhoog opent en smaller is dan bij \(a=-2\). Leg uit waarom je keuze werkt.`],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Vergelijk twee parabolen', prompt: 'Hoe opent de volle parabool en hoe breed is ze vergeleken met de streeplijn?',
          visualization: {
            type: 'quadratic-function', ...model, p: -1, q: -1, a: -2, reference: -1,
            description: 'Assenstelsel met gelijke schalen. Twee krommen met dezelfde top T(−1; −1): een volle lijn en een streeplijn. Bij x = 0 en x = −2 ligt de volle lijn op y = −3 en de streeplijn op y = −2.',
          },
          options: ['Dalparabool, smaller.', 'Bergparabool, breder.', 'Bergparabool, smaller.', 'Dalparabool, even breed.'],
          answerIndex: 2,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
