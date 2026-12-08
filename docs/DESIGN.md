# STEM: ontwerpafspraken vanaf het goedgekeurde lesbord

Deze afspraken vervangen de eerdere ontwerpregels voor STEM. Een oplossing uit
Willebroek is geen standaard meer. Het goede voorbeeld is het ABC-overzicht
zoals goedgekeurd bij `4e7fc86`; dat blijft staan. Nieuwe onderdelen krijgen pas
vaste afspraken nadat we ze gezien en bijgestuurd hebben.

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
scheidingsstrepen; kaartlabels vervangen de legenda. Elke witte kaart heeft
links een strook van 10 px: blauw digitaal, rood presentatie, groen papier.
Deze afspraken beschrijven dit bord, geen verplichte stijl voor alle nieuwe
schermen. Bouw een nieuw ontwerpvoorstel naast het bord, niet door het
stilzwijgend te hertekenen.

## Vast: de kopbalk

Een vaste donker schoolbordgroene strook begrenst het lichte lesblad. De vaknaam
in stiftstijl en het Phosphor-planeeticoon vormen een zelfstandig vakblok. De
kopbalk blijft compact door minder verticale witruimte, niet door kleinere tekst.
De zachtgroene papiertab staat helemaal binnen de kopbalk, met donkergroen
boven en onder. Op het overzicht toont ze **Lesbord**; in een activiteit is
ze de terugknop **← ABC-overzicht**.
Op smalle schermen krijgt ze een eigen rij zonder in te korten. Rechts staan alleen
**Doelen**, **Toolbox** en **Schermvullend**. Geen verticale
scheiders, klaslijst of voorbereidende bediening naast de lesacties.
De naamkiezer is een aparte sneltoets, geen primaire knop. De inhoud van de
presentaties en de leerlingingang van het leerpad veranderen niet mee.

## Start en leskeuze

De navigatie voelt als hetzelfde lesblad. `src/paper-theme.css` deelt het
papier, de vezels, de stiftstijl, de uitlijning en het kopbalkpalet met ABC.
Links staan **STEM** en de ingebedde tab **Start** of **← Klas en vak**.
Op deze pagina’s staan geen lesknoppen in de kopbalk. De leerling kiest klas en
vak op één blad en ziet daarna een korte lijst met passende leskaarten. Witte
kaarten, neutrale randen en vertrouwde iconen; geen mediumkleuren voor klassen,
vakken of leslinks. Op mobiel staan de keuzes onder elkaar. Het ABC-bord zelf
behoudt zijn uiterlijk en bediening.
