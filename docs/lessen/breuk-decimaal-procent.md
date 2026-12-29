# Breuk, decimaal getal en procent

**Bordtitel:** *Hoe zet je een breuk om in een decimaal getal en een procent?*  
**Route:** `/stem/lessen/breuk-decimaal-procent/` · **Lesdata:** `src/lessons/breuk-decimaal-procent.js`  
**Tijd:** A 15 min · B 30 min · C 5 min

Leerplandoel: LPD 9 · Breuk, decimaal getal en procent (I-Wis-a, 1e graad A-stroom).  
Officiële doeltekst: “De leerlingen zetten rationale getallen om van de ene naar de andere voorstellingswijze: decimale vorm, breuk en procent.” Het doel geldt voor alle leerlingen van de 1e graad A-stroom.

De les verbindt de drie voorstellingswijzen van rationale getallen en maakt het verschil tussen een repeterende en een eindige decimaal expliciet. Alle voorbeelden en getallen zijn eigen materiaal.

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen:** schrift en schrijfgerei.
- **Optioneel:** rekenmachine voor het controleren van delingen.

## A1 · Voorkennis

**Vraag 1 (`pizza`)**

*Opdracht:* “Een pizza is in 4 gelijke stukken verdeeld. Je eet 3 stukken. Welke breuk, welk decimaal getal en welk procent heb je dan gegeten?”

*Figuur bij de vraag:* `3/4`.

*Modelantwoord:* Je hebt 3/4 gegeten. 3/4 = 3 : 4 = 0,75 = 75 %.

**Vraag 2 (`drie-derde`)**

*Opdracht:* “Waarom is 0,33 niet exact gelijk aan 1/3? Leg uit.”

*Modelantwoord:* 1/3 = 1 : 3 = 0,333…: de 3 herhaalt zich eindeloos. 0,33 = 33/100 en 0,33 · 3 = 0,99 ≠ 1. De breuk 1/3 is exact, 0,33 is maar een afgeronde decimaal.

## A2 · Presentatie

**Dia 1 · titel:** “Breuk, decimaal getal en procent” — ondertitel: “Drie schrijfwijzen van hetzelfde getal.”

**Dia 2 · predict:** “Schrijf 3/4 als decimaal getal en als procent. Is 0,75 hetzelfde als 75 %?”  
Onthulling: 3 : 4 = 0,75 en 0,75 × 100 = 75. Dus 3/4 = 0,75 = 75 %. Ja, het is hetzelfde getal in drie schrijfwijzen.

**Dia 3 · steps — Zo zet je om**

- Breuk → decimaal getal: deel de teller door de noemer, bijvoorbeeld 3/4 = 3 : 4 = 0,75.
- Decimaal getal → procent: vermenigvuldig met 100 en zet er % bij: 0,75 → 75 %.
- Procent → decimaal getal: deel door 100: 75 % → 0,75.
- Procent → breuk: schrijf als breuk met noemer 100 en vereenvoudig: 75 % = 75/100 = 3/4.
- Breuk → procent: eerst naar een decimaal getal, dan × 100.

**Dia 4 · value-table — Veel voorkomende breuken en procenten**  
Formule: breuk · 100 = procent.

| breuk | 1/2 | 1/4 | 3/4 | 1/5 | 1/8 |
| --- | :---: | :---: | :---: | :---: | :---: |
| procent | 50 % | 25 % | 75 % | 20 % | 12,5 % |

Decimale vorm: 1/2 = 0,5 · 1/4 = 0,25 · 3/4 = 0,75 · 1/5 = 0,2 · 1/8 = 0,125.

**Dia 5 · equation-solver — Uitgewerkt voorbeeld: 3/4 als procent**

1. `3/4 = 3 : 4 = 0,75` — Deel de teller door de noemer.
2. `0,75 · 100 = 75` — Vermenigvuldig met 100 voor procenten.
3. `3/4 = 0,75 = 75 %` — Drie schrijfwijzen van hetzelfde getal.

**Dia 6 · equation-solver — Uitgewerkt voorbeeld: 12,5 % als breuk**

1. `12,5 % = 12,5/100` — Procent betekent: deel door 100.
2. `12,5/100 = 125/1000` — Vermenigvuldig teller en noemer met 10, zodat je gehele getallen krijgt.
3. `125/1000 = 1/8` — Deel teller en noemer door 125: 125 : 125 = 1 en 1000 : 125 = 8.

**Dia 7 · steps — Repeterende decimalen zijn niet exact**

- 1/3 = 0,333… en 2/3 = 0,666…: de cijfers herhalen zich eindeloos.
- 1/6 = 0,1666… en 1/7 = 0,142857142857…
- 0,33 is afgerond: 0,33 × 3 = 0,99 ≠ 1. Schrijf bij exacte berekeningen de breuk 1/3.
- In het lab typ je voor 1/3 de breuk 1/3. Een afgeronde decimaal zoals 0,33 wordt niet aanvaard.

## B1 · Leerlab

Het lab is het rekenlab (`type: 'arithmetic'`). De controle vergelijkt de exacte waarde: 3/4, 0,75 en 75/100 zijn voor het lab gelijk. De leerlingen schrijven de gevraagde vorm op papier; de leerkracht controleert de vorm in het schrift.

### Opgave 1 · `breuk-naar-procent`

*Uitdrukking bovenaan:* `3/4` (waarde 0,75).

| Stap | Wat de leerling typt | Juiste waarde | Hint bij fout |
| --- | --- | --- | --- |
| 1. Schrijf 3/4 als procent: vermenigvuldig 3/4 met 100. Typ het getal zonder %. | `3/4 * 100` | 75 | 3/4 = 0,75. Vermenigvuldig met 100. |

*Uitleg:* 3/4 × 100 = 75. Dus 3/4 = 75 %.

*Typische fouten:* `3/4` = 0,75 als antwoord (de leerling vergeet met 100 te vermenigvuldigen); `34` (de leerling schrijft teller en noemer naast elkaar).

### Opgave 2 · `decimaal-naar-procent`

*Uitdrukking bovenaan:* `0.35` (waarde 0,35).

| Stap | Wat de leerling typt | Juiste waarde | Hint bij fout |
| --- | --- | --- | --- |
| 1. Schrijf 0,35 als procent (typ het getal zonder %). | `0.35 * 100` | 35 | Vermenigvuldig een decimaal getal met 100 om procenten te krijgen. |

*Uitleg:* 0,35 × 100 = 35. Dus 0,35 = 35 %.

*Typische fouten:* `0.35 / 100` = 0,0035 (de leerling deelt in plaats van te vermenigvuldigen); `3.5` (de leerling vermenigvuldigt met 10).

### Opgave 3 · `procent-naar-breuk`

*Uitdrukking bovenaan:* `12.5%` (waarde 0,125 = 1/8).

| Stap | Wat de leerling typt | Juiste waarde | Hint bij fout |
| --- | --- | --- | --- |
| 1. Schrijf 12,5 % als breuk: bereken 12,5 : 100. Typ de exacte waarde. | `12.5 / 100` | 1/8 (0,125) | Procent betekent per honderd: deel door 100. |
| 2. Typ de vereenvoudigde breuk met teller 1. | `1/8` | 1/8 | 125 en 1000 deel je door 125. |

*Uitleg:* 12,5 : 100 = 125/1000 = 1/8.

*Typische fouten:* `12.5` (de leerling vergeet te delen door 100); `12.5/100` zonder vereenvoudigen als eindvorm op papier (het lab aanvaardt de gelijke waarde, maar de gevraagde vorm is 1/8 — de leerkracht controleert het schrift).

### Opgave 4 · `breuk-naar-decimaal`

*Uitdrukking bovenaan:* `2/5` (waarde 0,4).

| Stap | Wat de leerling typt | Juiste waarde | Hint bij fout |
| --- | --- | --- | --- |
| 1. Schrijf 2/5 als decimaal getal: bereken 2 : 5. | `2/5` | 0,4 | Deel de teller door de noemer. |
| 2. Typ het decimaal getal met een komma. | `0.4` | 0,4 | 4 tienden is 0,4. |

*Uitleg:* 2 : 5 = 0,4 = 40 %.

*Typische fouten:* `0.25` (de leerling verwisselt 2/5 met 1/4); `5/2` = 2,5 (de leerling keert teller en noemer om).

## B2 · Verplichte opdrachten

**1. Breuk naar procent**  
*Opdracht:* “Schrijf als procent: 1/8, 2/5 en 7/10.”

*Uitwerking:* 1/8 = 1 : 8 = 0,125 = 12,5 %. 2/5 = 2 : 5 = 0,4 = 40 %. 7/10 = 7 : 10 = 0,7 = 70 %.  
**Antwoorden:** 12,5 %, 40 % en 70 %.

**2. Breuk naar decimaal getal**  
*Opdracht:* “Schrijf als decimaal getal: 1/4, 3/8 en 9/20.”

*Uitwerking:* 1/4 = 1 : 4 = 0,25. 3/8 = 3 : 8 = 0,375. 9/20 = 9 : 20 = 0,45.  
**Antwoorden:** 0,25; 0,375 en 0,45.

**3. Procent naar vereenvoudigde breuk**  
*Opdracht:* “Schrijf als vereenvoudigde breuk: 60 %, 7,5 % en 125 %.”

*Uitwerking:* 60 % = 60/100 = 3/5. 7,5 % = 7,5/100 = 75/1000 = 3/40 (deel door 25). 125 % = 125/100 = 5/4.  
**Antwoorden:** 3/5, 3/40 en 5/4.

**4. Ordenen**  
*Opdracht:* “Orden van klein naar groot: 0,58; 3/5; 62 % en 2/3. Schrijf telkens de decimale waarde.”

*Uitwerking:* 0,58 = 0,58; 3/5 = 0,6; 62 % = 0,62; 2/3 = 0,666…  
**Antwoord:** 0,58 < 3/5 < 62 % < 2/3.

**5. Bril in de klas**  
*Opdracht:* “In een klas van 25 leerlingen dragen 10 leerlingen een bril. Welk percentage van de klas is dat? Schrijf ook de breuk in de eenvoudigste vorm.”

*Uitwerking:* 10/25 = 10 : 25 = 0,4 = 40 %. De breuk is 10/25 = 2/5.  
**Antwoord:** 40 % van de klas draagt een bril (2/5).

**6. Foutenanalyse — 2/5 = 0,25?**  
*Opdracht:* “Een leerling schrijft: ‘2/5 = 0,25, want 5 : 2 = 2,5 en dan zet je de komma één plaats naar links.’ Wat gaat fout? Verbeter.”

*Uitwerking:* De leerling keert teller en noemer om: hij deelt 5 door 2 in plaats van 2 door 5. De juiste deling is 2 : 5 = 0,4 = 40 %, dus 2/5 = 0,4. Het getal 0,25 is 25/100 = 1/4.  
**Antwoord:** 2/5 = 0,4 (40 %), niet 0,25; de leerling verwisselt teller en noemer en denkt bovendien aan 25 %.

## B2 · Sneller klaar?

*Opdracht:* “Bewijs met een berekening waarom 1/3 niet gelijk is aan 0,33. Welke breuk hoort wel bij 0,333…?”

*Uitwerking:* 0,33 = 33/100. Vermenigvuldig met 3: 33/100 · 3 = 99/100 = 0,99 ≠ 1. De breuk 1/3 heeft de waarde 1 : 3 = 0,333…, want 3 · (1/3) = 1. Elke eindige decimaal met meer 3's benadert 1/3, maar is nooit exact gelijk zolang de 3's niet eindeloos herhaald worden.  
**Antwoord:** 0,33 = 33/100 en 3 · 33/100 = 0,99 ≠ 1; bij 0,333… hoort de breuk 1/3.

## C1 · Exitticket

*Opdracht:* “Schrijf 7/8 als procent.” Figuur: `7/8`.

*Berekening:* 7/8 = 7 : 8 = 0,875 en 0,875 × 100 = 87,5.  
**Juiste antwoord: 87,5 % (derde keuze, `answerIndex: 2`).**

| Keuze | Waardoor de leerling dit zou kiezen |
| --- | --- |
| 78 % | De leerling schrijft teller en noemer naast elkaar (78) in plaats van te delen. |
| 8,75 % | De leerling plaatst de komma één plaats te ver naar links: 0,875 → 8,75 in plaats van 87,5. Hij vermenigvuldigt als het ware maar met 10. |
| **87,5 %** | **Juist:** 7 : 8 = 0,875 en 0,875 × 100 = 87,5, dus 87,5 %. |
| 0,875 % | De leerling typt het decimaal getal met een %-teken maar vergeet met 100 te vermenigvuldigen. |

*Korte uitleg voor de leerkracht:* controleer met 0,875 = 875/1000 = 7/8 en met 87,5 % = 87,5/100 = 875/1000.

## C2 · Doelen

| “Ik kan …”-doel | Bewijs uit B of C |
| --- | --- |
| Ik kan een breuk omzetten naar een decimaal getal en naar een procent. | B1 opgaven 1, 2 en 4; B2 opdrachten 1 en 2; C1: 7/8 als procent omzetten. |
| Ik kan een decimaal getal en een procent omzetten naar een breuk. | B1 opgave 3 (12,5 % → 1/8) en opgave 4 (2/5 → 0,4); B2 opdracht 3 (60 %, 7,5 %, 125 % als breuk) en opdracht 4 (62 % als 0,62). |
| Ik kan uitleggen waarom een repeterende decimaal niet exact gelijk is aan een eindige decimaal. | A1 vraag 2; B1 opgave 4 (2/5 = 0,4 is exact); B2 opdracht 4 (2/3 = 0,666…) en de foutenanalyse bij opdracht 6 (2/5 ≠ 0,25). Extra: 0,33 = 33/100 en 3 · 33/100 = 0,99 ≠ 1. |
