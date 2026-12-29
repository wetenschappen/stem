# Omtrek en oppervlakte van vlakke figuren

Leerplandoel: LPD 25 · Omtrek en oppervlakte van vlakke figuren (I-Wis-a, Wiskunde 1ste graad A-stroom) — geldt voor alle leerlingen van de 1e graad A-stroom. Het leerplandoel vraagt dat leerlingen omtrek en oppervlakte van vlakke figuren berekenen: driehoek, trapezium, parallellogram, ruit, rechthoek, vierkant en cirkel.

- **Les-id:** `omtrek-en-oppervlakte`
- **Route:** `/stem/lessen/omtrek-en-oppervlakte/`
- **Lesdata:** `src/lessons/omtrek-en-oppervlakte.js`
- **Bordtitel:** *Hoe bereken je de omtrek en de oppervlakte van een vlakke figuur?*
- **Tijdsindicatie:** A 15 min · B 30 min · C 5 min
- **Labtype:** `arithmetic` (4 opgaven, 6 stappen)
- **Bron:** geïnspireerd op Nando 1, LPD 25 (omtrek en oppervlakte van vlakke figuren). Alle voorbeelden, contexten en opdrachten zijn eigen materiaal. In het lab en in de oefeningen gebruiken we de afspraak π ≈ 3,14.

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen:** schrift, potlood en een liniaal of geodriehoek om figuren te schetsen.
- **Optionele Toolbox (internet):** **GeoGebra rekenmachine** — `https://www.geogebra.org/scientific` om de uitkomsten te controleren.
- **Niet nodig:** handboek, leerlingentoestellen of aparte werkbladen.

## A1 · Voorkennis

### Vraag 1 (`rechthoek`)

**Vraag:** Een rechthoek heeft lengte 8 cm en breedte 5 cm. Bereken de oppervlakte en noteer de eenheid.

**Figuur:** `arithmetic` met de uitdrukking `8 * 5`.

**Modelantwoord:** 8 · 5 = 40 cm². De oppervlakte is het aantal vierkantjes van 1 cm bij 1 cm die in de rechthoek passen.

### Vraag 2 (`omtrek-of-oppervlakte`)

**Vraag:** Een vierkant heeft zijde 6 cm. Bereken de omtrek. Leg uit het verschil tussen omtrek en oppervlakte.

**Modelantwoord:** Omtrek = 4 · 6 = 24 cm: dat is de lengte van de rand rond de figuur. De oppervlakte zou 6² = 36 cm² zijn: dat is het vlak binnen de figuur.

## A2 · Presentatie

1. **Titel — Omtrek en oppervlakte van vlakke figuren.** Onderschrift: de formule kiezen, invullen en de juiste eenheid schrijven.
2. **Denkvraag — Waarom is de oppervlakte van een driehoek de helft?** Een rechthoek van 8 cm op 5 cm heeft oppervlakte 8 · 5 = 40 cm². Een diagonaal verdeelt de rechthoek in twee gelijke driehoeken, dus één driehoek is de helft: 40 : 2 = 20 cm². Formule: oppervlakte driehoek = (basis · hoogte) : 2.
3. **Definitie — Omtrek en oppervlakte.** De omtrek is de lengte van de rand rond een figuur. De oppervlakte is de maat van het vlak binnen de figuur.
   - Omtrek: tel alle zijden op of gebruik de formule; eenheid in lengte-eenheden (cm, m, km).
   - Oppervlakte: gebruik de formule; eenheid in vierkante eenheden (cm², m², km²).
   - De hoogte bij een driehoek, parallellogram, ruit en trapezium is de loodrechte afstand tussen basis en overstaande zijde.
   - Bij een cirkel: omtrek = 2 · π · r en oppervlakte = π · r², met π ≈ 3,14.
   - Voorbeelden: rechthoek 8 cm × 5 cm: omtrek 2 · (8 + 5) = 26 cm en oppervlakte 8 · 5 = 40 cm²; cirkel met r = 4 cm: omtrek 2 · 3,14 · 4 = 25,12 cm en oppervlakte 3,14 · 4² = 50,24 cm².
4. **Eigenschappen — De formules: driehoek, rechthoek, vierkant, parallellogram.**
   - Driehoek: oppervlakte = (basis · hoogte) : 2; omtrek = som van de drie zijden.
   - Rechthoek: oppervlakte = lengte · breedte; omtrek = 2 · (lengte + breedte).
   - Vierkant: oppervlakte = zijde²; omtrek = 4 · zijde.
   - Parallellogram: oppervlakte = basis · hoogte; omtrek = 2 · (basis + andere zijde).
   - De hoogte staat altijd loodrecht op de basis.
5. **Eigenschappen — De formules: ruit, trapezium en cirkel.**
   - Ruit: oppervlakte = (d1 · d2) : 2 of zijde · hoogte; omtrek = 4 · zijde.
   - Trapezium: oppervlakte = ((a + c) · h) : 2; omtrek = som van de vier zijden. Hier zijn a en c de twee evenwijdige zijden en is h de hoogte.
   - Cirkel: oppervlakte = π · r²; omtrek = 2 · π · r, met π ≈ 3,14.
6. **Uitgewerkt voorbeeld — Driehoek en parallellogram.**
   - Driehoek met basis 8 cm en hoogte 5 cm: A = (8 · 5) : 2 = 20 cm².
   - Parallellogram met basis 6 cm en hoogte 4 cm: A = 6 · 4 = 24 cm². Je verschuift in gedachten een driehoek: het parallellogram wordt een rechthoek met dezelfde basis en hoogte.
7. **Uitgewerkt voorbeeld — Ruit en trapezium.**
   - Ruit met diagonalen 6 cm en 8 cm: A = (6 · 8) : 2 = 24 cm².
   - Omtrek van de ruit met zijde 5 cm: P = 4 · 5 = 20 cm.
   - Trapezium met evenwijdige zijden 6 cm en 10 cm en hoogte 4 cm: A = ((6 + 10) · 4) : 2 = 32 cm².
   - Omtrek van dat trapezium met schuine zijden 5 cm en 5 cm: P = 6 + 5 + 10 + 5 = 26 cm.
8. **Uitgewerkt voorbeeld — Cirkel: omtrek en oppervlakte (straal 4 cm).**
   - C = 2 · π · r = 2 · 3,14 · 4 = 25,12 cm (2 · 3,14 = 6,28 en 6,28 · 4 = 25,12).
   - A = π · r² = 3,14 · 4² = 3,14 · 16 = 50,24 cm².
9. **Uitgewerkt voorbeeld — Waarom deze formules?**
   - Driehoek: een rechthoek b · h wordt door een diagonaal in twee gelijke driehoeken verdeeld: A = (b · h) : 2.
   - Parallellogram: knip een driehoek aan één kant weg en leg hem aan de andere kant: je krijgt een rechthoek met dezelfde basis en hoogte: A = b · h.
   - Ruit: de ruit is de helft van de omhullende rechthoek met zijden d1 en d2: A = (d1 · d2) : 2.
   - Trapezium: de gemiddelde lengte van de evenwijdige zijden is (a + c) : 2; vermenigvuldig met de hoogte: A = ((a + c) · h) : 2.
10. **Vergelijking — Omtrek of oppervlakte?**
    - **Omtrek:** lengte van de rand rond de figuur; eenheid cm, m, ...; voorbeeld rechthoek 8 cm × 5 cm: 2 · (8 + 5) = 26 cm.
    - **Oppervlakte:** grootte van het vlak binnen de figuur; eenheid cm², m², ...; voorbeeld rechthoek 8 cm × 5 cm: 8 · 5 = 40 cm².
11. **Samenvatting — Onthoud.**
    - Omtrek = de rand (cm, m, ...); oppervlakte = het vlak (cm², m², ...).
    - Driehoek: A = (basis · hoogte) : 2.
    - Rechthoek: A = l · b en P = 2 · (l + b); vierkant: A = z² en P = 4 · z.
    - Parallellogram: A = b · h; ruit: A = (d1 · d2) : 2; trapezium: A = ((a + c) · h) : 2.
    - Cirkel: C = 2 · π · r en A = π · r², met π ≈ 3,14.

## B1 · Leerlab

De leerling typt per stap de uitkomst in (zonder eenheid). De controle vergelijkt de exacte waarde: `25,12` en `25.12` zijn gelijk; `25,1` is niet gelijk aan `25,12`. Voor de cirkel gebruiken we π ≈ 3,14, zoals in de opgave vermeld staat.

| Opgave | Stap | Wat de leerling doet | Juiste invoer | Waarde |
| --- | --- | --- | --- | --- |
| 1 · `rechthoek` (`2 * (8 + 5)`) | 1 | omtrek: 2 · (8 + 5) | `2 * (8 + 5)` | 26 |
|  | 2 | oppervlakte: 8 · 5 | `8 * 5` | 40 |
| 2 · `driehoek` (`(8 * 5) / 2`) | 1 | oppervlakte: (8 · 5) : 2 | `(8 * 5) / 2` | 20 |
| 3 · `trapezium` (`((6 + 10) / 2) * 4`) | 1 | oppervlakte: ((6 + 10) · 4) : 2 | `((6 + 10) / 2) * 4` | 32 |
| 4 · `cirkel` (`3,14 * 4^2`) | 1 | omtrek: 2 · 3,14 · 4 | `2 * 3,14 * 4` | 25,12 |
|  | 2 | oppervlakte: 3,14 · 4² | `3,14 * 4^2` | 50,24 |

**Typische fouten en feedback:**

- **Opgave 1, stap 1:** `21` (rekent 2 · 8 + 5 = 21 en vergeet de haakjes) of `13` (telt lengte en breedte op). De hint: tel eerst 8 + 5 op en vermenigvuldig daarna met 2.
- **Opgave 1, stap 2:** `26` (het resultaat van de omtrek ingevuld) of `13` (8 + 5). De hint: vermenigvuldig lengte en breedte.
- **Opgave 2:** `40` (vergeet door 2 te delen) of `13` (8 + 5). De hint: vermenigvuldig basis en hoogte en deel door 2.
- **Opgave 3:** `64` (vergeet door 2 te delen: (6 + 10) · 4 = 64) of `20` (telt op in plaats van te vermenigvuldigen). De hint: tel 6 en 10 op, vermenigvuldig met 4 en deel door 2.
- **Opgave 4, stap 1:** `12,56` (3,14 · 4, vergeet de factor 2) of `50,24` (berekent de oppervlakte). De hint: vermenigvuldig 2, 3,14 en 4.
- **Opgave 4, stap 2:** `25,12` (berekent de omtrek) of `100,48` (2 · 3,14 · 4², vergeet dat de oppervlakte geen factor 2 heeft). De hint: eerst 4² = 16, dan 3,14 · 16.

## B2 · Verplichte opdrachten

1. **Bereken de omtrek en de oppervlakte van een vierkant met zijde 7 cm.**
   - Omtrek: 4 · 7 = 28 cm.
   - Oppervlakte: 7² = 49 cm².

2. **Bereken de oppervlakte van een parallellogram met basis 9 cm en hoogte 5 cm. Bereken ook de omtrek als de andere zijde 6 cm is.**
   - Oppervlakte: 9 · 5 = 45 cm².
   - Omtrek: 2 · (9 + 6) = 2 · 15 = 30 cm.

3. **Bereken de oppervlakte van een ruit met diagonalen 8 cm en 6 cm. Bereken ook de omtrek als één zijde 5 cm is.**
   - Oppervlakte: (8 · 6) : 2 = 48 : 2 = 24 cm².
   - Omtrek: 4 · 5 = 20 cm.

4. **Bereken de oppervlakte van een trapezium met evenwijdige zijden 12 cm en 8 cm en hoogte 5 cm. Bereken ook de omtrek als de twee schuine zijden elk 6 cm zijn.**
   - Oppervlakte: ((12 + 8) · 5) : 2 = (20 · 5) : 2 = 100 : 2 = 50 cm².
   - Omtrek: 12 + 8 + 6 + 6 = 32 cm.

5. **Samengestelde figuur in context:** Een raam heeft de vorm van een rechthoek van 100 cm op 60 cm met daaraan een halve cirkel op de korte zijde. De diameter van de halve cirkel is 60 cm (straal 30 cm). Gebruik π ≈ 3,14. Bereken de oppervlakte van het glazen raam.
   - Rechthoek: 100 · 60 = 6000 cm².
   - Halve cirkel: (π · r²) : 2 = (3,14 · 30²) : 2 = (3,14 · 900) : 2 = 2826 : 2 = 1413 cm².
   - Samen: 6000 + 1413 = 7413 cm².
   - **Antwoord:** 7413 cm².

6. **Foutenanalyse:** Een leerling berekent voor een rechthoek van 8 cm op 5 cm: «Omtrek = 8 · 5 = 40 cm; oppervlakte = 2 · (8 + 5) = 26 cm².» Wat verwisselt de leerling? Verbeter en schrijf de juiste eenheden.
   - De leerling verwisselt de formules én de eenheden: 8 · 5 = 40 is de **oppervlakte** (40 cm²), en 2 · (8 + 5) = 26 is de **omtrek** (26 cm).
   - Verbetering: omtrek = 2 · (8 + 5) = 26 cm; oppervlakte = 8 · 5 = 40 cm².

**Criteria voor open werk (B2):**

- De leerling kiest de juiste formule per figuur en schrijft de formule eerst op.
- Elke uitkomst heeft de juiste eenheid: cm of cm² (of m, m²).
- Bij een samengestelde figuur splitst de leerling de figuur in bekende stukken en telt de oppervlakten op.
- Bij de foutenanalyse noemt de leerling zowel de verwisselde formules als de verwisselde eenheden.

## B2 · Sneller klaar?

**Opdracht:** Een cirkelvormig zwembad met straal 3 m ligt in een rechthoekige tuin van 8 m op 6 m. Bereken de oppervlakte van het gras rond het zwembad (π ≈ 3,14). Bereken ook de omtrek van het zwembad.

**Uitwerking:**

- Oppervlakte van de tuin: 8 · 6 = 48 m².
- Oppervlakte van het zwembad: π · r² = 3,14 · 3² = 3,14 · 9 = 28,26 m².
- Gras rond het zwembad: 48 − 28,26 = 19,74 m².
- Omtrek van het zwembad: 2 · π · r = 2 · 3,14 · 3 = 18,84 m.
- **Antwoord:** 19,74 m² gras; de omtrek van het zwembad is 18,84 m.

## C1 · Exitticket

**Vraag:** Bereken de oppervlakte van een driehoek met basis 12 cm en hoogte 7 cm.

**Figuur:** `arithmetic` met de uitdrukking `(12 * 7) / 2`.

**Berekening:** A = (basis · hoogte) : 2 = (12 · 7) : 2 = 84 : 2 = 42 cm².

**Juiste keuze:** **Keuze 2** — 42 cm².

| Keuze | Antwoord | Duiding van de fout |
| :---: | --- | --- |
| 1 | 84 cm² | **Fout:** vermenigvuldigt basis en hoogte (12 · 7 = 84) maar vergeet door 2 te delen. |
| 2 | **42 cm²** | **Juist:** (12 · 7) : 2 = 42 cm². |
| 3 | 42 cm | **Fout:** juist getal, maar verkeerde eenheid: cm is een lengte-eenheid (omtrek), niet een oppervlakte-eenheid. |
| 4 | 19 cm² | **Fout:** telt basis en hoogte op (12 + 7 = 19) in plaats van te vermenigvuldigen en door 2 te delen. |

## C2 · Doelen

- **Ik kan de omtrek en de oppervlakte van een rechthoek, vierkant, driehoek, parallellogram, ruit en trapezium berekenen met de juiste formule.**
  - Bewijs: B1 opgaven 1–3 (rechthoek 26 cm en 40 cm²; driehoek 20 cm²; trapezium 32 cm²), B2 opgaven 1–4 en C1 (driehoek 42 cm²).
- **Ik kan de omtrek en de oppervlakte van een cirkel berekenen met π ≈ 3,14.**
  - Bewijs: B1 opgave 4 (omtrek 25,12 cm; oppervlakte 50,24 cm²), B2 Sneller klaar (omtrek 18,84 m) en A2-dia «Cirkel: omtrek en oppervlakte».
- **Ik kan de juiste formule en eenheid kiezen bij een samengestelde figuur.**
  - Bewijs: B2 opgave 5 (raam: rechthoek + halve cirkel: 7413 cm²), B2 opgave 6 (foutenanalyse omtrek/oppervlakte en cm/cm²) en B2 Sneller klaar (tuin min zwembad: 19,74 m²).
