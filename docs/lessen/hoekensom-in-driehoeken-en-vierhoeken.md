# Hoekensom in driehoeken en vierhoeken

Leerplandoel: LPD 18 · Meetkundige eigenschappen in het vlak  
Geldt voor: 1e graad A-stroom, leerplan I-Wis-a (versie oktober 2024)  
Lesdata: `src/lessons/hoekensom-in-driehoeken-en-vierhoeken.js` · Route: `/stem/lessen/hoekensom-in-driehoeken-en-vierhoeken/`  
Bordtitel: *Hoe bereken je ontbrekende hoeken met de hoekensom van driehoeken en vierhoeken?* · Tijd: A 15 min · B 30 min · C 5 min

Officiële doeltekst bij LPD 18: “De leerlingen analyseren meetkundige objecten in het vlak met behulp van eigenschappen.”

**Extra les bij LPD 18.** In de catalogus staat bij I-Wis-a LPD 18 als eerste les `hoeken-bij-snijdende-rechten` (“Hoe bereken je een onbekende hoek bij snijdende rechten?”). Dit is een **extra les** bij hetzelfde leerplandoel: ze behandelt de hoekensom van driehoeken en vierhoeken, gelijkbenige en gelijkzijdige driehoeken en nevenhoeken bij evenwijdige rechten. De les gebruikt uitsluitend eigen materiaal en fictieve contexten.

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen:** schrift en schrijfgerei.
- **Optioneel:** een geodriehoek of gradenboog om hoeken van de figuren te controleren.
- **Niet nodig:** rekenmachine, handboek of leerlingentoestellen. Alle hoeken zijn gehele getallen in graden.
- **Toolbox:** de les heeft geen online tools.

## A1 · Voorkennis

Denktijd: 40 seconden per vraag (`thinkSeconds: 40`).

**Vraag 1 (`hoekensom`)**

*Vraag:* “Hoe groot is de som van de hoeken van een driehoek? En van een vierhoek? Leg uit hoe je een vierhoek herleidt tot driehoeken.”

*Modelantwoord (volledige redenering):*
- In een **driehoek** is de som van de drie binnenhoeken **180°**: \(\angle A + \angle B + \angle C = 180^\circ\).
- In een **vierhoek** is de som van de vier binnenhoeken **360°**: \(\angle A + \angle B + \angle C + \angle D = 360^\circ\).
- **Herleiden tot driehoeken:** je trekt één diagonaal in de vierhoek, bijvoorbeeld de diagonaal \([AC]\) in vierhoek ABCD. Die diagonaal verdeelt de vierhoek in twee driehoeken: driehoek ABC en driehoek ACD. De hoeken van beide driehoeken samen zijn precies de vier hoeken van de vierhoek. Dus:
  \[
  \angle A + \angle B + \angle C + \angle D = 180^\circ + 180^\circ = 2 \times 180^\circ = 360^\circ
  \]
- (Algemeen: een veelhoek met \(n\) hoeken kun je met diagonalen uit één hoekpunt verdelen in \(n - 2\) driehoeken, dus is de som \((n - 2) \times 180^\circ\). Voor een vierhoek: \((4 - 2) \times 180^\circ = 360^\circ\).)

**Vraag 2 (`gelijkbenig-gelijkzijdig`)**

*Vraag:* “Een gelijkbenige driehoek heeft een tophoek van 50°. Hoe groot zijn de basishoeken? En hoe groot zijn de hoeken van een gelijkzijdige driehoek?”

*Modelantwoord (volledige redenering):*
- In een **gelijkbenige driehoek** zijn twee zijden even lang (de benen); de hoeken tegenover die gelijke zijden zijn de twee **basishoeken** en ze zijn even groot. De derde hoek is de **tophoek** (tussen de twee gelijke benen).
- Gegeven: tophoek \(= 50^\circ\). De som van de drie hoeken is 180°, dus de twee basishoeken samen zijn \(180^\circ - 50^\circ = 130^\circ\). Omdat ze even groot zijn, is elke basishoek \(130^\circ : 2 = 65^\circ\).
- Controle: \(65^\circ + 65^\circ + 50^\circ = 180^\circ\). ✓ De basishoeken zijn dus elk **65°**.
- In een **gelijkzijdige driehoek** zijn alle drie de zijden even lang, dus zijn alle drie de hoeken even groot. De som is 180°, dus elke hoek is \(180^\circ : 3 = 60^\circ\). De hoeken zijn **60°, 60° en 60°**.

## A2 · Presentatie

De presentatie (*Hoekensom in driehoeken en vierhoeken*) bestaat uit zeven dia’s:

1. **Hoekensom in driehoeken en vierhoeken** (titel): ondertitel “Bereken ontbrekende hoeken met 180°, 360° en de eigenschappen van gelijkbenige driehoeken.”

2. **Kan dat?** (denkvraag / `predict`): “Kan een driehoek hoeken hebben van 70°, 70° en 40°? Hoe heet die driehoek?”
   - Onthulling: ja, want \(70^\circ + 70^\circ + 40^\circ = 180^\circ\). ✓
   - De driehoek is **gelijkbenig** (twee gelijke hoeken, en dus ook twee gelijke zijden tegenover die hoeken) en **scherphoekig** (alle hoeken zijn kleiner dan \(90^\circ\)).

3. **Hoekensom** (definitie): term “Hoekensom van een driehoek en van een vierhoek”. Uitleg: de som van de hoeken hangt af van het aantal hoeken van de figuur. Voorwaarden:
   - Driehoek: \(\angle A + \angle B + \angle C = 180^\circ\).
   - Vierhoek: \(\angle A + \angle B + \angle C + \angle D = 360^\circ\), want een diagonaal verdeelt de vierhoek in twee driehoeken (\(2 \times 180^\circ\)).
   - Gelijkbenige driehoek: de twee basishoeken zijn even groot.
   - Gelijkzijdige driehoek: drie even grote hoeken van 60°.

4. **Uitgewerkt voorbeeld: driehoek en vierhoek** (`equation-solver`):
   - \(\angle A + \angle B + \angle C = 180^\circ\) — hoekensom van een driehoek.
   - \(\angle C = 180^\circ - 70^\circ - 50^\circ = 60^\circ\) — de derde hoek van een driehoek met hoeken 70° en 50°.
     - Tussenstappen: \(70 + 50 = 120\); \(180 - 120 = 60\). Controle: \(70 + 50 + 60 = 180\). ✓
   - \(\angle A + \angle B + \angle C + \angle D = 360^\circ\) — hoekensom van een vierhoek.
   - \(\angle D = 360^\circ - 100^\circ - 80^\circ - 90^\circ = 90^\circ\) — de vierde hoek van een vierhoek met hoeken 100°, 80° en 90°.
     - Tussenstappen: \(100 + 80 + 90 = 270\); \(360 - 270 = 90\). Controle: \(100 + 80 + 90 + 90 = 360\). ✓

5. **Uitgewerkt voorbeeld: gelijkbenige driehoek** (`equation-solver`):
   - \(\angle C = 40^\circ\) — de tophoek van de gelijkbenige driehoek.
   - \(\angle A = \angle B\) — de basishoeken zijn even groot.
   - \(\angle A + \angle B = 180^\circ - 40^\circ = 140^\circ\) — de twee basishoeken samen.
   - \(\angle A = \angle B = 140^\circ : 2 = 70^\circ\) — elke basishoek is 70°.
   - Controle: \(70^\circ + 70^\circ + 40^\circ = 180^\circ\). ✓

6. **Nevenhoeken bij evenwijdige rechten** (`angle-figure`): figuur met drie stralen (0°, 115° en 180°) en een gestrekte hoek van 180° die verdeeld is in twee nevenhoeken van 115° en 65° (boog van 0° tot 115° = 115°; boog van 115° tot 180° = 65°).
   - Onderschrift: “De twee nevenhoeken meten \(115^\circ\) en \(65^\circ\): samen \(180^\circ\). Dus \(180^\circ - 115^\circ = 65^\circ\).”
   - Controle: \(115^\circ + 65^\circ = 180^\circ\). ✓

7. **Onthoud** (`summary`):
   - Driehoek: \(\angle A + \angle B + \angle C = 180^\circ\).
   - Vierhoek: \(\angle A + \angle B + \angle C + \angle D = 360^\circ\).
   - Gelijkbenige driehoek: basishoeken even groot.
   - Gelijkzijdige driehoek: drie hoeken van 60°.
   - Nevenhoeken (bij evenwijdige rechten): samen 180°.
   - Kernzin (`keyTakeaway`): “Schrijf altijd eerst de som op en vul daarna de gekende hoeken in.”

## B1 · Leerlab

Het lab **Bereken de ontbrekende hoek** (kaart `lab`, “Bekijk de figuur en bereken.”) is van het type `geometry` (`GeometryLab.vue`, figuur via `GeometryFigure.vue`).
- Opdracht aan de leerling: “Reken eerst op papier. Typ daarna het aantal graden in en druk op Controleer.”
- Bij elke opgave typt de leerling alleen het getal in het veld **Jouw antwoord** (de eenheid ° staat al naast het veld: typ **geen** gradenboog) en drukt op **Controleer**. De controle (`checkGeometryNumber` in `src/labs/geometry.js`, die de invoer met `checkArithmeticInput` uit `src/labs/arithmetic.js` als exacte breuk evalueert) vergelijkt de **exacte waarde**; een uitdrukking zoals `180 - 70 - 50` is ook geldig, een afgerond getal wordt als fout gerekend en een teken als `°` is ongeldige invoer.
- Na een fout antwoord blijft de invoer staan en verschijnt de **hint**; na een juist antwoord verschijnt de **uitleg** en klikt de leerling op **Volgende** (bij de laatste opgave: **Opnieuw**).

### Opgave 1 (`derde-hoek-driehoek`) · getal (number)

- **Opgave (letterlijk):** “In driehoek ABC meet hoek A 70° en hoek B 50°. Bereken hoek C. Typ alleen het getal in graden.”
- **Figuur (`polygon`):** driehoek ABC met A(2; 1), B(8; 1) en C(3,8; 6); hoeklabels A = “70°”, B = “50°”, C = “?”.
- **Wat de leerling typt:** alleen het getal `60` (de eenheid ° staat naast het veld).
- **Juist antwoord:** **60** (exact \(60^\circ\)). De lesdata controleren met `expected: '180 - 70 - 50'`.
- **Redenering:** de som van de hoeken van een driehoek is 180°, dus
  \[
  \angle A + \angle B + \angle C = 180^\circ \Rightarrow \angle C = 180^\circ - 70^\circ - 50^\circ = 60^\circ
  \]
  Tussenstappen: \(70 + 50 = 120\); \(180 - 120 = 60\). Controle: \(70^\circ + 50^\circ + 60^\circ = 180^\circ\). ✓
- **Hint in het lab:** “De som van de hoeken van een driehoek is 180°.”
- **Uitleg in het lab:** \(\angle C = 180^\circ - 70^\circ - 50^\circ = 60^\circ\).
- **Typische fout:** `120` (de leerling telt 70 + 50 op en vergeet dat de som 180° is in plaats van 120°). Of `250` (180 + 70, een bewerkingsteken verwisseld) of `110` (180 − 70, vergeet hoek B).

### Opgave 2 (`basishoek-gelijkbenig`) · getal (number)

- **Opgave (letterlijk):** “Driehoek ABC is gelijkbenig met |CA| = |CB|. De tophoek C meet 40°. Bereken de grootte van een basishoek (hoek A). Typ alleen het getal in graden.”
- **Figuur (`polygon`):** gelijkbenige driehoek ABC met A(3; 1), B(7; 1) en C(5; 6,5); gelijke zijden aangeduid voor CA en CB (`equalSides: [[1, 2]]`); hoeklabels C = “40°”, A = “?”, B = “?”.
- **Wat de leerling typt:** alleen het getal `70`.
- **Juist antwoord:** **70** (exact \(70^\circ\)). De lesdata controleren met `expected: '(180 - 40) / 2'`.
- **Redenering:** \(|CA| = |CB|\), dus C is de top en de zijden CA en CB zijn even lang. De hoeken daartegenover, \(\angle A\) en \(\angle B\), zijn de even grote basishoeken: \(\angle A = \angle B\).
  \[
  \angle A + \angle B = 180^\circ - \angle C = 180^\circ - 40^\circ = 140^\circ
  \]
  \[
  \angle A = \angle B = 140^\circ : 2 = 70^\circ
  \]
  Controle: \(70^\circ + 70^\circ + 40^\circ = 180^\circ\). ✓
- **Hint in het lab:** “De twee basishoeken zijn even groot en samen 180° − 40°.”
- **Uitleg in het lab:** “De basishoeken A en B zijn even groot: \(\angle A + \angle B = 180^\circ - 40^\circ = 140^\circ\). Dus \(\angle A = 140^\circ : 2 = 70^\circ\).”
- **Typische fout:** `140` (de leerling berekent de som van beide basishoeken samen en vergeet te delen door 2). Of `100`: de leerling behandelt de 40° als een basishoek en berekent de tophoek als \(180^\circ - 2 \times 40^\circ = 100^\circ\). Of `50`: de leerling trekt per ongeluk \(2 \times 40^\circ = 80^\circ\) af en deelt door 2: \((180^\circ - 80^\circ) : 2 = 50^\circ\).

### Opgave 3 (`vierde-hoek-vierhoek`) · getal (number)

- **Opgave (letterlijk):** “In vierhoek ABCD meet hoek B 90°, hoek C 100° en hoek D 80°. Bereken hoek A. Typ alleen het getal in graden.”
- **Figuur (`polygon`):** vierhoek ABCD met A(2; 1), B(8; 1), C(8; 5) en D(2; 6); hoeklabels B = “90°”, C = “100°”, D = “80°”, A = “?”.
- **Wat de leerling typt:** alleen het getal `90`.
- **Juist antwoord:** **90** (exact \(90^\circ\)). De lesdata controleren met `expected: '360 - 100 - 80 - 90'`.
- **Redenering:** de som van de hoeken van een vierhoek is 360°:
  \[
  \angle A + \angle B + \angle C + \angle D = 360^\circ
  \]
  \[
  \angle A = 360^\circ - 90^\circ - 100^\circ - 80^\circ = 90^\circ
  \]
  Tussenstappen: \(90 + 100 + 80 = 270\); \(360 - 270 = 90\). Controle: \(90^\circ + 100^\circ + 80^\circ + 90^\circ = 360^\circ\). ✓
- **Hint in het lab:** “De som van de hoeken van een vierhoek is 360°.”
- **Uitleg in het lab:** \(\angle A = 360^\circ - 90^\circ - 100^\circ - 80^\circ = 90^\circ\).
- **Typische fout:** `270` (de leerling telt de drie gekende hoeken op en vergeet ze van 360° af te trekken). Of `180` (de leerling gebruikt de som van een driehoek of vergeet hoek B = 90°: \(360 - 100 - 80 = 180\)).

### Opgave 4 (`evenwijdige-hoeken-115`) · getal (number)

- **Opgave (letterlijk):** “Twee evenwijdige rechten worden gesneden door een schuine rechte. De hoek rechtsboven bij het bovenste snijpunt meet 115°. Bereken de hoek linksboven bij hetzelfde snijpunt. Typ alleen het getal in graden.”
- **Figuur (`parallel-lines`):** twee evenwijdige horizontale rechten gesneden door een schuine snijlijn; `angles: { topRight: '115°', topLeft: '?' }`. De snijlijn loopt van rechtsonder naar linksboven: linksboven is de scherpe hoek, rechtsboven de stompe hoek. Zo stemt 115° overeen met de stompe hoek op de figuur.
- **Wat de leerling typt:** alleen het getal `65`.
- **Juist antwoord:** **65** (exact \(65^\circ\)). De lesdata controleren met `expected: '180 - 115'`.
- **Redenering:**
  - De hoek rechtsboven bij het bovenste snijpunt en de hoek linksboven bij hetzelfde snijpunt liggen langs dezelfde evenwijdige rechte en vormen samen een gestrekte hoek van 180°. Het zijn **nevenhoeken**.
  - Daarom:
    \[
    180^\circ - 115^\circ = 65^\circ
    \]
  - Controle via verwisselende buitenhoeken: linksboven (65°) is de verwisselende buitenhoek van rechtsonder (65°); rechtsboven (115°) is er de verwisselende buitenhoek van linksonder (115°). Samen langs de rechte: \(115^\circ + 65^\circ = 180^\circ\). ✓
- **Hint in het lab:** “De hoeken rechtsboven en linksboven liggen langs dezelfde rechte en vormen samen een gestrekte hoek van 180°.”
- **Uitleg in het lab:** “De hoeken rechtsboven en linksboven zijn nevenhoeken: samen \(180^\circ\). Dus \(180^\circ - 115^\circ = 65^\circ\). Controle: linksboven is verwisselend buitenhoek met rechtsonder.”
- **Typische fout:** `115` (de leerling denkt dat de twee hoeken even groot zijn, alsof het verwisselende buitenhoeken zijn; de verwisselende buitenhoek van rechtsboven is echter **linksonder**, niet linksboven). Of `245` (de leerling trekt 115° van 360° af in plaats van van 180°).

## B2 · Verplichte opdrachten

1. **“Een driehoek heeft hoeken van 85° en 45°. Bereken de derde hoek.”**

   Uitwerking:
   \[
   \angle C = 180^\circ - 85^\circ - 45^\circ = 180^\circ - 130^\circ = 50^\circ
   \]
   Controle: \(85^\circ + 45^\circ + 50^\circ = 180^\circ\). ✓ Het antwoord is **50°**.

2. **“Een gelijkbenige driehoek heeft een tophoek van 110°. Bereken de basishoeken.”**

   Uitwerking: de twee basishoeken zijn even groot en samen \(180^\circ - 110^\circ = 70^\circ\). Elke basishoek is
   \[
   70^\circ : 2 = 35^\circ
   \]
   Controle: \(110^\circ + 35^\circ + 35^\circ = 180^\circ\). ✓ De basishoeken zijn elk **35°**.

3. **“Bewijs dat alle hoeken van een gelijkzijdige driehoek 60° zijn.”**

   Bewijs: in een gelijkzijdige driehoek zijn alle drie de zijden even lang. In een driehoek liggen tegenover gelijke zijden gelijke hoeken (eigenschap van gelijkbenige driehoeken: kies telkens een andere zijde als top). Dus zijn alle drie de hoeken van de driehoek even groot; noem ze elk \(x\). De hoekensom van een driehoek is 180°:
   \[
   x + x + x = 180^\circ \Rightarrow 3x = 180^\circ \Rightarrow x = 60^\circ
   \]
   Alle drie de hoeken zijn dus \(60^\circ\). Omgekeerd: een driehoek met drie hoeken van 60° is gelijkzijdig.

4. **“Een vierhoek heeft hoeken van 120°, 70° en 90°. Bereken de vierde hoek.”**

   Uitwerking: de som van de hoeken van een vierhoek is 360°:
   \[
   \angle D = 360^\circ - 120^\circ - 70^\circ - 90^\circ = 360^\circ - 280^\circ = 80^\circ
   \]
   Tussenstappen: \(120 + 70 = 190\); \(190 + 90 = 280\); \(360 - 280 = 80\). Controle: \(120^\circ + 70^\circ + 90^\circ + 80^\circ = 360^\circ\). ✓ Het antwoord is **80°**.

5. **“Een fotolijst is een vierhoek met drie rechte hoeken. Hoe groot is de vierde hoek? Welke vierhoek kan het zijn?”**

   Uitwerking: de drie rechte hoeken zijn samen \(3 \times 90^\circ = 270^\circ\). De som van de hoeken van een vierhoek is 360°:
   \[
   \angle D = 360^\circ - 90^\circ - 90^\circ - 90^\circ = 360^\circ - 270^\circ = 90^\circ
   \]
   De vierde hoek is **90°**: alle vier de hoeken zijn recht. Zo’n vierhoek is een **rechthoek** (en het **vierkant** is daar een bijzonder geval van: een rechthoek met vier gelijke zijden). Controle: \(4 \times 90^\circ = 360^\circ\). ✓

6. **“Een leerling berekent bij een gelijkbenige driehoek met tophoek 40° de basishoek als 180° − 40° = 140°. Wat is fout? Verbeter.”**

   Wat is fout: de leerling berekent de **som van de twee basishoeken samen** (140°) en niet één basishoek. Hij vergeet dat de twee basishoeken even groot zijn en dus nog door 2 gedeeld moeten worden.

   Verbetering: in een gelijkbenige driehoek zijn de twee basishoeken even groot: \(\angle A = \angle B\).
   \[
   \angle A + \angle B = 180^\circ - 40^\circ = 140^\circ \Rightarrow \angle A = \angle B = 140^\circ : 2 = 70^\circ
   \]
   Controle: \(70^\circ + 70^\circ + 40^\circ = 180^\circ\). ✓ De basishoeken zijn **70°**.

## B2 · Sneller klaar?

**“De hoeken van een driehoek zijn 2x, 3x en 4x. Bereken x en de drie hoeken.”**

Uitwerking:
- De som van de hoeken van een driehoek is 180°:
  \[
  2x + 3x + 4x = 180^\circ
  \]
  \[
  9x = 180^\circ
  \]
  \[
  x = 180^\circ : 9 = 20^\circ
  \]
- De drie hoeken zijn dan:
  - \(2x = 2 \times 20^\circ = 40^\circ\)
  - \(3x = 3 \times 20^\circ = 60^\circ\)
  - \(4x = 4 \times 20^\circ = 80^\circ\)
- Controle: \(40^\circ + 60^\circ + 80^\circ = 180^\circ\). ✓ Alle hoeken zijn kleiner dan 90°, dus de driehoek is scherphoekig.

Het antwoord is **x = 20°** en de hoeken zijn **40°, 60° en 80°**.

## C1 · Exitticket

**Vraag:** “In driehoek PQR meet hoek P 35° en is hoek Q twee keer zo groot als hoek P. Hoe groot is hoek R?”

**Keuzes:** 1. `70°` · 2. `75°` · 3. `105°` · 4. `145°`

**Juist antwoord: keuze 2 · `75°`** (`answerIndex: 1`).

Uitwerking:
- \(\angle P = 35^\circ\).
- \(\angle Q = 2 \times \angle P = 2 \times 35^\circ = 70^\circ\).
- Hoekensom in een driehoek:
  \[
  \angle R = 180^\circ - \angle P - \angle Q = 180^\circ - 35^\circ - 70^\circ = 180^\circ - 105^\circ = 75^\circ
  \]
- Controle: \(35^\circ + 70^\circ + 75^\circ = 180^\circ\). ✓

Waarom de andere keuzes fout zijn:
- **Keuze 1 · 70°:** de leerling berekent \(\angle Q = 2 \times 35^\circ = 70^\circ\) en geeft hoek Q als antwoord in plaats van hoek R. Hij vergeet nog de hoekensom te gebruiken.
- **Keuze 3 · 105°:** de leerling berekent \(\angle P + \angle Q = 35^\circ + 70^\circ = 105^\circ\) en vergeet die som van 180° af te trekken. 105° is de som van de twee gekende hoeken, niet de derde hoek.
- **Keuze 4 · 145°:** de leerling berekent alleen \(180^\circ - 35^\circ = 145^\circ\) en vergeet dat hoek Q ook nog van de 180° afgaat (hij negeert dat \(\angle Q = 70^\circ\)).

## C2 · Doelen

- **Ik kan de hoekensom in een driehoek gebruiken om een ontbrekende hoek te berekenen.**
  Bewijs: A2 uitgewerkt voorbeeld (\(\angle C = 180^\circ - 70^\circ - 50^\circ = 60^\circ\)); B1 opgave 1 (`derde-hoek-driehoek`, juist antwoord 60); B2 opgave 1 (85° en 45° → 50°); C1 (\(\angle R = 180^\circ - 35^\circ - 70^\circ = 75^\circ\)); de extra opgave (\(2x + 3x + 4x = 180^\circ \Rightarrow x = 20^\circ\), hoeken 40°, 60°, 80°).

- **Ik kan hoeken in gelijkbenige en gelijkzijdige driehoeken berekenen.**
  Bewijs: A1 vraag 2 (tophoek 50° → basishoeken 65°; gelijkzijdig → 60°); A2 uitgewerkt voorbeeld (tophoek 40° → 70°); B1 opgave 2 (`basishoek-gelijkbenig`, juist antwoord 70); B2 opgave 2 (tophoek 110° → 35°), opgave 3 (gelijkzijdig → 60°) en opgave 6 (foutenanalyse: 140° is de som van beide basishoeken, elke basishoek is 70°).

- **Ik kan de hoekensom in een vierhoek en het verband tussen nevenhoeken gebruiken om hoeken te berekenen.**
  Bewijs: A2 uitgewerkt voorbeeld (\(\angle D = 360^\circ - 100^\circ - 80^\circ - 90^\circ = 90^\circ\)) en de dia over nevenhoeken (115° + 65° = 180°); B1 opgave 3 (`vierde-hoek-vierhoek`, juist antwoord 90) en opgave 4 (`evenwijdige-hoeken-115`, juist antwoord 65); B2 opgave 4 (80°) en opgave 5 (90°, rechthoek).
