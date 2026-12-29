# Machten en vierkantswortels

Leerplandoel: LPD 14 · Machten en vierkantswortels (I-Wis-a, Wiskunde 1ste graad A-stroom) — geldt voor alle leerlingen van de 1e graad A-stroom. Het leerplandoel vraagt dat leerlingen machten met gehele exponenten van rationale getallen nemen en vierkantswortels bij natuurlijke getallen.

- **Les-id:** `machten-en-vierkantswortels`
- **Route:** `/stem/lessen/machten-en-vierkantswortels/`
- **Lesdata:** `src/lessons/machten-en-vierkantswortels.js`
- **Bordtitel:** *Hoe bereken je een macht en een vierkantswortel?*
- **Tijdsindicatie:** A 15 min · B 30 min · C 5 min
- **Labtype:** `arithmetic` (4 opgaven, 11 stappen)
- **Bron:** geïnspireerd op Nando 1, LPD 14 (machten en vierkantswortels). Alle voorbeelden, contexten en opdrachten zijn eigen materiaal.

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen:** schrift en potlood.
- **Optioneel:** rekenmachine om de wetenschappelijke schrijfwijze te controleren.
- **Niet nodig:** handboek, leerlingentoestellen of aparte werkbladen.

## A1 · Voorkennis

### Vraag 1 (`herhaald-vermenigvuldigen`)

**Vraag:** Bereken 2^4 als herhaald vermenigvuldigen. Schrijf de vermenigvuldiging op.

**Figuur:** `arithmetic` met de uitdrukking `2^4`.

**Modelantwoord:** 2^4 = 2 · 2 · 2 · 2 = 16. Het grondtal 2 komt 4 keer als factor voor.

### Vraag 2 (`wortel-en-kwadraat`)

**Vraag:** Welke getallen hebben als kwadraat 49? Waarom is √49 gelijk aan 7 en niet aan −7?

**Modelantwoord:** (−7)² = 49 en 7² = 49, dus zowel 7 als −7 kwadrateren tot 49. Toch is √49 = 7: de vierkantswortel is per definitie het niet-negatieve getal waarvan het kwadraat 49 is.

## A2 · Presentatie

1. **Titel — Machten en vierkantswortels.** Onderschrift: grondtal, exponent en de positieve wortel.
2. **Denkvraag — (−3)² of −3²?** Nee, de uitkomsten zijn niet gelijk: (−3)² = (−3) · (−3) = 9, want het minteken hoort bij het grondtal. Zonder haakjes: −3² = −(3 · 3) = −9, want de macht gaat voor het minteken.
3. **Definitie — Wat is een macht?** In a^n is a het grondtal en n de exponent. De exponent zegt hoe vaak je het grondtal als factor vermenigvuldigt: a^n = a · a · … · a (n factoren).
   - a^1 = a en a^0 = 1 voor a ≠ 0.
   - 0^0 is niet gedefinieerd.
   - a^(−n) = 1/a^n voor a ≠ 0.
   - Een breuk tot een macht: (a/b)^n = a^n/b^n voor b ≠ 0.
   - Voorbeelden: 2^5 = 2 · 2 · 2 · 2 · 2 = 32; 10^(−2) = 1/10² = 1/100; (2/3)^3 = 2³/3³ = 8/27.
4. **Uitgewerkt voorbeeld — Een macht met een positieve exponent: 2^5.**
   - 2^4 = 2 · 2 · 2 · 2 = 16 (het grondtal 2 staat 4 keer als factor).
   - 2^5 = 2^4 · 2 (splits één factor af).
   - 2^5 = 16 · 2 = 32.
5. **Uitgewerkt voorbeeld — Het minteken: met of zonder haakjes?**
   - (−3)² = (−3) · (−3) = 9: de haakjes maken −3 het grondtal.
   - −3² = −(3 · 3) = −9: zonder haakjes is 3 het grondtal en blijft het minteken erbuiten.
   - Besluit: (−3)² = 9 ≠ −9 = −3².
6. **Uitgewerkt voorbeeld — Macht van een breuk en van 10.**
   - (2/3)³ = (2 · 2 · 2)/(3 · 3 · 3) = 8/27: teller en noemer elk tot de derde macht (2³ = 8 en 3³ = 27).
   - 10^(−2) = 1/10² = 1/100 = 0,01: een negatieve exponent betekent de omgekeerde van de macht.
   - 2^0 = 1: elk getal verschillend van 0 tot de macht 0 is 1.
7. **Definitie — Wat is een vierkantswortel?** De vierkantswortel van een niet-negatief getal a is het niet-negatieve getal waarvan het kwadraat a is: √a = b betekent b ≥ 0 en b² = a.
   - √0 = 0.
   - Voor a > 0 is er precies één niet-negatieve wortel.
   - De wortel van een negatief getal bestaat niet in de reële getallen.
   - Een volkomen kwadraat is het kwadraat van een natuurlijk getal: 0, 1, 4, 9, 16, 25, ...
   - Voorbeelden: √144 = 12 (want 12² = 144); √0 = 0 (want 0² = 0); √(9/16) = 3/4 (want (3/4)² = 9/16).
8. **Uitbreiding — Wetenschappelijke schrijfwijze.**
   - 3,5 · 10^4 = 3,5 · 10 000 = 35 000: een getal tussen 1 en 10 vermenigvuldigd met een macht van 10.
   - 0,0042 = 4,2 · 10^(−3): de komma schuift 3 plaatsen naar rechts, exponent −3.
   - 7 500 000 = 7,5 · 10^6: de komma schuift 6 plaatsen naar links, exponent 6.
9. **Samenvatting — Onthoud.**
   - a^n: grondtal a, exponent n; a^n = a · a · … · a (n factoren).
   - a^0 = 1 (a ≠ 0) en 0^0 is niet gedefinieerd.
   - a^(−n) = 1/a^n (a ≠ 0).
   - (−3)² = 9, maar −3² = −9.
   - √a is de niet-negatieve oplossing van x² = a; √0 = 0.
   - Wetenschappelijke schrijfwijze: 3,5 · 10^4 = 35000.

## B1 · Leerlab

De leerling typt per stap de uitkomst in (of een gelijkwaardige berekening). De controle vergelijkt de exacte waarde: `1/100`, `0,01` en `10^-2` zijn gelijkwaardig; `3/4` en `0,75` zijn gelijkwaardig.

| Opgave | Stap | Wat de leerling doet | Juiste invoer | Waarde |
| --- | --- | --- | --- | --- |
| 1 · `machten` (`2^5`) | 1 | 10^(−2) | `10^-2` | 1/100 = 0,01 |
|  | 2 | 2^4 | `2^4` | 16 |
|  | 3 | 2^5 | `2^5` | 32 |
| 2 · `minteken` (`(-3)^2`) | 1 | (−3)² | `(-3)^2` | 9 |
|  | 2 | −3² | `-3^2` | −9 |
| 3 · `breuk-macht` (`(2/3)^3`) | 1 | 2³ | `2^3` | 8 |
|  | 2 | 3³ | `3^3` | 27 |
|  | 3 | (2/3)³ | `(2/3)^3` | 8/27 |
| 4 · `vierkantswortels` (`sqrt(144)`) | 1 | √144 | `sqrt(144)` | 12 |
|  | 2 | √0 | `sqrt(0)` | 0 |
|  | 3 | √(9/16) | `sqrt(9/16)` | 3/4 |

**Typische fouten en feedback:**

- **Opgave 1, stap 1:** `-100` of `-0,01` (denkt dat een negatieve exponent een negatief getal maakt). De hint herinnert aan a^(−n) = 1/a^n met a = 10 en n = 2.
- **Opgave 1, stap 2:** `8` (2 · 4 of 2 + 2 + 2 + 2 in plaats van 2 · 2 · 2 · 2). De hint toont de vier factoren 2.
- **Opgave 1, stap 3:** `10` (2 · 5 in plaats van 2^5). De hint: 16 · 2 = 32.
- **Opgave 2, stap 1 en 2:** de uitkomsten verwisselen (`-9` bij haakjes en `9` zonder). De hints leggen uit wat het grondtal is.
- **Opgave 3, stap 3:** `8/3`, `2/27` of `6/9` (alleen de teller of alleen de noemer tot de macht, of fout getal). De hint: zet 2³ boven en 3³ onder de breukstreep.
- **Opgave 4, stap 1:** `72` (144 : 2) of `-12` (negatieve wortel). De hint vraagt welk niet-negatief getal als kwadraat 144 heeft.
- **Opgave 4, stap 2:** `1` (denkt dat iets tot de nulde altijd 1 is, maar vergeet dat √0 = 0).
- **Opgave 4, stap 3:** `3/16` of `9/4` (alleen teller of noemer geworteld). De hint: √9 = 3 en √16 = 4.

**Opmerking voor de leerkracht:** het rekenlab aanvaardt alleen exacte vierkantswortels van rationale getallen. Een getal zoals `sqrt(50)` wordt met de melding «De vierkantswortel is niet exact.» geweigerd; gebruik dus volkomen kwadraten of kwadraten van breuken. `sqrt(-4)` geeft de melding dat de wortel van een negatief getal niet bestaat in de reële getallen.

## B2 · Verplichte opdrachten

1. **Bereken: 2^6, 3^4 en 5^3.**
   - 2^6 = 2 · 2 · 2 · 2 · 2 · 2 = 64.
   - 3^4 = 3 · 3 · 3 · 3 = 81.
   - 5^3 = 5 · 5 · 5 = 125.

2. **Bereken: (−2)^3, (−2)^4 en −2^4. Let op de haakjes.**
   - (−2)^3 = (−2) · (−2) · (−2) = −8 (oneven exponent, oneven aantal mintekens).
   - (−2)^4 = (−2) · (−2) · (−2) · (−2) = 16 (even exponent).
   - −2^4 = −(2^4) = −16 (het minteken staat buiten de macht).

3. **Bereken: 10^0, 10^(−2) en 10^(−3). Schrijf de uitkomsten als exacte breuk.**
   - 10^0 = 1.
   - 10^(−2) = 1/10² = 1/100 (of 0,01).
   - 10^(−3) = 1/10³ = 1/1000 (of 0,001).

4. **Bereken: (3/4)^2, (2/5)^3 en (−1/2)^4.**
   - (3/4)^2 = 3²/4² = 9/16.
   - (2/5)^3 = 2³/5³ = 8/125.
   - (−1/2)^4 = (−1)⁴/2⁴ = 1/16 (de vierde macht is positief).

5. **Context:** Een vierkant plein heeft een oppervlakte van 196 m². Bereken de lengte van één zijde. Een kubusvormig doosje heeft ribbe 5 cm. Bereken het volume.
   - Zijde plein: z² = 196, dus z = √196 = 14 m (want 14² = 196).
   - Volume doosje: V = z³ = 5³ = 125 cm³.
   - **Antwoord:** de zijde is 14 m; het volume is 125 cm³.

6. **Foutenanalyse:** Een leerling schrijft −4² = 16 en 2^(−3) = −8. Verbeter beide berekeningen en leg uit welke fout de leerling maakt.
   - −4² = −(4²) = −16, niet 16. De leerling rekent alsof het grondtal −4 is (dat zou (−4)² = 16 zijn), maar zonder haakjes hoort het minteken niet bij de macht: de macht gaat voor het minteken.
   - 2^(−3) = 1/2³ = 1/8, niet −8. De leerling denkt dat een negatieve exponent een negatief resultaat geeft, maar a^(−n) = 1/a^n is positief als a positief is.

**Criteria voor open werk (B2):**

- Bij elke macht staat de volledige vermenigvuldiging of de juiste machtregel.
- De leerling maakt onderscheid tussen (−2)^3, (−2)^4 en −2^4.
- Bij de wortel kiest de leerling de niet-negatieve waarde: √196 = 14 (niet −14).
- Bij de contextopgave staan de formule, de berekening en de eenheden (m, cm³).

## B2 · Sneller klaar?

**Opdracht:** Schrijf in wetenschappelijke schrijfwijze: 35 000, 0,0042 en 7 500 000. Controleer daarna 3,5 · 10^4.

**Uitwerking:**

- 35 000 = 3,5 · 10^4 (de komma schuift 4 plaatsen naar links; 3,5 · 10 000 = 35 000).
- 0,0042 = 4,2 · 10^(−3) (de komma schuift 3 plaatsen naar rechts; 4,2 · 0,001 = 0,0042).
- 7 500 000 = 7,5 · 10^6 (de komma schuift 6 plaatsen naar links; 7,5 · 1 000 000 = 7 500 000).
- Controle: 3,5 · 10^4 = 3,5 · 10 000 = 35 000. In de rekenmachine kan je `3,5 * 10^4` typen; de uitkomst is 35000.

## C1 · Exitticket

**Vraag:** Bereken 5^(−2).

**Figuur:** `arithmetic` met de uitdrukking `5^-2`.

**Berekening:** 5^(−2) = 1/5² = 1/25 = 0,04.

**Juiste keuze:** **Keuze 3** — 1/25.

| Keuze | Antwoord | Duiding van de fout |
| :---: | --- | --- |
| 1 | −25 | **Fout:** rekent 5² = 25 en maakt het resultaat negatief omdat de exponent een minteken heeft (a^(−n) = −a^n). |
| 2 | −1/25 | **Fout:** denkt dat een negatieve exponent altijd een negatief resultaat geeft. |
| 3 | **1/25** | **Juist:** 5^(−2) = 1/5² = 1/25. |
| 4 | 1/10 | **Fout:** vermenigvuldigt grondtal en exponent (5 · 2 = 10) in de noemer in plaats van 5² = 25 te berekenen. |

## C2 · Doelen

- **Ik kan een macht berekenen door het grondtal als herhaalde factor te gebruiken.**
  - Bewijs: B1 opgaven 1 en 3 (2^5 = 32, (2/3)^3 = 8/27), B2 opgaven 1, 2 en 4.
- **Ik kan een negatieve exponent omzetten door a^(−n) te schrijven als 1/a^n.**
  - Bewijs: B1 opgave 1 stap 1 (10^(−2) = 1/100), B2 opgave 3 (10^(−2), 10^(−3)), B2 opgave 6 (2^(−3) = 1/8) en C1 (5^(−2) = 1/25).
- **Ik kan de vierkantswortel van een volkomen kwadraat bepalen en uitleggen waarom de uitkomst niet negatief is.**
  - Bewijs: B1 opgave 4 (√144 = 12, √0 = 0, √(9/16) = 3/4), B2 opgave 5 (√196 = 14) en A1 vraag 2.
