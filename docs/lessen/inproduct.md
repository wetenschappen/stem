# Inproduct van vectoren

**Bordtitel:** *Hoe bereken je het inproduct van twee vectoren en wat zegt het over de hoek?*  
**Route:** `/stem/lessen/inproduct/` · **Lesdata:** `src/lessons/inproduct.js`  
**Tijd:** A 15 min · B 30 min · C 5 min

Leerplandoel: LPD B2 · Inproduct van vectoren. Dit is een differentieel doel uit het leerplan II-WisS″-d en geldt voor alle leerlingen van de 2e graad doorstroomfinaliteit, B+S″ (5 uur) die het differentiële luik wiskunde volgen (II-WisS″-d:B2).

## Benodigde middelen

- **Projectie:** een computer met browser en een beamer of groot scherm voor het ABC-bord.
- **Leerlingen:** schrift, potlood, lat of geodriehoek.
- **Optioneel:** een rekenmachine met cosinusfunctie om de hoek in graden te benaderen (voor bijvoorbeeld α ≈ 53,13°).
- **Niet nodig:** handboek of eigen toestellen.

## A1 · Voorkennis

**Vraag 1 · `norm`:** Hoe bereken je de lengte (norm) van de vector u = (x, y)?

*Modelantwoord:* Met de stelling van Pythagoras: |u| = √(x² + y²). Voor u = (3, 4) is |u| = √(3² + 4²) = √(9 + 16) = √25 = 5.

**Vraag 2 · `cosinus`:** In een rechthoekige driehoek met hoek α: hoe bereken je cos α? Wat is cos α voor een rechthoekige driehoek met aanliggende rechthoekszijde 4 en schuine zijde 5?

*Modelantwoord:* cos α = (aanliggende rechthoekszijde) / (schuine zijde). Met aanliggende rechthoekszijde 4 en schuine zijde 5 is cos α = 4/5 = 0,8.

## A2 · Presentatie

1. **Titel — Het inproduct van vectoren.** Het inproduct combineert twee vectoren tot één getal en vertelt iets over de hoek tussen beide.
2. **Denkvraag — Positief of negatief?** Gegeven u = (3, −2) en v = (4, 5). Wat is u · v? Wat betekent een positief of negatief inproduct voor de hoek?  
   *Antwoord:* u · v = 3 · 4 + (−2) · 5 = 12 − 10 = 2. Omdat u · v = |u| · |v| · cos α en de normen positief zijn, is cos α positief: de hoek is scherp. Bij een negatief inproduct is cos α negatief en is de hoek stomp.
3. **Definitie — Het inproduct.** u = (u₁, u₂) en v = (v₁, v₂): u · v = u₁v₁ + u₂v₂. Met de normen en de ingesloten hoek α: u · v = |u| · |v| · cos α.  
   Voorwaarden/eigenschappen: u · v = 0 als en alleen als u en v loodrecht op elkaar staan of als één van beide de nulvector is; u · v > 0 bij een scherpe hoek en u · v < 0 bij een stompe hoek; commutatief u · v = v · u; distributief u · (v + w) = u · v + u · w; scalair verband k · (u · v) = (k · u) · v = u · (k · v).
4. **Uitgewerkt voorbeeld — het inproduct.** u = (3, −2), v = (4, 5):  
   u · v = 3 · 4 + (−2) · 5 = 12 − 10 = 2.
5. **Uitgewerkt voorbeeld — Loodrecht?** u = (2, 3), w = (3, −2):  
   u · w = 2 · 3 + 3 · (−2) = 6 − 6 = 0, dus u ⊥ w.
6. **Uitgewerkt voorbeeld — De hoek berekenen.** Gegeven |u| = 5, |v| = 4 en u · v = 12:  
   cos α = (u · v)/(|u||v|) = 12/(5 · 4) = 12/20 = 3/5 = 0,6; α ≈ 53,13°.
7. **Stappen — Eigenschappen van het inproduct.** Commutatief: u · v = v · u, want u₁v₁ + u₂v₂ = v₁u₁ + v₂u₂. Distributief: u · (v + w) = u · v + u · w. Scalair verband: (k · u) · v = k · (u · v) = u · (k · v). Loodrechte vectoren: u · v = 0. Hoek: cos α = (u · v)/(|u| · |v|), dus u · v = |u| · |v| · cos α.
8. **Samenvatting — Onthoud.** u · v = u₁v₁ + u₂v₂ en u · v = |u| · |v| · cos α. u · v = 0 precies bij loodrechte vectoren (of de nulvector). Het teken van u · v zegt of de hoek scherp (> 0) of stomp (< 0) is.

## B1 · Leerlab

Het lab gebruikt het labtype `vector`. De leerling berekent op papier en typt bij **number** één getal (met komma of punt) of bij **components** twee componenten in `x =` en `y =`. **Controleer** beoordeelt exact; bij een fout blijft de invoer staan en verschijnt de hint.

1. **`inproduct` (number) · Bereken u · v van u = (3, −2) en v = (4, 5).** Figuur: u tot (3, −2), v tot (4, 5) vanuit O.  
   *Juist antwoord:* 2, want u · v = 3 · 4 + (−2) · 5 = 12 − 10 = 2.  
   *Waarom een fout antwoord typisch is:* wie (−2) · 5 als −10 rekent en daarna 12 + 10 = 22 invult, verliest het minteken; wie de componenten kruist vermenigvuldigt (3 · 5 + (−2) · 4), past de verkeerde formule toe.
2. **`inproduct-zichzelf` (number) · Bereken u · u voor u = (5, −2).**  
   *Juist antwoord:* 29, want u · u = 5 · 5 + (−2) · (−2) = 25 + 4 = 29. Merk op: u · u = |u|².  
   *Waarom een fout antwoord typisch is:* wie (−2) · (−2) als −4 berekent, vindt 21. Wie de wortel neemt, geeft |u| = √29 ≈ 5,39 in plaats van u · u.
3. **`loodrecht` (components) · Bepaal w = (3, y) loodrecht op u = (2, 3).** Figuur: u tot (2, 3).  
   *Juist antwoord:* x = 3, y = −2, want u · w = 2 · 3 + 3 · y = 6 + 3y = 0, dus y = −2.  
   *Waarom een fout antwoord typisch is:* wie y = 2 kiest (het teken vergeet), krijgt 6 + 6 = 12 ≠ 0. Wie de voorwaarde `u · w = 1` gebruikt of de componenten verwisselt, komt ook niet uit op 0.
4. **`inproduct-cosinus` (number) · |u| = 5, |v| = 4 en cos α = 3/5. Bereken u · v.**  
   *Juist antwoord:* 12, want u · v = |u| · |v| · cos α = 5 · 4 · 3/5 = 60/5 = 12.  
   *Waarom een fout antwoord typisch is:* wie cos α vermenigvuldigt als 3/5 van de som of 5 · 4 + 3/5 rekent, gebruikt de formule verkeerd. Wie de noemer bij het product vergeet (5 · 4 · 3 = 60), vermenigvuldigt niet met de cosinus maar met 3.

## B2 · Verplichte opdrachten

**1. Gegeven a = (2, 5) en b = (4, −1). Bereken a · b.**  
*Uitwerking:* a · b = 2 · 4 + 5 · (−1) = 8 − 5 = 3.

**2. Zijn u = (−3, 2) en v = (4, 6) loodrecht op elkaar?**  
*Uitwerking:* u · v = (−3) · 4 + 2 · 6 = −12 + 12 = 0. Ja, het inproduct is 0, dus u en v staan loodrecht op elkaar.

**3. Gegeven a = (1, 3) en b = (−2, 4). Bereken a · b, |a|, |b| en cos α. Welke hoek α hoort daarbij?**  
*Uitwerking:* a · b = 1 · (−2) + 3 · 4 = −2 + 12 = 10. |a| = √(1² + 3²) = √10. |b| = √((−2)² + 4²) = √20 = 2√5. cos α = (a · b)/(|a||b|) = 10/(√10 · √20) = 10/√200 = 10/(10√2) = 1/√2 = √2/2 ≈ 0,707. Dus α = 45°.

**4. Gegeven u = (2, −1), v = (3, 4) en w = (−1, 2). Bereken u · (v + w) en u · v + u · w. Wat stel je vast?**  
*Uitwerking:* v + w = (3 + (−1), 4 + 2) = (2, 6). u · (v + w) = 2 · 2 + (−1) · 6 = 4 − 6 = −2. u · v = 2 · 3 + (−1) · 4 = 6 − 4 = 2. u · w = 2 · (−1) + (−1) · 2 = −2 − 2 = −4. Dus u · v + u · w = 2 + (−4) = −2. Beide resultaten zijn gelijk: het inproduct is distributief.

**5. Context: arbeid.** F = (6, −2) (in N) en s = (3, 4) (in m). Bereken W = F · s in joule.  
*Uitwerking:* W = F · s = 6 · 3 + (−2) · 4 = 18 − 8 = 10 J.

**6. Foutenanalyse.** Een leerling berekent voor u = (3, 4) en v = (2, −1): u · v = 3 · 2 + 4 · (−1) = 6 + 4 = 10. Wat is fout?  
*Uitwerking:* De leerling rekent 4 · (−1) als +4 in plaats van −4. Het juiste inproduct is u · v = 6 + (−4) = 2.

## B2 · Sneller klaar?

**Extra opgave:** Gegeven u = (2, 3) en w = (3, −2). Toon aan dat u en w loodrecht op elkaar staan. Bereken daarna (u + w) · (u − w) en verklaar het resultaat met de normen.

*Uitwerking:* u · w = 2 · 3 + 3 · (−2) = 6 − 6 = 0, dus u ⊥ w. u + w = (5, 1) en u − w = (−1, 5), dus (u + w) · (u − w) = 5 · (−1) + 1 · 5 = −5 + 5 = 0. Verklaring: (u + w) · (u − w) = u · u − u · w + w · u − w · w = |u|² − |w|² = (2² + 3²) − (3² + (−2)²) = 13 − 13 = 0. De vectors u + w en u − w zijn dus ook loodrecht, omdat u en w even lang zijn.

## C1 · Exitticket

**Vraag:** Gegeven a = (4, −3) en b = (2, 5). Welke uitspraak over het inproduct a · b is juist?

**Juiste antwoord: keuze 1 · a · b = −7 en de hoek is stomp.** a · b = 4 · 2 + (−3) · 5 = 8 − 15 = −7. Het inproduct is negatief, dus cos α = (a · b)/(|a||b|) is negatief en de hoek α is stomp.

**Waarom de afleiders fout zijn:**
- **Keuze 2 · a · b = 7 en de hoek is scherp:** de leerling draaide de aftrekking om (15 − 8 = 7) en besloot daarna ten onrechte dat de hoek scherp is; met een positief inproduct zou dat kloppen, maar het inproduct is negatief.
- **Keuze 3 · a · b = −7 en de hoek is scherp:** het inproduct is juist berekend, maar de leerling verwart het teken: een negatief inproduct betekent cos α < 0 en dus een stompe hoek, niet een scherpe.
- **Keuze 4 · a · b = 23 en de hoek is stomp:** de leerling negeert het minteken van −3 en rekent 4 · 2 + 3 · 5 = 8 + 15 = 23.

## C2 · Doelen

- **Ik kan het inproduct van twee vectoren berekenen met hun componenten.** Bewijs: B1-opgaven 1 en 2; B2-opgaven 1, 3, 5 en 6; C1.
- **Ik kan met het inproduct controleren of twee vectoren loodrecht op elkaar staan.** Bewijs: B1-opgave 3; B2-opgaven 2 en de extra opgave; C1.
- **Ik kan de ingesloten hoek tussen twee vectoren berekenen met de inproductformule.** Bewijs: B1-opgave 4; B2-opgaven 3 en 4; C1.
