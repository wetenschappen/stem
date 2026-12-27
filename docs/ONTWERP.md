# Ontwerpafspraken voor de overgang

De drie bewaarde onderdelen hebben elk een eigen rol: **ABC is het klassikale
overzicht, de presentatie draagt de gezamenlijke uitleg en de activiteiten op
het bord begeleiden het individuele werk.** STEM gebruikt wiskunde als
hoofdtoepassing; de fysicailes over Boyle blijft als compacte demo. Integreer
op lesniveau, niet door ABC-kolommen boven op elke leerlingstap te tonen.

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

`src/data/catalog.js` koppelt openbare klaslabels, vakken en lesmetadata aan
de module met lesinhoud. Nu zijn er **Demoklas · Fysica** (demo-les Druk en
volume) en **Demoklas · Wiskunde** (les Eerstegraadsfuncties). De leskeuze,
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
   Kies bij `lab` een bestaand interactief model. Werk nieuwe leerlabs één voor
   één met de leerkracht uit en beoordeel elk lab in zijn lescontext.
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

- **A Instap:** A1 bevat twee open retrievalvragen, elk met een verplichte
  denktijd van 40 seconden en een expliciete antwoordonthulling. De lesinhoud
  omvat de helling bij `f(x) = 2x + 1` met een statische figuur. A2 opent met
  **Afspraken**, gevolgd door dia's over `a`, `b`, de waardentabel en evenwijdige
  rechten.
- **B Verwerken:** B1 is een lijst oefeningen, waaronder de grafiek van
  `f(x) = 2x − 3` tekenen met een waardentabel en de nulwaarde berekenen.
  Verwijs naar boek/pagina als die bekend is; papieren differentiatie is
  facultatief. B2 is het lab **Ontdek wat a en b doen**: schuifregelaars voor
  `a` en `b`, een live grafiek, het voorschrift, de waardentabel, het snijpunt
  met de y-as, het nulpunt en de tekentabel. De vier tabbladen delen dezelfde
  waarden van `a` en `b`. Bij **Vraag** vergelijk je de rechte met de vorige proef.
  Bij **Kenmerken** selecteer je een eigenschap om ze op de grafiek te verklaren.
  Bij **Tabel** kies je een `x` in de eerste rij en volg je de berekening tot het
  punt op de rechte. Geef op kleine schermen ook zonder de figuur genoeg
  informatie om de opdracht uit te voeren.
- **C Afsluiting:** C1 is een snelle meerkeuzevraag met vier antwoordknoppen
  over het snijpunt met de x-as, met een statische figuur van `f(x) = −2x + 4`.
  De juiste keuze licht op zonder de figuur te verschuiven. C2 opent dezelfde
  doelenmodal als de knop **Doelen**, met **Doelen bereikt?** als kop.

## Voorbeeldles

Zelfgeschreven fysica-demonstratie van circa 20 minuten, geen beproefde
volledige les. A1: vergelijk gas vóór en na met twee open retrievalvragen; elk
krijgt 40 seconden verplichte denktijd en een expliciete antwoordonthulling.
A2 begint met **Afspraken**, gevolgd door de gezamenlijke uitleg. B1: zet
schriftelijke oefeningen in een lijst; het schetsen van twee cilinders kan als
papieren differentiatie, maar is niet verplicht. B2: het lab over druk en volume
met een schuifregelaar voor het gasvolume. C1: een snel, visueel ondersteund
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
  `src/composables/useBoardNavigation.js` de kaartvolgorde, overgangen en
  focus. Tekst met nadruk en formules loopt via `ActivityText.vue` en
  `src/guided/math.js`; de kernwoorden worden alleen buiten formules gezocht.
- `src/abc/LabActivity.vue` toont een labkaart: een kop, een korte opdracht en
  het lab dat in `card.lab.type` gekozen wordt. De gedeelde labmetadata staan in
  `src/labs/kinds.js` (zonder Vue-imports, zodat de lescontrole ze in Node kan
  lezen). `src/labs/registry.js` koppelt een labtype aan zijn component:
  - `linear-function` (`LinearFunctionLab.vue`): schuifregelaars voor `a` en
    `b`, live grafiek, voorschrift, waardentabel, snijpunt met de y-as,
    nulpunt en tekentabel.
  - `inverse-proportion` (`InverseProportionLab.vue`): schuifregelaar voor
    de veranderlijke, hyperbooltak, actuele waarde, product `x · y` en
    waardentabel. Dezelfde configuratie werkt voor algemene evenredigheden
    en voor de Boyle-demo.
  - Gemeenschappelijke bouwstenen: `src/labs/CoordinatePlane.vue`,
    `src/labs/ValueTable.vue`, `src/labs/ParameterControl.vue` en de pure
    rekenfuncties in `src/labs/plot.js`, `src/labs/linear-function.js` en
    `src/labs/inverse-proportion.js`. `FunctionFigure.vue` toont een vaste
    grafiek in een ticket.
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
- `src/lessons/eerstegraadsfuncties.js` en `src/lessons/boyle.js` koppelen de
  concrete lesinhoud aan de bouwstenen. Een volgende les krijgt eigen data. Zet
  leerlingnamen noch gesloten materiaal in lesbestanden, de catalogus of
  publiceerbare assets.

## Bediening en ontwerp

[DESIGN.md](DESIGN.md) is de actuele basis; eerdere ontwerpregels en proefbeelden
zijn historische referenties waar ze hiermee botsen. De huidige afspraken zijn
**in proef**: dit document claimt geen uitgevoerde test of goedkeuring. De
start/landing en leskeuze delen het papier en de kaartstijl van het ABC-bord.
De ABC-posities en mediumrails blijven behouden. De vaste titels zijn A **Wat weet je nog?** /
**Presentatie**, B **Oefeningen** / **Leerlab**, C **Exitticket** / **Doelen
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
  met verplichte denktijd van 40 seconden voor antwoordonthulling. De leerkracht
  bedient de timer en vragen linksonder en kan rechtsonder op elk moment A2
  (`presentation`) openen. B1 (`paper`) toont een lijst
  oefeningen met boekreferenties als die bekend zijn; extra oefeningen staan
  achter **Sneller klaar?**. B2 (`lab`) toont per toestand één viewport, alleen de dan
  nodige opdracht en bediening, en ontsluit latere weergaves stapsgewijs. C1
  (`exit`) toont genummerde, klikbare regels op het papier en zet het
  functievoorschrift bij de grafiek. De leerkracht licht het antwoord toe.
  C2 (`reflection`) opent dezelfde doelenmodal als **Doelen**
  met **Doelen bereikt?** als kop. `guided` blijft
  technisch beschikbaar voor lokale testlessen; geen openbare les gebruikt het.
- Behoud de bestaande doelen zelf. De knop **Doelen** en C2 openen één
  schermvullende doelendialoog met de donkere blur-rand rond het papieren leesvlak.
  Toon de drie korte ik-doelen zonder scroll op 320×410 en 640×360; houd de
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
