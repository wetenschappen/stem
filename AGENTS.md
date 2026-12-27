# STEM — werkafspraken

Verdeel onafhankelijke werkpakketten waar mogelijk over subagents. De hoofdagent
bewaakt de samenhang, beoordeelt het resultaat en verzorgt de eindcontrole.

Lees [`docs/ONTWERP.md`](docs/ONTWERP.md) vóór wijzigingen aan lesinhoud of de
leerlingflow. ABC stuurt de klas, het leerpad stuurt één individuele opdracht
per scherm en de presentatiemodal blijft de plek voor klassikale uitleg.
Volg [`docs/DESIGN.md`](docs/DESIGN.md), niet de oude Willebroek-regels.
Het goedgekeurde ABC-overzicht, de kopbalk, start en leskeuze staan vast.
Ga voor bestaande activiteiten én nieuwe schermen eerst naar het
[activiteitenwerkplan](docs/ACTIVITEITEN-WERKPLAN.md): inventaris, werkpakketten,
acceptatiechecks en de volgorde voor wijzigingen.
Gebruik voor een nieuw leerlab **B · Leerlab** in *Eerstegraadsfuncties* als
referentie voor de opdrachten, de bediening en de controles op kleine schermen.
Voeg geen schoolgegevens, klaslijsten of niet-publiek lesmateriaal toe. Bewaar
voortgang uitsluitend in de browser en gebruik voor elke route een eigen
sleutel binnen `stem:`.

Controleer `npm run check`, vervolgens `npm run build` en `npm run smoke`.
Test gedrag en smalle schermen met `npm run test:browser` als je de flow aanpast.
GitHub Pages gebruikt `/stem/`, los van de doorverwijzing in Willebroek.
