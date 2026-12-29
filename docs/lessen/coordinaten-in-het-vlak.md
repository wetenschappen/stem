# Coördinaten in het vlak

**Bordtitel:** *Hoe lees en plaats je punten met coördinaten in het vlak?*  
**Route:** `/stem/lessen/coordinaten-in-het-vlak/` · **Lesdata:** `src/lessons/coordinaten-in-het-vlak.js`  
**Tijd:** A 15 min · B 30 min · C 5 min

Leerplandoel: LPD 28 · Coördinaten in het vlak. Dit geldt voor alle leerlingen van de 1e graad A-stroom (leerplan I-Wis-a, verplicht doel I-Wis-a:28).

## Benodigde middelen

- **Projectie:** een computer met browser en een beamer of groot scherm voor het ABC-bord.
- **Leerlingen:** schrift (liefst ruitjes), potlood, lat of geodriehoek.
- **Niet nodig:** rekenmachine, handboek of eigen toestellen.

## A1 · Voorkennis

**Vraag 1 · `coordinaten`:** Wat betekent het koppel (4; −2) als coördinaten van een punt P in het vlak? Hoe vind je P in een assenstelsel?

*Modelantwoord:* De x-coördinaat is 4: ga 4 eenheden naar rechts langs de x-as. De y-coördinaat is −2: ga daarna 2 eenheden naar beneden, evenwijdig met de y-as. P ligt dus 4 eenheden rechts en 2 eenheden onder de oorsprong, in het vierde kwadrant.

**Vraag 2 · `assen`:** Welke coördinaten heeft de oorsprong O? Wat weet je van de x-coördinaat van elk punt op de y-as?

*Modelantwoord:* De oorsprong is het snijpunt van de x-as en de y-as: O(0; 0). Elk punt op de y-as ligt op de verticale as, dus daar is de x-coördinaat 0: een punt op de y-as heeft de vorm (0; y).

## A2 · Presentatie

De presentatie opent met de vaste afspraken en daarna volgen deze dia’s:

1. **Titel — Coördinaten in het vlak.** Elk punt krijgt een koppel (x; y): eerst horizontaal, dan verticaal.
2. **Denkvraag — Waar ligt P(−3; 2)?** Het punt P heeft x = −3 en y = 2. In welk kwadrant ligt P? *Antwoord:* in het tweede kwadrant, want x = −3 ligt links van de y-as (negatief) en y = 2 ligt boven de x-as (positief).
3. **Definitie — De coördinaten van een punt.** De x-coördinaat is de horizontale verplaatsing vanaf de y-as (positief rechts, negatief links); de y-coördinaat is de verticale verplaatsing vanaf de x-as (positief omhoog, negatief omlaag). Je schrijft altijd eerst x en dan y: P(x; y). Op de x-as is y = 0, op de y-as is x = 0, en de oorsprong is O(0; 0). Voorbeelden: A(3; 2) (3 rechts, 2 omhoog, eerste kwadrant) en B(−3; 2) (3 links, 2 omhoog, tweede kwadrant).
4. **Eigenschappen — De vier kwadranten.** Eerste kwadrant: x > 0 en y > 0 (rechtsboven). Tweede kwadrant: x < 0 en y > 0 (linksboven). Derde kwadrant: x < 0 en y < 0 (linksonder). Vierde kwadrant: x > 0 en y < 0 (rechtsonder). Ligt een punt op een as (x = 0 of y = 0), dan hoort het bij geen enkel kwadrant.
5. **Praktijk — Coördinaten buiten de les.** Op een plattegrond en op een schaakbord gebruik je dezelfde dubbele aanduiding: eerst de horizontale plaats, daarna de verticale plaats. Voorbeeld: veld d4 staat in kolom d en rij 4. Verwissel je de volgorde, dan kom je op een ander punt of een ander veld terecht.
6. **Stappen — Zo lees je een punt af.** (1) Zoek de positie op de horizontale as: de x-coördinaat. (2) Zoek de positie op de verticale as: de y-coördinaat. (3) Noteer als (x; y). (4) Controleer: vanaf O eerst x horizontaal en dan y verticaal.
7. **Uitgewerkt voorbeeld — Het punt T(−2; 3).** x = −2: start in O en ga 2 eenheden naar links langs de x-as. y = 3: ga van daar 3 eenheden omhoog, evenwijdig met de y-as. Zo krijg je T(−2; 3) in het tweede kwadrant. Merk op: (−2; 3) ≠ (3; −2), want de volgorde is belangrijk.
8. **Samenvatting — Onthoud.** P(x; y): eerst x, dan y. Kwadranten: (+, +), (−, +), (−, −), (+, −). Op de x-as is y = 0; op de y-as is x = 0; de oorsprong is O(0; 0).

## B1 · Leerlab

Het lab gebruikt het nieuwe labtype `vector`. Per opgave typt de leerling bij **point** twee getallen in de velden `x =` en `y =` (klassen `.vector-lab__x` en `.vector-lab__y`), of kiest hij bij **choice** een van de knoppen. De figuur toont een assenstelsel met raster, beide assen en de aangeduide punt(en). **Controleer** geeft `Juist!` met uitleg of `Niet juist.` met een hint; lege invoer meldt `Typ een getal.`.

1. **`punt-p` (point) · Lees de coördinaten van punt P af.** Figuur: P ligt op (3; 2).  
   *Juist antwoord:* x = 3, y = 2, dus P(3; 2).  
   *Waarom een fout antwoord typisch is:* wie eerst verticaal naar boven telt en dan horizontaal, noteert (2; 3) en verwisselt x en y. Wie links en rechts omwisselt, komt op (−3; 2), het spiegelbeeld over de y-as.
2. **`punt-q` (point) · Lees de coördinaten van punt Q af.** Figuur: Q ligt op (−2; −1).  
   *Juist antwoord:* x = −2, y = −1, dus Q(−2; −1).  
   *Waarom een fout antwoord typisch is:* Q ligt links van de y-as en onder de x-as, dus beide coördinaten zijn negatief. Wie het minteken bij één coördinaat vergeet, krijgt (−2; 1) of (2; −1): een punt in een ander kwadrant.
3. **`kwadrant` (choice) · In welk kwadrant ligt het punt P(−3; 2)?**  
   *Juist antwoord:* tweede kwadrant (keuze 2). x = −3 is links van de y-as en y = 2 is boven de x-as.  
   *Waarom een fout antwoord typisch is:* wie alleen de absolute waarden bekijkt of de tekens omdraait, kiest het eerste of vierde kwadrant. Het teken van x bepaalt links/rechts en het teken van y bepaalt onder/boven.
4. **`punt-s` (point) · Lees de coördinaten van punt S af. S ligt op de x-as.** Figuur: S ligt op (−3; 0).  
   *Juist antwoord:* x = −3, y = 0, dus S(−3; 0).  
   *Waarom een fout antwoord typisch is:* wie denkt dat een punt op de x-as altijd een coördinaat (0; −3) heeft, verwisselt de assen. Op de x-as is de y-coördinaat 0; op de y-as is de x-coördinaat 0.

## B2 · Verplichte opdrachten

**1. Plattegrond van een speeltuin.** I(2; 1), S(−3; 4), B(0; −2): in welk kwadrant of op welke as?  
*Uitwerking:* I(2; 1): x > 0 en y > 0 → eerste kwadrant. S(−3; 4): x < 0 en y > 0 → tweede kwadrant. B(0; −2): x = 0 → ligt op de y-as (niet in een kwadrant).

**2. Punten plaatsen.** Teken een assenstelsel van −5 tot 5 in beide richtingen en zet A(−4; 3), B(2; 5), C(4; −1) en D(−1; −3) erin, met het kwadrant.  
*Uitwerking:* A(−4; 3): 4 links en 3 omhoog → tweede kwadrant. B(2; 5): 2 rechts en 5 omhoog → eerste kwadrant. C(4; −1): 4 rechts en 1 omlaag → vierde kwadrant. D(−1; −3): 1 links en 3 omlaag → derde kwadrant. Controle: alle x- en y-waarden liggen tussen −5 en 5.

**3. P(−3; 0), Q(0; 4), R(0; 0).** Leg uit of het punt in een kwadrant ligt of op een as.  
*Uitwerking:* P(−3; 0) heeft y = 0: P ligt op de x-as, 3 eenheden links van O. Q(0; 4) heeft x = 0: Q ligt op de y-as, 4 eenheden boven O. R(0; 0) is de oorsprong, het snijpunt van beide assen. Geen van de drie ligt in een kwadrant.

**4. Punt 2 links en 5 onder.** Schrijf de coördinaten en het kwadrant.  
*Uitwerking:* 2 eenheden links van de y-as geeft x = −2; 5 eenheden onder de x-as geeft y = −5. Het punt is (−2; −5) en ligt in het derde kwadrant.

**5. Schaakbord.** Kolommen a–h van links naar rechts, rijen 1–8 van onder naar boven. Welk veld ligt 3 kolommen rechts van a en 4 rijen boven 1? Leg het verband met (x; y) uit.  
*Uitwerking:* 3 kolommen rechts van a is kolom d (a → b → c → d); 4 rijen boven 1 is rij 5. Het veld is d5. De kolom komt overeen met de x-coördinaat (horizontaal) en de rij met de y-coördinaat (verticaal). Merk op dat het schaakbord de volgorde kolom-rij gebruikt, net zoals (x; y) eerst horizontaal en dan verticaal neemt.

**6. Foutenanalyse.** Een leerling schrijft voor een punt 3 eenheden boven de oorsprong op de y-as: (3; 0). Wat is fout?  
*Uitwerking:* Het punt ligt op de y-as, dus de x-coördinaat is 0 en de y-coördinaat is 3: het juiste punt is (0; 3). De leerling plaatste de 3 op de x-coördinaat en koos y = 0, waardoor hij het snijpunt met de x-as beschrijft. De volgorde (x; y) is belangrijk: horizontalen eerst, verticaal daarna.

## B2 · Sneller klaar?

**Extra opgave:** Punt K heeft x = −2 en een positieve y-coördinaat die het dubbele is van de absolute waarde van x. Geef K en het kwadrant. Wat gebeurt er met het kwadrant als je de twee coördinaten verwisselt?

*Uitwerking:* |x| = 2, dus y = 2 · 2 = 4 (positief). K = (−2; 4): x < 0 en y > 0, dus tweede kwadrant. Verwisselen geeft (4; −2): x > 0 en y < 0, dus vierde kwadrant. Het verwisselen van de coördinaten spiegelt het punt over de rechte y = x en kan het kwadrant veranderen.

## C1 · Exitticket

**Vraag:** Welke coördinaten heeft het punt dat 4 eenheden links van de y-as en 3 eenheden onder de x-as ligt?

**Juiste antwoord: keuze 4 · (−4; −3).** 4 eenheden links van de y-as geeft x = −4; 3 eenheden onder de x-as geeft y = −3. Het punt ligt in het derde kwadrant.

**Waarom de afleiders fout zijn:**
- **Keuze 1 · (4; −3):** de leerling vergeet dat links van de y-as een negatieve x-coördinaat betekent (of verwart links met rechts). Het punt (4; −3) ligt in het vierde kwadrant.
- **Keuze 2 · (−3; −4):** de leerling verwisselt de twee coördinaten: hij gebruikt de verticale afstand 3 voor x en de horizontale afstand 4 voor y.
- **Keuze 3 · (−4; 3):** de x-coördinaat is juist, maar de leerling plaatst het punt boven de x-as in plaats van eronder; (−4; 3) ligt in het tweede kwadrant.

## C2 · Doelen

- **Ik kan coördinaten aflezen uit een assenstelsel en ze in de juiste volgorde noteren.** Bewijs: B1-opgaven 1, 2 en 4; B2-opgaven 1–4; C1.
- **Ik kan een punt plaatsen bij gegeven coördinaten en het kwadrant benoemen.** Bewijs: B1-opgave 3; B2-opgaven 2–4 en de extra opgave; C1.
- **Ik kan uitleggen wat de coördinaten betekenen van een punt op de assen of in de oorsprong.** Bewijs: B1-opgave 4; B2-opgaven 3 en 6; C1.
