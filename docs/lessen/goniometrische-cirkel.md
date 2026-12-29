# Goniometrische cirkel

**Bordtitel:** *Hoe lees je sin α, cos α en tan α af op de goniometrische cirkel?*  
**Route:** `/stem/lessen/goniometrische-cirkel/` · **Lesdata:** `src/lessons/goniometrische-cirkel.js`  
**Tijd:** A 15 min · B 30 min · C 5 min

Leerplandoel: LPD 15+ · Georiënteerde hoeken op de goniometrische cirkel (II-WisS''-d).  
Officiële doeltekst: “De leerlingen bepalen goniometrische getallen van georiënteerde hoeken met behulp van de goniometrische cirkel.” Het doel geldt voor de leerlingen van de 2e graad doorstroomfinaliteit · B+S'' (5 uur), leerplan II-WisS''-d.

De les gebruikt uitsluitend eigen materiaal en fictieve contexten. De goniometrische cirkel is de cirkel met middelpunt O(0; 0) en straal 1. Bij een georiënteerde hoek α hoort één punt P met coördinaten (cos α; sin α). Een positieve hoek draait tegenwijzerzin; een negatieve hoek draait wijzerzin. Hoeken die een veelvoud van 360° verschillen, geven hetzelfde punt P.

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen:** schrift, potlood, lat en geodriehoek (gradenboog).
- **Optioneel:** GeoGebra of een rekenmachine om een numerieke waarde te controleren. Alle opgaven hebben exacte antwoorden en kunnen met de hand worden bepaald.

## A1 · Voorkennis

**Vraag 1 (`eenheidscirkel`)**

*Opdracht:* “Een punt P ligt op de cirkel met middelpunt O(0; 0) en straal 1. De coördinaten van P zijn (0,6; 0,8). Toon met de stelling van Pythagoras dat |OP| = 1.”

*Modelantwoord:* De afstand van O tot P is de schuine zijde van een rechthoekige driehoek met rechthoekszijden 0,6 en 0,8:

- `0,6² = 0,36`
- `0,8² = 0,64`
- `|OP|² = 0,36 + 0,64 = 1`
- `|OP| = √1 = 1`

Het punt P ligt dus precies op de cirkel met middelpunt O en straal 1.

**Vraag 2 (`georiënteerd`)**

*Opdracht:* “Hoeveel graden draai je tegenwijzerzin om van de positieve x-as bij 150° te komen? Hoe noteer je een hoek van 30° in wijzerzin?”

*Modelantwoord:* Van de positieve x-as tot 150° draai je 150° tegenwijzerzin; dat is de positieve draairichting. Een hoek van 30° in wijzerzin noteer je als `−30°`: de tekenkeuze geeft de draairichting aan.

## A2 · Presentatie

**Dia 1 · titel:** “De goniometrische cirkel” — ondertitel: “Hoe bepaal je sin α, cos α en tan α met de cirkel met straal 1?”

**Dia 2 · definition — Wat is de goniometrische cirkel?**

- Formule: `x² + y² = 1`.
- De cirkel heeft middelpunt `O(0; 0)` en straal 1.
- Bij een georiënteerde hoek α hoort precies één punt `P` op de cirkel: `P(cos α; sin α)`.
- Positieve draairichting: tegenwijzerzin. Negatieve draairichting: wijzerzin.
- Voorbeelden: `α = 150°` ligt in kwadrant II; `α = −30°` is 30° in wijzerzin en ligt in kwadrant IV.

**Dia 3 · predict — Waar ligt P bij 150°?**

*Vraag:* “P ligt op de goniometrische cirkel bij α = 150°. In welk kwadrant ligt P? Welk teken hebben sin α en cos α?”

*Onthulling:* 150° ligt tussen 90° en 180°, dus P ligt in kwadrant II. Daar is `x_P < 0` en `y_P > 0`: `cos 150° < 0` en `sin 150° > 0`.

**Dia 4 · steps — De coördinaten van P**

1. De straal is 1. Bij de georiënteerde hoek α hoort `P(cos α; sin α)`.
2. De eerste coördinaat is de cosinus: `cos α = x_P`.
3. De tweede coördinaat is de sinus: `sin α = y_P`.
4. De tangens is het quotiënt: `tan α = y_P / x_P = sin α / cos α`, voor `cos α ≠ 0`.

**Dia 5 · equation-solver — Uitgewerkt voorbeeld: α = −30°**

1. `−30°` — 30° in wijzerzin vanaf de positieve x-as.
2. `P(cos(−30°); sin(−30°)) = (√3/2; −1/2)` — De referentiehoek is 30°; P ligt in kwadrant IV met x positief en y negatief.
3. `sin(−30°) = −1/2` en `cos(−30°) = √3/2` — Lees y_P af voor de sinus en x_P voor de cosinus.
4. `tan(−30°) = (−1/2) / (√3/2) = −1/√3 = −√3/3` — Maak de noemer wortelvrij.

**Dia 6 · equation-solver — Waarom is sin 390° = sin 30°?**

1. `390° = 360° + 30°` — Eén volledige draai van 360° brengt je terug bij de positieve x-as.
2. `P bij 390° = P bij 30°` — Na 360° + 30° sta je op hetzelfde punt op de gesloten cirkel.
3. `sin 390° = y_P = sin 30° = 1/2` — Ook `cos 390° = cos 30° = √3/2` en `tan 390° = tan 30° = √3/3`.
4. `sin(α + k · 360°) = sin α` voor elk geheel getal k; hetzelfde geldt voor cos en tan.

**Dia 7 · steps — Speciale hoeken in het eerste kwadrant**

| α | sin α | cos α | tan α |
| ---: | :---: | :---: | :---: |
| 0° | 0 | 1 | 0 |
| 30° | 1/2 | √3/2 | √3/3 |
| 45° | √2/2 | √2/2 | 1 |
| 60° | √3/2 | 1/2 | √3 |
| 90° | 1 | 0 | bestaat niet |

**Dia 8 · steps — De tekens in de vier kwadranten**

| Kwadrant | x_P = cos α | y_P = sin α | tan α = y_P / x_P |
| :---: | :---: | :---: | :---: |
| I (0°–90°) | + | + | + |
| II (90°–180°) | − | + | − |
| III (180°–270°) | − | − | + |
| IV (270°–360°) | + | − | − |

Op de assen is één coördinaat 0: bij 90° en 270° is `cos α = 0` en bestaat `tan α` niet, want je zou door 0 delen.

**Dia 9 · steps — Alle speciale hoeken herkennen**

- Eerste kwadrant: 0°, 30°, 45°, 60°, 90°.
- Tweede kwadrant: 120° = 180° − 60°, 135° = 180° − 45°, 150° = 180° − 30°. Sinus positief, cosinus negatief.
- Derde kwadrant: 210° = 180° + 30°, 225° = 180° + 45°, 240° = 180° + 60°. Sinus en cosinus negatief.
- Vierde kwadrant: 300° = 360° − 60°, 315° = 360° − 45°, 330° = 360° − 30°. Sinus negatief, cosinus positief.
- Op de assen: 180° geeft `P(−1; 0)`, 270° geeft `P(0; −1)`, 0° en 360° geven `P(1; 0)`.

Volledige tabel van de speciale hoeken:

| α | sin α | cos α | tan α |
| ---: | :---: | :---: | :---: |
| 0° | 0 | 1 | 0 |
| 30° | 1/2 | √3/2 | √3/3 |
| 45° | √2/2 | √2/2 | 1 |
| 60° | √3/2 | 1/2 | √3 |
| 90° | 1 | 0 | niet gedefinieerd |
| 120° | √3/2 | −1/2 | −√3 |
| 135° | √2/2 | −√2/2 | −1 |
| 150° | 1/2 | −√3/2 | −√3/3 |
| 180° | 0 | −1 | 0 |
| 210° | −1/2 | −√3/2 | √3/3 |
| 225° | −√2/2 | −√2/2 | 1 |
| 240° | −√3/2 | −1/2 | √3 |
| 270° | −1 | 0 | niet gedefinieerd |
| 300° | −√3/2 | 1/2 | −√3 |
| 315° | −√2/2 | √2/2 | −1 |
| 330° | −1/2 | √3/2 | −√3/3 |

**Dia 10 · summary — Onthoud**

- Op de goniometrische cirkel heeft P bij de hoek α de coördinaten `P(cos α; sin α)`.
- `cos α = x_P`, `sin α = y_P` en `tan α = y_P / x_P = sin α / cos α` (als `cos α ≠ 0`).
- Hoeken die een veelvoud van 360° verschillen, geven hetzelfde punt P: `α + k · 360°`.
- Het teken van sin α, cos α en tan α hangt af van het kwadrant van P.

## B1 · Leerlab

Het lab is van het type `trigonometry` (`TrigonometryLab.vue` met `UnitCircleFigure.vue`). De figuur toont de cirkel, de assen, de georiënteerde hoek `α = ...°` met boog, het punt `P` en — waar opgegeven — een streeplijn voor de referentiehoek. De coördinaten van P worden **nooit** getoond: de leerling bepaalt ze zelf.

Per opgave typt de leerling bij een `value`-opgave een exacte waarde in het veld **Jouw antwoord** en drukt hij op **Controleer**. `1/2`, `0,5`, `sqrt(3)/2`, `√3/2` en `−1/2` zijn allemaal geldig: de invoer wordt genormaliseerd en numeriek vergeleken met tolerantie `10⁻⁹`. Na een fout blijft de invoer staan en verschijnt de hint; na een juist antwoord volgt de uitleg en de knop **Volgende** (bij de laatste opgave **Opnieuw**). Bij een `choice`-opgave kiest de leerling een antwoordknop en drukt hij op **Controleer**.

| Nr. | Opgave | Figuur | Juist antwoord | Typische fout en waarom |
| ---: | --- | --- | :---: | --- |
| 1 | `sinus-150` · Bepaal de exacte waarde van sin 150°. | α = 150°, streeplijn 30° | **`1/2`** | `−1/2`: denkt dat een hoek in kwadrant II een negatieve sinus heeft. In kwadrant II is y_P positief, dus sin 150° is positief. Wie `√3/2` invult, verwart sin 30° met cos 30°. |
| 2 | `cosinus-210` · Bepaal de exacte waarde van cos 210°. | α = 210°, streeplijn 30° | **`-sqrt(3)/2`** | `sqrt(3)/2`: vergeet het teken. 210° = 180° + 30° ligt in kwadrant III, waar x_P negatief is. `-1/2` verwart cos 30° (√3/2) met cos 60° (1/2). |
| 3 | `tangens-135` · Bepaal de exacte waarde van tan 135°. | α = 135°, streeplijn 45° | **`-1`** | `1`: denkt dat tan 135° positief is. In kwadrant II zijn sin en cos tegengesteld van teken, dus tan is negatief. `-sqrt(3)/3` gebruikt de verkeerde referentiehoek (30° in plaats van 45°). |
| 4 | `sinus-90` · Bepaal de exacte waarde van sin 90°. | α = 90° | **`1`** | `0`: verwart sin 90° met cos 90°. Bij 90° is P(0; 1), dus sin 90° = y_P = 1 en cos 90° = x_P = 0. `bestaat niet` verwart de sinus met de tangens: tan 90° bestaat niet, sin 90° wel. |
| 5 | `sinus-min-30` · Bepaal de exacte waarde van sin(−30°). | α = −30°, streeplijn 30° | **`-1/2`** | `1/2`: negeert de negatieve draairichting en rekent met +30°. −30° ligt in kwadrant IV, waar de sinus negatief is. `-sqrt(3)/2` verwart sinus en cosinus van 30°. |
| 6 | `kwadrant-ii` · In welk kwadrant liggen de hoeken α waarvoor sin α positief is en cos α negatief? | α = 150°, streeplijn 30° | **II** | I: denkt dat beide positief zijn. III: vergeet dat sin α door y_P bepaald wordt en daar negatief is. IV: keer de twee tekens om. |

## B2 · Verplichte opdrachten

1. **Bepaal sin 120°, cos 120° en tan 120°.**
   - `120° = 180° − 60°`: referentiehoek 60°, kwadrant II.
   - `sin 120° = sin 60° = √3/2` (y_P is positief).
   - `cos 120° = −cos 60° = −1/2` (x_P is negatief).
   - `tan 120° = (√3/2) / (−1/2) = −√3`.
2. **Bepaal sin 225°, cos 225° en tan 225°.**
   - `225° = 180° + 45°`: kwadrant III, referentiehoek 45°.
   - `sin 225° = −sin 45° = −√2/2`.
   - `cos 225° = −cos 45° = −√2/2`.
   - `tan 225° = (−√2/2) / (−√2/2) = 1`.
3. **Bepaal sin(−60°), cos(−60°) en tan(−60°).**
   - Een negatieve hoek draait wijzerzin: −60° ligt in kwadrant IV.
   - `sin(−60°) = −sin 60° = −√3/2`.
   - `cos(−60°) = cos 60° = 1/2`.
   - `tan(−60°) = sin(−60°) / cos(−60°) = (−√3/2) / (1/2) = −√3`.
4. **Herleid 750° en bepaal sin 750° en cos 750°.**
   - `750° = 2 · 360° + 30° = 720° + 30°`: twee volle draaien, daarna 30°.
   - Het punt P bij 750° is hetzelfde als bij 30°.
   - `sin 750° = sin 30° = 1/2` en `cos 750° = cos 30° = √3/2`. Ook `tan 750° = tan 30° = √3/3`.
5. **Foutenanalyse: “sin 150° = −1/2, want 150° ligt in het tweede kwadrant.”**
   - De leerling denkt dat elk goniometrisch getal in kwadrant II negatief is. Dat geldt voor de cosinus (en de tangens), niet voor de sinus.
   - In kwadrant II is `x_P < 0` en `y_P > 0`, dus `cos 150° < 0` en `sin 150° > 0`.
   - Correct: `sin 150° = sin(180° − 30°) = sin 30° = 1/2`. De waarde `−1/2` is bijvoorbeeld `sin 210°`, `sin 330°` of `cos 120°`.
6. **Context: radarantenne na een draaiing van 240°.**
   - `240° = 180° + 60°`: kwadrant III, referentiehoek 60°.
   - `P(cos 240°; sin 240°) = (−1/2; −√3/2)`.
   - Controle: `(−1/2)² + (−√3/2)² = 1/4 + 3/4 = 1`, dus P ligt op de cirkel.
   - `tan 240° = sin 240° / cos 240° = (−√3/2) / (−1/2) = √3`.

## B2 · Sneller klaar?

**Voor welke hoeken α in [0°, 360°[ is tan α niet gedefinieerd?**

- `tan α = y_P / x_P = sin α / cos α`; de tangens bestaat alleen als `cos α ≠ 0`, dus als `x_P ≠ 0`.
- `cos α = 0` als P op de y-as ligt: bij `α = 90°` is `P(0; 1)` en bij `α = 270°` is `P(0; −1)`.
- Daarom is `tan 90°` en `tan 270°` niet gedefinieerd. Bij alle andere hoeken in `[0°, 360°[` is `x_P ≠ 0` en bestaat de tangens.

## C1 · Exitticket

**Vraag:** Bepaal de exacte waarde van `sin 495°`.

**Juist antwoord: keuze 1** (`√2/2`).

- `495° = 360° + 135°`: één volle draai brengt je bij dezelfde positie als 135°.
- `135° = 180° − 45°` ligt in kwadrant II. Daar is de sinus positief en is de referentiehoek 45°.
- `sin 495° = sin 135° = sin(180° − 45°) = sin 45° = √2/2`.

| Keuze | Antwoord | Wat de leerling dan fout doet |
| :---: | --- | --- |
| 1 | **`√2/2`** | Juist: 495° ≡ 135° (mod 360°), referentiehoek 45°, sinus positief in kwadrant II. |
| 2 | `−√3/2` | Gebruikt de verkeerde referentiehoek (60° in plaats van 45°) en geeft de sinus een negatief teken. |
| 3 | `−√2/2` | Denkt dat sin α in kwadrant II negatief is; in kwadrant II is y_P juist positief (de cosinus is negatief). |
| 4 | `1/2` | Gebruikt de verkeerde referentiehoek (30° in plaats van 45°), bijvoorbeeld door 495° met 150° te verwarren. |

## C2 · Doelen

- **Ik kan bij een georiënteerde hoek α het punt P op de goniometrische cirkel aanwijzen en de coördinaten als (cos α; sin α) noteren.** — Bewijs: B1-opgaven 1–6 met de figuur van de georiënteerde hoek; B2 extra opgave met P(cos α; sin α); de figuur in het lab toont P zonder coördinaten, zodat de leerling ze zelf moet bepalen.
- **Ik kan sin α, cos α en tan α berekenen als exacte waarde van speciale hoeken, ook bij negatieve hoeken en hoeken groter dan 360°.** — Bewijs: B1-opgaven 1–5 (sin 150°, cos 210°, tan 135°, sin 90°, sin(−30°)); B2-opgaven 1–4 (120°, 225°, −60°, 750°); C1 (sin 495°).
- **Ik kan de tekens van sin α, cos α en tan α bepalen in elk kwadrant en daaraan de ligging van P herkennen.** — Bewijs: B1-opgave 6 (kwadrant II); B2-opgaven 2, 5 en 6 (kwadrant III, foutenanalyse, context 240°); C1 (teken van de sinus in kwadrant II na herleiding).
