// Wiskunde 2e graad · II-WisS''-d LPD 14 (rekenen met vectoren).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
const figureNorm = {
  range: { x: [-1, 5], y: [-1, 5] },
  points: [],
  vectors: [{ name: 'u', from: [0, 0], to: [3, 4] }],
  description: 'Assenstelsel met de vector u van de oorsprong (0, 0) naar het punt (3, 4).',
}
const figureMidden = {
  range: { x: [-1, 7], y: [-1, 6] },
  points: [{ at: [2, 1], label: 'A' }, { at: [6, 5], label: 'B' }],
  vectors: [],
  description: 'Assenstelsel met de punten A(2, 1) en B(6, 5).',
}
const figureVerschil = {
  range: { x: [-1, 7], y: [-5, 4] },
  points: [],
  vectors: [
    { name: 'u', from: [0, 0], to: [5, -2] },
    { name: 'v', from: [0, 0], to: [1, 3] },
  ],
  description: 'Assenstelsel met de vectoren u en v vanuit de oorsprong: u eindigt in (5, −2) en v eindigt in (1, 3).',
}

export const board = {
  subject: 'Wiskunde',
  title: 'Hoe bereken je met vectoren in het vlak de som, het midden en de norm?',
  objectives: [
    { prefix: 'Ik kan vectoren ', verb: 'optellen, aftrekken en scalair vermenigvuldigen', suffix: ' met hun componenten.' },
    { prefix: 'Ik kan de norm van een vector ', verb: 'berekenen', suffix: ' met de stelling van Pythagoras.' },
    { prefix: 'Ik kan de coördinaten van ', verb: 'het midden van een lijnstuk en het zwaartepunt van een driehoek', suffix: ' berekenen.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'afstand',
              prompt: 'Hoe bereken je de afstand tussen twee punten A(x₁; y₁) en B(x₂; y₂)? Formuleer met de stelling van Pythagoras.',
              answer: String.raw`De horizontale verandering is \(x_2-x_1\), de verticale verandering is \(y_2-y_1\). De afstand is de schuine zijde van de rechthoekige driehoek: \(\lvert AB\rvert=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}\).`,
            },
            {
              id: 'midden',
              prompt: 'Hoe bereken je de coördinaten van het midden M van het lijnstuk [AB] met A(x₁; y₁) en B(x₂; y₂)?',
              answer: String.raw`Het midden is het gemiddelde van de coördinaten: \(M\left(\frac{x_1+x_2}{2};\frac{y_1+y_2}{2}\right)\). Voor \(A(2; 1)\) en \(B(6; 5)\) wordt dat \(M(4; 3)\).`,
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Rekenen met vectoren',
          slides: [
            {
              layout: 'title', title: 'Rekenen met vectoren',
              subtitle: 'Met componenten werk je eenvoudig: optellen, aftrekken, scalair vermenigvuldigen en de norm berekenen.',
            },
            {
              layout: 'predict', title: 'Hoe lang is de pijl?',
              question: 'De vector u = (3, 4). Hoe lang is de pijl die u voorstelt? Welke stelling gebruik je?',
              revealText: 'De lengte of norm is |u| = √(3² + 4²) = √(9 + 16) = √25 = 5. De horizontale en de verticale component vormen de rechthoekszijden van een rechthoekige driehoek.',
            },
            {
              layout: 'definition', title: 'Componenten en norm',
              term: 'Norm van een vector',
              explanation: 'Een vector u in het vlak heeft componenten (u₁, u₂) = (x, y). De norm |u| is de lengte van de pijl. Die vind je met de stelling van Pythagoras: de horizontale en de verticale componenten zijn de rechthoekszijden, de pijl is de schuine zijde.',
              conditions: [
                '|u| = √(x² + y²) en dus ook |u|² = x² + y².',
                'De norm is nooit negatief; de nulvector heeft norm 0.',
                'De afstand tussen A en B is de norm van de vector AB = B − A.',
              ],
              examples: [
                { formula: 'u = (3, 4)', note: '|u| = √(3² + 4²) = 5' },
                { formula: 'v = (−5, 12)', note: '|v| = √(25 + 144) = 13' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: de norm van u = (3, 4)',
              steps: [
                { formula: String.raw`\(\lvert u\rvert=\sqrt{x^2+y^2}\)`, annotation: 'de stelling van Pythagoras' },
                { formula: String.raw`\(\lvert u\rvert=\sqrt{3^2+4^2}\)`, annotation: 'vul x = 3 en y = 4 in' },
                { formula: String.raw`\(\lvert u\rvert=\sqrt{9+16}=\sqrt{25}\)`, annotation: 'reken eerst de kwadraten uit' },
                { formula: String.raw`\(\lvert u\rvert=5\)`, annotation: 'de vector is 5 eenheden lang' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Het midden van [AB]',
              steps: [
                { formula: String.raw`\(A(2; 1),\quad B(6; 5)\)`, annotation: 'de twee eindpunten' },
                { formula: String.raw`\(M=\left(\frac{2+6}{2};\frac{1+5}{2}\right)\)`, annotation: 'neem het gemiddelde van de x-coördinaten en van de y-coördinaten' },
                { formula: String.raw`\(M=(4; 3)\)`, annotation: 'het midden ligt even ver van A als van B' },
                { formula: String.raw`\(\frac{A+B}{2}=\frac{(2,1)+(6,5)}{2}=(4,3)\)`, annotation: 'met vectoren: tel op en deel door 2' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Het zwaartepunt van een driehoek',
              steps: [
                { formula: String.raw`\(A(0; 0),\quad B(6; 2),\quad C(3; 7)\)`, annotation: 'de drie hoekpunten' },
                { formula: String.raw`\(Z=\left(\frac{x_A+x_B+x_C}{3};\frac{y_A+y_B+y_C}{3}\right)\)`, annotation: 'gemiddelde van de drie x-coördinaten en van de drie y-coördinaten' },
                { formula: String.raw`\(Z=\left(\frac{0+6+3}{3};\frac{0+2+7}{3}\right)\)`, annotation: 'vul de coördinaten in' },
                { formula: String.raw`\(Z=(3; 3)\)`, annotation: 'controle: ((0,0)+(6,2)+(3,7))/3 = (9,9)/3 = (3,3)' },
              ],
            },
            {
              layout: 'steps', title: 'Rekenen met componenten',
              steps: [
                { text: 'Optellen: u + v = (u₁ + v₁, u₂ + v₂).' },
                { text: 'Aftrekken: u − v = (u₁ − v₁, u₂ − v₂).' },
                { text: 'Scalair vermenigvuldigen: k · u = (k · u₁, k · u₂).' },
                { text: 'Norm: |u| = √(u₁² + u₂²).' },
                { text: 'Midden van [AB]: M = ((x_A + x_B)/2; (y_A + y_B)/2). Zwaartepunt van driehoek ABC: Z = ((x_A + x_B + x_C)/3; (y_A + y_B + y_C)/3).' },
              ],
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'Optellen en aftrekken doe je component per component.',
                'De norm is de lengte van de pijl: |u| = √(u₁² + u₂²).',
                'Het midden deel je door 2; het zwaartepunt van een driehoek deel je door 3.',
              ],
              keyTakeaway: 'Rekenen met vectoren doe je component per component; voor de lengte gebruik je Pythagoras.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Bereken met componenten', heading: 'Reken eerst op papier.',
          prompt: 'Bereken de gevraagde waarde op papier en typ het antwoord. Gebruik een komma voor een decimaal.',
          lab: {
            type: 'vector',
            tasks: [
              {
                id: 'norm', kind: 'number',
                prompt: 'Bereken de norm van de vector u = (3, 4).',
                figure: figureNorm,
                expected: 'sqrt(3^2 + 4^2)',
                hint: 'Gebruik de stelling van Pythagoras: |u| = √(x² + y²).',
                explanation: String.raw`\(\lvert u\rvert=\sqrt{3^2+4^2}=\sqrt{9+16}=\sqrt{25}=5\).`,
              },
              {
                id: 'midden', kind: 'components',
                prompt: 'Bepaal de coördinaten van het midden M van het lijnstuk [AB].',
                figure: figureMidden,
                expected: [4, 3],
                hint: 'Neem het gemiddelde van de x-coördinaten en daarna van de y-coördinaten.',
                explanation: 'M = ((2 + 6)/2; (1 + 5)/2) = (8/2; 6/2) = (4; 3).',
              },
              {
                id: 'verschil', kind: 'components',
                prompt: 'Bepaal de componenten van u − v.',
                figure: figureVerschil,
                expected: [4, -5],
                hint: 'Trek de x-componenten van elkaar af en daarna de y-componenten.',
                explanation: 'u = (5, −2) en v = (1, 3), dus u − v = (5 − 1, −2 − 3) = (4, −5).',
              },
              {
                id: 'component-uit-norm', kind: 'number',
                prompt: String.raw`Van een vector \(w=(x, 5)\) is de norm \(13\). Bereken de positieve waarde van \(x\).`,
                expected: 'sqrt(13^2 - 5^2)',
                hint: 'Er geldt |w|² = x² + y², dus x² = 13² − 5².',
                explanation: String.raw`\(x^2=\lvert w\rvert^2-y^2=13^2-5^2=169-25=144\), dus \(x=\sqrt{144}=12\) (positief). Controle: \(\lvert w\rvert=\sqrt{12^2+5^2}=\sqrt{169}=13\).`,
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Reken en verklaar', heading: 'Werk in je schrift.',
          instructions: [
            'Gegeven u = (4, −2) en v = (−1, 6). Bereken u + v, u − v, 2u en −3v.',
            'Bereken de norm van a = (5, 12) en van b = (−8, 6).',
            'Een vector c heeft norm 17 en de x-component is 8. Bereken de mogelijke y-componenten en leg uit waarom er twee zijn.',
            'Bepaal het midden van het lijnstuk [AB] met A(−3; 4) en B(5; −2).',
            'Een kunstwerk hangt aan drie kabels die samenkomen in het zwaartepunt van de driehoek met hoekpunten A(1; 2), B(7; 4) en C(4; 9). Bereken de coördinaten van het ophangpunt.',
            'Foutenanalyse: een leerling berekent de norm van u = (−3, 4) als −3 + 4 = 1. Wat is fout? Bereken de juiste norm.',
          ],
          extraInstructions: [
            'De punten A(2; 1), B(6; 3) en C(4; 6) vormen een driehoek. Bereken het midden M van [AB] en het zwaartepunt Z van driehoek ABC. Ligt Z op de rechte door C en M? Controleer.',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Bereken de lengte',
          prompt: 'De punten A(1; 2) en B(9; 17) zijn de eindpunten van een lijnstuk. Hoe lang is het lijnstuk [AB]?',
          options: ['17', '23', '289', '√161'],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
