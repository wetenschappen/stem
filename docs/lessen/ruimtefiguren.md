# Ruimtefiguren

Leerplandoel: LPD 26 · Ruimtefiguren analyseren (I-Wis-a, Wiskunde 1ste graad A-stroom, verplicht doel I-Wis-a:26) — geldt voor alle leerlingen van de 1e graad A-stroom.  
Officiële doeltekst: “De leerlingen analyseren ruimtefiguren vanuit aanzichten, perspectieven en 3D-figuren: kubus, balk, piramide, bol, kegel en cilinder.”  
Verplichte elementen uit het leerplan die in deze les aan bod komen: snijdende, kruisende en evenwijdige rechten; verlies van informatie; symmetrie.

- **Les-id:** `ruimtefiguren`
- **Lesdata:** `src/lessons/ruimtefiguren.js`
- **Route:** `/stem/lessen/ruimtefiguren/`
- **Bordtitel:** *Hoe herken je ruimtefiguren en lees je hun aanzichten en 3D-tekeningen?*
- **Tijdsindicatie:** A 15 min · B 30 min · C 5 min
- **Labtype:** `geometry` (6 opgaven over ruimtefiguren: 4 keuzevragen, 1 getalvraag en 1 meerkeuzevraag met meerdere juiste antwoorden)
- **Bron:** alle voorbeelden, opdrachten en figuren zijn eigen materiaal.

**Teltafspraak voor ronde figuren.** Bij een kegel en een cilinder telt de cirkelrand van een rond vlak als ribbe. De top van de kegel is een hoekpunt; de cirkelranden van de cilinder zijn ribben. Een bol heeft één gebogen oppervlak, geen ribben en geen hoekpunten. Deze afspraak staat ook op de presentatie zodat leerling en leerkracht dezelfde getallen gebruiken.

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen:** schrift, schrijfgerei en een meetlat of geodriehoek om de aanzichten netjes te tekenen.
- **Optioneel:** een klein doosje of kubusvormig blok om de aanzichten meteen na te gaan.
- **Niet nodig:** rekenmachine, handboek of leerlingentoestellen.
- **Toolbox:** de les heeft geen online tools.

## A1 · Voorkennis

Elke vraag krijgt 40 seconden denktijd (`thinkSeconds: 40`). Het modelantwoord wordt daarna klassikaal besproken.

### Vraag 1 (`kubus-tellen`)

**Vraag:** Hoeveel vlakken, ribben en hoekpunten heeft een kubus? Leg uit hoe je dat kunt tellen.

**Modelantwoord:** Een kubus heeft 6 vlakken, 12 ribben en 8 hoekpunten. Elk van de 6 vierkante vlakken heeft 4 ribben: \(6 \times 4 = 24\). Elke ribbe hoort bij 2 vlakken, dus \(24 : 2 = 12\) ribben. Elke ribbe heeft 2 eindpunten: \(12 \times 2 = 24\). In elk hoekpunt komen 3 ribben samen, dus \(24 : 3 = 8\) hoekpunten.

**Volledige redenering:**

- **Vlakken:** de 6 zijvlakken van een kubus zijn vierkanten. Dat zijn dus 6 vlakken.
- **Ribben:** elk vierkant heeft 4 zijden, dus je telt \(6 \times 4 = 24\) zijkanten. Maar elke ribbe is de grenslijn van precies 2 vlakken en is dus twee keer geteld. Daarom is het aantal ribben \(24 : 2 = 12\).
- **Hoekpunten:** elke ribbe heeft 2 eindpunten: \(12 \times 2 = 24\) eindpunten met dubbeltelling. In elk hoekpunt van een kubus komen precies 3 ribben samen, dus elk hoekpunt is drie keer geteld: \(24 : 3 = 8\) hoekpunten.
- **Controle:** elk vlak heeft 4 hoekpunten: \(6 \times 4 = 24\), en elk hoekpunt hoort bij 3 vlakken: \(24 : 3 = 8\). Klopt.

### Vraag 2 (`aanzichten-voorspellen`)

**Vraag:** Je zet een bol, een cilinder en een kubus op tafel. Welke vlakke figuur zie je van elk als je recht van boven kijkt? En welk aanzicht van de cilinder is een rechthoek?

**Modelantwoord:** Van boven zie je bij de bol een cirkel, bij de cilinder een cirkel en bij de kubus een vierkant: je ziet telkens de vorm van de bovenkant. Van voren (en van opzij) zie je de cilinder als een rechthoek: je ziet de hoogte en de breedte (de diameter) van de cilinder.

**Volledige redenering:**

- **Bovenaanzicht:** je kijkt recht van boven en ziet de projectie van de figuur op een horizontaal vlak. De bol is rond, dus het aanzicht is een cirkel. De bovenkant van een rechtopstaande cilinder is een cirkel, dus het bovenaanzicht is een cirkel. De bovenkant van een kubus is een vierkant, dus het bovenaanzicht is een vierkant.
- **Vooraanzicht van de cilinder:** je ziet de breedte (de diameter van de cirkel) horizontaal en de hoogte verticaal: een rechthoek. Het zijaanzicht is dezelfde rechthoek, omdat de cirkel in elke horizontale richting dezelfde diameter heeft.

## A2 · Presentatie

De presentatie telt tien dia’s:

1. **Titel — Ruimtefiguren analyseren.** Onderschrift: “Kubus, balk, piramide, bol, kegel en cilinder: kenmerken, aanzichten, verlies van informatie en symmetrie.”
2. **Denkvraag (`predict`) — Wat zie je van boven?**
   - Vraag: “Je hebt een kegel en een cilinder. Je kijkt recht van boven. Welke vlakke figuur zie je bij elk? Wat verandert er als je dezelfde figuren van opzij bekijkt?”
   - Onthulling: “Van boven zie je bij beide een cirkel: bij de kegel staat de top in het middelpunt, bij de cilinder zie je het bovenvlak. Van opzij zie je bij de kegel een driehoek en bij de cilinder een rechthoek. Hetzelfde voorwerp geeft dus verschillende 2D-aanzichten, afhankelijk van de kijkrichting.”
3. **Eigenschappen (`properties`) — De zes ruimtefiguren: vlakken, ribben, hoekpunten.**
   - **Kubus:** 6 vierkante vlakken · 12 ribben (alle even lang) · 8 hoekpunten. In elk hoekpunt komen 3 ribben samen.
   - **Balk:** 6 rechthoekige vlakken · 12 ribben · 8 hoekpunten. Lengte, breedte en hoogte kunnen verschillen.
   - **Piramide (vierkant grondvlak):** 5 vlakken (1 vierkant + 4 driehoeken) · 8 ribben · 5 hoekpunten (4 + 1 top).
   - **Bol:** 1 gebogen oppervlak · 0 ribben · 0 hoekpunten.
   - **Kegel:** 2 vlakken (1 cirkel + 1 gebogen) · 1 ribbe (de cirkelrand) · 1 hoekpunt (de top).
   - **Cilinder:** 3 vlakken (2 cirkels + 1 gebogen) · 2 ribben (de cirkelranden) · 0 hoekpunten.
   - Teltafspraak: bij een kegel en een cilinder telt de cirkelrand van een rond vlak als ribbe; de top van de kegel is een hoekpunt.
4. **Eigenschappen (`properties`) — Aanzichten: vooraanzicht, bovenaanzicht en zijaanzicht.**
   - **Kubus:** voor vierkant · boven vierkant · zij vierkant.
   - **Balk (lengte \(l\), breedte \(b\), hoogte \(h\)):** voor rechthoek \(l \times h\) · boven rechthoek \(l \times b\) · zij rechthoek \(b \times h\).
   - **Piramide (vierkant grondvlak):** voor driehoek · boven vierkant met de twee diagonalen · zij driehoek.
   - **Bol:** voor, boven en zij cirkel.
   - **Kegel:** voor driehoek · boven cirkel met de top in het middelpunt · zij driehoek.
   - **Cilinder:** voor rechthoek · boven cirkel · zij rechthoek.
   - In een aanzicht verdwijnt de richting waarin je kijkt: het vooraanzicht toont lengte en hoogte, het bovenaanzicht lengte en breedte, het zijaanzicht breedte en hoogte.
5. **Uitgewerkt voorbeeld (`equation-solver`) — Vlakken, ribben en hoekpunten van een kubus.**
   1. \(6 \times 4 = 24\) — 6 vierkante vlakken, elk met 4 ribben: 24 ribben, maar elke ribbe is twee keer geteld.
   2. \(24 : 2 = 12\) — elke ribbe hoort bij 2 vlakken. Een kubus heeft 12 ribben.
   3. \(12 \times 2 = 24\) — elke ribbe heeft 2 eindpunten: 24 hoekpunten, maar elk hoekpunt is drie keer geteld.
   4. \(24 : 3 = 8\) — in elk hoekpunt komen 3 ribben samen. Een kubus heeft 8 hoekpunten.
6. **Uitgewerkt voorbeeld (`steps`) — Piramide met vierkant grondvlak.**
   1. Vlakken: 1 vierkant grondvlak + 4 driehoekige zijvlakken = 5 vlakken.
   2. Ribben: 4 ribben van het grondvlak + 4 opstaande ribben naar de top = 8 ribben.
   3. Hoekpunten: 4 hoekpunten van het grondvlak + 1 top = 5 hoekpunten.
   4. Controle: de 4 opstaande ribben verbinden telkens een hoekpunt van het grondvlak met dezelfde top. Daarom is het aantal hoekpunten \(4 + 1 = 5\).
7. **Definitie (`definition`) — Snijdend, evenwijdig en kruisend.**
   - Term: **Onderlinge ligging van twee rechten in de ruimte** — “Twee rechten in de ruimte kunnen elkaar snijden, evenwijdig zijn of kruisend zijn. De kubus ABCD.EFGH toont alle drie de gevallen.”
   - **Snijdend:** ze hebben precies één gemeenschappelijk punt, bijvoorbeeld AB en BC in B. Als de hoek 90° is, staan ze loodrecht op elkaar: AB ⊥ BC.
   - **Evenwijdig:** ze liggen in hetzelfde vlak en hebben geen gemeenschappelijk punt, bijvoorbeeld AB ∥ EF. Samenvallend betekent dezelfde rechte.
   - **Kruisend:** ze hebben geen gemeenschappelijk punt én ze liggen niet in hetzelfde vlak, bijvoorbeeld AB en CG.
   - Voorbeelden: AB ∥ EF (evenwijdig, beide in het vlak ABFE); AB ⊥ BC (snijdend in B onder 90°); AB en CG (kruisend: geen snijpunt en niet in één vlak).
8. **Eigenschappen (`properties`) — Verlies van informatie in een 2D-tekening.**
   - **Lengtes:** de ribbe BC is veel korter getekend dan AB, terwijl alle 12 ribben van een kubus even lang zijn.
   - **Hoeken:** de hoek bij B tussen AB en BC lijkt stomp getekend, terwijl in werkelijkheid \(\angle ABC = 90^\circ\).
   - **Onderlinge ligging:** de streeplijn CD en de ribbe BF kruisen elkaar op het papier, terwijl CD en BF in de ruimte kruisend zijn.
   - **Onzichtbare delen:** vanuit één kijkrichting zie je maar drie van de zes vlakken; verborgen ribben worden als streeplijn getekend.
   - Kern: een 2D-tekening is een projectie en kan niet alle lengtes, hoeken en liggingen van rechten tegelijk juist tonen.
9. **Definitie (`definition`) — Symmetrie in de ruimte.**
   - Term: **Symmetrievlak** — een vlak dat de ruimtefiguur op zichzelf spiegelt: elk punt van de figuur heeft een spiegelbeeld aan de andere kant van het vlak, op dezelfde afstand, en dat spiegelbeeld hoort ook bij de figuur.
   - **Bol:** elk vlak door het middelpunt is een symmetrievlak (oneindig veel).
   - **Kubus:** elk vlak door het midden, evenwijdig met een vlak, en ook een diagonaal vlak door twee overstaande ribben (samen 9 vlakken).
   - **Balk** (lengte, breedte en hoogte verschillend): 3 symmetrievlakken, telkens evenwijdig met een paar overstaande vlakken door het midden.
   - **Piramide met vierkant grondvlak:** 4 symmetrievlakken door de top.
   - **Cilinder:** elk vlak door de as en het horizontale vlak halverwege de hoogte.
   - **Kegel:** elk vlak door de as, de rechte door de top en het middelpunt van het grondvlak.
10. **Samenvatting (`summary`) — Onthoud.**
    - Kubus en balk: 6 vlakken, 12 ribben, 8 hoekpunten. Piramide met vierkant grondvlak: 5 vlakken, 8 ribben, 5 hoekpunten.
    - Bol: 1 gebogen oppervlak, 0 ribben, 0 hoekpunten. Kegel: 2 vlakken, 1 ribbe, 1 hoekpunt. Cilinder: 3 vlakken, 2 ribben, 0 hoekpunten.
    - Aanzichten: vooraanzicht (lengte × hoogte), bovenaanzicht (lengte × breedte), zijaanzicht (breedte × hoogte).
    - Een 2D-tekening verliest informatie over lengtes, hoeken, onderlinge ligging van rechten en verborgen delen.
    - Twee rechten zijn snijdend (één punt), evenwijdig (zelfde vlak, geen punt) of kruisend (geen punt, niet in één vlak).
    - Een symmetrievlak spiegelt de figuur op zichzelf.
    - Kernzin: “Bekijk een ruimtefiguur vanuit drie richtingen en controleer je antwoord met de vaste eigenschappen: vlakken, ribben en hoekpunten.”

## B1 · Leerlab

Het lab is van het type `geometry` (`GeometryLab.vue` met `GeometryFigure.vue`). Er zijn **6 opgaven**, één per scherm: bovenaan staat `Opgave 1 van 6` tot en met `Opgave 6 van 6`. Bij keuzevragen kiest de leerling een antwoordknop (genummerd 1–4) en drukt hij op **Controleer**. Bij de meerkeuzevraag met meerdere juiste antwoorden kan hij meerdere knoppen aan- en uitzetten en daarna op **Controleer** drukken. Bij de getalvraag typt hij alleen het getal in het veld **Jouw antwoord**; de eenheid `ribben` staat naast het veld. Na een fout antwoord volgt de hint; na een juist antwoord volgt de uitleg en **Volgende** (bij de laatste opgave **Opnieuw**).

| Opgave | Type | Juist antwoord |
| --- | --- | --- |
| 1 · `herkennen-balk` | keuze | keuze 2 · Balk (`answerIndex: 1`) |
| 2 · `herkennen-kegel` | keuze | keuze 1 · Kegel (`answerIndex: 0`) |
| 3 · `tellen-piramide` | getal | `8` (8 ribben, eenheid `ribben`) |
| 4 · `aanzicht-balk` | keuze | keuze 2 · Een rechthoek van 6 cm bij 4 cm (`answerIndex: 1`) |
| 5 · `kruisend` | keuze | keuze 3 · BC en AE (`answerIndex: 2`) |
| 6 · `verlies-informatie` | meerdere keuzes | keuzes 1, 2 en 3 (`answerIndexes: [0, 1, 2]`) |

### Opgave 1 (`herkennen-balk`) · keuzevraag

- **Figuur:** vast ruimtelijk figuur met `shape: 'cuboid'` (balk). Beschrijving: “Ruimtefiguur met zes rechthoekige vlakken die geen vierkant zijn. De zichtbare ribben zijn volle lijnen, de onzichtbare zijn streeplijnen.” De figuur toont een bredere dan hoge figuur; de zichtbare ribben zijn vol, de verborgen ribben zijn streeplijn.
- **Opgave:** Welke ruimtefiguur is afgebeeld?
- **Keuzes:** 1 · Kubus, 2 · Balk, 3 · Piramide, 4 · Cilinder.
- **Wat de leerling kiest:** **keuze 2 · Balk** (`answerIndex: 1`).
- **Redenering:** de figuur heeft zes rechthoekige vlakken, twaalf ribben en acht hoekpunten. De vlakken zijn geen vierkanten (de figuur is duidelijk breder dan hoog). Een kubus heeft zes vierkante vlakken; een piramide heeft een top en driehoekige zijvlakken; een cilinder heeft ronde vlakken.
- **Hint:** “Kijk naar de vorm van de vlakken: zijn het vierkanten of rechthoeken die geen vierkant zijn?”
- **Uitleg na goed antwoord:** “De figuur heeft zes rechthoekige vlakken, 12 ribben en 8 hoekpunten. De vlakken zijn geen vierkanten: het is een balk, geen kubus.”
- **Waarom een fout antwoord typisch is:**
  - **Keuze 1 · Kubus:** de leerling verwart een balk met een kubus (beide hebben 6 vlakken, 12 ribben en 8 hoekpunten) en vergeet dat de vlakken van een kubus vierkant zijn.
  - **Keuze 3 · Piramide:** de leerling denkt aan een figuur met een grondvlak en opstaande ribben; de tekening heeft echter geen top en de vlakken zijn rechthoeken, geen driehoeken.
  - **Keuze 4 · Cilinder:** de leerling let niet op de rechte ribben en denkt aan een rond voorwerp; de figuur heeft geen cirkelvormige vlakken.

### Opgave 2 (`herkennen-kegel`) · keuzevraag

- **Figuur:** vast ruimtelijk figuur met `shape: 'cone'` (kegel). Beschrijving: “Ruimtefiguur met een cirkelvormig grondvlak en één top. De zichtbare randen zijn volle lijnen, de achterste cirkelboog is een streeplijn.”
- **Opgave:** Welke ruimtefiguur is afgebeeld?
- **Keuzes:** 1 · Kegel, 2 · Cilinder, 3 · Bol, 4 · Piramide.
- **Wat de leerling kiest:** **keuze 1 · Kegel** (`answerIndex: 0`).
- **Redenering:** het grondvlak is een cirkel en de figuur loopt naar één punt: de top. Dat is een kegel. Een cilinder heeft twee cirkelvormige vlakken en geen top; een bol heeft geen vlakke vlakken en geen top; een piramide heeft een veelhoekig grondvlak en driehoekige zijvlakken.
- **Hint:** “Kijk naar het grondvlak en naar het punt bovenop.”
- **Uitleg na goed antwoord:** “De figuur heeft een cirkelvormig grondvlak en één top: dat is een kegel. Een cilinder heeft twee cirkelvormige vlakken en geen top; een bol heeft geen vlakke vlakken; een piramide heeft een veelhoekig grondvlak.”
- **Waarom een fout antwoord typisch is:**
  - **Keuze 2 · Cilinder:** beide hebben een cirkelvormig grondvlak; de leerling vergeet dat een cilinder een tweede cirkelvormig vlak heeft en geen top.
  - **Keuze 3 · Bol:** de leerling ziet ronde lijnen en denkt aan een rond lichaam; een bol heeft echter geen vlakke cirkel als grondvlak en geen top.
  - **Keuze 4 · Piramide:** de leerling denkt aan de top en aan driehoekige zijvlakken; een piramide heeft een veelhoekig grondvlak, niet een cirkelvormig.

### Opgave 3 (`tellen-piramide`) · getalvraag

- **Figuur:** vast ruimtelijk figuur met `shape: 'pyramid'`, labels `['T']` voor de top. Beschrijving: “Piramide met een vierkant grondvlak en top T. De zichtbare ribben zijn volle lijnen, de onzichtbare zijn streeplijnen.”
- **Opgave:** Hoeveel ribben heeft deze piramide met een vierkant grondvlak? Typ alleen het getal.
- **Wat de leerling typt:** `8` in het veld **Jouw antwoord**; naast het veld staat de eenheid **ribben**. Juiste invoer: **8** (verwachte uitdrukking in de lesdata: `8`).
- **Redenering:** het vierkante grondvlak heeft 4 ribben. Van elk van de 4 hoekpunten van het grondvlak vertrekt één opstaande ribbe naar de top T: 4 ribben. Samen: \(4 + 4 = 8\) ribben. Controle: de piramide heeft 5 vlakken (1 vierkant + 4 driehoeken) en 5 hoekpunten (4 hoekpunten van het grondvlak + T).
- **Hint:** “Tel de ribben van het grondvlak en de ribben die naar de top T gaan.”
- **Uitleg na goed antwoord:** “Het vierkante grondvlak heeft 4 ribben. Van elk hoekpunt van het grondvlak gaat er één ribbe naar de top T: nog 4 ribben. Samen: 4 + 4 = 8 ribben. De piramide heeft ook 5 vlakken en 5 hoekpunten.”
- **Waarom foute antwoorden typisch zijn:**
  - `4`: de leerling telt alleen de ribben van het grondvlak en vergeet de opstaande ribben.
  - `5`: de leerling geeft het aantal vlakken of het aantal hoekpunten in plaats van het aantal ribben.
  - `12`: de leerling verwart de piramide met een kubus of balk (6 vlakken, 12 ribben, 8 hoekpunten).

### Opgave 4 (`aanzicht-balk`) · keuzevraag

- **Figuur:** vast ruimtelijk figuur met `shape: 'cuboid'` en `dimensions: { length: 6, width: 4, height: 3 }`. Beschrijving: “Balk met lengte 6 cm, breedte 4 cm en hoogte 3 cm. De zichtbare ribben zijn volle lijnen, de onzichtbare zijn streeplijnen.” In de figuur staan de labels `lengte = 6`, `breedte = 4` en `hoogte = 3`.
- **Opgave:** De balk heeft lengte 6 cm, breedte 4 cm en hoogte 3 cm. Welk aanzicht zie je als je recht van boven naar de balk kijkt?
- **Keuzes:**
  1. Een rechthoek van 6 cm bij 3 cm
  2. Een rechthoek van 6 cm bij 4 cm
  3. Een rechthoek van 4 cm bij 3 cm
  4. Een vierkant van 6 cm bij 6 cm
- **Wat de leerling kiest:** **keuze 2 · Een rechthoek van 6 cm bij 4 cm** (`answerIndex: 1`).
- **Redenering:** van boven zie je het bovenvlak. Dat vlak heeft de lengte (6 cm) en de breedte (4 cm), niet de hoogte. Het bovenaanzicht is dus een rechthoek van 6 cm bij 4 cm.
- **Hint:** “Van boven zie je het bovenvlak. Welke twee afmetingen liggen in dat vlak?”
- **Uitleg na goed antwoord:** “Het bovenaanzicht is het bovenvlak: lengte 6 cm bij breedte 4 cm. Het vooraanzicht is 6 cm bij 3 cm (lengte bij hoogte) en het zijaanzicht is 4 cm bij 3 cm (breedte bij hoogte).”
- **Waarom een fout antwoord typisch is:**
  - **Keuze 1 · 6 cm bij 3 cm:** dat is het vooraanzicht (lengte × hoogte): de leerling kijkt van voren in plaats van van boven.
  - **Keuze 3 · 4 cm bij 3 cm:** dat is het zijaanzicht (breedte × hoogte): de leerling kijkt van opzij.
  - **Keuze 4 · 6 cm bij 6 cm:** de leerling denkt aan de aanzichten van een kubus met ribbe 6 cm en gebruikt de lengte twee keer.

### Opgave 5 (`kruisend`) · keuzevraag

- **Figuur:** kubus ABCD.EFGH (`shape: 'cube'`, labels A tot H). Beschrijving: “Kubus ABCD.EFGH met ondervlak ABCD en bovenvlak EFGH. A ligt onder E, B onder F, C onder G en D onder H.”
- **Opgave:** In de kubus ABCD.EFGH: welke twee ribben zijn kruisend?
- **Keuzes:** 1 · BC en AD, 2 · BC en FG, 3 · BC en AE, 4 · BC en BF.
- **Wat de leerling kiest:** **keuze 3 · BC en AE** (`answerIndex: 2`).
- **Redenering:** twee rechten zijn kruisend als ze geen gemeenschappelijk punt hebben én niet in hetzelfde vlak liggen.
  - BC en AE: BC ligt in het ondervlak ABCD en in het zijvlak BCGF. De verticale ribbe AE ligt niet in het ondervlak ABCD (E ligt boven het ondervlak) en niet in het zijvlak BCGF (A en E liggen links vooraan). Ze hebben ook geen gemeenschappelijk punt, want A en E liggen niet op BC. Er is dus geen vlak dat BC én AE bevat: ze zijn **kruisend**.
  - BC en AD: evenwijdig (beide in het ondervlak ABCD, zelfde richting, geen gemeenschappelijk punt).
  - BC en FG: evenwijdig (beide in het zijvlak BCGF: F ligt recht boven B en G recht boven C).
  - BC en BF: snijdend in B, loodrecht (\(\angle CBF = 90^\circ\) in het vierkant BCGF).
- **Hint:** “Kruisende rechten snijden elkaar niet én liggen niet in hetzelfde vlak.”
- **Uitleg na goed antwoord:** “BC en AE hebben geen gemeenschappelijk punt en liggen niet in hetzelfde vlak: BC ligt in het ondervlak ABCD en in het zijvlak BCGF, terwijl AE een verticale ribbe door A is. BC en AD en BC en FG zijn evenwijdig; BC en BF snijden elkaar in B onder 90°.”
- **Waarom een fout antwoord typisch is:**
  - **Keuze 1 · BC en AD:** de leerling ziet dat BC en AD elkaar niet snijden en besluit „niet snijdend = kruisend”, maar vergeet dat ze in hetzelfde vlak liggen: ze zijn evenwijdig.
  - **Keuze 2 · BC en FG:** net als BC en AD liggen BC en FG in hetzelfde vlak (BCGF) en zijn ze evenwijdig; de leerling verwart de achterliggende ribbe FG met een kruisende ribbe.
  - **Keuze 4 · BC en BF:** deze ribben hebben het punt B gemeen: ze zijn snijdend (loodrecht), niet kruisend.

### Opgave 6 (`verlies-informatie`) · meerdere keuzes

- **Figuur:** kubus ABCD.EFGH (`shape: 'cube'`, labels A tot H), dezelfde beschrijving als bij opgave 5.
- **Opgave:** Bekijk de 2D-tekening van de kubus ABCD.EFGH. Welke uitspraken zijn juist? Kies alle juiste antwoorden.
- **Keuzes:**
  1. De ribbe BC is korter getekend dan AB, terwijl alle ribben van een kubus even lang zijn.
  2. De hoek ABC lijkt stomp getekend, terwijl hij in werkelijkheid 90° is.
  3. De streeplijn CD en de ribbe BF lijken elkaar te snijden, terwijl ze in de ruimte kruisend zijn.
  4. De ribben AB en EF zijn kruisend.
- **Wat de leerling kiest:** **keuzes 1, 2 en 3** (`answerIndexes: [0, 1, 2]`).
- **Redenering:**
  - **Keuze 1 · juist:** in de tekening is AB veel langer dan BC; in een kubus zijn alle 12 ribben even lang. De tekening is een schuine projectie die de diepte-ribben verkort weergeeft.
  - **Keuze 2 · juist:** in de tekening lijkt de hoek bij B tussen BA en BC stomp (meer dan 90°), terwijl ABCD een vierkant is en \(\angle ABC = 90^\circ\).
  - **Keuze 3 · juist:** de verborgen ribbe CD (streeplijn) kruist de zichtbare ribbe BF op het papier. In de ruimte liggen CD (in het ondervlak, achteraan) en BF (verticale ribbe door B, vooraan) niet in hetzelfde vlak en hebben ze geen gemeenschappelijk punt: ze zijn **kruisend**.
  - **Keuze 4 · fout:** AB en EF liggen beide in het zijvlak ABFE, hebben dezelfde richting en geen gemeenschappelijk punt: ze zijn **evenwijdig**, niet kruisend.
- **Hint:** “Vergelijk wat je op de tekening ziet met wat je over een kubus weet: lengtes, hoeken en de ligging van rechten.”
- **Uitleg na goed antwoord:** “In een schuine projectie worden ribben verkort en lijken rechte hoeken stomp of scherp: alle 12 ribben zijn even lang en elke hoek tussen twee ribben die in hetzelfde hoekpunt samenkomen is 90°. De streeplijn CD kruist de getekende ribbe BF op het papier, maar in de ruimte zijn CD en BF kruisend. AB en EF zijn evenwijdig, niet kruisend.”
- **Waarom foute antwoorden typisch zijn:**
  - **Keuze 4 aanvinken:** de leerling ziet op de tekening geen snijpunt tussen AB en EF en denkt dat ze kruisend zijn, maar vergeet dat AB en EF in hetzelfde vlak ABFE liggen en evenwijdig zijn.
  - **Keuze 1, 2 of 3 niet aanvinken:** de leerling leest de tekening als een foto en vergeet dat een schuine projectie lengtes verkort, hoeken vertekent en verborgen ribben over zichtbare ribben kan tekenen.

## B2 · Verplichte opdrachten

Leerlingen werken in hun schrift. Elke redenering wordt opgebouwd vanuit de vaste eigenschappen van de ruimtefiguren: vlakken, ribben, hoekpunten, aanzichten en de ligging van rechten.

1. **Vul de tabel aan voor de zes ruimtefiguren: aantal vlakken, aantal ribben en aantal hoekpunten.** (Afspraak: bij de kegel en de cilinder telt de cirkelrand van een rond vlak als ribbe; de top van de kegel is een hoekpunt.)
   - **Kubus:** 6 vlakken (vierkanten), 12 ribben, 8 hoekpunten. Tellen: 6 vlakken × 4 ribben = 24, gedeeld door 2 = 12 ribben; 12 ribben × 2 eindpunten = 24, gedeeld door 3 = 8 hoekpunten.
   - **Balk:** 6 vlakken (2 aan 2 gelijke rechthoeken), 12 ribben (4 lengteribben, 4 breedteribben, 4 hoogteribben), 8 hoekpunten.
   - **Piramide met vierkant grondvlak:** 5 vlakken (1 vierkant + 4 driehoeken), 8 ribben (4 + 4), 5 hoekpunten (4 + 1 top).
   - **Bol:** 1 gebogen oppervlak, 0 ribben, 0 hoekpunten.
   - **Kegel:** 2 vlakken (1 cirkelvormig grondvlak + 1 gebogen zijvlak), 1 ribbe (de cirkelrand), 1 hoekpunt (de top).
   - **Cilinder:** 3 vlakken (2 cirkelvormige vlakken + 1 gebogen zijvlak), 2 ribben (de twee cirkelranden), 0 hoekpunten.
   - **Tabel:**

     | Ruimtefiguur | Vlakken | Ribben | Hoekpunten |
     | --- | :---: | :---: | :---: |
     | Kubus | 6 | 12 | 8 |
     | Balk | 6 | 12 | 8 |
     | Piramide (vierkant grondvlak) | 5 | 8 | 5 |
     | Bol | 1 | 0 | 0 |
     | Kegel | 2 | 1 | 1 |
     | Cilinder | 3 | 2 | 0 |

2. **Welke ruimtefiguur hoort bij elk van deze aanzichten? Schrijf de naam en leg kort uit waaraan je het ziet.**
   (a) Vooraanzicht rechthoek, bovenaanzicht cirkel, zijaanzicht rechthoek.
   (b) Vooraanzicht driehoek, bovenaanzicht vierkant met de twee diagonalen, zijaanzicht driehoek.
   (c) Vooraanzicht, bovenaanzicht en zijaanzicht alle drie een cirkel.
   (d) Vooraanzicht driehoek, bovenaanzicht cirkel met een punt in het middelpunt, zijaanzicht driehoek.
   - **(a) Cilinder.** Een cirkelvormig bovenvlak geeft in het bovenaanzicht een cirkel; van voren en van opzij zie je de diameter als breedte en de hoogte als hoogte: een rechthoek.
   - **(b) Piramide met een vierkant grondvlak.** Van voren en van opzij zie je een driehoek (de top boven het midden van het grondvlak). Van boven zie je het vierkante grondvlak; de vier opstaande ribben vallen in het bovenaanzicht samen met de segmenten van het middelpunt naar de vier hoekpunten, dus met de twee diagonalen.
   - **(c) Bol.** Een bol is in elke richting even rond: elk aanzicht is een cirkel.
   - **(d) Kegel.** Van voren en van opzij zie je een driehoek. Van boven zie je het cirkelvormige grondvlak met de top precies in het middelpunt.

3. **Een schoenendoos is een balk met lengte 8 cm, breedte 5 cm en hoogte 2 cm. Teken het vooraanzicht, het bovenaanzicht en het zijaanzicht met de afmetingen erbij. Is het vlak evenwijdig met het grondvlak, halverwege de hoogte, een symmetrievlak van de doos? Leg uit.**
   - **Vooraanzicht** (kijkrichting loodrecht op de lange zijde): een rechthoek van 8 cm bij 2 cm (lengte × hoogte).
   - **Bovenaanzicht** (recht van boven): een rechthoek van 8 cm bij 5 cm (lengte × breedte).
   - **Zijaanzicht** (kijkrichting langs de lengte): een rechthoek van 5 cm bij 2 cm (breedte × hoogte).
   - **Symmetrievlak:** ja. Het horizontale vlak halverwege de hoogte (1 cm boven het grondvlak) spiegelt het bovenvlak precies op het grondvlak en laat de lengte en de breedte onveranderd: elk punt van de doos heeft zijn spiegelbeeld in de doos. De doos heeft drie symmetrievlakken: twee verticale vlakken door het midden (evenwijdig met het voorvlak en met het zijvlak) en één horizontaal vlak door het midden van de hoogte.

4. **Een bouwsel bestaat uit 4 identieke kubussen: 3 kubussen naast elkaar op tafel en 1 kubus bovenop de middelste. Teken het vooraanzicht, het bovenaanzicht en het zijaanzicht. Leg uit waarom het bovenaanzicht uit 3 vierkanten bestaat en niet uit 4.**
   - **Vooraanzicht:** onderaan een rij van 3 vierkanten naast elkaar, met daarboven 1 vierkant op het middelste vierkant (4 vierkanten in totaal, 3 vierkanten breed en 2 vierkanten hoog).
   - **Bovenaanzicht:** 3 vierkanten naast elkaar in één rij.
   - **Zijaanzicht:** 2 vierkanten boven elkaar in één kolom (1 kubus breed, 2 kubussen hoog). Van opzij kijk je langs de rij van 3 kubussen: ze vallen achter elkaar en overlappen elkaar in het aanzicht.
   - **Waarom 3 en niet 4 vierkanten in het bovenaanzicht:** bij het bovenaanzicht projecteer je loodrecht naar beneden. De bovenste kubus ligt precies boven de middelste onderste kubus: beide hebben dezelfde verticale projectie en vallen samen op één vierkant. Je ziet dus alleen de drie onderste kolommen: 3 vierkanten.

5. **Een tent heeft de vorm van een piramide met een vierkant grondvlak van 4 m bij 4 m. De top van de tent ligt precies boven het midden van het grondvlak. Welke vlakke figuur zie je in het vooraanzicht, het zijaanzicht en het bovenaanzicht? Leg uit waarom de vier opstaande ribben in het bovenaanzicht de twee diagonalen vormen.**
   - **Vooraanzicht:** een driehoek met basis 4 m en de top precies boven het midden van de basis.
   - **Zijaanzicht:** ook een driehoek met basis 4 m (de tent is vierkant en de top ligt boven het midden).
   - **Bovenaanzicht:** een vierkant van 4 m bij 4 m met de twee diagonalen erin getekend.
   - **Uitleg:** de top ligt precies boven het middelpunt van het vierkante grondvlak. De vier opstaande ribben verbinden de vier hoekpunten van het grondvlak met de top. In het bovenaanzicht wordt de top geprojecteerd op het middelpunt van het vierkant; de vier ribben worden dus de vier lijnstukken van het middelpunt naar de vier hoekpunten. Die vier lijnstukken vormen samen precies de twee diagonalen van het vierkant.
   - **Symmetrie:** de tent heeft 4 symmetrievlakken: elk vlak door de top en een symmetrieas van het vierkante grondvlak.

6. **In de kubus ABCD.EFGH (ondervlak ABCD, bovenvlak EFGH; A onder E, B onder F, C onder G, D onder H):** (a) Bepaal de onderlinge ligging van de ribben AB en EF; AB en CG; AB en BC; AE en CG. (b) Een leerling zegt: “In de tekening snijden de ribben CD en BF elkaar, dus CD en BF liggen in hetzelfde vlak.” Wat is fout? Verbeter de bewering en leg uit wat verloren gaat in de 2D-tekening.
   - **(a)**
     - **AB en EF:** evenwijdig. Beide ribben liggen in het zijvlak ABFE, hebben dezelfde richting en geen gemeenschappelijk punt: AB ∥ EF.
     - **AB en CG:** kruisend. AB ligt in het ondervlak ABCD; CG is de verticale ribbe door C en G. Ze hebben geen gemeenschappelijk punt (C ligt niet op de rechte AB) en liggen niet in hetzelfde vlak (het vlak door A, B en C is het ondervlak ABCD en dat bevat G niet).
     - **AB en BC:** snijdend in B, en loodrecht snijdend: \(\angle ABC = 90^\circ\) (zijden van het vierkant ABCD): AB ⊥ BC.
     - **AE en CG:** evenwijdig. Beide zijn verticale ribben met dezelfde richting en geen gemeenschappelijk punt: AE ∥ CG.
   - **(b) Fout:** het kruispunt van de twee lijnen op de tekening is geen snijpunt in de ruimte. Een tekening is een projectie: een punt waar twee lijnen op het papier kruisen hoeft geen gemeenschappelijk punt van de rechten te zijn.
   - **Verbeterd:** CD en BF zijn **kruisend**. CD ligt in het ondervlak ABCD (achteraan), BF is de verticale ribbe door B (vooraan). Ze hebben geen gemeenschappelijk punt (CD ligt op de achterste rand van het ondervlak, terwijl B een hoekpunt vooraan is) en ze hebben verschillende richtingen (CD is horizontaal, BF is verticaal), dus er is geen vlak dat beide rechten bevat. Ze liggen dus niet in hetzelfde vlak en snijden elkaar niet.
   - **Wat verloren gaat in de 2D-tekening:** de diepte-informatie. De projectie tekent de verborgen ribbe CD als streeplijn over de zichtbare ribbe BF, zodat ze op het papier een kruispunt lijken te hebben. In de ruimte liggen ze in verschillende vlakken. Ook de lengtes en de hoeken zijn in de tekening vertekend (alle ribben van de kubus zijn even lang en elke hoek in een vierkant vlak is 90°).

**Criteria voor open werk (B2):**

- Bij de tellingen worden telkens de drie aantallen genoemd (vlakken, ribben, hoekpunten) en wordt de teltafspraak voor de ronde figuren toegepast.
- Bij aanzichten staat de kijkrichting expliciet: vooraanzicht = lengte × hoogte, bovenaanzicht = lengte × breedte, zijaanzicht = breedte × hoogte.
- Bij de aanzichten van een bouwsel wordt uitgelegd waarom kubussen elkaar in een aanzicht kunnen overlappen.
- Bij rechten in de ruimte worden twee criteria gebruikt: hebben ze een gemeenschappelijk punt, en liggen ze in hetzelfde vlak?
- Bij verlies van informatie wordt concreet gezegd welke informatie verloren gaat (lengte, hoek, ligging van rechten, zichtbaarheid).
- Bij symmetrie wordt het symmetrievlak in woorden beschreven (evenwijdig met een vlak, door de as, door de top, door de middens).

## B2 · Sneller klaar?

**Opdracht:** Onderzoek de symmetrievlakken van de kubus. (a) Hoeveel symmetrievlakken evenwijdig met een vlak van de kubus heeft een kubus? Beschrijf ze. (b) Een diagonaal symmetrievlak gaat door twee overstaande ribben. Noem zo’n vlak en tel hoeveel zulke diagonaal vlakken er zijn. (c) Hoeveel symmetrievlakken heeft een kubus in totaal?

**Uitwerking:**

- **(a) 3 symmetrievlakken evenwijdig met een vlak van de kubus.**
  - Het horizontale vlak door het midden van de hoogte (evenwijdig met het bovenvlak en het grondvlak).
  - Het verticale vlak door het midden, evenwijdig met het voorvlak (en het achtervlak).
  - Het verticale vlak door het midden, evenwijdig met het zijvlak (en het tegenoverliggende zijvlak).
  - In elk van die vlakken is de kubus een spiegelbeeld van zichzelf: bijvoorbeeld het horizontale middenvlak verwisselt het bovenvlak en het ondervlak.
- **(b) 6 diagonaal symmetrievlakken.** Voorbeeld: het vlak door de overstaande ribben AE en CG. De paren overstaande ribben zijn:
  - AE en CG;
  - BF en DH;
  - AB en GH;
  - CD en EF;
  - BC en EH;
  - AD en FG.
  Elk paar bepaalt een vlak dat de kubus in twee gelijke helften spiegelt. Dat zijn 6 vlakken.
- **(c) In totaal: 3 + 6 = 9 symmetrievlakken.**

## C1 · Exitticket

**Vraag:** Een cilinder staat rechtop op zijn cirkelvormige grondvlak. De diameter van het grondvlak is 8 cm en de hoogte is 12 cm. Welke beschrijving van het vooraanzicht en het bovenaanzicht is juist?

**Juiste keuze:** **Keuze 1** — Vooraanzicht: een rechthoek van 8 cm bij 12 cm; bovenaanzicht: een cirkel met diameter 8 cm. (`answerIndex: 0`)

**Volledige redenering:**

- De cilinder staat rechtop: de cirkelvormige vlakken liggen horizontaal (grondvlak en bovenvlak), met diameter 8 cm (straal 4 cm).
- **Vooraanzicht:** je kijkt van voren. De breedte die je ziet is de diameter van de cirkel: 8 cm. De hoogte is de hoogte van de cilinder: 12 cm. Je ziet dus een rechthoek van 8 cm bij 12 cm.
- **Bovenaanzicht:** je kijkt recht van boven op het bovenvlak: dat is een cirkel met diameter 8 cm.
- **Zijaanzicht:** dat is dezelfde rechthoek van 8 cm bij 12 cm, omdat de cirkel in elke horizontale richting dezelfde diameter heeft.

**Waarom elk van de drie afleiders fout is (welke fout de leerling maakt):**

- **Keuze 2** — “Vooraanzicht: een rechthoek van 8 cm bij 12 cm; bovenaanzicht: een cirkel met diameter 12 cm.” **Fout:** de leerling neemt de hoogte (12 cm) als diameter van de cirkel. De hoogte is echter alleen in het voor- en zijaanzicht te zien; het bovenvlak is een cirkel met de diameter van het grondvlak, 8 cm.
- **Keuze 3** — “Vooraanzicht: een driehoek van basis 8 cm en hoogte 12 cm; bovenaanzicht: een cirkel met diameter 8 cm.” **Fout:** de leerling verwart de cilinder met een kegel. Een kegel heeft een top en zijn vooraanzicht is een driehoek; een cilinder heeft een cirkelvormig bovenvlak op dezelfde hoogte als de hele romp en geeft een rechthoekig vooraanzicht.
- **Keuze 4** — “Vooraanzicht: een cirkel met diameter 8 cm; bovenaanzicht: een rechthoek van 8 cm bij 12 cm.” **Fout:** de leerling verwisselt het vooraanzicht en het bovenaanzicht. Bij een rechtopstaande cilinder zie je de cirkel van boven (op het bovenvlak) en de rechthoek van voren.

## C2 · Doelen

De doelenmodal opent met de drie ik-doelen. Bij de terugblik gebruiken leerlingen hun eigen werk uit B of C als bewijs.

- **Ik kan de zes ruimtefiguren herkennen en van elk de vlakken, ribben en hoekpunten tellen.**
  - Bewijs: A1 vraag 1 (kubus tellen: 6 vlakken, 12 ribben, 8 hoekpunten), A2 dia 3 (eigenschappen van de zes figuren), dia 5 en 6 (uitgewerkt voorbeeld kubus en piramide), B1 opgave 1 (balk herkennen), opgave 2 (kegel herkennen), opgave 3 (piramide: 8 ribben), B2 opgave 1 (tabel voor alle zes figuren), opgave 2 (herkennen vanuit aanzichten).
- **Ik kan van een ruimtefiguur de aanzichten bepalen (vooraanzicht, bovenaanzicht en zijaanzicht).**
  - Bewijs: A1 vraag 2 (bovenaanzichten en vooraanzicht van cilinder), A2 dia 2 (predict), dia 4 (tabel aanzichten), B1 opgave 4 (bovenaanzicht van een balk 6 × 4 × 3), B2 opgave 2 (aanzichten koppelen aan figuren), opgave 3 (drie aanzichten van een doos 8 × 5 × 2 tekenen), opgave 4 (drie aanzichten van een kubusbouwsel), opgave 5 (tent als piramide), C1 (voor- en bovenaanzicht van een cilinder met diameter 8 cm en hoogte 12 cm).
- **Ik kan in een 3D-tekening uitleggen wat verloren gaat en rechten en symmetrievlakken correct benoemen.**
  - Bewijs: A2 dia 7 (snijdend, evenwijdig en kruisend), dia 8 (verlies van informatie), dia 9 (symmetrievlakken), B1 opgave 5 (BC en AE kruisend), opgave 6 (verlies van informatie in de kubustekening), B2 opgave 3 (symmetrievlak van de schoenendoos), opgave 4 (overlapping in het bovenaanzicht), opgave 6 (foutenanalyse CD en BF; ligging van AB en EF, AB en CG, AB en BC, AE en CG), B2 Sneller klaar (9 symmetrievlakken van de kubus).
