# Handig rekenen

**Bordtitel:** *Hoe reken je handig met eigenschappen en rekenregels?*  
**Route:** `/stem/lessen/handig-rekenen/` · **Lesdata:** `src/lessons/handig-rekenen.js`  
**Tijd:** A 15 min · B 30 min · C 5 min

Leerplandoel: LPD 12 · Handig rekenen (I-Wis-a, 1e graad A-stroom).  
Officiële doeltekst: “De leerlingen gebruiken eigenschappen en rekenregels van de hoofdbewerkingen om handig te rekenen.” Het doel geldt voor alle leerlingen van de 1e graad A-stroom.

De les oefent de commutatieve, associatieve en distributieve eigenschap, het neutraal en opslorpend element, tegengestelde, omgekeerde en absolute waarde. Alle voorbeelden en getallen zijn eigen materiaal.

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen:** schrift en schrijfgerei.
- **Optioneel:** rekenmachine voor het controleren van de uitkomsten.

## A1 · Voorkennis

**Vraag 1 (`hergroeperen`)**

*Opdracht:* “Bereken handig: 37 + 48 + 63. Welke twee getallen tel je eerst op? Waarom?”

*Figuur bij de vraag:* `37 + 48 + 63`.

*Modelantwoord:* Je telt eerst 37 + 63 = 100 op (commutatieve en associatieve eigenschap), daarna 100 + 48 = 148. Zo reken je sneller en maak je minder fouten.

**Vraag 2 (`tegengestelde-omgekeerde`)**

*Opdracht:* “Wat is het tegengestelde van −7? Wat is het omgekeerde van 3/4? Leg uit.”

*Modelantwoord:* Het tegengestelde van −7 is 7, want −7 + 7 = 0. Het omgekeerde van 3/4 is 4/3, want 3/4 · 4/3 = 1.

## A2 · Presentatie

**Dia 1 · titel:** “Handig rekenen” — ondertitel: “Gebruik de eigenschappen van de bewerkingen.”

**Dia 2 · predict:** “Bereken 25 × 4 × 7. Wat doe je eerst en waarom?”  
Onthulling: je doet eerst 25 × 4 = 100, omdat je dan met 100 kunt vermenigvuldigen: 100 × 7 = 700. Door de associatieve eigenschap mag je anders groeperen.

**Dia 3 · steps — Eigenschappen en rekenregels**

- Commutatief (wisselen): a + b = b + a en a · b = b · a.
- Associatief (groeperen): (a + b) + c = a + (b + c) en (a · b) · c = a · (b · c).
- Distributief (verdelen): a · (b + c) = a · b + a · c.
- Neutraal element: a + 0 = a en a · 1 = a.
- Opslorpend element: a · 0 = 0.
- Tegengestelde en omgekeerde: a + (−a) = 0 en a · a⁻¹ = 1 (a ≠ 0).
- Absolute waarde: |a| is de afstand van a tot 0 op de getallenas.

**Dia 4 · equation-solver — Uitgewerkt voorbeeld: 37 + 48 + 63**

1. `37 + 48 + 63 = (37 + 63) + 48` — Hergroepeer: 37 + 63 = 100.
2. `= 100 + 48 = 148` — Reken uit.

**Dia 5 · equation-solver — Uitgewerkt voorbeeld: 7 × 13 + 7 × 7**

1. `7 · 13 + 7 · 7 = 7 · (13 + 7)` — Distributieve eigenschap: zet de gemeenschappelijke factor 7 buiten haakjes.
2. `= 7 · 20 = 140` — 13 + 7 = 20.

**Dia 6 · equation-solver — Tegengestelde, omgekeerde en absolute waarde**

1. `−(−7) = 7` — Het tegengestelde van −7 is 7, want −7 + 7 = 0.
2. `(3/4)⁻¹ = 4/3` — Het omgekeerde van 3/4 is 4/3, want 3/4 · 4/3 = 1.
3. `|−5| = 5` — De afstand van −5 tot 0 is 5.
4. `|3 − 8| = |−5| = 5` — Bereken eerst 3 − 8 = −5 en daarna de absolute waarde.

**Dia 7 · predict — Machten: let op de haakjes**  
Vraag: “Waarom is −3² = −9 maar (−3)² = 9?”  
Onthulling: −3² betekent −(3²) = −9: je verheft eerst 3 tot de tweede macht en zet daarna het minteken. (−3)² betekent (−3) × (−3) = 9: het negatieve getal staat tussen haakjes en wordt twee keer vermenigvuldigd.

**Dia 8 · summary — Onthoud**

- Hergroepeer met de commutatieve en associatieve eigenschap: zoek getallen die samen 10, 100 of 1000 geven.
- Zet een gemeenschappelijke factor buiten haakjes met de distributieve eigenschap.
- Neutraal element: + 0 en × 1 veranderen niets. Opslorpend element: × 0 geeft 0.
- Tegengestelde: som 0. Omgekeerde: product 1. Absolute waarde: afstand tot 0.

Besluit: kies eerst de eigenschap die het rekenwerk korter maakt en controleer daarna met de gewone volgorde van bewerkingen.

## B1 · Leerlab

Het lab is het rekenlab (`type: 'arithmetic'`). De leerling benoemt eerst de eigenschap, rekent handig en typt elk tussenresultaat.

### Opgave 1 · `hergroeperen-optellen`

*Uitdrukking bovenaan:* `37 + 48 + 63` (waarde 148).

| Stap | Wat de leerling typt | Juiste waarde | Hint bij fout |
| --- | --- | --- | --- |
| 1. Hergroepeer: bereken eerst 37 + 63. | `37 + 63` | 100 | 37 en 63 vormen samen 100. |
| 2. Bereken nu 100 + 48. | `37 + 48 + 63` | 148 | Tel 48 op bij 100. |

*Uitleg:* 37 + 63 = 100 en 100 + 48 = 148. Door te hergroeperen reken je sneller en juister.

*Typische fouten:* `37 + 63 = 110` (tientallen en eenheden verkeerd samengeteld) of `100 + 48 = 58` (de leerling trekt af in plaats van op te tellen).

### Opgave 2 · `hergroeperen-vermenigvuldigen`

*Uitdrukking bovenaan:* `25 * 4 * 7` (waarde 700).

| Stap | Wat de leerling typt | Juiste waarde | Hint bij fout |
| --- | --- | --- | --- |
| 1. Hergroepeer: bereken eerst 25 × 4. | `25 * 4` | 100 | 25 × 4 = 100. |
| 2. Bereken nu 100 × 7. | `25 * 4 * 7` | 700 | Vermenigvuldig 100 met 7. |

*Uitleg:* 25 × 4 = 100 en 100 × 7 = 700.

*Typische fouten:* `25 * 7 = 175` en daarna `175 * 4`: dat kan ook, maar is minder handig. Veelgemaakte rekenfout: `25 * 4 = 100` correct maar daarna `100 * 7 = 7000` (een nul te veel).

### Opgave 3 · `distributiviteit`

*Uitdrukking bovenaan:* `7 * 13 + 7 * 7` (waarde 140).

| Stap | Wat de leerling typt | Juiste waarde | Hint bij fout |
| --- | --- | --- | --- |
| 1. Zet de gemeenschappelijke factor 7 buiten haakjes: bereken 13 + 7. | `13 + 7` | 20 | Beide producten bevatten de factor 7. |
| 2. Bereken nu 7 × 20. | `7 * (13 + 7)` | 140 | Vermenigvuldig 7 met de som 20. |

*Uitleg:* 7 × 13 + 7 × 7 = 7 × (13 + 7) = 7 × 20 = 140.

*Typische fouten:* `7 * 13 + 7 * 7 = 7 * 13 + 7 * 7` zonder hergroeperen en dan `7 * 20 = 140` juist, maar `7 * (13 * 7) = 637` (de leerling vermenigvuldigt in plaats van op te tellen binnen de haakjes).

### Opgave 4 · `absolute-waarde`

*Uitdrukking bovenaan:* `abs(-5) + (-3) * (-4)` (waarde 17).

| Stap | Wat de leerling typt | Juiste waarde | Hint bij fout |
| --- | --- | --- | --- |
| 1. Bereken de absolute waarde: \|−5\|. | `abs(-5)` | 5 | De absolute waarde is de afstand van −5 tot 0 op de getallenas. |
| 2. Bereken de vermenigvuldiging (−3) × (−4). | `(-3) * (-4)` | 12 | Negatief × negatief = positief. |
| 3. Tel op: 5 + 12. | `abs(-5) + (-3) * (-4)` | 17 | Tel de twee uitkomsten op. |

*Uitleg:* |−5| = 5, (−3) × (−4) = 12 en 5 + 12 = 17.

*Typische fouten:* `-5 + 12 = 7` (de leerling laat het minteken in de absolute waarde staan); `5 + (-12) = -7` (de leerling vermenigvuldigt negatief × negatief verkeerd en krijgt −12).

## B2 · Verplichte opdrachten

De leerling schrijft bij elke opgave welke eigenschap hij gebruikt.

**1. Optellen hergroeperen**  
*Opdracht:* “Bereken handig: 125 + 47 + 75. Schrijf op welke eigenschap je gebruikt.”

*Uitwerking:* (125 + 75) + 47 = 200 + 47 = 247. Je gebruikt de commutatieve eigenschap (optellingen wisselen) en de associatieve eigenschap (anders groeperen).  
**Antwoord:** 247.

**2. Vermenigvuldigen hergroeperen**  
*Opdracht:* “Bereken handig: 4 × 17 × 25. Schrijf op welke eigenschap je gebruikt.”

*Uitwerking:* (4 × 25) × 17 = 100 × 17 = 1700. Je gebruikt de commutatieve en de associatieve eigenschap.  
**Antwoord:** 1700.

**3. Tegengestelde, omgekeerde en absolute waarde**  
*Opdracht:* “Bereken: −(−12); het omgekeerde van 5/6; |−18|; |7 − 15|.”

*Uitwerking:* −(−12) = 12 (het tegengestelde van −12). Het omgekeerde van 5/6 is 6/5, want 5/6 · 6/5 = 1. |−18| = 18. |7 − 15| = |−8| = 8.  
**Antwoorden:** 12; 6/5; 18; 8.

**4. Neutraal en opslorpend element**  
*Opdracht:* “Bereken handig: 0 × 47 + 1 × 38. Welke eigenschappen gebruik je?”

*Uitwerking:* 0 × 47 = 0 (opslorpend element: een product met 0 is 0). 1 × 38 = 38 (neutraal element: vermenigvuldigen met 1 verandert niets). Dan 0 + 38 = 38 (neutraal element bij optellen).  
**Antwoord:** 38.

**5. Context — stoelen in een theater**  
*Opdracht:* “In een theater zijn er 12 rijen met 25 stoelen en 8 rijen met 25 stoelen. Hoeveel stoelen zijn er in totaal? Los handig op en schrijf op welke eigenschap je gebruikt.”

*Uitwerking:* 12 × 25 + 8 × 25 = 25 × (12 + 8) = 25 × 20 = 500. Je gebruikt de distributieve eigenschap: 25 is de gemeenschappelijke factor. Controle: 12 × 25 = 300 en 8 × 25 = 200; 300 + 200 = 500.  
**Antwoord:** 500 stoelen.

**6. Foutenanalyse — 15 × 102**  
*Opdracht:* “Een leerling berekent 15 × 102 als 15 × 100 + 2 = 1502. Wat gaat fout? Verbeter de berekening met de distributieve eigenschap.”

*Uitwerking:* De leerling vergeet dat hij de 2 ook met 15 moet vermenigvuldigen: 15 × (100 + 2) = 15 × 100 + 15 × 2 = 1500 + 30 = 1530. Hij heeft in plaats daarvan alleen 2 opgeteld.  
**Antwoord:** 15 × 102 = 1530; de leerling schreef + 2 in plaats van + 15 × 2 = + 30.

## B2 · Sneller klaar?

*Opdracht:* “Bereken: −3² + (−3)² + 2³. Verklaar waarom de eerste term negatief is en de tweede positief.”

*Uitwerking:* −3² = −(3²) = −9: het minteken staat niet tussen haakjes en hoort niet bij het grondtal. (−3)² = (−3) × (−3) = 9: hier is het grondtal −3. 2³ = 2 × 2 × 2 = 8.  
Som: −9 + 9 + 8 = 8.  
**Antwoord:** 8. De eerste term is −9, de tweede is +9; ze heffen elkaar op, waarna 8 overblijft.

## C1 · Exitticket

*Opdracht:* “Bereken handig: 6 × 98.” Figuur: `6 * 98`.

*Berekening:* 6 × 98 = 6 × (100 − 2) = 6 × 100 − 6 × 2 = 600 − 12 = 588.  
**Juiste antwoord: 588 (tweede keuze, `answerIndex: 1`).**

| Keuze | Waardoor de leerling dit zou kiezen |
| --- | --- |
| 598 | De leerling schrijft 600 − 2 = 598 en vergeet de 2 nog met 6 te vermenigvuldigen. |
| **588** | **Juist:** 6 × (100 − 2) = 600 − 12 = 588. |
| 600 | De leerling rekent 6 × 100 = 600 en vergeet de 2 eraf te trekken. |
| 594 | De leerling rekent met 99 in plaats van 98: 6 × 99 = 594. |

*Korte uitleg voor de leerkracht:* de distributieve eigenschap werkt in beide richtingen: `6 · (100 − 2) = 6 · 100 − 6 · 2`. Controleer met de gewone volgorde: 6 × 98 = 6 × (100 − 2) = 588.

## C2 · Doelen

| “Ik kan …”-doel | Bewijs uit B of C |
| --- | --- |
| Ik kan de commutatieve, associatieve en distributieve eigenschap herkennen en toepassen om handig te rekenen. | B1 opgaven 1–3: hergroeperen bij optellen en vermenigvuldigen, distributiviteit bij 7 × 13 + 7 × 7. B2 opdrachten 1–2, 5 en 6: eigenschap benoemen en toepassen. C1: 6 × 98 = 6 × (100 − 2) = 588. |
| Ik kan het neutraal element, het opslorpend element, het tegengestelde en het omgekeerde gebruiken bij berekeningen. | B1 opgave 4 (absolute waarde, negatieve producten). B2 opdracht 3 (tegengestelde en omgekeerde) en opdracht 4 (opslorpend en neutraal element). A2 dia 6 en dia 8. |
| Ik kan de absolute waarde berekenen en verklaren als de afstand van een getal tot 0. | B1 opgave 4 stap 1: \|−5\| = 5. B2 opdracht 3: \|−18\| = 18 en \|7 − 15\| = 8. A2 dia 6: absolute waarde als afstand tot 0. |
