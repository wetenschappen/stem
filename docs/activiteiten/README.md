# Lokale oplevering W2–W6

De [ticketproef](../proef-w0-w1/README.md) is goedgekeurd. W2–W4 en de leerpad- en dialoogvarianten van W6 staan klaar voor beoordeling. In de beeldtabellen staan de PNG’s op 390 × 844 en 1280 × 720. De vóór-beelden zijn vastgelegd met de goedgekeurde ticketversie. Een streepje geeft aan dat die extra toestand alleen bij de oplevering is vastgelegd.

## W2 · Schriftopdracht, leerlinglink en terugblik

De schriftopdracht en leerlinglink gebruiken de faseletter en leesbreedte van het ticket. De genummerde schriftinstructies krijgen een groene mediumstrook. De leerlinglink krijgt een blauwe strook, een primaire openknop, een kopieerknop en een selecteerbaar adres. De kaart **Terug naar de doelen** opent rechtstreeks het doelenvenster uit de kopbalk.

Vanuit de les zijn alle drie de kaarten en hun vervolgactie doorlopen. De linkbestemming, de naar het klembord gekopieerde URL en de handmatige terugval bij een geweigerd klembord zijn gecontroleerd. Ook vanuit het exitticket opent dezelfde dialoog; sluiten brengt de focus terug naar de doelenkaart op het bord.

Bestanden · `src/abc/AbcBoard.vue`, `src/abc/board.css`.

| Scherm | Mobiel vóór | Mobiel na | Desktop vóór | Desktop na |
| --- | --- | --- | --- | --- |
| schrift | [voor](voor/W2-schrift-390.png) | [na](na/W2-schrift-390.png) | [voor](voor/W2-schrift-1280.png) | [na](na/W2-schrift-1280.png) |
| leerlinglink | [voor](voor/W2-leerlinglink-390.png) | [na](na/W2-leerlinglink-390.png) | [voor](voor/W2-leerlinglink-1280.png) | [na](na/W2-leerlinglink-1280.png) |

## W3 · Doelen, Toolbox en naamkiezer

De drie dialogen delen uitlijning, bediening en achtergrond. De doelen staan als tekstgroepen op het leesvlak. De correctie opent in de Toolbox en heeft een eigen samenvattingsknop.

Tab, Enter, N en Escape doorlopen de dialooglagen. Na de naamkiezer keert de focus terug naar de doelen en daarna naar de oproepknop. De suite controleert GeoGebra als linkbestemming, de uitgeklapte correctie met MathML, de vergrendelde naamkiezer, een fout wachtwoord en opeenvolgende trekkingen. De lokale fixture controleert de lege Toolbox, de lege namenlijst en typen in een tekstveld.

Bestanden · `src/abc/AbcBoard.vue`, `src/abc/board.css`, `src/abc/LessonGoals.vue`, `src/abc/BoardToolbox.vue`, `src/teacher/NamePicker.vue`, `src/teacher/dialog.css`.

| Scherm | Mobiel vóór | Mobiel na | Desktop vóór | Desktop na |
| --- | --- | --- | --- | --- |
| doelen | [voor](voor/W3-doelen-390.png) | [na](na/W3-doelen-390.png) | [voor](voor/W3-doelen-1280.png) | [na](na/W3-doelen-1280.png) |
| toolbox | [voor](voor/W3-toolbox-390.png) | [na](na/W3-toolbox-390.png) | [voor](voor/W3-toolbox-1280.png) | [na](na/W3-toolbox-1280.png) |
| correctie | — | [na](na/W3-correctie-390.png) | — | [na](na/W3-correctie-1280.png) |
| naamkiezer | [voor](voor/W3-naamkiezer-390.png) | [na](na/W3-naamkiezer-390.png) | [voor](voor/W3-naamkiezer-1280.png) | [na](na/W3-naamkiezer-1280.png) |

## W4 · Zelfstandig leerlingpad

Na de review: een compacte donkere kopbalk met eigen leerlingbediening. Na de eerste fout blijft de gekozen misvatting met één vervolginstructie zichtbaar; de hulpvraag verschijnt pas zodra die route beschikbaar is. De schriftopdracht heeft alleen het mediumlabel **Schrift**, zonder herhaling als bronregel.

De leerling ziet per stap één wit leesvlak, met een blauwe strook voor digitaal werk en een groene voor het schrift. De voortgang staat buiten dat leesvlak. Op een kort scherm kunnen ook kop en voet meescrollen. Bij het wissen van voortgang krijgt Annuleren de toetsenbordfocus.

Getest zijn start, model met MathML, fout antwoord met misvattingsfeedback, juiste herkansing, vorige stap, schriftwerk, open en gesloten hulp, afronden, pauze, herladen, hervatten, reset annuleren en bevestigen. Chrome is naar fullscreen en terug geschakeld. Met geweigerde fullscreen en opslag kon de leerling doorwerken. Nadat de opslag weer beschikbaar kwam, werd de eerder bewaarde voortgang uit `stem:leerpad:boyle-demo-v1` hersteld.

Bestanden · `src/guided/GuidedPath.vue`.

| Scherm | Mobiel vóór | Mobiel na | Desktop vóór | Desktop na |
| --- | --- | --- | --- | --- |
| start | — | [na](na/W4-start-390.png) | — | [na](na/W4-start-1280.png) |
| model | [voor](voor/W4-model-390.png) | [na](na/W4-model-390.png) | [voor](voor/W4-model-1280.png) | [na](na/W4-model-1280.png) |
| begrip | — | [na](na/W4-begrip-390.png) | — | [na](na/W4-begrip-1280.png) |
| schrift | [voor](voor/W4-schrift-390.png) | [na](na/W4-schrift-390.png) | [voor](voor/W4-schrift-1280.png) | [na](na/W4-schrift-1280.png) |
| schrift-hulp | — | [na](na/W4-schrift-hulp-390.png) | — | [na](na/W4-schrift-hulp-1280.png) |
| afronding | [voor](voor/W4-afronding-390.png) | [na](na/W4-afronding-390.png) | [voor](voor/W4-afronding-1280.png) | [na](na/W4-afronding-1280.png) |

## W5 · Klassikale presentatie

Ingetrokken. De modal, de dia’s en de grafiekcomponent zijn hersteld naar `38cb42b`, de versie vóór beide ontwerprondes. De bestaande Boyle-browsertest blijft de oorspronkelijke bediening controleren.

## W6 · Voorbereide varianten

De fixtures staan in `scripts/fixtures/`. De lokale Vite-ontwikkelserver laadt ze voor `scripts/variants.browser.mjs`. De productiebuild bevat de vier bestaande HTML-ingangen. De controle gebruikt synthetische gegevens en een eigen `stem:fixture:`-sleutel.

| Leerpadvariant | Lokaal gecontroleerd gedrag |
| --- | --- |
| Diagnostische quiz | Eerste foute keuze leidt naar opfrissing. Vraag, opties en feedback bevatten MathML. |
| Hulp na twee fouten | De leerling kan de hulp pas bevestigen na het deelgesprek aan te vinken. De afronding vermeldt de hulp. |
| Schriftwerk met deelvinkjes | De eerste deelbevestiging houdt de vervolgknop uitgeschakeld. Na beide vinkjes volgt de afronding. |
| Ingevuld activity-slot en wide | Het testmodel staat bij de opdracht in het brede leesvlak. |
| Strategie, opmerking en link | De test leest de strategie en de opmerking en controleert het nieuwe tabblad van de link. |
| Lange formule en hulp | Op 320 px scrolt de lange displayformule binnen het leesvlak. Openklappen van de aanwijzing toont de formule met MathML. |

De 23 aanvullende diapresentatielayouts blijven ongewijzigd en vallen buiten deze oplevering. De gedeelde testbediening staat in `scripts/demo.browser.mjs`, `scripts/lib/browser-harness.mjs` en `package.json`.

## Eindcontrole

| Opdracht | Uitslag |
| --- | --- |
| `npm run check` | 6 van 6 tests geslaagd |
| `npm run build` | Productiebundel gebouwd |
| `npm run smoke` | 4 van 4 routes met JS en CSS geladen onder `/stem/` |
| `npm run test:browser` | Publieke lesroute en afzonderlijke lokale variantentest geslaagd in Chrome op Windows |

De actieve schermen zijn op 320 × 410, 390 × 844, 1280 × 720 en 1920 × 1080 getest. De browsercontrole schakelt bij de opdrachten en dialogen ook naar 200% visuele zoom. Het bestaande bodyminimum op 320 px kan bij een klassieke scrollbar 15 px extra documentbreedte geven. De acht vaste referentiebeelden van start, leskeuze en ABC zijn op pixelniveau vergeleken met W0.

De contrastverhoudingen van de gebruikte kleuren op wit zijn 15,72∶1 voor hoofdtekst, 9,73∶1 voor toelichting, 7,56∶1 voor digitaal blauw en 5,31∶1 voor schriftgroen. Marineblauw op wit in de presentatie haalt 12,60∶1. Het rood van de grote diakoppen haalt 4,25∶1. Door de vaste 16:9-verhouding worden de dia’s op een smal scherm sterk verkleind.

De build meldt verouderde Browserslist-gegevens en een grafiekbundel boven 500 kB. Fysieke beamer- en klasproeven, schermlezers en andere browserengines vallen buiten deze meting. De fixtures toetsen per variant de ingevulde voorbeelden. Gebruik met andere lesdata vraagt controle van die inhoud.
