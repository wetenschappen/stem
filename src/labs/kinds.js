// Gedeelde metadata van de beschikbare labactiviteiten.
// Geen Vue-imports: scripts/lesson-contract.mjs leest dit bestand rechtstreeks in Node.
export const labTypes = {
  'linear-function': {
    label: 'Eerstegraadsfunctie f(x) = ax + b',
    defaults: {
      a: 1,
      b: 0,
      aMin: -4,
      aMax: 4,
      bMin: -6,
      bMax: 6,
      step: 0.5,
      domain: [-6, 6],
      range: [-6, 6],
      tableValues: [-2, -1, 0, 1, 2],
    },
  },
  statistics: {
    label: 'Gemiddelde en mediaan bij een gewijzigde waarde',
    defaults: {
      values: [2, 4, 4, 6, 9],
      domain: [0, 20],
      axisLabel: 'Waarde',
      changeIndex: 4,
      alternatives: [14, 19],
    },
  },
  transformations: {
    label: 'Spiegeling, translatie, rotatie en puntspiegeling op een rooster',
    defaults: {
      grid: [14, 6], points: [[2, 2], [5, 2], [4, 4]], limits: { x: [1, 3], y: [1, 4] },
      rules: [{ kind: 'reflection', axis: 'vertical', at: 7 }, { kind: 'translation', vector: [7, 1] }],
    },
  },
  equations: {
    label: 'Eerstegraadsvergelijkingen stap voor stap',
    defaults: { problems: [{ left: [3, -2], right: [0, 10] }, { left: [2, 3], right: [5, -4] }] },
  },
  'number-line': {
    label: 'Getallen plaatsen en vergelijken op de getallenas',
    defaults: { tasks: [{ kind: 'place', domain: [-2, 2], divisions: 4, start: 0, target: -3 }] },
  },
  'quadratic-function': {
    label: 'Kwadratische functie met vaste top',
    defaults: { p: 1, q: -2, domain: [-4.5, 6.5], range: [-5.5, 1.5] },
  },
  'linear-system': {
    label: 'Stelsel van twee eerstegraadsvergelijkingen',
    defaults: {
      first: { a: 1, b: 1 },
      second: { a: -1, b: 5 },
      domain: [-3.75, 8.75],
      range: [-2.75, 6.75],
      step: 0.5,
    },
  },
  'inverse-proportion': {
    label: 'Omgekeerd evenredig verband y = c/x',
    defaults: {
      c: 100,
      cOptions: [],
      bothBranches: false,
      x: 10,
      xMin: 1,
      xMax: 20,
      step: 1,
      domain: [0, 20],
      range: [0, 100],
      symbolX: 'x',
      symbolY: 'y',
      nameX: 'x',
      nameY: 'y',
      unitX: '',
      unitY: '',
      xLabel: 'x',
      yLabel: 'y',
      tableValues: [2, 5, 10, 20],
    },
  },
  arithmetic: {
    label: 'Reken een uitdrukking exact uit',
    defaults: {
      problems: [
        {
          id: 'product-eerst',
          expression: '-8 + (-2) * 3',
          steps: [
            {
              prompt: 'Bereken eerst de vermenigvuldiging: (-2) * 3.',
              expected: '(-2) * 3',
              hint: 'Negatief × positief = negatief.',
              explanation: '(-2) * 3 = -6.',
            },
            {
              prompt: 'Vervang (-2) * 3 door -6 en bereken: -8 + (-6).',
              expected: '-8 + (-6)',
              hint: 'Tel twee negatieve getallen op.',
              explanation: '-8 + (-6) = -14.',
            },
          ],
        },
      ],
    },
  },
  histogram: {
    label: 'Metingen groeperen in klassen en een histogram opbouwen',
    defaults: {
      classes: [
        { lower: 0, upper: 10 },
        { lower: 10, upper: 20 },
        { lower: 20, upper: 30 },
        { lower: 30, upper: 40 },
      ],
      values: [8, 12, 15, 20, 22, 25, 28, 30, 32, 35, 37, 39],
      questions: [{
        prompt: 'Hoeveel metingen zitten in de klasse [20, 30[?',
        answer: 4,
        hint: 'Tel de metingen die minstens 20 en minder dan 30 zijn.',
        explanation: String.raw`In de klasse [20, 30[ liggen 20, 22, 25 en 28: dat zijn 4 metingen. De hoogte van de derde staaf is dus 4.`,
      }],
      xLabel: 'tijd (min)',
      yLabel: 'frequentie',
    },
  },
  angles: {
    label: 'Bereken een onbekende hoek uit de figuur',
    defaults: {
      tasks: [{
        prompt: 'Bereken hoek 2.',
        rays: [0, 48, 180, 228],
        arcs: [
          { from: 0, to: 1, label: '1 = 48°' },
          { from: 1, to: 2, label: '?', unknown: true },
          { from: 2, to: 3, label: '3' },
          { from: 3, to: 0, label: '4' },
        ],
        answer: 132,
        hint: 'Hoek 1 en hoek 2 vormen samen een gestrekte hoek van 180°.',
        explanation: String.raw`Hoek 1 en hoek 2 zijn nevenhoeken: samen vormen ze een gestrekte hoek van \(180^\circ\). Dus \(180^\circ - 48^\circ = 132^\circ\).`,
      }],
    },
  },
  intervals: {
    label: 'Kies een interval en controleer de grenzen',
    defaults: {
      tasks: [{
        prompt: String.raw`Welk interval stelt \(-1\le x<2\) voor?`,
        domain: [-3, 3],
        divisions: 1,
        choices: [
          { lower: -1, upper: 2, includeLower: true },
          { lower: -1, upper: 2, includeUpper: true },
          { lower: -1, upper: 2, includeLower: true, includeUpper: true },
        ],
        answerIndex: 0,
        explanation: '−1 hoort erbij, 2 niet. Tussen beide grenzen horen alle getallen erbij.',
      }],
    },
  },
  algebra: {
    label: 'Uitdrukkingen herleiden en invullen',
    defaults: {
      problems: [{
        id: 'herleiden',
        expression: '3x + 2x - 4',
        variables: ['x'],
        steps: [{
          prompt: 'Herleid de uitdrukking.',
          expected: '5x - 4',
          hint: 'Tel de gelijksoortige termen 3x en 2x op.',
          explanation: '3x + 2x = 5x, dus 3x + 2x - 4 = 5x - 4.',
        }],
      }],
    },
  },
  logic: {
    label: 'Redeneren met uitspraken, waarheidstabellen en stappen',
    defaults: {
      tasks: [{
        id: 'implicatie',
        kind: 'statement',
        prompt: 'Als een getal deelbaar is door 4, dan is het deelbaar door 2.',
        choices: ['Altijd waar', 'Niet altijd waar', 'Nooit waar'],
        answerIndex: 0,
        hint: 'Neem een voorbeeld: 8 is deelbaar door 4 en ook door 2.',
        explanation: 'Elk veelvoud van 4 is 2 × een even getal, dus het is ook deelbaar door 2.',
      }],
    },
  },
  sets: {
    label: 'Werken met verzamelingen en venndiagrammen',
    defaults: {
      tasks: [{
        id: 'doorsnede',
        kind: 'membership',
        prompt: 'Zit 6 in A ∩ B?',
        sets: { A: [2, 4, 6, 8], B: [3, 6, 9] },
        operation: 'intersection',
        element: 6,
        answer: true,
        hint: 'Zoek de getallen die in A én in B zitten.',
        explanation: '6 zit in A en in B, dus 6 ∈ A ∩ B. Het antwoord is ja.',
      }],
    },
  },
  geometry: {
    label: 'Figuren onderzoeken en beschrijven',
    defaults: {
      tasks: [{
        id: 'driehoek-classificatie',
        kind: 'choice',
        prompt: 'Welke soort driehoek is ABC?',
        figure: {
          type: 'polygon',
          vertices: [[2, 1], [8, 1], [5, 6]],
          vertexLabels: ['A', 'B', 'C'],
          sideLabels: ['8 cm', '5 cm', '5 cm'],
          description: 'Driehoek ABC met |AB| = 8 cm, |BC| = 5 cm en |CA| = 5 cm.',
        },
        choices: ['Gelijkzijdige driehoek', 'Gelijkbenige driehoek', 'Rechthoekige driehoek'],
        answerIndex: 1,
        hint: 'Kijk naar de lengtes van de zijden.',
        explanation: 'Twee zijden zijn even lang (5 cm), de derde is verschillend. Daarom is ABC een gelijkbenige driehoek.',
      }],
    },
  },
  vector: {
    label: 'Werken met coördinaten, vectoren en rechten',
    defaults: {
      tasks: [{
        id: 'som',
        kind: 'components',
        prompt: 'Bepaal de componenten van u + v.',
        figure: {
          points: [],
          vectors: [{ name: 'u', from: [0, 0], to: [3, 2] }, { name: 'v', from: [0, 0], to: [-1, 4] }],
          range: { x: [-2, 6], y: [-1, 6] },
          description: 'Assenstelsel met de vectoren u en v.',
        },
        expected: [2, 6],
        hint: 'Tel de x-componenten op en daarna de y-componenten.',
        explanation: 'u + v = (3 + (−1), 2 + 4) = (2, 6).',
      }],
    },
  },
  data: {
    label: 'Lezen en berekenen bij een dataset',
    defaults: {
      tasks: [{
        id: 'gemiddelde',
        kind: 'number',
        prompt: 'Bereken het rekenkundig gemiddelde van de metingen.',
        figure: { type: 'dotplot', values: [2, 3, 3, 4, 8], axisLabel: 'wachttijd (min)' },
        expected: '4',
        hint: 'Tel alle waarden op en deel door het aantal metingen.',
        explanation: 'De som is 2 + 3 + 3 + 4 + 8 = 20 en er zijn 5 metingen: 20 : 5 = 4.',
      }],
    },
  },
  trigonometry: {
    label: 'Onderzoek hoeken op de goniometrische cirkel',
    defaults: {
      tasks: [{
        id: 'sinus-150',
        kind: 'value',
        prompt: 'Bepaal de exacte waarde van sin 150°.',
        angle: 150,
        asked: 'sin',
        expected: '1/2',
        hint: 'De supplementaire hoek is 30°.',
        explanation: 'sin 150° = sin(180° − 30°) = sin 30° = 1/2.',
      }],
    },
  },
  graph: {
    label: 'Grafen als model en als hulpmiddel',
    defaults: {
      tasks: [{
        id: 'graden',
        kind: 'number',
        prompt: 'Hoeveel graad heeft knoop B?',
        graph: {
          nodes: [{ id: 'A', x: 1, y: 2 }, { id: 'B', x: 3, y: 3 }, { id: 'C', x: 5, y: 2 }, { id: 'D', x: 3, y: 1 }],
          edges: [['A', 'B'], ['B', 'C'], ['B', 'D'], ['C', 'D']],
        },
        expected: '3',
        hint: 'Tel de bogen die aan B hangen.',
        explanation: 'Aan B hangen de bogen AB, BC en BD. Dat zijn 3 bogen, dus de graad van B is 3.',
      }],
    },
  },
}

export const labTypeIds = Object.keys(labTypes)
