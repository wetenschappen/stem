// Wiskunde 1e jaar · I-Wis-a LPD 26 (ruimtefiguren).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.

const cube = () => ({
  type: 'solid',
  shape: 'cube',
  labels: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
  description: 'Kubus ABCD.EFGH met ondervlak ABCD en bovenvlak EFGH. A ligt onder E, B onder F, C onder G en D onder H.',
})

export const board = {
  subject: 'Wiskunde',
  title: 'Hoe herken je ruimtefiguren en lees je hun aanzichten en 3D-tekeningen?',
  objectives: [
    { prefix: 'Ik kan de zes ruimtefiguren ', verb: 'herkennen', suffix: ' en van elk de vlakken, ribben en hoekpunten tellen.' },
    { prefix: 'Ik kan van een ruimtefiguur de aanzichten ', verb: 'bepalen', suffix: ' (vooraanzicht, bovenaanzicht en zijaanzicht).' },
    { prefix: 'Ik kan in een 3D-tekening ', verb: 'uitleggen', suffix: ' wat verloren gaat en rechten en symmetrievlakken correct benoemen.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'kubus-tellen',
              prompt: 'Hoeveel vlakken, ribben en hoekpunten heeft een kubus? Leg uit hoe je dat kunt tellen.',
              answer: String.raw`Een kubus heeft 6 vlakken, 12 ribben en 8 hoekpunten. Elk van de 6 vierkante vlakken heeft 4 ribben: \(6 \times 4 = 24\). Elke ribbe hoort bij 2 vlakken, dus \(24 : 2 = 12\) ribben. Elke ribbe heeft 2 eindpunten: \(12 \times 2 = 24\). In elk hoekpunt komen 3 ribben samen, dus \(24 : 3 = 8\) hoekpunten.`,
            },
            {
              id: 'aanzichten-voorspellen',
              prompt: 'Je zet een bol, een cilinder en een kubus op tafel. Welke vlakke figuur zie je van elk als je recht van boven kijkt? En welk aanzicht van de cilinder is een rechthoek?',
              answer: 'Van boven zie je bij de bol een cirkel, bij de cilinder een cirkel en bij de kubus een vierkant: je ziet telkens de vorm van de bovenkant. Van voren (en van opzij) zie je de cilinder als een rechthoek: je ziet de hoogte en de breedte (de diameter) van de cilinder.',
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Ruimtefiguren analyseren',
          slides: [
            {
              layout: 'title', title: 'Ruimtefiguren analyseren',
              subtitle: 'Kubus, balk, piramide, bol, kegel en cilinder: kenmerken, aanzichten, verlies van informatie en symmetrie.',
            },
            {
              layout: 'predict', title: 'Wat zie je van boven?',
              question: 'Je hebt een kegel en een cilinder. Je kijkt recht van boven. Welke vlakke figuur zie je bij elk? Wat verandert er als je dezelfde figuren van opzij bekijkt?',
              revealText: 'Van boven zie je bij beide een cirkel: bij de kegel staat de top in het middelpunt, bij de cilinder zie je het bovenvlak. Van opzij zie je bij de kegel een driehoek en bij de cilinder een rechthoek. Hetzelfde voorwerp geeft dus verschillende 2D-aanzichten, afhankelijk van de kijkrichting.',
            },
            {
              layout: 'properties', title: 'De zes ruimtefiguren (1): kubus, balk en piramide',
              properties: [
                { label: 'Kubus', value: '6 vierkante vlakken · 12 ribben (alle even lang) · 8 hoekpunten. In elk hoekpunt komen 3 ribben samen.' },
                { label: 'Balk', value: '6 rechthoekige vlakken · 12 ribben · 8 hoekpunten. Lengte, breedte en hoogte kunnen verschillen.' },
                { label: 'Piramide (vierkant grondvlak)', value: '5 vlakken (1 vierkant + 4 driehoeken) · 8 ribben · 5 hoekpunten (4 + 1 top).' },
              ],
            },
            {
              layout: 'properties', title: 'De zes ruimtefiguren (2): bol, kegel en cilinder',
              properties: [
                { label: 'Bol', value: '1 gebogen oppervlak · 0 ribben · 0 hoekpunten.' },
                { label: 'Kegel', value: '2 vlakken (1 cirkel + 1 gebogen) · 1 ribbe (de cirkelrand) · 1 hoekpunt (de top).' },
                { label: 'Cilinder', value: '3 vlakken (2 cirkels + 1 gebogen) · 2 ribben (de cirkelranden) · 0 hoekpunten.' },
              ],
              summary: 'Afspraak: bij een kegel en een cilinder telt de cirkelrand van een rond vlak als ribbe; de top van de kegel is een hoekpunt.',
            },
            {
              layout: 'properties', title: 'Aanzichten: voor, boven en zij',
              properties: [
                { label: 'Kubus', value: 'Voor: vierkant · Boven: vierkant · Zij: vierkant.' },
                { label: 'Balk (lengte l, breedte b, hoogte h)', value: 'Voor: rechthoek l × h · Boven: rechthoek l × b · Zij: rechthoek b × h.' },
                { label: 'Piramide (vierkant grondvlak)', value: 'Voor: driehoek · Boven: vierkant met de twee diagonalen · Zij: driehoek.' },
                { label: 'Bol', value: 'Voor, boven en zij: cirkel.' },
                { label: 'Kegel', value: 'Voor: driehoek · Boven: cirkel met de top in het middelpunt · Zij: driehoek.' },
                { label: 'Cilinder', value: 'Voor: rechthoek · Boven: cirkel · Zij: rechthoek.' },
              ],
              summary: 'Eén richting valt weg: voor lengte en hoogte, boven lengte en breedte, zij breedte en hoogte.',
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: vlakken, ribben en hoekpunten van een kubus',
              steps: [
                { formula: String.raw`\(6 \times 4 = 24\)`, annotation: '6 vierkante vlakken, elk met 4 ribben: 24 ribben, maar elke ribbe is twee keer geteld.' },
                { formula: String.raw`\(24 : 2 = 12\)`, annotation: 'Elke ribbe hoort bij 2 vlakken. Een kubus heeft 12 ribben.' },
                { formula: String.raw`\(12 \times 2 = 24\)`, annotation: 'Elke ribbe heeft 2 eindpunten: 24 hoekpunten, maar elk hoekpunt is drie keer geteld.' },
                { formula: String.raw`\(24 : 3 = 8\)`, annotation: 'In elk hoekpunt komen 3 ribben samen. Een kubus heeft 8 hoekpunten.' },
              ],
            },
            {
              layout: 'steps', title: 'Uitgewerkt voorbeeld: piramide met vierkant grondvlak',
              steps: [
                { text: 'Vlakken: 1 vierkant grondvlak + 4 driehoekige zijvlakken = 5 vlakken.' },
                { text: 'Ribben: 4 ribben van het grondvlak + 4 opstaande ribben naar de top = 8 ribben.' },
                { text: 'Hoekpunten: 4 hoekpunten van het grondvlak + 1 top = 5 hoekpunten.' },
                { text: 'Controle: de 4 opstaande ribben verbinden telkens een hoekpunt van het grondvlak met dezelfde top. Daarom is het aantal hoekpunten 4 + 1 = 5.' },
              ],
            },
            {
              layout: 'definition', title: 'Snijdend, evenwijdig en kruisend',
              term: 'Onderlinge ligging van twee rechten in de ruimte',
              explanation: 'Twee rechten in de ruimte kunnen elkaar snijden, evenwijdig zijn of kruisend zijn. De kubus ABCD.EFGH toont alle drie de gevallen.',
              conditions: [
                'Snijdend: precies één gemeenschappelijk punt, zoals AB en BC in B. Loodrecht bij 90°: AB ⊥ BC.',
                'Evenwijdig: in hetzelfde vlak, geen punt gemeen, zoals AB ∥ EF; samenvallend = dezelfde rechte.',
                'Kruisend: geen gemeenschappelijk punt én niet in hetzelfde vlak, zoals AB en CG.',
              ],
              examples: [
                { formula: 'AB ∥ EF', note: 'evenwijdig, beide in het vlak ABFE' },
                { formula: 'AB ⊥ BC', note: 'snijdend in B onder 90°' },
                { formula: 'AB en CG', note: 'kruisend: geen snijpunt en niet in één vlak' },
              ],
            },
            {
              layout: 'properties', title: 'Verlies van informatie in een 2D-tekening',
              properties: [
                { label: 'Lengtes', value: 'De ribbe BC is veel korter getekend dan AB, terwijl alle 12 ribben van een kubus even lang zijn.' },
                { label: 'Hoeken', value: 'De hoek bij B tussen AB en BC lijkt stomp getekend, terwijl in werkelijkheid ∠ABC = 90°.' },
                { label: 'Onderlinge ligging', value: 'De streeplijn CD en de ribbe BF kruisen elkaar op het papier, terwijl CD en BF in de ruimte kruisend zijn.' },
                { label: 'Onzichtbare delen', value: 'Vanuit één kijkrichting zie je maar drie van de zes vlakken; verborgen ribben worden als streeplijn getekend.' },
              ],
              summary: 'Een 2D-tekening is een projectie: ze kan niet alle lengtes, hoeken en liggingen van rechten tegelijk juist tonen.',
            },
            {
              layout: 'definition', title: 'Symmetrie in de ruimte',
              term: 'Symmetrievlak',
              explanation: 'Een symmetrievlak is een vlak dat de ruimtefiguur op zichzelf spiegelt: elk punt van de figuur heeft een spiegelbeeld aan de andere kant van het vlak, op dezelfde afstand, en dat spiegelbeeld hoort ook bij de figuur.',
              conditions: [
                'Bol: elk vlak door het middelpunt is een symmetrievlak (oneindig veel).',
                'Kubus: 9 symmetrievlakken: 3 evenwijdig met een vlak, 6 diagonaal door overstaande ribben.',
                'Balk (l, b, h verschillend): 3 symmetrievlakken, evenwijdig met een paar overstaande vlakken.',
                'Piramide met vierkant grondvlak: 4 symmetrievlakken door de top.',
                'Cilinder: elk vlak door de as en het horizontale vlak halverwege de hoogte.',
                'Kegel: elk vlak door de as, de rechte door de top en het middelpunt van het grondvlak.',
              ],
            },
            {
              layout: 'summary', title: 'Onthoud (1): figuren en aanzichten',
              items: [
                'Kubus en balk: 6 vlakken, 12 ribben, 8 hoekpunten. Piramide met vierkant grondvlak: 5 vlakken, 8 ribben, 5 hoekpunten.',
                'Bol: 1 gebogen oppervlak, 0 ribben, 0 hoekpunten. Kegel: 2 vlakken, 1 ribbe, 1 hoekpunt. Cilinder: 3 vlakken, 2 ribben, 0 hoekpunten.',
                'Aanzichten: vooraanzicht (lengte × hoogte), bovenaanzicht (lengte × breedte), zijaanzicht (breedte × hoogte).',
              ],
            },
            {
              layout: 'summary', title: 'Onthoud (2): rechten en symmetrie',
              items: [
                'Een 2D-tekening verliest informatie over lengtes, hoeken, onderlinge ligging van rechten en verborgen delen.',
                'Twee rechten zijn snijdend (één punt), evenwijdig (zelfde vlak, geen punt) of kruisend (geen punt, niet in één vlak).',
                'Een symmetrievlak spiegelt de figuur op zichzelf.',
              ],
              keyTakeaway: 'Bekijk een ruimtefiguur vanuit drie richtingen en controleer je antwoord met de vaste eigenschappen: vlakken, ribben en hoekpunten.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Onderzoek ruimtefiguren',
          heading: 'Bekijk de figuur en beantwoord de vraag.',
          prompt: 'Kijk eerst aandachtig naar de figuur. Reken of redeneer op papier en druk daarna op Controleer.',
          lab: {
            type: 'geometry',
            tasks: [
              {
                id: 'herkennen-balk',
                kind: 'choice',
                prompt: 'Welke ruimtefiguur is afgebeeld?',
                figure: {
                  type: 'solid',
                  shape: 'cuboid',
                  description: 'Ruimtefiguur met zes rechthoekige vlakken die geen vierkant zijn. De zichtbare ribben zijn volle lijnen, de onzichtbare zijn streeplijnen.',
                },
                choices: ['Kubus', 'Balk', 'Piramide', 'Cilinder'],
                answerIndex: 1,
                hint: 'Kijk naar de vorm van de vlakken: zijn het vierkanten of rechthoeken die geen vierkant zijn?',
                explanation: 'De figuur heeft zes rechthoekige vlakken, 12 ribben en 8 hoekpunten. De vlakken zijn geen vierkanten: het is een balk, geen kubus.',
              },
              {
                id: 'herkennen-kegel',
                kind: 'choice',
                prompt: 'Welke ruimtefiguur is afgebeeld?',
                figure: {
                  type: 'solid',
                  shape: 'cone',
                  description: 'Ruimtefiguur met een cirkelvormig grondvlak en één top. De zichtbare randen zijn volle lijnen, de achterste cirkelboog is een streeplijn.',
                },
                choices: ['Kegel', 'Cilinder', 'Bol', 'Piramide'],
                answerIndex: 0,
                hint: 'Kijk naar het grondvlak en naar het punt bovenop.',
                explanation: 'De figuur heeft een cirkelvormig grondvlak en één top: dat is een kegel. Een cilinder heeft twee cirkelvormige vlakken en geen top; een bol heeft geen vlakke vlakken; een piramide heeft een veelhoekig grondvlak.',
              },
              {
                id: 'tellen-piramide',
                kind: 'number',
                prompt: 'Hoeveel ribben heeft deze piramide met een vierkant grondvlak? Typ alleen het getal.',
                figure: {
                  type: 'solid',
                  shape: 'pyramid',
                  labels: ['T'],
                  description: 'Piramide met een vierkant grondvlak en top T. De zichtbare ribben zijn volle lijnen, de onzichtbare zijn streeplijnen.',
                },
                expected: '8',
                unit: 'ribben',
                hint: 'Tel de ribben van het grondvlak en de ribben die naar de top T gaan.',
                explanation: 'Het vierkante grondvlak heeft 4 ribben. Van elk hoekpunt van het grondvlak gaat er één ribbe naar de top T: nog 4 ribben. Samen: 4 + 4 = 8 ribben. De piramide heeft ook 5 vlakken en 5 hoekpunten.',
              },
              {
                id: 'aanzicht-balk',
                kind: 'choice',
                prompt: 'De balk heeft lengte 6 cm, breedte 4 cm en hoogte 3 cm. Welk aanzicht zie je als je recht van boven naar de balk kijkt?',
                figure: {
                  type: 'solid',
                  shape: 'cuboid',
                  dimensions: { length: 6, width: 4, height: 3 },
                  description: 'Balk met lengte 6 cm, breedte 4 cm en hoogte 3 cm. De zichtbare ribben zijn volle lijnen, de onzichtbare zijn streeplijnen.',
                },
                choices: [
                  'Een rechthoek van 6 cm bij 3 cm',
                  'Een rechthoek van 6 cm bij 4 cm',
                  'Een rechthoek van 4 cm bij 3 cm',
                  'Een vierkant van 6 cm bij 6 cm',
                ],
                answerIndex: 1,
                hint: 'Van boven zie je het bovenvlak. Welke twee afmetingen liggen in dat vlak?',
                explanation: 'Het bovenaanzicht is het bovenvlak: lengte 6 cm bij breedte 4 cm. Het vooraanzicht is 6 cm bij 3 cm (lengte bij hoogte) en het zijaanzicht is 4 cm bij 3 cm (breedte bij hoogte).',
              },
              {
                id: 'kruisend',
                kind: 'choice',
                prompt: 'In de kubus ABCD.EFGH: welke twee ribben zijn kruisend?',
                figure: cube(),
                choices: ['BC en AD', 'BC en FG', 'BC en AE', 'BC en BF'],
                answerIndex: 2,
                hint: 'Kruisende rechten snijden elkaar niet én liggen niet in hetzelfde vlak.',
                explanation: 'BC en AE hebben geen gemeenschappelijk punt en liggen niet in hetzelfde vlak: BC ligt in het ondervlak ABCD en in het zijvlak BCGF, terwijl AE een verticale ribbe door A is. BC en AD en BC en FG zijn evenwijdig; BC en BF snijden elkaar in B onder 90°.',
              },
              {
                id: 'verlies-informatie',
                kind: 'multi',
                prompt: 'Bekijk de 2D-tekening van de kubus ABCD.EFGH. Welke uitspraken zijn juist? Kies alle juiste antwoorden.',
                figure: cube(),
                choices: [
                  'De ribbe BC is korter getekend dan AB, terwijl alle ribben van een kubus even lang zijn.',
                  'De hoek ABC lijkt stomp getekend, terwijl hij in werkelijkheid 90° is.',
                  'De streeplijn CD en de ribbe BF lijken elkaar te snijden, terwijl ze in de ruimte kruisend zijn.',
                  'De ribben AB en EF zijn kruisend.',
                ],
                answerIndexes: [0, 1, 2],
                hint: 'Vergelijk wat je op de tekening ziet met wat je over een kubus weet: lengtes, hoeken en de ligging van rechten.',
                explanation: 'In een schuine projectie worden ribben verkort en lijken rechte hoeken stomp of scherp: alle 12 ribben zijn even lang en elke hoek tussen twee ribben die in hetzelfde hoekpunt samenkomen is 90°. De streeplijn CD kruist de getekende ribbe BF op het papier, maar in de ruimte zijn CD en BF kruisend. AB en EF zijn evenwijdig, niet kruisend.',
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Analyseer ruimtefiguren', heading: 'Werk in je schrift.',
          instructions: [
            'Vul de tabel aan voor de zes ruimtefiguren: aantal vlakken, aantal ribben en aantal hoekpunten. Afspraak: bij de kegel en de cilinder telt de cirkelrand van een rond vlak als ribbe; de top van de kegel is een hoekpunt.',
            'Welke ruimtefiguur hoort bij elk van deze aanzichten? Schrijf de naam en leg kort uit waaraan je het ziet. (a) Vooraanzicht rechthoek, bovenaanzicht cirkel, zijaanzicht rechthoek. (b) Vooraanzicht driehoek, bovenaanzicht vierkant met de twee diagonalen, zijaanzicht driehoek. (c) Vooraanzicht, bovenaanzicht en zijaanzicht alle drie een cirkel. (d) Vooraanzicht driehoek, bovenaanzicht cirkel met een punt in het middelpunt, zijaanzicht driehoek.',
            'Een schoenendoos is een balk met lengte 8 cm, breedte 5 cm en hoogte 2 cm. Teken het vooraanzicht, het bovenaanzicht en het zijaanzicht met de afmetingen erbij. Is het vlak evenwijdig met het grondvlak, halverwege de hoogte, een symmetrievlak van de doos? Leg uit.',
            'Een bouwsel bestaat uit 4 identieke kubussen: 3 kubussen naast elkaar op tafel en 1 kubus bovenop de middelste. Teken het vooraanzicht, het bovenaanzicht en het zijaanzicht. Leg uit waarom het bovenaanzicht uit 3 vierkanten bestaat en niet uit 4.',
            'Een tent heeft de vorm van een piramide met een vierkant grondvlak van 4 m bij 4 m. De top van de tent ligt precies boven het midden van het grondvlak. Welke vlakke figuur zie je in het vooraanzicht, het zijaanzicht en het bovenaanzicht? Leg uit waarom de vier opstaande ribben in het bovenaanzicht de twee diagonalen vormen.',
            'In de kubus ABCD.EFGH (ondervlak ABCD, bovenvlak EFGH; A onder E, B onder F, C onder G, D onder H): (a) Bepaal de onderlinge ligging van de ribben AB en EF; AB en CG; AB en BC; AE en CG. (b) Een leerling zegt: "In de tekening snijden de ribben CD en BF elkaar, dus CD en BF liggen in hetzelfde vlak." Wat is fout? Verbeter de bewering en leg uit wat verloren gaat in de 2D-tekening.',
          ],
          extraInstructions: [
            "Onderzoek de symmetrievlakken van de kubus. (a) Hoeveel symmetrievlakken evenwijdig met een vlak van de kubus heeft een kubus? Beschrijf ze. (b) Een diagonaal symmetrievlak gaat door twee overstaande ribben. Noem zo'n vlak en tel hoeveel zulke diagonaal vlakken er zijn. (c) Hoeveel symmetrievlakken heeft een kubus in totaal?",
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Bepaal de aanzichten van een cilinder',
          prompt: 'Een cilinder staat rechtop op zijn cirkelvormige grondvlak. De diameter van het grondvlak is 8 cm en de hoogte is 12 cm. Welke beschrijving van het vooraanzicht en het bovenaanzicht is juist?',
          options: [
            'Vooraanzicht: een rechthoek van 8 cm bij 12 cm; bovenaanzicht: een cirkel met diameter 8 cm.',
            'Vooraanzicht: een rechthoek van 8 cm bij 12 cm; bovenaanzicht: een cirkel met diameter 12 cm.',
            'Vooraanzicht: een driehoek van basis 8 cm en hoogte 12 cm; bovenaanzicht: een cirkel met diameter 8 cm.',
            'Vooraanzicht: een cirkel met diameter 8 cm; bovenaanzicht: een rechthoek van 8 cm bij 12 cm.',
          ],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
