# Telproblemen

Leerplandoel: II-WisS''-d LPD 35 · Telproblemen. Geldt voor alle leerlingen van de 2e graad doorstroomfinaliteit B+S'' (5 uur) (verplicht leerplandoel). Officiële doeltekst: “De leerlingen lossen telproblemen op met behulp van boomdiagrammen en venndiagrammen.” De les behandelt de productregel, de somregel en de complementregel, met het boomdiagram en het venndiagram als hulpmiddel.

## Benodigde middelen

- Projectie: computer met browser en beamer of groot scherm voor het ABC-bord.
- Leerlingen: schrift en schrijfgerei (voor het tekenen van boomdiagrammen en venndiagrammen).
- Optioneel: GeoGebra om een boomdiagram of venndiagram te tonen. Niet nodig voor de les.
- Niet nodig: rekenmachine, handboek of aparte werkbladen. Alle voorbeelden, opdrachten en figuren zijn eigen materiaal en fictief.

## A1 · Voorkennis

Twee open vragen met elk 40 seconden denktijd.

**1. Outfits (id: `outfits`)**

Vraag: “In een kledingwinkel zijn er 4 soorten T-shirts en 3 soorten broeken. Hoeveel verschillende outfits met één T-shirt en één broek zijn er? Leg uit.”

Modelantwoord: Je kiest eerst een T-shirt: 4 mogelijkheden. Bij elk T-shirt zijn er 3 broeken: 4 × 3 = 12 outfits. Het aantal combinaties is het product van het aantal keuzes per stap.

**2. Sport in een klas (id: `sport`)**

Vraag: “In een klas van 25 leerlingen spelen 14 leerlingen graag een balsport (A) en 11 leerlingen graag een rachetsport (B). 5 leerlingen spelen graag beide. Hoeveel leerlingen spelen graag ten minste één van de twee? En hoeveel geen van beide?”

Modelantwoord: Je telt A en B op, maar de 5 leerlingen die beide spelen zou je dan dubbel tellen: |A ∪ B| = 14 + 11 − 5 = 20. Daarna gebruik je het complement: 25 − 20 = 5 leerlingen spelen geen van beide. Controle met de regio’s: alleen A 9, beide 5, alleen B 6, geen van beide 5; samen 9 + 5 + 6 + 5 = 25.

## A2 · Presentatie

De presentatie heeft acht dia’s.

1. **Titeldia · “Telproblemen: bomen, som en complement”** — ondertitel: “Boomdiagram, somregel, productregel en complementregel.”
2. **Denkvraag · “Hoeveel menu’s?”** — Je kiest één broodje (kaas, ham of ei) en één drankje (water of melk).
   - Antwoord: 3 broodjes × 2 dranken = 6 combinaties.
   - De zes combinaties: kaas-water, kaas-melk, ham-water, ham-melk, ei-water, ei-melk.
3. **Definitie · “Boomdiagram en productregel”** — *Productregel*: aantal = m × n (× …).
   - Je tekent de keuzes per groep als takken van een boomdiagram.
   - Het aantal volledige wegen van de start tot een laatste tak is het product van de aantallen opties per groep.
   - Bij en/en vermenigvuldig je; bij drie groepen vermenigvuldig je drie aantallen.
   - Voorbeelden: 3 broodjes × 2 dranken = 6; 2 voorgerechten × 3 hoofdgerechten × 2 desserts = 12 menu’s.
4. **Vergelijking · “Somregel of productregel?”**
   - Somregel (of/of, gevallen sluiten elkaar uit): 2 soorten thee of 3 soorten sap geven 2 + 3 = 5 keuzes.
   - Productregel (en/en, na elkaar, elke combinatie telt): 2 soorten thee en 3 soorten koekjes geven 2 × 3 = 6 combinaties.
5. **Stappen · “Tel met een venndiagram”**
   - Teken twee cirkels A en B in een rechthoek (het universum); zet het totaal in de rechthoek.
   - Alleen A: |A| − |A ∩ B|; alleen B: |B| − |A ∩ B|.
   - Unie: |A ∪ B| = |A| + |B| − |A ∩ B|; de elementen die beide groepen gemeen hebben, tel je zo maar één keer.
   - Buiten A en B: totaal − |A ∪ B| (de complementregel).
6. **Uitgewerkt voorbeeld · “Voorbeeld: sport in een klas”** (vier stappen)
   1. Gegevens: |U| = 30, |V| = 18, |T| = 12, |V ∩ T| = 5 — 30 leerlingen, 18 voetballen, 12 tennissen, 5 doen beide.
   2. |V ∪ T| = 18 + 12 − 5 = 25 — leerlingen die minstens één van beide sporten spelen.
   3. |(V ∪ T)^c| = 30 − 25 = 5 — complementregel: totaal − minstens één sport.
   4. Controle: 13 + 5 + 7 + 5 = 30 — alleen voetbal 18 − 5 = 13; beide 5; alleen tennis 12 − 5 = 7; geen van beide 5.
7. **Definitie · “De complementregel”** — *Complement*: |A^c| = |U| − |A|.
   - Het complement van A zijn alle elementen van het universum die niet in A zitten.
   - “Geen van beide”: |(A ∪ B)^c| = |U| − |A ∪ B|.
   - Voorbeelden: getallen 1 tot en met 50 die niet deelbaar zijn door 5: deelbaar door 5 zijn er 50 : 5 = 10 (5, 10, …, 50), dus niet deelbaar: 50 − 10 = 40. En: 28 leerlingen, 19 sporten → 28 − 19 = 9 sporten niet.
8. **Samenvatting · “Onthoud”** — productregel bij en/en, somregel bij of/of, complementregel bij niet/geen: totaal − het complement. Besluitlijn: en → ×, of → +, niet of geen → totaal − ….

## B1 · Leerlab

Labtype: `sets` (`src/labs/SetsLab.vue`, `src/labs/VennFigure.vue` en `src/labs/sets.js`).

- Bij een `tree`-taak tekent het lab een boomdiagram als er tien of minder combinaties zijn; anders staat er de productregel als formule. De leerling typt het aantal combinaties als geheel getal.
- Bij een `count`-taak toont het venndiagram de aantallen in de vier regio’s: alleen A, A en B, alleen B en buiten A en B. Elke regio draagt `data-region` (`onlyA`, `both`, `onlyB`, `outside`).
- De leerling typt het antwoord in het veld **Jouw antwoord** en klikt op **Controleer**. Na een fout antwoord blijft de invoer staan en verschijnt de hint; na een juist antwoord volgt de uitleg en daarna **Volgende** (of **Opnieuw**).

Vastgelegde betekenissen van `count.ask` in `src/labs/sets.js`:

| `ask` | Betekenis | Formule |
| --- | --- | --- |
| `union` | aantal in A ∪ B | \|A ∪ B\| = \|A\| + \|B\| − \|A ∩ B\| |
| `intersection` | aantal in A ∩ B | \|A ∩ B\| |
| `onlyA` | aantal in A maar niet in B | \|A \ B\| = \|A\| − \|A ∩ B\| |
| `onlyB` | aantal in B maar niet in A | \|B \ A\| = \|B\| − \|A ∩ B\| |
| `neither` | aantal buiten A ∪ B | \|(A ∪ B)^c\| = totaal − \|A ∪ B\| |
| `complement` | aantal buiten A | \|A^c\| = totaal − \|A\| |
| `tree` | aantal combinaties | product van het aantal opties per groep |

In het lab van deze les gaan de tellingen over een klas van 30 leerlingen: 18 voetballen (A), 12 tennissen (B), 5 doen beide.

**1. Menu (tree)**

- Vraag: “Je kiest één broodje (kaas, ham of ei) en één drankje (water of melk). Hoeveel verschillende menu’s kan je samenstellen?”
- Groepen: broodjes (kaas, ham, ei) en dranken (water, melk).
- Juist antwoord: `6`.
- Waarom: productregel, 3 broodjes × 2 dranken = 6 menu’s. De boom toont de 6 volledige wegen.
- Typische fout: `5` (3 + 2: de somregel gebruikt in plaats van de productregel). De hint zegt dat je moet vermenigvuldigen.

**2. Minstens één sport (count, ask: `union`)**

- Vraag: “Hoeveel leerlingen spelen minstens één van de twee sporten?”
- Juist antwoord: `25`.
- Waarom: |A ∪ B| = |A| + |B| − |A ∩ B| = 18 + 12 − 5 = 25. De 5 leerlingen die beide sporten, worden zo één keer geteld.
- Typische fout: `30` (18 + 12 = 30: de 5 leerlingen die beide doen worden dubbel geteld) of `5` (alleen de doorsnede genomen).

**3. Geen van beide (count, ask: `neither`)**

- Vraag: “Hoeveel leerlingen spelen geen van beide sporten?”
- Juist antwoord: `5`.
- Waarom: eerst is |A ∪ B| = 18 + 12 − 5 = 25. Daarna: 30 − 25 = 5 (complementregel).
- Typische fout: `12` (30 − 18 = 12: het complement van A alleen, B vergeten) of `0` (ervan uitgaan dat alle leerlingen sporten).

**4. Alleen voetbal (count, ask: `onlyA`)**

- Vraag: “Hoeveel leerlingen spelen alleen voetbal (wel A, niet B)?”
- Juist antwoord: `13`.
- Waarom: alleen A = |A| − |A ∩ B| = 18 − 5 = 13.
- Typische fout: `18` (de 5 leerlingen die beide sporten niet afgetrokken) of `7` (alleen tennis, de regio van B verward met de regio van A).

## B2 · Verplichte opdrachten

**1. IJsjes**

*Opdracht:* “Een ijssalon heeft 3 soorten ijs (vanille, chocolade, aardbei) en 4 soorten toppings (nootjes, chocoladesaus, fruit, slagroom). Hoeveel verschillende ijsjes met één bol en één topping kan je maken? Teken een boomdiagram en controleer met de productregel.”

Uitwerking:
- Boomdiagram: 3 takken voor de soorten ijs; aan elke tak hangen 4 takken voor de toppings.
- Aantal = 3 × 4 = 12 verschillende ijsjes.
- Controle met de productregel: 3 keuzes voor het ijs en daarna 4 keuzes voor de topping: 3 × 4 = 12.

**2. Somregel**

*Opdracht:* “Voor een uitstap kies je één activiteit: ofwel een van de 3 tentoonstellingen in het museum, ofwel een van de 5 wandelingen in het park. Je doet er precies één. Hoeveel verschillende keuzes zijn er? Leg uit of je de somregel of de productregel gebruikt.”

Uitwerking:
- Je kiest óf een museumactiviteit, óf een wandeling; de twee groepen sluiten elkaar uit (je doet er precies één). Daarom gebruik je de somregel.
- Aantal = 3 + 5 = 8 keuzes.
- De productregel zou 3 × 5 = 15 geven, maar dat zou betekenen dat je één museumactiviteit én één wandeling combineert; dat is hier niet de vraag.

**3. Menu met drie groepen**

*Opdracht:* “Een restaurant biedt een menu met 2 voorgerechten, 3 hoofdgerechten en 2 desserts. (a) Hoeveel verschillende menu’s kan je samenstellen? (b) Hoeveel menu’s bevatten het dessert ‘fruit’?”

Uitwerking:
- (a) Je kiest een voorgerecht én een hoofdgerecht én een dessert: productregel. 2 × 3 × 2 = 12 menu’s.
- (b) Het dessert ligt vast (fruit): je kiest nog een voorgerecht en een hoofdgerecht: 2 × 3 × 1 = 6 menu’s. Controle: de helft van 12 menu’s heeft fruit als dessert.

**4. Complementregel**

*Opdracht:* “Hoeveel getallen van 1 tot en met 60 zijn niet deelbaar door 4? Gebruik de complementregel.”

Uitwerking:
- De getallen van 1 tot en met 60 die deelbaar zijn door 4: 4, 8, 12, …, 60. Dat zijn 60 : 4 = 15 getallen.
- Complementregel: totaal − deelbaar door 4 = 60 − 15 = 45 getallen.
- Controle: de 15 veelvouden van 4 en de 45 getallen die niet deelbaar zijn door 4 vullen samen 15 + 45 = 60 getallen. Klopt.

**5. Sport in een klas van 32 leerlingen**

*Opdracht:* “In een klas van 32 leerlingen spelen 20 leerlingen voetbal (V) en 14 leerlingen basketbal (B). 6 leerlingen spelen beide. (a) Hoeveel leerlingen spelen minstens één van beide sporten? (b) Hoeveel leerlingen spelen geen van beide? (c) Hoeveel leerlingen spelen alleen basketbal? Teken het venndiagram.”

Uitwerking:
- Venndiagram: alleen V = 20 − 6 = 14; beide = 6; alleen B = 14 − 6 = 8; buiten beide = 32 − (14 + 6 + 8) = 32 − 28 = 4.
- (a) |V ∪ B| = 20 + 14 − 6 = 28 leerlingen.
- (b) Geen van beide: 32 − 28 = 4 leerlingen.
- (c) Alleen basketbal: |B| − |V ∩ B| = 14 − 6 = 8 leerlingen.
- Controle: 14 + 6 + 8 + 4 = 32. Klopt.

**6. Foutenanalyse**

*Opdracht:* “Een leerling redeneert: ‘Er zijn 4 soorten broodjes en 3 soorten dranken, dus er zijn 4 + 3 = 7 mogelijke combinaties.’ Wat is fout? Verbeter met de productregel.”

Uitwerking:
- De leerling telt de aantallen van de twee groepen op, maar een combinatie bestaat uit een broodje én een drankje. Voor elk van de 4 broodjes zijn er 3 dranken: 4 × 3 = 12 combinaties.
- De somregel geldt alleen als je óf uit de ene groep óf uit de andere groep kiest (onsamenhangende gevallen), niet als je uit beide groepen kiest. Het juiste antwoord is 4 × 3 = 12.

**Criteria voor open werk (B2):**

- Een boomdiagram vertoont alle niveaus: één tak per optie van groep 1, en aan elke tak alle opties van de volgende groep; het aantal volledige wegen is het antwoord.
- Bij en/en gebruikt de leerling de productregel (×); bij of/of met onsamenhangende gevallen de somregel (+).
- Bij en drie groepen vermenigvuldigt de leerling de drie aantallen.
- Bij “niet” of “geen van beide” berekent de leerling eerst het complement en daarna totaal − complement; het antwoord is niet negatief en niet groter dan het totaal.
- In een venndiagram zijn de vier regio’s correct ingevuld en is de controle (som van de regio’s = totaal) uitgevoerd.
- De leerling vermeldt de eenheid (combinaties, menu’s, keuzes, leerlingen, getallen).

## B2 · Sneller klaar?

*Opdracht:* “In een klas van 30 leerlingen dragen 17 leerlingen een bril (B), 12 leerlingen een beugel (G) en 5 leerlingen dragen beide. (a) Hoeveel leerlingen dragen geen bril en geen beugel? (b) Hoeveel leerlingen dragen wel een bril maar geen beugel? Controleer met de complementregel en met de vier regio’s van het venndiagram.”

Uitwerking:
- |B ∪ G| = |B| + |G| − |B ∩ G| = 17 + 12 − 5 = 24.
- (a) Geen bril en geen beugel: |(B ∪ G)^c| = 30 − 24 = 6 leerlingen (complementregel).
- (b) Wel bril maar geen beugel: |B| − |B ∩ G| = 17 − 5 = 12 leerlingen.
- Controle met de vier regio’s: alleen bril 12; beide 5; alleen beugel 12 − 5 = 7; geen van beide 6. Samen: 12 + 5 + 7 + 6 = 30. Klopt.

## C1 · Exitticket

Vraag: “In een jeugdhuis van 50 leden dansen 30 leden (A) en spelen 22 leden muziek (B). 8 leden doen beide. Hoeveel leden doen geen van beide?”

**Juiste keuze: keuze 3** — `6` (index 2 in de lesdata).

Motivering:
- |A ∪ B| = |A| + |B| − |A ∩ B| = 30 + 22 − 8 = 44 leden doen minstens één van beide.
- Geen van beide: 50 − 44 = 6 leden (complementregel).
- Controle met de regio’s: alleen dansen 30 − 8 = 22; beide 8; alleen muziek 22 − 8 = 14; geen van beide 6. Samen: 22 + 8 + 14 + 6 = 50. Klopt.

| Keuze | Antwoord | Duiding van de fout |
| :---: | --- | --- |
| 1 | `28` | **Fout:** 50 − 22 = 28, het complement van B alleen; de leerling vergeet de leden van A mee te verrekenen. |
| 2 | `14` | **Fout:** 22 − 8 = 14, de regio “alleen muziek” (B \ A); de leerling berekent een regio in plaats van het gebied buiten beide cirkels. |
| 3 | **`6`** | **Juist:** 30 + 22 − 8 = 44 en 50 − 44 = 6. |
| 4 | `20` | **Fout:** 50 − 30 = 20, het complement van A alleen; de leerling vergeet B. |

## C2 · Doelen

Doel 1: “Ik kan het aantal mogelijkheden berekenen met de productregel en een boomdiagram.”

- Bewijs: B1 opgave 1 (menu: 3 × 2 = 6, met de boomtekening); B2 opgave 1 (3 × 4 = 12 met boomdiagram), opgave 3 (2 × 3 × 2 = 12) en opgave 6 (foutenanalyse 4 + 3 tegenover 4 × 3).

Doel 2: “Ik kan de somregel toepassen bij onsamenhangende gevallen.”

- Bewijs: A2 dia “Somregel of productregel?”; B2 opgave 2 (3 + 5 = 8 keuzes bij of/of).

Doel 3: “Ik kan de complementregel gebruiken in een venndiagram: totaal − het complement.”

- Bewijs: B1 opgaven 2, 3 en 4 (venndiagram met de vier regio’s, unie, geen van beide en alleen A); B2 opgave 4 (60 − 15 = 45), opgave 5 (32 − 28 = 4) en Sneller klaar (30 − 24 = 6); C1 (50 − 44 = 6).
