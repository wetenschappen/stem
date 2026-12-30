# Werkvoortgang na quota-stop (29–30 dec 2026)

Dit bestand is de hervatchecklist voor de hoofdagent. Werk zonder subagents.
Baseline: commit `fdac277` (29 dec 2026, 09:16), werkboom schoon bij aanvang.
Niet committen of pushen zonder akkoord van de gebruiker.
De fysica-opruiming is op 30 december 2026 als aanvullende opdracht uitgevoerd;
de oorspronkelijke nachtelijke checklist hieronder blijft als historisch
verslag staan. De actuele stand staat in
[Fysica-opruiming (30 december 2026)](#fysica-opruiming-30-december-2026).

## Opdracht

Het nachtelijke werk voortzetten vanaf het quota-stopmoment:

1. De 38 lesdia's met projectieoverloop laten passen op 1920×1080
   (scenario `projection`).
2. Daarna volledige `npm run check`, `npm run build`, `npm run smoke` en
   `npm run test:browser` (inclusief `varianten` en `routes`).
3. Ontbrekende lesreviews/controles inhalen voor de reeksen waarvoor de
   review-subagents op quota strandden (B, C1, C2; algebra/trig/graph/sets/data).
4. Verouderde docs bijwerken (`docs/WISKUNDE-VERVOLG.md`, `README.md`,
   `docs/NANDO-DEKKING.md`, `docs/ONTWERP.md`, `docs/LPD-REGISTER.md`).
5. Fysica-opruiming (Boyle-demo, gasvergelijking) is een latere ronde en hoort
   niet bij deze voortzetting. (Later op 30 december alsnog als aanvullende
   opdracht uitgevoerd; zie hieronder.)

## Checklist nachtelijke voortzetting (vóór fysica-opruiming)

- [x] Projectie 1920×1080: van 38/95 falen naar **95/95 groen, 0 overflows**
- [x] `npm run check` groen: **406 tests geslaagd, 0 mislukt**
- [x] `npm run build` groen
- [x] `npm run smoke` groen: **97 routes** (start, leskeuze en 95 lessen)
- [x] `npm run test:browser` groen: **21 demo-scenario's, varianten en
  95 lesroutes geslaagd** (inclusief `projection` 95/95)
  - routes faalde eerst op ontbrekende selectors voor nieuwe labtypes;
    `scripts/routes.browser.mjs` is uitgebreid met `graph`, `trigonometry`,
    `algebra`, `sets`, `data`, `vector`, `logic` en `geometry`.
- [x] Inhoudelijke review/controles reeks B/C1/C2 e.a. afgerond en vastgelegd
  in `docs/LESREVIEWS.md` (38 lessen; geen reken- of formulefouten gevonden)
- [x] Docs actualiseren
- [x] Eindcontrole en terugkoppeling gebruiker

## Fysica-opruiming (30 december 2026)

- [x] Broncode opgeschoond: `src/lessons/boyle.js`,
  `src/abc/GasVolumeComparison.vue`, `src/abc/gas-volume.js` en
  `lessen/druk-en-volume/` verwijderd; `TicketActivity.vue`, `BoardHeader.vue`,
  `NavigationPage.vue`, de catalogus, het lescontract en de fixtures omgezet
  naar wiskunde.
- [x] Eén vak (`wiskunde`), 94 wiskundelessen; de eerste les is
  `eerstegraadsfuncties`. Het generieke lab `inverse-proportion` bleef behouden
  voor `omgekeerd-evenredig-verband` en `snelheid-en-tijd` (Nando 2 M9).
- [x] Tests en browsercontroles omgezet: `scripts/fixtures/second-lesson.js` is
  nu een geldige wiskundeles; `scripts/browser/` gebruikt
  `eerstegraadsfuncties` en de wiskundige fixture. De projectie- en
  inhoudscontroles blijven op alle lessen van toepassing.
- [x] Docs, commentaar en aantallen bijgewerkt (94 lessen, 1 vak, 96 routes).
- [x] `npm run check`: **403/403 groen**.
- [x] `npm run build` en `npm run smoke`: groen (**96 routes**: start,
  leskeuze en 94 lessen).
- [x] Projectie 1920×1080 na opruiming: **94/94 lessen groen, 0 overflows**.
- [x] Browsercontrole na opruiming: de **20 overige demo-scenario's**,
  **varianten** en de **94 lesroutes** zijn afzonderlijk groen gedraaid, net als
  `projection` hierboven. De samengestelde `npm run test:browser` overschreed in
  de agentomgeving de shelllimiet van 10 minuten tijdens `projection`. Drie
  verouderde Boyle-aannames in `tickets-activities` en de
  ticketlayoutcontrole zijn gecorrigeerd: hoofdlettergevoelige antwoordregex,
  te strikte verticale compositiecheck bij een hoge functiefiguur en een
  `.stepnav`-controle nadat de doelen het bord al hadden verlaten.

## Stand na herstelrondes (30 dec, vóór fysica-opruiming)

De aantallen in deze sectie dateren van vóór de verwijdering van de fysicademo.

- Alle 38 oorspronkelijke projectiefouten aangepakt: gedeelde layouts compacter
  (`SlideDefinition`, `SlideSteps`, `SlideEquationSolver`, `SlideProperties`,
  `SlidePredict`) en te volle dia's ingekort of gesplitst, zonder
  lettergroottes te verkleinen.
- Een volledige scan over alle dia's (zonder afbreken per les) vond daarna nog
  6 resterende problemen: vierkantswortel (machten), titel-entiteit
  tweedegraadsongelijkheden en vier dia's in ruimtefiguren. Die zijn opgelost;
  de volledige scan meldt **TOTAL PROBLEMS 0**.
- Officiële projectierun (`node scripts/demo.browser.mjs projection`): **95/95
  lessen groen, 0 falingen**.
- `npm run check`: 406/406 groen na de laatste bronwijzigingen.
- `npm run build` en `npm run smoke`: groen (97 routes).
- `scripts/routes.browser.mjs` kende de figuurselectors van de nieuwe labtypes
  `graph`, `trigonometry`, `algebra`, `sets`, `data`, `vector`, `logic` en
  `geometry` nog niet. De selectors zijn toegevoegd; de losse routescontrole is
  daarna volledig groen.
- `npm run test:browser` na de routes-fix: **exit 0**. Alle 21
  demo-scenario's (inclusief `projection` 95/95), `varianten` en de
  95 lesroutes zijn geslaagd; geen enkele faling in het log.

## Projectie: oorspronkelijke foutlijst (opgelost)

`node scripts/demo.browser.mjs projection` faalde bij aanvang op 38 dia's.
Paneelhoogte 1920×1080: gewone layout 709 px, solution-layout 797 px (of
714 px bij een titel van twee regels). Oorzaak: inhoud hoger dan het paneel.

Layouts:
- definition 24× (waarvan 9 zwaar > ~170 px)
- steps 6× (17–97 px te hoog)
- equation-solver 5× (6–73 px te hoog)
- properties 2× (66–116 px te hoog)
- predict 1× (17 px te hoog)

Aanpak: eerst witruimte in de betreffende layoutcomponenten compacter maken
(zonder lettergroottes te wijzigen), daarna alleen de resterende zware
definitiondia's inhoudelijk inkorten/splitsen. Alle 95 lessen opnieuw getest.

### Foutlijst bij aanvang

Definition:
- grafen-als-model · Wat is een graaf? (804)
- eerstegraadsvergelijkingen-in-r · Vergelijking in ℝ (746)
- sinusregel-en-cosinusregel · De cosinusregel (890)
- afstand-en-hoek-tussen-rechten · De afstandsformule (714)
- richtingscoefficient · Wat is de richtingscoëfficiënt? (930)
- voorschrift-vanuit-een-grafiek · De topvorm (773)
- verzamelingen-en-venndiagrammen · Wat is een verzameling? (825)
- telproblemen · Boomdiagram en productregel (767)
- coordinaten-in-het-vlak · De coördinaten van een punt (720)
- vectoren-tekenen · Vector en componenten (720)
- rekenen-met-vectoren · Componenten en norm (720)
- ligging-van-twee-rechten · Onderlinge ligging van twee rechten (758)
- grafisch-oplossen-eerstegraads · Grafisch oplossen (726)
- procentberekeningen · Wat betekent procent? (988)
- machten-en-vierkantswortels · Wat is een macht? (930)
- rekenregels-van-machten · De regels (1034)
- afronden-en-schatten · Afronden (988)
- omtrek-en-oppervlakte · Omtrek en oppervlakte (804)
- oppervlakte-en-volume · Oppervlakte en volume (915)
- driehoeken-en-vierhoeken-classificeren · Soorten driehoeken (778)
- wat-is-een-functie · Wat is een functie? (851)
- voorschrift-grafiek-tabel · De eerstegraadsfunctie f(x) = ax + b (773)
- grafiek-van-een-tweedegraadsfunctie · De topvorm (773)
- tweedegraadsongelijkheden · Wat is een tweedegradsondgelijkheid? (890)

Steps:
- vraagstukken-oplossen-2e-graad · Een stappenplan voor elk vraagstuk (894)
- tabellen-en-diagrammen · Eerst goed lezen: tabel en diagram (894)
- spreidingsdiagrammen · r bepalen met ICT en goed interpreteren (893)
- handig-rekenen · Eigenschappen en rekenregels (845)
- algoritme-ontwerpen-en-debuggen · Vier denkstappen (computationeel denken) (844)
- congruentiekenmerken · Waarom werken de kenmerken? (894)

Equation-solver:
- centrum-en-spreidingsmaten · Populatievariantie en -standaardafwijking stap voor stap (748/714)
- als-dan-en-als-en-slechts-als · De implicatie p ⇒ q (870)
- beargumenteren-en-tegenvoorbeelden · Uitgewerkt bewijs: som twee oneven getallen (743/714)
- invoering-reele-getallen · Waarom is √2 geen breuk? (815)
- waarheidstabellen · A ⇒ B is hetzelfde als ¬A ∨ B (803)

Properties:
- grafen-om-problemen-op-te-lossen · Belangrijke woorden (825)
- eigenschappen-van-de-cirkel · Eigenschappen van de cirkel (775)

Predict:
- ruimtefiguren · Wat zie je van boven? (726)

## Inhoudelijke review

- `docs/LESREVIEWS.md` registreert 38 lessen uit de openstaande reeksen:
  reeks B (7), C1 (7), C2 (7), algebra (7) en goniometrie/grafen/
  verzamelingen/tellen/data (10).
- Per les zijn de instap, het lab, het schriftwerk, het exitticket en de doelen
  doorgenomen en zijn de antwoorden onafhankelijk nagerekend. Er zijn geen
  reken-, formule- of eenhedenfouten gevonden.
- Twee C2-bewijsverwijzingen zijn verscherpt:
  `ict-berekenen-en-tekenen-2e-graad` (spreadsheetbewijs bij spreadsheetdoel)
  en `tabellen-en-diagrammen` (bewijs voorstellingskeuze bij B1 opgave 6 en de
  extra opgave).
- Eerlijkheid over de rol: de hoofdagent trad op als reviewer; er zijn geen
  subagents gebruikt. Onafhankelijke leerkrachtbeoordeling, klasproef en
  beamerproef staan daarom nog open.

## Documentatie bijgewerkt (nachtelijke ronde)

- `README.md`: de toenmalige catalogus (94 wiskundelessen + fysicademo),
  verwijzing naar het LPD-register en `docs/LESREVIEWS.md`, geen verouderde
  22-leslijst.
- `docs/WISKUNDE-VERVOLG.md`: actuele technische status (406 tests, 97 routes,
  21 demo-scenario's, 95 lesroutes) en werkboom met 94 wiskundelessen.
- `docs/NANDO-DEKKING.md`: dekking bijgewerkt met de 72 nieuwe lessen en
  bouwstenen; open punten zijn eerlijk als module-aftekening, klasproef,
  beamerproef en onafhankelijke beoordeling benoemd.
- `docs/ONTWERP.md`: STEM als wiskundeproject, fysicademo aangemerkt als nog te
  verwijderen, leslijst vervangen door verwijzing naar LPD-register.
- `docs/LPD-REGISTER.md`: verwijzing naar de reviewstatus toegevoegd.
- `docs/LESREVIEWS.md`: nieuw reviewregister met per-les uitslag en open punten.

## Nog open / latere rondes

- Onafhankelijke inhoudelijke beoordeling door een tweede persoon of de
  leerkracht, beamerproef en klasproef per les.
- Niet committen of pushen zonder akkoord van de gebruiker.

## Voortgangslog

- 29 dec: checklist aangemaakt; analyse van de 38 fouten en layoutcode afgerond.
- 29 dec: gedeelde layouts compacter en 13 lesbestanden aangepast; officiële
  projectierun 95/95 groen.
- 30 dec: inhoudelijke review van de openstaande reeksen afgerond en
  vastgelegd in `docs/LESREVIEWS.md`; twee C2-bewijsverwijzingen gecorrigeerd.
- 30 dec: verouderde docs bijgewerkt; `check`, `build` en `smoke` opnieuw groen.
- 30 dec: routes-browsertest uitgebreid met selectors voor nieuwe labtypes en
  los geslaagd voor alle 95 lessen.
- 30 dec: volledige `npm run test:browser` opnieuw uitgevoerd: exit 0,
  21 demo-scenario's, varianten en 95 lesroutes geslaagd. Alle checklistpunten
  afgerond; alleen onafhankelijke leerkrachtbeoordeling, klasproef, beamerproef
  en de latere fysica-opruiming blijven open.
- 30 dec: fysica-opruiming uitgevoerd. Eén vak (`wiskunde`) en 94 lessen;
  `inverse-proportion` behouden. `npm run check` 403/403, `npm run build` en
  `npm run smoke` (96 routes) groen. Projectie 94/94 groen; de 20 overige
  demo-scenario's, `varianten` en 94 lesroutes eveneens groen. De
  browseronderdelen zijn afzonderlijk gedraaid omdat de volledige
  `npm run test:browser` in de agent-shell de limiet van 10 minuten
  overschreed. De gevonden verouderde Boyleaannames in de ticketcontrole zijn
  gecorrigeerd.
