# Rekenregels van machten

Leerplandoel: LPD 15 · Rekenregels van machten (I-Wis-a, Wiskunde 1ste graad A-stroom) — geldt voor alle leerlingen van de 1e graad A-stroom. Het leerplandoel vraagt dat leerlingen de rekenregels van machten met gehele exponenten toepassen.

- **Les-id:** `rekenregels-van-machten`
- **Route:** `/stem/lessen/rekenregels-van-machten/`
- **Lesdata:** `src/lessons/rekenregels-van-machten.js`
- **Bordtitel:** *Hoe pas je de rekenregels van machten toe?*
- **Tijdsindicatie:** A 15 min · B 30 min · C 5 min
- **Labtype:** `arithmetic` (4 opgaven, 11 stappen)
- **Bron:** geïnspireerd op Nando 1, LPD 15 (rekenregels van machten). Alle voorbeelden, contexten en opdrachten zijn eigen materiaal.

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen:** schrift en potlood.
- **Optioneel:** rekenmachine om grote machten te controleren.
- **Niet nodig:** handboek, leerlingentoestellen of aparte werkbladen.

## A1 · Voorkennis

### Vraag 1 (`product`)

**Vraag:** Schrijf 2^3 · 2^2 als één macht en bereken de waarde.

**Figuur:** `arithmetic` met de uitdrukking `2^3 * 2^2`.

**Modelantwoord:** 2^3 · 2^2 = (2 · 2 · 2)(2 · 2) = 2^5 = 32. Je telt de exponenten op omdat je samen 3 + 2 = 5 factoren 2 hebt.

### Vraag 2 (`quotient`)

**Vraag:** Schrijf 10^5 / 10^2 als één macht en bereken de waarde.

**Modelantwoord:** 10^5/10^2 = 10^(5−2) = 10^3 = 1000. Je deelt 2 factoren 10 weg uit 5 factoren 10.

## A2 · Presentatie

1. **Titel — Rekenregels van machten.** Onderschrift: hetzelfde grondtal? Tel de exponenten op of trek ze af.
2. **Denkvraag — 2^3 · 2^2 = 2^6 of 2^5?** 2^3 · 2^2 = (2·2·2)(2·2) = 2^5 = 32. Je telt de exponenten op: 3 + 2 = 5. 2^6 = 64 zou twee factoren 2 te veel hebben.
3. **Definitie — De regels (1): product en quotiënt.** Voor machten met hetzelfde grondtal a:
   - a^m · a^n = a^(m+n): bij vermenigvuldigen tel je de exponenten op.
   - a^m : a^n = a^(m−n) met a ≠ 0: bij delen trek je de exponenten af.
   - (a^m)^n = a^(m·n): bij een macht van een macht vermenigvuldig je de exponenten.
   - Voorbeelden: 2^3 · 2^4 = 2^7 = 128; 5^7 : 5^5 = 5^2 = 25; (3^2)^3 = 3^6 = 729.
4. **Definitie — De regels (2): product, quotiënt en negatieve exponent.** Ook een macht van een product of quotiënt en een negatieve exponent volgen deze regels:
   - (a · b)^n = a^n · b^n en (a/b)^n = a^n/b^n met b ≠ 0.
   - a^(−n) = 1/a^n met a ≠ 0.
   - a^0 = 1 met a ≠ 0.
   - Voorbeelden: (2 · 3)^3 = 2^3 · 3^3 = 8 · 27 = 216; 2^(−3) = 1/2³ = 1/8.
5. **Uitgewerkt voorbeeld — Product van machten: exponenten optellen.**
   - 2^3 · 2^4 = (2·2·2)(2·2·2·2) = 2^7 (3 + 4 = 7 factoren 2).
   - 2^3 · 2^4 = 2^(3+4) = 2^7 = 128.
6. **Uitgewerkt voorbeeld — Quotiënt van machten: exponenten aftrekken.**
   - 5^7/5^5 = (5·5·5·5·5·5·5)/(5·5·5·5·5) = 5^(7−5): vijf factoren 5 vallen weg.
   - 5^(7−5) = 5² = 25.
7. **Uitgewerkt voorbeeld — Macht van een macht en van een product.**
   - (3^2)^3 = 3^2 · 3^2 · 3^2 = 3^(2+2+2) = 3^6 = 729 (2 · 3 = 6).
   - (2 · 5)^3 = 2^3 · 5^3 = 8 · 125 = 1000 (controle: 10³ = 1000).
   - (3/4)^2 = 3²/4² = 9/16.
8. **Uitgewerkt voorbeeld — Negatieve exponenten.**
   - 2^(−3) = 1/2³ (regel a^(−n) = 1/a^n met a ≠ 0).
   - 2³ = 8.
   - 2^(−3) = 1/8. Ook via het quotiënt: 2^(0−3) = 2^0 : 2^3 = 1 : 8.
9. **Vergelijking — Mag je de regels altijd gebruiken?**
   - **Wel:** zelfde grondtal bij · of :: 2^3 · 2^4 = 2^7 en 5^7 : 5^5 = 5^2; macht van een macht: (3^2)^3 = 3^6; macht van een product: (2 · 5)^3 = 2^3 · 5^3. Voorbeeld: (2^3)^2 = 2^6 = 64.
   - **Niet:** verschillende grondtallen kan je niet samenbrengen (2^3 · 3^4 blijft staan); bij een negatieve exponent mag het grondtal niet 0 zijn (0^(−1) bestaat niet); en (2^3)^2 = 2^6, niet 2^5.
10. **Samenvatting — Onthoud.**
   - Product: a^m · a^n = a^(m+n) (exponenten optellen).
   - Quotiënt: a^m : a^n = a^(m−n) met a ≠ 0 (exponenten aftrekken).
   - Macht van een macht: (a^m)^n = a^(m·n).
   - Macht van een product of quotiënt: (a · b)^n = a^n · b^n en (a/b)^n = a^n/b^n (b ≠ 0).
   - Negatieve exponent: a^(−n) = 1/a^n (a ≠ 0).

## B1 · Leerlab

De leerling typt per stap de uitkomst in (of een gelijkwaardige berekening). De controle vergelijkt de exacte waarde: `9/16`, `0,5625` en `(3/4)^2` zijn gelijkwaardig; `1/8` en `0,125` zijn gelijkwaardig.

| Opgave | Stap | Wat de leerling doet | Juiste invoer | Waarde |
| --- | --- | --- | --- | --- |
| 1 · `product` (`2^3 * 2^4`) | 1 | 2^3 | `2^3` | 8 |
|  | 2 | 2^4 | `2^4` | 16 |
|  | 3 | 8 · 16 | `2^3 * 2^4` | 128 |
| 2 · `quotienten` (`5^7 / 5^5`) | 1 | (3/4)² | `(3/4)^2` | 9/16 |
|  | 2 | 2^(−3) | `2^-3` | 1/8 |
|  | 3 | 5^7 : 5^5 | `5^7 / 5^5` | 25 |
| 3 · `macht-van-macht` (`(3^2)^3`) | 1 | 3² | `3^2` | 9 |
|  | 2 | (3²)³ = 9³ | `(3^2)^3` | 729 |
| 4 · `product-macht` (`(2 * 5)^3`) | 1 | 2³ | `2^3` | 8 |
|  | 2 | 5³ | `5^3` | 125 |
|  | 3 | 8 · 125 | `(2 * 5)^3` | 1000 |

**Typische fouten en feedback:**

- **Opgave 1, stap 3:** `64` (2^3 · 2^4 als 2^(3+4) maar dan verkeerd uitgerekend) of `4096` (2^12: de exponenten vermenigvuldigd in plaats van opgeteld). De hint: 8 · 16 = 128 en 3 + 4 = 7, dus 2^7 = 128.
- **Opgave 2, stap 1:** `6/8` (teller en noemer niet gekwadrateerd) of `9/8` (alleen de teller gekwadrateerd). De hint: 4² = 16 en 3² = 9.
- **Opgave 2, stap 2:** `-8` of `-1/8` (denkt dat een negatieve exponent een negatief resultaat geeft). De hint: a^(−n) = 1/a^n.
- **Opgave 2, stap 3:** `5^12` of `5^35` (exponenten vermenigvuldigd in plaats van afgetrokken). De hint: 7 − 5 = 2.
- **Opgave 3, stap 2:** `18` (3 · 6?) of `3^5` (exponenten opgeteld: 2 + 3 = 5). De hint: vermenigvuldig de exponenten: 2 · 3 = 6.
- **Opgave 4, stap 3:** `10` (alleen 2 · 5 gerekend, zonder macht) of `25` (2³ + 5³?). De hint: 8 · 125 = 1000 = 10³.

## B2 · Verplichte opdrachten

1. **Vereenvoudig tot één macht en bereken: 3^5 · 3^2 en 4^6/4^4.**
   - 3^5 · 3^2 = 3^(5+2) = 3^7 = 2187.
   - 4^6/4^4 = 4^(6−4) = 4^2 = 16.

2. **Vereenvoudig tot één macht en bereken: (5^2)^3 en (1/2)^4.**
   - (5^2)^3 = 5^(2·3) = 5^6 = 15625.
   - (1/2)^4 = 1^4/2^4 = 1/16.

3. **Bereken: (2 · 3)^2 en (4 · 5)^3.**
   - (2 · 3)^2 = 2^2 · 3^2 = 4 · 9 = 36 (controle: 6² = 36).
   - (4 · 5)^3 = 4^3 · 5^3 = 64 · 125 = 8000 (controle: 20³ = 8000).

4. **Bereken: 7^0, 3^(−1) en 5^(−2). Schrijf de uitkomsten als exacte breuk.**
   - 7^0 = 1.
   - 3^(−1) = 1/3.
   - 5^(−2) = 1/5² = 1/25.

5. **Foutenanalyse:** Een leerling schrijft 2^3 · 2^4 = 2^12 en (2^3)^2 = 2^5. Welke regel past de leerling verkeerd toe? Verbeter beide uitkomsten.
   - Bij 2^3 · 2^4 past de leerling de regel voor een **macht van een macht** toe en vermenigvuldigt hij de exponenten: 3 · 4 = 12. Maar bij een product met hetzelfde grondtal moet hij de exponenten optellen: 2^3 · 2^4 = 2^(3+4) = 2^7 = 128.
   - Bij (2^3)^2 telt hij de exponenten op: 3 + 2 = 5. Maar bij een macht van een macht moet hij de exponenten vermenigvuldigen: (2^3)^2 = 2^(3·2) = 2^6 = 64.
   - **Antwoord:** 2^3 · 2^4 = 2^7 = 128 en (2^3)^2 = 2^6 = 64.

6. **Context:** Een laboratorium start met 500 bacteriën. Elk uur verdubbelt het aantal: 500 · 2^n na n uur. Hoeveel bacteriën zijn er na 3 uur en na 5 uur?
   - Na 3 uur: 500 · 2^3 = 500 · 8 = 4000 bacteriën.
   - Na 5 uur: 500 · 2^5 = 500 · 32 = 16000 bacteriën.
   - **Antwoord:** 4000 bacteriën na 3 uur en 16 000 bacteriën na 5 uur.

**Criteria voor open werk (B2):**

- De leerling schrijft eerst de macht met één grondtal en berekent daarna de waarde.
- Het onderscheid tussen optellen (bij · en :) en vermenigvuldigen (bij een macht van een macht) staat expliciet.
- Bij negatieve exponenten schrijft de leerling de exacte breuk.
- Bij de contextopgave staan de formule, de tussenstap en de eenheid (bacteriën).

## B2 · Sneller klaar?

**Opdracht:** Bereken door de rekenregels toe te passen: (2^8 · 2^3)/2^9 en (2/3)^(−2).

**Uitwerking:**

- (2^8 · 2^3)/2^9 = 2^(8+3−9) = 2^2 = 4.
  - Eerst in de teller de exponenten optellen: 2^8 · 2^3 = 2^11. Daarna de exponenten aftrekken: 2^11/2^9 = 2^(11−9) = 2^2 = 4.
- (2/3)^(−2) = 1/(2/3)^2 = 1/(4/9) = 9/4 = 2,25.
  - Want a^(−n) = 1/a^n en (2/3)^2 = 4/9; het omgekeerde van 4/9 is 9/4.

## C1 · Exitticket

**Vraag:** Bereken 4^3 · 4^(−1).

**Figuur:** `arithmetic` met de uitdrukking `4^3 * 4^-1`.

**Berekening:** 4^3 · 4^(−1) = 4^(3 + (−1)) = 4^2 = 16.

**Juiste keuze:** **Keuze 1** — 16.

| Keuze | Antwoord | Duiding van de fout |
| :---: | --- | --- |
| 1 | **16** | **Juist:** 4^3 · 4^(−1) = 4^(3−1) = 4^2 = 16. |
| 2 | 64 | **Fout:** berekent alleen 4^3 = 64 en negeert de negatieve exponent of denkt dat 4^(−1) = 1. |
| 3 | 256 | **Fout:** trekt de exponenten verkeerd af: 3 − (−1) = 4 en dus 4^4 = 256. |
| 4 | 1/16 | **Fout:** keert de volgorde om: 4^(1−3) = 4^(−2) = 1/16. |

## C2 · Doelen

- **Ik kan machten met hetzelfde grondtal vermenigvuldigen en delen door de exponenten op te tellen of af te trekken.**
  - Bewijs: B1 opgaven 1 en 2 (2^3 · 2^4 = 128; 5^7 : 5^5 = 25), B2 opgave 1 (3^5 · 3^2 = 3^7; 4^6/4^4 = 4^2) en C1 (4^3 · 4^(−1) = 16).
- **Ik kan een macht van een macht, van een product en van een quotiënt berekenen met de juiste rekenregel.**
  - Bewijs: B1 opgaven 2, 3 en 4 ((3/4)^2 = 9/16; (3^2)^3 = 729; (2 · 5)^3 = 1000), B2 opgaven 2, 3 en 5.
- **Ik kan negatieve exponenten omzetten en daarbij de voorwaarde a ≠ 0 toepassen.**
  - Bewijs: B1 opgave 2 stap 2 (2^(−3) = 1/8), B2 opgave 4 (7^0, 3^(−1), 5^(−2)), B2 Sneller klaar ((2/3)^(−2) = 9/4) en C1 (4^(−1)).
