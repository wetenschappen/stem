# Procentberekeningen

Leerplandoel: LPD 13 · Procentberekeningen (I-Wis-a, Wiskunde 1ste graad A-stroom) — geldt voor alle leerlingen van de 1e graad A-stroom. Het leerplandoel vraagt dat leerlingen procentberekeningen uitvoeren.

- **Les-id:** `procentberekeningen`
- **Route:** `/stem/lessen/procentberekeningen/`
- **Lesdata:** `src/lessons/procentberekeningen.js`
- **Bordtitel:** *Hoe bereken je een percentage, een korting en een prijs met btw?*
- **Tijdsindicatie:** A 15 min · B 30 min · C 5 min
- **Labtype:** `arithmetic` (4 opgaven, 8 stappen)
- **Bron:** geïnspireerd op Nando 1, LPD 13 (procentberekeningen). Alle voorbeelden, contexten en opdrachten zijn eigen materiaal.

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen:** schrift, potlood en eventueel een rekenmachine.
- **Optionele Toolbox (internet):** **GeoGebra rekenmachine** — `https://www.geogebra.org/scientific` om de uitkomsten te controleren.
- **Niet nodig:** handboek, leerlingentoestellen of aparte werkbladen.

## A1 · Voorkennis

### Vraag 1 (`procent-van-getal`)

**Vraag:** Bereken 20% van 150. Leg uit hoe je het percentageteken omzet naar een decimaal getal.

**Figuur:** `arithmetic` met de uitdrukking `20% * 150`.

**Modelantwoord:** 20% van 150 is 0,20 · 150 = 30. Je deelt 20 door 100: 20 : 100 = 0,20. Daarna vermenigvuldig je met 150: 0,20 · 150 = 30. Je kunt ook eerst 1% berekenen: 150 : 100 = 1,5 en dan 1,5 · 20 = 30.

### Vraag 2 (`korting`)

**Vraag:** Een jas kost € 80. Je krijgt 25% korting. Hoeveel euro korting krijg je en hoeveel betaal je daarna?

**Modelantwoord:** De korting is 25% van € 80: 0,25 · 80 = 20. Je krijgt € 20 korting en betaalt 80 − 20 = 60 euro. Vlotte controle: je betaalt 75% van € 80, dus 0,75 · 80 = 60 euro.

## A2 · Presentatie

1. **Titel — Procentberekeningen.** Onderschrift: een percentage van een getal, korting, btw en terugrekenen.
2. **Denkvraag — Een prijs met korting.** Een fiets kost € 200 en je krijgt 20% korting. Je betaalt 100% − 20% = 80% van € 200: 200 · 0,8 = € 160. De factor 0,8 betekent «vermenigvuldig met 80%». Controle: 200 · 0,20 = 40 korting en 200 − 40 = 160.
3. **Definitie — Wat betekent procent?** Eén procent (1%) is één honderdste van een geheel: 1% = 1/100 = 0,01. De formule is p% = p : 100.
   - p% van een getal g: (p : 100) · g, dus p% · g.
   - Korting van p%: nieuwe prijs = oude prijs · (1 − p : 100).
   - Btw van p% erbij: nieuwe prijs = oude prijs · (1 + p : 100).
   - Hoeveel procent is deel d van geheel g? (d : g) · 100%.
   - Voorbeelden: 15% = 15/100 = 0,15; 20% korting → factor 0,8 (want 100% − 20% = 80%); 21% btw erbij → factor 1,21 (want 100% + 21% = 121%).
4. **Uitgewerkt voorbeeld — Een percentage van een getal: 15% van 240.**
   - 15% = 15/100 = 0,15.
   - 0,15 · 240 = 36.
   - Controle: 240 : 100 · 15 = 2,4 · 15 = 36.
5. **Uitgewerkt voorbeeld — Korting: 20% van € 85.**
   - 100% − 20% = 80% = 0,8.
   - 85 · 0,8 = 68: je betaalt € 68.
   - Controle: 85 − 0,20 · 85 = 85 − 17 = 68.
6. **Uitgewerkt voorbeeld — Btw erbij: 21% op € 200.**
   - 100% + 21% = 121% = 1,21.
   - 1,21 · 200 = 242: de prijs met btw is € 242.
   - Controle: 200 + 0,21 · 200 = 200 + 42 = 242.
7. **Uitgewerkt voorbeeld — Hoeveel procent is 18 van 60?**
   - 18/60 = 0,3.
   - 0,3 · 100 = 30.
   - 18 : 60 · 100 = 30, dus 18 is 30% van 60.
8. **Uitgewerkt voorbeeld — Terugrekenen: na 25% korting betaal je € 60.**
   - 100% − 25% = 75% = 0,75.
   - 0,75 · x = 60.
   - x = 60 : 0,75 = 80: de oorspronkelijke prijs was € 80.
   - Controle: 80 · 0,75 = 60.
9. **Samenvatting — Vlotte werkwijzen.**
   - p% van een getal: (p : 100) · getal. Voorbeeld: 15% van 240 = 0,15 · 240 = 36.
   - Korting van p%: vermenigvuldig met (1 − p : 100). 20% korting → × 0,8; 25% korting → × 0,75.
   - Btw van p% erbij: vermenigvuldig met (1 + p : 100). 21% btw → × 1,21.
   - Hoeveel procent is deel van geheel? deel : geheel · 100.
   - Terugrekenen: oorspronkelijke prijs = nieuwe prijs : factor.

## B1 · Leerlab

De leerling typt per stap de uitkomst in (zonder € of %-teken). De controle vergelijkt de exacte waarde: `17`, `0,17 * 100` en `17%` zijn gelijkwaardig; een afgeronde waarde zoals `0,33` in plaats van `1/3` wordt geweigerd.

| Opgave | Stap | Wat de leerling doet | Juiste invoer | Waarde |
| --- | --- | --- | --- | --- |
| 1 · `korting` (`85 - 0,20 * 85`) | 1 | 20% van € 85 | `0,20 * 85` | 17 |
|  | 2 | 85 − 17 | `85 - 17` | 68 |
| 2 · `btw` (`1,21 * 200`) | 1 | 21% van € 200 | `0,21 * 200` | 42 |
|  | 2 | 200 + 42 | `200 + 42` | 242 |
| 3 · `percentage` (`18 / 60 * 100`) | 1 | 18 : 60 | `18 / 60` | 0,3 |
|  | 2 | 0,3 · 100 | `18 / 60 * 100` | 30 |
| 4 · `procent-van-getal` (`15% * 240`) | 1 | 15% als decimaal | `15%` | 0,15 |
|  | 2 | 0,15 · 240 | `0,15 * 240` | 36 |

**Typische fouten en feedback:**

- **Opgave 1, stap 1:** `100` (100% − 20% = 80 en dan 100 − 20?) of `80` (het kortingspercentage in plaats van het bedrag). De hint zegt: zet 20% om naar 0,20 en vermenigvuldig met 85.
- **Opgave 1, stap 2:** `17` (alleen de korting, niet de nieuwe prijs). De hint vraagt 85 te verminderen met 17.
- **Opgave 2, stap 1:** `0,21` (de factor in plaats van het btw-bedrag) of `21`. De hint herinnert aan 21% = 0,21.
- **Opgave 2, stap 2:** `42` (alleen de btw, niet opgeteld bij 200). De uitleg na het juiste antwoord geeft ook de vlotte weg 200 · 1,21 = 242.
- **Opgave 3, stap 1:** `18,60` of een fout gedeeld getal (geheel : deel). De hint: deel 18 door 60.
- **Opgave 3, stap 2:** `0,3` (vergeten met 100 te vermenigvuldigen) of `30%` (het %-teken invullen: de parser weigert letters/tekens en de opdracht vraagt het getal zonder %).
- **Opgave 4, stap 1:** `1500` of `0,015` (cijfers van de komma verkeerd geplaatst). De hint: 15% = 15 : 100.
- **Opgave 4, stap 2:** `3600` (15 · 240, vergeten door 100 te delen). De hint vraagt met 0,15 te vermenigvuldigen.

## B2 · Verplichte opdrachten

1. **Bereken 12% van 350.**
   - 12% = 0,12.
   - 0,12 · 350 = 42.
   - **Antwoord:** 42.

2. **Een T-shirt kost € 45. Je krijgt 20% korting. Bereken het kortingsbedrag en de nieuwe prijs.**
   - Korting: 0,20 · 45 = € 9.
   - Nieuwe prijs: 45 − 9 = € 36.
   - Controle met de factor: 0,8 · 45 = € 36.
   - **Antwoord:** € 9 korting; je betaalt € 36.

3. **Een laptop kost € 600 zonder btw. Bereken de prijs met 21% btw.**
   - Btw: 0,21 · 600 = € 126.
   - Prijs met btw: 600 + 126 = € 726.
   - Controle met de factor: 1,21 · 600 = € 726.
   - **Antwoord:** € 726.

4. **Hoeveel procent is 24 van 80? Schrijf de uitkomst met een %-teken.**
   - 24 : 80 = 0,3.
   - 0,3 · 100 = 30.
   - **Antwoord:** 24 is 30% van 80.

5. **Een klas van 25 leerlingen gaat naar een museum. De toegang kost € 12 per leerling. Voor 8 leerlingen is er 25% korting. Hoeveel betaalt de klas samen?**
   - Zonder korting: 25 · 12 = € 300.
   - Korting per leerling: 0,25 · 12 = € 3. Voor 8 leerlingen: 8 · 3 = € 24.
   - Samen: 300 − 24 = € 276.
   - Controle: 17 leerlingen betalen € 12 (17 · 12 = 204) en 8 leerlingen betalen € 9 (8 · 9 = 72); 204 + 72 = € 276.
   - **Antwoord:** € 276.

6. **Foutenanalyse:** Een leerling berekent de prijs na 15% korting op € 80 als 80 · 0,15 = 12. Wat heeft de leerling berekend? Verbeter en geef de juiste nieuwe prijs.
   - 80 · 0,15 = 12 is het **kortingsbedrag** (€ 12), niet de nieuwe prijs. De leerling gebruikte de kortingsfactor 0,15 in plaats van de factor 0,85 (wat je nog moet betalen).
   - Juiste nieuwe prijs: 80 − 12 = € 68, of met de factor: 80 · 0,85 = € 68.
   - **Antwoord:** € 68.

**Criteria voor open werk (B2):**

- Elk antwoord heeft de juiste berekening én een eenheid (€ of %).
- Bij korting en btw staat duidelijk of het om het kortings-/btw-bedrag of om de nieuwe prijs gaat.
- Bij het percentage deelt de leerling het deel door het geheel en vermenigvuldigt daarna met 100.
- Bij de contextopgave staat de volledige berekening met de eenheid en een antwoordzin.

## B2 · Sneller klaar?

**Opdracht:** Na 30% korting betaal je € 56. Bereken de oorspronkelijke prijs en controleer je antwoord.

**Uitwerking:**

- Na 30% korting betaal je 100% − 30% = 70% = 0,7 van de oorspronkelijke prijs.
- 0,7 · x = 56.
- x = 56 : 0,7 = 80.
- **Controle:** 0,7 · 80 = 56. Of: korting 0,30 · 80 = 24 en 80 − 24 = 56.
- **Antwoord:** de oorspronkelijke prijs was € 80.
- **Typische fout:** 56 · 1,3 = 72,8 (30% bijtellen in plaats van terug te rekenen met de factor 0,7).

## C1 · Exitticket

**Vraag:** Een koelkast kost € 480. In de solden krijg je 15% korting. Hoeveel betaal je?

**Figuur:** `arithmetic` met de uitdrukking `480 - 0,15 * 480`.

**Berekening:** korting = 0,15 · 480 = € 72; nieuwe prijs = 480 − 72 = **€ 408**. Vlotter: 480 · 0,85 = € 408.

**Juiste keuze:** **Keuze 2** — € 408.

| Keuze | Antwoord | Duiding van de fout |
| :---: | --- | --- |
| 1 | € 72 | **Fout:** berekent alleen de korting (0,15 · 480 = 72) en vergeet die van de oude prijs af te trekken. |
| 2 | **€ 408** | **Juist:** 480 − 0,15 · 480 = 480 − 72 = 408, of 480 · 0,85 = 408. |
| 3 | € 432 | **Fout:** trekt 10% af in plaats van 15%: 0,10 · 480 = 48 en 480 − 48 = 432. Verwart de tienden met het percentage. |
| 4 | € 552 | **Fout:** telt de korting op bij de oude prijs (480 + 72 = 552) in plaats van ze af te trekken. |

## C2 · Doelen

- **Ik kan een percentage van een getal berekenen door het percentage als decimaal getal te schrijven.**
  - Bewijs: B1 opgave 4 (15% van 240), B2 opgave 1 (12% van 350) en A1 vraag 1 (20% van 150).
- **Ik kan een korting en btw verrekenen met de juiste vermenigvuldigingsfactor.**
  - Bewijs: B1 opgaven 1 en 2 (85 · 0,8 en 200 · 1,21), B2 opgaven 2, 3 en 5 en C1 (480 · 0,85 = 408).
- **Ik kan een percentage berekenen en terugrekenen van een gegeven procentuele verandering.**
  - Bewijs: B1 opgave 3 (18 is 30% van 60), B2 opgave 4 (24 van 80), B2 opgave 6 (foutenanalyse) en B2 Sneller klaar (56 : 0,7 = 80).
