# Bordproef · Druk en volume

> **Historische momentopname.** Dit verslag hoort bij ronde 3 van de bordproef. De actuele ontwerpafspraken en lessen staan in [DESIGN.md](../DESIGN.md) en [WISKUNDE-VERVOLG.md](../WISKUNDE-VERVOLG.md).

Deze historische proef begint op de inmiddels verwijderde route
`/stem/lessen/druk-en-volume/`. De actuele wiskundeles is bereikbaar via
`/stem/lessen/eerstegraadsfuncties/`. Vergelijk het overzicht en open
**Wat weet je nog?** en **Beantwoord het exitticket**. Beoordeel op de klasbeamer of vanaf de achterste rij de gegeven
voorwaarde, de hoofdvraag en het onthulde antwoord leesbaar zijn met de
gordijnen open.

## Ronde 3 · Wat ziet een leerling vanaf de achterste rij?

Open de [instap op 1920 × 1080](ronde-3/instap-dicht-1920.webp). Geef de
klas eerst enkele seconden zonder mondelinge aanwijzingen. Kunnen leerlingen
aanwijzen wat er verandert, wat gelijk blijft en welke vraag ze moeten
beantwoorden? Toon pas daarna het antwoord. Probeer bij de schriftopdracht of
iedereen zonder extra uitleg de eerste stap vindt.

| Scherm | Projectie | Telefoon |
| --- | --- | --- |
| Lesbord | [Alle zes kaarten](ronde-3/01-ABC-overzicht-1449.webp) · [rechterhoek van de middelste kaart, vóór en na](ronde-3/kader.png) | |
| Doelen | [Drie doelen](../activiteiten/na/W3-doelen-1280.png) | [Doelen](../activiteiten/na/W3-doelen-390.png) |
| Instap | [Vraag](ronde-3/instap-dicht-1920.webp) · [antwoord](ronde-3/instap-open-1280.webp) | [Vraag](ronde-3/instap-dicht-390.webp) |
| Verwerken | [Schrift](../activiteiten/na/W2-schrift-1280.png) · [lab](../activiteiten/na/W2-lab-1280.png) | [Schrift](../activiteiten/na/W2-schrift-390.png) · [lab](../activiteiten/na/W2-lab-390.png) |
| Exitticket | [Vraag](ronde-3/exit-dicht-1280.webp) · [antwoord](ronde-3/exit-open-1280.webp) | [Vraag](ronde-3/exit-dicht-390.webp) |
| Toolbox | [Hulpmiddelen](../activiteiten/na/W3-toolbox-1280.png) · [berekening](../activiteiten/na/W3-correctie-1280.png) | [Hulpmiddelen](../activiteiten/na/W3-toolbox-390.png) · [berekening](../activiteiten/na/W3-correctie-390.png) |

De uitvergroting toont links de oude rechterbovenhoek van **Teken de twee
toestanden**, rechts de nieuwe. Beide opnamen zijn op 1449 px breed gemaakt.
De browsertest leest de pixels bij de twee rechterhoeken van elk kader.
Op de vorige versie viel de onderbreking in de middelste kolom daarmee te
reproduceren. Buiten de kaders zijn de twee opnamen pixelgelijk. De vergelijking
is lokaal gemaakt; een klasproef staat nog open.

Voor **Doelen** is gecontroleerd of de drie zinnen samen zichtbaar blijven.
Dat lukte ook bij 320 × 410, 640 × 360, 960 × 540 en 1280 × 640. Bij zeer
sterke vergroting (160 × 205 beschikbare pixels) kan de lezer nog bij de hele
tekst en blijft de sluitknop staan. Voor **Toolbox** past de open berekening
op 1280 × 720 en 1920 × 1080; op een korte telefoon kan het binnenste deel
van de Toolbox scrollen.

## Ronde 2 · Van kaart naar opdracht

De fase staat op de donkere kopbalk: **← ABC-overzicht** brengt je terug;
**B Verwerken** ernaast geeft aan waar je bent. Op het overzicht zelf blijft
**Lesbord** staan, met op brede schermen dezelfde kaderhoogte en letterstijl
(16 px halfvet) als **Doelen**, **Toolbox** en **Schermvullend**. Het werkvlak
is voor de vraag, opdracht en bediening.

| Klassikaal scherm | Projectie · 1280 × 720 | Mobiel · 390 × 844 |
| --- | --- | --- |
| Overzicht met open kaartcontouren | [Overzicht](ronde-2/01-ABC-overzicht-1280.webp) | [Overzicht](ronde-2/01-ABC-overzicht-390.webp) |
| Tekenen in het schrift | [Schriftopdracht](ronde-2/W2-schrift-1280.webp) | [Schriftopdracht](ronde-2/W2-schrift-390.webp) |
| Overgang naar zelfstandig werken | [Leerlinglink](ronde-2/W2-leerlinglink-1280.webp) | [Leerlinglink](ronde-2/W2-leerlinglink-390.webp) |
| Exitticket | [Vraag](ronde-2/exit-dicht-1280.webp) · [antwoord](ronde-2/exit-open-1280.webp) | [Vraag](ronde-2/exit-dicht-390.webp) · [antwoord](ronde-2/exit-open-390.webp) |

De kaarten houden het papier open: een open rechthoekig kader van rechte
lijnen waarvan de boven- en onderlijn exact samenvallen met de uiteinden van de
10 px-mediumstrook links. Er is geen witte vulling of afgesneden hoek. De
donkere lijn haalt op het papier ruim 3:1 contrast (gemiddeld ongeveer 4:1).
Op 1280 px ging de schriftinstructie van 21 px normaal naar 26 px halfvet en
de zichtbare leerlinglink van 16 px normaal naar 24 px halfvet (afgerond).
De concrete opdracht gebruikt 35 px; de oude kop gebruikte 54 px.
De fase is gecontroleerd bij 320–1280 px, ook aan weerszijden van de
omslagpunten. Op 481–760 px staat ze [onder de vaknaam](ronde-2/schrift-641.webp)
en blijft de balk 62 px hoog. Naast de terugtab blijven er precies drie lesknoppen.

`check`, `build`, `smoke` en beide browsertests slaagden. Vergeleken met ronde
1 zijn start, leskeuze en het startscherm van het zelfstandige leerpad op 390
en 1280 px pixelgelijk. De afbeeldingen zijn browseropnamen; de leesbaarheid
van de nieuwe contour en opdrachtregels op de klasbeamer is nog niet getest.

## Ronde 1 · Vóór en na

De nulmeting is gemaakt op `ef08115`. Beide reeksen gebruiken dezelfde
viewport: 1280 × 720 of 390 × 844. De ticketbeelden tonen de volledige
scrollbare pagina; open een beeld op ware grootte voor de tekst.

| Scherm | 1280 px | 390 px |
| --- | --- | --- |
| ABC-overzicht | [vóór](voor/01-ABC-overzicht-1280.webp) · [na](na/01-ABC-overzicht-1280.webp) | [vóór](voor/01-ABC-overzicht-390.webp) · [na](na/01-ABC-overzicht-390.webp) |
| Instap | [vóór](voor/instap-dicht-1280.webp) · [na](na/instap-dicht-1280.webp) | [vóór](voor/instap-dicht-390.webp) · [na](na/instap-dicht-390.webp) |
| Instap met antwoord | [vóór](voor/instap-open-1280.webp) · [na](na/instap-open-1280.webp) | [vóór](voor/instap-open-390.webp) · [na](na/instap-open-390.webp) |
| Exitticket | [vóór](voor/exit-dicht-1280.webp) · [na](na/exit-dicht-1280.webp) | [vóór](voor/exit-dicht-390.webp) · [na](na/exit-dicht-390.webp) |
| Exitticket met antwoord | [vóór](voor/exit-open-1280.webp) · [na](na/exit-open-1280.webp) | [vóór](voor/exit-open-390.webp) · [na](na/exit-open-390.webp) |

## Welk papier werkt in de klas?

Projecteer dezelfde instapvraag met [het huidige papier](na/instap-dicht-1280.webp)
en met [lichter papier en zachtere vezels](na/instap-lichter-1280.webp).
Alleen voor de tweede opname is over de papiertextuur een laag gebroken wit
(`rgb(252 253 247 / 45%)`) gelegd. Tekst en bediening zijn identiek; de
website gebruikt voorlopig het huidige papier.

## Controles

De nulmeting en proef doorliepen `npm run check` (6 tests), `npm run build`,
`npm run smoke` (4 routes onder `/stem/`) en `npm run test:browser`
(publieke les en lokale varianten) in Chrome op Windows. Start en leskeuze
zijn op 390 en 1280 px pixelgelijk aan de nulmeting.

Na de technische stabilisatie bundelt `npm run verify` de volledige controle:
69 eenheidstests (inclusief lesregister, lescontracten en een fictieve tweede
les), een verse build, de smokecontrole, vijf benoemde browserscenario's,
de lokale varianten en de lesroutecontrole. De opnamen zijn opnieuw met de
nulmeting vergeleken. Van de 43 nulmetingsbeelden die nog bij de huidige site
horen, zijn er 22 pixelgelijk. De verschillen komen door de nieuwe vakkenkeuze
op de startpagina en doordat de leerpadkaart op het toenmalige Boyle-bord
vervangen is door de labkaart; die wijziging is ook zichtbaar achter de doelen- en
toolboxdialoog. De 16 verdwenen nulmetingsbeelden horen bij het verwijderde
leerpad. De nieuwe opnamen van de wiskundeles en de labactiviteit staan in
[de activiteitenoplevering](../activiteiten/README.md).

Op beide tickets zijn de verborgen en getoonde antwoorden getest van
320 × 410 tot 1920 × 1080; bij 390 px ook de antwoorduitleg bij 200% zoom.
Verder zijn de timer, toetsenbordfocus, de koppeling van de vraag aan de
voorwaarde en de terugweg gecontroleerd. De wiskundeles doorloopt dezelfde
controle met haar eigen instap, presentatie, waardentabel, lab, exitticket en
doelen. De vroegere minimumbreedte van de pagina gaf op 320 px met klassieke
scrollbar 15 px extra documentbreedte. Bij de technische stabilisatie is die
minimumbreedte verwijderd. Controleer zowel het document als de bediening
binnen de beschikbare 305 px.

Dit is een lokale proef. De leesbaarheid op de klasbeamer is nog niet beoordeeld.
