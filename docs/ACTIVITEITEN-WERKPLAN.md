# Werkplan: alle STEM-schermen in de stijl van het ABC-lesbord

**Huidige referentie:** zie [DESIGN.md](DESIGN.md) voor de afwerking van het
groene papier, de kaarten en de keuzepagina's. De vaknaam leidt terug naar de
start; de activiteitentab naar ABC. De openingsdia gebruikt pictogrammen met
kernwoorden. Test de presentatie zowel vanaf een gewoon als vanaf een al
schermvullend bord. Gebruik B1 (het leerlab) van **Eerstegraadsfuncties** als
uitgewerkt voorbeeld voor een volgend leerlab.

De werkpakketten W0–W6 hieronder beschrijven de eerdere proef. Hun
scopeafbakening is historisch waar die afwijkt van bovenstaande wijzigingen.
De inventaris is oorspronkelijk
gebaseerd op `88e6412`; gebruik dat alleen als historische componentreferentie.
Met *actief* bedoelen we bereikbaar via de publieke voorbeeldles; met
*voorbereid* bedoelen we een ondersteunde variant die geen publieke les gebruikt.
Dat laatste is geen bewijs dat de variant werkt.

**Historische verwijzing:** de [bordproef voor projectie](bordproef/README.md)
documenteert ronde 3 (kaartcontour en eerdere behandelingen van activiteiten,
doelen en Toolbox). Gebruik de beelden alleen voor historische vergelijking,
niet als actuele ontwerp- of acceptatiecriteria waar ze hieronder afwijken.

**Aanvulling na de technische stabilisatie (26 december 2026; inmiddels
historisch).** STEM wordt in de eerste plaats voor wiskunde gebruikt. De kaart
**Oefen stap voor stap** in fase B van de toenmalige Boyle-demo was vervangen
door de generieke labkaart **Onderzoek druk en volume**; de hele demo is op
30 december 2026 verwijderd. De gedeelde labbouwstenen staan in `src/labs/` met
`src/abc/LabActivity.vue` en het kaarttype `lab`. De eerste openbare
wiskundeles is **Eerstegraadsfuncties**
(3e jaar, `lessen/eerstegraadsfuncties/`) met het lab `linear-function`
(`a` en `b`, grafiek, waardentabel, nulwaarde en tekentabel). Het kaarttype
`guided` en `src/guided/GuidedPath.vue` blijven beschikbaar voor lokale
testlessen, maar geen openbare les gebruikt ze nog.

**Aanvulling na de fysica-opruiming (30 december 2026).** De Boyle-demo, de
gasvergelijking, het vak Fysica en de route `lessen/druk-en-volume/` zijn
verwijderd. De generieke labbouwstenen, waaronder `inverse-proportion` voor
Nando 2 M9, zijn behouden. Verwijzingen naar Boyle hieronder horen bij de
historische proef; de actuele referentie is **Eerstegraadsfuncties**.

## Opdracht om aan een agent te geven

> Werk in `C:/Users/Albert/stem`, niet in de Willebroek-repo. Lees `AGENTS.md`,
> `docs/DESIGN.md`, `docs/ONTWERP.md` en dit werkplan. Kies het werkpakket dat
> bij de opdracht past. Vergelijk een nieuw leerlab met het B1-referentielab
> en voer de passende controles uit de testkaart uit. Rapporteer werkelijk
> uitgevoerde controles en open punten; claim geen test of goedkeuring die niet
> heeft plaatsgevonden.

Doel: een leerling herkent **waar die is, wat die nu moet doen en hoe die verder
of terug kan**, ook als lezen en plannen moeite kosten. Geen visuele uniformiteit
ten koste van het gebruik: een ticket, een oefenlijst, een lab, een leerpad en
een slide doen verschillend werk. Zet de hiërarchie van boven naar beneden als
kop/grote leerlingtaak, context/beeld en apart onderaan bediening/lesnavigatie.
Gebruik donkere tekst met hoog contrast; nooit lichtgrijze tekst.

## Wat niet verandert

- **Vast:** start/landing, leskeuze, kopbalk, zelfstandig leerpad, A2 en
  presentatie. De ABC-indeling met vaste titels, kaders, iconen, mediumrails en
  fasen blijft staan. De openbare lessen gebruiken ± 15 min voor A, ± 30 min voor
  B en ± 5 min voor C; in kolom B staat **Leerlab** boven **Oefeningen**.
  Krijtstreep hoort alleen
  op actieknoppen binnen een actieve ABC-activiteit, niet op overzichtkaarten of
  tussen teksten. `88e6412` en de ronde-3-proef zijn historische referenties.
  De terugtab blijft **← ABC-overzicht** naar hetzelfde lesbord. Geen gewijzigde
  URL’s, lesmatrix of extra navigatie.
- De lesfasen, scores, links en opslag blijven gelijk; de onderste kaartnavigatie
  volgt de volgorde van de kaarten in de lesdata. A1 bevat twee open
  retrievalvragen met elk een denktimer van 40 seconden. De leerkracht start,
  pauzeert of hervat de timer via de secondeweergave en zet hem met een klik op
  **Denktijd** terug op 40 seconden; er is geen aparte start- of resetknop. De
  denkballon naast de vraag toont of verbergt het antwoord (**Toon antwoord** /
  **Verberg antwoord**); dat mag op elk moment en slaat dan de resterende
  denktijd over. De recallvragen gebruiken de context uit de lesdata. C1 is een
  snelle visueel ondersteunde meerkeuzevraag. Boekwerk is geen automatisch gecontroleerd
  antwoord en leerpadvoortgang is geen cijfer. Voeg geen echte namen,
  schoolmateriaal of verborgen correctiesleutels toe en importeer geen andere
  Willebroek-activiteiten.
- Gebruik `src/paper-theme.css` voor de kopbalkkleuren, stift en uitlijning en
  `src/style.css` voor leesvlakken, accentkleuren, knoppen en focus. Scope nieuwe
  CSS lokaal. Als je iets deelt, hergebruik wat rol en gedrag deelt; geen
  vervanging van alle generieke `.btn`, `.badge` of `.modal-fullscreen`-regels.
- Zacht papier met vezels loopt door van de navigatie en het bord naar alle
  activiteiten en het zelfstandige leerpad. Een dialoog blijft een licht vlak
  bovenop het bord. Witte vlakken zijn functioneel (bijvoorbeeld keuzes of
  feedback), geen kader rond de volledige opdracht. De **drager** bepaalt het
  accent: digitaal blauw, presentatie rood, schrift/bundel groen. Tekst blijft
  donker en hoog contrasterend; gebruik geen lichtgrijs. Feedback krijgt altijd
  tekst en zo nodig een icoon.
- De presentatie heeft een eigen 16:9-canvas met rood, wit en marineblauw.
  Laat dat canvas een presentatie blijven: geen papiervezels, ABC-header,
  logo of appnavigatie *op* de slides. De leerkrachtbediening eromheen volgt
  wel dezelfde helderheid en leesbaarheid als die van het lesbord.

## Inventaris en volgorde

| Pakket | Scherm/familie | Bron en ingang | Te bekijken en te behouden |
| --- | --- | --- | --- |
| **W0 · vast** | Start/landing, leskeuze, ABC-overzicht en kopbalk | `src/navigation/`, `src/abc/AbcBoard.vue`, `BoardHeader.vue`, `board.css`; zie de routes hieronder | Start/landing en leskeuze zijn context/placeholders en blijven vast. Behoud ABC-titels A **Wat weet je nog?** / **Presentatie**, B **Leerlab** / **Oefeningen**, C **Exitticket** / **Doelen bereikt?**, plus vaste kaarten, kaders, iconen en mediumrails. Geen subtitels of krijtstrepen tussen teksten; krijtstreep alleen op actieknoppen in een actieve ABC-activiteit. De ronde-3-contour is een historische referentie. |
| **W1 · proef** | A1 `recall` en C1 `exit` | `src/abc/AbcBoard.vue`, `src/abc/TicketActivity.vue`, lesdata; **Wat weet je nog?**, **Exitticket** | A1 bevat twee open retrievalvragen met elk een denktimer van 40 seconden. De secondeweergave start, pauzeert of hervat de timer; een klik op **Denktijd** reset naar 40 seconden. De denkballon naast de vraag toont of verbergt het antwoord en is altijd beschikbaar; bij een vroege onthulling stopt de timer en wordt de resterende tijd overgeslagen. Een pijl links van de timer gaat terug naar een eerdere vraag met de al getoonde oplossing en bijbehorende figuur; de pijl rechts in de bedieningsgroep gaat verder. Timer en vraagnavigatie staan linksonder, Presentatie rechtsonder. C1 toont één vraagkop en vier klikbare regels op het papier, met het functievoorschrift bij de grafiek. Feedback blijft in de lijst; de figuur verschuift niet en de leerkracht licht toe. |
| **W2 · proef** | B1 `lab` en B2-oefeningen | Zelfde ABC-component; **Leerlab**, **Oefeningen** | B1 gebruikt het schuifregelaar-icoon voor elk leerlab en toont per toestand één viewport. Houd zichtbare labels, waarden, toetsenbordbediening en tekstuele samenvatting bij de figuur. B2 toont verplichte oefeningen en bekende boekreferenties. Alleen de nummers zijn groen. Extra oefeningen verschijnen via **Sneller klaar?** in de gewone lesknopstijl. |
| **W3 · proef** | C2/Doelen en Toolbox-inhoud; naamkiezer ongewijzigd | `src/abc/LessonGoals.vue`, doelen-`dialog` in `AbcBoard.vue`; `src/abc/BoardToolbox.vue`; `src/teacher/NamePicker.vue`, `src/teacher/dialog.css`, `src/mount-page.js` | C2 opent dezelfde modal als **Doelen**, met **Doelen bereikt?** als kop. Toon dezelfde doelen zonder scroll op desktop en projectie; de terugblik gebruikt leerlingwerk als bewijs. In de Toolbox opent de leerkracht de beschikbare tools rechtstreeks in een nieuw tabblad. Naamkiezer blijft ongewijzigd. |
| **W4 · buiten huidige proef · optioneel** | Zelfstandig leerlingpad | `src/guided/GuidedPath.vue`, `src/guided/main.js`, `src/guided/MathText.vue`, `src/guided/progress.js`, `src/guided/feedback.js`, relevante `.fullscreen-*` en `.ticket-option*` in `src/style.css` | De gedeelde renderer blijft beschikbaar voor lokale testlessen, zonder ABC-balk of klaskeuze. Geen openbare les heeft nog een `guidedPath`; het ABC-bord is zelf de begeleide route. De opgesomde gedragstests gelden alleen voor een afzonderlijke leerpadopdracht. |
| **W5 · buiten huidige proef** | A2-presentatie, modal en gebruikte layouts | `src/components/modals/PresentationModal.vue`, `src/components/presentation/SlideTitle.vue`, `SlideSteps.vue`, `SlidePredict.vue`, slidegedeelte `src/style.css`; **Verklaar het met het deeltjesmodel** | Geen herontwerp. Behoud het bestaande 16:9-canvas, de onthulbediening op de dia en de navigatie linksonder. |
| **W6** | Voorbereide varianten en toekomstige schermen | Zie twee lijsten hieronder; `src/components/activities/MathGraphSvg.vue` is alleen een hulprenderer bij bepaalde slides, geen publiek lab op het bord | Geen nieuwe publieke lespagina’s. Per variant vastleggen: lokaal gecontroleerd, te herwerken, of uitgesteld met concrete reden. Niet als goedgekeurd tellen omdat de component compileert. |

### B1-referentielab: Eerstegraadsfuncties

Het leerlab van **Eerstegraadsfuncties** is de gouden standaard voor nieuwe leerlabs. Het eerste scherm (**Grafiek**) heeft schuifregelaars voor `a` en `b`, de live rechte en dezelfde stappentabs. Het voorschrift staat in de lege hoek van de grafiek (`LinearFunctionScene.vue`) en de grafiek vult het beschikbare vlak (`fill` op `CoordinatePlane.vue`). Op brede schermen staan de stappentabs naast de leskop, zodat de grafiek de volledige hoogte tussen kop en lesnavigatie krijgt. De volgende stappen gebruiken dezelfde gedeelde `a` en `b` en zijn eveneens interactief:

- **Vraag** (`Verander één parameter.`): knoppen `.lab-probe[data-probe="a"] .lab-probe__button` (`-2`, `0`, `2`) en `.lab-probe[data-probe="b"] .lab-probe__button` (`-3`, `0`, `3`). De leerling verandert telkens één parameter; de andere blijft staan. De statusregel `.lab-probe__status` noemt het effect (`a = 2: de rechte stijgt.`, `b = -3: de rechte snijdt de y-as in (0; -3).`). De grafiek toont de live rechte met het y-snijpunt en de vorige rechte als streeplijn; `.lab-reference-note` zegt wat er veranderde (`Streeplijn: f(x) = 2x - 3. Het snijpunt met de y-as blijft gelijk.` of `Streeplijn: f(x) = 2x - 3. Zelfde helling, 2 omhoog.`).
- **Kenmerken** (`Kies een kenmerk en verklaar het.`): de vier `.lab-feature`-regels dragen `.lab-trend`, `.lab-intercept`, `.lab-zero` en `.lab-sign` met `aria-pressed`. Ze staan rechtstreeks op het papier zonder kaders; de actieve regel heeft een markeerstreek via `::before`, net als de regels van het exitticket. Klikken licht het bijbehorende kenmerk op de grafiek op (snijpunt, nulpunt of tekengebieden). `.lab-feature-detail` geeft de korte verklaring of berekening; op ruime schermen toont `LinearSignTable.vue` de echte tekentabel in plaats van die korte tekst.
- **Tabel** (`Kies x en volg de berekening.`): de x-waarden staan via het `#x`-slot van `ValueTable.vue` rechtstreeks in de tabel als `.lab-x-choice`-knoppen. De gekozen kolom licht op, `.lab-calculation` toont de stapsgewijze berekening (`f(0) = 2 · 0 - 3 = -3`), `.lab-table-note` meldt het bijbehorende punt of `buiten het bereik`, en de grafiek markeert het punt met richtlijnen naar de assen.

Randgevallen die dit referentielab afdekt: een constante functie (`a = 0`), de nulfunctie (`a = 0` en `b = 0`), uiterste waarden, `b = 0` (één punt `(0; 0)` met dubbele betekenis in de tekst), een nulpunt buiten het domein of bereik, een tabelwaarde buiten het bereik (`Het punt (-2; -7) valt buiten het bereik.`), en een repeterende nulwaarde: `a = 3, b = -1` geeft `x = 1/3 ≈ 0,33` en `(1/3; 0)`, nooit `x = 0,33`.

De bouwstenen staan in `src/labs/LinearFunctionLab.vue`, `LinearFunctionScene.vue`, `LinearSignTable.vue`, `CoordinatePlane.vue`, `ValueTable.vue`, `linear-function.js` en `lab-cockpit.css` (alleen `.function-lab`-regels voor de nieuwe stappen).

### B1-proef: Gemiddelde en mediaan

`src/labs/StatisticsLab.vue` gebruikt hetzelfde principe van één taak per
weergave. **Gegevens** toont een puntenstrook; **Tabel** telt de waarden
en ontsluit **Vergelijk**. Daar voorspelt de leerling eerst, test dan met
één gewijzigde meting op een vaste as en vergelijkt beide centrummaten.
`src/labs/DotPlot.vue` wordt ook gebruikt in A1 en C1, waar de stippen
de visuele informatie dragen. Het scenario `statistics` controleert de
stappen, toetsenbordbediening, figuur, juiste en foute keuzen en overloop
op compacte en brede formaten. Beamer- en klasgebruik vragen nog een proef.

### B1-proef: Spiegelen en verschuiven

`src/labs/TransformationLab.vue` houdt hetzelfde hoekpunt vast tussen de
standen **Spiegel** en **Schuif**. Beweeg A door te slepen, met de pijltoetsen
op het punt of via de zichtbare 44px-bediening. De as of vector en de
verschillende lijnsoorten onderscheiden het origineel en zijn beeld naast
de letters. `TriangleFigure.vue` wordt ook als vaste figuur gebruikt in A1,
A2 en C1. Het scenario `transformations` toetst grensposities, muis,
toetsenbord, figuurlabels en overloop. Beamer- en klasgebruik vragen nog een proef.

### B1-hergebruikproef: draaien en puntspiegeling

Twee lessen hergebruiken `src/labs/TransformationLab.vue` en `TriangleFigure.vue`
met de nieuwe regels `{ kind: 'rotation', angle, center }` en
`{ kind: 'point-reflection', center }`. De figuur toont het centrum als punt
`M` en bij een draaiing de draaiboog van A naar A′ (bij puntspiegeling de
stippellijn door A, M en A′). De leerling voorspelt eerst of lengte en
omloopzin gelijk blijven en beweegt daarna punt A. **Draaien om een centrum**
draait 90° tegen de klok rond M(6; 5); **Puntspiegeling** spiegelt om M(7; 3).
Het scenario `rotations` controleert onder meer het centrum `M`, de
coördinaten van A′ na verschuiven met knoppen en pijlen, de labelplaatsing, de
presentatiedia’s en de overloop van 901×600 tot 1920×1080.

### B1-proef: Eerstegraadsvergelijkingen

`src/labs/EquationLab.vue` laat per toestand één bewerking kiezen, de
nieuwe gelijkheid bekijken of de oplossing controleren in de originele
vergelijking. Een mislukte keuze wijzigt de vergelijking niet. Bij een
juiste keuze gaat focus naar de nieuwe opdracht. `EquationFigure.vue`
toont dezelfde wiskundenotatie ook in A1 en C1. Het scenario `equations`
toetst toetsenbord, feedback, stappen, exacte breuken en overloop. Beamer-
en klasgebruik vragen nog een proef.

### B1-proef: Getallen op de getallenas

`src/labs/NumberLineLab.vue` begint met twee plaatsopdrachten en ontsluit
vervolgens het vergelijken. De schaal blijft per opgave vast. Tik of sleep
op de as, gebruik de pijlen op het verplaatsbare punt of spring met Home/End
naar de grenzen. Foute plaatsingen krijgen een richtingshint; bij een juiste
vergelijking verklaart de feedback welk punt links ligt. `NumberLineFigure.vue`
toont dezelfde as ook vast in A1, A2 en C1. Het scenario `number-line`
toetst muis, toetsenbord, negatieve breuken, leesruimte en navigatie.
Beamer- en klasgebruik vragen nog een proef.

### B1-proef: Kwadratische functies

`src/labs/QuadraticLab.vue` onthult de schuifregelaar pas na een voorspelling.
De twee proeven variëren het teken en de absolute waarde van `a` bij dezelfde
top. Vergelijk met de streeplijn; bij `a = 0` verdwijnt de topmarkering en
staat er expliciet **geen parabool**. `QuadraticFigure.vue` deelt de grafiek
met instap, presentatie en exitticket. Het scenario `quadratic-function`
controleert onder meer toetsenbord, voorspelling, vaste asschalen,
leesbare labels en vrije lesnavigatie. De beamerproef is door de leerkracht
gemeld als gelukt.

### B1-proef: Stelsels van vergelijkingen

`src/labs/LinearSystemLab.vue` tekent twee rechten `first` en `second` als
`y = ax + b` met gelijke asschalen (`CoordinatePlane.vue` via
`LinearSystemFigure.vue`). De leerling voorspelt eerst wat er gebeurt als de
helling van `g` gelijk wordt aan die van `f` (evenwijdig, geen oplossing) en
daarna als het y-snijpunt van `g` gelijk wordt aan dat van `f` (het snijpunt
wordt `P(0; 1)`). Pas na de voorspelling test de leerling met de regelaar. `f`
blijft staan; zodra de regelaar beweegt, blijft de beginrechte van `g` als
gelabelde streeplijn zichtbaar. Het snijpunt wordt exact weergegeven, ook als
breuk, en de oplossing wordt gecontroleerd door `x` in beide vergelijkingen in
te vullen; buiten het assenkoppel meldt de status dat het snijpunt buiten de
grafiek ligt. `LinearSystemFigure.vue` zet ook `f` en `g` bij de rechten en toont
dezelfde figuur met legenda in A1, A2 en C1; in het lab zelf staan de formules
met kleurstalen naast de grafiek en heeft de streeplijn een eigen label. Het scenario `linear-system` in
`scripts/browser/linear-system.mjs` controleert onder meer de weergaven op
desktop en projectie, de presentatiedia’s, de twee voorspel-en-teststappen,
toetsenbord, exacte breuken, de exitticketfiguur en de doelen.
De beamerproef blijft open.

### B1-proef: Rekenen met negatieve getallen

`src/labs/ArithmeticLab.vue` toont één opgave en één stap tegelijk. De leerling
typt een getal of uitdrukking; `src/labs/arithmetic.js` controleert de exacte
waarde met `src/guided/rational.js`. `-1` en `1` verschillen, `2/4` en `0,5`
zijn gelijk. Foutieve antwoorden blijven in het invoerveld staan en tonen de
hint; lege of ongeldige invoer geeft een concrete melding. Het scenario
`negative-numbers` controleert onder meer de twee open instapvragen, de
uitgewerkte presentatie, de invoercontrole en overloop op desktopformaten.

### B1-hergebruikproef: Rekenen met breuken

De klas maakt breuken eerst gelijknamig op papier, en gebruikt daarna
hetzelfde `arithmetic`-lab om de waarde van tussenresultaten en uitkomsten
te controleren. De leerkracht laat een gekozen noemer of een gevraagde
vereenvoudiging in het schrift verantwoorden. Het scenario `fractions`
toetst gelijkwaardige schrijfwijzen, een afgeronde waarde die niet exact
gelijk is, herstel na feedback en de terugweg naar het bord.

### B1-proef: Intervallen en lineaire ongelijkheden

`src/labs/IntervalLab.vue` toont een getallenas met optioneel interval via
`NumberLineFigure.vue` en `src/labs/intervals.js`. De leerling kiest een van
drie of vier intervallen; de as toont meteen het gekozen interval met open of
gesloten eindpunten en een pijl bij oneindig. Pas na **Controleer** volgt
feedback. Een fout antwoord blijft staan met een hint; een juist antwoord
toont de exacte uitleg en de knop **Volgende**. Het scenario `intervals`
controleert twee lessen via de gewone lesingang: **Intervallen op de
getallenas** (begrensd gemengd interval, halfrechte en halve grens) en
**Lineaire ongelijkheden** (tekenomkering bij een negatieve coëfficiënt,
getypte grenscontroles en een nieuw exitticket). Grenspunten worden precies
getoetst op de streepjes van de as.

### B1-hergebruikproef: Omgekeerd evenredig verband en snelheid en tijd

Twee volledige wiskundelessen gebruiken het bestaande `inverse-proportion`-lab
zonder wijziging aan `InverseProportionLab.vue`, `inverse-proportion.js` of het
lescontract:
- `omgekeerd-evenredig-verband`: vaste oppervlakte 12 cm², lengte `l` en
  breedte `b`, tabelwaarden `1, 2, 3, 4, 6, 12`.
- `snelheid-en-tijd`: vaste afstand 60 km, snelheid `v` en tijd `t`,
  tabelwaarden `5, 10, 15, 20, 30, 60`.

De leerling voorspelt eerst wat verdubbeling van de eerste grootheid met de
tweede doet, controleert daarna met de schuifregelaar dat het product constant
blijft en leest de formule, het verband en de waardentabel op de tabbladen.
De tab **Vraag** toont de lesprompt. De browsercontrole opent beide lessen via
de gewone lesingang, wijzigt de waarde met de knop en het toetsenbord en
controleert tabelwaarden en overloop op 901×560 tot 1920×1080.

### 1920×1080-controle van alle lessen

Het scenario `projection` (`scripts/browser/projection.mjs`) opent elke les uit
de catalogus op 1920×1080, de resolutie van een 14-inch laptopscherm dat naar
de beamer wordt gedupliceerd. Per les controleert het: het bord, beide open
instapvragen dicht en open, elke presenteerdia met alle stappen onthuld, de
beginstand van het lab, het schriftwerk met en zonder extra opdrachten, het
exitticket met een foute keuze en de doelen. Er mag geen horizontale overloop
zijn, geen inhoud buiten het scherm vallen en geen dia of doelenvenster
scrollen.

### B1-proef: Hoeken en de bissectrice

`src/labs/AngleLab.vue` toont per opgave één hoekfiguur via `AngleFigure.vue`
en `src/labs/angles.js`. De figuur tekent halfrechten met pijltjes, bogen met
gradenlabels, het rechtehoekteken en optioneel een label zoals `b` bij de
bissectrice. De leerling rekent op papier, typt de hoek in graden en
controleert. Na een fout blijft de invoer staan en toont het lab de hint; na
een juist antwoord verschijnt de berekende hoek op de figuur en volgt de
uitgebreide uitleg. Het scenario `angles` controleert twee lessen via de gewone
lesingang: **Hoeken bij snijdende rechten** (overstaande hoeken, nevenhoeken,
gestrekte hoek, complementaire hoeken in een rechte hoek) en **De bissectrice
van een hoek** (tweede helft, halve hoek bij gegeven hele hoek, hele hoek bij
twee helften). De figuur wordt ook gecontroleerd in de instap, de presentatie
en het exitticket.

### B1-proef: de hyperbool f(x) = c/x met beide takken

Twee Nando 4 M13-lessen gebruiken het uitgebreide `inverse-proportion`-lab
met `bothBranches: true` en `cOptions`. Het lab tekent beide takken, wisselt
tussen een positieve en een negatieve constante (`c = 4`/`c = −4` en
`c = −6`/`c = 6`), toont bij `x = 0` de poolmelding zonder punt op de grafiek
en zet in de waardentabel een verticaal streepje bij de pool. De tab
**Verband** toont het constante product, het verloop per tak en de kenmerken
(domein, bereik, geen nulwaarde, tekentabel en symmetrie `f(−x) = −f(x)`).
Het scenario `inverse-hyperbola` controleert onder meer de twee takken, het
wisselen van `c`, de pool `x = 0`, negatieve `x`, de waardentabel, toetsenbord
en overloop van 901×560 tot 1920×1080.

### B1-proef: klassen en histogram

`src/labs/HistogramLab.vue` en `HistogramFigure.vue` gebruiken
`src/labs/histogram.js`. De leerling groepeert metingen één voor één in klassen
`[a, b[`; het histogram groeit mee en een meting op een klassengrens krijgt
gerichte uitleg over de ondergrens en de bovengrens. Daarna leest de leerling
aantallen af met getypte vragen. Twee lessen gebruiken dezelfde bouwsteen:
**Histogram en klassen** (metingen groeperen, klassenbreedte, frequentie en
aantallen onder een grens) en **Metingen op een klassengrens** (metingen 15, 20
en 25 op de grenzen en het effect op het histogram). Het scenario `histogram`
controleert onder meer de groeiende staven, de grensfeedback, de vragen, de
figuren in instap/presentatie/exitticket en de overloop van 901×560 tot
1920×1080.

### Voorbereid, niet actief in de openbare lessen

- **Leerpad:** diagnostische `quiz`, hulp na meerdere foute pogingen, `work`
  met deelvinkjes (de openbare lessen gebruiken de standaardbediening),
  ingevulde `activity`-slot, `wide`-variant, strategieblok, opmerking,
  externe links en lange formules. De lokale testfixture gebruikt tekst en
  formules; geen simulatie. De flags en optionele velden staan in
  `GuidedPath.vue`. Test ook de opslagwaarschuwing bij
  geweigerde opslag en herstel met bestaande data, niet door de sleutel te wisselen.
- **Presentatie:** 34 geregistreerde layouts. De openbare lesdata gebruiken
  titel, stappen, denkvraag, waardentabel (`value-table`), het meetkunderooster
  (`triangle-figure`), `equation-solver`, `number-line`, `angle-figure`,
  `histogram`, `definition`, `quadratic-figure` en `linear-system`, de
  eerstegraadsgrafiek (`linear-function`) en de `sign-table`. De 20 overige
  staan hieronder volgens `layoutComponentMap` in `PresentationModal.vue`;
  `discipline` verschijnt automatisch als Afspraken:
  - Tekst of verhaal: `discipline`, `standard`, `big`, `definition`,
    `realworld`, `summary`, `closing`.
  - Compositie of beeld: `hero`, `image-hero`, `image-grid`, `comparison`,
    `split`.
  - Oefenen of herhalen: `exercise`, `multichoice`, `recap`, `worked-example`,
    `book-example`, `theorem-proof`.
  - Formule, tabel of grafiek: `equation`, `math-graph`, `properties`.
  - De optionele onderdeelkiezer, discipline-injectie, meerkeuze-feedback
    en lege/onbekende layout zijn eveneens modaltoestanden. Voor grafieken:
    assen, eenheden, legenda, hertekenen en bediening controleren, niet alleen
    de kleur. Wijzig geen schaal of berekening bij een visuele ingreep.

Gebruik voor niet-bereikbare varianten kleine synthetische fixtures in de
lokale testopstelling (bijvoorbeeld onder `scripts/fixtures/`), niet als extra
Vite-productie-ingang of item in de catalogus. Begin met één fixture per
familie, vink pas daarna individuele varianten af met bewijs. Een ongebruikte
layout verwijderen, opsplitsen of publiek maken is een afzonderlijke beslissing.

### Controles bij technische wijzigingen

- Controleer een volgende les via de [stappen voor het lesregister](ONTWERP.md#een-volgende-les-toevoegen).
  Gebruik de lokale tweede testles om een tweede wiskundeles en de
  onafhankelijkheid van leerlingvoortgang te toetsen.
- Houd verwachtingen over de exacte inhoud van een specifieke les gescheiden
  van de controles die voor iedere les gelden. De browsercontrole in
  `scripts/routes.browser.mjs` volgt de leskeuze naar het bord en bezoekt
  alle zes ABC-kaarten: de instap toont antwoorden pas na onthulling, de
  presentatie opent met Afspraken, lab en schriftwerk laden, het exitticket
  markeert de gemaakte fout en het juiste antwoord, en de doelen zijn bereikbaar.
- Gebruik `npm run check`, `npm run build` en `npm run smoke` voor de lokale
  controle. Als de leerlingflow verandert, draai ook `npm run test:browser`.
  Beoordeel wijzigingen in gedeelde opmaak ook op de andere ingangen.

## Uitvoering · huidige ontwerp-proef

1. **Houd de scope klein.** Respecteer bestaand werk. Start/landing, leskeuze,
   kopbalk, ABC-posities/kaders/iconen/mediumrails, A2/presentatie en het
   zelfstandige leerpad blijven buiten deze proef. W1–W3 behandelen A1, B1, B2,
   C1, C2/Doelen en alleen de Toolbox-inhoud.
2. **Behoud de vaste ABC-titels en vorm.** Gebruik A **Wat weet je nog?** /
   **Presentatie**, B **Leerlab** / **Oefeningen**, C **Exitticket** /
   **Doelen bereikt?** Geen subtitels of krijtstreep tussen teksten. Krijtstreep
   staat alleen op actieknoppen in een actieve ABC-activiteit.
3. **Pas de activiteitshiërarchie toe.** Zet kop/grote leerlingtaak voorop,
   context/beeld daarna en bediening/lesnavigatie apart onderaan. A1 heeft twee
   open retrievalvragen met elk een timer van 40 seconden en een klikbare
   denkballon voor antwoordonthulling; de leerkracht kan de resterende tijd
   overslaan, de timer via **Denktijd** resetten en met pijlen tussen vragen
   wisselen. B1 toont één viewport per toestand en ontsluit alleen benodigde
   bediening en latere weergaves stapsgewijs. B2 is een oefenlijst met
   boekreferenties indien bekend en facultatieve papieren differentiatie. C1 is
   een snelle visueel ondersteunde meerkeuzevraag.
4. **Behoud Doelen en de Toolbox-shell.** C2 opent dezelfde doelenmodal als
   **Doelen**. Zet de doelteksten voorop en vermeld alleen een noodzakelijke
   voorwaarde, in donkere inkt. Gebruik de compacte Toolbox voor directe
   leerkrachtlinks in plaats van uitklaphulp voor leerlingen.
5. **Lever ter beoordeling op.** Gebruik oudere beelden alleen als historische
   vergelijking waar ze niet botsen met deze afspraken. Noteer gewijzigde
   bestanden, werkelijk uitgevoerde controles, uitkomsten en open punten. Claim
   geen test of goedkeuring die niet is uitgevoerd; de afspraken blijven in proef
   tot afzonderlijke beoordeling.

## Testkaart voor ieder pakket

| Controle | Hoe aantonen |
| --- | --- |
| **Routes en terugweg** | Begin op `/stem/` bij **Demoklas · Wiskunde** en kies **Eerstegraadsfuncties**. Test ook de directe route `/stem/lessen/eerstegraadsfuncties/` en een ongeldige vakkeuze zoals `vak=fysica` (geen lessen). De terugtab in een kaart gaat naar hetzelfde ABC-bord; de browserknop Vorige blijft bruikbaar voor leskeuze. De vroegere `/stem/leerpaden/boyle/` en `/stem/lessen/druk-en-volume/` bestaan niet meer. |
| **Desktop en projectie** | Controleer het bord en de actieve kaarten onder andere op 901×600, 1280×720 en 1920×1080. Houd bij B1 elke toestand binnen één viewport en toon de nodige taak en bediening. Controleer Toolbox bij lange tekst of links en controleer de 16:9-schaal bij slides. Gebruik bij overflowtests `clientWidth` naast `scrollWidth`. Open start, leskeuze en een directe leslink ook onder de grens van 901×560: daar verschijnt alleen de melding **Open STEM op een computer**. |
| **Toegankelijkheid** | Eén duidelijk hoofdonderwerp, zichtbare labels, niet alleen kleur/hover; streef naar 44×44 px bediening zoals op het bord. Gebruik donkere tekst met hoog contrast en geen lichtgrijze tekst. Meet contrast van tekst/achtergrond (4,5:1 normale, 3:1 grote tekst); test echte Tab/Shift+Tab, Enter/spatie en Escape, zichtbare focus en focusherstel. Vermijd nieuwe decoratieve beweging; test reduced motion als er overgangsanimatie is. |
| **Gedrag en toestanden** | Test begin, verandering en einde van elke handeling. Bij A1: beide open retrievalvragen zijn aanwezig; elk heeft een denktimer van 40 seconden; het antwoord blijft verborgen tot expliciete onthulling. Test de denkballon naast de vraag vóór en tijdens de timer: die actie toont het antwoord, stopt de timer en slaat de resterende tijd over; nogmaals klikken verbergt het antwoord. Test dat een klik op **Denktijd** de timer naar 40 seconden reset en dat de pijl links van de timer terugkeert naar een al opgeloste vraag met het antwoord en de bijbehorende figuur intact. Bij B1: elke toestand toont één viewport en ontsluit latere weergaves pas stapsgewijs. Bij B2: lijst en eventuele boekreferenties zijn leesbaar; papieren differentiatie blijft optioneel. Bij C1: snelle visueel ondersteunde meerkeuze; bij C2: dezelfde doelenmodal als **Doelen**. Voor dialogen: sluit alleen de bovenste laag en focus keert terug. `N` werkt op de betrokken pagina, niet in een tekstveld; de naamkiezer mag geen slide of leerpadstap bedienen. |
| **Leerpad · alleen optionele W4** | Alleen bij een afzonderlijke leerpadopdracht: controleer foute keuze → uitleg → juiste keuze, optionele hulp en werkbevestiging, pauze/hervat, herladen, reset (en annuleren), geblokkeerde opslag en eindoverzicht. De lokale testles gebruikt sleutel `stem:leerpad:fictieve-tweede-les-v1`. Controleer `MathText`/MathML in tekst, keuzes, feedback en hulp. |
| **Bewijs en grenzen** | Breid `scripts/demo.browser.mjs` uit voor actief, gewijzigd gedrag; bestaande checks niet verzwakken. Voeg voor generieke varianten zo nodig lokale tests toe. Noteer beelden, uitslagen, bekende randgevallen en niet-uitgevoerde tests. Een groot browserbeeld is geen controle op de klasbeamer of in het echte klasgebruik. |

Voer per pakket de volledige controle uit (Chrome, eventueel `CHROME_PATH`).
De volgorde is `check`, `build`, `smoke`, en daarna de relevante
browsercontroles; bij een wijziging aan de leerlingflow ook `test:browser`.

```sh
npm run check
npm run build
npm run smoke
```

## Inhoudelijke acceptatie van een wiskundeles

Loop als reviewer de hele les als leerling én als leerkracht door. Los de
opgaven onafhankelijk op en controleer berekeningen, formules, eenheden,
figuren, antwoorden en feedback. Een technisch geldige les slaagt pas voor
deze review als iedere kaart hieronder haar didactische taak vervult.

| Kaart | Wat de reviewer controleert |
| --- | --- |
| **A1 · Wat weet je nog?** | Twee open, verschillende wiskundevragen halen gericht voorkennis op die de les nodig heeft. Elke vraag past bij 40 s denktijd en heeft een exact modelantwoord met de nodige redenering. De leerling kan de vraag beantwoorden met wat gegeven is. Figuur, legenda, bijschrift en toegankelijke beschrijving geven het antwoord niet voortijdig prijs. |
| **A2 · Presentatie** | Modelleert de nieuwe wiskunde met minstens één uitgewerkt voorbeeld op het niveau dat B vraagt. Toont tussenstappen en verklaart een beslissende stap of bespreekt een waarschijnlijke misvatting. Een lijst methodevoorschriften zonder voorbeeld volstaat niet. |
| **B1 · Leerlab** | De leerling doet betekenisvol wiskundewerk: bijvoorbeeld voorspellen en toetsen, construeren, ordenen of keuzes verantwoorden. De bediening en feedback maken het verband tussen handeling en resultaat duidelijk. Alleen klikken of waarden verschuiven zonder denktaak volstaat niet. |
| **B2 · Oefeningen** | De verplichte opdrachten zijn in de lestijd oplosbaar met de opgegeven gegevens en materialen en gaan van oefenen naar zelfstandig toepassen. De leerkracht heeft uitwerkingen of concrete succescriteria voor open werk. Een eventuele extra opdracht verdiept de wiskunde. |
| **C1 · Exitticket** | Meet een centraal lesdoel met een kort, nieuw geval dat de leerling zelfstandig kan oplossen. Eén antwoord is wiskundig juist en elke afleider hoort bij een plausibele fout. De opgave, figuur en toegankelijke tekst geven de keuze niet weg. De leerkracht heeft een korte uitleg van het juiste antwoord en weet wat een veelgekozen afleider kan betekenen. |
| **C2 · Doelen bereikt?** | Drie observeerbare ik-doelen. Elk doel is terug te vinden in concreet leerlingwerk uit B of C; dat hoeft niet allemaal in het exitticket te zitten. |

Een paraatheidsvraag zoals ‘Ben je er klaar voor?’ of een waarderingsvraag
zoals ‘Vond je de les nuttig?’ voldoet niet als wiskundevraag. Keur ook
schijnvragen af die inhoudelijk niets meten. Automatische controles bewaken
structuur en technisch gedrag; ze vervangen deze review niet. Noteer bij
een afkeuring de betrokken kaart, wat er fout gaat en welk bewijs bij
hercontrole nodig is. Pas daarna komt de les ter beoordeling bij de
leerkracht.

Laat de inhoud beoordelen door iemand anders dan de auteur. De reviewer
beantwoordt de instap, het schriftwerk en het exitticket eerst zonder de
opgegeven antwoorden te bekijken, en controleert ze daarna afzonderlijk.
De hoofdagent controleert de oplossing van de bevindingen en registreert
per les de inhoudelijke uitslag, de uitgevoerde technische controles en
wat nog in de klas beoordeeld moet worden. Het materiaal bij de les noemt
ook de eventuele voorbereiding of hulpmiddelen, de verwachte resultaten
van het schriftwerk en welke korte uitleg volgt op een typische fout in C1.

## Afspraak voor elk toekomstig scherm

Leg vóór het bouwen vier dingen vast: **doelgroep en handeling**, **ingang en
terugweg**, **familie uit bovenstaande inventaris**, en **toestanden die je
moet testen**. Hergebruik eerst de bijbehorende renderer of het bestaande
schermpatroon. Een simulatie kan meer ruimte nodig hebben, maar krijgt dezelfde
rustige bediening; geef kleuren in de simulatie een label/legenda en gebruik
geen lesmediumkleur als enige drager van resultaat. Bij een nieuwe renderer:
voeg de vindplaats en bediening toe aan de inventaris en één testbare situatie
voor fout/lege toestand indien relevant. Controleer bediening met toetsenbord
en leesbaarheid op desktop en projectie naast de bevroren referentie.

W1–W3 (A1, B1, B2, C1, C2/Doelen en Toolbox-inhoud) zijn **in proef**; W0 is
vast en W4/W5 vallen buiten de huidige proef. De wiskunde-instap controleert met de echte browserklok dat
beide timers 40 seconden lopen wanneer ze niet worden overgeslagen. Een vroege
antwoordonthulling via de denkballon stopt de timer; de pijl links van de timer
bewaart opgeloste antwoorden en hun figuren, en **Denktijd** reset de timer.
De [beelden van ronde 3](bordproef/README.md),
de [nulmeting en ticketproef](proef-w0-w1/README.md) en de [eerste oplevering
per pakket](activiteiten/README.md) zijn historische referenties; gebruik ze
alleen voor de versies die ze tonen en niet waar ze met dit plan botsen. Werk de
voortgang bij met `gepland`, `in proef`, `goedgekeurd` of `uitgesteld`, met bewijs
of reden. Publiceer geen bundel veranderingen vóór afzonderlijke beoordeling.
Noteer beamer- en klastests pas nadat ze werkelijk zijn uitgevoerd.
