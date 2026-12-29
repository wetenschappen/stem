# Vectoren tekenen

**Bordtitel:** *Hoe teken en bereken je de som en een scalair veelvoud van vectoren?*  
**Route:** `/stem/lessen/vectoren-tekenen/` · **Lesdata:** `src/lessons/vectoren-tekenen.js`  
**Tijd:** A 15 min · B 30 min · C 5 min

Leerplandoel: LPD 13 · Vectoren tekenen. Dit geldt voor alle leerlingen van de 2e graad doorstroomfinaliteit, B+S″ (5 uur) (leerplan II-WisS″-d, verplicht doel II-WisS″-d:13).

## Benodigde middelen

- **Projectie:** een computer met browser en een beamer of groot scherm voor het ABC-bord.
- **Leerlingen:** schrift (ruitjes), potlood, lat of geodriehoek.
- **Niet nodig:** rekenmachine, handboek of eigen toestellen.

## A1 · Voorkennis

**Vraag 1 · `vector`:** Wat is een vector? Welke gegevens heeft een vector in het vlak nodig om getekend te worden?

*Modelantwoord:* Een vector is een verschuiving met een lengte, een richting en een zin, voorgesteld door een pijl. In het vlak leggen de componenten (x, y) de horizontale en de verticale verschuiving vast: x naar rechts (of links als x negatief is) en y omhoog (of omlaag als y negatief is).

**Vraag 2 · `punt-naar-punt`:** De punten A en B hebben coördinaten A(1; 3) en B(4; 5). Welke vector gaat van A naar B?

*Modelantwoord:* AB = (4 − 1, 5 − 3) = (3, 2). De horizontale verandering is 3 en de verticale verandering is 2.

## A2 · Presentatie

1. **Titel — Vectoren tekenen.** Een vector is een pijl: hij heeft een lengte, een richting en een zin.
2. **Denkvraag — Wat gebeurt er bij 2u en bij −u?** Gegeven u = (3, 2). 2u is tweemaal zo lang met dezelfde richting en zin; −u is even lang maar wijst de andere kant op.  
   *Antwoord:* 2u = (2 · 3, 2 · 2) = (6, 4); −u = (−3, −2).
3. **Definitie — Vector en componenten.** Een vector stelt een verschuiving voor en wordt genoteerd als u = (u₁, u₂) of als pijl van beginpunt naar eindpunt (de kop). De eerste component is de horizontale verschuiving, de tweede de verticale. Dezelfde verschuiving op een andere plaats is dezelfde vrije vector. De lengte is de afstand tussen begin- en eindpunt. Voorbeelden: u = (3, 2) (3 rechts, 2 omhoog) en v = (−1, 4) (1 links, 4 omhoog).
4. **Stappen — De som u + v kop-aan-staart.** (1) Teken u vanaf een beginpunt. (2) Teken v vanaf de kop van u. (3) De vector van het begin van u naar de kop van v is u + v. (4) In coördinaten: u + v = (u₁ + v₁, u₂ + v₂).
5. **Uitgewerkt voorbeeld — u + v.** Met u = (3, 2) en v = (−1, 4):  
   u + v = (3 + (−1), 2 + 4). Controle per component: 3 + (−1) = 2 en 2 + 4 = 6. Dus u + v = (2, 6).
6. **Uitgewerkt voorbeeld — Scalair vermenigvuldigen k · u.**  
   2u = (2 · 3, 2 · 2) = (6, 4): k = 2 > 0, dezelfde richting en zin, twee keer zo lang.  
   −3u = (−3 · 3, −3 · 2) = (−9, −6): k < 0, de zin keert om en de pijl is drie keer zo lang.  
   0u = (0, 0): de nulvector, een pijl met lengte 0.  
   Algemeen: k · u = (k · u₁, k · u₂).
7. **Eigenschappen — Bijzondere vectoren.** Nulvector o = (0, 0): geen verschuiving. Tegengestelde vector −u = (−u₁, −u₂): even lang, tegengestelde zin. Som u + v = (u₁ + v₁, u₂ + v₂), getekend kop-aan-staart. Scalair veelvoud k · u = (k · u₁, k · u₂).
8. **Samenvatting — Onthoud.** Een vector is een pijl; de componenten (x, y) leggen de verschuiving vast. u + v teken je kop-aan-staart. Bij k · u: k > 0 dezelfde zin, k < 0 tegengestelde zin, k = 0 de nulvector. Dezelfde vector mag je overal in het vlak tekenen: alleen lengte, richting en zin tellen.

## B1 · Leerlab

Het lab gebruikt het labtype `vector`. Elke opgave toont een figuur met de vectoren u en v; de leerling typt de componenten in `x =` en `y =` (of kiest een punt bij de keuzeknoppen). Na **Controleer** verschijnt `Juist!` met uitleg of `Niet juist.` met een hint.

1. **`som` (components) · Bepaal de componenten van u + v.** Figuur: u van (0, 0) naar (3, 1) en v van (0, 0) naar (1, 2).  
   *Juist antwoord:* x = 4, y = 3, want u + v = (3 + 1, 1 + 2) = (4, 3).  
   *Waarom een fout antwoord typisch is:* wie de vectoren als punten aftrekt in plaats van optelt, krijgt u − v = (2, −1). Wie enkel de lengtes optelt of de componenten vermenigvuldigt, krijgt een ander koppel.
2. **`dubbel` (components) · Bepaal de componenten van 2u.**  
   *Juist antwoord:* x = 6, y = 2, want 2u = (2 · 3, 2 · 1) = (6, 2). De pijl is twee keer zo lang en wijst in dezelfde zin.  
   *Waarom een fout antwoord typisch is:* wie alleen de lengte verdubbelt maar de richting verkeerd toepast of het getal bij één component vergeet, vindt bijvoorbeeld (3, 2) of (6, 1).
3. **`verschil` (components) · Bepaal de componenten van u − v.**  
   *Juist antwoord:* x = 2, y = −1, want u − v = (3 − 1, 1 − 2) = (2, −1).  
   *Waarom een fout antwoord typisch is:* wie v − u berekent in plaats van u − v krijgt (−2, 1); de volgorde van aftrekken is belangrijk.
4. **`kop-aan-staart` (choice) · De vectoren u en v zijn kop-aan-staart getekend. Welk punt is de kop van de som u + v?** Figuur: u van A(0, 0) naar B(3, 1), v van B(3, 1) naar C(4, 3); de punten A, B, C en D(1, 2) zijn aangeduid.  
   *Juist antwoord:* C (keuze 3). De som begint waar u begint (A) en eindigt waar v eindigt (C).  
   *Waarom een fout antwoord typisch is:* wie het kop-aan-staartprincipe vergeet, kiest B (de kop van u alleen) of D (de kop van v als v vanuit de oorsprong getekend zou zijn).

## B2 · Verplichte opdrachten

**1. Teken a = (3, 2) en b = (1, −2) vanuit de oorsprong. Teken a + b kop-aan-staart en noteer de componenten.**  
*Uitwerking:* a + b = (3 + 1, 2 + (−2)) = (4, 0). De som is een horizontale pijl van 4 eenheden naar rechts. Kop-aan-staart: teken a vanaf O tot (3, 2), teken b vanaf (3, 2) tot (4, 0).

**2. u = (2, −1) en v = (−3, 4). Bereken u + v, u − v en 3u.**  
*Uitwerking:* u + v = (2 + (−3), −1 + 4) = (−1, 3). u − v = (2 − (−3), −1 − 4) = (5, −5). 3u = (3 · 2, 3 · (−1)) = (6, −3).

**3. Teken u = (2, 1). Teken 2u, −u en 0u. Wat verandert in lengte, richting en zin?**  
*Uitwerking:* 2u = (4, 2): dezelfde richting en zin, twee keer zo lang. −u = (−2, −1): dezelfde lengte en richting, tegengestelde zin. 0u = (0, 0): de nulvector, lengte 0, geen richting. De richting (de helling van de pijl) blijft bij 2u en −u gelijk; de zin keert om bij −u.

**4. Wat is de tegengestelde vector van w = (−4, 3)? Bereken w + (−w).**  
*Uitwerking:* −w = (4, −3). w + (−w) = (−4 + 4, 3 + (−3)) = (0, 0), de nulvector.

**5. Context: drone.** Een drone vertrekt vanaf A. Hij vliegt eerst p = (4, 3) en daarna q = (−1, 5), in meters. Waar staat de drone ten opzichte van A?  
*Uitwerking:* p + q = (4 + (−1), 3 + 5) = (3, 8). De drone staat 3 meter rechts en 8 meter boven A (in het assenstelsel van de plattegrond). Kop-aan-staart: p van A naar (4, 3), q van (4, 3) naar (3, 8).

**6. Foutenanalyse.** Een leerling tekent u en v vanaf hetzelfde beginpunt en verbindt de kop van u met de kop van v. Waarom is die pijl niet u + v? Welke vector is het wel?  
*Uitwerking:* Die pijl gaat van het eindpunt van u naar het eindpunt van v: hij stelt v − u voor, niet u + v. Voor de som moet je de vectoren kop-aan-staart leggen: v begint waar u eindigt. Zo krijg je de vector van het begin van u tot de kop van v.

## B2 · Sneller klaar?

**Extra opgave:** Een leerling beweert: “−2u is korter dan u, want er staat een minteken.” Is dat juist? Verklaar met u = (3, 1) en bereken −2u en de lengte van beide vectoren.

*Uitwerking:* −2u = (−6, −2). De lengte van u is |u| = √(3² + 1²) = √10; de lengte van −2u is √((−6)² + (−2)²) = √40 = 2√10. De bewering is fout: het minteken keert alleen de zin om, het maakt de vector niet korter. −2u is juist twee keer zo lang als u.

## C1 · Exitticket

**Vraag:** Gegeven u = (4, −1) en v = (−2, 5). Welke vector is u + v?

**Juiste antwoord: keuze 1 · (2, 4).** u + v = (4 + (−2), −1 + 5) = (2, 4).

**Waarom de afleiders fout zijn:**
- **Keuze 2 · (6, −6):** de leerling trekt af in plaats van op te tellen: u − v = (4 − (−2), −1 − 5) = (6, −6).
- **Keuze 3 · (2, −6):** de x-component is juist, maar bij y werd −1 − 5 gerekend in plaats van −1 + 5: de leerling vergeet het teken van v₂ = 5 correct op te tellen.
- **Keuze 4 · (−8, −5):** de leerling vermenigvuldigt de overeenkomstige componenten (4 · (−2), (−1) · 5) in plaats van ze op te tellen.

## C2 · Doelen

- **Ik kan een vector tekenen als een pijl met zijn componenten.** Bewijs: B1-opgaven 1–3 (figuur lezen en rekenen), B2-opgaven 1 en 3, C1.
- **Ik kan de som van twee vectoren berekenen en kop-aan-staart tekenen.** Bewijs: B1-opgaven 1 en 4; B2-opgaven 1, 2, 5 en 6; C1.
- **Ik kan een vector met een getal vermenigvuldigen en de nulvector en de tegengestelde vector herkennen.** Bewijs: B1-opgave 2; B2-opgaven 3, 4 en de extra opgave.
