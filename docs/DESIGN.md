# STEM: actuele ontwerpafspraken voor het ABC-lesbord

Deze afspraken vervangen de eerdere ontwerpregels voor STEM. Een oplossing uit
Willebroek is geen standaard meer. De verwijzingen naar `4e7fc86`, `88e6412` en
de [derde bordproef](bordproef/README.md) zijn historische momentopnamen; ze
bepalen de actuele vorm niet waar ze met de afspraken hieronder botsen. Behoud
wel de hier vastgelegde positie, kaders, iconen en mediumrails van het ABC-overzicht.

De aanvullende schermafspraken hieronder zijn **in proef**. Dit document claimt
geen uitgevoerde test of goedkeuring. Zet ze pas vast na afzonderlijke beoordeling.

## Desktop en projectie

De leerkracht bedient het bord in de klas; leerlingen volgen en werken op
papier. Thuis kunnen ze dezelfde link op een computer openen. Start,
leskeuze en lessen vragen een venster van minstens 901 × 560 CSS-pixels.
Bij een smaller of lager venster verschijnt alleen de melding
**Open STEM op een computer**. Maak geen mobiele varianten van activiteiten
of dia’s. Controleer het ondersteunde desktopbereik en de presentatie op
de beamer.

## Wat telt

- **Rust en oriëntatie.** Leerlingen moeten in één oogopslag zien waar ze zijn,
  wat ze moeten doen en wat daarna komt. Dat is belangrijker dan aankleding of
  alle mogelijkheden tegelijk tonen. Ontwerp vanuit de leerling die moeite
  heeft met lezen, filteren of plannen, niet vanuit de vlotste gebruiker.
- **Groeperen met uitlijning en ruimte.** Eerst ruimte en volgorde; voeg pas een
  lijn, kader of extra label toe als het een concreet probleem oplost. Vermijd
  dubbele labels. Gebruik tekst voor betekenis, niet kleur alleen.
- **Leesbare bediening en contrast.** Zet duidelijke tekst naast acties die
  uitleg nodig hebben, met zichtbaar toetsenbordfocus. Gebruik donkere tekst
  met hoog contrast; geen lichtgrijze tekst. Controleer projectie in de klas: een
  browsercontrole op een groot viewport garandeert geen beamercontrast.

## Vast: het ABC-overzicht

Drie fasen naast elkaar op een rustig lesblad. Eén zeer lichte, koelgroene
papierbasis voor bord en navigatie.
Gebruik een subtiele variatie met lichte vezels. Donkere spikkels achter tekst
en fijne grafieklijnen verstoren de leesbaarheid. De lesvraag,
A/B/C en de richttijd krijgen de stiftstijl; de lestekst blijft strak gezet.
De richttijd eindigt aan de rechterrand van de kaarten. In de openbare lessen
staat die op ± 15 min voor A, ± 30 min voor B en ± 5 min voor C. Witruimte
vervangt scheidingsstrepen; kaartlabels vervangen de legenda. Elke kaart behoudt
links de strook van 10 px: blauw digitaal, rood presentatie, groen papier. De
kaarten krijgen een lichte vulling die afsteekt tegen het papier. Het dikkere
potloodkader en het grotere lijnicoon maken het klikvlak herkenbaar. Behoud de
bestaande positie en mediumrail van elke kaart.

Gebruik `.paper-card` uit `src/paper-theme.css` voor zowel selectiekaarten als
ABC-kaarten. Pas daar de vulling, de potloodlijn en de schaal van de iconen
aan; alleen het bord vervangt de linker kaderlijn door een mediumstrook.

De vaste titels per fase zijn: A **Wat weet je nog?** en **Presentatie**;
B **Leerlab** en **Oefeningen**; C **Exitticket** en **Doelen bereikt?**. Voeg
geen subtitels of krijtstreep tussen de teksten toe. Krijtstreep hoort alleen
op actieknoppen binnen een actieve ABC-activiteit, niet op overzichtkaarten of
als scheiding tussen teksten. De oude contourbehandeling uit `88e6412` is alleen
een historische referentie en geen actuele opdracht.

Gebruik één herkenbaar lijnicoon per kaarttype, vastgelegd in
`src/abc/AbcBoard.vue`: denkballon voor **Wat weet je nog?**, projectiescherm voor
**Presentatie**, schrift met potlood voor **Oefeningen**, schuifregelaars voor elk
**Leerlab**, monitor voor een optioneel leerpad (geen gsm), ticket voor
**Exitticket** en doelwit voor **Doelen bereikt?**. Dezelfde denkballon staat
in donkere inkt links naast de instapvraag.

## Vast: de kopbalk

Een vaste donker schoolbordgroene strook begrenst het lichte lesblad. De vaknaam
in stiftstijl vormt met het vakicoon een zelfstandig vakblok: de planeet voor
Fysica en de rekentekens voor Wiskunde. De
kopbalk blijft compact door minder verticale witruimte, niet door kleinere tekst.
De zachtgroene papiertab staat helemaal binnen de kopbalk, met donkergroen
boven en onder. Op brede schermen heeft ze dezelfde hoogte en letterstijl als
de drie lesknoppen rechts; alleen de tab heeft de zachte vulling en afgesneden
bovenhoek. Op het overzicht toont ze **Lesbord**; in een activiteit is
ze de terugknop **← ABC-overzicht**. De huidige fase staat als lichte tekst op
de donkere balk, bijvoorbeeld **B Verwerken**. Klik op de vaknaam of het vakicoon
voor de STEM-startpagina; de terugtab in een activiteit blijft de korte weg naar
het eigen ABC-bord. De fase staat naast de tab. Rechts staan alleen
**Doelen**, **Toolbox** en **Schermvullend**. Geen verticale
scheiders, klaslijst of voorbereidende bediening naast de lesacties.
De naamkiezer is een aparte sneltoets, geen primaire knop. De presentatie
neemt het scherm over. Het zelfstandige leerpad gebruikt dezelfde donkere
kopbalkstijl en papierbasis, maar houdt zijn eigen bediening voor pauzeren,
schermvullend, voortgang en vorige/volgende. Neem geen ABC-knoppen over.

## Start en leskeuze

De navigatie voelt als hetzelfde lesblad. `src/paper-theme.css` deelt het
papier, de vezels, de stiftstijl, de uitlijning en het kopbalkpalet met ABC.
Links staan **STEM** en de ingebedde tab **Start** of **← Klas en vak**.
Op deze pagina’s staan geen lesknoppen in de kopbalk. De keuze van klas en vak
staat op één blad en leidt naar een korte lijst met passende leskaarten. Gebruik
dezelfde potloodlijn, lichte kaartvulling en grote lijniconen als op het ABC-bord.
Behoud de radioselectie; de mediumkleuren horen bij activiteiten, niet bij
klassen, vakken of leslinks.

## Activiteiten en nieuwe schermen

Het [activiteitenwerkplan](ACTIVITEITEN-WERKPLAN.md) is de ingang voor bestaande
én toekomstige schermen. **Wissel de inhoud, niet het lesbord.** Kopbalk, terugtab,
papier met vezels en linkermarge blijven; de activiteit staat rechtstreeks op
het blad. Gebruik een wit leesvlak alleen als het helpt om lesinhoud te scheiden.

De activiteiten op het bord zijn instap (`recall`), presentatie
(`presentation`), schriftopdracht (`paper`), lab (`lab`) en exitticket (`exit`).
Een `guided`-kaart voor een afzonderlijk leerlingpad blijft technisch ondersteund
maar hoort niet meer bij de openbare lessen: het ABC-bord is zelf de begeleide
route. Werk van boven naar beneden: een duidelijke kop en grote leerlingtaak,
daarna de context of het beeld, met bediening en lesnavigatie apart onderaan.
Gebruik de projectieruimte en laat taak, bediening en navigatie elkaar niet
verdringen. Gebruik donkere tekst met hoog contrast; geen lichtgrijze tekst.
Gebruik mediumkleuren gericht voor bediening en lijstmarkeringen. Gebruik voor
nadruk in koppen en lopende tekst lettergewicht in dezelfde inktkleur.

- **A1 · Wat weet je nog?** bevat twee open retrievalvragen. Elk krijgt een eigen
  denktimer van 40 seconden. De secondeweergave is de bediening: één klik start
  de timer, nog een klik pauzeert of hervat ze; een klik op de status
  **Denktijd** zet de timer terug op 40 seconden. Er is geen aparte start- of
  resetknop. De denkballon naast de vraag is de antwoordknop: een klik toont of
  verbergt het antwoord en heeft de toegankelijke naam **Toon antwoord** of
  **Verberg antwoord**. Het antwoord blijft verborgen tot die klik; een vroege
  onthulling mag de timer op elk moment overslaan en beëindigt de resterende tijd.
  Een pijl links van de timer brengt terug naar een eerdere opgeloste vraag met
  antwoord en figuur; de pijl rechts in de bedieningsgroep gaat naar de volgende
  vraag. Laat de leerlingvraag en leerkrachtbediening visueel gescheiden.
  Linksonder staan de timer en de vraagnavigatie samen; rechtsonder kan de
  leerkracht op elk moment naar de presentatie schakelen.
- **A2 · Presentatie** opent telkens met **Afspraken**: vier grote iconen,
  elk met korte trefwoorden eronder. Daarna volgen de dia's van de les.
  Stond het lesbord al schermvullend, dan blijft dat zo bij het sluiten van de
  presentatie. Startte de presentatie zelf de schermvullende modus, dan sluit
  ze die ook.
- **B1 · Leerlab** toont per toestand één viewport. Laat alleen de opdracht en
  bediening zien die voor die toestand nodig zijn; ontsluit latere weergaves
  stapsgewijs. Toon de wiskundige voorstelling rechtstreeks op het bord, met
  zichtbare labels, getallen en een tekstuele samenvatting naast de figuur.
  Houd de kop van het lab compact: schrijf het voorschrift in de lege hoek van
  de grafiek en laat de grafiek het beschikbare vlak vullen. Ook keuzes binnen
  het lab zijn krijtschrift rechtstreeks op het papier: geen kader rond elk
  kenmerk, maar een markeerstreek achter het actieve kenmerk, zoals bij de regels
  van het exitticket.
- **B2 · Oefeningen** toont een overzichtelijke lijst. Voeg boekreferenties toe
  als die bekend zijn. Schrijf de kop, het icoon en de opdrachttekst in donkere
  inkt. Groen markeert alleen de nummers. **Sneller klaar?** volgt dezelfde
  handgetekende knopstijl als de lesnavigatie.
- **C1 · Exitticket** toont één handgeschreven vraagkop met vier genummerde,
  klikbare regels rechtstreeks op het papier. Het functievoorschrift staat
  bij de grafiek. Zodra een keuze is aangeklikt, krijgt het juiste antwoord
  een groene markering met een vinkje. Een gekozen fout antwoord krijgt een
  lichtrode markering met een kruis. De grafiek en lijst verschuiven niet.
  De leerkracht geeft de uitleg.
- **C2 · Doelen bereikt?** opent dezelfde doelenmodal als **Doelen**, met het
  doelwit en **Doelen bereikt?** als kop. De kopbalkknop gebruikt **Onze lesdoelen**.

Gebruik mediumlabels alleen wanneer ze de handeling verduidelijken, zoals waar
schriftwerk moet gebeuren. Een optioneel zelfstandig leerpad geeft één opdracht
per scherm en behoudt de opdracht-, hulp- en feedbackteksten die leerlingen nodig
hebben zonder mondelinge uitleg; de openbare lessen gebruiken dit niet meer.

Doelen en Toolbox delen dezelfde kop en sluitknop. Doelen vult het scherm met
een dunne rand van de vervaagde achtergrond rond het papieren leesvlak.
De kop blijft buiten het doelgebied en het bord scrolt niet mee; focus start op
de titel en keert bij sluiten terug naar de knop **Doelen** of **Doelen bereikt?**.
Behoud de bestaande doelteksten en toon precies drie korte doelen in eenvoudige
leerlingtaal en de ik-vorm (**Ik kan ...**): ze zijn op het lesbord in één
oogopslag zichtbaar. Alleen de nummers zijn blauw;
houd de tekst donker en geef de doelen op grotere schermen meer tussenruimte.
Gebruik een observeerbaar werkwoord per doel. Begin met de doelen zelf, tenzij
een noodzakelijke gedeelde voorwaarde
één keer in donkere tekst bij de lijst moet staan. Leerlingen tonen wat ze
kunnen in de concrete opdrachten. Houd de doelen en sluitknop bereikbaar
als een dialoog moet scrollen. Zie [PROEV: verwachtingen expliciet
maken](https://proev.be/5-stappen-van-het-model/hoe-zorg-ik-dat-mijn-leerlingen-exact-weten-wat-ik-van-hen-verwacht/methodiek/algemeen-methodiek-a1)
en [nagaan wat leerlingen kennen en kunnen](https://proev.be/5-stappen-van-het-model/hoe-ga-ik-na-wat-mijn-leerlingen-kennen-en-kunnen).

De Toolbox is voor de leerkracht tijdens projectie, terwijl de leerlingen met
hun boek, papier of rekenmachine werken. Geef directe links naar hulpmiddelen
zoals GeoGebra, Desmos of een lesgebonden correctiesleutel elk een ruime
klikzone op het papier in het compacte venster (maximaal circa 36rem). Een klik
opent de bestemming in een nieuw tabblad, zodat het lesbord open blijft. Behoud de
stifttitel, het icoon en de handgetekende sluitknop; bij veel links scrolt alleen
de inhoud. Gebruik voor
besloten materiaal een bestemming met eigen toegangsbeheer. De naamkiezer heeft
een andere rol en blijft ongewijzigd.

Het presentatiecanvas blijft 16:9 met zijn eigen rood-wit/marineblauwe stijl en
navigatie linksonder. Een nieuw scherm krijgt de controles uit het werkplan
vóór het als af geldt.
