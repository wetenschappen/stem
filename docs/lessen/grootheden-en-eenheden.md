# Grootheden en eenheden

**Bordtitel:** *Hoe herleid je grootheden en eenheden correct?*  
**Route:** `/stem/lessen/grootheden-en-eenheden/` · **Lesdata:** `src/lessons/grootheden-en-eenheden.js`  
**Tijd:** A 15 min · B 30 min · C 5 min

Leerplandoel: LPD 5 · Grootheden en eenheden (I-Wis-a, 1e graad A-stroom).  
Officiële doeltekst: “De leerlingen gebruiken gepaste grootheden en eenheden in een correcte weergave.” Het doel geldt voor alle leerlingen van de 1e graad A-stroom.

De les behandelt tijd, lengte, oppervlakte, volume/inhoud en massa, maatbesef, het herleiden van courante eenheden en het verband tussen volume en inhoud (1 dm³ = 1 L, 1 m³ = 1000 L). Alle voorbeelden en getallen zijn eigen materiaal.

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen:** schrift en schrijfgerei; eventueel een lat of meetlint om lengtes in de klas te schatten.
- **Optioneel:** rekenmachine voor de grotere herleidingen.

## A1 · Voorkennis

**Vraag 1 (`meter-en-vierkante-meter`)**

*Opdracht:* “Hoeveel centimeter is 1 meter? En hoeveel vierkante centimeter is 1 vierkante meter? Leg uit.”

*Figuur bij de vraag:* `100 * 100`.

*Modelantwoord:* 1 m = 100 cm. Voor 1 m² vermenigvuldig je twee lengtes: 1 m × 1 m = 100 cm × 100 cm = 10 000 cm². Dus 1 m² = 10 000 cm².

**Vraag 2 (`bank-schatten`)**

*Opdracht:* “Schat de lengte van je bank in de klas: in welke eenheid en hoeveel? En de oppervlakte van het bankblad? Leg uit waarom je schatting redelijk is.”

*Modelantwoord:* Een bank is ongeveer 1,8 m (180 cm) lang en 45 cm breed. Het bankblad is ongeveer 180 cm × 45 cm = 8100 cm² = 0,81 m². Een lengte schat je in m of cm, een oppervlakte in m² of cm²: dat zijn verschillende grootheden met verschillende eenheden. De schatting is redelijk omdat 1,8 m ongeveer de lengte van een tafelblad of bank is en 0,81 m² ongeveer de helft van een vierkante meter.

## A2 · Presentatie

**Dia 1 · titel:** “Grootheden en eenheden” — ondertitel: “Kies de juiste eenheid en herleid met de juiste factor.”

**Dia 2 · predict:** “Een fles water bevat 1,5 L. Hoeveel dm³ en hoeveel cm³ is dat?”  
Onthulling: 1 L = 1 dm³, dus 1,5 L = 1,5 dm³. Omdat 1 dm³ = 1000 cm³, is 1,5 L = 1500 cm³.

**Dia 3 · steps — Grootheid en eenheid horen bij elkaar**

- Een grootheid is wat je meet: lengte, oppervlakte, volume of inhoud, massa, tijd.
- Een eenheid is waarmee je meet: m, m², m³, L, kg, s.
- Schrijf altijd de eenheid: 3,5 km, niet 3,5.
- Kies een gepaste eenheid: de lengte van een bank in m, de inhoud van een emmer in L.

**Dia 4 · steps — Trappen en factoren**

- Lengte: km → m → dm → cm → mm, elke trap × 10 (van km naar m is het × 1000).
- Oppervlakte: km² → m² → dm² → cm² → mm², elke trap × 100.
- Volume: m³ → dm³ → cm³, elke trap × 1000.
- Inhoud: L → dL → cL → mL, elke trap × 10; 1 dm³ = 1 L en 1 cm³ = 1 mL.
- Massa: kg → g → mg, elke trap × 1000; 1 ton = 1000 kg.
- Tijd: 1 h = 60 min en 1 min = 60 s.

**Dia 5 · equation-solver — Uitgewerkt voorbeeld: 3,5 km naar meter**

1. `3,5 km` — Vertrek: 3,5 km.
2. `3,5 · 1000 = 3500` — km → m is drie trappen van 10: × 10 × 10 × 10 = × 1000.
3. `3500 m` — 3,5 km = 3500 m.

**Dia 6 · equation-solver — Uitgewerkt voorbeeld: 2,5 m² naar cm²**

1. `2,5 m²` — Vertrek: 2,5 m².
2. `2,5 · 100 · 100` — m² → dm² → cm²: twee trappen, elke trap × 100.
3. `2,5 · 10 000 = 25 000` — 2,5 × 10 000 = 25 000.
4. `25 000 cm²` — 2,5 m² = 25 000 cm².

**Dia 7 · equation-solver — Volume en inhoud**

1. `1 dm³ = 1 L` — Een kubus van 1 dm bij 1 dm bij 1 dm bevat 1 liter.
2. `1 m³ = 1000 dm³ = 1000 L` — 1 m³ is 1000 dm³, dus 1000 L.
3. `1 cm³ = 1 mL` — 1 mL is een duizendste van een liter.
4. `2,5 m³ = 2500 L` — 2,5 × 1000 L = 2500 L.

**Dia 8 · steps — Maatbesef: kies een redelijke eenheid**

- Lengte van een bank: 1,8 m (niet 1,8 km of 1,8 mm).
- Oppervlakte van een klas: ongeveer 48 m².
- Inhoud van een emmer: ongeveer 10 L.
- Massa van een appel: ongeveer 150 g = 0,15 kg.
- Duur van een les: 50 min = 3000 s.

## B1 · Leerlab

Het lab is het rekenlab (`type: 'arithmetic'`). De leerling bepaalt eerst de trap en de factor op papier en typt daarna de berekening of het resultaat. De controle vergelijkt de exacte waarde: `2.5` en `2,5` zijn hetzelfde.

### Opgave 1 · `km-naar-m`

*Uitdrukking bovenaan:* `3.5 * 1000` (waarde 3500).

| Stap | Wat de leerling typt | Juiste waarde | Hint bij fout |
| --- | --- | --- | --- |
| 1. 3,5 km = ? m. Typ de berekening met de factor 1000. | `3.5 * 1000` | 3500 (m) | Van km naar m: drie trappen van 10, dus × 1000. |
| 2. Controle: herleid 3500 m terug naar km. | `3500 / 1000` | 3,5 (km) | Van m naar km deel je door 1000. |

*Uitleg:* 3,5 km = 3,5 × 1000 m = 3500 m; 3500 m = 3500 : 1000 km = 3,5 km.

*Typische fouten:* `3.5 * 100` = 350 (de leerling verwart met twee trappen, zoals bij oppervlakte); bij stap 2 `3500 * 1000` = 3 500 000 (de leerling vermenigvuldigt in plaats van te delen).

### Opgave 2 · `m2-naar-dm2`

*Uitdrukking bovenaan:* `2.5 * 100` (waarde 250).

| Stap | Wat de leerling typt | Juiste waarde | Hint bij fout |
| --- | --- | --- | --- |
| 1. 2,5 m² = ? dm². Typ de berekening. | `2.5 * 100` | 250 (dm²) | Tussen m² en dm² is er één trap: × 100. |
| 2. Hoeveel cm² is 250 dm²? Typ de berekening. | `250 * 100` | 25 000 (cm²) | Van dm² naar cm² is er opnieuw één trap: × 100. |

*Uitleg:* 2,5 m² = 250 dm² en 250 dm² = 250 × 100 cm² = 25 000 cm². Dus 2,5 m² = 25 000 cm².

*Typische fouten:* `2.5 * 10` = 25 (de leerling gebruikt de factor 10 van lengte in plaats van 100 voor oppervlakte); `2.5 * 1000` = 2500 (de leerling gebruikt de factor 1000 van volume).

### Opgave 3 · `l-naar-ml`

*Uitdrukking bovenaan:* `4.5 * 1000` (waarde 4500).

| Stap | Wat de leerling typt | Juiste waarde | Hint bij fout |
| --- | --- | --- | --- |
| 1. 4,5 L = ? mL. Typ de berekening. | `4.5 * 1000` | 4500 (mL) | 1 L = 1000 mL. |
| 2. Hoeveel dm³ is 4,5 L? Typ de uitkomst. | `4.5` | 4,5 (dm³) | 1 dm³ = 1 L. |

*Uitleg:* 4,5 L = 4,5 × 1000 mL = 4500 mL. Omdat 1 dm³ = 1 L is 4,5 L = 4,5 dm³.

*Typische fouten:* `4.5 * 100` = 450 (de leerling gebruikt de factor 100 van oppervlakte); stap 2 `4500` (de leerling verwart mL met dm³).

### Opgave 4 · `g-naar-kg`

*Uitdrukking bovenaan:* `2500 / 1000` (waarde 2,5).

| Stap | Wat de leerling typt | Juiste waarde | Hint bij fout |
| --- | --- | --- | --- |
| 1. 2500 g = ? kg. Typ de berekening. | `2500 / 1000` | 2,5 (kg) | 1 kg = 1000 g. |
| 2. Controle: 2,5 kg = ? g. Typ de berekening. | `2.5 * 1000` | 2500 (g) | Vermenigvuldig met 1000. |

*Uitleg:* 2500 g = 2500 : 1000 = 2,5 kg en 2,5 kg = 2,5 × 1000 g = 2500 g.

*Typische fouten:* `2500 * 1000` = 2 500 000 (de leerling vermenigvuldigt in plaats van te delen); `2500 / 100` = 25 (de leerling gebruikt de verkeerde factor).

## B2 · Verplichte opdrachten

**1. Gepaste eenheden (maatbesef)**  
*Opdracht:* “Kies de gepaste eenheid en vul aan: de lengte van je bank is ongeveer 1,8 ___; de oppervlakte van de klas is ongeveer 48 ___; de inhoud van een emmer is ongeveer 10 ___; de massa van een appel is ongeveer 150 ___.”

*Uitwerking:* een lengte meet je in meter: 1,8 m. Een oppervlakte in vierkante meter: 48 m². Een inhoud in liter: 10 L. Een massa in gram: 150 g (0,15 kg).  
**Antwoorden:** m, m², L, g.

**2. Lengtes herleiden**  
*Opdracht:* “Herleid: 2,4 km = ? m; 750 cm = ? m; 0,8 m = ? mm.”

*Uitwerking:* 2,4 km = 2,4 × 1000 m = 2400 m. 750 cm = 750 : 100 m = 7,5 m. 0,8 m = 0,8 × 1000 mm = 800 mm.  
**Antwoorden:** 2400 m; 7,5 m; 800 mm.

**3. Oppervlakten herleiden**  
*Opdracht:* “Herleid: 4,2 m² = ? cm²; 600 dm² = ? m².”

*Uitwerking:* 4,2 m² = 4,2 × 100 dm² = 420 dm² = 420 × 100 cm² = 42 000 cm² (of 4,2 × 10 000 = 42 000). 600 dm² = 600 : 100 m² = 6 m².  
**Antwoorden:** 42 000 cm²; 6 m².

**4. Volume en inhoud herleiden**  
*Opdracht:* “Herleid: 2,5 m³ = ? L; 750 mL = ? L; 3 dm³ = ? cm³.”

*Uitwerking:* 2,5 m³ = 2,5 × 1000 L = 2500 L. 750 mL = 750 : 1000 L = 0,75 L. 3 dm³ = 3 × 1000 cm³ = 3000 cm³.  
**Antwoorden:** 2500 L; 0,75 L; 3000 cm³.

**5. Volume van een doos**  
*Opdracht:* “Een doos meet 40 cm bij 30 cm bij 20 cm. Bereken het volume in cm³ en daarna in L.”

*Uitwerking:* volume = 40 × 30 × 20 = 24 000 cm³. Omdat 1 dm³ = 1000 cm³, is 24 000 cm³ = 24 dm³ = 24 L. Controle: 4 dm × 3 dm × 2 dm = 24 dm³.  
**Antwoord:** 24 000 cm³ = 24 L.

**6. Foutenanalyse — vierkante meter**  
*Opdracht:* “Een leerling schrijft: ‘1 m² = 100 cm², want 1 m = 100 cm.’ Wat gaat fout? Verbeter.”

*Uitwerking:* De leerling gebruikt de factor voor lengte (× 100) één keer. Bij oppervlakte heb je twee lengtes: 1 m² = 100 cm × 100 cm = 10 000 cm². De factor 100 komt dus twee keer voor.  
**Antwoord:** 1 m² = 10 000 cm², niet 100 cm².

## B2 · Sneller klaar?

*Opdracht:* “Een zwembad is 8 m lang, 4 m breed en 1,5 m diep. Bereken het volume in m³ en de inhoud in L. Hoeveel uur duurt het vullen als er 2000 L per uur instroomt?”

*Uitwerking:* volume = lengte × breedte × diepte = 8 × 4 × 1,5 = 32 × 1,5 = 48 m³. Omdat 1 m³ = 1000 L, is 48 m³ = 48 000 L. Vuldeel: 48 000 L : 2000 L/u = 24 uur.  
**Antwoord:** 48 m³ = 48 000 L; het vullen duurt 24 uur.

## C1 · Exitticket

*Opdracht:* “Een maatbeker bevat 0,75 L water. Hoeveel cm³ water is dat?” Figuur: `0.75 * 1000`.

*Berekening:* 1 L = 1 dm³ en 1 dm³ = 1000 cm³, dus 0,75 L = 0,75 × 1000 cm³ = 750 cm³.  
**Juiste antwoord: 750 cm³ (tweede keuze, `answerIndex: 1`).**

| Keuze | Waardoor de leerling dit zou kiezen |
| --- | --- |
| 75 cm³ | De leerling vermenigvuldigt met 100 in plaats van 1000: 0,75 × 100 = 75. Hij verwart dit met de factor 100 bij oppervlakte. |
| **750 cm³** | **Juist:** 0,75 L = 0,75 dm³ = 0,75 × 1000 cm³ = 750 cm³. |
| 7500 cm³ | De leerling vermenigvuldigt met 10 000 in plaats van 1000: 0,75 × 10 000 = 7500. |
| 0,75 cm³ | De leerling denkt dat 1 L = 1 cm³ en laat het getal ongewijzigd. |

*Korte uitleg voor de leerkracht:* laat de omzettingstappen benoemen: L → mL (× 1000) en 1 mL = 1 cm³. Controle: 750 cm³ = 0,75 dm³ = 0,75 L.

## C2 · Doelen

| “Ik kan …”-doel | Bewijs uit B of C |
| --- | --- |
| Ik kan de gepaste grootheid en eenheid kiezen bij lengte, oppervlakte, volume of inhoud, massa en tijd. | A1 vraag 2 (schatting van de bank), B2 opdracht 1 (m, m², L, g) en B2 opdracht 5 (volume van een doos). C1: de maatbeker als inhoud in cm³. |
| Ik kan courante eenheden herleiden met de juiste factor: × 10, × 100 of × 1000. | B1 opgaven 1–4 (km/m, m²/dm²/cm², L/mL/dm³, g/kg), B2 opdrachten 2–4 (lengte, oppervlakte, volume/inhoud) en de foutenanalyse bij opdracht 6. |
| Ik kan het verband tussen volume en inhoud gebruiken met 1 dm³ = 1 L en 1 m³ = 1000 L. | B1 opgave 3 (4,5 L = 4,5 dm³), B2 opdracht 4 (2,5 m³ = 2500 L) en opdracht 5 (24 000 cm³ = 24 L). Extra: 48 m³ = 48 000 L. C1: 0,75 L = 750 cm³. |
