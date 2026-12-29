# Grafen om problemen op te lossen

**Bordtitel:** *Hoe vind je het kortste pad, een Eulerspoor en een minimale opspannende boom in een graaf?*  
**Route:** `/stem/lessen/grafen-om-problemen-op-te-lossen/` · **Lesdata:** `src/lessons/grafen-om-problemen-op-te-lossen.js`  
**Tijd:** A 15 min · B 30 min · C 5 min

Leerplandoel: LPD K3 · Grafen om problemen op te lossen (II-WisS''-d).

Dit doel geldt voor de leerlingen van de 2de graad doorstroomfinaliteit · B+S'' (5 uur) en is een **keuzedeel** van het leerplan Wiskunde II-WisS''-d (versie oktober 2024). Officiële doeltekst: “De leerlingen gebruiken grafen om problemen op te lossen.”

De les gebruikt uitsluitend eigen, fictieve situaties en figuren.

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen:** schrift en schrijfgerei; eventueel een lat om de bogen van de labgraaf over te tekenen.
- **Niet nodig:** rekenmachine, handboek of leerlingentoestellen.

## A1 · Voorkennis

Twee open vragen met elk 40 seconden denktijd. De vragen halen de begrippen buren, graad en het vergelijken van weglengtes op.

**Vraag 1 (`buren-en-graden`)**

*Opdracht:* “In een netwerk zijn de knopen A, B, C en D verbonden door de bogen AB, BC, CD en DA. Wie zijn de buren van A en van C? Welke graad heeft elke knoop?”

*Modelantwoord:* De buren van A zijn B en D (bogen AB en DA). De buren van C zijn B en D (bogen BC en CD). Elke knoop hangt aan precies twee bogen, dus d(A) = d(B) = d(C) = d(D) = 2.

**Vraag 2 (`twee-routes`)**

*Opdracht:* “Je reist van P naar T. Route 1: P → Q → T duurt 5 + 4 = 9 min. Route 2: P → R → S → T duurt 2 + 3 + 3 = 8 min. Welke route is sneller en hoeveel minuten scheelt het? Hoe zou je dat aanpakken als er heel veel routes zijn?”

*Modelantwoord:* Route 2 is sneller: 8 minuten tegenover 9 minuten, dus 1 minuut verschil. Je vergelijkt de som van de gewichten van de routes. Bij veel routes kan je niet alles met de hand proberen: dan gebruik je een algoritme, zoals Dijkstra voor het kortste pad.

## A2 · Presentatie

De presentatie gebruikt de bestaande slidelayouts. Ze legt eerst de terminologie uit, werkt daarna de drie problemen apart uit en sluit af met knoopkleuring.

1. **Titel · “Grafen om problemen op te lossen”** — ondertitel: “Eulerspoor en Eulercircuit, het kortste pad met Dijkstra, de minimale opspannende boom met Kruskal en knoopkleuring.”
2. **Properties · “Belangrijke woorden”**
   - **Wandeling:** een rij knopen en bogen die je kan volgen; knopen en bogen mogen herhaald worden.
   - **Pad:** een wandeling waarin geen enkele knoop herhaald wordt.
   - **Cykel:** een gesloten pad: je start en eindigt in dezelfde knoop en geen andere knoop wordt herhaald.
   - **Eulerspoor:** een wandeling die elke boog van de graaf precies één keer gebruikt, zonder terug te keren naar de start.
   - **Eulercircuit:** een gesloten wandeling die elke boog van de graaf precies één keer gebruikt.
   - Samenvatting: spoor en circuit gaan over bogen; pad en cykel gaan over knopen.
3. **Predict · “De bruggen van Königsberg”**  
   *Vraag:* “In Königsberg zijn vier gebieden door zeven bruggen verbonden. De graden van de vier knopen zijn 5, 3, 3 en 3. Kan je een wandeling maken die elke brug precies één keer oversteekt?”  
   *Onthulling:* Nee. Er zijn vier knopen met een oneven graad. Een Eulerspoor vraagt precies twee knopen met oneven graad en een Eulercircuit vraagt dat alle graden even zijn. Daarom bestaat zo een wandeling niet.
4. **Equation-solver · “Wanneer bestaat er een Eulerspoor of Eulercircuit?”**
   - `\(\text{circuit}: \text{alle graden even}\)` — een Eulercircuit bestaat als alle graden even zijn én de graaf samenhangend is.
   - `\(\text{spoor}: \text{precies 2 oneven graden}\)` — een Eulerspoor bestaat als precies twee knopen oneven graad hebben én de graaf samenhangend is. Het spoor begint en eindigt in die twee knopen.
   - `\(5+3+3+3=14\)` — Königsberg: vier oneven graden, dus geen Eulerspoor en geen Eulercircuit. Controle: de som van de graden is 2 × 7 = 14.
   - `\(2+3+4+3+2=14=2\times 7\)` — labgraaf: zeven bogen en precies twee oneven graden (B en D), dus er bestaat een Eulerspoor.
5. **Steps · “Het kortste pad met Dijkstra”**  
   In de labgraaf (bogen AB 4, AC 2, BC 1, BD 5, CD 3, CE 9, DE 2):
   - Start bij A: d(A) = 0. De bogen vanuit A geven d(C) = 2 en d(B) = 4. De afstand tot D en E is nog oneindig.
   - Kies de knoop met de kleinste afstand die nog niet verwerkt is: C (2). Via C: d(B) = min(4, 2 + 1) = 3, d(D) = 2 + 3 = 5 en d(E) = 2 + 9 = 11.
   - Kies B (3). Via B zou d(D) = 3 + 5 = 8 zijn, maar 5 is kleiner, dus d(D) blijft 5.
   - Kies D (5). Via D: d(E) = min(11, 5 + 2) = 7.
   - Klaar: de kortste afstand van A naar E is 7 km, langs A → C → D → E (2 + 3 + 2 = 7).
6. **Steps · “Een minimale opspannende boom met Kruskal”**
   - Sorteer de bogen van klein naar groot gewicht: BC (1), AC (2), DE (2), CD (3), AB (4), BD (5), CE (9).
   - Kies BC (1): geen cykel. Kies AC (2): A wordt met B en C verbonden, nog geen cykel. Kies DE (2): D en E worden verbonden.
   - Kies CD (3): die verbindt de twee delen zonder een cykel. We hebben nu 4 bogen voor 5 knopen: de boom is klaar.
   - AB (4) zou de cykel A–B–C–A sluiten, BD (5) zou B–C–D–B sluiten en CE (9) zou C–D–E–C sluiten. Die bogen laten we weg.
   - Het totale gewicht is 1 + 2 + 2 + 3 = 8 km. Prim geeft dezelfde minimale opspannende boom, maar start bij één knoop en kiest telkens de goedkoopste boog naar een nieuwe knoop.
7. **Steps · “Knopen kleuren”**
   - Een knoopkleuring geeft elke knoop een kleur zodat twee knopen die door een boog verbonden zijn, altijd verschillende kleuren krijgen.
   - In de labgraaf vormen A, B en C een driehoek: AB, AC en BC zijn alle drie bogen. Drie knopen die elkaar onderling verbinden, vragen minstens 3 kleuren.
   - Drie kleuren volstaan: A en D kleur 1, B en E kleur 2 en C kleur 3. Controle: elke boog verbindt twee verschillende kleuren.
   - Het minimum aantal kleuren is dus 3. Toepassing: vergaderzalen of zenders toewijzen zodat er geen conflicten zijn.
8. **Summary · “Onthoud”**
   - Eulerspoor: elke boog precies één keer, precies twee knopen met oneven graad, samenhangend.
   - Eulercircuit: elke boog precies één keer en terug bij de start; alle graden even en samenhangend.
   - Dijkstra: start bij de begin, kies telkens de knoop met de kleinste afstand en werk de afstanden bij. De kortste route is niet altijd de rechtstreekse boog.
   - Kruskal: sorteer de bogen op gewicht en voeg ze toe zonder cykel tot alle knopen verbonden zijn.
   - Knoopkleuring: verbonden knopen krijgen verschillende kleuren; het minimum aantal kleuren is het minimum dat je nodig hebt.
   - Besluit: kies eerst het juiste model (spoor, kortste pad, opspannende boom of kleuring) en pas daarna de methode toe.

## B1 · Leerlab

Het lab **Onderzoek het gewogen netwerk** gebruikt de gewogen graaf met de steden A, B, C, D en E en de bogen:

| boog | AB | AC | BC | BD | CD | CE | DE |
| --- | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| gewicht (km) | 4 | 2 | 1 | 5 | 3 | 9 | 2 |

De graden zijn: d(A) = 2, d(B) = 3, d(C) = 4, d(D) = 3 en d(E) = 2. De som is 2 + 3 + 4 + 3 + 2 = 14 = 2 × 7 bogen. De graaf is samenhangend. Precies B en D hebben een oneven graad. Een voorbeeld van een Eulerspoor: **B → A → C → E → D → C → B → D** (elke van de zeven bogen precies één keer).

**Opgave 1 (`eulerspoor`) · keuze**  
*Vraag:* “Heeft deze graaf een Eulerspoor of een Eulercircuit?”  
*Juist antwoord:* keuze 1: **“Er zijn precies twee knopen met oneven graad (B en D), dus er bestaat een Eulerspoor.”**  
*Waarom:* B en D hebben graad 3 (oneven), de andere knopen hebben even graad (2, 4 en 2). De graaf is samenhangend. Daardoor bestaat er een Eulerspoor, maar geen Eulercircuit (dat vraagt alle graden even).  
*Typische fout:* keuze 2, omdat leerlingen “spoor” en “circuit” verwisselen en denken dat alle graden even moeten zijn; of keuze 3, omdat ze de graad van een knoop fout tellen (bijvoorbeeld een boog dubbel tellen).

**Opgave 2 (`oneven-graden`) · getal**  
*Vraag:* “Hoeveel knopen van deze graaf hebben een oneven graad?”  
*Juist antwoord:* **2**.  
*Waarom:* alleen B en D hebben graad 3; A, C en E hebben graad 2, 4 en 2.  
*Typische fout:* **7** (het aantal bogen geteld) of **1** (alleen B als oneven herkend en D vergeten).

**Opgave 3 (`kortste-pad-lengte`) · getal**  
*Vraag:* “Wat is de lengte (in km) van het kortste pad van A naar E?”  
*Juist antwoord:* **7**.  
*Waarom:* A → C → D → E = 2 + 3 + 2 = 7.  
*Typische fout:* **11** (de route A → B → D → E = 4 + 5 + 2) of **10** (de route A → C → B → D → E = 2 + 1 + 5 + 2): dat zijn geldige routes, maar niet de kortste.

**Opgave 4 (`kortste-pad`) · tekst**  
*Vraag:* “Geef het kortste pad van A naar E. Noteer de letters in volgorde, gescheiden door pijlen of komma's.”  
*Juist antwoord:* **A, C, D, E** (ook A -> C -> D -> E of A → C → D → E).  
*Waarom:* dit pad heeft lengte 2 + 3 + 2 = 7 km en is het kortste.  
*Typische fout:* **A, B, D, E** (11 km) of **A, C, B, D, E** (10 km): een geldig pad, maar niet het kortste.

**Opgave 5 (`mst`) · getal**  
*Vraag:* “Wat is het totale gewicht (in km) van een minimaal opspannende boom van deze graaf (Kruskal)?”  
*Juist antwoord:* **8**.  
*Waarom:* Kruskal kiest BC (1), AC (2), DE (2) en CD (3): 1 + 2 + 2 + 3 = 8.  
*Typische fout:* **10** (na BC, AC en DE wordt BD (5) gekozen om D te verbinden in plaats van het goedkopere CD (3)) of **26** (alle bogen opgeteld).

**Opgave 6 (`kleuring`) · keuze**  
*Vraag:* “Wat is het minimum aantal kleuren om deze graaf te kleuren, zodat twee verbonden knopen altijd een verschillende kleur hebben?”  
*Juist antwoord:* **3** (keuze 2).  
*Waarom:* A, B en C vormen een driehoek (AB, AC en BC), dus minstens 3 kleuren. Met 3 kleuren lukt het: A en D kleur 1, B en E kleur 2, C kleur 3.  
*Typische fout:* **2** (de leerling ziet de driehoek niet en denkt dat twee kleuren volstaan) of **4** (de leerling denkt dat elke knoop een eigen kleur nodig heeft).

## B2 · Verplichte opdrachten

**1. De bruggen van Königsberg**  
*Opdracht:* Vier gebieden hebben vier knopen met graden 5, 3, 3 en 3. Er zijn 7 bogen. (a) Hoeveel knopen hebben een oneven graad? (b) Kan je een wandeling maken die elke brug precies één keer oversteekt? Verklaar. (c) Kan je daarbij terug in je startpunt eindigen? Verklaar.

*Uitwerking:*
- (a) Alle vier de knopen hebben een oneven graad: 5, 3, 3 en 3. Dat zijn **4 knopen**.
- Controle: de som van de graden is 5 + 3 + 3 + 3 = 14 = 2 × 7 bogen.
- (b) **Nee.** Een Eulerspoor bestaat alleen als de graaf samenhangend is en **precies twee** knopen een oneven graad hebben. Hier zijn er vier oneven knopen.
- (c) **Nee.** Een Eulercircuit bestaat alleen als de graaf samenhangend is en **alle** graden even zijn. Hier zijn er oneven graden. Er is dus geen Eulerspoor en geen Eulercircuit.

**2. Kortste pad met Dijkstra**  
*Opdracht:* Vijf steden P, Q, R, S en T met de afstanden in km: PQ = 5, PR = 2, RQ = 2, QS = 3, RS = 9, ST = 4, QT = 10 en RT = 12. Bepaal met Dijkstra de afstand en het kortste pad van P naar T. Schrijf de afstanden na elke stap op.

*Uitwerking:*

| stap | verwerkte knoop (afstand) | bijgewerkte afstanden |
| --- | --- | --- |
| 0 | start P (0) | d(P) = 0; d(R) = 2; d(Q) = 5; d(S) = ∞; d(T) = ∞ |
| 1 | R (2) | d(Q) = min(5, 2 + 2) = 4; d(S) = min(∞, 2 + 9) = 11; d(T) = min(∞, 2 + 12) = 14 |
| 2 | Q (4) | d(S) = min(11, 4 + 3) = 7; d(T) = min(14, 4 + 10) = 14 |
| 3 | S (7) | d(T) = min(14, 7 + 4) = 11 |
| 4 | T (11) | klaar |

- Het kortste pad is **P → R → Q → S → T** met lengte 2 + 2 + 3 + 4 = **11 km**.
- Controle van andere routes: P → Q → S → T = 5 + 3 + 4 = 12; P → R → T = 2 + 12 = 14; P → R → S → T = 2 + 9 + 4 = 15; P → Q → T = 5 + 10 = 15. 11 is het minimum.

**3. Kabelnetwerk met Kruskal**  
*Opdracht:* Vijf gebouwen A, B, C, D en E. De kosten in honderden euro zijn: AB = 4, AC = 5, BC = 3, BD = 6, CD = 2, CE = 7 en DE = 4. Welke bogen kiest Kruskal voor een minimaal opspannende boom? Wat is de totale kost? Verklaar waarom een volgende boog niet meer gekozen wordt.

*Uitwerking:*
- Sorteer de bogen op gewicht: CD (2), BC (3), AB (4), DE (4), AC (5), BD (6), CE (7).
- Kies CD (2): nog geen cykel.
- Kies BC (3): B wordt met C en D verbonden, nog geen cykel.
- Kies AB (4): A wordt met B, C en D verbonden, nog geen cykel.
- Kies DE (4): E wordt verbonden. Nu zijn alle vijf knopen verbonden met 4 bogen: klaar.
- Totale kost: 2 + 3 + 4 + 4 = **13** (dat is 1300 euro).
- Volgende bogen: AC (5) zou de cykel A–B–C–A sluiten, BD (6) zou de cykel B–C–D–B sluiten en CE (7) zou de cykel C–D–E–C sluiten. Daarom worden ze niet meer gekozen. Een opspannende boom op 5 knopen heeft precies 4 bogen.

**4. Eulerspoor in een museum**  
*Opdracht:* Vijf zalen A, B, C, D en E met deuren (bogen) AB, BC, CD, DE, EA en AC. (a) Welke zalen hebben een oneven graad? (b) Bestaat er een Eulerspoor? (c) Geef zo een spoor en zeg in welke zaal je start en eindigt.

*Uitwerking:*
- (a) d(A) = 3 (AB, AE, AC), d(B) = 2 (AB, BC), d(C) = 3 (BC, CD, AC), d(D) = 2 (CD, DE), d(E) = 2 (DE, EA). Oneven graden: **A en C**.
- (b) **Ja.** Er zijn precies twee knopen met oneven graad (A en C) en de graaf is samenhangend. Het Eulerspoor begint in de ene oneven knoop en eindigt in de andere.
- (c) Bijvoorbeeld **A → B → C → D → E → A → C**. Controle: de bogen AB, BC, CD, DE, EA en AC komen elk precies één keer voor. Je start in **A** en eindigt in **C**. (De omgekeerde richting C → A → E → D → C → B → A kan ook.)

**5. Knoopkleuring van activiteiten**  
*Opdracht:* Vijf activiteiten A, B, C, D en E. Activiteiten die door dezelfde leerlingen gevolgd worden, kunnen niet tegelijk: dat zijn de paren AB, AC, BC, CD en DE. Wat is het minimum aantal tijdstippen? Geef een verdeling en verklaar waarom minder niet kan.

*Uitwerking:*
- A, B en C zijn onderling verbonden (AB, AC en BC): dat is een driehoek. Voor een driehoek heb je **minstens 3** kleuren (tijdstippen) nodig.
- 3 tijdstippen volstaan, bijvoorbeeld:
  - tijdstip 1: A en D
  - tijdstip 2: B en E
  - tijdstip 3: C
- Controle: AB (1–2), AC (1–3), BC (2–3), CD (3–1) en DE (1–2): elk paar heeft verschillende tijdstippen.
- Het minimum aantal tijdstippen is dus **3**.

**6. Foutenanalyse bij Kruskal**  
*Opdracht:* Een leerling past Kruskal toe op de graaf met de bogen AB (2), BC (3), AC (4) en CD (5). Hij kiest AB, BC, AC en CD en besluit dat de opspannende boom gewicht 14 heeft. Wat gaat er fout? Geef de juiste minimale opspannende boom en zijn gewicht.

*Uitwerking:*
- De leerling kiest AC (4) terwijl A, B en C al verbonden zijn via AB en BC. De boog AC sluit de cykel A–B–C–A. Een opspannende boom op 4 knopen heeft bovendien precies 3 bogen, niet 4.
- Juiste keuze van Kruskal: AB (2), BC (3) en CD (5). Daarna zijn A, B, C en D verbonden.
- Gewicht: 2 + 3 + 5 = **10**, niet 14.

## B2 · Sneller klaar?

*Opdracht:* Een graaf heeft precies twee knopen van oneven graad, maar is niet samenhangend. Kan er toch een Eulerspoor bestaan? Verklaar met een voorbeeld van zo een graaf.

*Uitwerking:* **Nee.**  
Voorbeeld: neem een driehoek A–B–C (bogen AB, BC, CA) en daarnaast een losse boog D–E. De graden zijn d(A) = d(B) = d(C) = 2 (even) en d(D) = d(E) = 1 (oneven). Er zijn dus precies twee knopen met oneven graad (D en E), maar de graaf is niet samenhangend: je kan niet van de driehoek naar de boog DE wandelen zonder een boog te verzinnen. Een Eulerspoor moet elke boog in één ononderbroken wandeling gebruiken; daarom moet de graaf ook **samenhangend** zijn. Hier bestaat er dus geen Eulerspoor.

## C1 · Exitticket

*Vraag:* Een wegennetwerk heeft vier steden K, L, M en N. De afstanden in km zijn: KL = 5, KM = 2, LM = 2, MN = 4 en LN = 9. Wat is het kortste pad van K naar N?

De mogelijke routes en hun lengte:
- K → M → N: 2 + 4 = **6**
- K → L → M → N: 5 + 2 + 4 = **11**
- K → M → L → N: 2 + 2 + 9 = **13**
- K → L → N: 5 + 9 = **14**

**Juist antwoord: keuze 1 · “6 via K → M → N”**

**Waarom de andere keuzes fout zijn:**
- **Keuze 2 · “11 via K → L → M → N”**  
  Het is een geldig pad (5 + 2 + 4 = 11), maar niet het kortste. De leerling start met de eerst vermelde boog KL = 5 en vergeet de goedkopere boog KM = 2.
- **Keuze 3 · “13 via K → M → L → N”**  
  Het is een geldig pad (2 + 2 + 9 = 13), maar de leerling gebruikt de dure boog LN = 9 in plaats van de rechtstreekse boog MN = 4.
- **Keuze 4 · “14 via K → L → N”**  
  Het is een geldig pad (5 + 9 = 14), maar de leerling slaat knoop M en de korte bogen KM = 2 en MN = 4 over. Het is het duurste pad.

## C2 · Doelen

Bij het doelenvenster **Controleer de doelen** gebruiken leerlingen hun eigen werk als bewijs:

1. **Ik kan met de graden van de knopen bepalen of een graaf een Eulerspoor of een Eulercircuit heeft.**  
   Bewijs: B1 opgave 1 (`eulerspoor`) en opgave 2 (`oneven-graden` = 2), B2 opgave 1 (Königsberg: vier oneven graden) en opgave 4 (museum: A en C oneven, Eulerspoor A → B → C → D → E → A → C), A2 (de voorwaarden voor spoor en circuit).
2. **Ik kan het kortste pad tussen twee knopen zoeken met de stappen van Dijkstra.**  
   Bewijs: B1 opgave 3 (`kortste-pad-lengte` = 7) en opgave 4 (`kortste-pad` = A, C, D, E), B2 opgave 2 (P → R → Q → S → T = 11 km), C1 (K → M → N = 6 km).
3. **Ik kan een minimale opspannende boom opstellen met de stappen van Kruskal en een graaf kleuren met zo weinig mogelijk kleuren.**  
   Bewijs: B1 opgave 5 (`mst` = 8) en opgave 6 (`kleuring` = 3), B2 opgave 3 (kabelnetwerk: 13), opgave 5 (3 tijdstippen) en opgave 6 (foutenanalyse Kruskal: 10).
