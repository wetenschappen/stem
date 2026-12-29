# Construeren met passer, liniaal en geodriehoek

Leerplandoel: LPD 22 · Meetkundige objecten construeren  
Geldt voor: 1e graad A-stroom, leerplan I-Wis-a (Wiskunde 1ste graad A-stroom · D/2024/13.758/017 · versie oktober 2024)  
Lesdata: `src/lessons/construeren-met-passers-en-liniaal.js` · Route: `/stem/lessen/construeren-met-passers-en-liniaal/`  
Bordtitel: *Hoe construeer je figuren met passer, liniaal en geodriehoek?* · Tijd: A 15 min · B 30 min · C 5 min

Het leerplandoel luidt: «De leerlingen construeren meetkundige objecten met gegeven eigenschappen in het vlak.»

- **Les-id:** `construeren-met-passers-en-liniaal`
- **Labtype:** `geometry` (5 opgaven: 3 keuzevragen en 2 getalvragen)
- **Toolbox:** GeoGebra Meetkunde — `https://www.geogebra.org/geometry`
- **Bron:** alle voorbeelden, opdrachten en figuren zijn eigen materiaal.

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen voor het schriftwerk (B2):** passer (met scherp potloodje), liniaal of meetlat, geodriehoek, scherp potlood en schrift. De passeropeningen worden in cm en mm gebruikt: 1 cm = 10 mm, dus 2,5 cm = 25 mm.
- **Optionele Toolbox (internet):** **GeoGebra Meetkunde** — `https://www.geogebra.org/geometry`. Gebruik de cirkel met middelpunt en straal en de rechte om de constructie te controleren.
- **Niet nodig:** handboek, rekenmachine, leerlingentoestellen of aparte werkbladen.

## A1 · Voorkennis

Elke vraag krijgt 40 seconden denktijd. Het modelantwoord wordt klassikaal besproken.

### Vraag 1 (`driehoek-construeren`)

**Vraag:** Welke instrumenten gebruik je om een driehoek te construeren als je de drie zijlengtes kent? Leg kort uit hoe je te werk gaat.

**Modelantwoord:** Je gebruikt een passer en een liniaal (of meetlat). Je tekent eerst één zijde, bijvoorbeeld AB = 7 cm. Dan zet je de passerpunt in A en teken je een cirkelboog met straal AC = 5 cm, en in B een cirkelboog met straal BC = 6 cm. Het snijpunt van de twee bogen is C. Je verbindt A, B en C. Dat lukt alleen als elke zijde korter is dan de som van de andere twee.

**Volledige redenering:**

- De **liniaal** dient om de eerste zijde precies op lengte te tekenen en om de gevonden punten met rechte lijnstukken te verbinden.
- De **passer** dient om nauwkeurig een vaste afstand over te brengen: elk punt van de cirkelboog om A met straal 5 cm ligt precies 5 cm van A, elk punt van de cirkelboog om B met straal 6 cm ligt precies 6 cm van B. Het snijpunt C van beide bogen ligt dus 5 cm van A én 6 cm van B.
- Omdat |AC| = 5 cm, |BC| = 6 cm en |AB| = 7 cm, klopt de constructie: 5 + 6 = 11 > 7, 5 + 7 = 12 > 6 en 6 + 7 = 13 > 5. Elke zijde is korter dan de som van de andere twee, dus de driehoek kan bestaan.
- Er zijn twee snijpunten van de twee bogen (één boven en één onder AB), die elkaars spiegelbeeld zijn ten opzichte van AB. Beide geven een driehoek met dezelfde zijlengtes (congruente driehoeken).

### Vraag 2 (`cirkel-straal`)

**Vraag:** Een cirkel heeft straal 4 cm. Hoe groot is de diameter? Welk instrument gebruik je om zo’n cirkel te tekenen?

**Modelantwoord:** De diameter is 2 × 4 cm = 8 cm. Je tekent de cirkel met een passer: de punt zet je in het middelpunt en je stelt de opening in op 4 cm (de straal). Dan draai je de passer rond.

**Volledige redenering:**

- De **straal** r is de afstand van het middelpunt tot een willekeurig punt op de cirkel. De **diameter** d is de grootste afstand tussen twee punten op de cirkel en gaat door het middelpunt: hij bestaat uit twee stralen.
- Dus \(d = 2 \cdot r = 2 \times 4\ \text{cm} = 8\ \text{cm}\).
- Om de cirkel te tekenen: stel de passeropening precies in op \(r = 4\ \text{cm}\), zet de passerpunt in het middelpunt en draai de passer volledig rond. Alle punten van de cirkel liggen dan 4 cm van het middelpunt. De diameter is daarmee ook meteen controleerbaar: een lijnstuk door het middelpunt tussen twee punten van de cirkel meet 8 cm.

## A2 · Presentatie

De presentatie bestaat uit zeven dia’s:

1. **Titel — Construeren met passer en liniaal.**  
   Onderschrift: *Teken figuren met gegeven eigenschappen, precies en controleerbaar.*

2. **Denkvraag — Kan deze driehoek bestaan?**  
   Vraag: *Je wil een driehoek construeren met zijden 3 cm, 4 cm en 8 cm. Lukt dat met passer en liniaal?*  
   Antwoord (na onthulling): *Nee. 3 + 4 = 7 is kleiner dan 8. De twee cirkelbogen om de uiteinden van de zijde van 8 cm zouden elkaar niet snijden. In een driehoek is elke zijde korter dan de som van de andere twee.*  
   Volledige tussenstappen:
   - Teken de zijde AB = 8 cm.
   - Boog om A met straal AC = 3 cm: alle punten liggen hoogstens 3 cm van A.
   - Boog om B met straal BC = 4 cm: alle punten liggen hoogstens 4 cm van B.
   - De afstand tussen A en B is 8 cm, maar 3 + 4 = 7 cm. De twee cirkels komen dus niet aan elkaar: er is geen snijpunt C.  
   - Controle van de drie voorwaarden: \(3 + 4 = 7 < 8\) (niet voldaan), \(3 + 8 = 11 > 4\) (voldaan), \(4 + 8 = 12 > 3\) (voldaan). Eén niet-voldane voorwaarde volstaat om te besluiten dat de driehoek niet bestaat.
   - Algemene voorwaarde: met de langste zijde c en de andere twee a en b moet gelden \(c < a + b\). Equivalent: elke zijde is groter dan het verschil van de andere twee, dus \(|a - b| < c < a + b\). Hier is \(\lvert 4 - 3 \rvert = 1 < 8\), dus dat luik is in orde; het probleem is \(3 + 4 = 7 < 8\).

3. **Definitie — Construeren.**  
   Term: **Construeren** — *Iets precies tekenen met de juiste instrumenten en met gegeven eigenschappen.*  
   Voorwaarden:
   - Met passer en liniaal: een cirkel met gegeven middelpunt en straal, de middelloodlijn, de bissectrice, een driehoek met drie gegeven zijden en een ruit met gegeven zijde.
   - Met meetlat en geodriehoek: een gegeven hoek tekenen, evenwijdige en loodrechte rechten tekenen.
   - Een constructie is juist als de figuur aan alles voldoet wat gegeven is: lengtes, hoeken en ligging.  
   Toelichting: hulplijnen, cirkelbogen en snijpunten blijven zichtbaar staan als bewijs van de constructie; controleer op het einde altijd alle gegeven eigenschappen (meten mag alleen ter controle, niet om de figuur te maken).

4. **Stappenplan: driehoek met drie gegeven zijden.**  
   - Teken met de liniaal de eerste zijde, bijvoorbeeld AB = 7 cm.
   - Zet de passerpunt in A en teken een cirkelboog met straal AC = 5 cm.
   - Zet de passerpunt in B en teken een cirkelboog met straal BC = 6 cm.
   - Het snijpunt van de twee cirkelbogen is C. Verbind A met C en B met C.
   - Controleer de drie zijlengtes. Snijden de bogen elkaar niet, dan kan de driehoek niet bestaan.  
   Uitgewerkte controle voor 7 cm, 5 cm en 6 cm: \(5 + 6 = 11 > 7\), \(5 + 7 = 12 > 6\), \(6 + 7 = 13 > 5\): de driehoek bestaat. De twee bogen snijden in twee punten (boven en onder AB), die elkaars spiegelbeeld zijn; beide snijpunten leveren dezelfde zijlengtes op.

5. **Stappenplan: middelloodlijn van AB.**  
   - Teken het lijnstuk AB.
   - Kies een passeropening die groter is dan de helft van |AB|.
   - Teken een cirkelboog met middelpunt A en met dezelfde opening een cirkelboog met middelpunt B.
   - De twee bogen snijden in twee punten. Verbind die twee punten met een rechte.
   - Controleer: de rechte staat loodrecht op AB en gaat door het midden van AB.  
   Waarom werkt dit? Noem de twee snijpunten P en Q. Omdat beide bogen met dezelfde opening r getekend zijn en \(r > \tfrac{1}{2}|AB|\), snijden ze in twee verschillende punten, en geldt \(PA = PB = r\) en \(QA = QB = r\). Zowel P als Q liggen dus even ver van A als van B; de rechte PQ is de verzameling van alle punten die even ver van A als van B liggen: ze staat loodrecht op AB en gaat door het midden M van AB.
   - Voorbeeld: \(|AB| = 6\ \text{cm}\). De helft is 3 cm; kies bv. r = 4 cm (groter dan 3 cm). Met r = 3 cm zouden de bogen elkaar alleen in het midden raken (één punt, geen lijn); met r < 3 cm zouden ze elkaar niet snijden.

6. **Uitgewerkt voorbeeld: cirkel, diameter en hoek** (stap per stap):
   - \(r = 3\ \text{cm}\) — «De straal is 3 cm.»
   - \(d = 2 \cdot r = 2 \times 3 = 6\ \text{cm}\) — «De diameter is twee keer de straal.» Rekening: \(2 \times 3 = 6\).
   - \(180^\circ - 35^\circ = 145^\circ\) — «De supplementaire hoek van 35° is 145°: samen 180°.» Controle: \(35^\circ + 145^\circ = 180^\circ\).
   - \(3 + 4 = 7 < 8\) — «Daarom bestaat een driehoek met zijden 3 cm, 4 cm en 8 cm niet.» Tussenstap: de twee cirkelbogen met stralen 3 cm en 4 cm om de uiteinden van de zijde van 8 cm snijden niet, want \(3 + 4 = 7 < 8\).

7. **Samenvatting — Onthoud.**
   - Cirkel: passer met de straal als opening; diameter = 2 × straal.
   - Driehoek met 3 zijden: twee cirkelbogen met de gegeven zijlengtes als stralen.
   - Driehoek mogelijk? Elke zijde is korter dan de som van de andere twee.
   - Middelloodlijn: twee gelijke cirkelbogen om de eindpunten, rechte door de twee snijpunten.
   - Passer en liniaal voor cirkels en afstanden; meetlat en geodriehoek voor lengtes, hoeken en evenwijdige of loodrechte rechten.  
   Kernzin: *Controleer na elke constructie alle gegeven eigenschappen.*

## B1 · Leerlab

Het lab is van het type `geometry` en bestaat uit **5 opgaven**: 3 keuzevragen en 2 getalvragen. Bij een keuzevraag kiest de leerling een van de vier antwoorden (in het scherm genummerd 1 tot 4) en drukt op **Controleer**. Bij een getalvraag typt de leerling alleen het getal (de eenheid staat naast het invulveld); de controle vergelijkt de exacte waarde met de verwachte uitdrukking. Na een fout antwoord blijft de invoer staan en verschijnt de hint; na een juist antwoord volgt de uitleg.

| Opgave | Type | Juiste antwoord |
| --- | --- | --- |
| 1 · `driehoek-5-6-7-constructie` | keuze | keuze 1 (cirkelboog om A met straal 5 cm, om B met straal 6 cm) |
| 2 · `driehoeksongelijkheid` | keuze | keuze 2 (3 cm, 4 cm, 8 cm) |
| 3 · `cirkel-diameter` | getal | `6` (6 cm) |
| 4 · `middelloodlijn` | keuze | keuze 1 (twee cirkelbogen met dezelfde straal groter dan de helft van AB) |
| 5 · `supplementaire-hoek` | getal | `145` (145°) |

### Opgave 1 (`driehoek-5-6-7-constructie`) · keuzevraag

- **Figuur:** `polygon` met labels A, B, C en zijlabels 7 cm, 6 cm, 5 cm. Beschrijving: «Driehoek ABC met |AB| = 7 cm, |BC| = 6 cm en |CA| = 5 cm.»
- **Opgave:** Je wil driehoek ABC tekenen met |AB| = 7 cm, |BC| = 6 cm en |CA| = 5 cm. Welke constructie met passer en liniaal lukt?
- **Wat de leerling kiest:** **keuze 1** (juiste antwoord, `answerIndex: 0`): «Teken AB = 7 cm, dan een cirkelboog om A met straal 5 cm en een cirkelboog om B met straal 6 cm; hun snijpunt is C.»
- **Redenering:** C moet 5 cm van A liggen (want |CA| = 5 cm) en 6 cm van B (want |BC| = 6 cm). De cirkelboog om A met straal 5 cm en de cirkelboog om B met straal 6 cm snijden elkaar, want \(5 + 6 = 11 > 7\) en \(\lvert 6 - 5 \rvert = 1 < 7\). Hun snijpunt (er zijn twee spiegelbeelden) is C. Controleren: |AB| = 7 cm, |AC| = 5 cm en |BC| = 6 cm.
- **Hint:** Om C te vinden zoek je een punt dat 5 cm van A en 6 cm van B ligt.
- **Uitleg na juist antwoord:** C ligt 5 cm van A (cirkel om A met straal AC = 5 cm) en 6 cm van B (cirkel om B met straal BC = 6 cm). Het snijpunt van beide cirkelbogen is C.
- **Waarom de foute keuzes typisch zijn:**
  - **Keuze 2** («Teken AB = 7 cm, dan een cirkelboog om A met straal 6 cm en een cirkelboog om B met straal 5 cm; hun snijpunt is C.»): de leerling verwisselt de stralen. Het snijpunt zou dan 6 cm van A en 5 cm van B liggen, dus |CA| = 6 cm en |BC| = 5 cm — de gegeven lengtes bij A en B zijn omgewisseld. Typische fout: AC en BC verwisselen.
  - **Keuze 3** («Teken AB = 7 cm en dan een cirkel om A met straal 7 cm; het snijpunt met de cirkel om B met straal 5 cm is C.»): de leerling gebruikt de zijde AB = 7 cm als straal van de cirkel om A en laat de straal AC = 5 cm weg. Het snijpunt zou 7 cm van A en 5 cm van B liggen (driehoek met zijden 7, 7, 5), niet de gevraagde driehoek. Typische fout: een zijde als straal gebruiken en verwisselen welke straal bij welk middelpunt hoort.
  - **Keuze 4** («Dat lukt niet zonder de hoeken te kennen: met passer en liniaal kun je geen driehoek tekenen.»): de leerling denkt dat je de hoeken moet kennen, of kent de passerconstructie niet. Fout: de drie zijden leggen de hoeken vast (de cirkelbogen snijden precies in de twee spiegelpunten), en omdat \(5 + 6 = 11 > 7\) snijden de bogen elkaar.

### Opgave 2 (`driehoeksongelijkheid`) · keuzevraag

- **Figuur:** `polygon` met labels A, B, C en zijlabels 7 cm, 6 cm, 5 cm. Beschrijving: «Driehoek ABC met |AB| = 7 cm, |BC| = 6 cm en |CA| = 5 cm als voorbeeld van een geldige driehoek.»
- **Opgave:** Welke drie lengtes kunnen samen géén driehoek vormen?
- **Wat de leerling kiest:** **keuze 2** (juiste antwoord, `answerIndex: 1`): «3 cm, 4 cm, 8 cm». (De vier keuzes: 1 · 3 cm, 4 cm, 5 cm; 2 · 3 cm, 4 cm, 8 cm; 3 · 5 cm, 6 cm, 7 cm; 4 · 6 cm, 8 cm, 10 cm.)
- **Redenering:** In een driehoek is elke zijde korter dan de som van de andere twee; het volstaat de langste zijde te vergelijken met de som van de twee kortste.
  - **3 cm, 4 cm, 5 cm:** \(3 + 4 = 7 > 5\), \(3 + 5 = 8 > 4\), \(4 + 5 = 9 > 3\) → kan wel.
  - **3 cm, 4 cm, 8 cm:** \(3 + 4 = 7 < 8\) → kan **niet**: de langste zijde (8 cm) is niet korter dan de som van de andere twee (7 cm). De cirkelbogen om de uiteinden van de zijde van 8 cm met stralen 3 cm en 4 cm snijden elkaar niet.
  - **5 cm, 6 cm, 7 cm:** \(5 + 6 = 11 > 7\), \(5 + 7 = 12 > 6\), \(6 + 7 = 13 > 5\) → kan wel.
  - **6 cm, 8 cm, 10 cm:** \(6 + 8 = 14 > 10\), \(6 + 10 = 16 > 8\), \(8 + 10 = 18 > 6\) → kan wel (het is bovendien een rechthoekige driehoek, want \(6^2 + 8^2 = 36 + 64 = 100 = 10^2\)).
- **Hint:** In een driehoek is de langste zijde altijd korter dan de som van de andere twee zijden.
- **Uitleg na juist antwoord:** 3 + 4 = 7 en dat is kleiner dan 8. De twee kortste zijden samen zijn korter dan de langste zijde, dus de cirkelbogen zouden elkaar niet snijden: 3 cm, 4 cm en 8 cm vormen geen driehoek. Bij 3, 4 en 5 is 3 + 4 = 7 groter dan 5.
- **Waarom de foute keuzes typisch zijn:**
  - **Keuze 1 (3 cm, 4 cm, 5 cm):** de leerling controleert niet juist: \(3 + 4 = 7 > 5\), dus de driehoek kan wel. Typische fout: denken dat de som van twee zijden *gelijk* moet zijn aan de derde zijde (3 + 4 = 7 is niet gelijk aan 5), of denken dat een rechthoekige driehoek niet meetelt. Juiste voorwaarde: strikt groter dan, niet gelijk aan.
  - **Keuze 3 (5 cm, 6 cm, 7 cm):** de leerling is misleid door de opeenvolgende getallen of maakt een rekenfout bij het optellen. Controle: \(5 + 6 = 11 > 7\); alle drie de ongelijkheden kloppen, dus deze driehoek kan wel.
  - **Keuze 4 (6 cm, 8 cm, 10 cm):** de leerling denkt dat 6 + 8 = 14 «niet past» bij 10 of verwart de gelijkheid \(6^2 + 8^2 = 10^2\) met een lengtevoorwaarde. De lengtevoorwaarde is \(6 + 8 = 14 > 10\), dus de driehoek kan wel.

### Opgave 3 (`cirkel-diameter`) · getalvraag

- **Figuur:** `circle` met middelpunt O, punten A (0°) en B (120°) op de cirkel en het lijnstuk O–A. Beschrijving: «Cirkel met middelpunt O en punten A en B op de cirkel. De straal OA meet 3 cm.»
- **Opgave:** Een cirkel heeft middelpunt O en straal 3 cm. Hoe groot is de diameter? Typ alleen het getal in cm.
- **Wat de leerling typt:** een getal in het veld met eenheid **cm** naast het veld. Juiste invoer: `6` (de verwachte uitdrukking in de lesdata is `2 * 3`, met exacte waarde 6; ook `2 * 3` of `6,0` wordt aanvaard omdat de exacte waarde hetzelfde is). De leerling typt **geen** eenheid (`6 cm` is geen getal).
- **Redenering:** de diameter bestaat uit twee stralen: \(d = 2 \cdot r = 2 \times 3 = 6\ \text{cm}\).
- **Hint:** De diameter is twee keer de straal.
- **Uitleg na juist antwoord:** De diameter is twee keer de straal: \(d = 2 \cdot r = 2 \times 3 = 6\ \text{cm}\).
- **Waarom foute antwoorden typisch zijn:**
  - `3`: de leerling neemt de straal over als diameter (vergeet te verdubbelen).
  - `1,5`: de leerling deelt door 2 in plaats van te vermenigvuldigen (\(3 : 2 = 1,5\)) en verwisselt diameter en straal.
  - `9`: de leerling kwadrateert de straal (\(3^2 = 9\)) en gebruikt de oppervlakteformule \(A = \pi r^2\) zonder π.
  - `6 cm`: de leerling typt de eenheid mee; het veld toont de eenheid al en de controle aanvaardt alleen een getal of berekening (de foutmelding is «Onbekend teken "cm"»).

### Opgave 4 (`middelloodlijn`) · keuzevraag

- **Figuur:** `polygon` met labels A, B, C en horizontale zijde AB. Beschrijving: «Driehoek ABC met de horizontale zijde AB. De vraag gaat over de middelloodlijn van lijnstuk AB.»
- **Opgave:** Welke stappen horen bij de constructie van de middelloodlijn van lijnstuk AB met passer en liniaal?
- **Wat de leerling kiest:** **keuze 1** (juiste antwoord, `answerIndex: 0`): «Teken twee cirkelbogen met middelpunt A en middelpunt B en dezelfde straal groter dan de helft van AB; verbind de twee snijpunten.» (De vier keuzes: 1 · «Teken twee cirkelbogen met middelpunt A en middelpunt B en dezelfde straal groter dan de helft van AB; verbind de twee snijpunten.»; 2 · «Teken één cirkel om A met straal AB en verbind A met het snijpunt met de lijn AB.»; 3 · «Meet het midden van AB en teken daar een cirkel met straal AB.»; 4 · «Trek door A een lijn loodrecht op AB.»)
- **Redenering:** Met dezelfde passeropening \(r > \tfrac{1}{2}|AB|\) om A en om B ontstaan twee cirkelbogen die in twee punten P en Q snijden. Omdat P en Q op beide bogen liggen, is \(PA = PB = r\) en \(QA = QB = r\): beide snijpunten liggen even ver van A als van B. De rechte PQ staat loodrecht op AB en gaat door het midden van AB; dat is precies de middelloodlijn.
- **Hint:** De middelloodlijn staat loodrecht op AB en gaat door het midden van AB.
- **Uitleg na juist antwoord:** Je kiest een straal die groter is dan de helft van AB en tekent twee cirkelbogen: één om A en één om B. De twee snijpunten liggen even ver van A als van B. De rechte door die twee snijpunten is de middelloodlijn: ze staat loodrecht op AB en gaat door het midden van AB.
- **Waarom de foute keuzes typisch zijn:**
  - **Keuze 2** («Teken één cirkel om A met straal AB en verbind A met het snijpunt met de lijn AB»): het snijpunt van die cirkel met de lijn AB ligt op afstand AB van A. Dat is het eindpunt B zelf (of het spiegelpunt aan de andere kant van A), niet het midden van AB — het midden ligt op de helft van AB, dus op 3 cm van A als |AB| = 6 cm. Bovendien is het lijnstuk van A naar dat snijpunt de lijn AB zelf, niet de middelloodlijn. Typische fout: verwarren van de straal AB met de halve lengte van AB.
  - **Keuze 3** («Meet het midden van AB en teken daar een cirkel met straal AB»): het midden meten is geen constructie met passer en liniaal (je mag niet meten), en een cirkel om het midden geeft geen loodrechte rechte door dat midden. Typische fout: denken dat je het midden mag aflezen en dat een cirkel de loodrechte stand vastlegt.
  - **Keuze 4** («Trek door A een lijn loodrecht op AB»): dat is een loodrechte door het eindpunt A, niet de middelloodlijn. De middelloodlijn gaat door het midden van AB, op \(\tfrac{1}{2}|AB|\) van A. Typische fout: loodrecht en middelloodlijn door elkaar halen.

### Opgave 5 (`supplementaire-hoek`) · getalvraag

- **Figuur:** `polygon` met labels A, B, C en hoeklabel 35° bij A. Beschrijving: «Driehoek ABC met hoek A = 35°.»
- **Opgave:** Je tekent een hoek van 35° met je geodriehoek. Hoeveel graden bedraagt de supplementaire hoek? Typ alleen het getal.
- **Wat de leerling typt:** een getal in het veld met eenheid **°** naast het veld. Juiste invoer: `145` (de verwachte uitdrukking in de lesdata is `180 - 35`, met exacte waarde 145; ook `180 - 35` wordt aanvaard).
- **Redenering:** twee supplementaire hoeken vormen samen een gestrekte hoek van 180°: \(180^\circ - 35^\circ = 145^\circ\). Controle: \(35^\circ + 145^\circ = 180^\circ\).
- **Hint:** Twee supplementaire hoeken vormen samen een gestrekte hoek van 180°.
- **Uitleg na juist antwoord:** De supplementaire hoek vormt met \(35^\circ\) een gestrekte hoek: \(180^\circ - 35^\circ = 145^\circ\).
- **Waarom foute antwoorden typisch zijn:**
  - `55`: de leerling berekent de complementaire hoek (\(90^\circ - 35^\circ = 55^\circ\)) en verwart complementair (samen 90°) met supplementair (samen 180°).
  - `215`: de leerling telt op in plaats van af te trekken (\(180^\circ + 35^\circ = 215^\circ\)).
  - `325`: de leerling gebruikt de volledige hoek van 360° (\(360^\circ - 35^\circ = 325^\circ\)) en verwart met de ronde hoek.
  - `35` of `180`: de leerling neemt de gegeven hoek over of antwoordt met de hoek van een gestrekte hoek zonder te rekenen.

## B2 · Verplichte opdrachten

Leerlingen werken in hun schrift met passer, liniaal en geodriehoek. Hulplijnen en cirkelbogen blijven zichtbaar.

1. **Teken met passer en liniaal een cirkel met middelpunt M en straal 2,5 cm. Bereken de diameter in millimeter.**
   - Constructie: stel de passeropening in op 2,5 cm (= 25 mm), zet de passerpunt in M en draai de passer volledig rond.
   - Berekening in millimeter: \(2{,}5\ \text{cm} = 25\ \text{mm}\). De diameter is twee keer de straal: \(d = 2 \times 25\ \text{mm} = 50\ \text{mm}\) (= 5 cm).
   - **Antwoord:** 50 mm.

2. **Teken het lijnstuk AB = 6 cm en construeer de middelloodlijn. Leg uit waarom elk punt op de middelloodlijn even ver van A als van B ligt.**
   - Constructie:
     1. Teken met de liniaal het lijnstuk AB = 6 cm.
     2. De helft van AB is 3 cm. Kies een passeropening groter dan 3 cm, bijvoorbeeld 4 cm.
     3. Teken met middelpunt A een cirkelboog met straal 4 cm en met dezelfde opening (4 cm) een cirkelboog met middelpunt B.
     4. De twee bogen snijden in twee punten P en Q (boven en onder AB).
     5. Teken met de liniaal de rechte PQ. Dat is de middelloodlijn van AB: ze staat loodrecht op AB en gaat door het midden M van AB (AM = MB = 3 cm).
   - Waarom elk punt op de middelloodlijn even ver van A als van B ligt:
     - P en Q werden getekend als snijpunten van twee cirkelbogen met dezelfde straal r = 4 cm: dus \(PA = PB = 4\ \text{cm}\) en \(QA = QB = 4\ \text{cm}\).
     - De rechte PQ is de spiegelas van het lijnstuk AB: als je de figuur om PQ vouwt, komt A precies op B terecht. Spiegelen bewaart afstanden. Voor elk punt X op PQ geldt dus \(|XA| = |XB|\), want X blijft bij het spiegelen op zijn plaats en A wordt B.
     - Controleren met congruente driehoeken: M is het midden van AB (\(AM = MB = 3\ \text{cm}\)), PQ staat loodrecht op AB in M (\(\angle AMX = \angle BMX = 90^\circ\)) en MX is een gemeenschappelijke zijde. Dus \(\triangle AMX \cong \triangle BMX\) (ZHZ) en \(AX = BX\). Voor \(X = M\) is \(AX = AM = 3\ \text{cm}\) en \(BX = BM = 3\ \text{cm}\).

3. **Teken een hoek van 40° met je geodriehoek. Hoe groot is de supplementaire hoek?**
   - Constructie: teken met de liniaal een halve rechte met beginpunt A, leg de basislijn van de geodriehoek op die halve rechte met het nulpunt in A, markeer 40° en teken het tweede been van de hoek.
   - Berekening: de supplementaire hoek vult aan tot een gestrekte hoek van 180°: \(180^\circ - 40^\circ = 140^\circ\). Controle: \(40^\circ + 140^\circ = 180^\circ\).
   - **Antwoord:** 140°.

4. **Construeer met passer en liniaal een driehoek met zijden 4 cm, 5 cm en 6 cm. Beschrijf je stappen.**
   - Controle of de driehoek kan bestaan: \(4 + 5 = 9 > 6\), \(4 + 6 = 10 > 5\), \(5 + 6 = 11 > 4\). Ja: elke zijde is korter dan de som van de andere twee.
   - Stappen:
     1. Teken met de liniaal de zijde AB = 6 cm.
     2. Zet de passerpunt in A en teken een cirkelboog met straal AC = 4 cm.
     3. Zet de passerpunt in B en teken een cirkelboog met straal BC = 5 cm.
     4. Het snijpunt van de twee bogen is C. Verbind A met C en B met C.
     5. Controleer: |AB| = 6 cm, |AC| = 4 cm en |BC| = 5 cm.
   - Opmerking: de twee bogen snijden in twee punten (boven en onder AB); die geven twee spiegelbeelden van dezelfde driehoek, dus dezelfde zijlengtes. Je mag ook met een andere zijde beginnen; de volgorde van de stralen moet dan bij de gekozen zijden passen.

5. **Je maakt een ruitvormig karton met zijde 3 cm en een hoek van 60°. Welke constructie met passer en liniaal gebruik je?**
   - Een ruit is een vierhoek met vier even lange zijden. Met een hoek van 60° kun je het ruitvormige karton opbouwen uit twee gelijkzijdige driehoeken met zijde 3 cm, en die kun je volledig met passer en liniaal construeren:
     1. Teken met de liniaal AB = 3 cm.
     2. Teken een cirkelboog om A met straal 3 cm en een cirkelboog om B met straal 3 cm. Het snijpunt is D. Driehoek ABD heeft drie zijden van 3 cm en is dus gelijkzijdig: alle hoeken zijn 60°, in het bijzonder \(\angle DAB = 60^\circ\). Ook BD = 3 cm.
     3. Teken een cirkelboog om B met straal 3 cm en een cirkelboog om D met straal 3 cm. Het snijpunt aan de andere kant van BD dan A is C. Dan is BC = DC = 3 cm en is ook driehoek BDC gelijkzijdig.
     4. Verbind B met C en D met C. Je krijgt de ruit ABCD met \(AB = BC = CD = DA = 3\ \text{cm}\) en \(\angle A = 60^\circ\).
   - Controle: de hoeken van de ruit zijn \(\angle A = \angle C = 60^\circ\) en \(\angle B = \angle D = 60^\circ + 60^\circ = 120^\circ\); samen \(60 + 120 + 60 + 120 = 360^\circ\). Alle zijden meten 3 cm.
   - Alternatief met de geodriehoek: teken AB = 3 cm, teken in A een hoek van 60° en zet AD = 3 cm af. De resterende hoekpunten vind je dan met twee passerbogen om B en om D met straal 3 cm (snijpunt C).

6. **Een leerling wil een driehoek tekenen met zijden 2 cm, 3 cm en 6 cm. De cirkelbogen snijden niet. Wat is de oorzaak? Verbeter de langste zijde zodat de driehoek wel kan bestaan (kies een geheel aantal cm).**
   - Oorzaak: de twee cirkelbogen om de uiteinden van de zijde van 6 cm hebben stralen 2 cm en 3 cm. De afstand tussen de twee middelpunten is 6 cm, maar \(2 + 3 = 5\ \text{cm} < 6\ \text{cm}\). De cirkels liggen dus te ver uit elkaar: er is geen snijpunt. In een driehoek moet elke zijde korter zijn dan de som van de andere twee: de langste zijde moet kleiner zijn dan \(2 + 3 = 5\ \text{cm}\).
   - Verbetering: de langste zijde x moet voldoen aan \(x < 2 + 3 = 5\) en ook aan \(x > 3 - 2 = 1\) (anders snijden de bogen aan de andere kant niet). Gehele getallen tussen 1 en 5: 2, 3 en 4. De langste zijde zo groot mogelijk maken: **4 cm** (6 cm → 4 cm). (Ook 2 cm of 3 cm geeft een geldige driehoek, maar dan is 3 cm de langste zijde; met 4 cm blijft de verbeterde zijde de langste.)
   - Controle met 4 cm: \(2 + 3 = 5 > 4\), \(2 + 4 = 6 > 3\), \(3 + 4 = 7 > 2\). Alle drie de voorwaarden kloppen; de cirkelbogen snijden wel.

**Criteria voor open werk (B2):**

- De leerlingen tekenen met passer en liniaal, niet op het oog; hulpbogen en snijpunten blijven zichtbaar en worden benoemd.
- De passeropening wordt niet veranderd tussen de twee bogen van dezelfde constructie, en de passerpunt staat precies in het benoemde middelpunt.
- Bij elke driehoek wordt eerst gecontroleerd of elke zijde korter is dan de som van de andere twee.
- Na elke constructie volgt een expliciete controle van alle gegeven eigenschappen (lengtes, hoeken, ligging) met een besluit.
- Bij de middelloodlijn wordt de even ver-redenering onderbouwd met de gelijke stralen en de symmetrie of congruente driehoeken.

## B2 · Sneller klaar?

**Opdracht:** Construeer een driehoek met zijden 3 cm, 4 cm en 5 cm. Waarom is die driehoek rechthoekig? Leg uit met de stelling van Pythagoras.

**Uitwerking:**

- Constructie:
  1. Controle of de driehoek kan bestaan: \(3 + 4 = 7 > 5\), \(3 + 5 = 8 > 4\), \(4 + 5 = 9 > 3\). Ja.
  2. Teken met de liniaal AB = 5 cm (de langste zijde).
  3. Cirkelboog om A met straal AC = 3 cm en cirkelboog om B met straal BC = 4 cm. Het snijpunt is C.
  4. Verbind A met C en B met C. Controle: |AB| = 5 cm, |AC| = 3 cm, |BC| = 4 cm.
- Waarom rechthoekig:
  - In een rechthoekige driehoek met rechthoekszijden a en b en schuine zijde c geldt de stelling van Pythagoras: \(a^2 + b^2 = c^2\).
  - Bereken: \(3^2 + 4^2 = 9 + 16 = 25\) en \(5^2 = 25\). Dus \(3^2 + 4^2 = 5^2\).
  - Omgekeerde stelling van Pythagoras: als in een driehoek de som van de kwadraten van twee zijden gelijk is aan het kwadraat van de derde zijde, dan is die driehoek rechthoekig en ligt de rechte hoek tegenover de langste zijde.
  - Hier is de langste zijde AB = 5 cm. De rechte hoek ligt dus in C, tussen de zijden AC = 3 cm en BC = 4 cm: \(\angle ACB = 90^\circ\).
  - Controle: \(9 + 16 = 25\): klopt precies. Daarom is de driehoek met zijden 3, 4 en 5 de klassieke rechthoekige driehoek.

## C1 · Exitticket

**Vraag:** Welke driehoek kan met passer en liniaal geconstrueerd worden?

**Juiste keuze:** **Keuze 3** — 6 cm, 8 cm, 11 cm (`answerIndex: 2`).

**Controle van alle vier de keuzes:**

| Keuze | Antwoord | Controle |
| :---: | --- | --- |
| 1 | 2 cm, 3 cm, 6 cm | \(2 + 3 = 5 < 6\) → de bogen snijden niet: niet mogelijk. |
| 2 | 4 cm, 5 cm, 9 cm | \(4 + 5 = 9 = 9\) → de bogen raken elkaar in precies één punt op de rechte: geen echte driehoek (ontaarde driehoek met een gestrekte hoek van 180°). |
| 3 | **6 cm, 8 cm, 11 cm** | \(6 + 8 = 14 > 11\); \(6 + 11 = 17 > 8\); \(8 + 11 = 19 > 6\) → **mogelijk**. |
| 4 | 1 cm, 2 cm, 4 cm | \(1 + 2 = 3 < 4\) → de bogen snijden niet: niet mogelijk. |

**Waarom de drie afleiders fout zijn (welke fout de leerling maakt):**

- **Keuze 1 — 2 cm, 3 cm, 6 cm:** de leerling controleert de ongelijkheid niet met de som van de twee kortste zijden: \(2 + 3 = 5 < 6\). Typische fout: alleen kijken dat de zijden positief zijn of alleen de andere paren controleren (\(2 + 6 = 8 > 3\) en \(3 + 6 = 9 > 2\) kloppen wel), en de langste zijde niet vergelijken met de som van de andere twee.
- **Keuze 2 — 4 cm, 5 cm, 9 cm:** de leerling gebruikt «≥» in plaats van «>» en denkt dat \(4 + 5 = 9\) net past. Typische fout: de driehoeksongelijkheid verwarren met «de som van twee zijden is gelijk aan de derde». Dan liggen de drie punten op één rechte (hoek 180°) en is er geen driehoek: de cirkelbogen raken elkaar in precies één punt op de rechte AB.
- **Keuze 4 — 1 cm, 2 cm, 4 cm:** de leerling ziet dat \(1 + 2 = 3\) dicht bij 4 ligt of controleert alleen \(1 + 4 = 5 > 2\) en \(2 + 4 = 6 > 1\). Typische fout: de som van de twee kortste zijden niet vergelijken met de langste: \(1 + 2 = 3 < 4\), dus geen snijpunt en geen driehoek.

## C2 · Doelen

- **Ik kan een cirkel construeren met gegeven middelpunt en straal.**
  - Bewijs: A1 vraag 2 (cirkel met straal 4 cm: diameter \(2 \times 4 = 8\) cm, passeropening 4 cm), A2 dia 6 (straal 3 cm → diameter 6 cm), B1 opgave 3 (cirkel met straal 3 cm → diameter 6 cm), B2 opgave 1 (cirkel met straal 2,5 cm en diameter 50 mm).
- **Ik kan een driehoek construeren met drie gegeven zijlengtes en controleren of dat kan.**
  - Bewijs: A1 vraag 1 (passer en liniaal, bogen met stralen 5 cm en 6 cm om A en B), A2 dia 2 (3, 4 en 8 cm: \(3 + 4 = 7 < 8\), niet mogelijk) en dia 4 (stappenplan), B1 opgave 1 (7 cm, 6 cm en 5 cm → keuze 1), B1 opgave 2 (3, 4 en 8 cm kan niet → keuze 2), B2 opgave 4 (driehoek 4, 5 en 6 cm construeren en beschrijven), B2 opgave 6 (2, 3 en 6 cm: oorzaak en verbetering naar 4 cm), B2 Sneller klaar (3, 4 en 5 cm), C1 (alleen 6, 8 en 11 cm kan).
- **Ik kan de middelloodlijn van een lijnstuk construeren met passer en liniaal.**
  - Bewijs: A2 dia 3 (definitie: de middelloodlijn met passer en liniaal) en dia 5 (stappenplan), B1 opgave 4 (keuze 1: twee cirkelbogen met dezelfde straal groter dan de helft van AB, snijpunten verbinden), B2 opgave 2 (AB = 6 cm: constructie en uitleg waarom elk punt op de middelloodlijn even ver van A als van B ligt).
- **Bijkomend geoefend (geen apart «Ik kan»-doel):**
  - Supplementaire hoek: A2 dia 6 (\(180^\circ - 35^\circ = 145^\circ\)), B1 opgave 5 (145°), B2 opgave 3 (\(180^\circ - 40^\circ = 140^\circ\)).
  - Ruit met zijde en hoek: B2 opgave 5 (ruit met zijde 3 cm en hoek 60° als twee gelijkzijdige driehoeken; hoeken 60° en 120°).
  - Controle met GeoGebra (optionele Toolbox): cirkel met middelpunt en straal en de rechte.
