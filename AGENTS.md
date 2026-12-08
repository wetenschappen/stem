# STEM — werkafspraken

Lees [`docs/ONTWERP.md`](docs/ONTWERP.md) vóór wijzigingen aan lesinhoud of de
leerlingflow. ABC stuurt de klas, het leerpad stuurt één individuele opdracht
per scherm en de presentatiemodal blijft de plek voor klassikale uitleg.
Volg [`docs/DESIGN.md`](docs/DESIGN.md), niet de oude Willebroek-regels.
Het goedgekeurde ABC-overzicht staat vast. Voeg geen schoolgegevens, klaslijsten of
niet-publiek lesmateriaal toe. Bewaar voortgang uitsluitend in de browser en
gebruik voor elke route een eigen sleutel binnen `stem:`.

Controleer `npm run check`, vervolgens `npm run build` en `npm run smoke`.
Test gedrag en smalle schermen met `npm run test:browser` als je de flow aanpast.
GitHub Pages gebruikt `/stem/`, los van de doorverwijzing in Willebroek.
