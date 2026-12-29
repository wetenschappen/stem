# STEM — werkafspraken

Verdeel onafhankelijke werkpakketten waar mogelijk over subagents. De hoofdagent
bewaakt de samenhang, beoordeelt het resultaat en verzorgt de eindcontrole.

Hervat de wiskundereeks via [`docs/WISKUNDE-VERVOLG.md`](docs/WISKUNDE-VERVOLG.md).
Maak eerst de Nando-bouwstenen dekkend; werk daarna per LPD een volledige les
uit. Pas op iedere wiskundeles de
[inhoudelijke acceptatie](docs/ACTIVITEITEN-WERKPLAN.md#inhoudelijke-acceptatie-van-een-wiskundeles)
toe vóór ze naar de leerkracht gaat.
STEM is uitsluitend voor wiskunde bedoeld. De fysica-specifieke onderdelen
(o.a. de Boyle-demo en de gasvergelijking) worden in een latere opruimronde
verwijderd; behoud de generieke wiskundebouwstenen, waaronder
`inverse-proportion` voor Nando 2 M9.

Lees [`docs/ONTWERP.md`](docs/ONTWERP.md) vóór wijzigingen aan lesinhoud of de
leerlingflow. ABC stuurt de klas, het leerpad stuurt één individuele opdracht
per scherm en de presentatiemodal blijft de plek voor klassikale uitleg.
Volg [`docs/DESIGN.md`](docs/DESIGN.md), niet de oude Willebroek-regels.
Het goedgekeurde ABC-overzicht, de kopbalk, start en leskeuze staan vast.
STEM is voor gebruik door de leerkracht op desktop en beamer; leerlingen
werken in de les op papier. De lesinterface vraagt minimaal 901 × 560 CSS-pixels.
Kleinere vensters tonen een melding. Voeg geen mobiele lesopmaak toe.
Ga voor bestaande activiteiten én nieuwe schermen eerst naar het
[activiteitenwerkplan](docs/ACTIVITEITEN-WERKPLAN.md): inventaris, werkpakketten,
acceptatiechecks en de volgorde voor wijzigingen.
Gebruik voor een nieuw leerlab **B · Leerlab** in *Eerstegraadsfuncties* als
referentie voor de opdrachten, de bediening en de controles op desktop.
Voeg geen schoolgegevens, klaslijsten of niet-publiek lesmateriaal toe. Bewaar
voortgang uitsluitend in de browser en gebruik voor elke route een eigen
sleutel binnen `stem:`.

Controleer `npm run check`, vervolgens `npm run build` en `npm run smoke`.
Test gedrag op desktop en projectie met `npm run test:browser` als je de flow
aanpast. Voor kleinere vensters controleert de routetest alleen de melding.
GitHub Pages gebruikt `/stem/`, los van de doorverwijzing in Willebroek.
