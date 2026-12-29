# Algoritme ontwerpen en debuggen

Leerplandoel: LPD 37 · Algoritme ontwerpen en debuggen
Geldt voor: 1e graad A-stroom (`I-Wis-a:37`, zie `src/data/leerplandoelen.js`).

- **Bordtitel:** Hoe ontwerp en verbeter je een algoritme dat een probleem stap voor stap oplost?
- **Lesdata:** `src/lessons/algoritme-ontwerpen-en-debuggen.js`
- **Route na integratie:** `/stem/lessen/algoritme-ontwerpen-en-debuggen/`
- **Tijd:** A 15 min · B 30 min · C 5 min
- **Opmerking bij het leerplan:** het leerplan vermeldt dat dit doel ook via Techniek (I-Tec-a LPD 13) kan worden gerealiseerd. Deze les doet dat langs de wiskunde: decompositie, patroonherkenning, abstractie en algoritme ontwerpen en debuggen.

## Benodigde middelen

- **Projectie:** een computer met browser en beamer of groot scherm voor het ABC-bord.
- **Voor de leerlingen:** schrift en schrijfgerei. Eigen toestellen zijn niet nodig.
- **Niet nodig:** rekenmachine, handboek of programmeeromgeving. Pseudocode wordt in gewone taal met opdrachten, voorwaarden en herhalingen geschreven.
- Het lab werkt met klikken, slepen via de knoppen *omhoog*/*omlaag* en tekstinvoer op het bord.

## A1 · Voorkennis

**1. Wat is de grootste gemeenschappelijke deler (ggd) van 12 en 18? En van 15 en 28? Leg uit hoe je die bepaalt.**

*Modelantwoord:* ggd(12, 18) = 6: de gemeenschappelijke delers van 12 en 18 zijn 1, 2, 3 en 6; 6 is de grootste. ggd(15, 28) = 1: 15 = 3 · 5 en 28 = 2² · 7 hebben geen gemeenschappelijke priemfactor, dus de grootste gemeenschappelijke deler is 1.

**2. Je hebt de getallen 7, 3, 9 en 4. Wat is de mediaan? Leg uit hoe je die bepaalt.**

*Modelantwoord:* Eerst sorteren: 3, 4, 7, 9. Er zijn vier (een even aantal) getallen, dus neem het gemiddelde van de twee middelste: (4 + 7) / 2 = 5,5. De mediaan is 5,5.

## A2 · Presentatie

De presentatie bevat zeven dia’s:

1. **Algoritme ontwerpen en debuggen** (`title`) — van probleem naar stappen, en van stappen naar een algoritme dat je kan controleren en verbeteren.
2. **Wat doet dit algoritme?** (`predict`) — herhaal zolang a ≠ b: als a > b, vervang a door a − b; anders vervang b door b − a. Voor a = 18 en b = 12: (18, 12) → (6, 12) → (6, 6), dus de uitkomst is 6 = ggd(18, 12).
3. **Vier denkstappen (computationeel denken)** (`steps`):
   - Decompositie: het probleem opdelen. De mediaan bepalen = sorteren, tellen en het middelste getal of paar nemen.
   - Patroonherkenning: wat terugkeert. Bij 1/7 herhaalt de rest zich na 6 stappen; bij de ggd herhaalt het aftrekken zich.
   - Abstractie: details weglaten die niet tellen. Euclides werkt voor elke positieve a en b, niet alleen voor 18 en 12.
   - Algoritme: de stappen ondubbelzinnig opschrijven in pseudocode (`a ← a − b`, zolang …, als … dan …) of als stroomdiagram (ruit voor een voorwaarde, pijlen voor de volgorde).
4. **Euclides: doorloop de stappen voor (18, 12)** (`equation-solver`, 4 stappen):
   - `\((a,b)=(18,12)\)`: a ≠ b en a > b, dus a wordt 18 − 12 = 6.
   - `\((a,b)=(6,12)\)`: a ≠ b en a < b, dus b wordt 12 − 6 = 6.
   - `\((a,b)=(6,6)\)`: a = b, het algoritme stopt.
   - `\(\operatorname{ggd}(18,12)=6\)`: de gemeenschappelijke waarde is de ggd.
5. **De mediaan van een lijst: stappenplan** (`steps`): sorteert de getallen; telt n; bij oneven n neem je positie (n + 1) / 2; bij even n het gemiddelde van posities n / 2 en n / 2 + 1; voorbeeld 7, 3, 9, 4 → 3, 4, 7, 9; n = 4 → (4 + 7) / 2 = 5,5.
6. **Debuggen: wat doet dit algoritme met [4, 9, 3]?** (`steps`): grootste ← lijst[1] = 4; x = 4: 4 < 4 is onwaar; x = 9: 9 < 4 is onwaar; x = 3: 3 < 4 is waar, dus grootste wordt 3. Resultaat 3 in plaats van 9: de vergelijking moet x > grootste zijn.
7. **Zo debug je een algoritme** (`steps`): kies een concrete invoer en traceer elke stap met echte waarden; schrijf tussenwaarden op; vergelijk met de verwachte uitkomst; zoek de eerste foute stap en verbeter de voorwaarde, volgorde of opdracht; test opnieuw, ook met een randgeval (gelijke getallen of 0).

## B1 · Leerlab

Het lab **Orden en debug** is van het type `logic` en heeft vijf opgaven.

**1. Orden de stappen van het algoritme van Euclides om de ggd van twee positieve gehele getallen te vinden.** (`order`)
- Juiste volgorde:
  1. Kies twee positieve gehele getallen a en b.
  2. Herhaal zolang a ≠ b: als a > b, vervang dan a door a − b; anders vervang b door b − a.
  3. Geef a terug: als a = b, is a de grootste gemeenschappelijke deler.
- Het lab toont de stappen geschud (de laatste stap staat vooraan); de leerling klikt *omhoog*/*omlaag* en controleert daarna.
- Typische fout: de laatste stap (teruggeven) meteen vooraan laten staan. Je moet eerst de twee getallen kennen en aftrekken tot ze gelijk zijn; pas daarna geef je de ggd terug.

**2. Orden de stappen om de mediaan van een lijst getallen te bepalen.** (`order`)
- Juiste volgorde:
  1. Sorteer de getallen van klein naar groot.
  2. Tel het aantal getallen n.
  3. Als n oneven is, neem het getal op positie (n + 1) / 2.
  4. Als n even is, bereken het gemiddelde van de getallen op posities n / 2 en n / 2 + 1.
  5. Geef het resultaat terug: dat is de mediaan.
- Typische fout: de even- en oneven-stap verwisselen of vóór het sorteren nemen. Zonder sortering is het “middelste getal” niet de mediaan.

**3. Wat berekent het algoritme dat het kleinste van twee getallen van het grootste aftrekt tot ze gelijk zijn?** (`statement`)
- Keuzes: *Het kleinste gemene veelvoud*, *De grootste gemene deler*, *De som van de twee getallen*.
- Juiste keuze: **De grootste gemene deler** (index 1).
- Uitleg: bij (18, 12) krijg je (6, 12), dan (6, 6) en stop je met 6 = ggd(18, 12).
- Typische fout: *Het kleinste gemene veelvoud* kiezen omdat je ook met twee getallen en veelvouden/deelbaarheid bezig bent; Euclides berekent echter de ggd, niet het kgv.

**4. Een algoritme zoekt het grootste getal: grootste ← lijst[1]; voor elk getal x: als x < grootste, dan grootste ← x. Wat is fout?** (`statement`)
- Keuzes: *De vergelijking moet x > grootste zijn.*, *Je moet de lijst eerst van groot naar klein sorteren.*, *Niets: het algoritme werkt correct.*
- Juiste keuze: **De vergelijking moet x > grootste zijn.** (index 0).
- Uitleg: met [4, 9, 3] blijft grootste 4 tot x = 3, dan wordt grootste 3. Je krijgt 3 in plaats van 9.
- Typische fout: *Niets: het algoritme werkt correct* kiezen door alleen te kijken naar de lijst [4, 9, 3] in oplopende volgorde van de eerste twee getallen; traceer je de derde stap, dan gaat het mis.

**5. A = de code is juist; B = de deur is vergrendeld. De deur gaat alleen open als de code juist is en de deur niet vergrendeld is. Vul de waarheidstabel in voor “Deur gaat open”.** (`table`)
- Juiste kolom (rijen in volgorde A, B): (waar, waar) → **Onwaar**; (waar, onwaar) → **Waar**; (onwaar, waar) → **Onwaar**; (onwaar, onwaar) → **Onwaar**.
- Uitleg: de voorwaarde is A ∧ ¬B. Alleen bij A waar en B onwaar is de code juist én is de deur niet vergrendeld.
- Typische fout: bij (waar, onwaar) *Onwaar* invullen omdat “onwaar” in de rij staat; B = onwaar betekent hier juist dat de deur *niet* vergrendeld is, wat de opening mogelijk maakt.

## B2 · Verplichte opdrachten

**1. Beschrijf een algoritme in pseudocode dat van drie getallen de grootste waarde teruggeeft. Test het met 7, 12 en 5.**

*Uitwerking:*
```
LEES a, b, c
grootste ← a
ALS b > grootste DAN grootste ← b
ALS c > grootste DAN grootste ← c
GEEF grootste TERUG
```
Test: a = 7, b = 12, c = 5. grootste ← 7; 12 > 7 is waar → grootste ← 12; 5 > 12 is onwaar → grootste blijft 12. Uitkomst: **12**.

**2. Schrijf het algoritme van Euclides in pseudocode en voer het uit voor 48 en 18. Noteer elke tussenstand (a, b).**

*Uitwerking:*
```
LEES a, b (positieve gehele getallen)
ZOLANG a ≠ b:
  ALS a > b DAN a ← a − b
  ANDERS b ← b − a
GEEF a TERUG
```
Trace voor (48, 18):
- (48, 18): 48 > 18 → a = 48 − 18 = 30
- (30, 18): 30 > 18 → a = 30 − 18 = 12
- (12, 18): 12 < 18 → b = 18 − 12 = 6
- (12, 6): 12 > 6 → a = 12 − 6 = 6
- (6, 6): a = b → stop. Uitkomst: **6** = ggd(48, 18).

**3. Bepaal de mediaan van [12, 5, 9, 7, 15, 3] met het stappenplan. Toon de sortering en de berekening.**

*Uitwerking:* Sorteren: 3, 5, 7, 9, 12, 15. Er zijn n = 6 getallen (even). De twee middelste staan op positie 3 en 4: 7 en 9. Mediaan = (7 + 9) / 2 = **8**.

**4. Zoek de fout in dit algoritme om de som van een lijst te berekenen: som ← lijst[1]; voor i = 2 tot n: som ← lijst[i]. Welke stap is fout? Verbeter en test met [3, 5, 2].**

*Uitwerking:* De fout zit in `som ← lijst[i]`: de lopende som wordt telkens overschreven in plaats van opgeteld. Verbetering: `som ← som + lijst[i]`.
- Met de fout: som = 3, dan som = 5, dan som = 2 → uitkomst 2.
- Verbeterd met [3, 5, 2]: som = 3; som = 3 + 5 = 8; som = 8 + 2 = 10. Uitkomst: **10**.

**5. Context: Een slimme thermostaat gebruikt: als temperatuur < 18 °C, dan verwarming AAN; anders verwarming UIT. Wat doet de thermostaat bij 15 °C, 18 °C en 21 °C? Waarom is 18 °C een grensgeval? Beschrijf hoe je dit als stroomdiagram tekent.**

*Uitwerking:*
- Bij 15 °C: 15 < 18 is waar → verwarming **AAN**.
- Bij 18 °C: 18 < 18 is onwaar → verwarming **UIT**. 18 °C is het grensgeval omdat de voorwaarde strikt kleiner dan is; bij precies 18 °C gaat de verwarming uit.
- Bij 21 °C: 21 < 18 is onwaar → verwarming **UIT**.
- Stroomdiagram: begin met “Lees temperatuur”, daarna een ruit met de voorwaarde `temperatuur < 18 °C?`. De tak **ja** gaat naar een rechthoek “verwarming AAN”, de tak **nee** naar “verwarming UIT”. Beide takken eindigen bij “Stop”. De volgorde van de stappen is ondubbelzinnig; een ruit heeft twee uitgangen met ja/nee.

**6. Foutenanalyse: Een leerling schrijft een algoritme om het kleinste getal te vinden: kleinste ← lijst[1]; voor elk getal x in lijst: als x > kleinste, dan kleinste ← x. Wat geeft het algoritme voor [8, 3, 5]? Welke fout maakt de leerling en hoe verbeter je het?**

*Uitwerking:* Trace voor [8, 3, 5]:
- kleinste ← 8; x = 8: 8 > 8 is onwaar; x = 3: 3 > 8 is onwaar; x = 5: 5 > 8 is onwaar.
- Uitkomst: **8**. Dat is niet het kleinste getal (3).
De leerling gebruikt de vergelijking voor het *grootste* getal (`x > kleinste`) in een algoritme voor het *kleinste* getal. Verbetering: `als x < kleinste, dan kleinste ← x`. Met [8, 3, 5] wordt kleinste dan 8 → 3 → 3, dus uitkomst **3**.

## B2 · Sneller klaar?

**Ontwerp een algoritme dat een lijst sorteert door herhaald het kleinste element van het nog niet gesorteerde deel te zoeken en vooraan te zetten (selectiesortering). Schrijf de stappen in pseudocode en voer ze uit op [5, 2, 4].**

*Uitwerking:*
```
LEES lijst met n getallen
VOOR i = 1 TOT n − 1:
  k ← index van het kleinste element in lijst[i .. n]
  VERWISSEL lijst[i] en lijst[k]
GEEF lijst TERUG
```
Trace op [5, 2, 4]:
- i = 1: het kleinste in [5, 2, 4] is 2 (index 2). Verwissel 5 en 2 → [2, 5, 4].
- i = 2: het kleinste in [5, 4] is 4 (index 3). Verwissel 5 en 4 → [2, 4, 5].
- i = 3 valt buiten de lus; de lijst is gesorteerd: **[2, 4, 5]**.

## C1 · Exitticket

**Vraag:** Bekijk het algoritme: a ← 7; b ← 4; zolang a ≠ b: als a > b dan a ← a − b, anders b ← b − a; geef a terug. Wat geeft het algoritme?

**Keuzes:** 1 · 3 · 4 · 7

**Juist antwoord:** **1** (index 0).
- Uitleg: (7, 4) → 7 > 4, dus a = 7 − 4 = 3 → (3, 4) → 3 < 4, dus b = 4 − 3 = 1 → (3, 1) → a = 3 − 1 = 2 → (2, 1) → a = 2 − 1 = 1 → (1, 1). Nu is a = b = 1, dus het algoritme geeft 1. Dat is ggd(7, 4) = 1.

**Waarom de andere opties fout zijn:**
- **Optie 3:** de leerling stopt na de eerste aftrekking 7 − 4 = 3 en vergeet dat de lus doorgaat zolang a ≠ b.
- **Optie 4:** de leerling stopt zodra a kleiner geworden is dan b en geeft b (de oorspronkelijke tweede waarde) terug, zonder de rest van de lus te doorlopen.
- **Optie 7:** de leerling geeft de beginwaarde van a terug zonder de lus uit te voeren.

## C2 · Doelen

| “Ik kan …”-doel | Bewijs uit B of C |
| --- | --- |
| Ik kan een probleem opdelen in kleinere stappen en die als algoritme in pseudocode of als stroomdiagram beschrijven. | B2 opdracht 1 (pseudocode voor het grootste van drie getallen) en opdracht 5 (stroomdiagram van de thermostaat); B2 extra (selectiesortering). |
| Ik kan de stappen van een algoritme in de juiste volgorde zetten en uitleggen wat het algoritme met invoer doet. | B1 opgaven 1 en 2 (Euclides en mediaan ordenen), opgave 3 (wat doet Euclides), opgave 5 (beslisregel als waarheidstabel); C1 (trace voor (7, 4)). |
| Ik kan een fout in een algoritme opsporen door de stappen met een concreet voorbeeld te doorlopen en daarna te verbeteren. | B1 opgave 4 (fout in het maximum-algoritme met [4, 9, 3]); B2 opdracht 4 (som wordt overschreven) en opdracht 6 (minimum-algoritme met [8, 3, 5]). |
