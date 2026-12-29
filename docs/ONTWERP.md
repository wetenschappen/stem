# Ontwerpafspraken voor de overgang

De drie bewaarde onderdelen hebben elk een eigen rol: **ABC is het klassikale
overzicht, de presentatie draagt de gezamenlijke uitleg en de activiteiten op
het bord begeleiden het individuele werk.** STEM gebruikt wiskunde als
hoofdtoepassing; de fysicailes over Boyle blijft als compacte demo. Integreer
op lesniveau, niet door ABC-kolommen boven op elke leerlingstap te tonen.

De leerkracht gebruikt de site op desktop en beamer; de leerlingen werken op
papier en kunnen de les thuis op een computer herbekijken. `src/mount-page.js`
gebruikt voor start, leskeuze en lesroutes dezelfde ondergrens van 901 × 560
CSS-pixels. Onder die grens verschijnt alleen de verwijzing naar een groot
scherm; de lesinterface en sneltoetsen worden daar niet geopend.

## Start en leskeuze

- `/stem/`: klas en vak op één scherm. Is er per groep maar één optie, dan
  staat die al geselecteerd. **Bekijk lessen** stuurt de twee ids mee als
  `klas` en `vak`, zonder lokale opslag of account.
- `/stem/lessen/?klas=demoklas&vak=fysica`: alleen lessen voor die combinatie.
  De tab **← Klas en vak** neemt de selectie mee naar de start. Een onbekende
  selectie toont geen lessen; een geldige combinatie zonder lessen krijgt een
  lege-staatmelding.
- `/stem/lessen/druk-en-volume/`: rechtstreekse ABC-link zonder klaskeuze nodig.
  De terugtab in een kaart blijft **← ABC-overzicht**; de browserknop Vorige
  gaat terug naar de leskeuze als je daarvandaan kwam.
- `/stem/lessen/eerstegraadsfuncties/`: rechtstreekse ABC-link naar de
  wiskundeles over `f(x) = ax + b`.
- `/stem/lessen/gemiddelde-en-mediaan/`: rechtstreekse ABC-link naar het
  statistiekbord over het effect van één uitschieter.
- `/stem/lessen/transformaties/`: rechtstreekse ABC-link naar de meetkundeles
  over spiegelen en verschuiven.
- `/stem/lessen/eerstegraadsvergelijkingen/`: rechtstreekse ABC-link naar
  de algebrales over bewerkingen op beide leden.
- `/stem/lessen/getallenas/`: rechtstreekse ABC-link naar de les over het
  plaatsen en vergelijken van negatieve getallen en breuken.
- `/stem/lessen/kwadratische-functies/`: rechtstreekse ABC-link naar de les
  over het effect van de coëfficiënt `a` bij een vaste top.
- `/stem/lessen/stelsels-van-vergelijkingen/`: rechtstreekse ABC-link naar de
  les over stelsels van twee eerstegraadsvergelijkingen.
- `/stem/lessen/rekenen-met-negatieve-getallen/`: rechtstreekse ABC-link naar
  de les over rekenen met negatieve gehele getallen.
- `/stem/lessen/rekenen-met-breuken/`: rechtstreekse ABC-link naar de les
  over exact optellen en aftrekken van breuken.
- `/stem/lessen/intervallen-op-de-getallenas/`: rechtstreekse ABC-link naar
  de les over intervallen lezen en noteren.
- `/stem/lessen/lineaire-ongelijkheden/`: rechtstreekse ABC-link naar de les
  over lineaire ongelijkheden oplossen en als interval schrijven.
- `/stem/lessen/omgekeerd-evenredig-verband/`: rechtstreekse ABC-link naar
  de les over lengte en breedte bij een vaste oppervlakte.
- `/stem/lessen/snelheid-en-tijd/`: rechtstreekse ABC-link naar de les over
  snelheid en tijd bij een vaste afstand.
- `/stem/lessen/hoeken-bij-snijdende-rechten/`: rechtstreekse ABC-link naar
  de les over overstaande hoeken en nevenhoeken.
- `/stem/lessen/bissectrice/`: rechtstreekse ABC-link naar de les over de
  bissectrice van een hoek.
- `/stem/lessen/hyperbool-c-over-x/`: rechtstreekse ABC-link naar de les over
  de hyperbool `f(x) = c/x`.
- `/stem/lessen/symmetrie-hyperbool/`: rechtstreekse ABC-link naar de les over
  symmetrie en tekens bij `f(x) = c/x`.
- `/stem/lessen/histogram-en-klassen/`: rechtstreekse ABC-link naar de les over
  klassen en het histogram.
- `/stem/lessen/metingen-op-een-klassengrens/`: rechtstreekse ABC-link naar de
  les over metingen op een klassengrens.
- `/stem/lessen/draaien-om-een-centrum/`: rechtstreekse ABC-link naar de les
  over draaien over 90° rond een centrum.
- `/stem/lessen/puntspiegeling/`: rechtstreekse ABC-link naar de les over
  puntspiegeling om een punt.

`src/data/catalog.js` koppelt openbare klaslabels, vakken en lesmetadata aan
de module met lesinhoud. Nu zijn er **Demoklas · Fysica** (demo-les Druk en
volume) en **Demoklas · Wiskunde** (Eerstegraadsfuncties, Gemiddelde en mediaan,
Spiegelen en verschuiven, Eerstegraadsvergelijkingen, Getallen op de
getallenas, Kwadratische functies, Stelsels van vergelijkingen, Rekenen met
negatieve getallen, Rekenen met breuken, Intervallen op de getallenas,
Lineaire ongelijkheden, Omgekeerd evenredig verband, Snelheid en tijd bij vaste
afstand, Hoeken bij snijdende rechten, De bissectrice van een hoek, De hyperbool
f(x) = c/x, Symmetrie bij f(x) = c/x, Histogram en klassen, Metingen op een
klassengrens, Draaien om een centrum, Puntspiegeling). De leskeuze,
de bord- en leerlingingangen, Vite en de routecontroles gebruiken dezelfde
catalogus. Houd het aanbod schoolonafhankelijk. De vroegere afzonderlijke
leerlingingang `/stem/leerpaden/boyle/` is verwijderd: de wiskunde- en
fysicalessen leiden zelf via het ABC-bord.

### Een volgende les toevoegen

1. Maak een eigen module in `src/lessons/`. Geef het bord drie fasen met
   herkenbare kaart-ID’s. Kies per kaart een bestaand `kind`. Zet bij `recall`
   `thinkSeconds: 40` en twee items in `questions`, telkens met een eigen `id`,
   `prompt` en `answer`. Voeg `visualization` toe bij de vraag die beeld nodig
   heeft. De gasillustratie vergelijkt twee even brede cilinders, waarvan het
   tweede gasvolume de helft is van het eerste; de lineaire figuur toont
   `f(x) = ax + b`. Zet bij `paper` de verplichte oefeningen in `instructions`
   en zet eventuele opdrachten voor **Sneller klaar?** in `extraInstructions`.
   Geef een `exit`-kaart precies vier `options` en wijs de juiste keuze aan
   met `answerIndex` (vanaf nul). De leerkracht licht het antwoord mondeling toe.
   Kies bij `lab` een bestaand interactief model. Beoordeel een nieuw leerlab
   in een volledige lescontext volgens de
   [inhoudelijke acceptatie](ACTIVITEITEN-WERKPLAN.md#inhoudelijke-acceptatie-van-een-wiskundeles).
   Lever bij de les ook de uitwerkingen of succescriteria van het schriftwerk
   en de korte uitleg bij het exitticket voor de leerkracht.
   Een doel bestaat uit `prefix`, `verb` en `suffix`; de spaties tussen de
   onderdelen horen bij de tekst.
2. Registreer de les in `src/data/catalog.js` met een uniek `id`, `path`,
   doelgroep, vak, titel en `load` voor de module. Gebruik voor de pagina’s
   paden zonder voorloopslash en mét afsluitende slash. Vite voegt `/stem/` toe.
3. Een les kan zonder afzonderlijk leerpad. Wil je toch een eigen leerlingpad,
   leg dan `guidedPath` vast en gebruik een `guided`-kaart met dat pad. Kies
   een eigen versiegebonden `lesson.id` en `STORAGE_KEY` onder `stem:`. De
   openbare lessen gebruiken momenteel geen `guided`-kaart: het ABC-bord is
   zelf de begeleide route. De renderer en de contractcontrole blijven
   beschikbaar voor lokale testlessen.
4. Voeg voor ieder geregistreerd pad een `index.html` toe zoals bij Boyle.
   Gebruik `/src/abc/main.js` met als paginatitel `STEM · ABC-lesbord`. Heeft
   een les wel een leerpad, dan hoort daar `/src/guided/main.js` met als
   paginatitel `<lestitel> · STEM-leerpad` bij. De ingangen kiezen hun les via
   de URL. Een onbekende URL mag nooit ongemerkt het eerste item uit de
   catalogus laden.
5. Draai `npm run check`, `npm run build` en `npm run smoke`. Als de leerlingflow
   verandert, draai ook `npm run test:browser` en controleer de leesbaarheid in de
   browser. De tweede testles in `scripts/fixtures/` is uitsluitend voor lokale
   controles en hoort buiten de openbare catalogus.

## Wiskundeles: eerstegraadsfuncties

De eerste wiskundeles in de openbare catalogus is bedoeld voor het derde jaar
middelbaar en gebaseerd op onderwerpen uit de methode Nando 3: module 12
(Eerstegraadsfuncties en constante functies) en module 15 (Vergelijking van
rechten). Alle lesteksten zijn zelf geschreven; er is geen cursusmateriaal
overgenomen. De les behandelt `f(x) = ax + b` in drie fasen:

- **A Instap:** A1 bevat twee open retrievalvragen, elk met een denktimer van
  40 seconden en een klikbare denkballon naast de vraag voor het antwoord. De
  leerkracht kan het antwoord eerder tonen; daarmee wordt de resterende tijd
  overgeslagen. De lesinhoud
  omvat de helling bij `f(x) = 2x + 1` met een statische figuur. A2 opent met
  **Afspraken** en werkt `f(x) = 2x − 1` uit: grafiek, waardentabel met een
  uitgewerkte functiewaarde, nulwaardeberekening en tekentabel. De layout
  `linear-function` gebruikt `slide.figure` met `a`, `b` en optionele assen.
  `sign-table` hergebruikt de tabel uit B1 en berekent de nulwaarde en tekens
  uit `slide.a` en `slide.b` voor een niet-constante lineaire functie.
  De presentatie sluit af met een denkvraag over evenwijdige rechten.
- **B Verwerken:** B1 is het lab **Ontdek wat a en b doen**: schuifregelaars voor
  `a` en `b`, een live grafiek, het voorschrift in de bovenhoek van de grafiek,
  de waardentabel, het snijpunt met de y-as, het nulpunt en de tekentabel. De
  grafiek vult het beschikbare vlak en de vier tabbladen delen dezelfde waarden
  van `a` en `b`. Bij **Vraag** vergelijk je de rechte met de vorige proef.
  Bij **Kenmerken** selecteer je een eigenschap om ze op de grafiek te verklaren;
  de kenmerken staan als losse regels op het papier, met een markeerstreek achter
  het actieve kenmerk in plaats van kaders. Bij **Tabel** kies je een `x` in de
  eerste rij en volg je de berekening tot het punt op de rechte. Geef ook in
  de tekst genoeg informatie om de figuur te begrijpen.
  B2 is een lijst oefeningen, waaronder
  de grafiek van `f(x) = 2x − 3` tekenen met een waardentabel en de nulwaarde
  berekenen. De leerling stelt ook de tekentabel op en verklaart de tekens
  aan de hand van de grafiek. Verwijs naar boek/pagina als die bekend is;
  papieren differentiatie is facultatief.
- **C Afsluiting:** C1 is een snelle meerkeuzevraag met vier antwoordknoppen
  over het snijpunt met de x-as, met een statische figuur van `f(x) = −2x + 4`.
  De juiste keuze licht op zonder de figuur te verschuiven. C2 opent dezelfde
  doelenmodal als de knop **Doelen**, met **Doelen bereikt?** als kop.

## Wiskundeles: gemiddelde en mediaan

`src/lessons/gemiddelde-en-mediaan.js` gebruikt het thema van Nando 2 M11
(data interpreteren, voorstellen en vergelijken), met eigen opdrachten en
fictieve wachttijden. A1 laat de leerling de puntenstrook zonder zichtbare
waardenlijst aflezen en herhaalt het ordenen. A2 modelleert de berekening.
B1 ontsluit **Gegevens → Tabel → Vergelijk**. In Vergelijk voorspelt de
leerling eerst het effect van de laatste opgegeven vervangwaarde en test
daarna met dezelfde as. De feedback legt de nieuwe som en de middelste
waarde(n) uit. B2 gebruikt een andere reeks en C1 controleert of de leerling
hetzelfde verband in een nieuw geval kan herkennen.

Voor een volgende les: geef `card.lab` het type `statistics` met `values`
(2–8 numerieke metingen, herhalingen toegestaan), `domain` (asgrenzen),
`axisLabel` (grootheid en zo nodig eenheid), `changeIndex` (vanaf nul) en
`alternatives` (één of twee vervangwaarden). Kies een vaste as die ook de
vervangwaarden bevat, en toets of nabije punten leesbaar blijven. In A1/C1
deelt `visualization: { type: 'dot-plot', values, domain, axisLabel }`
dezelfde renderer. Gebruik `statistics.js` voor berekeningen en
`DotPlot.vue` voor het beeld; er is geen histogram, boxplot of invoer van
vrije datasets in deze eerste demo.

## Wiskundeles: spiegelen en verschuiven

`src/lessons/transformaties.js` is geïnspireerd door Nando 2 M1. In B1
verplaatsen leerlingen A met muis, vinger of pijlen. B en C blijven staan;
het beeld volgt meteen. **Spiegel** toont de afstand van A en A′ tot de as;
**Schuif** toont de vector en de gelijke zijlengtes. De positie van A blijft
behouden tussen beide stappen. B2 vraagt twee constructies op papier; C1
laat leerlingen de omloopzin van figuur en beeld vergelijken.

Gebruik voor een verwante les `card.lab.type: 'transformations'` met `grid`
(aantal vakjes breed en hoog), drie `points` in roostercoördinaten vanaf
linksonder, `limits` (`x`- en `y`-grenzen voor A) en één of meer `rules`:
- `{ kind: 'reflection', axis: 'vertical' | 'horizontal', at }`
- `{ kind: 'translation', vector: [dx, dy] }`
- `{ kind: 'rotation', angle: 90 | 180 | 270, center: [cx, cy] }`
- `{ kind: 'point-reflection', center: [cx, cy] }`

Kies `limits` zodat A de rechte BC niet raakt of kruist en alle beelden binnen
het rooster blijven (minstens één vakje van de rand). Het centrum van een
rotatie of puntspiegeling ligt als geheel getal op het rooster, minstens één
vakje van de rand en nooit binnen of op de driehoek, ook niet voor een
toegelaten positie van A. Het rooster van `TriangleFigure.vue` houdt één schaal
in beide richtingen. Voor A1 en C1: `visualization: { type: 'triangle-figure',
grid, points, rule, description }`. In A2 gebruikt de layout `triangle-figure`
dezelfde data in `slide.figure` (zonder `type`), met `slide.title` en
`slide.caption`; de figuur schaalt automatisch kleiner bij hoge roosters. Gebruik
`showImage: false` om een beeld niet vooruit te geven, of `showGuide: true`
voor de hulplijn, pijl of draaiboog tussen A en A′. Bij een rotatie of
puntspiegeling toont de figuur het centrum als punt `M`; rotatie tekent de
draaiboog van A naar A′, puntspiegeling de rechte door A, M en A′.

De lessen **Draaien om een centrum** (`src/lessons/draaien-om-een-centrum.js`)
en **Puntspiegeling** (`src/lessons/puntspiegeling.js`) gebruiken hetzelfde lab
en dezelfde figuur met eigen roostergegevens. In beide lessen voorspelt de
leerling eerst wat gelijk blijft (lengte en omloopzin) en verplaatst hij daarna
punt A. De draaiing gebruikt `M(6; 5)` met een draaihoek van 90° tegen de klok;
de puntspiegeling gebruikt `M(7; 3)`. Vrije constructie en andere figuren dan
een driehoek worden nog niet door dit lab ondersteund.

## Wiskundeles: eerstegraadsvergelijkingen

`src/lessons/eerstegraadsvergelijkingen.js` gebruikt het thema gelijkheden en
vergelijkingen van Nando 2 M7. In B1 kies je de bewerking die de genoemde
term wegwerkt of x isoleert. Feedback onderscheidt een bewerking op maar
één lid van een gelijkwaardige stap die dit doel niet bereikt. Iedere
gekozen stap toont de vergelijking vóór en na. De controle vult de
oplossing in de beginvergelijking in en rekent beide leden exact uit.

`card.lab.type: 'equations'` verwacht `problems` met één tot drie objecten
`{ left: [a, b], right: [c, d] }`, voor `ax + b = cx + d`, met gehele
getallen tussen −20 en 20. Elke opgave heeft precies één oplossing en
staat nog niet in de vorm `x = getal`. `equations.js` houdt teller en noemer
exact bij. Dit is een begeleide strategie, geen vrije invoer of CAS.
In A1/C1 deelt `visualization: { type: 'equation-figure', equation }`
dezelfde formuleweergave. In A2 ondersteunt `equation-solver` naast de
bestaande layout maximaal vier regels met `formula` (inline KaTeX) en
optioneel `annotation`; spatie en pijlen onthullen ze één voor één.

## Wiskundeles: getallen op de getallenas

`src/lessons/getallenas.js` gebruikt de onderwerpen gehele en rationale
getallen uit Nando 1 M5 en M10. In B1 verplaats je P eerst naar een geheel
getal, dan naar een breuk. De puntpositie verandert meteen; **Controleer**
geeft een aanwijzing of ontsluit de volgende opdracht. In de derde opgave
kies je één vergelijkingsteken voor de twee vaste punten. B2 vraagt dezelfde
handelingen op papier; C1 gebruikt derden in plaats van vierden.

Gebruik `card.lab.type: 'number-line'` met `tasks` (1–4), met per taak
`domain: [min, max]` (gehele grenzen tussen −6 en 6, bereik maximaal 6),
`divisions` (1–4 gelijke stukken per eenheid) en óf `kind: 'place'` met
`start` en `target`, óf `kind: 'compare'` met `a` en `b`. Posities zijn gehele
aantallen streepjes **vanaf nul**, zodat `tick: -3` bij vier verdelingen
staat voor −3/4. Breuken worden exact vereenvoudigd met `guided/rational.js`.
Er is geen vrije invoer of intervalbediening. De as sorteert of zoomt niet.

Voor A1 en C1: `visualization: { type: 'number-line', domain, divisions,
marks, description }`, met één tot drie `marks: [{ label, tick, alternate? }]`
en een omschrijving die het leeswerk niet overneemt. Houd zichtbare
puntletters voldoende uit elkaar. A2 gebruikt layout `number-line`,
met dezelfde data onder `slide.figure` (zonder `type`), plus `title`
en `caption`. Zo delen A1/A2/B1/C1 één `NumberLineFigure.vue`.

## Wiskundelessen: intervallen en lineaire ongelijkheden

Bij **Intervallen op de getallenas** (Nando 3 M2) zetten leerlingen grenzen
en ongelijkheidstekens om in een interval en een asvoorstelling. Bij
**Lineaire ongelijkheden** (Nando 3 M8) bepalen ze die grenzen en richting
eerst zelf: delen door een negatief getal keert de ongelijkheid om. In
beide lessen redeneren leerlingen in het schrift, kiezen ze in het lab een
voorstelling en controleren ze de grenspunten en richting op de as.

`card.lab.type: 'intervals'` verwacht `tasks` (maximaal vier). Elke taak
heeft `prompt`, `domain`, `divisions`, drie of vier `choices`, `answerIndex`
(vanaf nul), `explanation` en optioneel `hint`. Elk interval heeft `lower`
en `upper` als gehele aantallen streepjes vanaf nul, zoals bij `marks`, of
`null` voor de passende onbegrensde zijde. `includeLower` en `includeUpper`
geven inclusie aan (standaard open). Bij `divisions: 2` is grens `-3`
dus `−3/2`. Gebruik bij een onbegrensde zijde altijd een open haak en een
pijl, geen stip op de asgrens.

A1/C1 en de `number-line`-dia kunnen `interval` toevoegen aan hun bestaande
figuurdata; `marks: []` is dan toegestaan. `NumberLineFigure.vue` tekent de
band en de eindpunten op dezelfde as (`data-boundary`, `data-tick`,
`data-closed` en een pijl voor een onbegrensde zijde). Beschrijf in een
vraagfiguur de zichtbare markeringen zonder de gevraagde formele notatie
als antwoord te geven. Het pakket ondersteunt één interval met minstens één
eindige grens en positieve lengte. Meervoudige intervallen en tekentabellen
met meer dan één grens vragen eigen proeven.

In `src/lessons/intervallen-op-de-getallenas.js` leest de leerling eerst
grenzen op een as met halve eenheden, zet dan ongelijkheden om in notatie als
`]-2, 1]` en `]-∞, -\frac{3}{2}]`, en controleert waarom een grens wel of
niet inbegrepen is. `src/lessons/lineaire-ongelijkheden.js` gaat van een
lineaire ongelijkheid naar een interval: eerst met positieve coëfficiënt,
daarna met tekenomkering bij delen door een negatief getal en met een grens
als exacte breuk. Het `intervals`-lab toont telkens de getallenas met open of
gesloten eindpunten, pijl bij oneindig en exacte halve grenzen.

## Wiskundelessen: omgekeerd evenredigheid

Twee lessen gebruiken het generieke `inverse-proportion`-lab zonder wijziging
aan de gedeelde code:
- **Omgekeerd evenredig verband** (`src/lessons/omgekeerd-evenredig-verband.js`,
  Nando 2 M9): lengte `l` en breedte `b` van een rechthoek met vaste
  oppervlakte 12 cm², met `c: 12` en tabelwaarden `1, 2, 3, 4, 6, 12`.
- **Snelheid en tijd bij vaste afstand** (`src/lessons/snelheid-en-tijd.js`,
  Nando 2 M9): snelheid `v` en tijd `t` bij 60 km, met `c: 60` en
  tabelwaarden `5, 10, 15, 20, 30, 60`.

In beide lessen voorspelt de leerling eerst wat gebeurt bij verdubbeling van
de eerste grootheid. Daarna toetst hij met de schuifregelaar dat het product
constant blijft. De formule, het constante product, de waardentabel en de
grafiek volgen de gedeelde instellingen van `InverseProportionLab.vue`.
Deze lessen bewijzen de positieve tak van Nando 2 M9.

Voor Nando 4 M13 zijn er twee lessen op dezelfde bouwsteen, nu met beide
hyperbooltakken:
- **De hyperbool f(x) = c/x** (`src/lessons/hyperbool-c-over-x.js`): `c = 4`
  en `c = −4`, pool `x = 0`, domein en bereik, tekens, verloop en symmetrie.
- **Symmetrie bij f(x) = c/x** (`src/lessons/symmetrie-hyperbool.js`):
  `c = −6` en `c = 6`, met de nadruk op `f(−x) = −f(x)`, tekens en verloop.

Daarvoor kan `card.lab` twee optionele instellingen gebruiken:
- `bothBranches: true`: de functie wordt aan beide kanten van de pool
  onderzocht. Het contract eist dan `c ≠ 0`, `xMin < 0 < xMax`, een `domain` en
  `range` die positieve en negatieve waarden bevatten en een `tableValues` met
  de pool `0`. De tabel toont bij `x = 0` een verticaal streepje. De as toont
  beide takken, de verbandtab toont het verloop per tak en de kenmerken
  (`dom f = ℝ \ {0}`, `ber f = ℝ \ {0}`, geen nulwaarde, tekentabel,
  `f(−x) = −f(x)`).
- `cOptions`: één tot vier constanten (met de beginwaarde `c` erbij, en bij
  `bothBranches` minstens één positieve en één negatieve) die als knoppen
  **c = …** naast de schuifregelaar verschijnen. Zo vergelijkt de leerling
  `c > 0` met `c < 0` in hetzelfde lab.

Zonder `bothBranches` blijven de bestaande regels gelden (`c > 0`, `xMin > 0`,
positieve tabelwaarden): de lessen van Nando 2 M9 en de Boyle-demo veranderen
niet. `inverseValue(c, x)` bestaat nu voor elke `x ≠ 0`; `0` geeft `NaN` en is
de pool. De waardentabel gebruikt `inverseTableRows(c, values)` om bij `0` een
`|` te tonen.

## Wiskundelessen: hoeken en de bissectrice

Twee lessen over Nando 1 M2 gebruiken het generieke `angles`-lab en de
gedeelde `AngleFigure.vue`:
- **Hoeken bij snijdende rechten** (`src/lessons/hoeken-bij-snijdende-rechten.js`):
  overstaande hoeken, nevenhoeken, complementaire hoeken en de som rond een
  snijpunt.
- **De bissectrice van een hoek** (`src/lessons/bissectrice.js`): de
  bissectrice deelt een hoek in twee even grote hoeken; van de hele hoek naar
  de helft en terug.

Een figuur heeft `rays` (2 tot 8 richtingen in graden tegen de klok in vanaf de
positieve x-as, oplopend en zonder dubbele waarden) en `arcs` met per boog
`from` en `to` (indexen in `rays`), `label` en optioneel `unknown` of `square`.
De boog loopt tegen de klok in van `from` naar `to`; `rays[from]` en
`rays[to]` mogen hierbij over 0° heen springen. Een label dat op graden eindigt
(bijvoorbeeld `48°` of `1 = 48°`) moet overeenkomen met de getekende hoek.
`unknown: true` krijgt het label `?` en hoort bij precies één boog in een
labopgave. Een `square: true` tekent het rechtehoekteken in plaats van een
boog en vereist precies 90°. Optioneel geeft `rayLabels: [{ ray, label }]` een
naam zoals `b` aan een halfrechte.

`src/labs/angles.js` bevat de pure berekeningen (`angleSpan`, `angleType`,
`formatAngle`, `labelDegrees`, `arcLayout`, `parseAngleInput`,
`checkAngleInput`). `AngleFigure.vue` tekent de halfrechten met pijltjes, de
bogen en de labels en werkt met dezelfde gegevens in het lab, de instap
(`visualization: { type: 'angle-figure', ... }`), de presenteerdia
(`layout: 'angle-figure'` met `figure`, `title` en `caption`) en het
exitticket.

`card.lab.type: 'angles'` verwacht `tasks` (maximaal vier). Elke taak heeft
`prompt`, `rays`, `arcs` (met precies één `unknown: true`), `answer` (in
graden, gelijk aan de getekende hoek), optioneel `hint`, en een verplichte
`explanation`. De leerling rekent op papier, typt de hoek in graden (met of
zonder `°` of het woord `graden`) en drukt op **Controleer**. Na een fout
blijft de invoer staan en volgt de hint; na een juist antwoord verschijnt het
antwoord ook op de figuur.

## Wiskundelessen: klassen en histogram

Twee lessen over Nando 3 M16 gebruiken de nieuwe bouwsteen `histogram`:
- **Histogram en klassen** (`src/lessons/histogram-en-klassen.js`): metingen
  groeperen in klassen `[a, b[`, het histogram opbouwen en aantallen aflezen
  (klassenbreedte, frequentie van een klasse, aantallen onder een grens).
- **Metingen op een klassengrens** (`src/lessons/metingen-op-een-klassengrens.js`):
  metingen die precies op de klassengrenzen 15, 20 en 25 vallen, met
  grensgerichte feedback en een vergelijking van het effect op het histogram.

Een histogram bestaat uit `classes` (2 tot 8 opeenvolgende, even brede klassen
`{ lower, upper }`), `frequencies` (één geheel aantal per klasse), optioneel
`xLabel` en `yLabel` en een verplichte `description` voor vaste figuren.
`src/labs/histogram.js` bevat de pure berekeningen: `classIndex` (de
ondergrens hoort erbij, de bovengrens niet), `classFrequencies`,
`cumulativeFrequencies`, `modalClassIndex`, `classChoiceFeedback`,
`checkCountInput` en `histogramDescription`. `HistogramFigure.vue` tekent
aangrenzende staven (hoogte = frequentie, breedte = klassenbreedte) met de
klassen onder de staven; dezelfde figuur verschijnt in het lab, in de instap en
het exitticket (`visualization: { type: 'histogram', ... }`) en op dia's met
`layout: 'histogram'` (`figure`, `title`, `caption`).

`card.lab.type: 'histogram'` verwacht `classes`, `values` (2 tot 24 metingen,
alle binnen de klassen), optioneel `xLabel` en `yLabel` en optioneel `questions`
(nul tot vier vragen met `prompt`, `answer`, optioneel `hint` en `explanation`).
De leerling klikt per getoonde meting de klasse waarin die hoort; het histogram
groeit mee en een meting op een klassengrens krijgt uitleg over de ondergrens en
de bovengrens. Daarna beantwoordt de leerling de vragen bij het histogram met
een getypt getal.

## Wiskundeles: kwadratische functies

`src/lessons/kwadratische-functies.js` is geïnspireerd door Nando 4 M3. In B1
voorspellen leerlingen eerst het effect van het teken en daarna dat van de
absolute waarde van `a`. Na elke voorspelling testen ze met de schuifregelaar
of de knoppen. De beginparabool (`a = 1`) blijft als streeplijn zodra ze `a`
veranderen. De top ligt vast; bij `a = 0` toont het lab een horizontale rechte
zonder topmarkering. A2, A1 en C1 gebruiken dezelfde figuur als B1.

Gebruik `card.lab.type: 'quadratic-function'` met gehele topcoördinaten
`p`, `q` en vaste `domain`, `range` met ruimte rond de top. De proef gaat van
`a = 1` naar `−1` en `2`; de regelaar loopt van −2 tot 2 in halve stappen.
`QuadraticFigure.vue` hergebruikt `CoordinatePlane.vue` met gelijke schalen
voor beide assen. Een vaste `visualization: { type: 'quadratic-function',
p, q, domain, range, a, reference?, description }` gebruikt optioneel een
tweede kromme met dezelfde top als streeplijn. A2 gebruikt layout
`quadratic-figure`, dezelfde gegevens in `slide.figure` (zonder `type`),
plus `title` en `caption`. Dit is geen vrije functie-invoer, nulwaardenlab
of editor voor `p` en `q`.

## Wiskundeles: rekenen met negatieve getallen

`src/lessons/rekenen-met-negatieve-getallen.js` is geïnspireerd door Nando 1 M5
(hoofdbewerkingen met gehele getallen), met zelf geschreven voorbeelden. A1
vraagt twee open sommen waarvan de eerste het tekengebruik op de getallenas
onderzoekt. A2 legt de tekenregels uit, werkt optellen, aftrekken,
vermenigvuldigen en delen uit en laat de volgorde van bewerkingen zien. B1 is
het lab **Reken stap voor stap** van het type `arithmetic`. De leerlingen typen
voor drie uitdrukkingen telkens twee tussenresultaten in.

De bouwsteen staat los van deze les:

- `src/labs/arithmetic.js` parseert en rekent exact met `+`, `-`, `*`, `/`, `:`,
  haakjes, unaire tekens, gehele getallen, decimalen met komma of punt en
  breuken als `a/b`. Het normaliseert `−`, `×`, `·`, `÷` en bewaart waarden als
  exacte breuken via `src/guided/rational.js`. Het gebruikt geen `eval`, `new
  Function` of `mathjs`. Lege invoer, ongeldige invoer, deling door nul, een
  fout teken en een juist antwoord krijgen elk een eigen melding.
- `src/labs/ArithmeticLab.vue` toont één opgave en één stap tegelijk, met een
  tekstveld. Na een fout antwoord blijft de invoer staan en verschijnt de hint;
  na een juist antwoord wordt de uitleg getoond en kan de leerling verdergaan.
- `src/labs/ArithmeticFigure.vue` toont dezelfde wiskundenotatie statisch in A1
  en C1 via `visualization: { type: 'arithmetic', expression }`.
- `card.lab.type: 'arithmetic'` verwacht `problems` (1–4 objecten) met telkens
  een unieke `id`, een `expression` en 1–4 `steps`. Elke stap heeft een
  `prompt`, een `expected`-uitdrukking om de invoer exact tegen te controleren en
  optioneel `hint` en `explanation`. De lescontrole beproeft dezelfde parser
  en weigert lege of ongeldige uitdrukkingen en delingen door nul.
- Een antwoord zoals `-1` wordt als waarde `[−1, 1]` vergeleken: het is niet
  gelijk aan `1`. Gelijkwaardige schrijfwijzen zoals `2/4` en `0,5` hebben
  dezelfde exacte waarde.

B2 vraagt oefeningen met optellen, aftrekken, vermenigvuldigen, delen, volgorde
van bewerkingen en een temperatuuropgave; C1 controleert een nieuwe bewerking
met één juiste keuze en drie plausibele fouten. C2 gebruikt dezelfde
doelenmodal als **Doelen**. De uitwerkingen voor de leerkracht staan in
[WISKUNDE-LEERKRACHT.md](WISKUNDE-LEERKRACHT.md#rekenen-met-negatieve-getallen).

## Wiskundeles: rekenen met breuken

De hergebruikles `src/lessons/rekenen-met-breuken.js` bouwt voort op Nando 1
M14. Leerlingen maken breuken gelijknamig op papier, voeren tussenwaarden in
en vergelijken een afgeronde decimaal met een exacte breuk. B1 gebruikt
dezelfde `arithmetic`-instellingen als hierboven. De controle beoordeelt de
waarde: in een herschrijfstap kan ook de oorspronkelijke breuk slagen. De
leerkracht controleert daarom de gekozen noemer, de tussenstappen en een
gevraagde vereenvoudiging in het schrift, niet via de invoer. Zie de
[uitwerkingen](WISKUNDE-LEERKRACHT.md#rekenen-met-breuken).

## Wiskundeles: stelsels van eerstegraadsvergelijkingen

`src/lessons/stelsels-van-vergelijkingen.js` is geïnspireerd door Nando 4 M2
(stelsels van twee eerstegraadsvergelijkingen) en staat in de catalogus als
**Stelsels van vergelijkingen**, met het etiket **4e jaar · Algebra** en de
route `lessen/stelsels-van-vergelijkingen/`. De les behandelt twee rechten als
een stelsel in drie fasen:

- **A Instap:** A1 (`aflezen`) stelt twee open vragen. De eerste vraagt het
  snijpunt P van de twee rechten af te lezen uit de figuur; de tweede laat bij
  `x = 1` beide y-waarden berekenen, zonder figuur. A2 toont het snijpunt als
  oplossing en evenwijdige rechten, legt de controle uit en werkt telkens een
  voorbeeld van substitutie en combinatie stapsgewijs uit.
- **B Verwerken:** B1 is het lab **Voorspel en test** van het type
  `linear-system`. De beginstand is `f(x) = x + 1` en `g(x) = −x + 5`, met
  snijpunt `P(2; 3)`. De leerling voorspelt eerst wat er gebeurt als de helling
  van `g` gelijk wordt aan die van `f` (evenwijdig, geen oplossing) en daarna
  wat er gebeurt als het y-snijpunt van `g` gelijk wordt aan dat van `f` (het
  snijpunt wordt `P(0; 1)`). Pas na de voorspelling test de leerling met de regelaar.
  `f` blijft staan; zodra de regelaar van de beginwaarde weg beweegt, blijft de
  beginrechte van `g` als gelabelde streeplijn zichtbaar. B2 is een lijst
  oefeningen over substitutie, combinatie, evenwijdige rechten en een
  toepassing over sportclubs.
- **C Afsluiting:** C1 is het exitticket met `f(x) = 2x − 3` en
  `g(x) = −x + 3`; de juiste oplossing is `(2; 1)` (index 1). C2 opent
  dezelfde doelenmodal als de knop **Doelen**, met **Doelen bereikt?** als kop.

Zie de [uitwerkingen en toelichting bij het exitticket](WISKUNDE-LEERKRACHT.md#stelsels-van-vergelijkingen).

Gebruik `card.lab.type: 'linear-system'` met twee rechten `first` en `second`
als `{ a, b }` voor `y = ax + b`, vaste `domain` en `range` en een positieve
`step`. De gedeelde labmetadata staan in `src/labs/kinds.js`.
`src/labs/LinearSystemLab.vue` gebruikt `src/labs/LinearSystemFigure.vue`, die
`CoordinatePlane.vue` met gelijke schalen hergebruikt. De pure wiskunde staat
in `src/labs/linear-system.js`. Het snijpunt wordt exact berekend en
weergegeven, ook als breuk (bijvoorbeeld `4/3`), en de oplossing wordt
gecontroleerd door `x` in beide vergelijkingen in te vullen (`f(2) = 3` en
`g(2) = 3`). Staat het snijpunt buiten het assenkoppel, dan meldt de status dat
expliciet. In de bordfiguren en het lab is `f` blauw, `g` rood en het snijpunt
`P` groen; de presentatiedia gebruikt het eigen rood-marineblauwe
presentatiepalet. De rechten dragen bij de lijn zelf de labels `f` en `g` en de
legenda onder de grafiek noemt de formules. De presentatie toont ook de
coördinaten van `P`; de tickets tonen alleen de puntletter op de grafiek en
geven de coördinaten niet prijs. In het lab staan de formules met kleurstalen
naast de grafiek en krijgt de streeplijn een eigen label.

Voor A1 en C1 gebruikt `TicketActivity.vue` `visualization: { type:
'linear-system', first, second, domain, range, description }`. A2 gebruikt
de layout `linear-system` in `src/components/presentation/SlideLinearSystem.vue`
met dezelfde gegevens in `slide.figure` (zonder `type`), plus `title` en
`caption`. `scripts/lesson-contract.mjs` controleert de lijnen (helling tussen
−10 en 10, y-snijpunt tussen −20 en 20, hoogstens zes decimalen), eist
verschillende rechten, asbereiken binnen −10 tot 10 met een
breedte-hoogteverhouding van 0,9 tot 1,8 en een eventueel snijpunt binnen die
assen. Voor het lab eist het contract daarnaast een beginstand met precies één
snijpunt binnen de assen, verschillende hellingen en y-snijpunten, een positieve
`step` van hoogstens 1 en beginwaarden die precies op het stappenrooster van
`step` liggen.

De eenheidstests staan in `scripts/linear-system.test.mjs`, het browserscenario
`linear-system` in `scripts/browser/linear-system.mjs`. Dit lab heeft geen vrije
invoer, CAS, drie onbekenden of algemene stelsels: substitutie en combinatie
zitten in het schriftwerk B2. De beamerproef blijft open.

## Voorbeeldles

Zelfgeschreven fysica-demonstratie van circa 50 minuten, geen beproefde
volledige les. A1: vergelijk gas vóór en na met twee open retrievalvragen; elk
heeft een denktimer van 40 seconden en een klikbare denkballon naast de vraag voor
het antwoord. De leerkracht kan het antwoord eerder tonen en daarmee de resterende
tijd overslaan. A2 begint
met **Afspraken**, gevolgd door de gezamenlijke uitleg. B1: het lab over druk en
volume met een schuifregelaar voor het gasvolume. B2: zet schriftelijke
oefeningen in een lijst; het schetsen van twee cilinders kan als papieren
differentiatie, maar is niet verplicht. C1: een snel, visueel ondersteund
meerkeuze-exitticket over de voorwaarde van gelijke temperatuur. C2: dezelfde
doelenmodal, waarbij leerlingen hun werk als bewijs gebruiken.
Er is geen toestel, handboek of afdruk vereist. De richttijden zijn geen slot.
Zie ook de didactische keuzes achter het [6DF-bord](https://github.com/wetenschappen/willebroek/blob/main/docs/LAATSTE-LES.md)
en de [Willebroek-leerpaden](https://github.com/wetenschappen/willebroek/blob/main/docs/BEGELEIDE-LEERPADEN.md).

## Bouwstenen

- `src/abc/AbcBoard.vue` ontvangt een lesobject met doelen en drie geordende
  fasen. Kaarten krijgen een stabiele `id` en `kind`. De gedeelde metadata staan
  in `src/abc/card-kinds.js`; types: `recall`, `presentation`, `paper`,
  `lab`, `guided`, `exit`, `reflection`. De kaart `reflection` opent hetzelfde
  doelenvenster als de knop **Doelen**, geen afzonderlijk scherm. De
  opdrachten staan in `TicketActivity.vue` (instap en exitticket),
  `PaperActivity.vue` (schrift), `LabActivity.vue` (lab) en
  `GuidedActivity.vue` (gedeelde infrastructuur voor een leerlinglink).
  `src/composables/useThinkTimer.js` beheert de denktijd en
  `src/composables/useBoardNavigation.js` de kaartvolgorde, overgangen, de
  onderste lesnavigatie en focus. Tekst met nadruk en formules loopt via `ActivityText.vue` en
  `src/guided/math.js`; de kernwoorden worden alleen buiten formules gezocht.
- `src/abc/LabActivity.vue` toont een labkaart: een kop, een korte opdracht en
  het lab dat in `card.lab.type` gekozen wordt. De gedeelde labmetadata staan in
  `src/labs/kinds.js` (zonder Vue-imports, zodat de lescontrole ze in Node kan
  lezen). `src/labs/registry.js` koppelt een labtype aan zijn component:
  - `linear-function` (`LinearFunctionLab.vue`): schuifregelaars voor `a` en
    `b`, live grafiek, voorschrift, waardentabel, snijpunt met de y-as,
    nulpunt en tekentabel.
  - `linear-system` (`LinearSystemLab.vue`): twee rechten, het snijpunt als
    gemeenschappelijke oplossing, voorspellen en testen van de helling en het
    y-snijpunt, beginrechte als streeplijn en exacte substitutiecontrole.
  - `arithmetic` (`ArithmeticLab.vue`): getypte rekeninvoer met exacte
    breukcontrole, tussenstappen, foutfeedback en hints in het
    rekenonderzoek. De parser ondersteunt naast `+ - * / :`, haakjes, breuken
    en decimalen ook machten met gehele exponenten (`^`), exacte
    vierkantswortels (`sqrt(...)` of `√`), absolute waarde (`abs(...)`) en
    procenten (`%`).
  - `angles` (`AngleLab.vue`): hoekfiguur met gegeven en gevraagde hoeken;
    getypte antwoordcontrole in graden, hint bij een fout en ingevulde hoek op
    de figuur na een juist antwoord. Werkt samen met `AngleFigure.vue` en
    `src/labs/angles.js`.
  - `histogram` (`HistogramLab.vue`): metingen groeperen in klassen met een
    groeiend histogram, grensfeedback en daarna getypte vragen bij het
    histogram. Werkt samen met `HistogramFigure.vue` en `src/labs/histogram.js`.
  - `inverse-proportion` (`InverseProportionLab.vue`): schuifregelaar voor
    de veranderlijke, actuele waarde, product `x · y`, optionele **Vraag**-tab
    met lesprompt en waardentabel. Standaard is het de positieve hyperbooltak
    (twee wiskundelessen over de rechthoek en snelheid-tijd, en de Boyle-demo).
    Met `bothBranches: true` en `cOptions` toont het lab beide takken voor
    positieve en negatieve `c`, meldt het de pool bij `x = 0` en toont de
    verbandtab domein, bereik, tekentabel en symmetrie (Nando 4 M13).
  - `algebra` (`AlgebraLab.vue`): getypte uitdrukkingen en waarden met
    algebraïsche equivalentie (mathjs), tussenstappen, hint en uitleg; werkt
    samen met `src/labs/algebra.js`.
  - `logic` (`LogicLab.vue`): uitspraken beoordelen, een tegenvoorbeeld geven,
    waarheidstabellen invullen en stappen ordenen; werkt samen met
    `src/labs/logic.js`.
  - `sets` (`SetsLab.vue` + `VennFigure.vue`): verzamelingsbewerkingen
    (doorsnede, unie, verschil), deelverzamelingen, venndiagrammen met
    aantallen en boomdiagrammen; werkt samen met `src/labs/sets.js`.
  - `geometry` (`GeometryLab.vue` + `GeometryFigure.vue`): meetkundige
    figuren (veelhoek, ruimtefiguur, cirkel, evenwijdige rechten met
    snijlijn, congruente driehoeken) met keuze-, getal-, tekst- en
    meervoudige keuzevragen; werkt samen met `src/labs/geometry.js`.
  - `vector` (`VectorLab.vue` + `VectorFigure.vue`): coördinaten, vectoren en
    rechten in een assenstelsel, met componenten, getallen en keuzes als
    antwoord; werkt samen met `src/labs/vector.js`.
  - `data` (`DataLab.vue` + `DataFigure.vue`): tabellen, staaf-, cirkel-,
    lijn-, punten- en boxplotfiguren, ogief en spreidingsdiagram met
    trendlijn; werkt samen met `src/labs/data.js`.
  - `trigonometry` (`TrigonometryLab.vue` + `UnitCircleFigure.vue`):
    goniometrische getallen bij georiënteerde hoeken op de goniometrische
    cirkel met exacte waarden; werkt samen met `src/labs/trigonometry.js`.
  - `graph` (`GraphLab.vue` + `GraphFigure.vue`): grafen als model en als
    hulpmiddel bij Eulerspoor, kortste pad en minimaal opspannende boom; werkt
    samen met `src/labs/graph.js`.
  - Gemeenschappelijke bouwstenen: `src/labs/CoordinatePlane.vue`,
    `src/labs/ValueTable.vue`, `src/labs/ParameterControl.vue` en de pure
    rekenfuncties in `src/labs/plot.js`, `src/labs/linear-function.js`,
    `src/labs/linear-system.js` en `src/labs/inverse-proportion.js`.
    `FunctionFigure.vue` toont een vaste grafiek in een ticket.
- `src/abc/GasVolumeComparison.vue` toont de gasvergelijking voor twee even
  brede cilinders met een halvering van het volume. `src/abc/gas-volume.js`
  controleert die verhouding; een andere verhouding geeft een duidelijke melding
  in plaats van een onjuiste figuur. Het venster voor de denkvragen en het
  hulpvenster delen de stiftkop in `BoardDialogHeader.vue`. Alleen voorwerpen
  die een les opgeeft, verschijnen op haar scherm.
- `src/components/modals/PresentationModal.vue` en `src/components/presentation/`
  bevatten de overgenomen modal en slidelayouts. Alleen eigen, vertrouwde
  lesdata: slidetekst kan HTML bevatten. Grafiekrendering laadt pas als een
  slidelayout ze nodig heeft. Het voorbeeld gebruikt titel, stappen en denkvraag;
  het is geen browsertest van ieder bestaand slidetype.
- `src/guided/GuidedPath.vue` en `src/guided/progress.js` zijn de gedeelde
  renderer en voortgangslogica voor een optioneel afzonderlijk leerpad. De
  algemene ingang `src/guided/main.js` kiest het leerpad via de catalogus en de
  URL. Eén leerlingingang per leerpad, met `lesson`, `steps` en een unieke,
  versiegebonden `storageKey`. Een `work`-stap met `completion: 'button'` is
  een zelfbevestiging, geen controle. Gebruik `MathText` met expliciete
  `\( … \)` / `\[ … \]` voor begeleide tekst. De huidige openbare lessen hebben
  geen `guidedPath`; de renderer blijft beschikbaar voor lokale testlessen.
- `src/lessons/eerstegraadsfuncties.js`, `src/lessons/kwadratische-functies.js`,
  `src/lessons/stelsels-van-vergelijkingen.js` en `src/lessons/boyle.js` koppelen
  de concrete lesinhoud aan de bouwstenen. Een volgende les krijgt eigen data. Zet
  leerlingnamen noch gesloten materiaal in lesbestanden, de catalogus of
  publiceerbare assets.

## Bediening en ontwerp

[DESIGN.md](DESIGN.md) is de actuele basis; eerdere ontwerpregels en proefbeelden
zijn historische referenties waar ze hiermee botsen. De huidige afspraken zijn
**in proef**: dit document claimt geen uitgevoerde test of goedkeuring. De
start/landing en leskeuze delen het papier en de kaartstijl van het ABC-bord.
De ABC-posities en mediumrails blijven behouden. De vaste titels zijn A **Wat weet je nog?** /
**Presentatie**, B **Leerlab** / **Oefeningen**, C **Exitticket** / **Doelen
bereikt?**; voeg geen subtitels of krijtstrepen tussen teksten toe. Krijtstreep
staat alleen op actieknoppen binnen een actieve ABC-activiteit.

- `BoardHeader.vue` toont het vakicoon, `lesson.subject`, de context/terugweg, Doelen,
  Toolbox en Schermvullend. In een activiteit staat de actieve lesfase als
  tekst in de kopbalk; op het overzicht volstaat **Lesbord**. Laat deze indeling
  ongewijzigd. De vaknaam en het vakicoon linken naar `/stem/`, ook vanuit een
  activiteit. `BoardToolbox.vue` toont de links uit `lesson.tools` rechtstreeks.
  Een hulpmiddel heeft een `title` en `link: { label, href }`, bijvoorbeeld voor
  GeoGebra, Desmos of een lesgebonden correctiesleutel. De bestemming opent in
  een nieuw tabblad. Voor een besloten
  correctiesleutel gebruik je een bestemming met eigen toegangsbeheer, zonder
  bestanden of geheime links in deze publieke build.
- De actieve ABC-schermen volgen de hiërarchie kop/grote leerlingtaak, context/beeld,
  en apart onderaan bediening en lesnavigatie. Gebruik donkere tekst met hoog
  contrast, nooit lichtgrijs. A1 (`recall`) toont twee open retrievalvragen, elk
  met een denktimer van 40 seconden. De leerkracht start, pauzeert of hervat de
  timer door op de secondeweergave te klikken en zet hem met een klik op de
  status **Denktijd** terug op 40 seconden; er zijn geen aparte start- of
  resetknoppen. De denkballon naast de vraag toont of verbergt het antwoord
  (toegankelijk **Toon antwoord** / **Verberg antwoord**) en is altijd
  beschikbaar; bij een vroege onthulling stopt de timer, wordt de resterende tijd
  als overgeslagen gemarkeerd en wordt de volgende vraag beschikbaar. Een pijl
  links van de timer brengt op een volgende vraag een eerdere, al onthulde vraag
  met antwoord en figuur terug; de pijl rechts in de bedieningsgroep gaat naar de
  volgende vraag. De leerkracht bedient de timer en vragen linksonder en kan
  rechtsonder op elk moment A2 (`presentation`) openen. B1 (`lab`) toont per
  toestand één viewport, alleen de dan nodige opdracht en bediening, en ontsluit
  latere weergaves stapsgewijs. B2 (`paper`) toont een lijst oefeningen met
  boekreferenties als die bekend zijn; extra oefeningen staan achter **Sneller
  klaar?**. C1
  (`exit`) toont genummerde, klikbare regels op het papier en zet het
  functievoorschrift bij de grafiek. De leerkracht licht het antwoord toe.
  C2 (`reflection`) opent dezelfde doelenmodal als **Doelen**
  met **Doelen bereikt?** als kop. `guided` blijft
  technisch beschikbaar voor lokale testlessen; geen openbare les gebruikt het.
- Behoud de bestaande doelen zelf. De knop **Doelen** en C2 openen één
  schermvullende doelendialoog met de donkere blur-rand rond het papieren leesvlak.
  Toon de drie korte ik-doelen zonder scroll op desktop en projectie; houd de
  noodzakelijke voorwaarde zichtbaar in donkere tekst met hoog contrast. Bij de
  terugblik gebruiken leerlingen hun eigen werk als bewijs. De app controleert
  het schriftwerk niet. Bij extreme vergroting blijft de volledige tekst bereikbaar.
- `src/mount-page.js` koppelt dezelfde naamkiezer aan start, leskeuze, bord,
  activiteit, presentatie en zelfstandige leerlingingang. **N** opent de dialoog, behalve
  bij typen in een tekstveld. De demo vraagt bij elk openen opnieuw het
  wachtwoord. Na ontgrendelen: trek zonder herhaling binnen dezelfde pagina tot
  de ronde op is; quiz of diapositief verandert niet door sluiten met Escape.
  De denktimer telt alleen af, er verschijnt niet automatisch een naam.
- `src/data/demo-roster.js` bevat uitsluitend fictieve voornamen en een
  publiek demowachtwoord. Dit schermslot is een drempel tegen toevallig openen,
  geen toegangscontrole: alles in de JS-bundel is uitleesbaar. Zet geen echte
  klaslijst of herbruikbaar geheim in deze publieke repo of build.

Voor een echte volgende les: bepaal bron en doelgroep, kies het papierwerk vóór
je schermen ontwerpt en probeer de overgang van projectie naar zelfstandige
verwerking in de klas. Een browsertest bewijst geen leesbaarheid op een beamer
of leerwinst. Test eerst één volledige les op deze manier vóór je het aanbod
verder uitbreidt.
