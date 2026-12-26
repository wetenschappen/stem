# Ontwerpafspraken voor de overgang

De drie bewaarde onderdelen hebben elk een eigen rol: **ABC is het klassikale
overzicht, de presentatie draagt de gezamenlijke uitleg, het leerpad begeleidt
het individuele werk.** Integreer op lesniveau, niet door ABC-kolommen boven
op elke leerlingstap te tonen.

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
- `/stem/leerpaden/boyle/`: ongewijzigde, afzonderlijke leerlingingang.

`src/data/catalog.js` koppelt openbare klaslabels, vakken en lesmetadata aan
de module met lesinhoud. Nu is er alleen **Demoklas · Fysica**. De leskeuze,
de bord- en leerlingingangen, Vite en de routecontroles gebruiken dezelfde
catalogus. Houd het aanbod schoolonafhankelijk.

### Een volgende les toevoegen

1. Maak een eigen module in `src/lessons/`. Geef het bord drie fasen met
   herkenbare kaart-ID’s. Kies per kaart een bestaand `kind`. Een doel bestaat
   uit `prefix`, `verb` en `suffix`; de grenzen tussen de woorden horen bij de
   tekst. De gasillustratie is bedoeld voor twee even brede cilinders waarin
   het tweede volume de helft is van het eerste. Laat `visualization` weg
   bij een gewone tekstvraag.
2. Registreer de les in `src/data/catalog.js` met een uniek `id`, `path`,
   doelgroep, vak, titel en `load` voor de module. Gebruik voor de pagina’s
   paden zonder voorloopslash en mét afsluitende slash. Vite voegt `/stem/` toe.
3. Heeft de les een eigen leerpad, leg dan ook `guidedPath` vast. De
   `guided`-kaart verwijst naar dat pad. Kies een eigen versiegebonden
   `lesson.id` en `STORAGE_KEY` onder `stem:`. Verander de versie wanneer de
   opgeslagen antwoorden niet meer passen bij de nieuwe opdrachten.
4. Voeg voor ieder geregistreerd pad een `index.html` toe zoals bij Boyle.
   Gebruik `/src/abc/main.js` met als paginatitel `STEM · ABC-lesbord` en
   `/src/guided/main.js` met als paginatitel `<lestitel> · STEM-leerpad`.
   Beide ingangen kiezen hun les via de URL. Een onbekende URL mag nooit
   ongemerkt het eerste item uit de catalogus laden.
5. Draai `npm run verify`. Controleer in de browser ook de leesbaarheid van
   de eigen lesinhoud. De tweede testles in `scripts/fixtures/` is uitsluitend
   voor lokale controles en hoort buiten de openbare catalogus.

## Voorbeeldles

Zelfgeschreven demonstratie van circa 20 minuten, geen beproefde volledige
les. Instap: vergelijk gas vóór en na, vraag eerst om een voorspelling met
denktijd en toon het antwoord pas na de expliciete onthulling; daarna volgt
gezamenlijke uitleg. Verwerken: twee cilinders schetsen in het schrift, daarna
een kort zelfstandig leerpad (model → begripsfeedback → toepassing). De
toepassing uit het leerpad komt uit op 180 kPa absolute druk. Afsluiting:
klassikaal exitticket over de voorwaarde van gelijke temperatuur, daarna het
bewijs bij de doelen aanwijzen.
Er is geen toestel, handboek of afdruk vereist. De richttijden zijn geen slot.
Zie ook de didactische keuzes achter het [6DF-bord](https://github.com/wetenschappen/willebroek/blob/main/docs/LAATSTE-LES.md)
en de [Willebroek-leerpaden](https://github.com/wetenschappen/willebroek/blob/main/docs/BEGELEIDE-LEERPADEN.md).

## Bouwstenen

- `src/abc/AbcBoard.vue` ontvangt een lesobject met doelen en drie geordende
  fasen. Kaarten krijgen een stabiele `id` en `kind`. De gedeelde metadata staan
  in `src/abc/card-kinds.js`; types: `recall`, `presentation`, `paper`,
  `guided`, `exit`, `reflection`. De kaart `reflection` opent hetzelfde
  doelenvenster als de knop **Doelen**, geen afzonderlijk scherm. De
  opdrachten staan in `TicketActivity.vue` (instap en exitticket),
  `PaperActivity.vue` (schrift) en `GuidedActivity.vue` (leerlinglink).
  `src/composables/useThinkTimer.js` beheert de denktijd en
  `src/composables/useBoardNavigation.js` de kaartvolgorde, overgangen en
  focus. Tekst met nadruk en formules loopt via `ActivityText.vue` en
  `src/guided/math.js`; de kernwoorden worden alleen buiten formules gezocht.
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
  renderer en voortgangslogica. De algemene ingang `src/guided/main.js` kiest
  het leerpad via de catalogus en de URL. Eén leerlingingang per leerpad, met
  `lesson`, `steps` en een unieke, versiegebonden `storageKey`. Een `work`-stap
  met `completion: 'button'` is een zelfbevestiging, geen controle. Gebruik
  `MathText` met expliciete `\( … \)` / `\[ … \]` voor begeleide tekst.
- `src/lessons/boyle.js` koppelt de concrete lesinhoud aan de bouwstenen. Een
  volgende les krijgt eigen data. Zet leerlingnamen noch gesloten materiaal
  in lesbestanden, de catalogus of publiceerbare assets.

## Bediening en ontwerp

[DESIGN.md](DESIGN.md) is de nieuwe basis; eerdere ontwerpregels uit
Willebroek of eerdere STEM-versies gelden niet als afspraak. De inhoud, indeling,
labels, mediumstroken en richttijden van het goedgekeurde ABC-overzicht blijven
vast; alleen de kaartcontour is in ronde 3 in proef. Start, leskeuze, kopbalk,
zelfstandig leerpad en presentatiemodal blijven ongewijzigd.

- `BoardHeader.vue` toont `lesson.subject`, de context/terugweg, Doelen,
  Toolbox en Schermvullend. In een activiteit staat de actieve lesfase als
  tekst in de kopbalk; op het overzicht volstaat **Lesbord**. Deze kopbalkindeling
  blijft in ronde 3 vast. `BoardToolbox.vue` leest `lesson.tools`: lesgebonden
  inhoud zoals tekenhulp, een grafiek in GeoGebra en een rekenvoorbeeld. Alle
  drie beginnen ingeklapt. De Toolbox blijft compact, met witte uitklaprijen
  en een intern scrollvlak. Voor een echte gesloten correctiesleutel:
  gebruik een externe link met eigen toegangsbeheer, geen bestand of geheime URL
  in deze publieke build.
- De vier geopende activiteiten zijn instap (`recall`), schriftopdracht (`paper`),
  leerlinglink (`guided`) en exitticket (`exit`). Geef de hoofdvraag/opdracht de
  grootste nadruk; gebruik mediumaccent, formaat en vorm om werksoort en handeling
  herkenbaar te maken en benut de projectieruimte. Houd leerkrachtbediening en
  lesnavigatie apart van de leerlingtaak.
  Bij de instap vergelijkt de leerling gas vóór en na en voorspelt eerst; het
  antwoord blijft verborgen tot de bestaande expliciete onthulling.
- Dezelfde **Doelen**-knop en terugblikkaart openen één schermvullende doelendialoog:
  een transparante shell laat de donkere blur-rand rond een papieren leesvlak zien.
  Toon drie korte doelen in eenvoudige ik-taal, zonder scroll in één oogopslag op
  320×410 en 640×360. Behoud een observeerbare handeling en de nodige voorwaarde;
  bij de terugblik gebruiken leerlingen hun eigen werk als bewijs. De app
  controleert het schriftwerk niet. Bij extreme vergroting blijft de volledige
  tekst bereikbaar door te scrollen.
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
