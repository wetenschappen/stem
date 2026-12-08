# Ontwerpafspraken voor de overgang

De drie bewaarde onderdelen hebben elk een eigen rol: **ABC is het klassikale
overzicht, de presentatie draagt de gezamenlijke uitleg, het leerpad begeleidt
het individuele werk.** Integreer op lesniveau, niet door ABC-kolommen boven
op elke leerlingstap te tonen. Voeg pas opnieuw een les- of klassenmenu toe
wanneer dat voor echte lessen nodig is.

## Voorbeeldles

Zelfgeschreven demonstratie van circa 20 minuten, geen beproefde volledige
les. Instap: voorspelling met denktijd, gevolgd door gezamenlijke uitleg.
Verwerken: twee cilinders schetsen in het schrift, daarna een kort zelfstandig
leerpad (model → begripsfeedback → toepassing). De toepassing uit het leerpad
komt uit op 180 kPa absolute druk. Afsluiting: klassikaal exitticket over de
voorwaarde van gelijke temperatuur, daarna het bewijs bij de doelen aanwijzen.
Er is geen toestel, handboek of afdruk vereist. De richttijden zijn geen slot.
Zie ook de didactische keuzes achter het [6DF-bord](https://github.com/wetenschappen/willebroek/blob/main/docs/LAATSTE-LES.md)
en de [Willebroek-leerpaden](https://github.com/wetenschappen/willebroek/blob/main/docs/BEGELEIDE-LEERPADEN.md).

## Bouwstenen

- `src/abc/AbcBoard.vue` ontvangt een lesobject met doelen en drie geordende
  fasen. Kaarten krijgen een stabiele `id` en `kind`. Types: `recall`,
  `presentation`, `paper`, `guided`, `exit`, `reflection`.
- `src/components/modals/PresentationModal.vue` en `src/components/presentation/`
  bevatten de overgenomen modal en slidelayouts. Alleen eigen, vertrouwde
  lesdata: slidetekst kan HTML bevatten. Grafiekrendering laadt pas als een
  slidelayout ze nodig heeft. Het voorbeeld gebruikt titel, stappen en denkvraag;
  het is geen browsertest van ieder bestaand slidetype.
- `src/guided/GuidedPath.vue` en `src/guided/progress.js` zijn de gedeelde
  renderer en voortgangslogica. Eén leerlingingang per leerpad, met `lesson`,
  `steps` en een unieke, versiegebonden `storageKey`. Een `work`-stap met
  `completion: 'button'` is een zelfbevestiging, geen controle. Gebruik
  `MathText` met expliciete `\( … \)` / `\[ … \]` voor begeleide tekst.
- `src/lessons/boyle.js` koppelt de concrete lesinhoud aan de bouwstenen. Een
  volgende les krijgt eigen data en waar nodig een eigen HTML-ingang in
  `vite.config.js` en de smoketest. Zet leerlingnamen noch gesloten materiaal
  in lesbestanden of publiceerbare assets.

## Bediening en ontwerp

[DESIGN.md](DESIGN.md) is de nieuwe basis; eerdere ontwerpregels uit
Willebroek of eerdere STEM-versies gelden niet als afspraak. Het goedgekeurde
ABC-overzicht staat vast, de donkere kopbalk met planeeticoon is een voorstel.

- `BoardHeader.vue` toont `lesson.subject`, de context/terugweg, Doelen,
  Toolbox en Schermvullend. `BoardToolbox.vue` leest `lesson.tools`: links
  naar bijvoorbeeld GeoGebra en een optionele publiek toonbare voorbeeldcorrectie.
  Voor een echte gesloten correctiesleutel: gebruik een externe link met eigen
  toegangsbeheer, geen bestand of geheime URL in deze publieke build.
- `src/mount-page.js` koppelt dezelfde naamkiezer aan bord, activiteit,
  presentatie en zelfstandige leerlingingang. **N** opent de dialoog, behalve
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
of leerwinst. Neem eerst één volledige les over op deze manier; bouw daarna
pas een catalogus als die nodig blijkt.
