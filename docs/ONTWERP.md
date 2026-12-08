# Ontwerpafspraken voor de overgang

De drie bewaarde onderdelen hebben elk een eigen rol: **ABC is het klassikale
overzicht, de presentatie draagt de gezamenlijke uitleg, het leerpad begeleidt
het individuele werk.** Integreer op lesniveau, niet door ABC-kolommen boven
op elke leerlingstap te tonen. Voeg pas opnieuw een les- of klassenmenu toe
wanneer dat voor echte lessen nodig is.

## Voorbeeldles

Zelfgeschreven demonstratie van circa 20 minuten, geen beproefde volledige
les. Instap: voorspelling met denktijd, gevolgd door gezamenlijke uitleg.
Verwerken: twee cilinders schetsen in het schrift, daarna een kort zelfstandig
leerpad (model → begripsfeedback → toepassing). De toepassing uit het leerpad
komt uit op 180 kPa absolute druk. Afsluiting: klassikaal exitticket over de
voorwaarde van gelijke temperatuur, daarna het bewijs bij de doelen aanwijzen.
Er is geen toestel, handboek of afdruk vereist. De richttijden zijn geen slot.
Zie ook de didactische keuzes achter het [6DF-bord](https://github.com/wetenschappen/willebroek/blob/main/docs/LAATSTE-LES.md)
en de [Willebroek-leerpaden](https://github.com/wetenschappen/willebroek/blob/main/docs/BEGELEIDE-LEERPADEN.md).

## Bouwstenen

- `src/abc/AbcBoard.vue` ontvangt een lesobject met doelen en drie geordende
  fasen. Kaarten krijgen een stabiele `id` en `kind`. Types: `recall`,
  `presentation`, `paper`, `guided`, `exit`, `reflection`.
- `src/components/modals/PresentationModal.vue` en `src/components/presentation/`
  bevatten de overgenomen modal en slidelayouts. Alleen eigen, vertrouwde
  lesdata: slidetekst kan HTML bevatten. Grafiekrendering laadt pas als een
  slidelayout ze nodig heeft. Het voorbeeld gebruikt titel, stappen en denkvraag;
  het is geen browsertest van ieder bestaand slidetype.
- `src/guided/GuidedPath.vue` en `src/guided/progress.js` zijn de gedeelde
  renderer en voortgangslogica. Eén leerlingingang per leerpad, met `lesson`,
  `steps` en een unieke, versiegebonden `storageKey`. Een `work`-stap met
  `completion: 'button'` is een zelfbevestiging, geen controle. Gebruik
  `MathText` met expliciete `\( … \)` / `\[ … \]` voor begeleide tekst.
- `src/lessons/boyle.js` koppelt de concrete lesinhoud aan de bouwstenen. Een
  volgende les krijgt eigen data en waar nodig een eigen HTML-ingang in
  `vite.config.js` en de smoketest. Zet leerlingnamen noch gesloten materiaal
  in lesbestanden of publiceerbare assets.

## Huisstijl en praktijk

Projectorleesbaarheid eerst: donker leesbare tekst op lichte vlakken, IBM Plex
Sans/Mono voor alle gewone leesinformatie en bediening. Kleur is het medium en
heeft een tekstlabel: blauw digitaal, rood presentatie, groen papier.

Het ABC-overzicht krijgt de uitstraling van een lesblad: een zachtgroene,
lichtvezelige achtergrond zonder raster en een titel met stiftstreep. De donkere
schoolbordgroene strook is uitsluitend de vaste bediening, geen leesvlak. De
lesvraag, A/B/C-letters en richttijden krijgen Kalam Bold (lokaal geladen,
zie [SIL OFL](../public/fonts/OFL-Kalam.txt)). De richttijd is een korte
notitie aan de rechterrand van de fasekolom, niet een timer. Witruimte groepeert
de kaarten per fase, zonder scheidingslijnen. Witte kaarten blijven
rechthoekig met een even brede zijstrook (10 px) in de kleur van het medium.
De kaartlabels maken een aparte legenda overbodig. De vezelstructuur en
stiftstijl blijven beperkt tot het overzicht. De kopbalk
behoudt voorlopig STEM; bij echte lessen komt daar de vaknaam. Boven de lesvraag
staat geen tweede vaklabel.

Binnen het slidecanvas geldt de vaste rood-wit/marineblauwe stijl met
`--color-slide-*`, zonder logo, schoolnaam of slidefooter. De leerkrachtbediening
staat buiten het canvas. Gebruik de gedeelde tokens en knoppen in `src/style.css`.

Voor een echte volgende les: bepaal bron en doelgroep, kies het papierwerk vóór
je schermen ontwerpt en probeer de overgang van projectie naar zelfstandige
verwerking in de klas. Een browsertest bewijst geen leesbaarheid op een beamer
of leerwinst. Neem eerst één volledige les over op deze manier; bouw daarna
pas een catalogus als die nodig blijkt.
