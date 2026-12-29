# Volgorde van bewerkingen

Leerplandoel: LPD 16 · Volgorde van bewerkingen (I-Wis-a, Wiskunde 1ste graad A-stroom) — geldt voor alle leerlingen van de 1e graad A-stroom. Het leerplandoel vraagt dat leerlingen de volgorde van de bewerkingen toepassen en daarbij het gelijkheidsteken correct gebruiken.

- **Les-id:** `volgorde-van-bewerkingen`
- **Route:** `/stem/lessen/volgorde-van-bewerkingen/`
- **Lesdata:** `src/lessons/volgorde-van-bewerkingen.js`
- **Bordtitel:** *In welke volgorde reken je een uitdrukking uit?*
- **Tijdsindicatie:** A 15 min · B 30 min · C 5 min
- **Labtype:** `arithmetic` (4 opgaven, 10 stappen)
- **Bron:** geïnspireerd op Nando 1, LPD 16 (volgorde van bewerkingen). Alle voorbeelden, contexten en opdrachten zijn eigen materiaal.

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen:** schrift en potlood.
- **Optioneel:** rekenmachine om de uitkomst te controleren.
- **Niet nodig:** handboek, leerlingentoestellen of aparte werkbladen.

## A1 · Voorkennis

### Vraag 1 (`product-eerst`)

**Vraag:** Bereken 3 + 4 · 2. Leg uit welke bewerking je eerst doet.

**Figuur:** `arithmetic` met de uitdrukking `3 + 4 * 2`.

**Modelantwoord:** 3 + 4 · 2 = 3 + 8 = 11. Je doet eerst de vermenigvuldiging: 4 · 2 = 8. Daarna tel je op: 3 + 8 = 11.

### Vraag 2 (`haakjes`)

**Vraag:** Bereken (20 − 12) : 4. Waarom is de uitkomst anders dan bij 20 − 12 : 4?

**Modelantwoord:** (20 − 12) : 4 = 8 : 4 = 2. De haakjes veranderen de volgorde: zonder haakjes gaat de deling eerst en is 20 − 12 : 4 = 20 − 3 = 17.

## A2 · Presentatie

1. **Titel — Volgorde van bewerkingen.** Onderschrift: haakjes, machten, × en ÷, + en −.
2. **Denkvraag — Wat komt eerst?** 6 + 2 · 3 = 6 + 6 = 12 (eerst de vermenigvuldiging). (6 + 2) · 3 = 8 · 3 = 24 (eerst wat tussen de haakjes staat). De uitkomsten zijn niet gelijk.
3. **Stappen — De volgorde in vier stappen.**
   - Stap 1: haakjes. Werk eerst uit wat tussen de haakjes staat, van binnen naar buiten.
   - Stap 2: machten (en vierkantswortels).
   - Stap 3: vermenigvuldigen en delen, van links naar rechts.
   - Stap 4: optellen en aftrekken, van links naar rechts.
4. **Uitgewerkt voorbeeld — 5 + 2^3 · (7 − 4) − 6 : 3.**
   - Eerst de haakjes: 5 + 2^3 · 3 − 6 : 3.
   - Dan de macht: 5 + 8 · 3 − 6 : 3.
   - Nu × en ÷ van links naar rechts: 5 + 24 − 2.
   - Ten slotte + en − van links naar rechts: 5 + 24 = 29 en 29 − 2 = 27.
5. **Uitgewerkt voorbeeld — Machten en het minteken: −3² + 4.**
   - −3² + 4: de exponent hoort alleen bij 3, niet bij het minteken.
   - −9 + 4: eerst 3² = 9, daarna het minteken: −9.
   - −9 + 4 = −5.
   - Contrast: (−3)² + 4 = 9 + 4 = 13 (met haakjes hoort het minteken bij het grondtal).
6. **Vergelijking — Het gelijkheidsteken correct gebruiken.**
   - **Juist:** elke gelijkheid op zich is waar, bv. 3 + 4 = 7 en 7 + 2 = 9.
   - **Foutieve keten:** 3 + 4 = 7 + 2 = 9 is onwaar: er staat 3 + 4 = 7 + 2, dus 7 = 9. Een keten van gelijkheden mag alleen als elk gelijkheidsteken klopt.
7. **Stappen — Zo werk je uit.**
   - Schrijf de oorspronkelijke uitdrukking over en werk één bewerking per stap uit.
   - Bereken eerst het stuk dat volgens de volgorde aan de beurt is en vervang het door de uitkomst.
   - Schrijf elke regel apart: elke regel moet gelijk zijn aan de vorige.
   - Controleer je uitkomst met een ruwe schatting of met de rekenmachine.
8. **Samenvatting — Onthoud.**
   - Volgorde: haakjes → machten (en wortels) → × en ÷ (links naar rechts) → + en − (links naar rechts).
   - Een keten van gelijkheden mag alleen als elk gelijkheidsteken klopt.
   - −3² = −9 (macht voor minteken), maar (−3)² = 9.
   - Werk stap voor stap en schrijf de tussenstappen op.

## B1 · Leerlab

De leerling typt per stap de uitkomst van de tussenstap in. De controle vergelijkt de exacte waarde: `-6` en `−6` zijn gelijk; `6` is niet gelijk aan `-6`.

| Opgave | Stap | Wat de leerling doet | Juiste invoer | Waarde |
| --- | --- | --- | --- | --- |
| 1 · `product-eerst` (`-8 + (-2) * 3`) | 1 | (−2) · 3 | `(-2) * 3` | −6 |
|  | 2 | −8 + (−6) | `-8 + (-6)` | −14 |
| 2 · `haakjes-en-macht` (`2^3 * (7 - 4)`) | 1 | 7 − 4 | `7 - 4` | 3 |
|  | 2 | 2³ | `2^3` | 8 |
|  | 3 | 8 · 3 | `8 * 3` | 24 |
| 3 · `deling-en-haakjes` (`20 - 12 / (2 + 2)`) | 1 | 2 + 2 | `2 + 2` | 4 |
|  | 2 | 12 : 4 | `12 / 4` | 3 |
|  | 3 | 20 − 3 | `20 - 3` | 17 |
| 4 · `macht-en-minteken` (`-3^2 + 4`) | 1 | 3² | `3^2` | 9 |
|  | 2 | −9 + 4 | `-9 + 4` | −5 |

**Typische fouten en feedback:**

- **Opgave 1, stap 1:** `6` (tekenfout: negatief × positief is negatief). De hint: 2 · 3 = 6, dus −6.
- **Opgave 1, stap 2:** `-2` (rekent −8 + 6 in plaats van −8 + (−6)) of `14` (vergeet het minteken). De hint: twee negatieve getallen optellen: 8 + 6 = 14, dus −14.
- **Opgave 2, stap 1:** `-3` (7 − 4 verkeerd om). De hint: 7 − 4 = 3.
- **Opgave 2, stap 2:** `6` (2 · 3 in plaats van 2 · 2 · 2). De hint: 2 · 2 · 2 = 8.
- **Opgave 2, stap 3:** `512` (2^3 · 3 als 2^(3·3) genomen). Eerst de macht berekenen (8) en dan vermenigvuldigen (8 · 3 = 24).
- **Opgave 3, stap 2:** `3` is juist; `12` of `8` wijst op eerst aftrekken in plaats van de haakjes. De hint: 12 : 4 = 3.
- **Opgave 3, stap 3:** `2` (rekent (20 − 12) : 4 door de aftrekking eerst te doen zonder haakjes). De hint: 20 − 3 = 17.
- **Opgave 4, stap 1:** `-9` of `13` (de leerling trekt het minteken binnen de macht of vergeet het). De hint: de exponent hoort alleen bij 3: 3 · 3 = 9.
- **Opgave 4, stap 2:** `13` (rekent −9 + 4 als 9 + 4) of `-13` (trekt 4 af in plaats van op te tellen). De hint: van −9 ga je 4 naar rechts.

## B2 · Verplichte opdrachten

1. **Bereken: 12 − 3 · 4 + 2.**
   - Eerst vermenigvuldigen: 3 · 4 = 12.
   - 12 − 12 + 2 = 0 + 2 = 2.

2. **Bereken: 20 : 4 · 5. Let op: × en ÷ van links naar rechts.**
   - Eerst de deling (links): 20 : 4 = 5.
   - Dan 5 · 5 = 25.
   - **Typische fout:** 20 : (4 · 5) = 20 : 20 = 1; maar vermenigvuldigen en delen gebeuren van links naar rechts.

3. **Bereken: 4 + 2^3 · 3 − 5.**
   - Eerst de macht: 2^3 = 8.
   - Dan 8 · 3 = 24.
   - 4 + 24 − 5 = 28 − 5 = 23.

4. **Bereken: (−2)^2 + 3 · (8 − 15 : 3).**
   - Eerst de haakjes; daarin gaat de deling voor: 15 : 3 = 5 en 8 − 5 = 3.
   - (−2)^2 = 4.
   - 4 + 3 · 3 = 4 + 9 = 13.

5. **Context:** Een leerling koopt 3 schriften van € 2,50 en 2 pennen van € 1,25. Hij betaalt met een briefje van € 20. Bereken het bedrag dat hij terugkrijgt met de uitdrukking 20 − (3 · 2,50 + 2 · 1,25).
   - 3 · 2,50 = 7,50 en 2 · 1,25 = 2,50.
   - 20 − (7,50 + 2,50) = 20 − 10 = 10.
   - **Antwoord:** hij krijgt € 10 terug.

6. **Foutenanalyse:** Een leerling schrijft 10 − 2 · 3 = 8 · 3 = 24 en 3 + 4 = 7 + 2 = 9. Wat gaat er in beide uitwerkingen fout? Verbeter en schrijf de gelijkheden correct.
   - In 10 − 2 · 3 trekt de leerling eerst af (10 − 2 = 8) en vermenigvuldigt daarna (8 · 3 = 24). Dat is fout: de vermenigvuldiging gaat voor. Juist: 10 − 2 · 3 = 10 − 6 = 4.
   - In 3 + 4 = 7 + 2 = 9 staat een onjuiste keten: 3 + 4 = 7 en 7 + 2 = 9 zijn apart waar, maar 3 + 4 = 7 + 2 zou betekenen dat 7 = 9. Schrijf de gelijkheden apart: 3 + 4 = 7 en 7 + 2 = 9 (of 3 + 4 + 2 = 9).
   - **Antwoord:** de eerste uitwerking is fout door de verkeerde volgorde (juiste uitkomst 4); de tweede fout is een ongeldige keten van gelijkheden.

**Criteria voor open werk (B2):**

- Elke opgave heeft minstens één tussenstap en de uitkomst is volledig uitgeschreven.
- Bij × en ÷ in dezelfde uitdrukking werkt de leerling van links naar rechts.
- Het onderscheid tussen −2² en (−2)² is correct.
- Bij de foutenanalyse benoemt de leerling zowel de volgordefout als de ongeldige keten.

## B2 · Sneller klaar?

**Opdracht:** Bereken met een correcte uitwerking onder elkaar: 2 · (3 + 4^2) − (12 − 8 : 2).

**Uitwerking:**

- Eerst de haakjes: 3 + 4^2 = 3 + 16 = 19 en 12 − 8 : 2 = 12 − 4 = 8 (in de tweede haakjes gaat de deling voor).
- 2 · 19 = 38.
- 38 − 8 = 30.
- **Uitwerking onder elkaar:**
  - 2 · (3 + 4^2) − (12 − 8 : 2)
  - = 2 · (3 + 16) − (12 − 4)
  - = 2 · 19 − 8
  - = 38 − 8
  - = 30

## C1 · Exitticket

**Vraag:** Bereken −2² + 3 · (5 − 2).

**Figuur:** `arithmetic` met de uitdrukking `-2^2 + 3 * (5 - 2)`.

**Berekening:** −2² = −4 (de macht gaat voor het minteken); 5 − 2 = 3; 3 · 3 = 9; −4 + 9 = 5.

**Juiste keuze:** **Keuze 1** — 5.

| Keuze | Antwoord | Duiding van de fout |
| :---: | --- | --- |
| 1 | **5** | **Juist:** −4 + 3 · 3 = −4 + 9 = 5. |
| 2 | 13 | **Fout:** rekent −2² als (−2)² = 4 en krijgt 4 + 9 = 13. Het minteken staat echter buiten de macht. |
| 3 | −13 | **Fout:** trekt 9 af in plaats van op te tellen: −4 − 9 = −13. |
| 4 | 21 | **Fout:** telt eerst 2² + 3 = 7 op en vermenigvuldigt dan met 3: 7 · 3 = 21. Optellen gaat voor vermenigvuldigen. |

## C2 · Doelen

- **Ik kan de volgorde van bewerkingen toepassen met haakjes, machten, vermenigvuldigen/delen en optellen/aftrekken.**
  - Bewijs: B1 opgaven 1–4, B2 opgaven 1–4 en C1 (−2² + 3 · (5 − 2) = 5).
- **Ik kan een uitdrukking stap voor stap uitwerken en elke tussenstap opschrijven.**
  - Bewijs: B1 (elke stap invullen: −6 → −14; 3 → 8 → 24; 4 → 3 → 17; 9 → −5), B2 opgave 5 en B2 Sneller klaar.
- **Ik kan het gelijkheidsteken correct gebruiken in een keten van gelijkheden.**
  - Bewijs: A2-dia «Het gelijkheidsteken correct gebruiken», B2 opgave 6 (foutenanalyse van 10 − 2 · 3 = 8 · 3 = 24 en 3 + 4 = 7 + 2 = 9) en de uitwerking onder elkaar in B2 Sneller klaar.
