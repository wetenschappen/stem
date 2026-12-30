# STEM · ABC-lesbord en labactiviteiten

Schoolonafhankelijk werkproject om de onderdelen die in Willebroek werkten te
bewaren en verder uit te proberen. STEM is voor de wiskundelessen bedoeld.
Geen kopie van een schoolplanner of heel lespakket. De
leerkracht bedient het lesbord op een computer, de leerlingen werken op papier.
Leerlingen kunnen dezelfde link thuis op een computer openen. Onder 901 × 560
CSS-pixels verschijnt een melding om een computer te gebruiken of het venster te
vergroten.

- [Start: kies klas en vak](https://wetenschappen.github.io/stem/)
- [Leskeuze: alle wiskundelessen](https://wetenschappen.github.io/stem/lessen/)
- [Rechtstreeks naar het ABC-lesbord: eerstegraadsfuncties](https://wetenschappen.github.io/stem/lessen/eerstegraadsfuncties/)
- [Doorverwijzing vanuit Willebroek](https://wetenschappen.github.io/willebroek/stem/)

Kies klas en vak op één scherm en open daarna een les. De wiskundecatalogus
telt **94 lessen**: voor de 86 leerplandoelen uit de twee lokale leerplannen
(versie oktober 2024) is er telkens een eerste les, aangevuld met 8 extra lessen.
De leskeuze toont bij elke les het leerplandoel en voor welke leerlingen het
geldt. Elke les heeft een eigen rechtstreekse bordlink; de volledige lijst staat
in [het LPD-register](docs/LPD-REGISTER.md).

## Wat gaat mee?

| Uit Willebroek | Afspraak in STEM |
| --- | --- |
| [Het klassikale 6DF-bord](https://wetenschappen.github.io/willebroek/6df/) | A Instap, B Verwerken, C Afsluiting op één rustig projectiebord. Vaste kopbalk, denktimer, naamkiezer zonder herhaling, doelen en succescriteria aan begin en eind. De leerkracht bepaalt wanneer de klas doorgaat. |
| Labactiviteiten op het bord | Het leerlab opent met één opdracht en de bediening die daarbij hoort. Andere weergaven, zoals de waardentabel, komen stapsgewijs aan bod. De wiskundeleerlabs onderzoeken `f(x) = ax + b`, het effect van één uitschieter en het beeld van een driehoek bij spiegeling of translatie. Bij vergelijkingen kiezen leerlingen zelf de volgende bewerking. Op de getallenas plaatsen en vergelijken ze getallen. Bij kwadratische functies voorspellen en testen ze wat de coëfficiënt met de parabool doet. Bij stelsels van vergelijkingen voorspellen en testen ze hoe twee rechten snijden of evenwijdig lopen. Bij negatieve getallen en breuken typen ze tussenstappen en krijgt elk antwoord exacte feedback. Bij intervallen en lineaire ongelijkheden lezen en tekenen ze oplossingen met open en gesloten grenzen op de getallenas. Bij hoeken berekenen ze overstaande hoeken, nevenhoeken en de bissectrice uit de figuur. Bij de hyperbool onderzoeken ze beide takken van f(x) = c/x, de pool x = 0 en de symmetrie. Bij het histogram groeperen ze metingen in klassen en lezen ze aantallen af. Bij draaien en puntspiegeling voorspellen ze wat gelijk blijft en verplaatsen ze punt A op het rooster. De volledige wiskundecatalogus gebruikt daarnaast de labtypes `arithmetic`, `algebra`, `logic`, `sets`, `geometry`, `vector`, `data`, `trigonometry` en `graph`. De lessen over omgekeerd evenredig verband gebruiken het generieke `inverse-proportion`-lab. |
| Optionele leerpaden | Eén opdracht per scherm, een korte begripscheck met uitleg bij de gekozen misvatting, en gelegenheid om te pauzeren en te hervatten. De gedeelde renderer blijft beschikbaar voor lokale testlessen; de openbare lessen gebruiken ze niet meer omdat het ABC-bord zelf de begeleide route is. |
| Presentatiemodal | Rechtstreeks openen vanaf een rode kaart. Rood-wit/marineblauw canvas, schaalbaar 16:9 en dezelfde stapsgewijze opbouw. Spatie/→ onthult of gaat verder, ← neemt een stap terug, Escape of × sluit. `S` onthult oefenantwoorden op oefenslides; dit is klasbediening, geen beveiliging. |

Wat niet meegaat: de oude vak-/klasplanner, schoolbranding, echte klassen en
klaslinks, opgeslagen voortgang, oude lessen en toets- of uitgeversmateriaal.
De verborgen naamkiezer opent met **N** en bevat alleen fictieve voornamen
(`src/data/demo-roster.js`). Het demowachtwoord is een schermdrempel, geen
bescherming van gegevens in de publieke build.
Voortgang van een optioneel leerpad blijft in de browser onder een
afzonderlijke `stem:`-sleutel. Die balk telt doorlopen stappen en is geen cijfer.
Er is geen account, backend of koppeling tussen leerlingvoortgang en het
projectiebord. Publiek gebouwde lesdata is niet geschikt voor vertrouwelijke
antwoorden of toetsen.

## Lokaal ontwikkelen

Node 22+ en npm. Werk in deze repo, niet in de oude Willebroek-repo.

```sh
npm ci
npm run dev         # http://localhost:5173/stem/
npm run verify      # lesdata, build, routes en gedrag in Chrome
```

Voor de browsercontroles is Chrome nodig. Stel zo nodig `CHROME_PATH` in.
Met `npm run check` controleer je de lesgegevens en voortgang zonder browser.
`npm run build` en daarna `npm run smoke` controleren de gebouwde pagina’s en
hun JS- en CSS-bestanden. `npm run test:browser` maakt zelf een verse build.

GitHub Actions controleert ook de lesroute in Chrome vóór publicatie van `main`
op `/stem/`. De oude URL bevat alleen
een doorverwijzing: als Willebroek later verdwijnt, blijft `/stem/` werken.
Zie [`docs/ONTWERP.md`](docs/ONTWERP.md) voor de opzet en
[`docs/DESIGN.md`](docs/DESIGN.md) voor de ontwerpafspraken.
De [leerkrachtnotities](docs/WISKUNDE-LEERKRACHT.md) en de notities in
[`docs/lessen/`](docs/lessen/) bevatten de uitwerkingen en
exitticketuitleg bij de wiskundelessen. De uitgevoerde inhoudelijke review
staat in [`docs/LESREVIEWS.md`](docs/LESREVIEWS.md).
