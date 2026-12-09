# Werkplan: alle STEM-schermen in de stijl van het ABC-lesbord

**Status:** het ABC-overzicht, de kopbalk en de nieuwe instap zijn goedgekeurd.
Het papier loopt door naar de klassikale activiteiten en het zelfstandige leerpad.
De twee nieuwe papiervensters (Doelen en Toolbox) zijn lokaal in proef. **W5 is ingetrokken: verander de presentatiemodal, dia’s en grafiekcomponent niet zonder nieuwe opdracht.** Inventaris op basis
van `88e6412`. Met *actief* bedoelen we bereikbaar via de publieke voorbeeldles
of haar leerlinglink; met *voorbereid* bedoelen we een ondersteunde variant die
geen publieke les gebruikt. Dat laatste is geen bewijs dat de variant werkt.

## Opdracht om aan een agent te geven

> Werk in `C:/Users/Albert/stem`, niet in de Willebroek-repo. Lees `AGENTS.md`,
> `docs/DESIGN.md`, `docs/ONTWERP.md` en dit werkplan. Als je nog geen taaknummer
> kreeg: voer W0 en W1 uit, lever vóór/na-beelden en testresultaten op en stop
> voor beoordeling. Verander of publiceer geen andere schermen als onderdeel
> van die proef. Na goedkeuring dien je de volgende werkpakketten apart op.

Doel: een leerling herkent **waar hij is, wat hij nu moet doen en hoe hij
verder of terug kan**, ook als lezen en plannen moeite kosten. Geen visuele
uniformiteit ten koste van het gebruik: een ticket, een papieren opdracht, een
leerpad en een slide doen verschillend werk.

## Wat niet verandert

- **Vast:** start, leskeuze, ABC-overzicht en kopbalk, ook de ingebedde papiertab,
  kaartlabels, kleurstroken, fasen en richttijden. Referentie: `88e6412`. De
  uitgangspositie van de tab in een activiteit blijft **← ABC-overzicht** naar
  hetzelfde lesbord. Geen gewijzigde URL’s, lesmatrix of extra navigatie.
- Lesinhoud, timing, scores, de volgorde van een les, onthullogica, bestaande
  links en opslag blijven gelijk. Boekwerk is geen automatisch gecontroleerd
  antwoord. De voortgang in een leerpad is geen cijfer. Geen echte namen,
  schoolmateriaal of verborgen correctiesleutels toevoegen. Importeer geen
  andere Willebroek-activiteiten om het overzicht vollediger te laten lijken.
- Gebruik `src/paper-theme.css` voor de kopbalkkleuren, stift en uitlijning en
  `src/style.css` voor leesvlakken, accentkleuren, knoppen en focus. Scope nieuwe
  CSS lokaal. Als je iets deelt, hergebruik wat rol en gedrag deelt; geen
  vervanging van alle generieke `.btn`, `.badge` of `.modal-fullscreen`-regels.
- Zacht papier met vezels loopt door van de navigatie en het bord naar alle
  activiteiten en het zelfstandige leerpad. Een dialoog blijft een licht vlak
  bovenop het bord. Witte vlakken zijn functioneel (bijvoorbeeld keuzes of
  feedback), geen kader rond de volledige opdracht. De **drager** bepaalt het
  accent: digitaal blauw, presentatie rood, schrift/bundel groen. Feedback
  krijgt altijd tekst en zo nodig een icoon.
- De presentatie heeft een eigen 16:9-canvas met rood, wit en marineblauw.
  Laat dat canvas een presentatie blijven: geen papiervezels, ABC-header,
  logo of appnavigatie *op* de slides. De leerkrachtbediening eromheen volgt
  wel dezelfde helderheid en leesbaarheid als die van het lesbord.

## Inventaris en volgorde

| Pakket | Scherm/familie | Bron en ingang | Te bekijken en te behouden |
| --- | --- | --- | --- |
| **W0** | Start, leskeuze, ABC-overzicht en kopbalk | `src/navigation/`, `src/abc/AbcBoard.vue`, `BoardHeader.vue`, `board.css`; zie de routes hieronder | Bevroren referenties. Geen herontwerp; alleen vergelijken en regressie testen. |
| **W1** | Instapticket `recall` en exitticket `exit` | `src/abc/AbcBoard.vue` (`.recall-card`, `.think-bar`, `.choices`, `.feedback`, `.stepnav`), `src/abc/board.css`, `src/lessons/boyle.js`; **Wat weet je nog?** (opdracht **Voorspel de druk**), **Beantwoord het exitticket** | Vraag, instructie en belangrijkste actie vóór antwoordfeedback; timer klaar/loopt/pauze/opnul/reset; antwoord verborgen/getoond; antwoordopties op 320 px. Exitticket is klassikaal: genummerde keuzes, geen formulier en geen mondelinge steminstructie op het bord. |
| **W2** | Boek-/schriftopdracht `paper`, leerlinglink `guided`, terugblik `reflection` | Zelfde ABC-component; **Teken de twee toestanden**, **Oefen stap voor stap**, **Terug naar de doelen** | Genummerde opdracht en verwijzing naar het schrift; zichtbaar onderscheid tussen openen en kopiëren van leerlinglink; kopieerresultaat en leesbare URL; doelenkaart als snelkoppeling naar dezelfde dialoog als de kopbalk, geen apart terugblikscherm; houd vorige/volgende en terugtab gescheiden. |
| **W3** | Doelen, Toolbox en naamkiezer | `src/abc/LessonGoals.vue` (gedeelde doelendialoog), doelen-`dialog` in `AbcBoard.vue`; `src/abc/BoardToolbox.vue`; `src/teacher/NamePicker.vue`, `src/teacher/dialog.css`, `src/mount-page.js` | Doelen en Toolbox zijn papiervensters met stifttitel, icoon en sluitknop. Doelen onder elkaar; witte hulpmiddelrijen, correctie standaard dicht. Test GeoGebra, uitklappen, heropenen en lege staat. Naamkiezer: vergrendeld, fout wachtwoord, naam, volgende trekking, lege lijst alleen als testvariant. Geen zichtbare knop voor de naamkiezer op het bord. |
| **W4** | Zelfstandig leerlingpad | `src/guided/GuidedPath.vue`, `src/guided/boyle-main.js`, `src/guided/MathText.vue`, `src/guided/progress.js`, `src/guided/feedback.js`, relevante `.fullscreen-*` en `.ticket-option*` in `src/style.css` | Start/hervat, opslagwaarschuwing, reset en annulering; model, begripsvraag, misvatting en juiste feedback, schriftwerk en open/dichte hulp; pauze, fullscreen, vorige, einde. Varianten zonder actieve data: zie hieronder. Leerlingpad blijft een eigen ingang, geen ABC-balk of klaskeuze inlezen. |
| **W5** | Presentatiemodal en drie gebruikte layouts | `src/components/modals/PresentationModal.vue`, `src/components/presentation/SlideTitle.vue`, `SlideSteps.vue`, `SlidePredict.vue`, slidegedeelte `src/style.css`; **Verklaar het met het deeltjesmodel** | Geen herontwerp. Behoud het bestaande canvas, de onthulbediening op de dia en de navigatie linksonder. |
| **W6** | Voorbereide varianten en toekomstige schermen | Zie twee lijsten hieronder; `src/components/activities/MathGraphSvg.vue` is alleen een hulprenderer bij bepaalde slides, geen publiek lab op het bord | Geen nieuwe publieke lespagina’s. Per variant vastleggen: lokaal gecontroleerd, te herwerken, of uitgesteld met concrete reden. Niet als goedgekeurd tellen omdat de component compileert. |

### Voorbereid, niet actief in Boyle

- **Leerpad:** diagnostische `quiz`, hulp na meerdere foute pogingen, `work`
  met deelvinkjes (Boyle gebruikt een bevestigingsknop), ingevulde `activity`-
  slot, `wide`-variant, strategieblok, opmerking, externe links en lange
  formules. Het Boyle-model is tekst en formule; geen simulatie. De flags en
  optionele velden staan in `GuidedPath.vue`. Test ook de opslagwaarschuwing bij
  geweigerde opslag en herstel met bestaande data, niet door de sleutel te wisselen.
- **Presentatie:** 26 geregistreerde layouts waarvan er drie in Boyle zitten.
  De 23 overige, volgens `layoutComponentMap` in `PresentationModal.vue`:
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

## Uitvoering: begin met W0 en W1

1. **Nulmeting.** Controleer `git status --short --branch`; respecteer bestaande
   wijzigingen. Installeer bij ontbrekende dependencies met Node 22+ en
   `npm ci`. Draai de controles hieronder. Bewaar bestaande screenshots uit de
   map die `npm run test:browser` rapporteert, met name `00a`, `00b` en `01` voor
   de vaste schermen. Maak daarnaast screenshots van beide tickets met open en
   gesloten antwoord, op 390 en 1280 px. Nog niet gescreende schermen zijn geen
   goedgekeurde referenties.
2. **Proef op één familie.** Werk alleen de leerlingzichtbare activiteiten van
   `recall` en `exit` bij. Start bij de huidige `section v-else` in
   `AbcBoard.vue`. Behoud de kopbalk; maak fase, medium, korte handelingskop,
   vraag, actie en feedback scanbaar. Werk met één wit vraagvlak, een duidelijke
   primaire actie per moment en een vanzelfsprekende terugweg. Het bestaande
   kader en de lijn boven `.stepnav` zijn kandidaten om met uitlijning en
   witruimte op te lossen, geen verplichte verwijderingen. Houd timerbediening
   bij de timer en antwoordonthulling bij de vraag. Hergebruik het patroon voor
   beide tickets vóór je er een generieke component van maakt. Laat de overige
   kaarttypes ongemoeid.
3. **Proef opleveren, dan pas doortrekken.** Vergelijk start, leskeuze en ABC
   visueel vóór/na op dezelfde browser en afmetingen. Lever per ticket een
   desktop- en mobiel beeld aan plus testresultaten voor de verschillende
   toestanden. Laat de gebruiker de proef beoordelen. Pas bij akkoord wordt het
   patroon de basis voor W2–W4. Sla W5 over. Sluit af met W6 zonder de presentatievarianten te wijzigen. Noteer per pakket de
   gewijzigde bestanden, wat aantoonbaar getest is en wat nog niet.

## Testkaart voor ieder pakket

| Controle | Hoe aantonen |
| --- | --- |
| **Routes en terugweg** | Begin op `/stem/`, kies Demoklas · Fysica en **Druk en volume**. Test ook directe `/stem/lessen/druk-en-volume/` en `/stem/leerpaden/boyle/`. De terugtab in een kaart gaat naar hetzelfde ABC-bord; de browserknop Vorige blijft bruikbaar voor leskeuze. |
| **Mobiel en projectie** | Controleer minstens 320×410 (korte viewport), 390×844, 1280×720 en 1920×1080. Test scrollbaarheid, lange tekst en formules, 200% zoom bij opdracht-/dialoogschermen, en de 16:9-schaal apart bij slides. Gebruik bij overflowtests `clientWidth` naast `scrollWidth`: bij een klassiek scrollbarvenster op 320 px is het bestaande `body`-minimum een bekend randgeval; rapporteer het apart, verander niet ongemerkt de vaste pagina’s. |
| **Toegankelijkheid** | Eén duidelijk hoofdonderwerp, zichtbare labels, niet alleen kleur/hover; streef naar 44×44 px bediening zoals op het bord. Meet contrast van de gebruikte tekst/achtergrond (4,5:1 normale, 3:1 grote tekst); test echte Tab/Shift+Tab, Enter/spatie en Escape, zichtbare focus en focusherstel. Vermijd nieuwe decoratieve beweging; test reduced motion als er overgangsanimatie is. |
| **Gedrag en toestanden** | Test begin, verandering en einde van de betreffende handeling. Voor tickets: geen naam na afloop van de timer, geen zichtbaar antwoord vóór onthullen. Voor dialogen: sluit alleen de bovenste laag en focus keert terug. Voor fullscreen: API toegestaan én geweigerd, en herstel van bestaand fullscreen na de presentatie. `N` werkt op de betrokken pagina, niet in een tekstveld; de naamkiezer mag geen slide of leerpadstap bedienen. |
| **Leerpad** | Controleer foute keuze → uitleg → juiste keuze, optionele hulp en werkbevestiging, pauze/hervat, herladen, reset (en annuleren), geblokkeerde opslag en eindoverzicht. Gebruik sleutel `stem:leerpad:boyle-demo-v1` ongewijzigd. Controleer `MathText`/MathML in tekst, keuzes, feedback en hulp. |
| **Bewijs en grenzen** | Breid `scripts/demo.browser.mjs` uit voor actief, gewijzigd gedrag; bestaande checks niet verzwakken. Voeg voor generieke varianten zo nodig lokale tests toe. Noteer beelden, uitslagen, bekende randgevallen en niet-uitgevoerde tests. Een groot browserbeeld is geen controle op de klasbeamer of in het echte klasgebruik. |

Voer per pakket in deze volgorde uit:

```sh
npm run check
npm run build
npm run smoke
npm run test:browser    # na build; Chrome, eventueel CHROME_PATH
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

W0 en de instap van W1 zijn **goedgekeurd**. De klasbladen voor het exitticket
(W1) en de schriftopdracht en leerlinglink (W2), en de papierstijl van het
zelfstandige leerpad (W4), delen hetzelfde papier. De doelendialoog en Toolbox
(W3) zijn **lokaal in proef**. Naamkiezer en presentatie (W5) blijven ongewijzigd.
De [nulmeting en ticketproef](proef-w0-w1/README.md) en de
[eerste oplevering per pakket](activiteiten/README.md) documenteren eerdere rondes.
Werk de voortgang van dit plan bij
met `gepland`, `in proef`, `goedgekeurd` of `uitgesteld`, met bewijs of reden. Publiceer geen bundel veranderingen vóór de
afgesproken beoordeling. Documenteer echte beamer- en klastests pas nadat ze
zijn uitgevoerd.
