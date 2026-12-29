# Driehoeken en vierhoeken classificeren

Leerplandoel: LPD 19 · Driehoeken en vierhoeken classificeren (I-Wis-a, Wiskunde 1ste graad A-stroom, verplicht doel I-Wis-a:19) — geldt voor alle leerlingen van de 1e graad A-stroom. Officiële doeltekst: “De leerlingen classificeren driehoeken en vierhoeken.”

- **Les-id:** `driehoeken-en-vierhoeken-classificeren`
- **Route:** `/stem/lessen/driehoeken-en-vierhoeken-classificeren/`
- **Lesdata:** `src/lessons/driehoeken-en-vierhoeken-classificeren.js`
- **Bordtitel:** *Hoe classificeer je driehoeken en vierhoeken?*
- **Tijdsindicatie:** A 15 min · B 30 min · C 5 min
- **Labtype:** `geometry` (4 opgaven: 3 keuzeopgaven, 1 tekstopgave)
- **Materiaal:** alle voorbeelden, opdrachten en figuren zijn eigen materiaal.

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen:** schrift en potlood.
- **Eventueel voor de opdrachten in het schrift:** een meetlat, een geodriehoek en een passer om figuren te schetsen of even lange zijden en rechte hoeken aan te duiden.
- **Niet nodig:** rekenmachine, handboek of leerlingentoestellen.

## A1 · Voorkennis

### Vraag 1 (`soorten-driehoeken`)

**Vraag:** Welke soorten driehoeken ken je volgens de lengtes van hun zijden? Welke volgens hun hoeken?

**Modelantwoord:** Naar de zijden: gelijkzijdig (drie even lange zijden), gelijkbenig (twee even lange zijden) en ongelijkbenig (drie verschillende zijden). Naar de hoeken: scherphoekig (alle hoeken kleiner dan 90°), rechthoekig (één rechte hoek van 90°) en stomphoekig (één stompe hoek groter dan 90°).

**Toelichting:** elke driehoek krijgt dus twee namen: één naar de zijden en één naar de hoeken, bijvoorbeeld “gelijkbenig en scherphoekig”. De som van de hoeken is altijd 180°, daarom kan een driehoek hoogstens één rechte of één stompe hoek hebben.

### Vraag 2 (`vierkant-rechthoek`)

**Vraag:** Wat weet je over de zijden, de hoeken en de diagonalen van een vierkant? En van een rechthoek?

**Modelantwoord:** Een vierkant heeft vier even lange zijden en vier rechte hoeken. Zijn diagonalen zijn even lang, staan loodrecht op elkaar en snijden elkaar in het midden. Een rechthoek heeft vier rechte hoeken en overstaande zijden die even lang en evenwijdig zijn. Zijn diagonalen zijn even lang en snijden elkaar in het midden; ze staan niet loodrecht op elkaar (behalve bij een vierkant).

**Toelichting:** een vierkant is dus een bijzondere rechthoek (met vier even lange zijden) én een bijzondere ruit (met vier rechte hoeken).

## A2 · Presentatie

De presentatie telt 7 dia’s, in deze volgorde:

1. **Titel — Driehoeken en vierhoeken classificeren.** Onderschrift: “Kijk naar zijden, hoeken en diagonalen en geef de juiste naam.”
2. **Denkvraag (predict) — Welke soort driehoek?**
   - Vraag: “Een driehoek heeft zijden 6 cm, 6 cm en 4 cm. Hoe heet hij volgens zijn zijden? En volgens zijn hoeken?”
   - Onthulling: “Gelijkbenig, want twee zijden zijn even lang (6 cm). Hij is scherphoekig: de grootste zijde is 6 cm en 6² + 4² = 36 + 16 = 52 is groter dan 6² = 36, dus de grootste hoek is kleiner dan 90°.”
   - Volledige uitwerking: twee even lange zijden (6 cm en 6 cm) → **gelijkbenig**. Voor de hoeken: de grootste zijde is 6 cm; 6² = 36 en 6² + 4² = 36 + 16 = 52. Omdat 52 > 36 (dat wil zeggen: c² < a² + b²), is de grootste hoek kleiner dan 90°. Alle drie de hoeken zijn dus scherp → **scherphoekig**.
3. **Definitie (definition) — Soorten driehoeken.**
   - Term: Classificatie van driehoeken.
   - Uitleg: “Je classificeert een driehoek op twee manieren: naar zijn zijden en naar zijn hoeken.”
   - Voorwaarden:
     - Naar de zijden: gelijkzijdig (3 even lange zijden), gelijkbenig (2 even lange zijden), ongelijkbenig (3 verschillende zijden).
     - Naar de hoeken: scherphoekig (alle hoeken kleiner dan 90°), rechthoekig (één hoek van 90°), stomphoekig (één hoek groter dan 90°).
     - De som van de hoeken van een driehoek is 180°. Daarom kan een driehoek hoogstens één rechte of stompe hoek hebben.
   - Voorbeelden:
     - `3 cm, 4 cm, 5 cm` — ongelijkbenig en rechthoekig (3² + 4² = 5²: 9 + 16 = 25).
     - `5 cm, 5 cm, 5 cm` — gelijkzijdig en scherphoekig (60°, 60°, 60°: 180° : 3 = 60°).
4. **Eigenschappen (properties) — Vierhoeken vergelijken.**
   - **Vierkant:** 4 even lange zijden, 4 rechte hoeken, 4 symmetrieassen; diagonalen even lang en loodrecht.
   - **Rechthoek:** overstaande zijden even lang en evenwijdig, 4 rechte hoeken; diagonalen even lang.
   - **Ruit:** 4 even lange zijden, overstaande hoeken even groot; diagonalen staan loodrecht.
   - **Parallellogram:** overstaande zijden even lang en evenwijdig; diagonalen snijden elkaar in het midden.
   - **Trapezium:** precies één paar evenwijdige zijden (in deze les).
   - **Vlieger:** twee paar aanliggende even lange zijden; één symmetrieas.
5. **Uitgewerkt voorbeeld: zijden 3 cm, 4 cm, 5 cm (equation-solver).**
   1. `3² + 4² = 9 + 16 = 25` — kwadrateer de twee kortere zijden en tel op.
   2. `5² = 25` — kwadrateer de langste zijde.
   3. `3² + 4² = 5²` — volgens Pythagoras is de hoek tegenover de zijde van 5 cm een rechte hoek: rechthoekig.
   4. `3 ≠ 4 en 4 ≠ 5` — alle zijden verschillen: de driehoek is ongelijkbenig.
6. **Stappen (steps) — Zo classificeer je een vierhoek.**
   1. Vergelijk de vier zijden: zijn ze alle vier even lang? Dan is de vierhoek een vierkant of een ruit.
   2. Controleer de hoeken: vier rechte hoeken? Dan is het een vierkant (als alle zijden gelijk zijn) of een rechthoek.
   3. Kijk naar evenwijdigheid: twee paar overstaande evenwijdige zijden? Dan is het een parallellogram (met rechte hoeken: rechthoek of vierkant).
   4. Precies één paar evenwijdige zijden? Dan is het een trapezium.
   5. Twee paar aanliggende even lange zijden, maar niet alle vier even lang? Dan is het een vlieger.
7. **Samenvatting (summary) — Onthoud.**
   - Driehoek naar zijden: gelijkzijdig, gelijkbenig, ongelijkbenig.
   - Driehoek naar hoeken: scherphoekig, rechthoekig, stomphoekig.
   - Grootste zijde c: c² = a² + b² → rechthoekig; c² > a² + b² → stomphoekig; c² < a² + b² → scherphoekig.
   - Vierhoeken herken je aan zijden, hoeken, diagonalen en symmetrie.
   - **Kernboodschap:** “Een vierkant is een bijzondere rechthoek én een bijzondere ruit.”

## B1 · Leerlab

Het lab is van het type `geometry` (`GeometryLab.vue` met `GeometryFigure.vue`). Er zijn vier opgaven, één per scherm: bovenaan staat `Opgave 1 van 4` tot en met `Opgave 4 van 4`. Bij een keuzevraag kiest de leerling een antwoordknop (genummerd 1–4) en drukt hij op **Controleer**. Bij de tekstopgave typt hij de naam in het veld **Jouw antwoord**; de controle maakt geen onderscheid tussen hoofdletters en kleine letters, en extra spaties tellen niet. Na een fout antwoord verschijnt de hint; na een juist antwoord volgt de uitleg en **Volgende** (bij de laatste opgave **Opnieuw**).

### 1. `driehoek-5-5-6` (keuze)

- **Opgave:** Welke soort driehoek is ABC op basis van de zijden?
- **Figuur:** driehoek ABC met A(2; 1), B(8; 1) en C(5; 5); AB heeft het label `6 cm`, BC en CA hebben elk het label `5 cm` en zijn gemarkeerd met één streepje.
- **Keuzes:**
  1. Gelijkzijdige driehoek
  2. Gelijkbenige driehoek
  3. Ongelijkbenige driehoek
  4. Rechthoekige driehoek
- **Juist antwoord:** **keuze 2** — Gelijkbenige driehoek.
- **Redenering:** AB = 6 cm, BC = 5 cm en CA = 5 cm. Twee zijden zijn even lang (5 cm), de derde is verschillend: de driehoek is gelijkbenig. Hij is niet gelijkzijdig (6 ≠ 5) en niet ongelijkbenig (er zijn twee gelijke zijden).
- **Uitleg na goed antwoord:** “AB = 6 cm, BC = 5 cm en CA = 5 cm. Twee zijden zijn even lang, de derde is verschillend: ABC is een gelijkbenige driehoek.”
- **Hint bij fout:** “Kijk naar de lengtes van de drie zijden.”
- **Typische fout:** **keuze 3** (denkt dat de met streepjes aangeduide zijden verschillend zijn of ziet de twee gelijke zijden over het hoofd); **keuze 4** (verwart de classificatie naar zijden met de classificatie naar hoeken: een rechte hoek is hier niet gegeven en klopt ook niet, want 5² + 5² = 50 ≠ 6² = 36); **keuze 1** (ziet de streepjes maar denkt dat alle drie de zijden gelijk zijn).

### 2. `driehoek-3-4-5` (keuze)

- **Opgave:** Welke soort driehoek is ABC?
- **Figuur:** driehoek ABC met A(2; 1), B(8; 1) en C(8; 5,5); AB heeft het label `4 cm`, BC het label `3 cm` en CA het label `5 cm`. Bij hoek B staat een vierkantje voor de rechte hoek.
- **Keuzes:**
  1. Scherphoekige driehoek
  2. Rechthoekige driehoek
  3. Stomphoekige driehoek
  4. Gelijkzijdige driehoek
- **Juist antwoord:** **keuze 2** — Rechthoekige driehoek.
- **Redenering:** het vierkantje bij hoek B betekent dat hoek B = 90°: de driehoek is rechthoekig. Controle met Pythagoras: AB² + BC² = 4² + 3² = 16 + 9 = 25 en CA² = 5² = 25, dus 3² + 4² = 5². Opmerking: naar de zijden is deze driehoek ongelijkbenig (3, 4 en 5 zijn allemaal verschillend).
- **Uitleg na goed antwoord:** “Hoek B is 90°: ABC is een rechthoekige driehoek. De zijden kloppen: 3² + 4² = 9 + 16 = 25 = 5².”
- **Hint bij fout:** “Kijk naar het vierkantje bij hoek B.”
- **Typische fout:** **keuze 1** (ziet het vierkantje bij B over het hoofd en beoordeelt de figuur alleen ‘op het zicht’); **keuze 3** (denkt dat de zijde van 5 cm tegenover een stompe hoek ligt, maar 5² = 25 is precies gelijk aan 4² + 3² = 25, dus de hoek is precies 90°); **keuze 4** (denkt dat de zijden gelijk zijn, maar 3, 4 en 5 verschillen).

### 3. `vierkant` (tekst)

- **Opgave:** Welke vierhoek is ABCD? Typ de naam.
- **Figuur:** vierhoek ABCD met A(2; 1), B(7; 1), C(7; 6) en D(2; 6); alle vier de zijden hebben het label `5 cm`, bij alle vier de hoekpunten staat een vierkantje voor de rechte hoek en alle zijden zijn gemarkeerd als even lang.
- **Wat de leerling typt:** `vierkant` (ook `Vierkant`, `VIERKANT`, `een vierkant`, met eventueel extra spaties: de controle negeert hoofdletters en overbodige spaties). `vierkant.` met een punt of `vierhoek` wordt niet aanvaard.
- **Juist antwoord:** **vierkant**.
- **Redenering:** ABCD heeft vier even lange zijden (5 cm) en vier rechte hoeken (90°): dat zijn precies de eigenschappen van een vierkant.
- **Uitleg na goed antwoord:** “ABCD heeft vier even lange zijden (5 cm) en vier rechte hoeken (90°): ABCD is een vierkant.”
- **Hint bij fout:** “Alle vier de zijden zijn even lang en alle hoeken zijn 90°.”
- **Typische fout:** `ruit` (denkt alleen aan vier even lange zijden en vergeet dat een ruit niet per se rechte hoeken heeft; hier zijn er wel vier rechte hoeken); `rechthoek` (denkt alleen aan vier rechte hoeken en vergeet dat alle zijden even lang zijn); `vierhoek` (te algemeen: de figuur heeft vier zijden, maar de vraag vraagt de specifieke naam).

### 4. `parallellogram` (keuze)

- **Opgave:** Welke vierhoek is ABCD? De overstaande zijden zijn evenwijdig.
- **Figuur:** vierhoek ABCD met A(2; 1), B(8; 1), C(7; 5) en D(1; 5); AB en CD hebben het label `6 cm`, BC en AD het label `4 cm`. Pijltjes tonen dat AB evenwijdig is met CD en BC evenwijdig met AD.
- **Keuzes:**
  1. Rechthoek
  2. Ruit
  3. Parallellogram
  4. Trapezium
- **Juist antwoord:** **keuze 3** — Parallellogram.
- **Redenering:** twee paren overstaande zijden zijn evenwijdig en even lang (AB ∥ CD met 6 cm, BC ∥ AD met 4 cm). De aanliggende zijden zijn niet even lang (6 cm en 4 cm) en er zijn geen rechte hoeken: dus geen rechthoek, geen ruit en geen vierkant. Er zijn twee paren evenwijdige zijden, niet precies één: dus geen trapezium. De figuur is een parallellogram.
- **Uitleg na goed antwoord:** “AB ∥ CD en BC ∥ AD, en de overstaande zijden zijn even lang (6 cm en 4 cm). Er zijn geen rechte hoeken. ABCD is een parallellogram.”
- **Hint bij fout:** “Beide paren overstaande zijden zijn evenwijdig en de zijden zijn niet allemaal even lang.”
- **Typische fout:** **keuze 1** (denkt dat evenwijdige overstaande zijden automatisch rechte hoeken geven; de zijden BC en AD lopen schuin, dus er zijn geen rechte hoeken); **keuze 2** (denkt dat gelijke overstaande zijden betekenen dat alle vier de zijden gelijk zijn; 6 cm ≠ 4 cm); **keuze 4** (denkt dat evenwijdige zijden een trapezium maken, maar in deze les heeft een trapezium precies één paar evenwijdige zijden, terwijl hier beide paren evenwijdig zijn).

## B2 · Verplichte opdrachten

1. **Classificeer een driehoek met zijden 5 cm, 12 cm en 13 cm naar zijden en naar hoeken. Controleer met 5² + 12² = 13².**
   - **Naar de zijden:** 5 cm, 12 cm en 13 cm zijn drie verschillende lengtes → **ongelijkbenig**.
   - **Naar de hoeken:** 5² + 12² = 25 + 144 = 169 en 13² = 169. Omdat 5² + 12² = 13², is de hoek tegenover de zijde van 13 cm een rechte hoek → **rechthoekig**.
   - **Antwoord:** een ongelijkbenige rechthoekige driehoek.
   - Controle: 5 + 12 = 17 > 13, dus de drie zijden vormen inderdaad een driehoek.

2. **Een driehoek heeft drie zijden van 7 cm. Welke hoeken heeft hij? Leg uit.**
   - Drie even lange zijden → de driehoek is **gelijkzijdig**.
   - In een gelijkzijdige driehoek zijn de drie hoeken even groot. De som van de hoeken is 180°, dus elke hoek is 180° : 3 = **60°**.
   - Controle met de eigenschap voor de grootste zijde: 7² = 49 en 7² + 7² = 49 + 49 = 98 > 49 → de grootste hoek is kleiner dan 90° → **scherphoekig**.
   - **Antwoord:** drie hoeken van 60° (de driehoek is gelijkzijdig en scherphoekig).

3. **Een vierhoek heeft vier even lange zijden van 6 cm, maar geen rechte hoeken. Welke vierhoek is het? Waarom is het geen vierkant?**
   - Vier even lange zijden → **ruit**.
   - Een **vierkant** is een bijzondere ruit met vier rechte hoeken. Deze vierhoek heeft geen rechte hoeken, dus hij is geen vierkant.
   - Voorbeeld: een ruit van twee gelijkzijdige driehoeken met zijde 6 cm langs één zijde samengelegd; de hoeken zijn 60° en 120° (samen 2 × 60° + 2 × 120° = 360°). De diagonalen staan loodrecht op elkaar, maar zijn niet even lang (6 cm en 6√3 cm ≈ 10,4 cm), terwijl ze bij een vierkant even lang zijn.
   - **Antwoord:** een ruit; het is geen vierkant omdat de hoeken geen 90° zijn.

4. **Een vierhoek heeft precies één paar evenwijdige zijden. Hoe heet die vierhoek?**
   - **Trapezium.**
   - Toelichting: in deze les is een trapezium een vierhoek met precies één paar evenwijdige zijden (de andere twee zijden zijn niet evenwijdig).

5. **Een vlieger heeft de vorm van een vierhoek met AB = AD = 5 cm en BC = CD = 7 cm. Welke vierhoek is het? Hoeveel symmetrieassen heeft hij?**
   - Twee paar aanliggende even lange zijden → **vlieger**.
   - **Symmetrieassen:** **1**, namelijk de rechte AC. Immers AB = AD = 5 cm en BC = CD = 7 cm, dus A en C liggen beide op de middelloodlijn van BD: de rechte AC is de symmetrieas. Bij spiegeling over AC vallen AB en AD op elkaar (beide 5 cm) en BC en CD op elkaar (beide 7 cm).
   - De andere diagonaal BD is geen symmetrieas, want AB = 5 cm en BC = 7 cm zijn niet even lang: bij spiegeling over BD zou AB op BC moeten vallen.
   - **Antwoord:** een vlieger met 1 symmetrieas (AC).

6. **Een leerling zegt: elke ruit is een vierkant. Klopt dat? Geef een tegenvoorbeeld.**
   - **Nee.** Elke ruit heeft vier even lange zijden, maar een ruit hoeft geen rechte hoeken te hebben. Om een vierkant te zijn, moeten bovendien alle vier de hoeken 90° zijn.
   - **Tegenvoorbeeld:** een ruit met vier zijden van 6 cm en hoeken van 60° en 120° (twee gelijkzijdige driehoeken met zijde 6 cm langs één zijde samengelegd). Dit is een ruit (vier even lange zijden), maar geen vierkant (geen rechte hoeken).
   - Omgekeerd klopt het wel: elk vierkant is een ruit, want een vierkant heeft vier even lange zijden.
   - **Antwoord:** de uitspraak is onjuist; een ruit met hoeken van 60° en 120° is een tegenvoorbeeld.

**Criteria voor open werk (B2):**

- De leerling geeft bij elke driehoek twee classificaties: één naar de zijden en één naar de hoeken.
- Bij de controle met de stelling van Pythagoras staat de berekening volledig: a² + b² berekenen, c² berekenen en vergelijken (=, > of <).
- Bij vierhoeken noemt de leerling de eigenschappen (zijden, hoeken, evenwijdigheid, diagonalen, symmetrie) waarmee hij de naam kiest of uitsluit.
- Bij een tegenvoorbeeld beschrijft de leerling een concrete figuur en zegt hij waarom die aan de definitie voldoet maar niet aan de uitspraak.

## B2 · Sneller klaar?

**Opdracht:** Bij een vierhoek zijn de diagonalen even lang en snijden ze elkaar in het midden. De zijden zijn niet allemaal even lang. Welke vierhoek is het? Leg uit.

**Uitwerking:**

- Omdat de diagonalen elkaar in het midden snijden, is de vierhoek een parallellogram: overstaande zijden zijn evenwijdig en even lang.
- Bij een parallellogram met even lange diagonalen zijn de vier hoeken rechte hoeken: het is een **rechthoek**. (In een rechthoek met lengte l en breedte b is elke diagonaal d met d² = l² + b², dus beide diagonalen zijn even lang; ze snijden elkaar ook in het midden.)
- De zijden zijn niet allemaal even lang, dus het is geen vierkant (een vierkant is de bijzondere rechthoek met vier even lange zijden).
- **Antwoord:** een rechthoek (niet-vierkant).

## C1 · Exitticket

**Vraag:** Een driehoek heeft zijden 4 cm, 6 cm en 8 cm. Welke uitspraak is juist?

**Berekening:**

- **Naar de zijden:** 4 cm, 6 cm en 8 cm zijn drie verschillende lengtes → **ongelijkbenig**.
- **Naar de hoeken:** de grootste zijde is 8 cm. Dan is 8² = 64 en 4² + 6² = 16 + 36 = 52. Omdat 64 > 52, dus c² > a² + b², is de hoek tegenover de zijde van 8 cm **stomp** (groter dan 90°) → **stomphoekig**.
- Controle: 4 + 6 = 10 > 8, de drie zijden vormen een geldige driehoek. De stompe hoek meet ongeveer 104,5°.

**Juiste antwoord:** **Keuze 3** — Ongelijkbenige en stomphoekige driehoek.

| Keuze | Antwoord | Duiding van de fout |
| :---: | --- | --- |
| 1 | Ongelijkbenige en scherphoekige driehoek | **Fout in de hoeken:** voor scherphoekig moet gelden dat c² < a² + b², maar 64 < 52 is onwaar. De leerling vergelijkt waarschijnlijk alleen de zijden of denkt dat een driehoek zonder rechte hoek automatisch scherphoekig is. |
| 2 | Ongelijkbenige en rechthoekige driehoek | **Fout in de hoeken:** voor rechthoekig moet gelden dat c² = a² + b², maar 64 ≠ 52. Misschien verwart de leerling de zijden met een Pythagoreïsch drietal zoals 3-4-5 of 6-8-10. |
| 3 | **Ongelijkbenige en stomphoekige driehoek** | **Juist:** drie verschillende zijden → ongelijkbenig; 8² = 64 > 4² + 6² = 52 → de hoek tegenover de zijde van 8 cm is stomp → stomphoekig. |
| 4 | Gelijkbenige en stomphoekige driehoek | **Fout in de zijden:** de drie zijden 4 cm, 6 cm en 8 cm zijn allemaal verschillend; geen twee zijden zijn even lang, dus de driehoek is niet gelijkbenig. Het hoekdeel (stomphoekig) is wel juist. |

## C2 · Doelen

- **Ik kan driehoeken classificeren naar hun zijden: gelijkzijdig, gelijkbenig of ongelijkbenig.**
  - Bewijs: A1 vraag 1; B1 opgave 1 (6 cm, 5 cm, 5 cm → gelijkbenig); B1 opgave 2 (3 cm, 4 cm, 5 cm → ongelijkbenig); B2 opgave 1 (5 cm, 12 cm, 13 cm → ongelijkbenig); B2 opgave 2 (7 cm, 7 cm, 7 cm → gelijkzijdig); C1 (4 cm, 6 cm, 8 cm → ongelijkbenig).
- **Ik kan driehoeken classificeren naar hun hoeken: scherp-, recht- of stomphoekig.**
  - Bewijs: A2 denkvraag (6 cm, 6 cm, 4 cm → scherphoekig: 6² + 4² = 52 > 6² = 36); A2 uitgewerkt voorbeeld (3 cm, 4 cm, 5 cm → rechthoekig); B1 opgave 2 (3² + 4² = 5² en rechte hoek bij B → rechthoekig); B2 opgave 1 (5² + 12² = 13² → rechthoekig); B2 opgave 2 (60°, 60°, 60° → scherphoekig); C1 (4² + 6² = 52 < 8² = 64 → stomphoekig).
- **Ik kan vierhoeken herkennen aan hun zijden, hoeken en diagonalen.**
  - Bewijs: A1 vraag 2 (vierkant en rechthoek); B1 opgave 3 (vierkant: 4 even lange zijden en 4 rechte hoeken); B1 opgave 4 (parallellogram: 2 paren evenwijdige en even lange zijden, geen rechte hoeken); B2 opgave 3 (ruit zonder rechte hoeken ≠ vierkant); B2 opgave 4 (trapezium); B2 opgave 5 (vlieger met 1 symmetrieas); B2 opgave 6 (ruit is niet altijd een vierkant); B2 Sneller klaar (rechthoek uit even lange diagonalen die elkaar middendoor snijden, niet alle zijden even lang).
