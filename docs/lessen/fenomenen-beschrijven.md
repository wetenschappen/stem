# Fenomenen beschrijven

**Bordtitel:** *Hoe beschrijf je een fenomeen uit het dagelijks leven met wiskunde?*  
**Route:** `/stem/lessen/fenomenen-beschrijven/` · **Lesdata:** `src/lessons/fenomenen-beschrijven.js`  
**Tijd:** A 15 min · B 30 min · C 5 min

Leerplandoel: LPD 1 · Fenomenen beschrijven (I-Wis-a, 1e graad A-stroom).  
Officiële doeltekst: “De leerlingen beschrijven fenomenen uit de realiteit aan de hand van wiskundige concepten uit de eerste graad.” Het doel geldt voor alle leerlingen van de 1e graad A-stroom.

De les volgt het idee van Nando 1 (fenomenen beschrijven met getallen, verhoudingen, procenten, negatieve getallen, formules, tabellen en grafieken). Alle contexten, getallen en opdrachten zijn eigen materiaal.

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen:** schrift en schrijfgerei.
- **Optioneel:** een rekenmachine of GeoGebra Scientific om berekeningen te controleren. De les werkt ook zonder ICT.

## A1 · Voorkennis

De twee open vragen staan op het instapbord met 40 seconden denktijd per vraag.

**Vraag 1 (`weerbericht`)**

*Opdracht:* “Welke wiskundige begrippen herken je in een weerbericht? Noem er minstens drie en leg uit waar ze bij horen.”

*Figuur bij de vraag:* `-3 + 8`.

*Modelantwoord:* In een weerbericht kom je onder meer deze wiskundige begrippen tegen: temperatuur in °C, ook negatieve getallen zoals −3 °C; een stijging of daling, dat is optellen of aftrekken; een percentage zoals de kans op neerslag (procenten); een gemiddelde en een tabel of grafiek met de temperatuur per uur. De uitdrukking −3 + 8 beschrijft een temperatuurstijging: van −3 °C met 8 °C omhoog kom je op 5 °C.

*Uitleg bij de uitwerking:* −3 + 8 = 5. Op de getallenas start je bij −3 en ga je 8 eenheden naar rechts: −3 → 0 is 3 eenheden, dan nog 5 eenheden → 5.

**Vraag 2 (`kwart-brood`)**

*Opdracht:* “Een brood kost € 2,40. Hoeveel kost een kwart brood? Leg je berekening uit.”

*Modelantwoord:* Een kwart is 1/4 of 25 %. Je rekent 2,40 : 4 = 0,60, of 2,40 × 1/4 = 0,60. Een kwart brood kost € 0,60.

*Controle:* 4 × € 0,60 = € 2,40.

## A2 · Presentatie

**Dia 1 · titel:** “Fenomenen beschrijven” — ondertitel: “Herken de wiskunde in wat je ziet.”

**Dia 2 · predict:** “Het is −4 °C om 8 u. De temperatuur stijgt elk uur met 2 °C. Wat is de temperatuur om 10 u?”  
Onthulling en tussenstappen: om 10 u zijn er 2 uur voorbij: 2 × 2 = 4 °C erbij. −4 + 4 = 0 °C. Antwoord: 0 °C.

**Dia 3 · steps — Welke wiskundige begrippen zie je?**

- Getallen en negatieve getallen: −4 °C ligt onder het vriespunt; 0 °C is het vriespunt.
- Bewerkingen en verandering: stijgen is optellen, dalen is aftrekken.
- Verhoudingen en procenten: een prijs per kg of een korting van 15 %.
- Formules, tabellen en grafieken: hetzelfde verband in verschillende vormen.
- Eenheden: °C, km, uur, kg, euro.

**Dia 4 · value-table — Temperatuur in een tabel**  
Formule: T = −4 + 2 · t, met t in uren na 8 u.

| tijd | 8 u | 9 u | 10 u | 11 u | 12 u |
| --- | :---: | :---: | :---: | :---: | :---: |
| temperatuur (°C) | −4 | −2 | 0 | 2 | 4 |

Berekening: bij 12 u is t = 4: T = −4 + 2 · 4 = −4 + 8 = 4 °C. De waarden stijgen elk uur met 2 °C.

**Dia 5 · equation-solver — Uitgewerkt voorbeeld: de temperatuur om 12 u**

1. `T(t) = -4 + 2t` — Formule: de starttemperatuur is −4 °C en elk uur komt er 2 °C bij.
2. `T(4) = -4 + 2 · 4` — Om 12 u is t = 4 uur na 8 u.
3. `T(4) = -4 + 8 = 4` — Vermenigvuldig eerst: 2 · 4 = 8. Daarna: −4 + 8 = 4.
4. `T(4) = 4` — Antwoordzin: om 12 u is de temperatuur 4 °C.

**Dia 6 · equation-solver — Uitgewerkt voorbeeld: korting in procenten**

1. `15% van 80 = 0,15 · 80 = 12` — Een jas van € 80 met 15 % korting: de korting is € 12.
2. `80 − 12 = 68` — Trek de korting af van de oorspronkelijke prijs.
3. `80 · 0,85 = 68` — Controle: 100 % − 15 % = 85 %, dus 80 · 0,85 = 68.
4. `68` — Antwoordzin: je betaalt € 68.

**Dia 7 · steps — Vijf stappen bij elk fenomeen**

1. Lees het fenomeen en zoek de grootheden en eenheden.
2. Kies het passende wiskundige begrip: getal, verhouding, procent of negatief getal.
3. Schrijf een formule of maak een tabel.
4. Bereken stap voor stap en controleer met een schatting.
5. Schrijf een antwoordzin met de juiste eenheid.

## B1 · Leerlab

Het lab is het rekenlab (`type: 'arithmetic'`). De leerling rekent eerst op papier en typt daarna elk tussenresultaat of de volledige berekening. De controle vergelijkt de exacte waarde: `3/4`, `0,75` en `6/8` zijn voor het lab gelijk. De leerkracht controleert de gevraagde schrijfwijze (eenheid, komma, breuk) in het schrift.

### Opgave 1 · `temperatuur`

*Uitdrukking bovenaan:* `-3 + 8 - 12` (waarde −7).

| Stap | Wat de leerling typt | Juiste waarde | Hint bij fout |
| --- | --- | --- | --- |
| 1. Om 8 u is het −3 °C. De temperatuur stijgt met 8 °C. Typ de nieuwe temperatuur. | `-3 + 8` | 5 (°C) | Ga vanaf −3 acht eenheden naar rechts op de getallenas. |
| 2. Daarna daalt de temperatuur met 12 °C. Typ de nieuwe temperatuur. | `5 - 12` | −7 (°C) | Ga vanaf 5 twaalf eenheden naar links: je komt onder 0. |

*Uitleg na juist antwoord:* −3 + 8 = 5; daarna 5 − 12 = −7. De temperatuur is −7 °C.

*Typische fouten:* bij stap 1 geeft `-3 - 8` = −11: de leerling trekt af terwijl de temperatuur stijgt. Bij stap 2 geeft `5 + 12` = 17: de leerling telt op terwijl de temperatuur daalt. Beide fouten komen van het verwarren van stijgen en dalen.

### Opgave 2 · `aankoop`

*Uitdrukking bovenaan:* `3 * 12.50 + 2 * 4.25` (waarde 46).

| Stap | Wat de leerling typt | Juiste waarde | Hint bij fout |
| --- | --- | --- | --- |
| 1. Bereken de prijs van 3 bakjes tomaten aan € 12,50 per bakje. | `3 * 12.50` | 37,50 (euro) | Vermenigvuldig het aantal met de prijs per bakje. |
| 2. Bereken de prijs van 2 potten honing aan € 4,25 per pot. | `2 * 4.25` | 8,50 (euro) | Vermenigvuldig het aantal met de prijs per pot. |
| 3. Bereken de totale prijs: tel beide bedragen op. | `3 * 12.50 + 2 * 4.25` | 46 (euro) | Tel op: 37,50 + 8,50. |

*Uitleg na juist antwoord:* 3 × 12,50 = 37,50; 2 × 4,25 = 8,50; 37,50 + 8,50 = 46. Je betaalt € 46.

*Typische fouten:* `3 + 12.50` = 15,50 (de leerling telt in plaats van vermenigvuldigt); bij stap 3 `37.50 + 4.25` = 41,75 (de leerling vergeet de 2 potten honing te vermenigvuldigen).

### Opgave 3 · `snelheid`

*Uitdrukking bovenaan:* `60 * (120 / 80)` (waarde 90).

| Stap | Wat de leerling typt | Juiste waarde | Hint bij fout |
| --- | --- | --- | --- |
| 1. Een bus rijdt 120 km aan 80 km/u. Bereken de duur van de rit in uren: 120 : 80. | `120 / 80` | 1,5 (uur) | Tijd = afstand : snelheid. |
| 2. Een bestelwagen rijdt 1,5 uur aan 60 km/u. Bereken de afstand: 60 × 1,5. | `60 * 1.5` | 90 (km) | Afstand = snelheid × tijd. |

*Uitleg na juist antwoord:* 120 : 80 = 1,5 uur; 60 × 1,5 = 90 km.

*Typische fouten:* `80 / 120` ≈ 0,667 (de leerling deelt in de verkeerde volgorde); `120 * 80` = 9600 (de leerling vermenigvuldigt afstand en snelheid). Bij stap 2 geeft `60 / 1.5` = 40: de leerling deelt terwijl hij de afstand moet berekenen.

## B2 · Verplichte opdrachten

**1. Temperatuurstijging**  
*Opdracht:* “Het is −6 °C om 7 u. Om 13 u is het 7 °C. Hoeveel graden is de temperatuur gestegen? Welke bewerking gebruik je?”

*Uitwerking:* De temperatuur is van −6 °C tot 7 °C gestegen. Je berekent het verschil: 7 − (−6) = 7 + 6 = 13. Controle: −6 + 13 = 7.  
**Antwoord:** de temperatuur is 13 °C gestegen. Je gebruikt een aftrekking van een negatief getal (of optellen van de tegengestelde).

**2. Appelen en wisselgeld**  
*Opdracht:* “Je koopt 3,5 kg appelen aan € 2,40 per kg en betaalt met € 20. Hoeveel wisselgeld krijg je?”

*Uitwerking:* Prijs: 3,5 × 2,40 = 8,40. Wisselgeld: 20 − 8,40 = 11,60. Controle: 8,40 + 11,60 = 20.  
**Antwoord:** je krijgt € 11,60 wisselgeld.

**3. Korting**  
*Opdracht:* “Een jas kost € 85. Je krijgt 20 % korting. Hoeveel betaal je? Schrijf je berekening op met de korting en een controle.”

*Uitwerking:* Korting: 20 % van 85 = 0,20 × 85 = 17. Nieuwe prijs: 85 − 17 = 68. Controle: je betaalt 80 % = 0,80 × 85 = 68.  
**Antwoord:** je betaalt € 68.

**4. Gemiddelde snelheid**  
*Opdracht:* “Een trein rijdt 180 km in 2,5 uur. Bereken de gemiddelde snelheid in km/u.”

*Uitwerking:* gemiddelde snelheid = afstand : tijd = 180 : 2,5 = 72. Controle: 72 × 2,5 = 180 km.  
**Antwoord:** de gemiddelde snelheid is 72 km/u.

**5. Percentage met de fiets**  
*Opdracht:* “In een klas van 25 leerlingen komen er 15 met de fiets. Welk percentage van de klas komt met de fiets? Schrijf ook de breuk.”

*Uitwerking:* 15/25 = 15 : 25 = 0,6 = 60 %. De breuk is 15/25 = 3/5.  
**Antwoord:** 60 % van de klas komt met de fiets (3/5).

**6. Foutenanalyse — warmer worden**  
*Opdracht:* “Een leerling schrijft: ‘Het was −2 °C en het wordt 6 °C warmer, dus nu is het −8 °C.’ Wat gaat er fout? Verbeter de berekening en schrijf het juiste antwoord.”

*Uitwerking:* 6 °C warmer betekent 6 °C erbij, dus je moet optellen: −2 + 6 = 4. De leerling heeft afgetrokken: −2 − 6 = −8.  
**Antwoord:** het is 4 °C. Controle: van 4 °C naar −2 °C is 6 °C kouder, dus klopt de stijging van −2 °C met 6 °C.

## B2 · Sneller klaar?

*Opdracht:* “Een watertank bevat 180 L. Elk kwartier stroomt er 15 L water uit. Hoeveel liter zit er na 45 minuten nog in de tank? Na hoeveel tijd is de tank leeg? Maak een tabel.”

*Uitwerking:* 45 minuten is 3 kwartieren.

| kwartieren | 0 | 1 | 2 | 3 |
| --- | :---: | :---: | :---: | :---: |
| water in de tank (L) | 180 | 165 | 150 | 135 |

Na 45 minuten: 180 − 3 × 15 = 180 − 45 = 135 L. De tank is leeg als alle 12 stukjes van 15 L weg zijn: 180 : 15 = 12 kwartieren = 3 uur.  
**Antwoord:** na 45 minuten zit er 135 L in de tank; de tank is na 3 uur leeg.

## C1 · Exitticket

*Opdracht:* “Je bankrekening staat op −45 euro. Je stort 120 euro en betaalt daarna 30 euro met je kaart. Wat staat er nu op je rekening?” Figuur: `-45 + 120 - 30`.

*Berekening:* −45 + 120 = 75; 75 − 30 = 45.  
**Juiste antwoord: € 45 (tweede keuze, `answerIndex: 1`).**

| Keuze | Waardoor de leerling dit zou kiezen |
| --- | --- |
| € 105 | De leerling telt de betaling van 30 euro op in plaats van af te trekken: −45 + 120 + 30 = 105. Dit is een tekenfout bij het onttrekken van 30 euro. |
| **€ 45** | **Juist:** −45 + 120 − 30 = 75 − 30 = 45. |
| € 135 | De leerling negeert het minteken van de startwaarde: 45 + 120 − 30 = 135. |
| € 90 | De leerling negeert het beginsaldo: 120 − 30 = 90. |

*Korte uitleg voor de leerkracht:* schrijf het saldo altijd stap voor stap op: eerst het beginsaldo, dan elke verandering met haar teken. Controleer daarna door terug te rekenen: 45 − 120 + 30 = −45.

## C2 · Doelen

| “Ik kan …”-doel | Bewijs uit B of C |
| --- | --- |
| Ik kan wiskundige begrippen herkennen in een verschijnsel uit de realiteit. | B1 opgaven 1–3: de leerling herkent temperatuurstijging/daling, prijsberekening en snelheid. B2 opdrachten 1–5: telkens het passende begrip benoemen. C1: beginsaldo, storting en betaling herkennen als negatieve en positieve getallen. |
| Ik kan een verschijnsel weergeven in een formule, tabel en berekening. | B1: elk tussenresultaat en de volledige berekening typen. B2 2–3: prijs-, korting- en gemiddeldeberekening opschrijven. B2 1: de stijging berekenen met negatieve getallen. Extra: tabel van de watertank. |
| Ik kan een antwoord formuleren met de juiste eenheid en controle. | B1: resultaten met eenheid (km, uur, euro, °C) in de uitleg. B2: antwoordzin met eenheid bij elke opgave en controle bij 1–5. C1: het saldo in euro berekenen en met terugrekenen controleren. |
