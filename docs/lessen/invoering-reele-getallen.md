# Invoering van de reële getallen

Leerplandoel: LPD 5 · Invoering van de reële getallen
Geldt voor: 2e graad doorstroomfinaliteit · B+S'' (5 uur) (`II-WisS''-d:5`, zie `src/data/leerplandoelen.js`).

- **Bordtitel:** Waarom heb je naast breuken ook reële getallen nodig op de getallenas?
- **Lesdata:** `src/lessons/invoering-reele-getallen.js`
- **Route na integratie:** `/stem/lessen/invoering-reele-getallen/`
- **Tijd:** A 15 min · B 30 min · C 5 min
- **Opgelet voor de integratie:** de les-id bevat de letter `ë`. De huidige gedeelde regel in `scripts/lesson-contract.mjs` (`/^lessen\/[a-z0-9-]+\/$/`) en `scripts/demo.test.mjs` laat geen `ë` toe in een lespad. Die regels moeten door de hoofdagent verbreed worden naar bv. `/^lessen\/[\p{L}\p{N}-]+\/$/u`.

## Benodigde middelen

- **Projectie:** een computer met browser en beamer of groot scherm voor het ABC-bord.
- **Voor de leerlingen:** schrift en schrijfgerei.
- **Optioneel:** een rekenmachine om de benaderingen van √2, √3, π en 22/7 te controleren. De les werkt zonder rekenmachine.
- **Niet nodig:** handboek of GeoGebra. Het lab controleert een decimaal getal met een vaste voorwaarde.

## A1 · Voorkennis

**1. Schrijf 3/4, 1/5 en 7/8 als decimaal getal. Welke noemers hebben deze breuken? Wat valt je op?**

*Modelantwoord:* 3/4 = 0,75; 1/5 = 0,2; 7/8 = 0,875. De noemers zijn 4 = 2², 5 en 8 = 2³: ze hebben alleen de priemfactoren 2 en/of 5. Daardoor stopt de decimale vorm.

**2. Ligt √2 tussen 1,4 en 1,5? Leg uit door te kwadrateren.**

*Modelantwoord:* Ja. 1,4² = 1,96 en 1,5² = 2,25. Omdat 1,96 < 2 < 2,25 en de vierkantswortel voor positieve getallen stijgt, is 1,4 < √2 < 1,5.

## A2 · Presentatie

De presentatie bevat acht dia’s:

1. **Invoering van de reële getallen** (`title`) — van breuken en decimale vormen naar de volledige getallenas.
2. **Wat is 1/3 als decimaal getal?** (`predict`) — 1/3 = 0,333… De rest bij deling door 3 blijft 1: 10 : 3 = 3 rest 1, en opnieuw. Het cijfer 3 herhaalt zich oneindig.
3. **Eindige en oneindige decimale vorm** (`steps`):
   - Eindig: de noemer (na vereenvoudigen) heeft alleen priemfactoren 2 en/of 5. Voorbeelden: 1/4 = 0,25; 7/20 = 0,35; 3/8 = 0,375.
   - Oneindig repeterend bij andere noemers: 1/3 = 0,333…; 1/6 = 0,1666…; 1/7 = 0,142857142857…
   - Het repeterende blok van 1/7 is 142857 (6 cijfers); de periode is de lengte van dat blok.
   - Ook een eindige decimaal past bij een repeterend blok: 1/4 = 0,25000… Elk rationaal getal heeft dus een eindige of oneindig repeterende decimale vorm.
4. **1/7 als decimaal getal** (`equation-solver`, 4 stappen):
   - `\(1 : 7 = 0\ \text{rest}\ 1\)`: noteer 0 en werk verder met rest 1.
   - `\(10 : 7 = 1\ \text{rest}\ 3\)`: eerste cijfer na de komma is 1.
   - `\(30 : 7 = 4\ \text{rest}\ 2\)`: tweede cijfer is 4; de resten bepalen alle volgende cijfers.
   - `\(\frac{1}{7}=0{,}142857142857\ldots\)`: de resten 1, 3, 2, 6, 4, 5 keren terug; het blok 142857 herhaalt zich oneindig.
5. **√2 op de getallenas** (`equation-solver`, 4 stappen):
   - `\(1{,}4^2 = 1{,}96 < 2\)`
   - `\(1{,}5^2 = 2{,}25 > 2\)`, dus 1,4 < √2 < 1,5.
   - `\(1{,}41^2 = 1{,}9881 < 2\)`
   - `\(1{,}42^2 = 2{,}0164 > 2\)`, dus 1,41 < √2 < 1,42; de decimalen stoppen nooit en herhalen zich niet in een vast blok: √2 is irrationaal.
6. **Rationale en irrationale getallen** (`steps`):
   - Rationale getallen ℚ: p/q met p en q geheel en q ≠ 0. Voorbeelden: 3, −7/4, 0,25, 1/3.
   - Elk rationaal getal heeft een eindige of oneindig repeterende decimale vorm.
   - Irrationele getallen: niet als breuk te schrijven, zoals √2 en π; hun decimale vorm stopt nooit en herhaalt zich niet regelmatig.
   - De reële getallen ℝ zijn de rationale samen met de irrationale getallen: samen vullen ze de getallenas volledig; tussen twee verschillende reële getallen ligt altijd nog een reëel getal.
7. **Waarom is √2 geen breuk?** (`equation-solver`, 4 stappen):
   - `\(\sqrt{2}=\frac{p}{q}\)`: veronderstel het tegendeel, met p en q geheel, q ≠ 0 en ggd(p, q) = 1.
   - `\(2=\frac{p^2}{q^2}\ \Rightarrow\ p^2=2q^2\)`: kwadrateer en vermenigvuldig met q².
   - `\(p^2\ \text{is even}\ \Rightarrow\ p\ \text{is even}\)`: want het kwadraat van een oneven getal is oneven; schrijf p = 2k.
   - `\(4k^2=2q^2\ \Rightarrow\ q^2=2k^2\ \Rightarrow\ q\ \text{is even}\)`: p en q zijn beide even, tegenspraak met ggd(p, q) = 1. Dus √2 is niet rationaal.
8. **Is 0,999… gelijk aan 1?** (`equation-solver`, 4 stappen):
   - `\(x = 0{,}999\ldots\)`
   - `\(10x = 9{,}999\ldots = 9 + x\)`: vermenigvuldig met 10, de komma schuift één plaats op.
   - `\(9x = 9\)`: trek x van beide leden af.
   - `\(x = 1\)`: 0,999… en 1 zijn twee schrijfwijzen van hetzelfde getal.

## B1 · Leerlab

Het lab **Breuken en decimale vormen** is van het type `logic` en heeft vijf opgaven.

**1. Elke breuk heeft een eindige decimale vorm.** (`statement`)
- Juiste keuze: **Niet altijd waar** (index 1).
- Uitleg: 1/3 = 0,333… heeft geen eindige decimale vorm. Een breuk heeft pas een eindige decimale vorm als de noemer (na vereenvoudiging) alleen factoren 2 en/of 5 bevat.
- Typische fout: *Altijd waar* kiezen omdat 1/2, 1/4 en 1/5 eindig zijn; 1/3 en 1/7 zijn tegenvoorbeelden.

**2. √2 is een rationaal getal.** (`statement`)
- Juiste keuze: **Nooit waar** (index 2).
- Uitleg: het bewijs uit het ongerijmde toont dat √2 niet als breuk p/q met gehele p en q te schrijven is. √2 is irrationaal.
- Typische fout: *Niet altijd waar* kiezen alsof de waarheid van √2 afhangt van het geval; √2 is één vast getal en de uitspraak is eenvoudig onwaar (nooit waar).

**3. Geef een rationaal getal tussen 1/3 en 0,34.** (`counterexample`)
- Wat de leerling doet: een getal typen in **Jouw getal**; het lab controleert `n > 1/3 and n < 0.34`.
- Juist antwoord: bv. **0,334** (ook 167/500 of 0,335): 0,333… < 0,334 < 0,34. Elk decimaal getal is rationaal: 0,334 = 334/1000 = 167/500.
- Typische fout: **0,333** typen: 0,333 = 333/1000 en 1/3 = 0,3333…, dus 0,333 is kleiner dan 1/3 en ligt niet tussen de grenzen. Het lab antwoordt dan “Niet juist.” en toont de hint.

**4. Bij 0,999… hoort het getal 1.** (`statement`)
- Juiste keuze: **Altijd waar** (index 0).
- Uitleg: stel x = 0,999…; dan 10x = 9,999… = 9 + x, dus 9x = 9 en x = 1.
- Typische fout: *Niet altijd waar* kiezen omdat “0,999…” kleiner lijkt dan 1 bij het eerste cijfer; het getal heeft echter oneindig veel negens en is exact gelijk aan 1.

**5. Orden de stappen om 1/7 als repeterende decimaal te berekenen.** (`order`)
- Juiste volgorde:
  1. Noteer de rest bij 1 : 7 = 0: de rest is 1.
  2. Vermenigvuldig de rest met 10 en deel opnieuw: 10 : 7 = 1, rest 3. Schrijf 1 na de komma.
  3. Herhaal met de resten: 30 : 7 = 4 rest 2; 20 : 7 = 2 rest 6; 60 : 7 = 8 rest 4; 40 : 7 = 5 rest 5; 50 : 7 = 7 rest 1.
  4. De rest 1 keert terug, dus het blok 142857 herhaalt zich: 1/7 = 0,142857142857…
- Uitleg: de cijfers zijn de quotiënten 1, 4, 2, 8, 5, 7; de resten 1, 3, 2, 6, 4, 5 herhalen zich, dus de periode is 6.
- Typische fout: de laatste stap (conclusie over het herhalende blok) vooraan zetten of de rest niet met 10 vermenigvuldigen.

## B2 · Verplichte opdrachten

**1. Schrijf als decimaal getal en geef aan of de decimale vorm eindig is of oneindig repeterend. Noteer het repeterende blok: 3/8; 5/6; 2/11.**

*Uitwerking:*
- 3/8 = 0,375: **eindig** (noemer 8 = 2³).
- 5/6 = 0,8333… = 0,8(3): **oneindig repeterend**, repeterend blok **3** (noemer 6 = 2 · 3).
- 2/11 = 0,181818… = 0,(18): **oneindig repeterend**, repeterend blok **18** (noemer 11).

**2. Toon aan dat 1/13 een repeterende decimale heeft en bepaal de periode. Bereken de resten stap voor stap.**

*Uitwerking:* Lange deling van 1 door 13:
- 1 : 13 = 0 rest 1 → het geheel deel is 0; werk verder met rest 1.
- 10 : 13 = 0 rest 10 → eerste cijfer na de komma: 0.
- 100 : 13 = 7 rest 9 → tweede cijfer: 7.
- 90 : 13 = 6 rest 12 → derde cijfer: 6.
- 120 : 13 = 9 rest 3 → vierde cijfer: 9.
- 30 : 13 = 2 rest 4 → vijfde cijfer: 2.
- 40 : 13 = 3 rest 1 → zesde cijfer: 3.
De rest 1 keert terug, dus het blok van cijfers na de komma is **076923** en de periode is **6**: 1/13 = 0,076923076923… De cyclus van resten is 1 → 10 → 9 → 12 → 3 → 4 → 1.

**3. Leg uit waarom 1/6 = 0,1666… en 1/12 = 0,08333… repeterend zijn. Welke noemers geven een eindige decimale vorm?**

*Uitwerking:* 6 = 2 · 3 en 12 = 2² · 3. Beide noemers hebben de priemfactor 3, die geen 2 en geen 5 is. Daardoor stopt de deling niet en herhaalt het cijfer 6 of 3 zich: 1/6 = 0,1(6) en 1/12 = 0,08(3).
Een breuk heeft een eindige decimale vorm als de noemer na vereenvoudiging alleen priemfactoren 2 en/of 5 bevat, dus noemer `\(2^a \cdot 5^b\)`. Voorbeeld: 3/12 = 1/4 = 0,25 (eerst vereenvoudigen: de factor 3 verdwijnt).

**4. Bewijs dat 0,272727… gelijk is aan 3/11.**

*Uitwerking:* Stel x = 0,272727…
Dan is 100x = 27,272727… = 27 + x.
Dus 99x = 27 en x = 27/99 = 3/11 (teller en noemer gedeeld door 9). Controle: 3 : 11 = 0 rest 3; 30 : 11 = 2 rest 8; 80 : 11 = 7 rest 3: het blok 27 herhaalt.

**5. Plaats √2, √3, π en 22/7 op de getallenas. Welke zijn rationaal en welke irrationaal? Geef van elk een benadering in twee decimalen en controleer √2 en √3 met kwadrateren.**

*Uitwerking:*
- √2 ≈ 1,41: **irrationaal**. Controle: 1,41² = 1,9881 < 2 en 1,42² = 2,0164 > 2, dus 1,41 < √2 < 1,42.
- √3 ≈ 1,73: **irrationaal**. Controle: 1,73² = 2,9929 < 3 en 1,74² = 3,0276 > 3, dus 1,73 < √3 < 1,74.
- π ≈ 3,14: **irrationaal**.
- 22/7 = 3,142857…: **rationaal** (een breuk van twee gehele getallen). Het is een benadering van π, maar 22/7 ≠ π (π ≈ 3,141592…).
Volgorde op de getallenas: √2 < √3 < π < 22/7 (≈ 1,41 < 1,73 < 3,14 < 3,142857…).

**6. Foutenanalyse in een context: Een werkblad vraagt om een getal tussen 1/3 en 0,34. Een leerling kiest 0,333. Is dat juist? En 334/1000? Leg uit.**

*Uitwerking:*
- 0,333 = 333/1000 is **niet** juist. Vergelijk met 1/3: 1/3 = 0,3333… en dus 0,333 < 1/3. Controle zonder decimaal: 333 · 3 = 999 < 1000 = 1 · 1000, dus 333/1000 < 1/3.
- 334/1000 = 0,334 is **wel** juist: 1/3 = 0,3333… < 0,334 < 0,34. Vereenvoudigd is 334/1000 = 167/500.

## B2 · Sneller klaar?

**Is het getal 0,142857142857… gelijk aan 1/7? Bewijs met x = 0,142857142857….**

*Uitwerking:* Stel x = 0,142857142857…
Dan is 1 000 000x = 142 857,142857142857… = 142 857 + x.
Dus 999 999x = 142 857 en x = 142 857 / 999 999.
Omdat 142 857 · 7 = 999 999, is x = 1/7. Dus ja, 0,142857142857… = 1/7.

## C1 · Exitticket

**Vraag:** Welke uitspraak over decimale vormen is waar?

**Keuzes:**
1. Elk rationaal getal heeft een eindige decimale vorm.
2. Het getal 0,123123123… is rationaal: het is gelijk aan 123/999 = 41/333.
3. √2 is rationaal, want 1,414 = 1414/1000.
4. π is rationaal, want 22/7 benadert π.

**Juist antwoord:** optie 2 (index 1).
- Uitleg: stel x = 0,123123123…; dan 1000x = 123,123123… = 123 + x, dus 999x = 123 en x = 123/999 = 41/333. Een rationaal getal mag dus ook een oneindig repeterende decimale vorm hebben.

**Waarom de andere opties fout zijn:**
- **Optie 1:** niet waar: 1/3 = 0,333… is rationaal maar heeft geen eindige decimale vorm; de leerling verwart “rationaal” met “eindig decimaal”.
- **Optie 3:** 1,414 is slechts een benadering van √2: 1,414² = 1,999396 ≠ 2. Dat √2≈1,414 rationaal is, bewijst niets over √2 zelf; √2 is irrationaal.
- **Optie 4:** 22/7 = 3,142857… is een rationale benadering van π ≈ 3,141592…, maar niet gelijk aan π. De leerling verwart “benaderen” met “gelijk zijn”; π is irrationaal.

## C2 · Doelen

| “Ik kan …”-doel | Bewijs uit B of C |
| --- | --- |
| Ik kan breuken omzetten in een eindige of oneindig repeterende decimale vorm en het repeterende blok herkennen. | B1 opgaven 1, 4 en 5 (1/3, 0,999… en 1/7); B2 opdrachten 1–4 (3/8, 5/6, 2/11, 1/13, 1/6, 1/12, 0,2727…); B2 extra (0,142857… = 1/7); C1 optie 2. |
| Ik kan rationale en irrationale getallen onderscheiden en op de getallenas situeren. | B1 opgave 2 en 3 (√2 irrationaal; 0,334 rationaal); B2 opdracht 5 (√2, √3, π, 22/7 ordenen en vergelijken); C1 opties 3 en 4. |
| Ik kan uitleggen waarom √2 niet als breuk te schrijven is en waarom de reële getallen de getallenas vervolledigen. | B1 opgave 2; A2-dia’s 5–7 (benadering en bewijs uit het ongerijmde); B2 opdracht 5 (benadering met kwadrateren). |
