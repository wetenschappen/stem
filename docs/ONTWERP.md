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

`src/data/catalog.js` bevat alleen openbare klaslabels, vakken en lesmetadata.
Nu is er alleen **Demoklas · Fysica**. Voeg voor een volgende les metadata en
`index.html` in haar eigen `lessen/<id>/` toe, met een entry die haar lesdata aan
`AbcBoard` meegeeft. Vite en de smoketest lezen de bordpaden uit de catalogus.
Geen extra leerjaarlaag, schoolplanner of echte klaslijsten.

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
  `presentation`, `paper`, `guided`, `exit`, `reflection`. De kaart `reflection`
  opent hetzelfde doelenvenster als de knop **Doelen**, geen afzonderlijk scherm.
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
  volgende les krijgt eigen data. Zet leerlingnamen noch gesloten materiaal
  in lesbestanden, de catalogus of publiceerbare assets.

## Bediening en ontwerp

[DESIGN.md](DESIGN.md) is de nieuwe basis; eerdere ontwerpregels uit
Willebroek of eerdere STEM-versies gelden niet als afspraak. Het goedgekeurde
ABC-overzicht en de donkere kopbalk met planeeticoon staan vast.

- `BoardHeader.vue` toont `lesson.subject`, de context/terugweg, Doelen,
  Toolbox en Schermvullend. `BoardToolbox.vue` leest `lesson.tools`: links
  naar bijvoorbeeld GeoGebra en een optionele publiek toonbare voorbeeldcorrectie.
  Voor een echte gesloten correctiesleutel: gebruik een externe link met eigen
  toegangsbeheer, geen bestand of geheime URL in deze publieke build.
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
