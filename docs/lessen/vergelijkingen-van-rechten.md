# Vergelijkingen van rechten opstellen

**Bordtitel:** *Hoe stel je de vergelijking van een rechte op en herken je er de richting en de normaal in?*  
**Route:** `/stem/lessen/vergelijkingen-van-rechten/` · **Lesdata:** `src/lessons/vergelijkingen-van-rechten.js`  
**Tijd:** A 15 min · B 30 min · C 5 min

Leerplandoel: LPD B3 · Vergelijkingen van rechten opstellen. Dit is een differentieel doel uit het leerplan II-WisS″-d en geldt voor alle leerlingen van de 2e graad doorstroomfinaliteit, B+S″ (5 uur) die het differentiële luik wiskunde volgen (II-WisS″-d:B3).

## Benodigde middelen

- **Projectie:** een computer met browser en een beamer of groot scherm voor het ABC-bord.
- **Leerlingen:** schrift (ruitjes), potlood, lat of geodriehoek.
- **Niet nodig:** rekenmachine, handboek of eigen toestellen.

## A1 · Voorkennis

**Vraag 1 · `vector-tussen-punten`:** Hoe bepaal je de componenten van de vector PQ als je de coördinaten van P en Q kent?

*Modelantwoord:* PQ = Q − P = (x_Q − x_P, y_Q − y_P). Voor P(1; 2) en Q(4; 6) is PQ = (4 − 1, 6 − 2) = (3, 4).

**Vraag 2 · `loodrecht`:** Wanneer staan twee vectoren (a, b) en (c, d) loodrecht op elkaar? Herhaal de voorwaarde met het inproduct.

*Modelantwoord:* Twee vectoren staan loodrecht op elkaar als hun inproduct 0 is: (a, b) · (c, d) = a · c + b · d = 0. Voorbeeld: (2, 3) · (3, −2) = 6 − 6 = 0.

## A2 · Presentatie

1. **Titel — Vergelijkingen van rechten.** Vectorieel, parametrisch en cartesisch: drie schrijfwijzen voor dezelfde rechte.
2. **Denkvraag — Welke punten liggen op de rechte?** Een rechte heeft richtingsvector d = (2, −1) en gaat door P(0; 3). Welke punten liggen op de rechte voor t = 1 en t = 2?  
   *Antwoord:* x = P + t · d. Voor t = 1: (0; 3) + (2; −1) = (2; 2). Voor t = 2: (0; 3) + 2 · (2; −1) = (4; 1).
3. **Definitie — Drie vormen van een rechte.** Door P(x₀; y₀) met richtingsvector d = (a, b): vectorieel P + t · d; parametrisch x = x₀ + a · t en y = y₀ + b · t; cartesisch ux + vy + w = 0. De richtingsvector is elke niet-nul vector evenwijdig met de rechte. Bij ux + vy + w = 0 is (u, v) een normaalvector en (v, −u) een richtingsvector. Voorbeeld: d = (2, −1) en n = (1, 2), want (1, 2) · (2, −1) = 2 − 2 = 0.
4. **Uitgewerkt voorbeeld — de rechte door P(1; 2) en Q(4; 6).**  
   d = PQ = (4 − 1, 6 − 2) = (3, 4);  
   vectorieel: x = (1, 2) + t · (3, 4);  
   parametrisch: x = 1 + 3t en y = 2 + 4t.
5. **Uitgewerkt voorbeeld — Van richtingsvector naar cartesische vergelijking.**  
   d = (3, 4); kies n = (4, −3), want (4, −3) · (3, 4) = 12 − 12 = 0; algemene vorm 4x − 3y + w = 0. Vul P(1; 2) in: 4 · 1 − 3 · 2 + w = 0, dus 4 − 6 + w = 0 en w = 2. De vergelijking is 4x − 3y + 2 = 0.
6. **Eigenschappen — Coëfficiënten, normaalvector en richtingsvector.** Bij ux + vy + w = 0: normaalvector n = (u, v), loodrecht op de rechte; richtingsvector d = (v, −u), evenwijdig met de rechte; controle n · d = u · v + v · (−u) = 0. Voorbeeld 2x + 3y − 6 = 0: n = (2, 3), d = (3, −2), controle 2 · 3 + 3 · (−2) = 0.
7. **Stappen — Zo stel je een vergelijking op.** (1) Met twee punten: bereken d = Q − P. (2) Of gebruik een gegeven d = (a, b). (3) Vectorieel x = P + t · d; parametrisch x = x_P + a · t en y = y_P + b · t. (4) Cartesisch: kies n = (u, v) met n · d = 0 en vul P in om w te bepalen. (5) Bij ux + vy + w = 0 geldt n = (u, v) en d = (v, −u).
8. **Samenvatting — Onthoud.** Een rechte is vastgelegd door een punt en een richtingsvector. Richtingsvector d = Q − P; normaalvector n met n · d = 0. Bij ux + vy + w = 0: n = (u, v) en d = (v, −u).

## B1 · Leerlab

Het lab gebruikt het labtype `vector`. Bij **components** mag bij richtingsvectoren elk niet-nul scalair veelvoud van de verwachte vector ingevuld worden (`direction: true`): (3, 4), (6, 8), (−3, −4), (1,5; 2) zijn allemaal goed. Bij **point** controleert het lab de twee coördinaten exact; bij **choice** kiest de leerling een knop.

1. **`richting-twee-punten` (components, richting) · Bepaal een richtingsvector van de rechte a door P(1; 2) en Q(4; 6).** Figuur: P, Q en de rechte a.  
   *Juist antwoord:* (3, 4), want PQ = (4 − 1, 6 − 2) = (3, 4). Elk niet-nul veelvoud, zoals (6, 8) of (−3, −4), is ook juist.  
   *Waarom een fout antwoord typisch is:* wie Q + P rekent of de volgorde omdraait zonder tekencorrectie, krijgt (5, 8) of denkt dat (−3, 4) juist is; (−3, 4) is niet evenwijdig met (3, 4) en wordt afgekeurd. De nulvector (0, 0) is nooit een richtingsvector en wordt altijd afgekeurd.
2. **`richting-vergelijking` (components, richting) · Bepaal een richtingsvector van b: 2x + 3y − 6 = 0.** Figuur: rechte b.  
   *Juist antwoord:* (3, −2) (en elk niet-nul veelvoud, zoals (−3, 2) of (1,5; −1)). Bij ux + vy + w = 0 is (v, −u) een richtingsvector: met (u, v) = (2, 3) wordt dat (3, −2). Controle: 2 · 3 + 3 · (−2) = 0.  
   *Waarom een fout antwoord typisch is:* wie (2, 3) invult, geeft de normaalvector in plaats van een richtingsvector. De nulvector (0, 0) wordt afgekeurd.
3. **`punt-op-rechte` (point) · Geef de coördinaten van het snijpunt van x − 2y + 4 = 0 met de x-as.** Figuur: rechte c.  
   *Juist antwoord:* x = −4, y = 0. Op de x-as is y = 0; invullen geeft x − 2 · 0 + 4 = 0, dus x = −4. Controle: −4 − 0 + 4 = 0.  
   *Waarom een fout antwoord typisch is:* wie y = 0 invult als x = 0 of het snijpunt met de y-as leest, vindt (0; 2) in plaats van (−4; 0).
4. **`cartesische-vergelijking` (choice) · Welke cartesische vergelijking hoort bij de rechte door (0; 3) met richtingsvector (2, −1)?** Figuur: rechte a door P(0, 3).  
   *Juist antwoord:* keuze 1 · x + 2y − 6 = 0. Een normaalvector is (1, 2), want (1, 2) · (2, −1) = 0. De vorm is x + 2y + w = 0; vul (0; 3) in: 6 + w = 0, dus w = −6.  
   *Waarom een fout antwoord typisch is:* keuze 2 (2x − y + 3 = 0) gebruikt de richtingsvector als normaalvector en levert een loodrechte rechte op. Keuze 3 (x + 2y + 6 = 0) heeft de juiste normaal maar het verkeerde teken voor w. Keuze 4 (2x + y − 3 = 0) gaat wel door (0; 3), maar de normaalvector (2, 1) staat niet loodrecht op (2, −1): 2 · 2 + 1 · (−1) = 3 ≠ 0.

## B2 · Verplichte opdrachten

**1. Stel de vectoriële en de parametrische vergelijking op van de rechte door A(2; 1) met richtingsvector d = (3, −2).**  
*Uitwerking:* vectorieel x = (2, 1) + t · (3, −2), met t ∈ ℝ. Parametrisch: x = 2 + 3t en y = 1 − 2t.

**2. Stel de cartesische vergelijking op van de rechte door B(−1; 4) en C(3; 2).**  
*Uitwerking:* d = C − B = (3 − (−1), 2 − 4) = (4, −2), evenwijdig met (2, −1). Een normaalvector is n = (1, 2), want (1, 2) · (2, −1) = 0. De vorm is x + 2y + w = 0. Vul B(−1; 4) in: −1 + 8 + w = 0, dus w = −7. De vergelijking is x + 2y − 7 = 0. Controle met C(3; 2): 3 + 4 − 7 = 0.

**3. Geef een punt en een richtingsvector van de rechte met vergelijking 2x − 3y + 6 = 0. Schrijf de vectoriële vergelijking op.**  
*Uitwerking:* Neem x = 0: −3y + 6 = 0, dus y = 2. Het punt (0; 2) ligt op de rechte. Uit (u, v) = (2, −3) volgt een richtingsvector (v, −u) = (−3, −2), evenwijdig met (3, 2). Vectorieel: x = (0, 2) + t · (3, 2). Controle: 2 · 3 − 3 · 2 = 0.

**4. Bepaal de normaalvector en een richtingsvector van de rechte 4x + y − 5 = 0. Ligt het punt (1; 1) op de rechte?**  
*Uitwerking:* n = (u, v) = (4, 1); een richtingsvector is d = (v, −u) = (1, −4). Controle n · d = 4 · 1 + 1 · (−4) = 0. Vul (1; 1) in: 4 · 1 + 1 − 5 = 0, dus ja, (1; 1) ligt op de rechte.

**5. Context: wandelpad.** Een recht wandelpad door A(1; 1) en B(5; 4) op een plattegrond met kilometerroosters. Stel de cartesische vergelijking van het pad op.  
*Uitwerking:* d = B − A = (4, 3). Een normaalvector is n = (3, −4), want (3, −4) · (4, 3) = 12 − 12 = 0. De vorm is 3x − 4y + w = 0. Vul A(1; 1) in: 3 − 4 + w = 0, dus w = 1. De vergelijking is 3x − 4y + 1 = 0. Controle met B(5; 4): 15 − 16 + 1 = 0.

**6. Foutenanalyse.** Een leerling schrijft bij 2x + 3y − 6 = 0: “de richtingsvector is (2, 3)”. Wat is fout?  
*Uitwerking:* (2, 3) is de normaalvector, niet een richtingsvector. Een richtingsvector is (v, −u) = (3, −2) (of een veelvoud). Controle: (2, 3) · (3, −2) = 6 − 6 = 0: de richtingsvector staat loodrecht op de normaalvector.

## B2 · Sneller klaar?

**Extra opgave:** Stel de cartesische vergelijking op van de rechte door P(−2; 3) die evenwijdig is met 4x − 2y + 1 = 0. Bepaal eerst een richtingsvector en daarna een normaalvector.

*Uitwerking:* Bij 4x − 2y + 1 = 0 is n = (4, −2), evenwijdig met (2, −1), en d = (v, −u) = (−2, −4), evenwijdig met (1, 2). Omdat de rechte evenwijdig is, heeft ze dezelfde normaalvector: kies n = (2, −1) en vorm 2x − y + w = 0. Vul P(−2; 3) in: 2 · (−2) − 3 + w = 0, dus −4 − 3 + w = 0 en w = 7. De vergelijking is 2x − y + 7 = 0. Controle: richting (1, 2) voldoet aan 2 · 1 − 2 = 0.

## C1 · Exitticket

**Vraag:** Welke cartesische vergelijking hoort bij de rechte door P(2; −1) met richtingsvector d = (3, 1)?

**Juiste antwoord: keuze 1 · x − 3y − 5 = 0.** Een normaalvector is (1, −3), want (1, −3) · (3, 1) = 3 − 3 = 0. De vorm is x − 3y + w = 0. Vul P(2; −1) in: 2 − 3 · (−1) + w = 2 + 3 + w = 0, dus w = −5. Controle: x − 3y − 5 = 0 heeft richtingsvector (v, −u) = (−3, −1), evenwijdig met (3, 1).

**Waarom de afleiders fout zijn:**
- **Keuze 2 · 3x + y − 5 = 0:** de leerling gebruikt de richtingsvector (3, 1) als normaalvector. De rechte gaat wel door P(2; −1) (6 − 1 − 5 = 0), maar haar richtingsvector (1, −3) is loodrecht op de gevraagde richting: het is de loodrechte rechte.
- **Keuze 3 · x − 3y + 5 = 0:** de normaalvector is juist, maar het teken van w is fout (w = +5 in plaats van −5). P(2; −1) voldoet niet: 2 + 3 + 5 = 10 ≠ 0.
- **Keuze 4 · x + 3y + 1 = 0:** de leerling neemt (1, 3) in plaats van (1, −3) als normaalvector. De rechte gaat wel door P (2 − 3 + 1 = 0), maar (1, 3) · (3, 1) = 6 ≠ 0, dus de richting klopt niet.

## C2 · Doelen

- **Ik kan een richtingsvector bepalen bij een rechte door twee punten of met een vergelijking.** Bewijs: B1-opgaven 1 en 2; B2-opgaven 1, 3 en 6; C1.
- **Ik kan een vectoriële, parametrische en cartesische vergelijking van een rechte opstellen en omvormen.** Bewijs: B1-opgave 4; B2-opgaven 1, 2, 3 en 5; C1.
- **Ik kan de normaalvector en de richtingsvector afleiden uit de coëfficiënten van ux + vy + w = 0.** Bewijs: B1-opgaven 2 en 4; B2-opgaven 4, 6 en de extra opgave.
