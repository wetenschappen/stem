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
  'inverse-proportion': {
    label: 'Omgekeerd evenredig verband y = c/x',
    defaults: {
      c: 100,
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
}

export const labTypeIds = Object.keys(labTypes)
