# Grootste gemene deler en kleinste gemene veelvoud

**Bordtitel:** *Hoe bepaal je de ggd en het kgv van twee getallen?*  
**Route:** `/stem/lessen/ggd-en-kgv/` · **Lesdata:** `src/lessons/ggd-en-kgv.js`  
**Tijd:** A 15 min · B 30 min · C 5 min

Leerplandoel: LPD 10 · Grootste gemene deler en kleinste gemene veelvoud (I-Wis-a, 1e graad A-stroom).  
Officiële doeltekst: “De leerlingen bepalen de grootste gemeenschappelijke deler en het kleinste gemeenschappelijk veelvoud van natuurlijke getallen.” Het doel geldt voor alle leerlingen van de 1e graad A-stroom.

De les behandelt deling met rest, priemgetallen, delers en veelvouden, de ggd en het kgv (via delers/veelvouden, deling met rest en als extra priemfactorisatie) en het gebruik ervan bij breuken. De methode met delers is voldoende; de priemfactorisatie staat als extra op de presentatie. Alle getallen en opdrachten zijn eigen materiaal.

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen:** schrift en schrijfgerei.
- **Optioneel:** rekenmachine voor de grotere producten.

## A1 · Voorkennis

**Vraag 1 (`deling-met-rest`)**

*Opdracht:* “Bereken de rest bij 47 : 6. Schrijf 47 als quotiënt × 6 + rest.”

*Figuur bij de vraag:* `47 - 7 * 6`.

*Modelantwoord:* 47 = 7 × 6 + 5, want 7 × 6 = 42 en 47 − 42 = 5. De rest is 5 en 0 ≤ 5 < 6.

**Vraag 2 (`priemgetallen`)**

*Opdracht:* “Welke getallen tussen 10 en 20 zijn priemgetallen? Waarom is 15 geen priemgetal?”

*Modelantwoord:* 11, 13, 17 en 19 zijn priemgetallen: ze hebben precies twee delers, 1 en het getal zelf. 15 is geen priemgetal, want 15 = 3 × 5; het heeft de delers 1, 3, 5 en 15.

## A2 · Presentatie

**Dia 1 · titel:** “Grootste gemene deler en kleinste gemene veelvoud” — ondertitel: “Delers, veelvouden en priemgetallen.”

**Dia 2 · predict:** “Wat is de grootste gemene deler en het kleinste gemene veelvoud van 8 en 12?”  
Onthulling: delers van 8: 1, 2, 4, 8. Delers van 12: 1, 2, 3, 4, 6, 12. De grootste gemeenschappelijke deler is 4. Veelvouden van 8: 8, 16, 24, …; van 12: 12, 24, … Het kleinste gemeenschappelijke veelvoud is 24.

**Dia 3 · definition — Priemgetal**  
Een priemgetal is een natuurlijk getal groter dan 1 met precies twee delers: 1 en het getal zelf.  
Voorbeelden: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29 zijn de priemgetallen tot 30. 15 = 3 · 5 is geen priemgetal: het heeft meer dan twee delers.

**Dia 4 · steps — Deling met rest**

- 17 : 5 = 3 rest 2, want 3 × 5 + 2 = 17.
- De rest is altijd kleiner dan de deler: 0 ≤ 2 < 5.
- Algemene vorm: deeltal = quotiënt × deler + rest.

**Dia 5 · equation-solver — Uitgewerkt voorbeeld: ggd(24, 36) met delers**

1. `D24 = {1, 2, 3, 4, 6, 8, 12, 24}` — Alle delers van 24.
2. `D36 = {1, 2, 3, 4, 6, 9, 12, 18, 36}` — Alle delers van 36.
3. `ggd(24, 36) = 12` — De grootste gemeenschappelijke deler is 12.
4. `kgv(24, 36) = 72` — Het kleinste gemeenschappelijke veelvoud is 72. Controle: veelvouden van 24 zijn 24, 48, 72; van 36 zijn 36, 72. Het eerste gemeenschappelijke veelvoud is 72.

**Dia 6 · equation-solver — Extra: priemfactorisatie van 24 en 36**

1. `24 = 2^3 · 3` — 24 = 8 × 3.
2. `36 = 2^2 · 3^2` — 36 = 4 × 9.
3. `ggd(24, 36) = 2^2 · 3 = 12` — Neem bij elke priemfactor de kleinste exponent.
4. `kgv(24, 36) = 2^3 · 3^2 = 72` — Neem bij elke priemfactor de grootste exponent.

**Dia 7 · equation-solver — Met deling met rest (Euclides)**

1. `36 = 1 · 24 + 12` — Deel 36 door 24: rest 12.
2. `24 = 2 · 12 + 0` — Deel 24 door 12: rest 0.
3. `ggd(24, 36) = 12` — De laatste niet-nulle rest is de ggd.
4. `kgv(24, 36) = (24 · 36) / 12 = 72` — kgv(a, b) = a · b : ggd(a, b): 864 : 12 = 72.

**Dia 8 · steps — Gebruik ggd en kgv bij breuken**

- Vereenvoudigen: 18/24, ggd(18, 24) = 6 → 18 : 6 = 3 en 24 : 6 = 4 → 18/24 = 3/4.
- Gelijknamig maken: 2/3 en 3/4, kgv(3, 4) = 12 → 2/3 = 8/12 en 3/4 = 9/12.

## B1 · Leerlab

Het lab is het rekenlab (`type: 'arithmetic'`). De leerling schrijft eerst de tussenstap op papier en typt daarna het tussenresultaat.

### Opgave 1 · `ggd-24-36`

*Uitdrukking bovenaan:* `36 - 24` (waarde 12).

| Stap | Wat de leerling typt | Juiste waarde | Hint bij fout |
| --- | --- | --- | --- |
| 1. Deling met rest: 36 = 1 × 24 + 12. Typ de rest: 36 − 24. | `36 - 24` | 12 | De rest is 36 − 1 × 24. |
| 2. Nu is 24 = 2 × 12 + 0. Typ de ggd. | `12` | 12 | De laatste niet-nulle rest is de ggd. |

*Uitleg:* 36 − 24 = 12, dus 36 = 1 × 24 + 12; daarna 24 = 2 × 12 + 0. De ggd is 12.

*Typische fouten:* `1` (de leerling denkt aan het quotiënt 1) of `2` (het quotiënt in de tweede deling). De leerling moet de rest typen, niet het quotiënt.

### Opgave 2 · `kgv-6-8`

*Uitdrukking bovenaan:* `(6 * 8) / 2` (waarde 24).

| Stap | Wat de leerling typt | Juiste waarde | Hint bij fout |
| --- | --- | --- | --- |
| 1. Bereken 6 × 8. | `6 * 8` | 48 | Vermenigvuldig beide getallen. |
| 2. Deel door de ggd(6, 8) = 2. Typ het kgv. | `(6 * 8) / 2` | 24 | kgv(a, b) = a × b : ggd(a, b). |

*Uitleg:* 6 × 8 = 48 en 48 : 2 = 24. Veelvouden van 6: 6, 12, 18, 24; van 8: 8, 16, 24. Het kgv is 24.

*Typische fouten:* `48` (de leerling vergeet te delen door de ggd 2 — dan is 48 een gemeenschappelijk veelvoud, maar niet het kleinste); `2` (de leerling typt de ggd in plaats van het kgv).

### Opgave 3 · `vereenvoudig-18-24`

*Uitdrukking bovenaan:* `18 / 24` (waarde 0,75 = 3/4).

| Stap | Wat de leerling typt | Juiste waarde | Hint bij fout |
| --- | --- | --- | --- |
| 1. Vereenvoudig 18/24. Deel de teller door de ggd 6: bereken 18 : 6. | `18 / 6` | 3 | De ggd van 18 en 24 is 6. |
| 2. Deel nu de noemer door 6: bereken 24 : 6. | `24 / 6` | 4 | De noemer is 24. |
| 3. Typ de vereenvoudigde breuk als teller/noemer. | `3/4` | 3/4 | De nieuwe teller is 3 en de nieuwe noemer is 4. |

*Uitleg:* 18 : 6 = 3 en 24 : 6 = 4, dus 18/24 = 3/4.

*Typische fouten:* `3/6` of `18/4` (de leerling deelt maar één van de twee door 6); `6` (de leerling typt de ggd in plaats van de breuk).

### Opgave 4 · `gelijknamig-2-3-en-3-4`

*Uitdrukking bovenaan:* `2 * (12 / 3)` (waarde 8).

| Stap | Wat de leerling typt | Juiste waarde | Hint bij fout |
| --- | --- | --- | --- |
| 1. Maak 2/3 en 3/4 gelijknamig met noemer 12. Bereken eerst de factor voor 2/3: 12 : 3. | `12 / 3` | 4 | Hoeveel keer past 3 in 12? |
| 2. Typ de nieuwe teller van 2/3: bereken 2 × 4. | `2 * (12 / 3)` | 8 | Vermenigvuldig de oude teller 2 met de factor 4. |
| 3. Typ de nieuwe teller van 3/4: bereken 3 × (12 : 4). | `3 * (12 / 4)` | 9 | 12 : 4 = 3 en 3 × 3 = 9. |

*Uitleg:* 12 : 3 = 4, dus 2/3 = 8/12. 12 : 4 = 3, dus 3/4 = 9/12. Nu zijn beide breuken gelijknamig.

*Typische fouten:* `2 * 3 = 6` (de leerling vermenigvuldigt teller en noemer in plaats van de factor toe te passen); `4` als nieuwe teller (de leerling typt de factor in plaats van de teller).

## B2 · Verplichte opdrachten

**1. Delers, ggd en kgv van 18 en 24**  
*Opdracht:* “Bepaal de delers van 18 en van 24. Wat is ggd(18, 24)? Wat is kgv(18, 24)?”

*Uitwerking:* D18 = {1, 2, 3, 6, 9, 18}; D24 = {1, 2, 3, 4, 6, 8, 12, 24}. De grootste gemeenschappelijke deler is 6. Priemfactorisatie: 18 = 2 · 3² en 24 = 2³ · 3, dus kgv = 2³ · 3² = 8 · 9 = 72. Controle: 18 · 24 : 6 = 432 : 6 = 72.  
**Antwoorden:** ggd(18, 24) = 6 en kgv(18, 24) = 72.

**2. Priemfactorisatie van 36 en 48**  
*Opdracht:* “Bepaal ggd(36, 48) en kgv(36, 48) met priemfactorisatie.”

*Uitwerking:* 36 = 2² · 3² en 48 = 2⁴ · 3.  
ggd = 2² · 3 = 4 · 3 = 12 (kleinste exponent per priemfactor).  
kgv = 2⁴ · 3² = 16 · 9 = 144 (grootste exponent per priemfactor). Controle: 36 · 48 : 12 = 1728 : 12 = 144.  
**Antwoorden:** ggd(36, 48) = 12 en kgv(36, 48) = 144.

**3. Breuk vereenvoudigen**  
*Opdracht:* “Vereenvoudig 42/56. Gebruik de ggd.”

*Uitwerking:* 42 = 2 · 3 · 7 en 56 = 2³ · 7, dus ggd(42, 56) = 2 · 7 = 14. 42 : 14 = 3 en 56 : 14 = 4.  
**Antwoord:** 42/56 = 3/4.

**4. Gelijknamig maken**  
*Opdracht:* “Maak 3/5 en 5/6 gelijknamig. Gebruik het kgv van de noemers.”

*Uitwerking:* kgv(5, 6) = 30, want 5 en 6 hebben geen gemeenschappelijke priemfactor (5 · 6 = 30). 3/5 = (3 · 6)/(5 · 6) = 18/30. 5/6 = (5 · 5)/(6 · 5) = 25/30.  
**Antwoord:** 3/5 = 18/30 en 5/6 = 25/30.

**5. Groepen met ballen en hesjes**  
*Opdracht:* “Je hebt 36 ballen en 24 hesjes. Je maakt zo veel mogelijk gelijke groepen, met in elke groep evenveel ballen en hesjes. Hoeveel groepen kun je maximaal maken? Hoeveel ballen en hesjes zitten er in één groep?”

*Uitwerking:* Het aantal groepen moet een deler zijn van 36 en van 24. Het grootste aantal groepen is ggd(36, 24) = 12. Per groep: 36 : 12 = 3 ballen en 24 : 12 = 2 hesjes. Controle: 12 × 3 = 36 en 12 × 2 = 24.  
**Antwoord:** maximaal 12 groepen, met per groep 3 ballen en 2 hesjes.

**6. Foutenanalyse — kgv(4, 6)**  
*Opdracht:* “Een leerling berekent het kgv van 4 en 6 als 4 × 6 = 24. Wat gaat fout? Verbeter met de regel kgv(a, b) = (a × b) : ggd(a, b).”

*Uitwerking:* 24 is wel een gemeenschappelijk veelvoud, maar niet het kleinste: ggd(4, 6) = 2, dus kgv(4, 6) = (4 × 6) : 2 = 24 : 2 = 12. Veelvouden van 4: 4, 8, 12; veelvouden van 6: 6, 12.  
**Antwoord:** het kgv is 12; de leerling vergat te delen door de ggd 2.

## B2 · Sneller klaar?

*Opdracht:* “Een klok luidt elke 15 minuten, een tweede klok elke 25 minuten. Ze luiden nu samen. Na hoeveel minuten luiden ze opnieuw samen? Na hoeveel minuten luiden ze voor de derde keer samen (zonder het moment nu)?”

*Uitwerking:* Het opnieuw samenvallen gebeurt na een gemeenschappelijk veelvoud van 15 en 25. kgv(15, 25): 15 = 3 · 5 en 25 = 5², dus kgv = 3 · 5² = 75 minuten. Veelvouden van 15: 15, 30, 45, 60, 75, 90, …; van 25: 25, 50, 75, 100, … Het eerste gemeenschappelijke is 75.  
De volgende keren samen (zonder nu): 1e keer 75 min, 2e keer 150 min, 3e keer 225 min = 3 uur 45 minuten.  
**Antwoord:** opnieuw samen na 75 minuten; voor de derde keer na 225 minuten (3 u 45 min).

## C1 · Exitticket

*Opdracht:* “Wat is de grootste gemene deler van 45 en 60?”

*Berekening:* 45 = 3² · 5 en 60 = 2² · 3 · 5. De gemeenschappelijke priemfactoren zijn 3 (exponent 1) en 5 (exponent 1), dus ggd(45, 60) = 3 · 5 = 15. Controle: 45 : 15 = 3 en 60 : 15 = 4.  
**Juiste antwoord: 15 (derde keuze, `answerIndex: 2`).**

| Keuze | Waardoor de leerling dit zou kiezen |
| --- | --- |
| 5 | De leerling vindt 5 als gemeenschappelijke deler (45 : 5 = 9 en 60 : 5 = 12) maar stopt te vroeg: 5 is niet de grootste. |
| 3 | De leerling vindt 3 als gemeenschappelijke deler (45 : 3 = 15 en 60 : 3 = 20) maar vergeet de factor 5: 3 · 5 = 15. |
| **15** | **Juist:** 45 = 15 · 3 en 60 = 15 · 4, en 3 en 4 hebben geen gemeenschappelijke deler groter dan 1. |
| 180 | De leerling berekent het kgv: 45 · 60 : 15 = 2700 : 15 = 180. Hij verwart de ggd met het kgv. |

*Korte uitleg voor de leerkracht:* een gemeenschappelijke deler is nog niet de grootste gemene deler. Controleer door de twee quotiënten (3 en 4) nog eens door delers te delen: ze hebben geen gemeenschappelijke deler groter dan 1.

## C2 · Doelen

| “Ik kan …”-doel | Bewijs uit B of C |
| --- | --- |
| Ik kan een deling met rest schrijven als deeltal = quotiënt × deler + rest. | B1 opgave 1: 36 = 1 × 24 + 12 en 24 = 2 × 12 + 0. A2 dia 4 en dia 7 (Euclides). B2 1–2: ggd bepalen via delers en priemfactoren. |
| Ik kan de ggd en het kgv van twee natuurlijke getallen bepalen met delers, veelvouden of priemfactorisatie. | B1 opgaven 1–2 (ggd(24, 36) = 12, kgv(6, 8) = 24). B2 opdrachten 1–2 (ggd/kgv van 18 en 24; 36 en 48) en opdracht 6 (foutenanalyse kgv(4, 6)). C1: ggd(45, 60) = 15. |
| Ik kan de ggd en het kgv gebruiken om breuken te vereenvoudigen en gelijknamig te maken. | B1 opgave 3 (18/24 = 3/4) en opgave 4 (2/3 en 3/4 met noemer 12: 8/12 en 9/12). B2 opdracht 3 (42/56 = 3/4) en opdracht 4 (3/5 en 5/6 → 18/30 en 25/30). Extra: klokken met kgv 75. |
