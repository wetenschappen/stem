# Ligging van twee rechten

**Bordtitel:** *Hoe bepaal je de ligging van twee rechten in het vlak?*  
**Route:** `/stem/lessen/ligging-van-twee-rechten/` · **Lesdata:** `src/lessons/ligging-van-twee-rechten.js`  
**Tijd:** A 15 min · B 30 min · C 5 min

Leerplandoel: LPD B4 · Ligging van twee rechten. Dit is een differentieel doel uit het leerplan II-WisS″-d en geldt voor alle leerlingen van de 2e graad doorstroomfinaliteit, B+S″ (5 uur) die het differentiële luik wiskunde volgen (II-WisS″-d:B4).

## Benodigde middelen

- **Projectie:** een computer met browser en een beamer of groot scherm voor het ABC-bord.
- **Leerlingen:** schrift (ruitjes), potlood, lat of geodriehoek.
- **Niet nodig:** rekenmachine, handboek of eigen toestellen.

## A1 · Voorkennis

**Vraag 1 · `evenwijdig`:** Wanneer zijn twee rechten evenwijdig? En wanneer vallen ze samen?

*Modelantwoord:* Twee rechten zijn evenwijdig als ze dezelfde richting hebben: hun richtingsvectoren zijn veelvouden van elkaar (of hun richtingscoëfficiënten zijn gelijk). Ze zijn evenwijdig en verschillend als ze geen enkel punt gemeen hebben. Ze vallen samen als ze evenwijdig zijn én door hetzelfde punt gaan: dan hebben ze oneindig veel gemeenschappelijke punten.

**Vraag 2 · `stelsel`:** Hoe los je het stelsel y = 2x + 1 en y = −x + 4 op? Wat stelt de oplossing voor?

*Modelantwoord:* Stel de twee uitdrukkingen gelijk: 2x + 1 = −x + 4, dus 3x = 3 en x = 1. Dan is y = 2 · 1 + 1 = 3. De oplossing (1; 3) is het snijpunt van beide rechten.

## A2 · Presentatie

1. **Titel — Ligging van twee rechten.** Snijdend, evenwijdig, samenvallend of loodrecht: de vergelijkingen verraden het meteen.
2. **Denkvraag — Hoeveel snijpunten?** y = 2x + 1 en y = 2x − 3.  
   *Antwoord:* geen enkel. Beide rechten hebben richtingscoëfficiënt 2 (evenwijdig). Omdat de y-snijpunten 1 en −3 verschillen, zijn het twee verschillende rechten die elkaar nooit snijden.
3. **Definitie — Onderlinge ligging.** Twee rechten in het vlak kunnen elkaar snijden in één punt, evenwijdig zijn zonder gemeenschappelijk punt, of samenvallen (oneindig veel gemeenschappelijke punten). Loodrechte rechten zijn een bijzonder geval van snijdende rechten.  
   - Evenwijdig (verschillend): richtingsvectoren evenwijdig (gelijke richtingscoëfficiënt), geen gemeenschappelijk punt.  
   - Samenvallend: de vergelijkingen stellen dezelfde rechte voor; één vergelijking is een veelvoud van de andere.  
   - Loodrecht: het inproduct van de richtingsvectoren is 0; bij y = a₁x + b₁ en y = a₂x + b₂ geldt a₁ · a₂ = −1.  
   Voorbeeld: y = 2x + 1 en y = −½x + 4: 2 · (−½) = −1, loodrecht.
4. **Uitgewerkt voorbeeld — Snijpunt berekenen.** y = 2x + 1 en y = −x + 4: gelijkstellen geeft 2x + 1 = −x + 4, dus 3x = 3 en x = 1. Dan is y = 2 · 1 + 1 = 3. Het snijpunt is (1; 3).
5. **Eigenschappen — Ligging afleiden uit de vergelijkingen.**  
   - y = 2x + 1 en y = 2x − 3: a₁ = a₂ = 2, b₁ ≠ b₂ → evenwijdig (verschillend), geen snijpunt.  
   - 2x + 3y = 6 en 4x + 6y = 12: de tweede vergelijking is 2 × de eerste → samenvallend, oneindig veel snijpunten.  
   - y = 2x + 1 en y = −½x + 4: 2 · (−½) = −1 → loodrecht.  
   - 2x + y = 5 en x − y = 1: verschillende richting → snijdend in één punt.
6. **Uitgewerkt voorbeeld — Samenvallend controleren.** 2x + 3y = 6; 2 · (2x + 3y) = 2 · 6; dus 4x + 6y = 12. Dat is precies de tweede vergelijking: de rechten vallen samen.
7. **Uitgewerkt voorbeeld — Loodrecht controleren.** a₁ = 2 bij y = 2x + 1; a₂ = −1/2 bij y = −½x + 4; a₁ · a₂ = 2 · (−1/2) = −1. De rechten snijden elkaar dus onder een rechte hoek.
8. **Samenvatting — Onthoud.** Verschillende richtingen: snijdend (één snijpunt). Gelijke richtingen en verschillende y-snijpunten: evenwijdig, geen snijpunt. Gelijke richtingen en gelijke y-snijpunten (of vergelijkingen die veelvouden zijn): samenvallend. Loodrecht: inproduct van de richtingsvectoren 0, of a₁ · a₂ = −1.

## B1 · Leerlab

Het lab gebruikt het labtype `vector`. Bij **choice** kiest de leerling de ligging, bij **point** typt hij het snijpunt in `x =` en `y =`, bij **components** met `direction: true` mag elk niet-nul veelvoud volstaan. Elke opgave toont de twee rechten samen in één figuur.

1. **`evenwijdig` (choice) · a: y = 2x + 1 en b: y = 2x − 3.** Figuur: beide rechten.  
   *Juist antwoord:* Evenwijdig (verschillend), keuze 2. Beide hellingen zijn 2, maar de y-snijpunten 1 en −3 verschillen: geen snijpunt.  
   *Waarom een fout antwoord typisch is:* wie alleen ziet dat de rechten verschillend lopen in b (1 en −3), denkt misschien dat ze elkaar snijden; de richtingscoëfficiënt is echter gelijk. Wie ‘samenvallend’ kiest, kijkt niet naar de y-snijpunten.
2. **`samenvallend` (choice) · c: 2x + 3y = 6 en d: 4x + 6y = 12.**  
   *Juist antwoord:* Samenvallend, keuze 3. De tweede vergelijking is 2 × de eerste. De figuur toont de twee labels c en d op dezelfde rechte.  
   *Waarom een fout antwoord typisch is:* wie de vergelijkingen niet omvormt en alleen de coëfficiënten ziet verschillen (2 tegen 4, 3 tegen 6), denkt dat het om verschillende evenwijdige rechten gaat. De verhouding 4/2 = 6/3 = 12/6 = 2 bewijst dat de vergelijkingen evenredig zijn.
3. **`loodrecht` (choice) · a: y = 2x + 1 en b: y = −½x + 4.**  
   *Juist antwoord:* Loodrecht, keuze 4, want 2 · (−½) = −1.  
   *Waarom een fout antwoord typisch is:* de rechten snijden elkaar inderdaad, dus wie de productregel niet controleert, kiest ‘Snijdend’ (keuze 1). Het bijzondere is dat het product van de richtingscoëfficiënten −1 is.
4. **`snijpunt` (point) · Lees het snijpunt P af van f: y = x + 2 en g: y = −2x + 5.** Figuur: f en g.  
   *Juist antwoord:* x = 1, y = 3, dus P(1; 3). Gelijkstellen: x + 2 = −2x + 5 → 3x = 3 → x = 1; dan y = 1 + 2 = 3.  
   *Waarom een fout antwoord typisch is:* wie de rechten verwisselt of alleen de y-as afleest, geeft (3; 1) door de coördinaten om te wisselen. Controle met g: g(1) = −2 + 5 = 3 klopt.
5. **`richtingsvector` (components, richting) · Bepaal een richtingsvector van f: y = x + 2.**  
   *Juist antwoord:* (1, 1) of een niet-nul veelvoud zoals (2, 2) of (−1, −1). Uit y = x + 2 volgt x − y + 2 = 0, dus (u, v) = (1, −1) en d = (v, −u) = (−1, −1).  
   *Waarom een fout antwoord typisch is:* wie (1, −1) invult, geeft de normaalvector. De nulvector (0, 0) is geen richtingsvector en wordt afgekeurd.

## B2 · Verplichte opdrachten

**1. Bepaal de ligging van y = 3x − 2 en y = 3x + 5. Zijn ze loodrecht?**  
*Uitwerking:* Beide rechten hebben richtingscoëfficiënt 3: ze zijn evenwijdig. De y-snijpunten −2 en 5 verschillen, dus ze zijn verschillend en hebben geen snijpunt. Het product van de richtingscoëfficiënten is 3 · 3 = 9 ≠ −1: niet loodrecht.

**2. Bepaal de ligging van 3x + 2y = 6 en 6x + 4y = 12. Hoeveel gemeenschappelijke punten?**  
*Uitwerking:* 6x + 4y = 12 is 2 · (3x + 2y = 6). De vergelijkingen zijn evenredig en stellen dezelfde rechte voor: samenvallend. Ze hebben oneindig veel gemeenschappelijke punten.

**3. Bepaal de ligging van y = −2x + 1 en y = ½x − 4. Zijn ze loodrecht? Bereken hun snijpunt.**  
*Uitwerking:* (−2) · ½ = −1, dus de rechten zijn loodrecht. Snijpunt: −2x + 1 = ½x − 4 → 1 + 4 = ½x + 2x → 5 = 2,5x → x = 2. Dan y = −2 · 2 + 1 = −3. Snijpunt (2; −3). Controle met de tweede: ½ · 2 − 4 = 1 − 4 = −3.

**4. Bereken het snijpunt van y = 2x − 1 en y = −x + 5.**  
*Uitwerking:* 2x − 1 = −x + 5 → 3x = 6 → x = 2; dan y = 2 · 2 − 1 = 3. Snijpunt (2; 3). Controle: −2 + 5 = 3.

**5. Bereken het snijpunt van 2x + y = 7 en x − y = 2.**  
*Uitwerking:* Tel de vergelijkingen op: (2x + y) + (x − y) = 7 + 2 → 3x = 9 → x = 3. Vul in bij x − y = 2: 3 − y = 2 → y = 1. Snijpunt (3; 1). Controle: 2 · 3 + 1 = 7 en 3 − 1 = 2.

**6. Context: taxi’s.** Sneltaxi: y = 2x + 5; Voordelig: y = 1,5x + 8 (x in km, y in euro). Voor welke afstand kosten ze evenveel? Wat betekent de ligging van de rechten voor en na dat punt?  
*Uitwerking:* Gelijkstellen: 2x + 5 = 1,5x + 8 → 0,5x = 3 → x = 6; dan y = 2 · 6 + 5 = 17. Bij 6 km kosten beide €17. De rechten snijden elkaar in (6; 17). Voor x < 6 ligt de rechte van Sneltaxi lager (bij x = 0: 5 < 8), dus is Sneltaxi goedkoper. Voor x > 6 ligt de rechte van Voordelig lager (bij x = 10: Sneltaxi €25, Voordelig €23), dus is Voordelig goedkoper. De rechten zijn snijdend, niet evenwijdig, want de hellingen 2 en 1,5 verschillen.

## B2 · Sneller klaar?

**Extra opgave:** Bepaal voor welke waarde van k de rechten y = kx + 2 en y = −3x + 5 loodrecht op elkaar staan. Bereken daarna hun snijpunt exact.

*Uitwerking:* Loodrecht betekent k · (−3) = −1, dus k = 1/3. Gelijkstellen: (1/3)x + 2 = −3x + 5. Vermenigvuldig met 3: x + 6 = −9x + 15 → 10x = 9 → x = 9/10. Dan y = (1/3)(9/10) + 2 = 3/10 + 2 = 23/10. Het snijpunt is (9/10; 23/10). Controle met de tweede rechte: −3 · 9/10 + 5 = −27/10 + 50/10 = 23/10.

## C1 · Exitticket

**Vraag:** Wat is de onderlinge ligging van de rechten f(x) = 4x − 1 en g(x) = −1/4 x + 3?

**Juiste antwoord: keuze 4 · Loodrecht.** De richtingscoëfficiënten zijn 4 en −1/4, en 4 · (−1/4) = −1. De rechten snijden elkaar dus loodrecht. (Het snijpunt ligt op x = 16/17 en y = 47/17, binnen het venster.)

**Waarom de afleiders fout zijn:**
- **Keuze 1 · Evenwijdig (verschillend):** de leerling denkt dat tegengestelde tekens (4 en −1/4) bij evenwijdige rechten horen of vergeet dat gelijke hellingen nodig zijn; evenwijdige rechten hebben dezelfde richtingscoëfficiënt.
- **Keuze 2 · Samenvallend:** de leerling verwart ‘verschillende coëfficiënten’ met dezelfde rechte; samenvallende rechten hebben evenredige vergelijkingen en dezelfde helling, wat hier niet zo is.
- **Keuze 3 · Snijdend, maar niet loodrecht:** de leerling ziet dat de hellingen verschillen en dus dat de rechten snijden, maar controleert het product 4 · (−1/4) = −1 niet (of vergeet dat het product −1 loodrechte stand betekent).

## C2 · Doelen

- **Ik kan de onderlinge ligging van twee rechten bepalen als snijdend, evenwijdig of samenvallend.** Bewijs: B1-opgaven 1 en 2; B2-opgaven 1, 2 en 6; C1.
- **Ik kan twee rechten controleren op loodrechte stand met richtingsvectoren, normaalvectoren of richtingscoëfficiënten.** Bewijs: B1-opgaven 3 en 5; B2-opgaven 1, 3 en de extra opgave; C1.
- **Ik kan het snijpunt van twee snijdende rechten berekenen door het stelsel op te lossen.** Bewijs: B1-opgave 4; B2-opgaven 3, 4, 5 en de extra opgave; C1 (snijpunt op de figuur).
