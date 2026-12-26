# STEM: ontwerpafspraken vanaf het goedgekeurde lesbord

Deze afspraken vervangen de eerdere ontwerpregels voor STEM. Een oplossing uit
Willebroek is geen standaard meer. Het goede voorbeeld is het ABC-overzicht
zoals goedgekeurd bij `4e7fc86`; dat blijft staan. Nieuwe onderdelen krijgen pas
vaste afspraken nadat we ze gezien en bijgestuurd hebben.

De [derde bordproef](bordproef/README.md) richt zich op de ABC-kaartkaders,
vier geopende activiteiten, doelen en lesgebonden Toolbox.

## Wat telt

- **Rust en oriëntatie.** Leerlingen moeten in één oogopslag zien waar ze zijn,
  wat ze moeten doen en wat daarna komt. Dat is belangrijker dan aankleding of
  alle mogelijkheden tegelijk tonen. Ontwerp vanuit de leerling die moeite
  heeft met lezen, filteren of plannen, niet vanuit de vlotste gebruiker.
- **Groeperen met uitlijning en ruimte.** Eerst ruimte en volgorde; voeg pas een
  lijn, kader of extra label toe als het een concreet probleem oplost. Vermijd
  dubbele labels. Gebruik tekst voor betekenis, niet kleur alleen.
- **Leesbare bediening.** Zet duidelijke tekst naast acties die uitleg nodig
  hebben, met zichtbaar toetsenbordfocus. Schermen met lesinhoud moeten ook
  op klein formaat scanbaar blijven. Controleer projectie in de klas; een
  browsercontrole op een groot viewport garandeert geen beamercontrast.

## Vast: het ABC-overzicht

Drie fasen op een rustig lesblad: naast elkaar op brede schermen en onder
elkaar op mobiel. Zachtgroen papier met fijne vezels, geen raster. De lesvraag,
A/B/C en de richttijd krijgen de stiftstijl; de lestekst blijft strak gezet.
De richttijd eindigt aan de rechterrand van de kaarten. Witruimte vervangt
scheidingsstrepen; kaartlabels vervangen de legenda. Elke kaart heeft
links een strook van 10 px: blauw digitaal, rood presentatie, groen papier.
De kaarten blijven ongevuld. De mediumstrook vormt de linkerrand. Drie rechte
lijnen van 2 px sluiten zonder kieren op elkaar en op de strook aan. Het
krijtpatroon ontstaat door kleine kleurverschillen binnen de lijn. Indeling,
labels, kleuren en richttijden blijven staan. De referentie voor bord, kopbalk
en navigatie samen is `88e6412`.

Gebruik één herkenbaar lijnicoon per kaarttype, vastgelegd in
`src/abc/AbcBoard.vue`: denkballon voor **Wat weet je nog?**, projectiescherm voor
presentatie, schrift met potlood voor boek- of schriftwerk, monitor voor het
leerpad (geen gsm), ticket voor het exitticket en doelwit voor de doelen.
**Wat weet je nog?** is de vaste instapkaart; op het bord staat de concrete
vraag, bijvoorbeeld **Wat verwacht je voor de druk?** Dezelfde denkballon
staat naast de situatieschets.

## Vast: de kopbalk

Een vaste donker schoolbordgroene strook begrenst het lichte lesblad. De vaknaam
in stiftstijl en het Phosphor-planeeticoon vormen een zelfstandig vakblok. De
kopbalk blijft compact door minder verticale witruimte, niet door kleinere tekst.
De zachtgroene papiertab staat helemaal binnen de kopbalk, met donkergroen
boven en onder. Op brede schermen heeft ze dezelfde hoogte en letterstijl als
de drie lesknoppen rechts; alleen de tab heeft de zachte vulling en afgesneden
bovenhoek. Op het overzicht toont ze **Lesbord**; in een activiteit is
ze de terugknop **← ABC-overzicht**. De huidige fase staat als lichte tekst op
de donkere balk, bijvoorbeeld **B Verwerken**. Alleen de papiertab is
aanklikbaar. Op brede schermen staat de fase naast de tab; op tussenmaten
past ze onder de vaknaam binnen dezelfde balkhoogte. Op de telefoon staan
terugweg en fase samen op de bestaande tweede regel. Rechts staan alleen
**Doelen**, **Toolbox** en **Schermvullend**. Geen verticale
scheiders, klaslijst of voorbereidende bediening naast de lesacties.
De naamkiezer is een aparte sneltoets, geen primaire knop. De presentatie
neemt het scherm over. Het zelfstandige leerpad gebruikt dezelfde donkere
kopbalkstijl en papierbasis, maar houdt zijn eigen bediening voor pauzeren,
schermvullend, voortgang en vorige/volgende. Neem geen ABC-knoppen over. Kopbalk,
start, leskeuze, leerpad en presentatie blijven in ronde 3 ongewijzigd.

## Start en leskeuze

De navigatie voelt als hetzelfde lesblad. `src/paper-theme.css` deelt het
papier, de vezels, de stiftstijl, de uitlijning en het kopbalkpalet met ABC.
Links staan **STEM** en de ingebedde tab **Start** of **← Klas en vak**.
Op deze pagina’s staan geen lesknoppen in de kopbalk. De leerling kiest klas en
vak op één blad en ziet daarna een korte lijst met passende leskaarten. Witte
kaarten, neutrale randen en vertrouwde iconen; geen mediumkleuren voor klassen,
vakken of leslinks. Op mobiel staan de keuzes onder elkaar. Het ABC-bord zelf
behoudt zijn uiterlijk en bediening.

## Activiteiten en nieuwe schermen

Het [activiteitenwerkplan](ACTIVITEITEN-WERKPLAN.md) is de ingang voor bestaande
én toekomstige schermen. **Wissel de inhoud, niet het lesbord.** Kopbalk, terugtab,
papier met vezels en linkermarge blijven; de activiteit staat rechtstreeks op
het blad. Gebruik een wit leesvlak alleen als het helpt, bijvoorbeeld voor
antwoordkeuzes of onthulde feedback.

De vier geopende activiteiten zijn instap (`recall`), schriftopdracht (`paper`),
leerlinglink (`guided`) en exitticket (`exit`). Geef elk een duidelijke hiërarchie:
maak de hoofdvraag of opdracht groot en gebruik mediumaccent, formaat en vorm om
werksoort en handeling herkenbaar te maken. Gebruik de beschikbare projectieruimte;
prop de taak niet samen met bediening of navigatie. Houd leerkrachtbediening zoals
timer en antwoordonthulling visueel apart van de leerlingtaak; lesnavigatie blijft
in haar eigen bedieningsplek. Bij de instap vergelijkt de leerling gas vóór en na
en voorspelt eerst; het antwoord staat bij openen niet in beeld en verschijnt
alleen na de bestaande expliciete onthulling.

Gebruik mediumlabels alleen wanneer ze de handeling verduidelijken, zoals waar
schriftwerk moet gebeuren. Afspraken over denktijd of stemmen die de leerkracht
mondeling geeft, hoeven niet nog eens op het bord. Laat antwoordkeuzes wel
genummerd. Het zelfstandige leerpad geeft één opdracht per scherm en behoudt de
opdracht-, hulp- en feedbackteksten die leerlingen nodig hebben zonder mondelinge
uitleg; het leerpad zelf blijft buiten proefronde 3.

Doelen en Toolbox delen dezelfde kop en sluitknop. Doelen vult het scherm met
een dunne rand van de vervaagde achtergrond rond het papieren leesvlak.
De kop blijft buiten het doelgebied en het bord
scrolt niet mee; focus start op de titel en keert bij sluiten terug naar de
Doelen-knop of Terugblikkaart. Toon precies drie korte doelen in eenvoudige
leerlingtaal en de ik-vorm (**Ik kan ...**): ze zijn in één oogopslag zichtbaar,
zonder te scrollen op 320×410 en 640×360. Gebruik een observeerbaar werkwoord
per doel. Noem gedeelde voorwaarden één keer. Leerlingen tonen wat ze kunnen in
de concrete opdrachten. Bij extreme vergroting mag de tekst schuiven zodat alle
doelen en de sluitknop bereikbaar blijven. Zie [PROEV: verwachtingen expliciet
maken](https://proev.be/5-stappen-van-het-model/hoe-zorg-ik-dat-mijn-leerlingen-exact-weten-wat-ik-van-hen-verwacht/methodiek/algemeen-methodiek-a1)
en [nagaan wat leerlingen kennen en kunnen](https://proev.be/5-stappen-van-het-model/hoe-ga-ik-na-wat-mijn-leerlingen-kennen-en-kunnen).

De Toolbox behoudt zijn gecentreerde compacte papiervenster (maximaal circa
36rem), stifttitel, icoon, korte markerstreep en handgetekende ghost-sluitknop.
De sluitknop en uitklaprijen zijn minstens 54px hoog; hun
tekst is 20–24px. De vaste kop blijft bereikbaar terwijl alleen de inhoud
verticaal scrolt; het bord beweegt niet mee. De inhoud hoort bij de eigen les:
tekenhulp bij de cilinders, een grafiek in GeoGebra en een uitgewerkt voorbeeld.
Begin met drie ingeklapte witte rijen en laat één hulpmiddel tegelijk zien.
De tekst blijft ruim gezet en MathML leesbaar. De
naamkiezer heeft een andere rol en blijft ongewijzigd.

Het presentatiecanvas blijft 16:9 met zijn eigen rood-wit/marineblauwe stijl en
navigatie linksonder. Een nieuw scherm krijgt de controles uit het werkplan
vóór het als af geldt.
