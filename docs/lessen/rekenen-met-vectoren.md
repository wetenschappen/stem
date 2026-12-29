# Rekenen met vectoren

**Bordtitel:** *Hoe bereken je met vectoren in het vlak de som, het midden en de norm?*  
**Route:** `/stem/lessen/rekenen-met-vectoren/` · **Lesdata:** `src/lessons/rekenen-met-vectoren.js`  
**Tijd:** A 15 min · B 30 min · C 5 min

Leerplandoel: LPD 14 · Rekenen met vectoren. Dit geldt voor alle leerlingen van de 2e graad doorstroomfinaliteit, B+S″ (5 uur) (leerplan II-WisS″-d, verplicht doel II-WisS″-d:14).

## Benodigde middelen

- **Projectie:** een computer met browser en een beamer of groot scherm voor het ABC-bord.
- **Leerlingen:** schrift (ruitjes), potlood, lat of geodriehoek.
- **Optioneel:** een rekenmachine voor het benaderen van vierkantswortels; de opgaven in het lab zijn exact oplosbaar zonder rekenmachine.
- **Niet nodig:** handboek of eigen toestellen.

## A1 · Voorkennis

**Vraag 1 · `afstand`:** Hoe bereken je de afstand tussen twee punten A(x₁; y₁) en B(x₂; y₂)? Formuleer met de stelling van Pythagoras.

*Modelantwoord:* De horizontale verandering is x₂ − x₁, de verticale verandering is y₂ − y₁. De afstand is de schuine zijde van de rechthoekige driehoek: |AB| = √((x₂ − x₁)² + (y₂ − y₁)²).

**Vraag 2 · `midden`:** Hoe bereken je de coördinaten van het midden M van het lijnstuk [AB] met A(x₁; y₁) en B(x₂; y₂)?

*Modelantwoord:* Het midden is het gemiddelde van de coördinaten: M((x₁ + x₂)/2; (y₁ + y₂)/2). Voor A(2; 1) en B(6; 5) wordt dat M(4; 3).

## A2 · Presentatie

1. **Titel — Rekenen met vectoren.** Met componenten werk je eenvoudig: optellen, aftrekken, scalair vermenigvuldigen en de norm berekenen.
2. **Denkvraag — Hoe lang is de pijl?** u = (3, 4). Welke stelling gebruik je?  
   *Antwoord:* |u| = √(3² + 4²) = √(9 + 16) = √25 = 5. De horizontale en de verticale component zijn de rechthoekszijden, de pijl is de schuine zijde.
3. **Definitie — Norm van een vector.** u = (u₁, u₂) = (x, y); de norm is |u| = √(x² + y²), dus |u|² = x² + y². De norm is nooit negatief en de norm van de nulvector is 0. De afstand tussen A en B is de norm van AB = B − A. Voorbeelden: u = (3, 4) geeft |u| = 5; v = (−5, 12) geeft |v| = √(25 + 144) = 13.
4. **Uitgewerkt voorbeeld — de norm van u = (3, 4).**  
   |u| = √(x² + y²);  
   |u| = √(3² + 4²);  
   |u| = √(9 + 16) = √25;  
   |u| = 5.
5. **Uitgewerkt voorbeeld — het midden van [AB].** A(2; 1), B(6; 5); M = ((2 + 6)/2; (1 + 5)/2) = (4; 3). Met vectoren: (A + B)/2 = ((2, 1) + (6, 5))/2 = (4, 3).
6. **Uitgewerkt voorbeeld — het zwaartepunt van een driehoek.** A(0; 0), B(6; 2), C(3; 7).  
   Z = ((x_A + x_B + x_C)/3; (y_A + y_B + y_C)/3) = ((0 + 6 + 3)/3; (0 + 2 + 7)/3) = (9/3; 9/3) = (3; 3). Controle: ((0, 0) + (6, 2) + (3, 7))/3 = (9, 9)/3 = (3, 3).
7. **Stappen — Rekenen met componenten.** Optellen: u + v = (u₁ + v₁, u₂ + v₂). Aftrekken: u − v = (u₁ − v₁, u₂ − v₂). Scalair vermenigvuldigen: k · u = (k · u₁, k · u₂). Norm: |u| = √(u₁² + u₂²). Midden van [AB]: M = ((x_A + x_B)/2; (y_A + y_B)/2). Zwaartepunt van driehoek ABC: Z = ((x_A + x_B + x_C)/3; (y_A + y_B + y_C)/3).
8. **Samenvatting — Onthoud.** Optellen en aftrekken doe je component per component. De norm is de lengte van de pijl: |u| = √(u₁² + u₂²). Het midden deel je door 2; het zwaartepunt van een driehoek deel je door 3.

## B1 · Leerlab

Het lab gebruikt het labtype `vector`. Bij **number** typt de leerling één getal (knop **Controleer**), bij **components** twee componenten in `x =` en `y =`. Exacte invoer zoals `5`, `5,0` of `sqrt(25)` wordt als dezelfde waarde gecontroleerd.

1. **`norm` (number) · Bereken de norm van u = (3, 4).** Figuur: u van (0, 0) naar (3, 4).  
   *Juist antwoord:* 5, want |u| = √(3² + 4²) = √25 = 5.  
   *Waarom een fout antwoord typisch is:* wie de componenten optelt (3 + 4 = 7) vergeet de kwadraten en de wortel. Wie 3² + 4² = 25 invult, geeft |u|² en niet |u|.
2. **`midden` (components) · Bepaal de coördinaten van het midden M van [AB].** Figuur: A(2, 1) en B(6, 5).  
   *Juist antwoord:* x = 4, y = 3, want M = ((2 + 6)/2; (1 + 5)/2) = (4; 3).  
   *Waarom een fout antwoord typisch is:* wie de coördinaten van A en B aftrekt, berekent de componenten van AB = (4, 4) in plaats van het midden.
3. **`verschil` (components) · Bepaal de componenten van u − v.** Figuur: u van (0, 0) naar (5, −2) en v van (0, 0) naar (1, 3).  
   *Juist antwoord:* x = 4, y = −5, want u − v = (5 − 1, −2 − 3) = (4, −5).  
   *Waarom een fout antwoord typisch is:* wie −2 − 3 als −2 + 3 = 1 berekent, vergeet dat het aftrekken van een positief getal verder van nul naar beneden gaat.
4. **`component-uit-norm` (number) · Van w = (x, 5) is |w| = 13. Bereken de positieve x.**  
   *Juist antwoord:* 12, want x² = 13² − 5² = 169 − 25 = 144 en x = √144 = 12.  
   *Waarom een fout antwoord typisch is:* wie 13 − 5 = 8 rekent, trekt de lengten af in plaats van de kwadraten. Wie x = ±12 neemt zonder het positieve te kiezen, antwoordt niet op de vraag.

## B2 · Verplichte opdrachten

**1. Gegeven u = (4, −2) en v = (−1, 6). Bereken u + v, u − v, 2u en −3v.**  
*Uitwerking:* u + v = (4 + (−1), −2 + 6) = (3, 4). u − v = (4 − (−1), −2 − 6) = (5, −8). 2u = (2 · 4, 2 · (−2)) = (8, −4). −3v = (−3 · (−1), −3 · 6) = (3, −18).

**2. Bereken de norm van a = (5, 12) en b = (−8, 6).**  
*Uitwerking:* |a| = √(5² + 12²) = √(25 + 144) = √169 = 13. |b| = √((−8)² + 6²) = √(64 + 36) = √100 = 10.

**3. Een vector c heeft norm 17 en x-component 8. Bereken de mogelijke y-componenten.**  
*Uitwerking:* y² = 17² − 8² = 289 − 64 = 225, dus y = 15 of y = −15. Er zijn twee mogelijkheden, want een kwadraat heeft een positieve en een negatieve wortel: (8, 15) en (8, −15) hebben beide norm 17.

**4. Bepaal het midden van [AB] met A(−3; 4) en B(5; −2).**  
*Uitwerking:* M = (((−3) + 5)/2; (4 + (−2))/2) = (2/2; 2/2) = (1; 1).

**5. Context: ophangpunt.** Een kunstwerk hangt aan drie kabels die samenkomen in het zwaartepunt van de driehoek met A(1; 2), B(7; 4) en C(4; 9). Bereken de coördinaten van het ophangpunt.  
*Uitwerking:* Z = ((1 + 7 + 4)/3; (2 + 4 + 9)/3) = (12/3; 15/3) = (4; 5). Het ophangpunt is (4; 5).

**6. Foutenanalyse.** Een leerling berekent de norm van u = (−3, 4) als −3 + 4 = 1. Wat is fout?  
*Uitwerking:* De leerling telt de componenten op in plaats van de kwadraten op te tellen en de vierkantswortel te nemen. De norm is |u| = √((−3)² + 4²) = √(9 + 16) = √25 = 5. Ook: een norm (lengte) kan nooit negatief zijn, dus −3 + 4 als tussenstap is niet zomaar fout als som, maar het is niet de formule voor de norm.

## B2 · Sneller klaar?

**Extra opgave:** A(2; 1), B(6; 3) en C(4; 6) vormen een driehoek. Bereken het midden M van [AB] en het zwaartepunt Z van driehoek ABC. Ligt Z op de rechte door C en M? Controleer.

*Uitwerking:* M = ((2 + 6)/2; (1 + 3)/2) = (4; 2). Z = ((2 + 6 + 4)/3; (1 + 3 + 6)/3) = (12/3; 10/3) = (4; 10/3). De rechte door C(4; 6) en M(4; 2) is verticaal met vergelijking x = 4. Z heeft x = 4, dus Z ligt op die rechte (de zwaartelijn vanuit C). Bovendien ligt Z twee derde van de weg van C naar M: C + (2/3)(M − C) = (4; 6) + (2/3)(0; −4) = (4; 10/3).

## C1 · Exitticket

**Vraag:** De punten A(1; 2) en B(9; 17) zijn de eindpunten van een lijnstuk. Hoe lang is het lijnstuk [AB]?

**Juiste antwoord: keuze 1 · 17.** AB = (9 − 1, 17 − 2) = (8, 15), dus |AB| = √(8² + 15²) = √(64 + 225) = √289 = 17.

**Waarom de afleiders fout zijn:**
- **Keuze 2 · 23:** de leerling telt de componenten op (8 + 15 = 23) in plaats van de kwadraten op te tellen en de wortel te trekken.
- **Keuze 3 · 289:** de leerling berekent 8² + 15² = 64 + 225 = 289 maar vergeet de vierkantswortel te nemen: 289 is |AB|², niet |AB|.
- **Keuze 4 · √161:** de leerling trekt de kwadraten af (15² − 8² = 225 − 64 = 161) in plaats van ze op te tellen; dat is de verkeerde driehoek.

## C2 · Doelen

- **Ik kan vectoren optellen, aftrekken en scalair vermenigvuldigen met hun componenten.** Bewijs: B1-opgave 3; B2-opgaven 1 en 3; C1.
- **Ik kan de norm van een vector berekenen met de stelling van Pythagoras.** Bewijs: B1-opgaven 1 en 4; B2-opgaven 2, 3 en 6; C1.
- **Ik kan de coördinaten van het midden van een lijnstuk en het zwaartepunt van een driehoek berekenen.** Bewijs: B1-opgave 2; B2-opgaven 4 en 5 en de extra opgave.
