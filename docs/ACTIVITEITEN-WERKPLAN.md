# Werkplan: alle STEM-schermen in de stijl van het ABC-lesbord

**Huidige referentie:** zie [DESIGN.md](DESIGN.md) voor de afwerking van het
groene papier, de kaarten en de keuzepagina's. De vaknaam leidt terug naar de
start; de activiteitentab naar ABC. De openingsdia gebruikt pictogrammen met
kernwoorden. Test de presentatie zowel vanaf een gewoon als vanaf een al
schermvullend bord. Gebruik B2 van **Eerstegraadsfuncties** als uitgewerkt
voorbeeld voor een volgend leerlab.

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

**Aanvulling na de technische stabilisatie (26 december 2026).** STEM wordt in
de eerste plaats voor wiskunde gebruikt. De kaart **Oefen stap voor stap** in
fase B van de Boyle-demo is vervangen door de generieke labkaart **Onderzoek
druk en volume**; het losse leerpad `/stem/leerpaden/boyle/` is verwijderd. De
gedeelde labbouwstenen staan in `src/labs/` met `src/abc/LabActivity.vue` en
het kaarttype `lab`. De eerste openbare wiskundeles is **Eerstegraadsfuncties**
(3e jaar, `lessen/eerstegraadsfuncties/`) met het lab `linear-function`
(`a` en `b`, grafiek, waardentabel, nulwaarde en tekentabel). Het kaarttype
`guided` en `src/guided/GuidedPath.vue` blijven beschikbaar voor lokale
testlessen, maar geen openbare les gebruikt ze nog.

## Opdracht om aan een agent te geven

> Werk in `C:/Users/Albert/stem`, niet in de Willebroek-repo. Lees `AGENTS.md`,
> `docs/DESIGN.md`, `docs/ONTWERP.md` en dit werkplan. Kies het werkpakket dat
> bij de opdracht past. Vergelijk een nieuw leerlab met het B2-referentielab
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
  presentatie. De ABC-indeling, vaste titels, kaartposities, kaders, iconen,
  mediumrails, fasen en richttijden blijven ook staan. Krijtstreep hoort alleen
  op actieknoppen binnen een actieve ABC-activiteit, niet op overzichtkaarten of
  tussen teksten. `88e6412` en de ronde-3-proef zijn historische referenties.
  De terugtab blijft **← ABC-overzicht** naar hetzelfde lesbord. Geen gewijzigde
  URL’s, lesmatrix of extra navigatie.
- Lesvolgorde, scores, links, opslag en antwoord-/onthullogica blijven gelijk.
  A1 bevat twee open retrievalvragen, ieder met 40 seconden verplichte denktijd;
  houd antwoorden verborgen tot expliciete onthulling. Voor Boyle blijft de
  vergelijking van gas vóór en na de context. C1 is een snelle visueel
  ondersteunde meerkeuzevraag. Boekwerk is geen automatisch gecontroleerd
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
| **W0 · vast** | Start/landing, leskeuze, ABC-overzicht en kopbalk | `src/navigation/`, `src/abc/AbcBoard.vue`, `BoardHeader.vue`, `board.css`; zie de routes hieronder | Start/landing en leskeuze zijn context/placeholders en blijven vast. Behoud ABC-titels A **Wat weet je nog?** / **Presentatie**, B **Oefeningen** / **Leerlab**, C **Exitticket** / **Doelen bereikt?**, plus kaartposities, kaders, iconen en mediumrails. Geen subtitels of krijtstrepen tussen teksten; krijtstreep alleen op actieknoppen in een actieve ABC-activiteit. De ronde-3-contour is een historische referentie. |
| **W1 · proef** | A1 `recall` en C1 `exit` | `src/abc/AbcBoard.vue`, `src/abc/TicketActivity.vue`, lesdata; **Wat weet je nog?**, **Exitticket** | A1 bevat twee open retrievalvragen, ieder met 40 seconden denktijd vóór de expliciete antwoordonthulling. Timer en vraagacties staan linksonder, Presentatie rechtsonder. C1 toont één vraagkop en vier klikbare regels op het papier, met het functievoorschrift bij de grafiek. Feedback blijft in de lijst; de figuur verschuift niet en de leerkracht licht toe. |
| **W2 · proef** | B1-oefeningen en B2 `lab` | Zelfde ABC-component; **Oefeningen**, **Leerlab** | B1 toont verplichte oefeningen en bekende boekreferenties. Alleen de nummers zijn groen. Extra oefeningen verschijnen via **Sneller klaar?** in de gewone lesknopstijl. B2 gebruikt het schuifregelaar-icoon voor elk leerlab en toont per toestand één viewport. Houd zichtbare labels, waarden, toetsenbordbediening en tekstuele samenvatting bij de figuur. |
| **W3 · proef** | C2/Doelen en Toolbox-inhoud; naamkiezer ongewijzigd | `src/abc/LessonGoals.vue`, doelen-`dialog` in `AbcBoard.vue`; `src/abc/BoardToolbox.vue`; `src/teacher/NamePicker.vue`, `src/teacher/dialog.css`, `src/mount-page.js` | C2 opent dezelfde modal als **Doelen**, met **Doelen bereikt?** als kop. Toon dezelfde doelen zonder scroll op 320×410 en 640×360; de terugblik gebruikt leerlingwerk als bewijs. In de Toolbox opent de leerkracht de beschikbare tools rechtstreeks in een nieuw tabblad. Naamkiezer blijft ongewijzigd. |
| **W4 · buiten huidige proef · optioneel** | Zelfstandig leerlingpad | `src/guided/GuidedPath.vue`, `src/guided/main.js`, `src/guided/MathText.vue`, `src/guided/progress.js`, `src/guided/feedback.js`, relevante `.fullscreen-*` en `.ticket-option*` in `src/style.css` | De gedeelde renderer blijft beschikbaar voor lokale testlessen, zonder ABC-balk of klaskeuze. Geen openbare les heeft nog een `guidedPath`; het ABC-bord is zelf de begeleide route. De opgesomde gedragstests gelden alleen voor een afzonderlijke leerpadopdracht. |
| **W5 · buiten huidige proef** | A2-presentatie, modal en gebruikte layouts | `src/components/modals/PresentationModal.vue`, `src/components/presentation/SlideTitle.vue`, `SlideSteps.vue`, `SlidePredict.vue`, slidegedeelte `src/style.css`; **Verklaar het met het deeltjesmodel** | Geen herontwerp. Behoud het bestaande 16:9-canvas, de onthulbediening op de dia en de navigatie linksonder. |
| **W6** | Voorbereide varianten en toekomstige schermen | Zie twee lijsten hieronder; `src/components/activities/MathGraphSvg.vue` is alleen een hulprenderer bij bepaalde slides, geen publiek lab op het bord | Geen nieuwe publieke lespagina’s. Per variant vastleggen: lokaal gecontroleerd, te herwerken, of uitgesteld met concrete reden. Niet als goedgekeurd tellen omdat de component compileert. |

### B2-referentielab: Eerstegraadsfuncties

Het leerlab van **Eerstegraadsfuncties** is de gouden standaard voor nieuwe leerlabs. Het eerste scherm (**Grafiek**) blijft qua opbouw en uiterlijk ongewijzigd: schuifregelaars voor `a` en `b`, de live rechte en dezelfde stappentabs. De volgende stappen gebruiken dezelfde gedeelde `a` en `b` en zijn eveneens interactief:

- **Vraag** (`Verander één parameter.`): knoppen `.lab-probe[data-probe="a"] .lab-probe__button` (`-2`, `0`, `2`) en `.lab-probe[data-probe="b"] .lab-probe__button` (`-3`, `0`, `3`). De leerling verandert telkens één parameter; de andere blijft staan. De statusregel `.lab-probe__status` noemt het effect (`a = 2: de rechte stijgt.`, `b = -3: de rechte snijdt de y-as in (0; -3).`). De grafiek toont de live rechte met het y-snijpunt en de vorige rechte als streeplijn; `.lab-reference-note` zegt wat er veranderde (`Streeplijn: f(x) = 2x - 3. Het snijpunt met de y-as blijft gelijk.` of `Streeplijn: f(x) = 2x - 3. Zelfde helling, 2 omhoog.`).
- **Kenmerken** (`Kies een kenmerk en verklaar het.`): de vier `.lab-feature`-knoppen dragen `.lab-trend`, `.lab-intercept`, `.lab-zero` en `.lab-sign` met `aria-pressed`. Klikken licht het bijbehorende kenmerk op de grafiek op (snijpunt, nulpunt of tekengebieden). `.lab-feature-detail` geeft de korte verklaring of berekening; op ruime schermen toont `LinearSignTable.vue` de echte tekentabel in plaats van die korte tekst.
- **Tabel** (`Kies x en volg de berekening.`): de x-waarden staan via het `#x`-slot van `ValueTable.vue` rechtstreeks in de tabel als `.lab-x-choice`-knoppen. De gekozen kolom licht op, `.lab-calculation` toont de stapsgewijze berekening (`f(0) = 2 · 0 - 3 = -3`), `.lab-table-note` meldt het bijbehorende punt of `buiten het bereik`, en de grafiek markeert het punt met richtlijnen naar de assen.

Randgevallen die dit referentielab afdekt: een constante functie (`a = 0`), de nulfunctie (`a = 0` en `b = 0`), uiterste waarden, `b = 0` (één punt `(0; 0)` met dubbele betekenis in de tekst), een nulpunt buiten het domein of bereik, een tabelwaarde buiten het bereik (`Het punt (-2; -7) valt buiten het bereik.`), en een repeterende nulwaarde: `a = 3, b = -1` geeft `x = 1/3 ≈ 0,33` en `(1/3; 0)`, nooit `x = 0,33`. Op krappe formaten (waaronder 320×410, 640×360, 390×640 en 430×736) blijft alles binnen één viewport; op 320×410 vervallen de extra grafiek en de streeplijnverwijzing en dragen de statusregels en de berekening de feedback. Op kortere portretmaten (tot 780px hoog) staan de vier kenmerken in twee kolommen naast elkaar.

De bouwstenen staan in `src/labs/LinearFunctionLab.vue`, `LinearFunctionScene.vue`, `LinearSignTable.vue`, `CoordinatePlane.vue`, `ValueTable.vue`, `linear-function.js` en `lab-cockpit.css` (alleen `.function-lab`-regels voor de nieuwe stappen).

### Voorbereid, niet actief in Boyle

- **Leerpad:** diagnostische `quiz`, hulp na meerdere foute pogingen, `work`
  met deelvinkjes (Boyle gebruikt een bevestigingsknop), ingevulde `activity`-
  slot, `wide`-variant, strategieblok, opmerking, externe links en lange
  formules. Het Boyle-model is tekst en formule; geen simulatie. De flags en
  optionele velden staan in `GuidedPath.vue`. Test ook de opslagwaarschuwing bij
  geweigerde opslag en herstel met bestaande data, niet door de sleutel te wisselen.
- **Presentatie:** 26 geregistreerde layouts. Boyle gebruikt titel, stappen en
  denkvraag; de wiskundeles gebruikt daarnaast de waardentabel (`value-table`).
  De 22 overige, volgens `layoutComponentMap` in `PresentationModal.vue`:
  - Tekst of verhaal: `discipline`, `standard`, `big`, `definition`,
    `realworld`, `summary`, `closing`.
  - Compositie of beeld: `hero`, `image-hero`, `image-grid`, `comparison`,
    `split`.
  - Oefenen of herhalen: `exercise`, `multichoice`, `recap`, `worked-example`,
    `book-example`, `theorem-proof`.
  - Formule, tabel of grafiek: `equation`, `equation-solver`, `value-table`,
    `math-graph`, `properties`.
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
  Gebruik de lokale tweede testles om het bord zonder gasillustratie en de
  onafhankelijkheid van leerlingvoortgang te toetsen.
- Houd verwachtingen over de exacte inhoud van Boyle gescheiden van de
  controles die voor iedere les gelden. De browsercontrole in
  `scripts/routes.browser.mjs` volgt de leskeuze en vergelijkt de geladen
  lesvraag, het lab en de eerste opdracht met de lesgegevens.
- Gebruik `npm run check`, `npm run build` en `npm run smoke` voor de lokale
  controle. Als de leerlingflow verandert, draai ook `npm run test:browser`.
  Beoordeel wijzigingen in gedeelde opmaak ook op de andere ingangen.

## Uitvoering · huidige ontwerp-proef

1. **Houd de scope klein.** Respecteer bestaand werk. Start/landing, leskeuze,
   kopbalk, ABC-posities/kaders/iconen/mediumrails, A2/presentatie en het
   zelfstandige leerpad blijven buiten deze proef. W1–W3 behandelen A1, B1, B2,
   C1, C2/Doelen en alleen de Toolbox-inhoud.
2. **Behoud de vaste ABC-titels en vorm.** Gebruik A **Wat weet je nog?** /
   **Presentatie**, B **Oefeningen** / **Leerlab**, C **Exitticket** /
   **Doelen bereikt?** Geen subtitels of krijtstreep tussen teksten. Krijtstreep
   staat alleen op actieknoppen in een actieve ABC-activiteit.
3. **Pas de activiteitshiërarchie toe.** Zet kop/grote leerlingtaak voorop,
   context/beeld daarna en bediening/lesnavigatie apart onderaan. A1 heeft twee
   open retrievalvragen met elk verplicht 40 seconden en expliciete
   antwoordonthulling. B1 is een oefenlijst met boekreferenties indien bekend en
   facultatieve papieren differentiatie. B2 toont één viewport per toestand en
   ontsluit alleen benodigde bediening en latere weergaves stapsgewijs. C1 is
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
| **Routes en terugweg** | Begin op `/stem/`, kies Demoklas · Fysica en **Druk en volume**, en Demoklas · Wiskunde en **Eerstegraadsfuncties**. Test ook directe `/stem/lessen/druk-en-volume/` en `/stem/lessen/eerstegraadsfuncties/`. De terugtab in een kaart gaat naar hetzelfde ABC-bord; de browserknop Vorige blijft bruikbaar voor leskeuze. De vroegere `/stem/leerpaden/boyle/` bestaat niet meer. |
| **Mobiel en projectie** | Controleer A1, B1, B2 en C1 op 320×410, 640×360, 390×844, 1280×720 en 1920×1080. Houd bij B2 elke toestand binnen één viewport en toon alleen de taak/bediening die dan nodig is. De drie doelen passen zonder scroll op 320×410 en 640×360; bij extreme vergroting blijft toegankelijke overloop mogelijk. Controleer Toolbox op korte schermen en lange tekst/formules; toets de 16:9-schaal alleen als regressie bij slides. Gebruik bij overflowtests `clientWidth` naast `scrollWidth`, rapporteer eventuele documentbreedte-overloop apart en verander niet ongemerkt vaste pagina’s. |
| **Toegankelijkheid** | Eén duidelijk hoofdonderwerp, zichtbare labels, niet alleen kleur/hover; streef naar 44×44 px bediening zoals op het bord. Gebruik donkere tekst met hoog contrast en geen lichtgrijze tekst. Meet contrast van tekst/achtergrond (4,5:1 normale, 3:1 grote tekst); test echte Tab/Shift+Tab, Enter/spatie en Escape, zichtbare focus en focusherstel. Vermijd nieuwe decoratieve beweging; test reduced motion als er overgangsanimatie is. |
| **Gedrag en toestanden** | Test begin, verandering en einde van elke handeling. Bij A1: beide open retrievalvragen zijn aanwezig; elk heeft 40 seconden verplichte denktijd, het antwoord blijft verborgen en verschijnt alleen na expliciete onthulling. Bij B1: lijst en eventuele boekreferenties zijn leesbaar; papieren differentiatie blijft optioneel. Bij B2: elke toestand toont één viewport en ontsluit latere weergaves pas stapsgewijs. Bij C1: snelle visueel ondersteunde meerkeuze; bij C2: dezelfde doelenmodal als **Doelen**. Voor dialogen: sluit alleen de bovenste laag en focus keert terug. `N` werkt op de betrokken pagina, niet in een tekstveld; de naamkiezer mag geen slide of leerpadstap bedienen. |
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

## Afspraak voor elk toekomstig scherm

Leg vóór het bouwen vier dingen vast: **doelgroep en handeling**, **ingang en
terugweg**, **familie uit bovenstaande inventaris**, en **toestanden die je
moet testen**. Hergebruik eerst de bijbehorende renderer of het bestaande
schermpatroon. Een simulatie kan meer ruimte nodig hebben, maar krijgt dezelfde
rustige bediening; geef kleuren in de simulatie een label/legenda en gebruik
geen lesmediumkleur als enige drager van resultaat. Bij een nieuwe renderer:
voeg de vindplaats en bediening toe aan de inventaris en één testbare situatie
voor fout/lege toestand indien relevant. Een scherm is niet af zonder
mobiele, toetsenbord- en visuele controle naast de bevroren referentie.

W1–W3 (A1, B1, B2, C1, C2/Doelen en Toolbox-inhoud) zijn **in proef**; W0 is
vast en W4/W5 vallen buiten de huidige proef. In Chrome passen alle vier
leerlabweergaven van beide lessen zonder scroll op 320×410, 640×360, 390×844,
1280×720 en 1920×1080. De wiskunde-instap hield in een proef met de echte
browserklok beide antwoorden minstens 40 seconden geblokkeerd. Ook de drie
wiskundedoelen pasten op 320×410 en 640×360 met de donker uitgevoerde voorwaarde.
De [beelden van ronde 3](bordproef/README.md),
de [nulmeting en ticketproef](proef-w0-w1/README.md) en de [eerste oplevering
per pakket](activiteiten/README.md) zijn historische referenties; gebruik ze
alleen voor de versies die ze tonen en niet waar ze met dit plan botsen. Werk de
voortgang bij met `gepland`, `in proef`, `goedgekeurd` of `uitgesteld`, met bewijs
of reden. Publiceer geen bundel veranderingen vóór afzonderlijke beoordeling.
Noteer beamer- en klastests pas nadat ze werkelijk zijn uitgevoerd.
