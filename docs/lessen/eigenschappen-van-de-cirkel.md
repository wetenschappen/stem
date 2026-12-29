# Eigenschappen van de cirkel

Leerplandoel: LPD K1 · Eigenschappen van de cirkel  
Geldt voor: 2e graad doorstroomfinaliteit · B+S'' (5 uur) · keuzedeel (leerplan II-WisS''-d, versie oktober 2024)  
Lesdata: `src/lessons/eigenschappen-van-de-cirkel.js` · Route: `/stem/lessen/eigenschappen-van-de-cirkel/`  
Bordtitel: *Hoe gebruik je eigenschappen van een cirkel om lengtes en hoeken te berekenen?* · Tijd: A 15 min · B 30 min · C 5 min

Officiële doeltekst bij LPD K1: “De leerlingen gebruiken eigenschappen van de cirkel om meetkundige problemen op te lossen.”

**Keuzedeel.** LPD K1 is een keuzedeel-LPD uit leerplan II-WisS''-d (B+S'', 5 uur): het behoort tot het **keuzedeel** en is dus **niet verplicht** volgens het leerplan. Je zet deze les in wanneer je het keuzedeel “Eigenschappen van de cirkel” aanbiedt. Alle voorbeelden, opdrachten en figuren zijn eigen materiaal; de les gebruikt geen namen van scholen of personen en geen niet-publiek lesmateriaal.

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen:** schrift en schrijfgerei.
- **Voor B2 opgave 5:** passer en liniaal om het middelpunt van de cirkel door drie niet-collineaire punten te construeren.
- **Rekenmachine:** niet nodig. Alle lengtes zijn exact gekozen (5–3–4, 13–5–12, 10–6–8, 15–9–12), dus vierkantswortels zijn met de hand te berekenen.
- **Niet nodig:** handboek of leerlingentoestellen.
- **Toolbox:** de les heeft geen online tools.

## A1 · Voorkennis

Denktijd: 40 seconden per vraag (`thinkSeconds: 40`). Het antwoord wordt pas getoond na de denkpauze.

**Vraag 1 (`middelpuntshoek-omtrekshoek`)**

*Vraag:* “Wat is het verband tussen een middelpuntshoek en een omtrekshoek die op dezelfde boog staan?”

*Modelantwoord (volledige redenering):* Een **middelpuntshoek** heeft zijn hoekpunt in het middelpunt O en twee benen die de cirkel in de punten A en B snijden: \(\angle AOB\). Een **omtrekshoek** heeft zijn hoekpunt op de cirkel (hier C) en dezelfde eindpunten A en B: \(\angle ACB\). Beide hoeken onderspannen dezelfde boog AB (C ligt buiten die boog).

Volgens de eigenschap is de middelpuntshoek altijd twee keer zo groot als de omtrekshoek op dezelfde boog:

\[
\angle AOB = 2 \cdot \angle ACB \quad\Longleftrightarrow\quad \angle ACB = \tfrac{1}{2}\,\angle AOB
\]

Daarom is de omtrekshoek de **helft** van de middelpuntshoek die op dezelfde boog staat: \(\angle ACB = \frac{1}{2}\,\angle AOB\).

Voorbeeld: als de middelpuntshoek \(\angle AOB = 80^\circ\) is, dan is de omtrekshoek \(\angle ACB = 80^\circ : 2 = 40^\circ\). Controle: \(2 \times 40^\circ = 80^\circ\).

**Vraag 2 (`raaklijn`)**

*Vraag:* “Een raaklijn raakt een cirkel in punt A. Wat weet je over de hoek tussen de raaklijn en de straal OA? Waarom is een raaklijn geen snijlijn?”

*Modelantwoord (volledige redenering):*
- De raaklijn \(t\) in het raakpunt A staat **loodrecht** op de straal OA die naar het raakpunt wijst: de hoek tussen \(t\) en OA is \(90^\circ\), of \(t \perp OA\). Als de hoek niet \(90^\circ\) zou zijn, zou de rechte direct bij A de cirkel binnenkomen en ze nog in een tweede punt snijden; dan zou het geen raaklijn zijn. De loodrechte afstand van O tot de raaklijn is juist gelijk aan de straal.
- Een **raaklijn** heeft met de cirkel **precies één gemeenschappelijk punt**: het raakpunt A. Een **snijlijn** heeft met de cirkel **twee gemeenschappelijke punten** (de rechte loopt door de cirkel). Daarom is een raaklijn geen snijlijn.

## A2 · Presentatie

De presentatie (*Eigenschappen van de cirkel*) bestaat uit zeven dia’s:

1. **Eigenschappen van de cirkel** (titel): ondertitel “Middelpuntshoek en omtrekshoek, apothema en koorde, raaklijn en raaklijnstukken.” Overzicht van de drie thema’s van de les.

2. **Hoe lang is de koorde?** (denkvraag / `predict`): “Een cirkel heeft straal 5 cm. Een koorde ligt op 3 cm van het middelpunt. Hoe lang is de koorde?”
   - Onthulling: de loodrechte vanuit O naar de koorde (het **apothema**) deelt de koorde in twee gelijke stukken. Zo ontstaat een rechthoekige driehoek met schuine zijde \(r = 5\) cm, rechthoekszijde \(d = 3\) cm en de andere rechthoekszijde de halve koorde.
   - Halve koorde: \(\sqrt{5^2-3^2}=\sqrt{25-9}=\sqrt{16}=4\) cm.
   - Volledige koorde: \(2 \times 4 = 8\) cm.
   - Controle met Pythagoras: \(3^2 + 4^2 = 9 + 16 = 25 = 5^2\). ✓

3. **Eigenschappen van de cirkel** (`properties`): vijf eigenschappen:
   - **Drie punten:** door drie niet-collineaire punten gaat juist één cirkel. Het middelpunt is het snijpunt van de middelloodlijnen van de verbindingslijnstukken.
   - **Apothema en koorde:** het apothema is de loodrechte afstand van het middelpunt O tot een koorde. Het deelt de koorde in twee gelijke stukken:
     \[
     r^2 = d^2 + \left(\frac{k}{2}\right)^2
     \]
     met \(r\) de straal, \(d\) het apothema en \(k\) de lengte van de koorde.
   - **Middelpuntshoek en omtrekshoek:** een middelpuntshoek is twee keer zo groot als de omtrekshoek die op dezelfde boog staat: \(\angle AOB = 2 \cdot \angle ACB\).
   - **Raaklijn:** de raaklijn in A staat loodrecht op de straal OA.
   - **Twee raaklijnen:** de twee raaklijnstukken vanuit een punt P buiten de cirkel aan dezelfde cirkel zijn even lang.

4. **Uitgewerkt voorbeeld: hoeken** (`equation-solver`): gegeven \(\angle AOB = 130^\circ\), bereken \(\angle ACB\).
   - \(\angle AOB = 130^\circ\) — de middelpuntshoek op boog AB.
   - \(\angle ACB = \frac{1}{2}\cdot\angle AOB\) — de omtrekshoek op dezelfde boog is de helft.
   - \(\angle ACB = \frac{130^\circ}{2} = 65^\circ\) — dus 65°.
   - Tussenstap: \(130 : 2 = 65\). Controle: \(2 \times 65^\circ = 130^\circ = \angle AOB\). ✓

5. **Uitgewerkt voorbeeld: koorde en apothema** (`equation-solver`): straal \(r = 5\) cm, apothema \(d = 3\) cm, bereken de koorde \(k\).
   - \(r^2 = d^2 + \left(\frac{k}{2}\right)^2\) — Pythagoras in de halve driehoek met straal \(r\), apothema \(d\) en halve koorde \(k/2\).
   - \(5^2 = 3^2 + \left(\frac{k}{2}\right)^2\) — invullen: \(r = 5\) cm en \(d = 3\) cm.
   - \(\left(\frac{k}{2}\right)^2 = 25 - 9 = 16\) — dus is \(k/2 = 4\) cm (want \(\sqrt{16}=4\) en een lengte is positief).
   - \(k = 2 \cdot 4 = 8\ \text{cm}\) — de volledige koorde is 8 cm.
   - Controle: \(3^2 + 4^2 = 9 + 16 = 25 = 5^2\). ✓

6. **Uitgewerkt voorbeeld: raaklijnstuk** (`equation-solver`): van P buiten de cirkel is OP = 10 cm en straal OA = 6 cm; bereken het raaklijnstuk AP.
   - \(OA \perp AP\) — de raaklijn in A staat loodrecht op de straal OA, dus driehoek OAP is rechthoekig in A.
   - \(OP^2 = OA^2 + AP^2\) — Pythagoras in de rechthoekige driehoek OAP; OP is de schuine zijde.
   - \(10^2 = 6^2 + AP^2\) — invullen: \(OP = 10\) cm en \(OA = 6\) cm.
   - \(AP = \sqrt{100 - 36} = \sqrt{64} = 8\ \text{cm}\) — het raaklijnstuk meet 8 cm.
   - Controle: \(6^2 + 8^2 = 36 + 64 = 100 = 10^2\). ✓

7. **Onthoud** (`summary`): samenvatting in vijf punten:
   - Door drie niet-collineaire punten gaat juist één cirkel.
   - Het apothema staat loodrecht op de koorde en deelt ze in twee gelijke stukken: \(r^2 = d^2 + (k/2)^2\).
   - Omtrekshoek = ½ · middelpuntshoek op dezelfde boog.
   - Raaklijn ⊥ straal in het raakpunt.
   - De twee raaklijnstukken vanuit één punt zijn even lang.
   - Kernzin (`keyTakeaway`): “Zoek bij elke opgave de rechthoekige driehoek of de boog die bij beide hoeken hoort.”

## B1 · Leerlab

Het lab **Bereken met de eigenschappen van de cirkel** (kaart `lab`, “Bekijk de cirkel en bereken.”) is van het type `geometry` (`GeometryLab.vue`, figuur via `GeometryFigure.vue`).
- Opdracht aan de leerling: “Reken eerst op papier. Typ daarna je antwoord of kies de juiste eigenschap en druk op Controleer.”
- Bij een getalopgave typt de leerling het antwoord in het veld **Jouw antwoord** en drukt op **Controleer**. De eenheid (° of cm) staat al naast het veld: de leerling typt **alleen het getal** (zonder eenheid en zonder °).
- De controle (`checkGeometryNumber` in `src/labs/geometry.js`, die de invoer met `checkArithmeticInput` uit `src/labs/arithmetic.js` als exacte breuk evalueert) vergelijkt de **exacte waarde**: `65`, `65,0` en `130/2` zijn bijvoorbeeld allemaal juist. Een afgerond getal wordt als fout gerekend, en een teken als `°` is ongeldige invoer (het lab meldt: ‘Onbekend teken "°".’).
- Na een fout antwoord blijft de invoer staan en verschijnt de **hint**; na een juist antwoord verschijnt de **uitleg** en klikt de leerling op **Volgende** (bij de laatste opgave: **Opnieuw**).
- Bij een keuzevraag klikt de leerling eerst een antwoordknop (genummerd 1–4) en daarna op **Controleer**.

### Opgave 1 (`middelpuntshoek-130`) · getal (number)

- **Opgave (letterlijk):** “De middelpuntshoek AOB meet 130°. Bereken de omtrekshoek ACB die op dezelfde boog AB staat. Typ alleen het getal in graden.”
- **Figuur (`circle`):** cirkel met middelpunt O en punten A (0°), B (130°) en C (250°) op de cirkel; lijnstukken OA, OB, CA en CB; hoek bij O tussen A en B gelabeld “130°”, hoek bij C tussen A en B gelabeld “?”.
- **Wat de leerling typt:** alleen het getal `65` (de eenheid ° staat naast het veld).
- **Juist antwoord:** **65** (exact \(65^\circ\)). De lesdata controleren met `expected: '130 / 2'`; \(130/2 = 65\).
- **Redenering:** \(\angle AOB\) (middelpuntshoek) en \(\angle ACB\) (omtrekshoek) staan op dezelfde boog AB. De omtrekshoek is de helft van de middelpuntshoek:
  \[
  \angle ACB = \frac{1}{2}\cdot\angle AOB = \frac{130^\circ}{2} = 65^\circ
  \]
  Controle: \(2 \times 65^\circ = 130^\circ\). ✓
- **Hint in het lab:** “De omtrekshoek is de helft van de middelpuntshoek die op dezelfde boog staat.”
- **Uitleg in het lab:** \(\angle ACB = \frac{1}{2}\cdot\angle AOB = \frac{130^\circ}{2} = 65^\circ\).
- **Typische fout:** het antwoord `260` (de leerling verdubbelt in plaats van te halveren en verwisselt zo middelpuntshoek en omtrekshoek: \(2 \times 130 = 260\)). Of `130`: de leerling neemt dezelfde waarde over en vergeet de factor ½.

### Opgave 2 (`koorde-apothema`) · getal (number)

- **Opgave (letterlijk):** “Een cirkel heeft straal 5 cm. De afstand van het middelpunt O tot de koorde AB (het apothema) is 3 cm. Bereken de lengte van de koorde AB. Typ alleen het getal in cm.”
- **Figuur (`circle`):** cirkel met middelpunt O; punten A (126,87°) en B (233,13°) op de cirkel; lijnstukken AB (de koorde), OA en OB (de stralen).
- **Wat de leerling typt:** alleen het getal `8` (de eenheid cm staat naast het veld).
- **Juist antwoord:** **8** (exact \(8\) cm). De lesdata controleren met `expected: '2 * sqrt(5^2 - 3^2)'`; \(2\cdot\sqrt{25-9}=2\cdot 4=8\).
- **Redenering:**
  1. Het apothema \(d\) staat loodrecht op de koorde en deelt de koorde in twee gelijke stukken. Er ontstaat een rechthoekige driehoek met schuine zijde \(r = 5\) cm, rechthoekszijde \(d = 3\) cm en de halve koorde als tweede rechthoekszijde.
  2. Pythagoras: \(r^2 = d^2 + (\text{halve koorde})^2\).
  3. \((\text{halve koorde})^2 = 5^2 - 3^2 = 25 - 9 = 16\).
  4. Halve koorde \(= \sqrt{16} = 4\) cm.
  5. Volledige koorde: \(k = 2 \times 4 = 8\) cm.
  - Controle: \(3^2 + 4^2 = 9 + 16 = 25 = 5^2\). ✓
- **Hint in het lab:** “Het apothema staat loodrecht op de koorde en deelt ze in twee gelijke stukken. Gebruik Pythagoras: \(r^2 = d^2 + (\text{halve koorde})^2\).”
- **Uitleg in het lab:** “De halve koorde is \(\sqrt{5^2 - 3^2} = \sqrt{25 - 9} = \sqrt{16} = 4\ \text{cm}\). De volledige koorde is \(2 \times 4 = 8\ \text{cm}\).”
- **Typische fout:** `4` (de leerling berekent de halve koorde en vergeet te verdubbelen). Of `34`: de leerling telt de kwadraten op in plaats van ze af te trekken: \((\text{halve koorde})^2 = 5^2 + 3^2 = 34\) (en \(\sqrt{34} \approx 5{,}83\) is geen exact getal, dus `sqrt(34)` wordt door het lab zelfs als ongeldige invoer geweigerd). De koorde moet bovendien kleiner zijn dan de middellijn \(2r = 10\) cm.

### Opgave 3 (`raaklijn-eigenschap`) · keuze (choice)

- **Opgave (letterlijk):** “Welke eigenschap geldt voor de raaklijn t in het punt A aan de cirkel?”
- **Figuur (`circle`):** cirkel met middelpunt O; punten A (0°) en B (120°); lijnstuk OA; raaklijn \(t\) in A (`tangentAt: 'A'`).
- **Keuzes (in volgorde):**
  1. De raaklijn t staat loodrecht op de straal OA.
  2. De raaklijn t is evenwijdig met de straal OA.
  3. De raaklijn t gaat door het middelpunt O.
  4. De raaklijn t snijdt de cirkel in twee punten.
- **Wat de leerling kiest:** **keuze 1** (“De raaklijn t staat loodrecht op de straal OA.”), daarna op **Controleer**. Juiste index: `answerIndex: 0`.
- **Redenering:** Een raaklijn raakt de cirkel in precies één punt: het raakpunt A. Daar staat de raaklijn loodrecht op de straal naar het raakpunt: \(t \perp OA\), dus de hoek tussen \(t\) en OA is \(90^\circ\).
- **Hint in het lab:** “Vergelijk de richting van t met de richting van de straal OA.”
- **Uitleg in het lab:** “Een raaklijn raakt de cirkel in precies één punt: het raakpunt A. Daar staat de raaklijn loodrecht op de straal naar het raakpunt: \(t \perp OA\).”
- **Typische fouten bij de andere keuzes:**
  - Keuze 2 (**evenwijdig**): de leerling verwart “raakt” met “loopt langs dezelfde richting”. Een rechte door A evenwijdig met OA zou juist de rechte OA zelf zijn; die gaat door het middelpunt O en snijdt de cirkel in twee punten (A en het andere uiteinde van de diameter). Dat is een snijlijn, geen raaklijn.
  - Keuze 3 (**door het middelpunt O**): dan is de rechte een middellijn (een snijlijn door het middelpunt) met twee snijpunten met de cirkel, niet een raaklijn. De afstand van O tot een raaklijn is de straal, niet 0.
  - Keuze 4 (**snijdt de cirkel in twee punten**): dat is precies de definitie van een snijlijn. Een raaklijn heeft maar één gemeenschappelijk punt met de cirkel: A.

### Opgave 4 (`twee-raaklijnen`) · getal (number)

- **Opgave (letterlijk):** “Vanuit een punt P buiten de cirkel vertrekken twee raaklijnen aan de cirkel met straal 6 cm. De afstand OP is 10 cm. Hoe lang is één raaklijnstuk van P tot het raakpunt? Typ alleen het getal in cm.”
- **Figuur (`circle`):** cirkel met middelpunt O; punten A (0°) en B (120°); lijnstuk OA; raaklijn in A. P ligt op de raaklijn buiten de cirkel; \(|OP| = 10\) cm en de straal is 6 cm.
- **Wat de leerling typt:** alleen het getal `8` (de eenheid cm staat naast het veld).
- **Juist antwoord:** **8** (exact \(8\) cm). De lesdata controleren met `expected: 'sqrt(10^2 - 6^2)'`; \(\sqrt{100-36}=\sqrt{64}=8\).
- **Redenering:**
  1. De raaklijn in A staat loodrecht op de straal OA, dus driehoek OAP is rechthoekig in A: \(\angle OAP = 90^\circ\).
  2. De schuine zijde is OP = 10 cm (tegenover de rechte hoek), de rechthoekszijde is OA = 6 cm. De gevraagde zijde is AP.
  3. Pythagoras: \(OP^2 = OA^2 + AP^2\).
  4. \(AP^2 = OP^2 - OA^2 = 10^2 - 6^2 = 100 - 36 = 64\).
  5. \(AP = \sqrt{64} = 8\) cm.
  - Controle: \(6^2 + 8^2 = 36 + 64 = 100 = 10^2\). ✓
  - De twee raaklijnstukken vanuit P aan dezelfde cirkel zijn even lang: elk raaklijnstuk meet 8 cm.
- **Hint in het lab:** “De raaklijn staat loodrecht op de straal. Je krijgt een rechthoekige driehoek met schuine zijde OP = 10 cm en rechthoekszijde OA = 6 cm.”
- **Uitleg in het lab:** “In de rechthoekige driehoek OAP is \(\angle OAP = 90^\circ\), \(OA = 6\ \text{cm}\) en \(OP = 10\ \text{cm}\). Pythagoras: \(AP^2 = 10^2 - 6^2 = 100 - 36 = 64\), dus \(AP = 8\ \text{cm}\). De twee raaklijnstukken vanuit P zijn even lang: elk 8 cm.”
- **Typische fout:** `4` (de leerling trekt de lengtes af: \(10 - 6 = 4\) in plaats van de kwadraten af te trekken en dan de vierkantswortel te nemen). Of `136` (de leerling telt de kwadraten op: \(10^2 + 6^2 = 136\) en denkt dat AP de schuine zijde is; dan is AP groter dan OP, wat niet kan omdat OP de schuine zijde is).

## B2 · Verplichte opdrachten

1. **“De middelpuntshoek op boog AB meet 80°. Hoe groot is de omtrekshoek die op boog AB staat?”**

   Uitwerking: de omtrekshoek is de helft van de middelpuntshoek op dezelfde boog:
   \[
   \angle ACB = \tfrac{1}{2}\cdot\angle AOB = \frac{80^\circ}{2} = 40^\circ
   \]
   Controle: \(2 \times 40^\circ = 80^\circ\). Het antwoord is **40°**.

2. **“Een omtrekshoek meet 37°. Hoe groot is de middelpuntshoek die op dezelfde boog staat?”**

   Uitwerking: nu is de middelpuntshoek het dubbele van de omtrekshoek:
   \[
   \angle AOB = 2 \cdot \angle ACB = 2 \times 37^\circ = 74^\circ
   \]
   Controle: \(74^\circ : 2 = 37^\circ\). Het antwoord is **74°**.

3. **“Een ronde plaat heeft straal 13 cm. Een koorde ligt 5 cm van het middelpunt. Hoe lang is de koorde?”**

   Uitwerking: het apothema \(d = 5\) cm staat loodrecht op de koorde en deelt ze in twee gelijke stukken. Pythagoras in de halve driehoek met straal \(r = 13\) cm en apothema \(d = 5\) cm:
   \[
   \left(\frac{k}{2}\right)^2 = r^2 - d^2 = 13^2 - 5^2 = 169 - 25 = 144
   \]
   Halve koorde: \(\sqrt{144} = 12\) cm. Volledige koorde: \(k = 2 \times 12 = 24\) cm.
   Controle: \(5^2 + 12^2 = 25 + 144 = 169 = 13^2\). ✓ Het antwoord is **24 cm**.

4. **“Vanuit een punt P buiten een cirkel met straal 9 cm is OP = 15 cm. Hoe lang is een raaklijnstuk van P aan de cirkel?”**

   Uitwerking: in het raakpunt A staat de raaklijn loodrecht op de straal OA, dus driehoek OAP is rechthoekig in A met schuine zijde OP = 15 cm en rechthoekszijde OA = 9 cm. Dan geldt:
   \[
   AP^2 = OP^2 - OA^2 = 15^2 - 9^2 = 225 - 81 = 144
   \]
   \(AP = \sqrt{144} = 12\) cm.
   Controle: \(9^2 + 12^2 = 81 + 144 = 225 = 15^2\). ✓ De twee raaklijnstukken vanuit P zijn even lang: elk **12 cm**.

5. **“Door drie niet-collineaire punten A, B en C gaat precies één cirkel. Hoe vind je het middelpunt met passer en liniaal?”**

   Uitwerking/redenering: het middelpunt O van de cirkel is het snijpunt van de **middelloodlijnen** van de verbindingslijnstukken van de drie punten.
   - **Waarom:** een punt ligt op gelijke afstand van A en B precies wanneer het op de middelloodlijn van \([AB]\) ligt. Het middelpunt moet even ver van A als van B liggen (allebei op de cirkel), dus O ligt op de middelloodlijn van \([AB]\). Evenzo ligt O op de middelloodlijn van \([BC]\). Het snijpunt van beide middelloodlijnen is dus het enige punt dat even ver van A, B en C ligt.
   - **Constructie met passer en liniaal voor de middelloodlijn van \([AB]\):**
     1. Zet de passer in A en trek een cirkelboog met een straal groter dan de helft van \(|AB|\).
     2. Zet de passer met dezelfde opening in B en trek een tweede boog die de eerste in twee punten snijdt.
     3. Verbind die twee snijpunten met de liniaal. Die rechte is de middelloodlijn van \([AB]\).
   - **Herhaal** de constructie voor \([BC]\) (of voor \([AC]\)). Het **snijpunt** van de twee middelloodlijnen is het middelpunt **O**.
   - De **straal** is de afstand \(OA = OB = OC\): zet de passer in O en in A en trek de cirkel; die gaat dan ook door B en C.
   - Omdat A, B en C niet collineair zijn, zijn de twee middelloodlijnen niet evenwijdig en snijden ze elkaar in juist één punt.

6. **“Een leerling zegt: de raaklijn in A staat evenwijdig met de straal OA. Wat is fout? Verbeter.”**

   Wat is fout: de raaklijn in A staat **loodrecht** op de straal OA, niet evenwijdig. De hoek tussen de raaklijn en de straal OA is \(90^\circ\). Een rechte door A die evenwijdig is met OA zou de rechte OA zelf zijn (de rechte door A en O): dat is een middellijn, een snijlijn met twee snijpunten met de cirkel, en zeker geen raaklijn.

   Verbetering: \(t \perp OA\) in het raakpunt A, dus \(\angle(t, OA) = 90^\circ\). Bovendien heeft een raaklijn precies één gemeenschappelijk punt met de cirkel, het raakpunt A; de rechte OA heeft twee gemeenschappelijke punten met de cirkel (A en het andere uiteinde van de middellijn).

## B2 · Sneller klaar?

**“Twee raaklijnen vanuit P met r = 9 cm en OP = 15 cm vormen met O en de raakpunten A en B de vierhoek OAPB. Bereken de omtrek van OAPB.”**

Uitwerking:
- Zie B2 opgave 4: de raaklijnstukken vanuit P zijn even lang en \(AP = BP = \sqrt{15^2 - 9^2} = \sqrt{225 - 81} = \sqrt{144} = 12\) cm.
- De stralen zijn \(OA = OB = r = 9\) cm.
- De vierhoek OAPB heeft de zijden \(OA = 9\) cm, \(AP = 12\) cm, \(PB = 12\) cm en \(BO = 9\) cm.
- Omtrek: \(9 + 12 + 12 + 9 = 42\) cm, of korter: \(2 \times 9 + 2 \times 12 = 18 + 24 = 42\) cm.
- Controle: OAPB bestaat uit twee congruente rechthoekige driehoeken OAP en OBP (beide rechthoekig in A respectievelijk B, met rechthoekszijden 9 cm en 12 cm en schuine zijde OP = 15 cm). De omtrek is \((OA + AP + OP) + (OB + BP + OP) - 2 \cdot OP = (9 + 12 + 15) + (9 + 12 + 15) - 30 = 72 - 30 = 42\) cm. ✓ (De oppervlakte is \(2 \times \frac{1}{2} \times 9 \times 12 = 108\ \text{cm}^2\), als extra controle.)

Het antwoord is **42 cm**.

## C1 · Exitticket

**Vraag:** “Een cirkel heeft straal 10 cm. Een koorde ligt 6 cm van het middelpunt. Hoe lang is die koorde?”

**Keuzes:** 1. `8 cm` · 2. `12 cm` · 3. `16 cm` · 4. `20 cm`

**Juist antwoord: keuze 3 · `16 cm`** (`answerIndex: 2`).

Uitwerking:
- Het apothema \(d = 6\) cm staat loodrecht op de koorde en deelt ze in twee gelijke stukken. Pythagoras in de halve driehoek met straal \(r = 10\) cm en apothema \(d = 6\) cm:
  \[
  (\text{halve koorde})^2 = 10^2 - 6^2 = 100 - 36 = 64
  \]
- Halve koorde: \(\sqrt{64} = 8\) cm.
- Volledige koorde: \(2 \times 8 = 16\) cm.
- Controle: \(6^2 + 8^2 = 36 + 64 = 100 = 10^2\). ✓

Waarom de andere keuzes fout zijn:
- **Keuze 1 · 8 cm:** de leerling berekent wel de halve koorde (\(\sqrt{64} = 8\)) maar vergeet te verdubbelen. 8 cm is slechts de afstand van het midden van de koorde tot een eindpunt, niet de volledige koorde.
- **Keuze 2 · 12 cm:** de leerling gebruikt het apothema 6 cm als halve koorde en verdubbelt dat: \(2 \times 6 = 12\) cm. Hij verwart dus de afstand van het middelpunt tot de koorde met de helft van de koorde (en gebruikt Pythagoras niet).
- **Keuze 4 · 20 cm:** de leerling neemt de middellijn \(2 \times 10 = 20\) cm. Dat is de langste koorde van de cirkel (de koorde door het middelpunt); een koorde op 6 cm van het middelpunt is korter.

## C2 · Doelen

- **Ik kan het verband tussen middelpuntshoek en omtrekshoek toepassen om een ontbrekende hoek te berekenen.**
  Bewijs: A2 uitgewerkt voorbeeld (\(\angle AOB = 130^\circ \Rightarrow \angle ACB = 65^\circ\)); B1 opgave 1 (`middelpuntshoek-130`, juist antwoord 65); B2 opgave 1 (80° → 40°) en opgave 2 (37° → 74°).

- **Ik kan met de straal en het apothema berekenen hoe lang een koorde is.**
  Bewijs: A2 denkvraag en uitgewerkt voorbeeld (r = 5 cm, d = 3 cm → k = 8 cm); B1 opgave 2 (`koorde-apothema`, juist antwoord 8); B2 opgave 3 (r = 13 cm, d = 5 cm → 24 cm); C1 (r = 10 cm, d = 6 cm → 16 cm).

- **Ik kan eigenschappen van een raaklijn gebruiken om een lengte te berekenen.**
  Bewijs: A2 uitgewerkt voorbeeld raaklijnstuk (OP = 10 cm, OA = 6 cm → AP = 8 cm); B1 opgave 3 (`raaklijn-eigenschap`, keuze 1: raaklijn ⊥ straal) en opgave 4 (`twee-raaklijnen`, juist antwoord 8); B2 opgave 4 (OP = 15 cm, r = 9 cm → AP = 12 cm), opgave 6 (foutenanalyse: raaklijn niet evenwijdig) en de extra opgave (omtrek OAPB = 42 cm).
