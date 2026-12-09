# Nulmeting en ticketproef

De nulmeting gebruikt de schone werkboom op `38cb42b`. De applicatiebron op die commit komt overeen met de ontwerpreferentie `88e6412`. Beide metingen gebruiken dezelfde lokale productiebuildprocedure, Node 24.19.0 en Chrome 158.0.8127.108 op Windows.

## W1 · Instapticket en exitticket

De faseletter, handelingskop en blauwe mediumstrook leiden naar één wit vraagvlak. Bij de instap krijgt eerst **Start denktijd** de nadruk. Na het starten verschuift die naar **Toon antwoord**. Bij het exitticket tonen leerlingen hun keuze met hun vingers. Na onthullen verschijnt **Juist** naast de juiste optie, met de uitleg eronder. Bij beide tickets krijgt de volgende lesstap dan de nadruk.

De beelden tonen de hele pagina, ook waar de leerling omlaag kan scrollen. De afmetingen bij de beelden zijn de ingestelde vensterafmetingen. Chrome trekt bij langere pagina’s de scrollbar van de opnamebreedte af.

### Instapticket · mobiel · 390 × 844

| Antwoord | Vóór | Na |
| --- | --- | --- |
| Verborgen | ![Instapticket vóór, verborgen](voor/instap-dicht-390.png) | ![Instapticket na, verborgen](na/instap-dicht-390.png) |
| Getoond | ![Instapticket vóór, getoond](voor/instap-open-390.png) | ![Instapticket na, getoond](na/instap-open-390.png) |

### Instapticket · desktop · 1280 × 720

| Antwoord | Vóór | Na |
| --- | --- | --- |
| Verborgen | ![Instapticket vóór, verborgen](voor/instap-dicht-1280.png) | ![Instapticket na, verborgen](na/instap-dicht-1280.png) |
| Getoond | ![Instapticket vóór, getoond](voor/instap-open-1280.png) | ![Instapticket na, getoond](na/instap-open-1280.png) |

### Exitticket · mobiel · 390 × 844

| Antwoord | Vóór | Na |
| --- | --- | --- |
| Verborgen | ![Exitticket vóór, verborgen](voor/exit-dicht-390.png) | ![Exitticket na, verborgen](na/exit-dicht-390.png) |
| Getoond | ![Exitticket vóór, getoond](voor/exit-open-390.png) | ![Exitticket na, getoond](na/exit-open-390.png) |

### Exitticket · desktop · 1280 × 720

| Antwoord | Vóór | Na |
| --- | --- | --- |
| Verborgen | ![Exitticket vóór, verborgen](voor/exit-dicht-1280.png) | ![Exitticket na, verborgen](na/exit-dicht-1280.png) |
| Getoond | ![Exitticket vóór, getoond](voor/exit-open-1280.png) | ![Exitticket na, getoond](na/exit-open-1280.png) |

## W0 · Vaste schermen

Een vergelijking van de gedecodeerde RGB-pixels vond geen verschillen in de acht beeldparen. Start en leskeuze zijn vergeleken op 390 en 1280 px. Het ABC-bord is ook vergeleken op 768 en 1024 px. De originele PNG’s staan in [voor](voor/) en [na](na/), met dezelfde bestandsnamen. De nulmeting bewaart ook de overige beelden uit de bestaande browsersuite.

## Testresultaten

| Controle | Nulmeting | Ticketproef |
| --- | --- | --- |
| `npm run check` | 6/6 geslaagd | 6/6 geslaagd |
| `npm run build` | Geslaagd | Geslaagd |
| `npm run smoke` | 4/4 routes inclusief assets | 4/4 routes inclusief assets |
| `npm run test:browser` | Geslaagd, inclusief vastlegging van open en gesloten tickets | Geslaagd, inclusief onderstaande controles |

- Beide tickets openen met verborgen antwoord. Onthullen en weer verbergen werkt. Bij het exitticket verschijnt de markering tegelijk met de uitleg.
- De denktimer doorloopt 0:40, lopen, pauze, hervatten, 0:00, opnieuw starten en reset. Voor de aflooptest springt de testklok 41 seconden vooruit. Na afloop blijven naam en antwoord verborgen.
- Chrome ontving echte Tab-, Shift+Tab-, Enter- en spatietoetsaanslagen. De startknop krijgt zichtbare toetsenbordfocus. Na reset keert de focus terug naar die knop. De bestaande suite controleert ook Escape in dialogen, de tab naar het ABC-overzicht, browsergeschiedenis en de directe les- en leerpadroutes.
- Beide antwoordtoestanden zijn getest op 320 × 410, 390 × 844, 640 × 360, 1280 × 720 en 1920 × 1080. De knoppen halen 44 × 44 px en de laatste actie is door scrollen bereikbaar. Bij 390 × 844 is de antwoorduitleg ook in beeld gescrold met 200% visuele zoom. 640 × 360 controleert de beschikbare layoutruimte van een desktopvenster van 1280 × 720 bij dubbele vergroting.
- Bij 320 px met klassieke scrollbar meet Chrome 305 px beschikbare breedte en 320 px documentbreedte door het bestaande minimum op de body. De ticketknoppen passen binnen 305 px.
- Tekstcontrast op het witte vraagvlak is 15,72∶1 voor de vraag en 9,73∶1 voor de instructie. De blauwe optienummers op lichtblauw halen 6,54∶1 en de antwoordtekst op lichtblauw 13,60∶1.
- Beide builds melden verouderde Browserslist-gegevens en een bundel groter dan 500 kB. Fysieke telefoons, een klasbeamer, schermlezers en gebruik door leerlingen zijn buiten deze lokale proef gebleven.

## Wijzigingen per pakket

W0 bewaart de referentiebeelden en de vergelijking. W1 wijzigt `src/abc/AbcBoard.vue` en `src/abc/board.css`. De aanvullende browsercontroles staan in `scripts/demo.browser.mjs`, de paginavullende opnamen in `scripts/lib/browser-harness.mjs`. Het [werkplan](../ACTIVITEITEN-WERKPLAN.md) registreert de status voor beoordeling.
