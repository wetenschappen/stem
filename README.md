# STEM · ABC-lesbord en labactiviteiten

Schoolonafhankelijk werkproject om de onderdelen die in Willebroek werkten te
bewaren en verder uit te proberen. STEM wordt in de eerste plaats voor wiskunde
gebruikt; de fysicailes over druk en volume blijft als compacte demo. Geen
kopie van een schoolplanner of heel lespakket.

- [Start: kies klas en vak](https://wetenschappen.github.io/stem/)
- [Rechtstreeks naar het ABC-lesbord: druk en volume](https://wetenschappen.github.io/stem/lessen/druk-en-volume/)
- [Rechtstreeks naar het ABC-lesbord: eerstegraadsfuncties](https://wetenschappen.github.io/stem/lessen/eerstegraadsfuncties/)
- [Doorverwijzing vanuit Willebroek](https://wetenschappen.github.io/willebroek/stem/)

Kies klas en vak op één scherm en open daarna een les. Er zijn lessen voor
**Demoklas · Fysica** (de demo **Druk en volume**) en **Demoklas · Wiskunde**
(**Eerstegraadsfuncties**, 3e jaar, met een lab over `f(x) = ax + b`). De
rechtstreekse bordlink slaat de keuze over.

## Wat gaat mee?

| Uit Willebroek | Afspraak in STEM |
| --- | --- |
| [Het klassikale 6DF-bord](https://wetenschappen.github.io/willebroek/6df/) | A Instap, B Verwerken, C Afsluiting op één rustig projectiebord. Vaste kopbalk, denktimer, naamkiezer zonder herhaling, doelen en succescriteria aan begin en eind. De leerkracht bepaalt wanneer de klas doorgaat. |
| Labactiviteiten op het bord | Het leerlab opent met één opdracht en de bediening die daarbij hoort. Andere weergaven, zoals de waardentabel, komen stapsgewijs aan bod. De wiskundeles onderzoekt `f(x) = ax + b`; de Boyle-demo onderzoekt een omgekeerd evenredig verband. |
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
[`docs/DESIGN.md`](docs/DESIGN.md) voor de nieuwe ontwerpafspraken.
