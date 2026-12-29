# Centrum- en spreidingsmaten

Leerplandoel: LPD 38 · Centrum- en spreidingsmaten (II-WisS''-d, 2e graad doorstroomfinaliteit · B+S'' (5 uur)).
Geldt voor alle leerlingen van de 2e graad doorstroomfinaliteit B+S'' (5 uur), verplicht doel
`II-WisS''-d:38`: “De leerlingen bepalen centrum- en spreidingsmaten: rekenkundig gemiddelde,
mediaan, modus, variatiebreedte, interkwartielafstand en standaardafwijking.”

Deze les gebruikt voor de populatievariantie en -standaardafwijking de formule met noemer **N**
(het aantal waarden van de volledige populatie), zoals in de lesdata en de labfuncties vastgelegd.

## Benodigde middelen

- Projectie: computer met browser en beamer of groot scherm voor het ABC-bord.
- Leerlingen: schrift, potlood, lat (voor de boxplot).
- Optioneel: rekenmachine (voor de vierkantswortel en decimale tussenstappen).
- Geen handboek of werkblad nodig; alle reeksen zijn fictief en eigen materiaal.

## A1 · Voorkennis

Twee open vragen met 40 seconden denktijd.

**1. Gemiddelde en mediaan van een puntenstrook**

Vraag: “De puntenstrook toont de scores 3, 5, 5, 8 en 9. Bereken het rekenkundig gemiddelde en de mediaan. Leg uit.”

Figuur: puntenstrook met waarden 3, 5, 5, 8 en 9 op de as “score (punten)”, domein 0 tot 10.

Modelantwoord: het gemiddelde is `(3 + 5 + 5 + 8 + 9) : 5 = 30 : 5 = 6`. De mediaan: geordend is de reeks 3, 5, 5, 8, 9; de middelste waarde is 5.

**2. Modus en variatiebreedte**

Vraag: “Bepaal de modus en de variatiebreedte van de reeks 2, 2, 4, 5, 5, 5 en 7. Leg uit.”

Modelantwoord: de modus is 5, want 5 komt drie keer voor en 2 maar twee keer. De variatiebreedte is `7 − 2 = 5`: de grootste waarde is 7 en de kleinste is 2.

## A2 · Presentatie

De reeks voor alle voorbeelden is `2, 4, 4, 5, 7, 8` (6 waarden).

1. **Titeldia · “Centrum- en spreidingsmaten”** — ondertitel: “Waar ligt het midden en hoe ver liggen de waarden uit elkaar?”
2. **Denkvraag · “Wat gebeurt met het gemiddelde?”** — De waarde 8 wordt vervangen door 18.
   - Oud: som 30, gemiddelde `30 : 6 = 5`; nieuw: som `30 − 8 + 18 = 40`, gemiddelde `40 : 6 = 6,666… ≈ 6,67`.
   - Mediaan: de nieuwe geordende reeks is 2, 4, 4, 5, 7, 18; de twee middelste waarden zijn nog 4 en 5, dus de mediaan blijft `(4 + 5) : 2 = 4,5`.
3. **Stappen · “Centrummaten voor 2, 4, 4, 5, 7, 8”**
   - Gemiddelde: `(2 + 4 + 4 + 5 + 7 + 8) : 6 = 30 : 6 = 5`.
   - Mediaan: `(4 + 5) : 2 = 4,5`.
   - Modus: 4 komt twee keer voor, de andere waarden één keer; de modus is 4.
4. **Stappen · “Spreidingsmaten voor dezelfde reeks”**
   - Variatiebreedte: `maximum − minimum = 8 − 2 = 6`.
   - Kwartielen volgens de afspraak van het lab: sorteer en neem de onderste helft `2, 4, 4` en de bovenste helft `5, 7, 8`. `Q1 = 4`, `Q3 = 7`.
   - Interkwartielafstand: `IQR = Q3 − Q1 = 7 − 4 = 3`. De helft van de waarden ligt tussen Q1 en Q3.
5. **Vergelijking oplossen · “Populatievariantie en -standaardafwijking stap voor stap”**
   1. `x̄ = (2+4+4+5+7+8)/6 = 5` — eerst het rekenkundig gemiddelde.
   2. `(2−5)² + (4−5)² + (4−5)² + (5−5)² + (7−5)² + (8−5)² = 24` — kwadrateer elke afwijking en tel op: `9 + 1 + 1 + 0 + 4 + 9 = 24`.
   3. `σ² = 24/6 = 4` — deel door `N = 6`, het aantal waarden van de volledige populatie (niet door 5).
   4. `σ = √4 = 2` — de standaardafwijking is de vierkantswortel van de variantie.
6. **Stappen · “Interpreteren en kiezen”**
   - Gemiddelde en mediaan geven de ligging van het centrum; variantie, standaardafwijking, variatiebreedte en IQR geven de spreiding.
   - De standaardafwijking heeft dezelfde eenheid als de metingen; de variantie heeft de eenheid in het kwadraat.
   - Een uitschieter trekt het gemiddelde en de standaardafwijking sterk; mediaan en kwartielen veranderen weinig.
   - Bij een scheve reeks of een uitschieter beschrijven mediaan en IQR vaak beter waar de meeste waarden liggen.
7. **Samenvatting · “Onthoud”** — Centrummaten: gemiddelde, mediaan, modus. Spreidingsmaten: variatiebreedte, kwartielen, IQR, populatievariantie en -standaardafwijking. Populatievariantie: som van de gekwadrateerde afwijkingen gedeeld door N. Besluitlijn: reken eerst het gemiddelde, daarna de afwijkingen; deel de som van de kwadrateren van de afwijkingen door N.

## B1 · Leerlab

Labtype `data`. De leerling leest de puntenstrook of boxplot, rekent op papier en typt het getal. Druk op **Controleer**; bij een fout antwoord blijft de invoer staan en verschijnt de hint; bij een juist antwoord volgt de uitleg en de knop **Volgende** (of **Opnieuw** na de laatste opgave). Er zijn zes opgaven.

**1. Gemiddelde (typen, `expected: '7,5'`, eenheid km)**

- Figuur: puntenstrook met `4, 6, 6, 8, 9, 12` op “fietsafstand (km)”.
- Juist: som `4 + 6 + 6 + 8 + 9 + 12 = 45`; `45 : 6 = 7,5` km.
- Typische fout: de mediaan (7) invullen in plaats van het gemiddelde, of door 5 delen. De hint zegt: tel op en deel door 6.

**2. Mediaan (typen, `expected: '7'`, eenheid km)**

- Juist: geordend `4, 6, 6, 8, 9, 12`; de twee middelste waarden zijn 6 en 8; `(6 + 8) : 2 = 7` km.
- Typische fout: 6 of 8 invullen (één van de twee middelste waarden nemen in plaats van hun gemiddelde), of 7,5 nemen (het gemiddelde).

**3. Modus (typen, `expected: '6'`, eenheid km)**

- Juist: 6 komt twee keer voor, alle andere waarden één keer; de modus is 6 km.
- Typische fout: 7 of 9 invullen omdat die in het midden van de geordende lijst liggen; de modus gaat over de hoogste frequentie, niet over de positie.

**4. Variatiebreedte (typen, `expected: '8'`, eenheid km)**

- Juist: `12 − 4 = 8` km.
- Typische fout: `12 + 4 = 16` of de IQR (3) nemen; variatiebreedte gebruikt alleen de kleinste en de grootste waarde.

**5. Interkwartielafstand uit de boxplot (typen, `expected: '3'`, eenheid km)**

- Figuur: horizontale boxplot van `4, 6, 6, 8, 9, 12` met eenheid km.
- Vijfgetallenoverzicht: minimum 4, Q1 = 6 (mediaan van 4, 6, 6), mediaan = 7, Q3 = 9 (mediaan van 8, 9, 12), maximum 12.
- Juist: `IQR = Q3 − Q1 = 9 − 6 = 3` km.
- Typische fout: de mediaan 7 invullen, of de variatiebreedte `12 − 4 = 8` nemen in plaats van de boxbreedte.

**6. Populatievariantie (typen, `expected: '4'`, tolerantie 0,01, eenheid punten²)**

- Figuur: puntenstrook met `5, 5, 5, 9, 9, 9` op “score (punten)”.
- Juist: gemiddelde `(5+5+5+9+9+9) : 6 = 42 : 6 = 7`. De afwijkingen zijn `5 − 7 = −2` (drie keer) en `9 − 7 = +2` (drie keer). De gekwadrateerde afwijkingen zijn 4 (zes keer): som 24. Variantie `σ² = 24 : 6 = 4`. De standaardafwijking is `√4 = 2`.
- Typische fout: delen door `N − 1 = 5` en `24 : 5 = 4,8` vinden. De opgave vraagt uitdrukkelijk de **populatie**variantie: deel door `N = 6`. Een afgeronde waarde binnen 0,01 van 4 wordt aanvaard; 4,8 wordt afgekeurd.

## B2 · Verplichte opdrachten

**1. Centrummaten en variatiebreedte van een nieuwe reeks**

Opdracht: “De fietsafstanden (km) van zes leerlingen zijn 6, 8, 8, 11, 12 en 15. Bereken het gemiddelde, de mediaan, de modus en de variatiebreedte.”

Uitwerking:

- Geordend: 6, 8, 8, 11, 12, 15. Som `6 + 8 + 8 + 11 + 12 + 15 = 60`; gemiddelde `60 : 6 = 10` km.
- Mediaan: `(8 + 11) : 2 = 9,5` km.
- Modus: 8 (twee keer).
- Variatiebreedte: `15 − 6 = 9` km.

Antwoord: **gemiddelde 10, mediaan 9,5, modus 8, variatiebreedte 9**.

**2. Kwartielen en IQR**

Opdracht: “Gebruik dezelfde reeks 6, 8, 8, 11, 12 en 15. Bepaal Q1, Q3 en de interkwartielafstand (IQR).”

Uitwerking: onderste helft `6, 8, 8` → `Q1 = 8`; bovenste helft `11, 12, 15` → `Q3 = 12`; `IQR = 12 − 8 = 4` km. Antwoord: **Q1 = 8, Q3 = 12, IQR = 4**.

**3. Populatievariantie en -standaardafwijking**

Opdracht: “Bereken voor de reeks 6, 8, 8, 11, 12 en 15 de populatievariantie en de populatiestandaardafwijking. Toon alle tussenstappen.”

Uitwerking: gemiddelde 10. Afwijkingen: `6−10 = −4`, `8−10 = −2`, `8−10 = −2`, `11−10 = 1`, `12−10 = 2`, `15−10 = 5`. Kwadraten: `16 + 4 + 4 + 1 + 4 + 25 = 54`. Populatievariantie: `σ² = 54 : 6 = 9`. Populatiestandaardafwijking: `σ = √9 = 3`. Antwoord: **variantie 9 en standaardafwijking 3**.

**4. Effect van een uitschieter**

Opdracht: “Vervang 15 door 40. De nieuwe reeks is 6, 8, 8, 11, 12 en 40. Bereken het gemiddelde en de mediaan. Welke maat verandert het sterkst? Verklaar.”

Uitwerking:

- Som `6 + 8 + 8 + 11 + 12 + 40 = 85`; gemiddelde `85 : 6 ≈ 14,17`.
- Geordend: 6, 8, 8, 11, 12, 40; mediaan `(8 + 11) : 2 = 9,5` (ongewijzigd).
- Ter vergelijking: de populatievariantie wordt `137,472… ≈ 137,47` en de standaardafwijking `≈ 11,72` (was 9 en 3).
- Het gemiddelde en de standaardafwijking veranderen het sterkst: de uitschieter 40 verhoogt de som sterk. De mediaan kijkt alleen naar de middelste waarden en blijft 9,5.

Antwoord: **gemiddelde ≈ 14,17; mediaan 9,5; het gemiddelde (en de standaardafwijking) is het gevoeligst voor de uitschieter**.

**5. Foutenanalyse: delen door N of door N − 1?**

Opdracht: “Een leerling berekent de populatievariantie van 6, 8, 8, 11, 12 en 15 als 54 : 5 = 10,8. Wat gaat fout? Geef de juiste variantie en standaardafwijking.”

Uitwerking: de leerling deelt de som van de gekwadrateerde afwijkingen (54) door 5 in plaats van door het aantal waarden `N = 6`. Voor een populatie geldt `σ² = 54 : 6 = 9`, en `σ = √9 = 3`. Antwoord: **de deling moet door N = 6 gebeuren; variantie 9, standaardafwijking 3**.

**6. Context: regelmaat vergelijken**

Opdracht: “Twee koerierdiensten leveren gemiddeld even lang: 30 minuten. Dienst A heeft een standaardafwijking van 4 minuten, dienst B een standaardafwijking van 15 minuten. Welke dienst is regelmatiger? Verklaar met het gemiddelde en de standaardafwijking.”

Uitwerking: beide diensten hebben hetzelfde gemiddelde (30 min), dus de ligging van het centrum is gelijk. Dienst A heeft de kleinste standaardafwijking (4 min tegenover 15 min), dus de leveringstijden liggen gemiddeld dichter bij 30 minuten. Dienst A is regelmatiger; dienst B heeft veel grotere schommelingen.

**Criteria voor open werk (B2):**

- Eerst ordenen; daarna de juiste formule kiezen (som : n, middelste waarden, hoogste frequentie, max − min, `Q3 − Q1`, som gekwadrateerde afwijkingen : N, vierkantswortel).
- Alle tussenstappen staan er: gemiddelde, afwijkingen, kwadraten, som, deling door N.
- De eenheid wordt vermeld (km, punten, minuten) en bij de variantie de eenheid in het kwadraat.
- Het onderscheid tussen populatie (noemer N) en steekproef (noemer N − 1) wordt correct gemaakt.

## B2 · Sneller klaar?

Opdracht: “Voeg aan de reeks 6, 8, 8, 11, 12 en 15 een extra meting van 10 toe. De reeks is dan 6, 8, 8, 10, 11, 12 en 15. Bereken het gemiddelde, de mediaan, de populatievariantie en de populatiestandaardafwijking. Wat is er veranderd?”

Uitwerking:

- `n = 7`; som `6 + 8 + 8 + 10 + 11 + 12 + 15 = 70`; gemiddelde `70 : 7 = 10` (blijft 10).
- Geordend is de reeks 6, 8, 8, 10, 11, 12, 15; de 4e waarde (middelste) is 10, dus de mediaan stijgt van 9,5 naar 10.
- Afwijkingen van 10: `−4, −2, −2, 0, 1, 2, 5`; kwadraten `16 + 4 + 4 + 0 + 1 + 4 + 25 = 54`.
- Populatievariantie: `σ² = 54 : 7 ≈ 7,71` (was 9). Populatiestandaardafwijking: `σ = √(54/7) ≈ 2,78` (was 3).

Besluit: het gemiddelde blijft 10 omdat de nieuwe meting precies op het gemiddelde ligt en ze geen gekwadrateerde afwijking toevoegt. De mediaan stijgt naar 10 en de variantie/standaardafwijking dalen omdat de noemer N toeneemt terwijl de som 54 gelijk blijft.

## C1 · Exitticket

Vraag: “De puntenstrook toont de scores 2, 4, 4, 5, 8, 9, 9 en 13. Wat is de interkwartielafstand (IQR)?”

Figuur: puntenstrook met 8 waarden op de as “score (punten)”, domein 0 tot 14.

**Juiste keuze: 5 (keuze 2).**

Berekening: `n = 8`. Onderste helft `2, 4, 4, 5` → `Q1 = (4+4)/2 = 4`. Bovenste helft `8, 9, 9, 13` → `Q3 = (9+9)/2 = 9`. `IQR = Q3 − Q1 = 9 − 4 = 5`. De mediaan is `(5 + 8)/2 = 6,5`.

| Keuze | Antwoord | Waarom fout / welke fout |
| --- | --- | --- |
| 1 | 4 | Dit is Q1 (het eerste kwartiel), niet de afstand tussen Q1 en Q3. |
| 2 | **5** | **Juist:** `Q3 − Q1 = 9 − 4 = 5`. |
| 3 | 9 | Dit is Q3 (het derde kwartiel); de leerling vergat Q1 af te trekken. |
| 4 | 11 | Dit is de variatiebreedte `13 − 2 = 11`, niet de interkwartielafstand. |

## C2 · Doelen

- **Ik kan de centrummaten gemiddelde, mediaan en modus berekenen en vergelijken.** Bewijs: B1 opgaven 1–3 en B2 opgaven 1 en 4 (gemiddelde vs. mediaan bij een uitschieter).
- **Ik kan de spreidingsmaten variatiebreedte, kwartielen, interkwartielafstand, populatievariantie en populatiestandaardafwijking berekenen.** Bewijs: B1 opgaven 4–6 en B2 opgaven 2, 3, 5; C1 (IQR uit Q1 en Q3).
- **Ik kan de juiste maat kiezen en mijn keuze verklaren, ook bij een uitschieter.** Bewijs: B2 opgaven 4 en 6 en de extra opgave (effect van een meting op het gemiddelde); A2-dia “Interpreteren en kiezen”.
