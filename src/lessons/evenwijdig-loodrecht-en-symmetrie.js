// Wiskunde 1e graad A-stroom · I-Wis-a LPD 21 (evenwijdigheid, loodrechte stand en symmetrie).
// Alle voorbeelden, opdrachten en figuren zijn eigen materiaal.
export const board = {
  subject: 'Wiskunde',
  title: 'Hoe herken en gebruik je evenwijdigheid, loodrechte stand en symmetrie?',
  objectives: [
    { prefix: 'Ik kan ', verb: 'de symbolen ∥, ∦ en ⊥ correct gebruiken', suffix: ' bij rechten.' },
    { prefix: 'Ik kan ', verb: 'evenwijdige en loodrechte rechten herkennen', suffix: ' en de bijbehorende hoeken berekenen.' },
    { prefix: 'Ik kan de symmetrieas en het symmetriemidden van een figuur ', verb: 'bepalen', suffix: '.' },
  ],
  phases: [
    {
      id: 'A', title: 'Instap', time: '15 min',
      cards: [
        {
          id: 'aflezen', kind: 'recall', title: 'Herhaal wat je al kent', thinkSeconds: 40,
          questions: [
            {
              id: 'symbolen',
              prompt: 'Wat betekent het symbool ∥ en wat betekent het symbool ⊥? Wat betekent ∦? Geef bij elk een voorbeeld.',
              answer: String.raw`\(AB \parallel CD\) betekent dat de rechten AB en CD evenwijdig zijn: ze liggen in hetzelfde vlak, snijden elkaar nooit en hebben overal dezelfde afstand, zoals de boven- en onderrand van het bord. \(AB \perp CD\) betekent dat AB en CD loodrecht op elkaar staan: ze snijden elkaar in een rechte hoek van \(90^\circ\), zoals de horizontale en de verticale rand van een deur. \(AB \nparallel CD\) betekent dat AB en CD niet evenwijdig zijn: verlengd snijden ze elkaar.`,
            },
            {
              id: 'symmetrie',
              prompt: 'Wat is het verschil tussen lijnsymmetrie en puntsymmetrie?',
              answer: 'Bij lijnsymmetrie is er een symmetrieas: als je de figuur over die as spiegelt, valt ze op zichzelf. Elk punt en zijn spiegelbeeld liggen even ver van de as, aan weerszijden van de as. Bij puntsymmetrie is er een symmetriemidden (middelpunt): als je de figuur 180° draait rond dat punt, valt ze op zichzelf. Elk punt en zijn beeld liggen op één rechte door het middelpunt, op gelijke afstand ervan.',
            },
          ],
        },
        {
          id: 'uitleg', kind: 'presentation', title: 'Evenwijdig, loodrecht en symmetrie',
          slides: [
            {
              layout: 'title', title: 'Evenwijdig, loodrecht en symmetrie',
              subtitle: 'Gebruik de symbolen ∥, ∦ en ⊥ en herken lijn- en puntsymmetrie.',
            },
            {
              layout: 'predict', title: 'Welke relatie zie je?',
              question: 'In een rechthoek ABCD liggen AB en CD tegenover elkaar, en AB en BC zijn aanliggende zijden. Welke symbolen passen: AB ∥ CD of AB ∦ CD? En AB ⊥ BC of AB ∥ BC?',
              revealText: 'AB ∥ CD, want overstaande zijden lopen in dezelfde richting en snijden elkaar nooit. AB ⊥ BC, want de aanliggende zijden staan loodrecht op elkaar (90°).',
            },
            {
              layout: 'definition', title: 'Symbolen bij rechten',
              term: 'Evenwijdig, niet-evenwijdig en loodrecht',
              explanation: 'Twee rechten in het vlak kunnen elkaar snijden of niet snijden.',
              conditions: [
                'AB ∥ CD: AB en CD zijn evenwijdig; ze snijden elkaar nooit en hebben overal dezelfde afstand.',
                'AB ∦ CD: AB en CD zijn niet evenwijdig; verlengd snijden ze elkaar.',
                'AB ⊥ CD: AB en CD staan loodrecht op elkaar; ze snijden elkaar in een rechte hoek van 90°.',
                'De afstand tussen twee evenwijdige rechten is overal even groot.',
              ],
              examples: [
                { formula: 'AB ∥ CD', note: 'dezelfde richting, geen snijpunt' },
                { formula: 'AB ⊥ BC', note: 'snijden in 90°' },
              ],
            },
            {
              layout: 'steps', title: 'Hoeken bij evenwijdige rechten',
              steps: [
                { text: 'Twee evenwijdige rechten worden gesneden door een derde rechte: de snijlijn. Bij elk snijpunt ontstaan vier hoeken.' },
                { text: 'Twee hoeken langs dezelfde rechte die samen een gestrekte hoek vormen, zijn nevenhoeken: hun som is 180°.' },
                { text: 'Verwisselende buitenhoeken (linksboven en rechtsonder, rechtsboven en linksonder) zijn even groot.' },
                { text: 'Bij een gegeven hoek linksboven a: rechtsboven = 180° − a, linksonder = 180° − a en rechtsonder = a.' },
              ],
            },
            {
              layout: 'equation-solver', title: 'Uitgewerkt voorbeeld: 65° linksboven',
              steps: [
                { formula: String.raw`\(a = 65^\circ\)`, annotation: 'De hoek linksboven bij het bovenste snijpunt meet 65°.' },
                { formula: String.raw`\(b = 180^\circ - 65^\circ = 115^\circ\)`, annotation: 'De hoeken a en b vormen samen een gestrekte hoek van 180°.' },
                { formula: String.raw`\(d = a = 65^\circ\)`, annotation: 'De verwisselende buitenhoeken a en d zijn even groot.' },
                { formula: String.raw`\(c = 180^\circ - 65^\circ = 115^\circ\)`, annotation: 'Ook a en c zijn samen 180°.' },
              ],
            },
            {
              layout: 'comparison', title: 'Lijnsymmetrie en puntsymmetrie',
              left: {
                title: 'Lijnsymmetrie',
                content: 'Spiegelen over een symmetrieas.<br>Elk punt en zijn beeld liggen even ver van de as, aan weerszijden.<br>Voorbeeld: een gelijkbenige driehoek heeft één symmetrieas door de top en het midden van de basis.',
                example: 'De verticale as door C deelt AB in twee gelijke delen.',
              },
              right: {
                title: 'Puntsymmetrie',
                content: 'Draaien over 180° rond een middelpunt.<br>Elk punt, het middelpunt en zijn beeld liggen op één rechte op gelijke afstand.<br>Voorbeeld: een parallellogram is puntsymmetrisch rond het snijpunt van de diagonalen.',
                example: 'Een vierkant is puntsymmetrisch rond het midden.',
              },
            },
            {
              layout: 'summary', title: 'Onthoud',
              items: [
                'AB ∥ CD: evenwijdig, geen snijpunt, overal dezelfde afstand.',
                'AB ∦ CD: niet evenwijdig, verlengd snijden ze elkaar.',
                'AB ⊥ CD: loodrecht, snijden in 90°.',
                'Bij evenwijdige rechten: nevenhoeken samen 180°, verwisselende buitenhoeken even groot.',
                'Lijnsymmetrie: symmetrieas (spiegelen); puntsymmetrie: middelpunt (180° draaien).',
              ],
              keyTakeaway: 'Als de hoek linksboven 65° is, is de hoek rechtsboven 115° en de hoek rechtsonder 65°.',
            },
          ],
        },
      ],
    },
    {
      id: 'B', title: 'Verwerken', time: '30 min',
      cards: [
        {
          id: 'lab', kind: 'lab', title: 'Onderzoek de figuren', heading: 'Bekijk de figuur en bepaal de relatie of de hoek.',
          prompt: 'Gebruik de symbolen en de hoeken in de figuur. Reken op papier en druk daarna op Controleer.',
          lab: {
            type: 'geometry',
            tasks: [
              {
                id: 'parallel-nevenhoek',
                kind: 'number',
                prompt: 'Twee evenwijdige rechten worden gesneden door een schuine rechte. De hoek linksboven bij het bovenste snijpunt meet 65°. Bereken de hoek rechtsboven (in graden). Typ alleen het getal.',
                figure: {
                  type: 'parallel-lines',
                  angles: { topLeft: '65°', topRight: '?', bottomLeft: '?', bottomRight: '?' },
                  description: 'Twee evenwijdige horizontale rechten gesneden door een schuine snijlijn. De hoek linksboven bij het bovenste snijpunt is 65°. De hoek rechtsboven is gevraagd.',
                },
                expected: '180 - 65',
                unit: '°',
                hint: 'De hoeken linksboven en rechtsboven liggen langs dezelfde rechte en vormen samen een gestrekte hoek van 180°.',
                explanation: String.raw`Linksboven en rechtsboven zijn nevenhoeken: samen vormen ze een gestrekte hoek van \(180^\circ\). Dus \(180^\circ - 65^\circ = 115^\circ\).`,
              },
              {
                id: 'parallel-verwisselend',
                kind: 'number',
                prompt: 'De hoek linksboven meet 65°. Bereken de hoek rechtsonder (in graden). Typ alleen het getal.',
                figure: {
                  type: 'parallel-lines',
                  angles: { topLeft: '65°', bottomRight: '?' },
                  description: 'Twee evenwijdige horizontale rechten gesneden door een schuine snijlijn. De hoek linksboven bij het bovenste snijpunt is 65°. De hoek rechtsonder bij het onderste snijpunt is gevraagd.',
                },
                expected: '65',
                unit: '°',
                hint: 'De hoek rechtsboven is 180° − 65° = 115°. Welke hoek rechtsonder vormt daarmee samen 180°?',
                explanation: String.raw`De hoek linksboven en de hoek rechtsonder zijn verwisselende buitenhoeken: ze zijn even groot, dus \(65^\circ\). Controle: rechtsboven is \(180^\circ - 65^\circ = 115^\circ\) en linksonder is ook \(115^\circ\); rechtsonder is \(180^\circ - 115^\circ = 65^\circ\).`,
              },
              {
                id: 'evenwijdig-loodrecht',
                kind: 'choice',
                prompt: 'Welke uitspraak over de zijden van vierhoek ABCD is juist?',
                figure: {
                  type: 'polygon',
                  vertices: [[2, 1], [8, 1], [8, 5], [2, 5]],
                  vertexLabels: ['A', 'B', 'C', 'D'],
                  rightAngles: [0, 1, 2, 3],
                  parallelSides: [[0, 2], [1, 3]],
                  description: 'Vierhoek ABCD met vier rechte hoeken. De pijltjes tonen dat AB evenwijdig is met CD en BC evenwijdig is met AD.',
                },
                choices: [
                  String.raw`\(AB \parallel CD\) en \(AB \perp BC\)`,
                  String.raw`\(AB \parallel CD\) en \(AB \parallel BC\)`,
                  String.raw`\(AB \nparallel CD\) en \(AB \perp BC\)`,
                  String.raw`\(AB \nparallel CD\) en \(AB \nparallel BC\)`,
                ],
                answerIndex: 0,
                hint: 'Kijk naar de pijltjes (evenwijdig) en de vierkantjes (rechte hoeken).',
                explanation: String.raw`AB en CD zijn overstaande zijden met dezelfde richting: \(AB \parallel CD\). AB en BC staan loodrecht op elkaar: \(AB \perp BC\).`,
              },
              {
                id: 'symmetrieas',
                kind: 'choice',
                prompt: 'Driehoek ABC is gelijkbenig met |BC| = |CA|. Welke rechte is een symmetrieas van de figuur?',
                figure: {
                  type: 'polygon',
                  vertices: [[2, 1], [8, 1], [5, 6]],
                  vertexLabels: ['A', 'B', 'C'],
                  sideLabels: ['6 cm', '5 cm', '5 cm'],
                  equalSides: [[1, 2]],
                  description: 'Gelijkbenige driehoek ABC met basis AB = 6 cm en |BC| = |CA| = 5 cm. De zijden BC en CA hebben elk één streepje.',
                },
                choices: [
                  'De rechte AB',
                  'De rechte door C en het midden van AB',
                  'De rechte BC',
                  'De rechte door A en het midden van BC',
                ],
                answerIndex: 1,
                hint: 'De symmetrieas gaat door de top C en deelt de basis AB in twee gelijke delen.',
                explanation: 'De symmetrieas gaat door C en het midden van AB. Bij spiegeling over die rechte vallen AC en BC op elkaar en vallen de twee helften van de driehoek precies samen.',
              },
            ],
          },
        },
        {
          id: 'schrift', kind: 'paper', title: 'Gebruik de symbolen en de symmetrie', heading: 'Werk in je schrift.',
          instructions: [
            'Vul in: AB ∥ CD betekent ... ; AB ⊥ CD betekent ... ; AB ∦ CD betekent ...',
            'In rechthoek ABCD: noem twee paren evenwijdige zijden en vier paren loodrechte zijden (bijvoorbeeld AB ⊥ BC).',
            'Twee evenwijdige rechten (zoals de rails van een spoor) worden gesneden door een schuine lijn. De hoek linksboven meet 72°. Bereken de hoek rechtsboven, linksonder en rechtsonder.',
            'Hoeveel symmetrieassen heeft elk van deze figuren: een vierkant, een rechthoek, een gelijkzijdige driehoek, een gelijkbenige (niet-gelijkzijdige) driehoek en een ruit?',
            'Welke van deze figuren zijn puntsymmetrisch: vierkant, rechthoek, gelijkbenige driehoek, parallellogram, cirkel? Leg telkens uit rond welk punt of waarom niet.',
            'Een leerling schrijft: AB ⊥ CD betekent dat AB en CD evenwijdig zijn. Wat is fout? Verbeter en leg uit.',
          ],
          extraInstructions: [
            'In parallellogram ABCD meet hoek A 70°. Hoe groot zijn de hoeken B, C en D? Leg uit welke eigenschap je gebruikt.',
          ],
        },
      ],
    },
    {
      id: 'C', title: 'Afsluiting', time: '5 min',
      cards: [
        {
          id: 'exit', kind: 'exit', title: 'Redeneer met symbolen',
          prompt: String.raw`In een vierhoek ABCD geldt: \(AB \parallel CD\) en \(AD \perp AB\). Welke uitspraak is juist?`,
          options: [
            String.raw`\(AD \perp CD\)`,
            String.raw`\(AD \parallel BC\)`,
            String.raw`\(AB \perp CD\)`,
            String.raw`\(BC \parallel AB\)`,
          ],
          answerIndex: 0,
        },
        { id: 'terugblik', kind: 'reflection', title: 'Controleer de doelen' },
      ],
    },
  ],
}
