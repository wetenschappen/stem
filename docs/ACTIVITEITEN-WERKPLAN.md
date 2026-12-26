# Werkplan: alle STEM-schermen in de stijl van het ABC-lesbord

**Status:** start, leskeuze, kopbalk, zelfstandig leerpad en presentatie blijven
vast. Ook de ABC-indeling, labels, mediumstroken en richttijden blijven staan;
alleen de kaartcontour valt in ronde 3 in proef. W5 is ingetrokken: verander de
presentatiemodal, dia’s of grafiekcomponent niet zonder nieuwe opdracht.
Inventaris op basis van `88e6412`. Met *actief* bedoelen we bereikbaar via de
publieke voorbeeldles of haar leerlinglink; met *voorbereid* bedoelen we een
ondersteunde variant die geen publieke les gebruikt. Dat laatste is geen bewijs
dat de variant werkt.

**Ronde 3 · in proef.** Bekijk de [bordproef voor projectie](bordproef/README.md)
voor de nieuwe kaartkaders, instap, schriftopdracht, leerlinglink, exitticket,
drie korte doelen en lesgebonden Toolbox. De Toolbox behoudt zijn ontwerp.

## Opdracht om aan een agent te geven

> Werk in `C:/Users/Albert/stem`, niet in de Willebroek-repo. Lees `AGENTS.md`,
> `docs/DESIGN.md`, `docs/ONTWERP.md` en dit werkplan. Beperk proefronde 3 tot de
> contour, de vier genoemde activiteiten en Doelen/Toolbox volgens W0–W3 hieronder.
> Laat start, leskeuze, kopbalk, zelfstandig leerpad en presentatie ongemoeid.
> Noteer de uitgevoerde controles en leg het resultaat voor ter beoordeling.

Doel: een leerling herkent **waar hij is, wat hij nu moet doen en hoe hij
verder of terug kan**, ook als lezen en plannen moeite kosten. Geen visuele
uniformiteit ten koste van het gebruik: een ticket, een papieren opdracht, een
leerpad en een slide doen verschillend werk.

## Wat niet verandert

- **Vast:** start, leskeuze, kopbalk, zelfstandig leerpad en presentatie.
  De ABC-indeling, kaartlabels, mediumstroken, fasen en richttijden blijven ook
  staan; alleen de ongevulde kaartcontour is in ronde 3 in proef. Referentie:
  `88e6412`. De terugtab blijft **← ABC-overzicht** naar hetzelfde lesbord.
  Geen gewijzigde URL’s, lesmatrix of extra navigatie.
- Lesvolgorde, timing, scores, links, opslag en antwoord-/onthullogica blijven
  gelijk. Bij de instap hoort een vergelijking van gas vóór en na met eerst een
  voorspelling; het antwoord blijft verborgen tot de bestaande expliciete
  onthulling. Boekwerk is geen automatisch gecontroleerd antwoord en leerpad-
  voortgang is geen cijfer. Voeg geen echte namen, schoolmateriaal of verborgen
  correctiesleutels toe en importeer geen andere Willebroek-activiteiten.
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
| **W0** | Start, leskeuze, ABC-overzicht en kopbalk | `src/navigation/`, `src/abc/AbcBoard.vue`, `BoardHeader.vue`, `board.css`; zie de routes hieronder | Start, leskeuze, kopbalk en ABC-indeling staan vast. De kaartkaders krijgen rechte krijtlijnen en gesloten hoeken. Controleer de rechterhoeken in alle drie de kolommen, ook op 1449 px. De mediumstrook blijft ongewijzigd. |
| **W1** | Instapticket `recall` en exitticket `exit` | `src/abc/AbcBoard.vue`, `src/abc/board.css`, `src/lessons/boyle.js`; **Wat weet je nog?** (opdracht **Voorspel de druk**), **Beantwoord het exitticket** | Geef de hoofdvraag groot gewicht; gebruik formaat, accent en vorm om situatie en handeling herkenbaar te maken. Houd antwoordactie en leerkrachtbediening apart en benut projectieruimte. Instap toont gas vóór en na en vraagt eerst een voorspelling; antwoord is bij openen verborgen en verschijnt alleen na expliciete onthulling. Behoud timerstanden en genummerde exitticketkeuzes; geen formulier of mondelinge steminstructie op het bord. |
| **W2** | Boek-/schriftopdracht `paper`, leerlinglink `guided`, terugblik `reflection` | Zelfde ABC-component; **Teken de twee toestanden**, **Oefen stap voor stap**, **Terug naar de doelen** | Voor `paper` en `guided`: geef de hoofdopdracht groot gewicht; laat formaat, mediumaccent en vorm de werksoort verduidelijken en gebruik de projectieruimte. Houd taak, leerkrachtbediening en lesnavigatie uit elkaar. Behoud genummerd schriftwerk en verwijzing naar het schrift; onderscheid openen en kopiëren van de leerlinglink, met kopieerresultaat en leesbare URL. `Reflection` blijft alleen een snelkoppeling naar dezelfde doelen-dialoog, geen apart scherm; vorige/volgende en terugtab blijven gescheiden. |
| **W3** | Doelen, Toolbox en naamkiezer | `src/abc/LessonGoals.vue`, doelen-`dialog` in `AbcBoard.vue`; `src/abc/BoardToolbox.vue`; `src/teacher/NamePicker.vue`, `src/teacher/dialog.css`, `src/mount-page.js` | Doelen: behoud de vervaagde rand; toon drie korte ik-doelen zonder scroll op 320×410 en 640×360. Benoem de handelingen en voorwaarden kort; laat de leerlingen hun eigen werk als bewijs gebruiken. Bij extreme vergroting blijven de tekst en sluitknop bereikbaar. Toolbox: behoud het compacte venster en de vaste kop. Toon tekenhulp, GeoGebra en een rekenvoorbeeld met MathML in drie uitklaprijen. Test focus, contrast, vergroting, openen, sluiten, heropenen en lege staat. Naamkiezer blijft ongewijzigd: vergrendeling, fout wachtwoord, naam, volgende trekking en lege testlijst; geen zichtbare knop op het bord. |
| **W4 · buiten R3** | Zelfstandig leerlingpad | `src/guided/GuidedPath.vue`, `src/guided/main.js`, `src/guided/MathText.vue`, `src/guided/progress.js`, `src/guided/feedback.js`, relevante `.fullscreen-*` en `.ticket-option*` in `src/style.css` | Het huidige leerpad blijft ongewijzigd en een eigen ingang, zonder ABC-balk of klaskeuze. De opgesomde gedragstests gelden voor een afzonderlijke opdracht, niet voor proefronde 3. |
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

### Controles bij technische wijzigingen

- Controleer een volgende les via de [stappen voor het lesregister](ONTWERP.md#een-volgende-les-toevoegen).
  Gebruik de lokale tweede testles om het bord zonder gasillustratie en de
  onafhankelijkheid van leerlingvoortgang te toetsen.
- Houd verwachtingen over de exacte inhoud van Boyle gescheiden van de
  controles die voor iedere les gelden. De browsercontrole in
  `scripts/routes.browser.mjs` volgt de leskeuze en vergelijkt de geladen
  lesvraag, de leerlinglink en de eerste opdracht met de lesgegevens.
- Gebruik `npm run verify` voor een volledige lokale controle met een nieuwe
  build. Beoordeel wijzigingen in gedeelde opmaak ook op de andere ingangen.

## Uitvoering · proefronde 3

1. **Houd de scope klein.** Respecteer bestaande wijzigingen. Start, leskeuze,
   kopbalk, zelfstandig leerpad en presentatie blijven buiten deze proef; W0
   betreft alleen de kaartcontour. W1 en W2 omvatten de vier geopende activiteiten;
   W3 omvat doelen en lesgebonden Toolbox-inhoud.
2. **Pas de afgesproken hiërarchie toe.** Geef elk van de vier activiteiten een
   grote vraag/opdracht en gebruik formaat, accent en vorm om de werksoort te tonen;
   benut de ruimte voor projectie. Houd leerlingtaak, leerkrachtbediening en
   lesnavigatie afzonderlijk herkenbaar. Toon bij de instap gas vóór en na en
   vraag eerst een voorspelling; geef het antwoord niet bij openen weg.
3. **Behoud wat vaststaat.** Laat de Toolbox-vorm en -bediening staan; pas alleen
   de lesgebonden inhoud aan. Houd de drie korte doelen op de twee afgesproken
   korte schermen zonder scroll en maak overloop bij extreme vergroting toegankelijk.
4. **Lever voor beoordeling op.** Vergelijk alleen relevante schermen met de
   bestaande referenties en benoem die als eerdere rondes. Noteer gewijzigde
   bestanden, werkelijk uitgevoerde controles, uitkomsten en open punten. Claim
   geen test of goedkeuring die niet is uitgevoerd; trek de proef niet verder door
   vóór beoordeling.

## Testkaart voor ieder pakket

| Controle | Hoe aantonen |
| --- | --- |
| **Routes en terugweg** | Begin op `/stem/`, kies Demoklas · Fysica en **Druk en volume**. Test ook directe `/stem/lessen/druk-en-volume/` en `/stem/leerpaden/boyle/`. De terugtab in een kaart gaat naar hetzelfde ABC-bord; de browserknop Vorige blijft bruikbaar voor leskeuze. |
| **Mobiel en projectie** | Controleer de vier activiteiten op 320×410, 640×360, 390×844, 1280×720 en 1920×1080. De drie doelen passen zonder scroll op 320×410 en 640×360; bij extreme vergroting blijft toegankelijke overloop mogelijk. Controleer Toolbox op korte schermen en lange tekst/formules; toets de 16:9-schaal apart bij slides. Gebruik bij overflowtests `clientWidth` naast `scrollWidth`, rapporteer eventuele documentbreedte-overloop apart en verander niet ongemerkt vaste pagina’s. |
| **Toegankelijkheid** | Eén duidelijk hoofdonderwerp, zichtbare labels, niet alleen kleur/hover; streef naar 44×44 px bediening zoals op het bord. Meet contrast van de gebruikte tekst/achtergrond (4,5:1 normale, 3:1 grote tekst); test echte Tab/Shift+Tab, Enter/spatie en Escape, zichtbare focus en focusherstel. Vermijd nieuwe decoratieve beweging; test reduced motion als er overgangsanimatie is. |
| **Gedrag en toestanden** | Test begin, verandering en einde van de betreffende handeling. Bij instap: gas vóór/na vergelijken, eerst voorspellen en geen antwoord zien bij openen; het antwoord verschijnt alleen na expliciete onthulling. Voor tickets: geen naam na afloop van de timer en geen zichtbaar antwoord vóór onthullen. Voor dialogen: sluit alleen de bovenste laag en focus keert terug. Voor fullscreen: API toegestaan én geweigerd, en herstel van bestaand fullscreen na de presentatie. `N` werkt op de betrokken pagina, niet in een tekstveld; de naamkiezer mag geen slide of leerpadstap bedienen. |
| **Leerpad · alleen W4** | Alleen bij een afzonderlijke W4-opdracht: controleer foute keuze → uitleg → juiste keuze, optionele hulp en werkbevestiging, pauze/hervat, herladen, reset (en annuleren), geblokkeerde opslag en eindoverzicht. Gebruik sleutel `stem:leerpad:boyle-demo-v1` ongewijzigd. Controleer `MathText`/MathML in tekst, keuzes, feedback en hulp; geen leerpadwijziging in R3. |
| **Bewijs en grenzen** | Breid `scripts/demo.browser.mjs` uit voor actief, gewijzigd gedrag; bestaande checks niet verzwakken. Voeg voor generieke varianten zo nodig lokale tests toe. Noteer beelden, uitslagen, bekende randgevallen en niet-uitgevoerde tests. Een groot browserbeeld is geen controle op de klasbeamer of in het echte klasgebruik. |

Voer per pakket de volledige controle uit (Chrome, eventueel `CHROME_PATH`).
De volgorde is `check`, `build`, `smoke`, vervolgens de browsercontroles.

```sh
npm run verify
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

De kaartcontour (W0), vier geopende activiteiten (W1–W2), doelen en Toolbox (W3)
zijn **in proef**. Zie de [beelden van ronde 3](bordproef/README.md).
Goedkeuringen en beelden uit eerdere rondes
gelden alleen voor de toenmalige versies. De naamkiezer blijft ongewijzigd; het
leerpad (W4) en de presentatie (W5) zijn buiten R3.
De [nulmeting en ticketproef](proef-w0-w1/README.md) en de
[eerste oplevering per pakket](activiteiten/README.md) zijn historische
referenties. Werk de voortgang van dit plan bij met `gepland`, `in proef`,
`goedgekeurd` of `uitgesteld`, met bewijs of reden. Publiceer geen bundel
veranderingen vóór de afgesproken beoordeling. Noteer beamer- en klastests pas
nadat ze werkelijk zijn uitgevoerd.
