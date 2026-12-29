# Verwante hoeken

**Bordtitel:** *Hoe herleid je sin, cos en tan van verwante hoeken?*  
**Route:** `/stem/lessen/verwante-hoeken/` · **Lesdata:** `src/lessons/verwante-hoeken.js`  
**Tijd:** A 15 min · B 30 min · C 5 min

Leerplandoel: LPD 16 · Verwante hoeken (II-WisS''-d).  
Officiële doeltekst: “De leerlingen gebruiken goniometrische formules om uitdrukkingen te vereenvoudigen.” Het doel geldt voor de leerlingen van de 2e graad doorstroomfinaliteit · B+S'' (5 uur), leerplan II-WisS''-d.

De les gebruikt uitsluitend eigen materiaal en fictieve contexten. De formules voor verwante hoeken worden niet als losse regels aangeleerd: de leerling tekent P op de goniometrische cirkel, zoekt het punt bij de verwante hoek en leest daar de coördinaten (cos α; sin α) af.

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen:** schrift, potlood, lat en geodriehoek (gradenboog).
- **Optioneel:** GeoGebra of een rekenmachine om een numerieke waarde te controleren. Alle opgaven hebben exacte antwoorden.

## A1 · Voorkennis

**Vraag 1 (`supplement-complement`)**

*Opdracht:* “Wat zijn supplementaire hoeken? En complementaire hoeken? Geef van elk een voorbeeld.”

*Modelantwoord:* Supplementaire hoeken zijn twee hoeken waarvan de som 180° is, bijvoorbeeld 30° en 150°, want `30° + 150° = 180°`. Complementaire hoeken zijn twee hoeken waarvan de som 90° is, bijvoorbeeld 30° en 60°, want `30° + 60° = 90°`.

**Vraag 2 (`punt-op-cirkel`)**

*Opdracht:* “P ligt op de goniometrische cirkel bij α = 30°. Welke coördinaten heeft P? Hoe lees je daaruit sin 30° en cos 30° af?”

*Modelantwoord:* Op de goniometrische cirkel is `P(cos 30°; sin 30°)`:

- `cos 30° = √3/2`, dus `x_P = √3/2`;
- `sin 30° = 1/2`, dus `y_P = 1/2`.

Dus `P(√3/2; 1/2)`. De cosinus is de x-coördinaat en de sinus is de y-coördinaat van P.

## A2 · Presentatie

**Dia 1 · titel:** “Verwante hoeken” — ondertitel: “Hoe herleid je sin, cos en tan van verwante hoeken met de goniometrische cirkel?”

**Dia 2 · predict — Spiegel P om de y-as**

*Vraag:* “P ligt op de goniometrische cirkel bij α = 30°. Je spiegelt P om de y-as. Welke hoek hoort bij het spiegelbeeld? Wat verandert er aan sin en cos?”

*Onthulling:* Het spiegelbeeld van P om de y-as hoort bij `180° − 30° = 150°`. De y-coördinaat blijft gelijk, dus `sin 150° = sin 30° = 1/2`. De x-coördinaat verandert van teken, dus `cos 150° = −cos 30° = −√3/2`.

**Dia 3 · steps — Supplementaire hoeken: 180° − α**

1. `P` bij de hoek α heeft coördinaten `(cos α; sin α)`.
2. Het spiegelbeeld om de y-as heeft coördinaten `(−cos α; sin α)` en hoort bij `180° − α`.
3. `sin(180° − α) = sin α` en `cos(180° − α) = −cos α`.
4. `tan(180° − α) = sin(180° − α) / cos(180° − α) = −tan α`.

**Dia 4 · steps — Tegengestelde hoeken: −α**

1. Het spiegelbeeld van P om de x-as heeft coördinaten `(cos α; −sin α)` en hoort bij `−α`.
2. `cos(−α) = cos α` — de x-coördinaat blijft gelijk.
3. `sin(−α) = −sin α` — de y-coördinaat verandert van teken.
4. `tan(−α) = sin(−α) / cos(−α) = −tan α`.

**Dia 5 · steps — Complementaire hoeken: 90° − α**

1. `90° − α` is het complement van α: samen vormen ze een rechte hoek van 90°.
2. Op de cirkel verwisselen de coördinaten: het punt bij `90° − α` is `(sin α; cos α)`. Dat volgt uit de symmetrie om de rechte `y = x`.
3. `sin(90° − α) = cos α` en `cos(90° − α) = sin α`.

**Dia 6 · steps — Een halve draai: α + 180°**

1. Het punt bij `α + 180°` ligt diametraal tegenover P, langs de rechte door O.
2. De coördinaten zijn `(−cos α; −sin α)`: beide tekens veranderen.
3. `sin(α + 180°) = −sin α` en `cos(α + 180°) = −cos α`.
4. `tan(α + 180°) = (−sin α) / (−cos α) = tan α`.

**Dia 7 · equation-solver — Uitgewerkt voorbeeld: vereenvoudig sin(180° − α) + sin α**

1. `sin(180° − α) + sin α` — vertrek van de uitdrukking.
2. `= sin α + sin α` — supplementaire hoeken: `sin(180° − α) = sin α`.
3. `= 2 sin α` — gelijke termen optellen.

**Dia 8 · equation-solver — Uitgewerkt voorbeeld: 150° als verwante hoek van 30°**

1. `sin 150° = sin(180° − 30°) = sin 30° = 1/2` — de sinus blijft gelijk.
2. `cos 150° = cos(180° − 30°) = −cos 30° = −√3/2` — de cosinus wisselt van teken.
3. `tan 150° = sin 150° / cos 150° = (1/2) / (−√3/2) = −√3/3` — de tangens is het quotiënt van sinus en cosinus.

**Dia 9 · summary — Onthoud**

- Supplementaire hoeken: `sin(180° − α) = sin α`, `cos(180° − α) = −cos α`, `tan(180° − α) = −tan α`.
- Tegengestelde hoeken: `sin(−α) = −sin α`, `cos(−α) = cos α`, `tan(−α) = −tan α`.
- Complementaire hoeken: `sin(90° − α) = cos α`, `cos(90° − α) = sin α`.
- Een halve draai: `sin(α + 180°) = −sin α`, `cos(α + 180°) = −cos α`, `tan(α + 180°) = tan α`.
- Je hoeft de formules niet van buiten te kennen: teken P, zoek het punt bij de verwante hoek en lees de coördinaten af.

## B1 · Leerlab

Het lab is van het type `trigonometry` (`TrigonometryLab.vue` met `UnitCircleFigure.vue`). De figuur toont de hoek `α = ...°` met de boog en het punt `P`; bij deze les is er telkens een streeplijn voor de referentiehoek. De coördinaten van P worden niet getoond. De leerling typt een exacte waarde in **Jouw antwoord** (`1/2`, `0,5`, `sqrt(3)/2`, `√3/2`, `−1/2` zijn geldig) en drukt op **Controleer**. Na een fout verschijnt de hint; na een juist antwoord volgt de uitleg en **Volgende** (bij de laatste opgave **Opnieuw**). Bij de keuzevraag kiest de leerling een antwoordknop en drukt hij op **Controleer**.

| Nr. | Opgave | Figuur | Juist antwoord | Typische fout en waarom |
| ---: | --- | --- | :---: | --- |
| 1 | `sinus-150` · Bepaal de exacte waarde van sin 150°. | α = 150°, streeplijn 30° | **`1/2`** | `−1/2`: verwisselt sin met cos of denkt dat kwadrant II een negatieve sinus geeft. In kwadrant II is y_P positief, dus sin 150° = sin 30° = 1/2. |
| 2 | `cosinus-135` · Bepaal de exacte waarde van cos 135°. | α = 135°, streeplijn 45° | **`-sqrt(2)/2`** | `sqrt(2)/2`: vergeet dat x_P in kwadrant II negatief is. `-sqrt(3)/2` gebruikt de referentiehoek 60° in plaats van 45°. |
| 3 | `sinus-min-45` · Bepaal de exacte waarde van sin(−45°). | α = −45°, streeplijn 45° | **`-sqrt(2)/2`** | `sqrt(2)/2`: negeert het minteken en gebruikt sin 45° in plaats van sin(−45°) = −sin 45°. |
| 4 | `cosinus-120` · Bepaal de exacte waarde van cos 120°. | α = 120°, streeplijn 60° | **`-1/2`** | `1/2`: vergeet het teken van de cosinus in kwadrant II. `-sqrt(3)/2` verwart cos 60° met sin 60°. |
| 5 | `tangens-225` · Bepaal de exacte waarde van tan 225°. | α = 225°, streeplijn 45° | **`1`** | `-1`: denkt dat een hoek in kwadrant III een negatieve tangens heeft. In kwadrant III zijn sin en cos beide negatief, dus hun quotiënt is positief. |
| 6 | `keuze-formule` · Welke bewering is juist voor elke hoek α waarvoor de uitdrukking bestaat? | α = 150°, streeplijn 30° | **`sin(180° − α) = sin α`** | `sin(180° − α) = −sin α`: verwart de sinus met de cosinus, die wel van teken wisselt. `cos(180° − α) = cos α`: vergeet dat x_P van teken verandert bij spiegeling om de y-as. `tan(−α) = tan α`: de tangens is oneven, dus `tan(−α) = −tan α`. |

## B2 · Verplichte opdrachten

1. **Bereken exact: sin 135°, cos 135° en tan 135°.**
   - `135° = 180° − 45°`: supplementaire hoek van 45°.
   - `sin 135° = sin 45° = √2/2`.
   - `cos 135° = −cos 45° = −√2/2`.
   - `tan 135° = sin 135° / cos 135° = (√2/2) / (−√2/2) = −1` (of `tan 135° = −tan 45° = −1`).
2. **Bereken exact: sin 210°, cos 210° en tan 210°.**
   - `210° = 30° + 180°`.
   - `sin 210° = sin(30° + 180°) = −sin 30° = −1/2`.
   - `cos 210° = cos(30° + 180°) = −cos 30° = −√3/2`.
   - `tan 210° = tan(30° + 180°) = tan 30° = √3/3`. Controle: `(−1/2) / (−√3/2) = 1/√3 = √3/3`.
3. **Vereenvoudig: cos(180° − α) + cos α.**
   - `cos(180° − α) = −cos α` (supplementaire hoeken).
   - `−cos α + cos α = 0`.
4. **Vereenvoudig: cos(90° − α) − sin(α + 180°).**
   - `cos(90° − α) = sin α` (complementaire hoeken).
   - `sin(α + 180°) = −sin α` (een halve draai).
   - `sin α − (−sin α) = sin α + sin α = 2 sin α`.
5. **Context: twee tegenoverliggende wieken van een windmolen (60° en 240°).**
   - Eerste wiek bij `α = 60°`: `sin 60° = √3/2` en `cos 60° = 1/2`.
   - Tegenoverliggende wiek bij `α + 180° = 240°`: `sin 240° = −sin 60° = −√3/2` en `cos 240° = −cos 60° = −1/2`.
   - De sinus en de cosinus veranderen dus van teken, want bij `α + 180°` worden beide coördinaten van P omgekeerd: `P′(−cos α; −sin α)`.
   - De tangens blijft gelijk: `tan 240° = sin 240° / cos 240° = (−√3/2) / (−1/2) = √3 = tan 60°`. De twee mintekens vallen weg in het quotiënt.
6. **Foutenanalyse: “sin(90° − α) = −sin α en cos(−α) = −cos α.”**
   - Eerste fout: bij `90° − α` verwisselen de coördinaten. Het punt is `(sin α; cos α)`, dus `sin(90° − α) = cos α`, niet `−sin α`.
   - Tweede fout: `−α` is de spiegeling om de x-as; de x-coördinaat blijft gelijk. Dus `cos(−α) = cos α`, niet `−cos α`. Alleen `sin(−α)` verandert van teken: `sin(−α) = −sin α`.
   - Verbeterd: `sin(90° − α) = cos α` en `cos(−α) = cos α`.

## B2 · Sneller klaar?

**Vereenvoudig: sin(180° − α) · cos(−α) + cos(180° − α) · sin α.**

- `sin(180° − α) = sin α` en `cos(180° − α) = −cos α` (supplementaire hoeken).
- `cos(−α) = cos α` (tegengestelde hoeken).
- Invullen: `sin α · cos α + (−cos α) · sin α = sin α cos α − cos α sin α = 0`.

De uitdrukking is dus gelijk aan `0` voor elke hoek α waarvoor ze gedefinieerd is.

## C1 · Exitticket

**Vraag:** Vereenvoudig `sin(−α) + sin(180° + α)`.

**Juist antwoord: keuze 1** (`−2 sin α`).

- `sin(−α) = −sin α` (tegengestelde hoeken).
- `sin(180° + α) = sin(α + 180°) = −sin α` (een halve draai).
- `−sin α + (−sin α) = −2 sin α`.

| Keuze | Antwoord | Wat de leerling dan fout doet |
| :---: | --- | --- |
| 1 | **`−2 sin α`** | Juist: beide termen zijn `−sin α`. |
| 2 | `0` | Denkt dat `sin(180° + α) = sin α` (verwart met `tan(α + 180°) = tan α`); dan vallen `−sin α` en `sin α` weg. |
| 3 | `2 sin α` | Negeert beide mintekens: denkt dat `sin(−α) = sin α` en dat `sin(180° + α) = sin α`. |
| 4 | `−2 cos α` | Verwart de sinus met de cosinus of past de complementaire formule `sin(90° − α) = cos α` toe op `180° + α`. |

## C2 · Doelen

- **Ik kan de formules voor supplementaire, tegengestelde en complementaire hoeken en voor α + 180° afleiden uit de goniometrische cirkel.** — Bewijs: A2-dia’s 3–6; B1-opgave 6 over de juiste bewering; B2-opgave 6 (foutenanalyse van twee verkeerde formules).
- **Ik kan met verwante hoeken een goniometrische waarde berekenen als exacte waarde, met het juiste teken.** — Bewijs: B1-opgaven 1–5 (sin 150°, cos 135°, sin(−45°), cos 120°, tan 225°); B2-opgaven 1, 2 en 5; C1.
- **Ik kan een uitdrukking met verwante hoeken vereenvoudigen door de juiste formule toe te passen.** — Bewijs: B2-opgaven 3, 4 en de extra opgave; C1 (vereenvoudig `sin(−α) + sin(180° + α)`).
