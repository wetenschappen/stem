# Verzamelingen en venndiagrammen

Leerplandoel: I-Wis-a LPD 7 · Verzamelingen en venndiagrammen. Geldt voor alle leerlingen van de 1e graad A-stroom (verplicht leerplandoel). Officiële doeltekst: “De leerlingen voeren bewerkingen uit met twee verzamelingen: doorsnede, unie en verschil.” De les oefent ook het lezen en noteren van elementen en deelverzamelingen in getallenverzamelingen en contexten.

## Benodigde middelen

- Projectie: computer met browser en beamer of groot scherm voor het ABC-bord.
- Leerlingen: schrift en schrijfgerei; voor de venndiagrammen zijn een potlood en een lat handig.
- Optioneel: GeoGebra om een getallenas of verzamelingen te tonen. Niet nodig voor de les.
- Niet nodig: rekenmachine, handboek of aparte werkbladen. Alle voorbeelden, opdrachten en figuren zijn eigen materiaal en fictief.

## A1 · Voorkennis

Twee open vragen met elk 40 seconden denktijd.

**1. Getallenverzamelingen (id: `getallen`)**

Vraag: “Welke getallen horen bij de natuurlijke getallen ℕ? En welke bij de gehele getallen ℤ? Geef van elke verzameling een voorbeeld.”

Modelantwoord: De natuurlijke getallen zijn ℕ = {0, 1, 2, 3, …}: je telt vanaf 0, zonder negatieve getallen en zonder breuken. Bijvoorbeeld 5 ∈ ℕ. De gehele getallen zijn ℤ = {…, −2, −1, 0, 1, 2, …}: alle natuurlijke getallen en hun tegengestelden. Bijvoorbeeld −3 ∈ ℤ, maar −3 ∉ ℕ. Elk natuurlijk getal is dus ook een geheel getal: ℕ ⊂ ℤ.

**2. Delers en veelvouden (id: `delers`)**

Vraag: “Noteer de delers van 12 en de veelvouden van 3 die kleiner zijn dan of gelijk aan 12. Welke getallen staan in beide lijsten?”

Modelantwoord: De delers van 12 zijn 1, 2, 3, 4, 6 en 12: {1, 2, 3, 4, 6, 12}. De veelvouden van 3 tot en met 12 zijn 3, 6, 9 en 12: {3, 6, 9, 12}. In beide lijsten staan 3, 6 en 12: {3, 6, 12}. Dat zijn de getallen die tegelijk een deler van 12 en een veelvoud van 3 zijn.

## A2 · Presentatie

De presentatie heeft acht dia’s.

1. **Titeldia · “Verzamelingen en venndiagrammen”** — ondertitel: “Elementen, doorsnede, unie, verschil en deelverzameling.”
2. **Denkvraag · “Welke getallen zitten in beide?”** — A = {2, 4, 6, 8} en B = {3, 6, 9}.
   - In A én in B: 6, want 6 staat in beide lijsten.
   - In minstens één van beide: 2, 3, 4, 6, 8 en 9. Het getal 6 staat er maar één keer in.
3. **Definitie · “Wat is een verzameling?”** — term *Verzameling*, formule `A = {2, 4, 6, 8}`.
   - Een verzameling is een geheel van onderscheiden voorwerpen of getallen; die heten elementen.
   - Elementen staan tussen accolades, elk element komt maar één keer voor en de volgorde heeft geen belang.
   - 6 ∈ A, 5 ∉ A; de lege verzameling is ∅ of { }.
   - Voorbeelden: A = {2, 4, 6, 8} met |A| = 4; B = {3, 6, 9} met |B| = 3.
4. **Vergelijking · “Doorsnede en unie”**
   - Doorsnede A ∩ B: de getallen die in A én in B zitten. Voorbeeld: A ∩ B = {6}.
   - Unie A ∪ B: de getallen die in A of in B zitten (of in beide), elk maar één keer. Voorbeeld: A ∪ B = {2, 3, 4, 6, 8, 9}.
5. **Stappen · “Verschil en deelverzameling”**
   - Verschil A \ B: de getallen die in A zitten en niet in B. A = {2, 4, 6, 8} en B = {3, 6, 9} geven A \ B = {2, 4, 8}: 6 valt weg omdat 6 ook in B zit.
   - A ⊂ B betekent dat elk element van A ook in B zit.
   - A ⊄ B betekent dat er minstens één element van A niet in B zit.
   - De lege verzameling is een deelverzameling van elke verzameling.
6. **Uitgewerkt voorbeeld · “Uitgewerkt voorbeeld”** (vier stappen, met dezelfde A en B)
   1. A ∩ B = {6} — de getallen die in A én in B zitten: 6.
   2. A ∪ B = {2, 3, 4, 6, 8, 9} — alle getallen uit A of B, elk maar één keer.
   3. A \ B = {2, 4, 8} — de getallen uit A die niet in B zitten: 6 valt weg.
   4. {2, 4} ⊂ A — waar, want 2 en 4 zitten in A.
7. **Definitie · “Getallenverzamelingen en het venndiagram”** — formule `ℕ ⊂ ℤ ⊂ ℚ`.
   - ℕ = {0, 1, 2, 3, …}; ℤ = {…, −2, −1, 0, 1, 2, …}; ℚ = alle breuken a/b met a ∈ ℤ, b ∈ ℤ en b ≠ 0.
   - −3 ∈ ℤ en −3 ∉ ℕ; 1/2 ∈ ℚ en 1/2 ∉ ℤ.
   - In een venndiagram staat elke verzameling als een cirkel binnen een rechthoek: de rechthoek is het universum.
8. **Samenvatting · “Onthoud”** — ∈/∉ voor een element, ⊂/⊄ voor een deelverzameling, A ∩ B (in beide), A ∪ B (in minstens één), A \ B (in A maar niet in B), en de vier regio’s van het venndiagram. Besluitlijn: lees de vraag aandachtig en bepaal of je een element, een deelverzameling of een heel resultaat zoekt.

## B1 · Leerlab

Labtype: `sets` (`src/labs/SetsLab.vue`, `src/labs/VennFigure.vue` en `src/labs/sets.js`).

- Het lab toont een venndiagram met de elementen in de juiste regio: alleen A, A ∩ B, alleen B en eventueel buiten A ∪ B. Elk element draagt `data-region` (`onlyA`, `both`, `onlyB`, `outside`).
- Betekenissen in `sets.js`: `intersection` = A ∩ B, `union` = A ∪ B, `difference` = A \ B (elementen in A die niet in B zitten).
- Bij `membership` en `subset` kiest de leerling **Ja** of **Nee** en klikt daarna op **Controleer**.
- Bij `list` typt de leerling de getallen gescheiden door komma’s, puntkomma’s of spaties, of tussen accolades: `2, 4, 6`, `2; 4; 6` of `{2, 4, 6}`. Volgorde maakt niet uit; dubbele invoer wordt genegeerd (`{2, 2, 4}` is gelijk aan `{4, 2}`). Alleen gehele getallen zijn geldig.
- Fout antwoord: **Nog niet.** plus de hint; de invoer blijft staan. Juist antwoord: **Juist!** plus de uitleg; daarna volgt **Volgende** (of **Opnieuw** na de laatste opgave).
- Bij de invoer van een lijst controleert `parseSetInput` lege en ongeldige invoer; bij een getal gebruikt het lab de exacte rekencontrole (`checkNumber`, op basis van `checkArithmeticInput`).

De vier opgaven gebruiken telkens A = {2, 4, 6, 8} en B = {3, 6, 9}, behalve opgave 4 waar B = {2, 4}.

**1. Doorsnede (membership)**

- Vraag: “Zit 6 in A ∩ B?”
- Keuze: **Ja**.
- Waarom: 6 zit in A en in B, dus 6 ∈ A ∩ B. Het juiste antwoord is Ja.
- Typische fout: **Nee** als de leerling ∩ verwart met “alleen in A” of enkel kijkt naar de getallen die verschillend zijn. De hint vraagt de getallen te zoeken die in A én in B zitten.

**2. Unie (list)**

- Vraag: “Schrijf A ∪ B als een lijst getallen.”
- Juist antwoord: `2, 3, 4, 6, 8, 9`.
- Waarom: A ∪ B bevat alle getallen uit A of B, elk maar één keer. 6 staat in beide verzamelingen en wordt maar één keer genoteerd.
- Typische fout: `2, 3, 4, 8, 9` (6 vergeten omdat het in beide staat) of `2, 4, 6, 8` (alleen A overgeschreven). Een `6` twee keer noteren wordt genegeerd, maar is niet nodig.

**3. Verschil (list)**

- Vraag: “Schrijf A \ B als een lijst getallen.”
- Juist antwoord: `2, 4, 8`.
- Waarom: A \ B bevat de getallen uit A die niet in B zitten. 6 zit ook in B en valt weg.
- Typische fout: `2, 3, 4, 6, 8, 9` (de unie gegeven) of `6` (de doorsnede gegeven). De hint herinnert eraan dat je alleen uit A vertrekt en de getallen van B weglaat.

**4. Deelverzameling (subset)**

- Vraag: “Is B ⊂ A?” met A = {2, 4, 6, 8} en B = {2, 4}.
- Keuze: **Ja**.
- Waarom: elk getal van B (2 en 4) zit ook in A, dus B ⊂ A.
- Typische fout: **Nee** als de leerling denkt dat A en B evenveel elementen moeten hebben of de vraag als A ⊂ B leest. De hint zegt dat je elk getal van B in A controleert.

## B2 · Verplichte opdrachten

**1. Delers en veelvouden**

*Opdracht:* “A is de verzameling van de delers van 12: A = {1, 2, 3, 4, 6, 12}. B is de verzameling van de veelvouden van 3 tot en met 12: B = {3, 6, 9, 12}. Bepaal A ∩ B, A ∪ B en A \ B.”

Uitwerking:
- A ∩ B = {3, 6, 12}: getallen in beide lijsten.
- A ∪ B = {1, 2, 3, 4, 6, 9, 12}: alle getallen uit A of B, elk één keer.
- A \ B = {1, 2, 4}: getallen uit A die niet in B zitten (3, 6 en 12 zitten ook in B en vallen weg).
- Controle: |A| = 6, |B| = 4 en |A ∩ B| = 3, dus |A ∪ B| = 6 + 4 − 3 = 7. Klopt met zeven getallen in de unie.

**2. Deelverzamelingen**

*Opdracht:* “Gegeven A = {2, 4, 6, 8} en B = {2, 4}. Vul aan met ⊂ of ⊄: {2, 4} … A; B … A; A … B; {6} … B. Verklaar telkens.”

Uitwerking:
- {2, 4} ⊂ A: 2 en 4 zitten beide in A.
- B ⊂ A: B = {2, 4}, en beide getallen zitten in A.
- A ⊄ B: 6 en 8 zitten in A maar niet in B.
- {6} ⊄ B: 6 zit niet in B = {2, 4}.

**3. Getallenverzamelingen**

*Opdracht:* “Vul in met ∈ of ∉: −3 … ℕ; −3 … ℤ; 1/2 … ℚ; 0,75 … ℤ; 5 … ℚ; 0 … ℕ. Leg uit waarom ℕ ⊂ ℤ ⊂ ℚ.”

Uitwerking:
- −3 ∉ ℕ, want ℕ = {0, 1, 2, 3, …} bevat geen negatieve getallen.
- −3 ∈ ℤ, want ℤ bevat alle gehele getallen, ook negatieve.
- 1/2 ∈ ℚ, want 1/2 is een breuk van gehele getallen met noemer 2 ≠ 0.
- 0,75 ∉ ℤ, want 0,75 = 3/4 is geen geheel getal.
- 5 ∈ ℚ, want 5 = 5/1 is een breuk met noemer 1.
- 0 ∈ ℕ, want ℕ begint bij 0.
- ℕ ⊂ ℤ: elk natuurlijk getal is een geheel getal. ℤ ⊂ ℚ: elk geheel getal n kun je schrijven als n/1. Omgekeerd geldt niet: −3 ∈ ℤ maar −3 ∉ ℕ; 1/2 ∈ ℚ maar 1/2 ∉ ℤ.

**4. Sportclub**

*Opdracht:* “In een sportclub van 40 leden spelen 24 leden voetbal (V), 16 leden tennis (T) en 8 leden spelen beide sporten. (a) Hoeveel leden spelen minstens één van de twee sporten? (b) Hoeveel leden spelen geen van beide? (c) Hoeveel leden spelen alleen tennis?”

Uitwerking:
- (a) |V ∪ T| = |V| + |T| − |V ∩ T| = 24 + 16 − 8 = 32 leden.
- (b) Geen van beide: 40 − 32 = 8 leden (het complement van V ∪ T binnen de club).
- (c) Alleen tennis: |T| − |V ∩ T| = 16 − 8 = 8 leden.
- Controle met de vier regio’s: alleen voetbal 24 − 8 = 16; beide 8; alleen tennis 8; geen van beide 8. Samen: 16 + 8 + 8 + 8 = 40. Klopt.

**5. Foutenanalyse**

*Opdracht:* “Een leerling zegt: ‘Als A = {1, 2, 3} en B = {2, 3, 4}, dan is A ∩ B = {2, 3} en A \ B = {1, 3}.’ Heeft de leerling gelijk? Welke fout wordt gemaakt? Verbeter beide resultaten.”

Uitwerking:
- A ∩ B = {2, 3} is juist: 2 en 3 zitten in A én in B.
- A \ B = {1, 3} is fout. A \ B bevat alleen de elementen van A die niet in B zitten. 1 zit niet in B, maar 3 zit wel in B en moet wegvallen. Het juiste antwoord is A \ B = {1}.
- De leerling heeft waarschijnlijk het getal 2 uit A weggelaten (omdat het in B zit) maar 3 laten staan; hij paste de regel “alles wat in B zit weg” niet volledig toe.

**6. Venndiagram tekenen**

*Opdracht:* “Teken een venndiagram voor A = {1, 2, 4, 5} en B = {2, 3, 4, 6}. Schrijf elk getal in de juiste regio (alleen A, A en B, alleen B). Welke getallen staan in A ∩ B? En in A ∪ B?”

Uitwerking:
- Alleen A: {1, 5}.
- In A en B (doorsnede): {2, 4}.
- Alleen B: {3, 6}.
- A ∩ B = {2, 4}.
- A ∪ B = {1, 2, 3, 4, 5, 6}: alle getallen uit beide cirkels samen (6 getallen).
- Controle: |A| = 4, |B| = 4, |A ∩ B| = 2, dus |A ∪ B| = 4 + 4 − 2 = 6. Klopt.

**Criteria voor open werk (B2):**

- Elke verzameling staat tussen accolades, zonder dubbele elementen; de getallen zijn correct overgenomen.
- Bij ∩ controleert de leerling dat een getal in beide verzamelingen zit.
- Bij ∪ noteert de leerling elk getal één keer.
- Bij \ vertrekt de leerling van de eerste verzameling en laat hij alle elementen van de tweede weg.
- Bij ⊂ controleert de leerling elk element van de eerste verzameling in de tweede.
- Een tekening toont twee overlappende cirkels in een rechthoek, met A en B benoemd en elk element in de juiste regio.
- De leerling controleert zijn antwoord met |A ∪ B| = |A| + |B| − |A ∩ B| of met de som van de regio’s.

## B2 · Sneller klaar?

*Opdracht:* “Binnen een universum van 25 elementen geldt: |A| = 14, |B| = 11 en |A ∩ B| = 4. Bereken |A ∪ B|, |A \ B| en het aantal elementen buiten A ∪ B. Controleer met de vier regio’s van het venndiagram.”

Uitwerking:
- |A ∪ B| = |A| + |B| − |A ∩ B| = 14 + 11 − 4 = 21.
- |A \ B| = |A| − |A ∩ B| = 14 − 4 = 10.
- Buiten A ∪ B (het complement van de unie): 25 − 21 = 4.
- Controle met de vier regio’s: alleen A 10; beide 4; alleen B 11 − 4 = 7; buiten 4. Samen: 10 + 4 + 7 + 4 = 25. Klopt.

## C1 · Exitticket

Vraag: “A = {1, 3, 5, 7, 9} en B = {3, 5, 8}. Wat is A \ B?”

**Juiste keuze: keuze 3** — `{1, 7, 9}` (index 2 in de lesdata).

Motivering: A \ B bevat de elementen van A die niet in B zitten. 3 en 5 zitten ook in B en vallen weg. 1, 7 en 9 zitten alleen in A. Dus A \ B = {1, 7, 9}. Controle: A ∩ B = {3, 5} en {1, 7, 9} samen vormen A = {1, 3, 5, 7, 9}.

| Keuze | Antwoord | Duiding van de fout |
| :---: | --- | --- |
| 1 | `{1, 3, 5, 7, 9}` | **Fout:** de leerling schrijft gewoon A over en verwijdert de elementen van B niet (verschil vergeten). |
| 2 | `{3, 5}` | **Fout:** de leerling berekent de doorsnede A ∩ B in plaats van het verschil A \ B. |
| 3 | **`{1, 7, 9}`** | **Juist:** de elementen van A die niet in B zitten (3 en 5 vallen weg). |
| 4 | `{8}` | **Fout:** de leerling neemt B \ A (de elementen van B die niet in A zitten), dus hij verwisselt de volgorde van het verschil. |

## C2 · Doelen

Doel 1: “Ik kan herkennen of een getal tot een verzameling behoort en dat noteren met ∈ of ∉.”

- Bewijs: B1 opgave 1 (6 ∈ A ∩ B? Ja) en opgave 4 (B ⊂ A? Ja); B2 opgave 3 (invullen met ∈ en ∉ voor ℕ, ℤ en ℚ); C1 (het juiste verschil bepalen).

Doel 2: “Ik kan de doorsnede, unie en het verschil van twee verzamelingen berekenen en in een venndiagram aanduiden.”

- Bewijs: B1 opgaven 1, 2 en 3 (doorsnede, unie en verschil met het venndiagram); B2 opgaven 1, 4 en 6 (berekenen en tekenen); B2 Sneller klaar (regio’s van het venndiagram).

Doel 3: “Ik kan controleren of een verzameling een deelverzameling van een andere is en mijn antwoord motiveren.”

- Bewijs: B1 opgave 4 (B ⊂ A met uitleg); B2 opgave 2 (vier uitspraken met ⊂ en ⊄ en verklaring); de controle met de regio’s in B2 opgave 6 en Sneller klaar.
