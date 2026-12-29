# Evenwijdig, loodrecht en symmetrie

Leerplandoel: LPD 21 · Evenwijdigheid, loodrechte stand en symmetrie (I-Wis-a, Wiskunde 1ste graad A-stroom, verplicht doel I-Wis-a:21) — geldt voor alle leerlingen van de 1e graad A-stroom. Officiële doeltekst: “De leerlingen analyseren meetkundige relaties in het vlak: evenwijdigheid, loodrechte stand en symmetrie.”

- **Les-id:** `evenwijdig-loodrecht-en-symmetrie`
- **Route:** `/stem/lessen/evenwijdig-loodrecht-en-symmetrie/`
- **Lesdata:** `src/lessons/evenwijdig-loodrecht-en-symmetrie.js`
- **Bordtitel:** *Hoe herken en gebruik je evenwijdigheid, loodrechte stand en symmetrie?*
- **Tijdsindicatie:** A 15 min · B 30 min · C 5 min
- **Labtype:** `geometry` (4 opgaven: 2 getalopgaven met eenheid °, 2 keuzeopgaven)
- **Materiaal:** alle voorbeelden, opdrachten en figuren zijn eigen materiaal.

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen:** schrift en potlood.
- **Eventueel voor de opdrachten in het schrift:** een meetlat en een geodriehoek om figuren te schetsen en rechte hoeken te controleren.
- **Niet nodig:** rekenmachine, handboek of leerlingentoestellen.

## A1 · Voorkennis

### Vraag 1 (`symbolen`)

**Vraag:** Wat betekent het symbool ∥ en wat betekent het symbool ⊥? Wat betekent ∦? Geef bij elk een voorbeeld.

**Modelantwoord:** `AB ∥ CD` betekent dat de rechten AB en CD evenwijdig zijn: ze liggen in hetzelfde vlak, snijden elkaar nooit en hebben overal dezelfde afstand, zoals de boven- en onderrand van het bord. `AB ⊥ CD` betekent dat AB en CD loodrecht op elkaar staan: ze snijden elkaar in een rechte hoek van 90°, zoals de horizontale en de verticale rand van een deur. `AB ∦ CD` betekent dat AB en CD niet evenwijdig zijn: verlengd snijden ze elkaar.

**Toelichting:** ∥ = evenwijdig (geen snijpunt, overal dezelfde afstand), ⊥ = loodrecht (snijden in 90°), ∦ = niet evenwijdig (verlengd snijden ze elkaar in een scherpe of stompe hoek).

### Vraag 2 (`symmetrie`)

**Vraag:** Wat is het verschil tussen lijnsymmetrie en puntsymmetrie?

**Modelantwoord:** Bij lijnsymmetrie is er een symmetrieas: als je de figuur over die as spiegelt, valt ze op zichzelf. Elk punt en zijn spiegelbeeld liggen even ver van de as, aan weerszijden van de as. Bij puntsymmetrie is er een symmetriemidden (middelpunt): als je de figuur 180° draait rond dat punt, valt ze op zichzelf. Elk punt en zijn beeld liggen op één rechte door het middelpunt, op gelijke afstand ervan.

**Toelichting:** bij lijnsymmetrie vouw je de figuur dicht langs een rechte (de as); bij puntsymmetrie draai je de figuur een halve draai (180°) rond één punt.

## A2 · Presentatie

De presentatie telt 7 dia’s, in deze volgorde:

1. **Titel — Evenwijdig, loodrecht en symmetrie.** Onderschrift: “Gebruik de symbolen ∥, ∦ en ⊥ en herken lijn- en puntsymmetrie.”
2. **Denkvraag (predict) — Welke relatie zie je?**
   - Vraag: “In een rechthoek ABCD liggen AB en CD tegenover elkaar, en AB en BC zijn aanliggende zijden. Welke symbolen passen: AB ∥ CD of AB ∦ CD? En AB ⊥ BC of AB ∥ BC?”
   - Onthulling: “AB ∥ CD, want overstaande zijden lopen in dezelfde richting en snijden elkaar nooit. AB ⊥ BC, want de aanliggende zijden staan loodrecht op elkaar (90°).”
3. **Definitie (definition) — Symbolen bij rechten.**
   - Term: Evenwijdig, niet-evenwijdig en loodrecht.
   - Uitleg: “Twee rechten in het vlak kunnen elkaar snijden of niet snijden.”
   - Voorwaarden:
     - AB ∥ CD: AB en CD zijn evenwijdig; ze snijden elkaar nooit en hebben overal dezelfde afstand.
     - AB ∦ CD: AB en CD zijn niet evenwijdig; verlengd snijden ze elkaar.
     - AB ⊥ CD: AB en CD staan loodrecht op elkaar; ze snijden elkaar in een rechte hoek van 90°.
     - De afstand tussen twee evenwijdige rechten is overal even groot.
   - Voorbeelden:
     - `AB ∥ CD` — dezelfde richting, geen snijpunt.
     - `AB ⊥ BC` — snijden in 90°.
4. **Stappen (steps) — Hoeken bij evenwijdige rechten.**
   1. Twee evenwijdige rechten worden gesneden door een derde rechte: de snijlijn. Bij elk snijpunt ontstaan vier hoeken.
   2. Twee hoeken langs dezelfde rechte die samen een gestrekte hoek vormen, zijn nevenhoeken: hun som is 180°.
   3. Verwisselende buitenhoeken (linksboven en rechtsonder, rechtsboven en linksonder) zijn even groot.
   4. Bij een gegeven hoek linksboven a: rechtsboven = 180° − a, linksonder = 180° − a en rechtsonder = a.
5. **Uitgewerkt voorbeeld: 65° linksboven (equation-solver).**
   1. `a = 65°` — de hoek linksboven bij het bovenste snijpunt meet 65°.
   2. `b = 180° − 65° = 115°` — de hoeken a en b vormen samen een gestrekte hoek van 180°.
   3. `d = a = 65°` — de verwisselende buitenhoeken a en d zijn even groot.
   4. `c = 180° − 65° = 115°` — ook a en c zijn samen 180°.
   - In de terminologie van de vorige dia (linksboven, rechtsboven, linksonder, rechtsonder) is dus: **linksboven 65°, rechtsboven 115°, linksonder 115°, rechtsonder 65°**. Controle: 65° + 115° = 180° langs elke rechte bij een snijpunt, en 65° + 115° + 115° + 65° = 360°.
6. **Vergelijking (comparison) — Lijnsymmetrie en puntsymmetrie.**
   - **Lijnsymmetrie:** spiegelen over een symmetrieas. Elk punt en zijn beeld liggen even ver van de as, aan weerszijden. Voorbeeld: een gelijkbenige driehoek heeft één symmetrieas door de top en het midden van de basis.
     - Voorbeeld bij de dia: “De verticale as door C deelt AB in twee gelijke delen.”
   - **Puntsymmetrie:** draaien over 180° rond een middelpunt. Elk punt, het middelpunt en zijn beeld liggen op één rechte op gelijke afstand. Voorbeeld: een parallellogram is puntsymmetrisch rond het snijpunt van de diagonalen.
     - Voorbeeld bij de dia: “Een vierkant is puntsymmetrisch rond het midden.”
7. **Samenvatting (summary) — Onthoud.**
   - AB ∥ CD: evenwijdig, geen snijpunt, overal dezelfde afstand.
   - AB ∦ CD: niet evenwijdig, verlengd snijden ze elkaar.
   - AB ⊥ CD: loodrecht, snijden in 90°.
   - Bij evenwijdige rechten: nevenhoeken samen 180°, verwisselende buitenhoeken even groot.
   - Lijnsymmetrie: symmetrieas (spiegelen); puntsymmetrie: middelpunt (180° draaien).
   - **Kernboodschap:** “Als de hoek linksboven 65° is, is de hoek rechtsboven 115° en de hoek rechtsonder 65°.”

## B1 · Leerlab

Het lab is van het type `geometry` (`GeometryLab.vue` met `GeometryFigure.vue`). Er zijn vier opgaven, één per scherm: bovenaan staat `Opgave 1 van 4` tot en met `Opgave 4 van 4`. Bij een getalopgave typt de leerling alleen het getal in het veld **Jouw antwoord**; het graadteken (°) staat al naast het veld. De controle rekent exact: `115` en `180 - 65` zijn gelijk, `65` en `180 - 115` ook; een graadteken intypen geeft de melding `Onbekend teken "°"`. Bij een keuzevraag kiest de leerling een antwoordknop (genummerd 1–4) en drukt hij op **Controleer**. Na een fout antwoord verschijnt de hint; na een juist antwoord volgt de uitleg en **Volgende** (bij de laatste opgave **Opnieuw**).

### 1. `parallel-nevenhoek` (getal, eenheid °)

- **Opgave:** Twee evenwijdige rechten worden gesneden door een schuine rechte. De hoek linksboven bij het bovenste snijpunt meet 65°. Bereken de hoek rechtsboven (in graden). Typ alleen het getal.
- **Figuur:** twee evenwijdige horizontale rechten met een schuine snijlijn; bij het bovenste snijpunt is de hoek linksboven aangeduid als `65°` en de hoek rechtsboven als `?`; bij het onderste snijpunt staan `?` bij linksonder en rechtsonder.
- **Wat de leerling typt:** `115` (of `180 - 65`).
- **Juist antwoord:** **115**°.
- **Redenering:** de hoeken linksboven en rechtsboven liggen langs dezelfde rechte (de bovenste evenwijdige rechte) en vormen samen een gestrekte hoek van 180°. Het zijn nevenhoeken: 180° − 65° = 115°.
- **Uitleg na goed antwoord:** “Linksboven en rechtsboven zijn nevenhoeken: samen vormen ze een gestrekte hoek van 180°. Dus 180° − 65° = 115°.”
- **Hint bij fout:** “De hoeken linksboven en rechtsboven liggen langs dezelfde rechte en vormen samen een gestrekte hoek van 180°.”
- **Typische fout:** `65` (denkt dat de overstaande hoeken even groot zijn, maar rechtsboven is geen overstaande hoek van linksboven: het is de aanliggende hoek langs de rechte); `25` (rekent 90° − 65°: verwart een gestrekte hoek met een rechte hoek); `295` (rekent 360° − 65°).

### 2. `parallel-verwisselend` (getal, eenheid °)

- **Opgave:** De hoek linksboven meet 65°. Bereken de hoek rechtsonder (in graden). Typ alleen het getal.
- **Figuur:** dezelfde figuur met twee evenwijdige horizontale rechten en een schuine snijlijn; linksboven bij het bovenste snijpunt staat `65°`, rechtsonder bij het onderste snijpunt staat `?`.
- **Wat de leerling typt:** `65` (of `180 - 115`).
- **Juist antwoord:** **65**°.
- **Redenering:** de hoek linksboven (bovenste snijpunt) en de hoek rechtsonder (onderste snijpunt) zijn verwisselende buitenhoeken: ze zijn even groot, dus 65°.
- **Uitleg na goed antwoord:** “De hoek linksboven en de hoek rechtsonder zijn verwisselende buitenhoeken: ze zijn even groot, dus 65°. Controle: rechtsboven is 180° − 65° = 115° en linksonder is ook 115°; rechtsonder is 180° − 115° = 65°.”
- **Hint bij fout:** “De hoek rechtsboven is 180° − 65° = 115°. Welke hoek rechtsonder vormt daarmee samen 180°?”
- **Typische fout:** `115` (neemt de nevenhoek van 65°: dat is de hoek rechtsboven of linksonder, niet rechtsonder; de leerling berekent één keer 180° − 65° en stopt daar); `25` (rekent 90° − 65° en verwart de gestrekte hoek met een rechte hoek).

### 3. `evenwijdig-loodrecht` (keuze)

- **Opgave:** Welke uitspraak over de zijden van vierhoek ABCD is juist?
- **Figuur:** vierhoek ABCD met A(2; 1), B(8; 1), C(8; 5) en D(2; 5): vier rechte hoeken (vierkantjes in elk hoekpunt). Pijltjes tonen dat AB evenwijdig is met CD en BC evenwijdig met AD.
- **Keuzes:**
  1. `AB ∥ CD` en `AB ⊥ BC`
  2. `AB ∥ CD` en `AB ∥ BC`
  3. `AB ∦ CD` en `AB ⊥ BC`
  4. `AB ∦ CD` en `AB ∦ BC`
- **Juist antwoord:** **keuze 1** — `AB ∥ CD` en `AB ⊥ BC`.
- **Redenering:** AB en CD zijn overstaande zijden met dezelfde richting (pijltjes): AB ∥ CD. AB en BC zijn aanliggende zijden die elkaar in B snijden onder een rechte hoek (vierkantje bij B): AB ⊥ BC.
- **Uitleg na goed antwoord:** “AB en CD zijn overstaande zijden met dezelfde richting: AB ∥ CD. AB en BC staan loodrecht op elkaar: AB ⊥ BC.”
- **Hint bij fout:** “Kijk naar de pijltjes (evenwijdig) en de vierkantjes (rechte hoeken).”
- **Typische fout:** **keuze 2** (verwart ⊥ met ∥: AB en BC snijden elkaar in 90° en kunnen als aanliggende zijden van een niet-ontaarde vierhoek niet evenwijdig zijn); **keuze 3** (denkt dat AB en CD niet evenwijdig zijn omdat ze niet op elkaar liggen, maar pijltjes en dezelfde richting tonen evenwijdigheid); **keuze 4** (kent aan geen enkel paar een relatie toe, terwijl de figuur zowel evenwijdige als loodrechte zijden toont).

### 4. `symmetrieas` (keuze)

- **Opgave:** Driehoek ABC is gelijkbenig met |BC| = |CA|. Welke rechte is een symmetrieas van de figuur?
- **Figuur:** driehoek ABC met A(2; 1), B(8; 1) en C(5; 6); AB heeft het label `6 cm`, BC en CA elk het label `5 cm` en zijn gemarkeerd met één streepje.
- **Keuzes:**
  1. De rechte AB
  2. De rechte door C en het midden van AB
  3. De rechte BC
  4. De rechte door A en het midden van BC
- **Juist antwoord:** **keuze 2** — De rechte door C en het midden van AB.
- **Redenering:** de even lange zijden zijn BC en CA; ze komen samen in de top C. De basis is AB. Bij spiegeling over de rechte door C en het midden van AB vallen AC en BC op elkaar en vallen de twee helften van de driehoek precies samen.
- **Uitleg na goed antwoord:** “De symmetrieas gaat door C en het midden van AB. Bij spiegeling over die rechte vallen AC en BC op elkaar en vallen de twee helften van de driehoek precies samen.”
- **Hint bij fout:** “De symmetrieas gaat door de top C en deelt de basis AB in twee gelijke delen.”
- **Typische fout:** **keuze 1** of **keuze 3** (kiest een zijde van de driehoek als as; bij spiegeling over een zijde zou het derde punt buiten de figuur belanden en valt de driehoek niet op zichzelf); **keuze 4** (verwart de top: kiest hoekpunt A en het midden van de overstaande zijde BC, maar de even lange zijden zijn BC en CA met gemeenschappelijk hoekpunt C, niet A; AB = 6 cm verschilt van AC = 5 cm).

## B2 · Verplichte opdrachten

1. **Vul in: AB ∥ CD betekent ... ; AB ⊥ CD betekent ... ; AB ∦ CD betekent ...**
   - `AB ∥ CD`: AB en CD zijn **evenwijdig**: ze liggen in hetzelfde vlak, snijden elkaar nooit en hebben overal dezelfde afstand.
   - `AB ⊥ CD`: AB en CD staan **loodrecht** op elkaar: ze snijden elkaar in een rechte hoek van 90°.
   - `AB ∦ CD`: AB en CD zijn **niet evenwijdig**: verlengd snijden ze elkaar (in een scherpe of stompe hoek).

2. **In rechthoek ABCD: noem twee paren evenwijdige zijden en vier paren loodrechte zijden (bijvoorbeeld AB ⊥ BC).**
   - **Evenwijdige paren (2):** AB ∥ CD en BC ∥ AD.
   - **Loodrechte paren (4):** AB ⊥ BC; BC ⊥ CD; CD ⊥ DA; DA ⊥ AB.
   - Toelichting: in een rechthoek staan elke twee aanliggende zijden loodrecht op elkaar (vier rechte hoeken); overstaande zijden zijn evenwijdig.

3. **Twee evenwijdige rechten (zoals de rails van een spoor) worden gesneden door een schuine lijn. De hoek linksboven meet 72°. Bereken de hoek rechtsboven, linksonder en rechtsonder.**
   - Rechtsboven is een nevenhoek van linksboven (samen 180° langs de bovenste rechte): **180° − 72° = 108°**.
   - Linksonder is even groot als rechtsboven (verwisselende buitenhoeken) of ook 180° − 72°: **108°**.
   - Rechtsonder is de verwisselende buitenhoek van linksboven: **72°**.
   - Controle: linksonder + rechtsonder = 108° + 72° = 180° (langs de onderste rechte); rechtsboven + rechtsonder = 108° + 72° = 180° (buitenhoeken aan dezelfde kant van de snijlijn). Samen: 72° + 108° + 108° + 72° = 360°.

4. **Hoeveel symmetrieassen heeft elk van deze figuren: een vierkant, een rechthoek, een gelijkzijdige driehoek, een gelijkbenige (niet-gelijkzijdige) driehoek en een ruit?**
   - **Vierkant: 4** (2 rechten door de middens van overstaande zijden en 2 diagonalen).
   - **Rechthoek (niet-vierkant): 2** (de rechten door de middens van de overstaande zijden; de diagonalen zijn geen symmetrieassen).
   - **Gelijkzijdige driehoek: 3** (elke rechte door een hoekpunt en het midden van de overstaande zijde).
   - **Gelijkbenige (niet-gelijkzijdige) driehoek: 1** (de rechte door de top en het midden van de basis).
   - **Ruit (niet-vierkant): 2** (de twee diagonalen).
   - Opmerking: een vierkant is een bijzondere rechthoek en een bijzondere ruit; daarom heeft het 4 symmetrieassen.

5. **Welke van deze figuren zijn puntsymmetrisch: vierkant, rechthoek, gelijkbenige driehoek, parallellogram, cirkel? Leg telkens uit rond welk punt of waarom niet.**
   - **Vierkant: ja**, rond het middelpunt (het snijpunt van de diagonalen).
   - **Rechthoek: ja**, rond het middelpunt (het snijpunt van de diagonalen).
   - **Gelijkbenige driehoek: nee.** Na een draaiing over 180° staat de figuur op haar kop; er is geen middelpunt waarrond de driehoek op zichzelf valt.
   - **Parallellogram: ja**, rond het snijpunt van de diagonalen.
   - **Cirkel: ja**, rond het middelpunt O (nog sterker: elke draaiing rond O geeft dezelfde cirkel).

6. **Een leerling schrijft: AB ⊥ CD betekent dat AB en CD evenwijdig zijn. Wat is fout? Verbeter en leg uit.**
   - **Fout:** de leerling verwart de symbolen ⊥ en ∥.
   - **Verbetering:** `AB ⊥ CD` betekent dat AB en CD **loodrecht** op elkaar staan: ze snijden elkaar in een rechte hoek van 90°. `AB ∥ CD` betekent dat AB en CD **evenwijdig** zijn: ze snijden elkaar nooit en hebben overal dezelfde afstand.
   - **Uitleg:** het symbool ⊥ (een omgekeerde T) hoort bij een rechte hoek; het symbool ∥ (twee evenwijdige streepjes) hoort bij evenwijdige rechten. Twee rechten kunnen niet tegelijk evenwijdig en loodrecht zijn.

**Criteria voor open werk (B2):**

- De leerling gebruikt de symbolen ∥, ∦ en ⊥ op de juiste manier en schrijft ze tussen de namen van de rechten (bijvoorbeeld AB ∥ CD).
- Bij hoeken staat telkens de gebruikte eigenschap (nevenhoeken samen 180°, verwisselende buitenhoeken even groot) en de berekening.
- Bij symmetrie noemt de leerling de as of het middelpunt concreet en verantwoordt hij waarom de figuur (niet) op zichzelf valt.
- Bij de foutenanalyse benoemt de leerling de verwarring van de symbolen en geeft hij de juiste betekenis van beide symbolen.

## B2 · Sneller klaar?

**Opdracht:** In parallellogram ABCD meet hoek A 70°. Hoe groot zijn de hoeken B, C en D? Leg uit welke eigenschap je gebruikt.

**Uitwerking:**

- In een parallellogram zijn overstaande hoeken even groot: ∠C = ∠A = **70°**.
- Aanliggende hoeken (hoeken langs dezelfde zijde, tussen twee evenwijdige zijden) zijn samen 180°: ∠B = 180° − 70° = **110°** en ∠D = 180° − 70° = **110°**.
- Controle: 70° + 110° + 70° + 110° = 360°, de som van de hoeken van een vierhoek.
- **Antwoord:** ∠B = 110°, ∠C = 70° en ∠D = 110°.
- **Gebruikte eigenschap:** in een parallellogram zijn overstaande hoeken even groot en zijn aanliggende hoeken samen 180° (omdat de overstaande zijden evenwijdig zijn).

## C1 · Exitticket

**Vraag:** In een vierhoek ABCD geldt: `AB ∥ CD` en `AD ⊥ AB`. Welke uitspraak is juist?

**Redenering:** AB en CD zijn evenwijdig: CD heeft dus dezelfde richting als AB. AD staat loodrecht op AB, dus AD maakt een hoek van 90° met AB. Een rechte die loodrecht staat op één van twee evenwijdige rechten, staat ook loodrecht op de andere: dus `AD ⊥ CD`. Controle via hoeken: de hoek tussen AD en AB is 90°; omdat AB ∥ CD, is de bijbehorende hoek tussen AD en CD ook 90°.

**Juist antwoord:** **Keuze 1** — `AD ⊥ CD`.

| Keuze | Antwoord | Duiding van de fout |
| :---: | --- | --- |
| 1 | `AD ⊥ CD` | **Juist:** CD is evenwijdig met AB, en AD staat loodrecht op AB; dus staat AD ook loodrecht op CD. |
| 2 | `AD ∥ BC` | **Fout:** dat geldt niet in elke vierhoek met AB ∥ CD en AD ⊥ AB. Het klopt wel in een rechthoek, maar de gegevens zeggen niet dat ABCD een rechthoek of een parallellogram is. Tegenvoorbeeld: een recht trapezium met A(0; 0), B(6; 0), C(4; 3) en D(0; 3): AB ∥ CD en AD ⊥ AB, maar BC is schuin en niet evenwijdig met AD. De leerling veronderstelt ten onrechte dat de figuur een rechthoek is. |
| 3 | `AB ⊥ CD` | **Fout:** AB en CD zijn juist evenwijdig (`AB ∥ CD`). Evenwijdige rechten snijden elkaar niet en maken dus geen hoek van 90°; bij evenwijdigheid is de hoek 0°. De leerling brengt de loodrechte relatie van AD met AB ten onrechte over op AB en CD, of verwart de symbolen ⊥ en ∥. |
| 4 | `BC ∥ AB` | **Fout:** AB en BC zijn aanliggende zijden die elkaar in B snijden. Als BC evenwijdig zou zijn met AB, zou BC op dezelfde rechte liggen als AB en zouden A, B en C collineair zijn: de vierhoek zou ontaarden (oppervlakte 0). De leerling verwart BC met de overstaande zijde CD of denkt dat alle zijden in een vierhoek evenwijdig zijn. |

## C2 · Doelen

- **Ik kan de symbolen ∥, ∦ en ⊥ correct gebruiken bij rechten.**
  - Bewijs: A1 vraag 1 (betekenis en voorbeeld van ∥, ⊥ en ∦); B1 opgave 3 (keuze 1: `AB ∥ CD` en `AB ⊥ BC`); B2 opgave 1 (betekenis van de drie symbolen); B2 opgave 2 (evenwijdige en loodrechte paren in een rechthoek); B2 opgave 6 (foutenanalyse: ⊥ betekent loodrecht, niet evenwijdig); C1 (`AD ⊥ CD` afleiden uit `AB ∥ CD` en `AD ⊥ AB`).
- **Ik kan evenwijdige en loodrechte rechten herkennen en de bijbehorende hoeken berekenen.**
  - Bewijs: A2 uitgewerkt voorbeeld (a = 65° → b = 115°, d = 65°, c = 115°); B1 opgave 1 (180° − 65° = 115°); B1 opgave 2 (verwisselende buitenhoeken → 65°); B1 opgave 3 (AB ∥ CD, AB ⊥ BC); B2 opgave 2 (vier paren loodrecht, twee paren evenwijdig); B2 opgave 3 (72° → rechtsboven 108°, linksonder 108°, rechtsonder 72°); B2 Sneller klaar (parallellogram 70° → 110°, 70°, 110°); C1 (`AD ⊥ CD`).
- **Ik kan de symmetrieas en het symmetriemidden van een figuur bepalen.**
  - Bewijs: A1 vraag 2 (verschil tussen lijn- en puntsymmetrie); A2 vergelijking (lijnsymmetrie en puntsymmetrie); B1 opgave 4 (symmetrieas van een gelijkbenige driehoek: de rechte door C en het midden van AB); B2 opgave 4 (aantal symmetrieassen van vierkant, rechthoek, gelijkzijdige driehoek, gelijkbenige driehoek en ruit); B2 opgave 5 (puntsymmetrie van vierkant, rechthoek, gelijkbenige driehoek, parallellogram en cirkel).
