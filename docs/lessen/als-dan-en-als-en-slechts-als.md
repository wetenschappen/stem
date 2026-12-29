# Als-dan en als-en-slechts-als

Leerplandoel: LPD 6 · Als-dan en als-en-slechts-als
Geldt voor: 1e graad A-stroom (`I-Wis-a:6`, zie `src/data/leerplandoelen.js`).

- **Bordtitel:** Wanneer geldt “als p, dan q” en wanneer heb je “als en slechts als” nodig?
- **Lesdata:** `src/lessons/als-dan-en-als-en-slechts-als.js`
- **Route na integratie:** `/stem/lessen/als-dan-en-als-en-slechts-als/`
- **Tijd:** A 15 min · B 30 min · C 5 min

## Benodigde middelen

- **Projectie:** een computer met browser en beamer of groot scherm voor het ABC-bord.
- **Voor de leerlingen:** schrift en schrijfgerei. Eigen toestellen zijn niet nodig.
- **Niet nodig:** rekenmachine, handboek, GeoGebra of internet.
- Het lab werkt volledig met klikken en typen op het bord; de leerlingen noteren hun tegenvoorbeelden en redeneringen in hun schrift.

## A1 · Voorkennis

**1. Wanneer is een geheel getal deelbaar door 2, door 3 en door 5? Geef bij elk een voorbeeld en een niet-voorbeeld.**

*Modelantwoord:* Deelbaar door 2: het getal is even, bv. 14; 15 is niet deelbaar door 2. Deelbaar door 3: de som van de cijfers is deelbaar door 3, bv. 27 (2 + 7 = 9); 25 is niet deelbaar door 3. Deelbaar door 5: het getal eindigt op 0 of 5, bv. 35; 32 is niet deelbaar door 5.

**2. Bekijk: “Als een figuur een vierkant is, dan heeft het vier zijden.” Wat is het gegeven en wat is het gevolg? Is de omgekeerde uitspraak “Als een figuur vier zijden heeft, dan is het een vierkant” altijd waar? Leg uit.**

*Modelantwoord:* Het gegeven is “de figuur is een vierkant” en het gevolg is “de figuur heeft vier zijden”. De omgekeerde uitspraak is niet altijd waar: een rechthoek heeft vier zijden maar is geen vierkant, omdat niet alle zijden even lang zijn.

## A2 · Presentatie

De presentatie bevat zeven dia’s:

1. **Als-dan en als-en-slechts-als** (`title`) — kader: wat een implicatie zegt, wat de omkering niet zegt en wanneer een equivalentie nodig is.
2. **Klopt de omkering?** (`predict`) — vraag: een getal is deelbaar door 6, dus door 3; geldt het omgekeerd? Onthuld antwoord: nee, 3 is deelbaar door 3 maar niet door 6; 3 is een tegenvoorbeeld.
3. **De implicatie p ⇒ q** (`equation-solver`, 4 stappen):
   - `\(p \Rightarrow q\)`: als p, dan q; p is het gegeven, q is het gevolg. `\(6 \mid n\)` betekent: 6 is een deler van n.
   - `\(6 \mid n \Rightarrow 3 \mid n\)`: waar, want 6 = 2 · 3.
   - `\(3 \mid n \Rightarrow 6 \mid n\)`: de omgekeerde implicatie is niet altijd waar: 3 is deelbaar door 3 maar niet door 6.
   - `\(n = 3:\ 3 \mid 3 \text{ en } 3 \nmid 6\)`: één tegenvoorbeeld weerlegt de omkering.
4. **Wanneer is een implicatie onwaar?** (`steps`) — een implicatie p ⇒ q is alleen onwaar als p waar is en q onwaar. Is p onwaar, dan is de implicatie altijd waar. Om te weerleggen zoek je één geval met p waar en q onwaar (tegenvoorbeeld). De omgekeerde implicatie q ⇒ p hoort er niet automatisch bij.
5. **De equivalentie p ⇔ q** (`equation-solver`, 4 stappen):
   - `\(p \Leftrightarrow q\)`: p als en slechts als q: zowel p ⇒ q als q ⇒ p.
   - `\(10 \mid n \Leftrightarrow 2 \mid n \land 5 \mid n\)`: deelbaar door 10 als en slechts als deelbaar door 2 én door 5.
   - `\(10 \mid n \Rightarrow 2 \mid n \land 5 \mid n\)`: want 10 = 2 · 5.
   - `\(2 \mid n \land 5 \mid n \Rightarrow 10 \mid n\)`: omgekeerd is n dan een veelvoud van 10.
6. **Uitgewerkt voorbeeld: een equivalentie weerleggen** (`equation-solver`, 4 stappen):
   - `\(8 \mid n \Leftrightarrow 2 \mid n \land 4 \mid n\)`: klopt deze equivalentie? Controleer beide richtingen.
   - `\(8 \mid n \Rightarrow 2 \mid n \land 4 \mid n\)`: waar, want als n = 8k, dan is n = 2(4k) en n = 4(2k).
   - `\(n = 4\)`: 4 is deelbaar door 2 en door 4: de rechterkant is waar.
   - `\(8 \nmid 4\)`: de linkerkant is onwaar. De equivalentie is niet altijd waar; 4 is een tegenvoorbeeld.
7. **Zo beoordeel je een uitspraak** (`steps`) — gegeven en gevolg benoemen; bij “als p, dan q” een geval met p waar en q onwaar zoeken; zonder tegenvoorbeeld een eigenschap of algemene redenering geven; bij “p als en slechts als q” beide richtingen controleren; besluiten met altijd waar, niet altijd waar of nooit waar.

## B1 · Leerlab

Het lab **Beoordeel de uitspraken** is van het type `logic` en heeft vier opgaven.

**1. Als een getal deelbaar is door 6, dan is het deelbaar door 3.**
- Wat de leerling doet: één keuze maken uit *Altijd waar / Niet altijd waar / Nooit waar*.
- Juiste keuze: **Altijd waar** (index 0).
- Uitleg: elk veelvoud van 6 is `\(6k = 3 \cdot (2k)\)`, dus altijd deelbaar door 3.
- Typische fout: *Niet altijd waar* kiezen door te denken dat je een getal als 6 moet testen op 3 (6 is wel deelbaar door 3). De eigenschap 6 = 2 · 3 geldt voor elk veelvoud van 6.

**2. Als een getal deelbaar is door 3, dan is het deelbaar door 6.**
- Wat de leerling doet: één keuze maken uit *Altijd waar / Niet altijd waar / Nooit waar*.
- Juiste keuze: **Niet altijd waar** (index 1).
- Uitleg: 3 is deelbaar door 3, maar niet door 6. De omkering van “6 ⇒ 3” is dus niet altijd waar: 3 is een tegenvoorbeeld.
- Typische fout: *Altijd waar* kiezen door de omkering met de oorspronkelijke implicatie te verwarren, of *Nooit waar* kiezen hoewel 6 wel aan beide voorwaarden voldoet.

**3. Geef een getal dat deelbaar is door 4, maar niet door 6.**
- Wat de leerling doet: een getal typen in het veld **Jouw getal** (decimalen met komma of punt, minteken mag) en op *Controleer* drukken. Het lab evalueert de voorwaarde `n mod 4 == 0 and n mod 6 != 0`.
- Juist antwoord: bv. **4** (ook 8, 16, 20, −4, …). 4 is deelbaar door 4 en niet door 6.
- Typische fout: **12** typen: 12 is deelbaar door 4 én door 6, dus het is geen tegenvoorbeeld. Het lab antwoordt dan “Niet juist.” en toont de hint.

**4. Een getal is deelbaar door 10 als en slechts als het deelbaar is door 2 en door 5.**
- Wat de leerling doet: één keuze maken uit *Altijd waar / Niet altijd waar / Nooit waar*.
- Juiste keuze: **Altijd waar** (index 0).
- Uitleg: als `\(10 \mid n\)`, dan is `\(n = 10k = 2(5k) = 5(2k)\)`, dus deelbaar door 2 en door 5. Omgekeerd: als 2 | n en 5 | n, dan is n een veelvoud van `\(\operatorname{kgv}(2,5)=10\)`. Beide richtingen gelden.
- Typische fout: *Niet altijd waar* kiezen door alleen de richting 2 en 5 ⇒ 10 in twijfel te trekken (bv. denken dat 2 · 5 niet genoeg is). Omdat 2 en 5 onderling ondeelbaar zijn, klopt de omkering wel.

## B2 · Verplichte opdrachten

**1. Bepaal of de uitspraak altijd waar, niet altijd waar of nooit waar is: “Als een getal deelbaar is door 12, dan is het deelbaar door 4 en door 6.” Motiveer.**

*Uitwerking:* **Altijd waar.** Als 12 | n, dan is n = 12k. Dan is n = 4 · (3k) en n = 6 · (2k), dus 4 | n en 6 | n.

**2. Bepaal of de uitspraak altijd waar, niet altijd waar of nooit waar is: “Als een getal deelbaar is door 4 en door 6, dan is het deelbaar door 24.” Geef bij “niet altijd waar” een tegenvoorbeeld.**

*Uitwerking:* **Niet altijd waar.** Tegenvoorbeeld: n = 12. 12 = 4 · 3 en 12 = 6 · 2, dus 12 is deelbaar door 4 en door 6, maar 12 is niet deelbaar door 24. De oorzaak: 4 en 6 hebben de gemeenschappelijke factor 2; het kleinste gemeenschappelijke veelvoud is 12, niet 4 · 6 = 24.

**3. Schrijf van “Als een driehoek gelijkbenig is, dan heeft hij twee gelijke hoeken.” de omgekeerde implicatie op en beoordeel beide implicaties.**

*Uitwerking:* De omgekeerde implicatie is: “Als een driehoek twee gelijke hoeken heeft, dan is hij gelijkbenig.”
- De oorspronkelijke implicatie is waar: in een gelijkbenige driehoek zijn de basishoeken (de hoeken tegenover de gelijke zijden) gelijk.
- De omgekeerde implicatie is ook waar: gelijke hoeken liggen in een driehoek tegenover gelijke zijden, dus twee gelijke hoeken geven twee gelijke zijden.
- In dit voorbeeld zijn beide richtingen waar, dus de implicatie en haar omkering zijn hier gelijkwaardig. Dat is niet altijd zo: bij “als een getal deelbaar is door 6, dan door 3” is de omkering niet waar (tegenvoorbeeld 3).

**4. Een geheel getal is een veelvoud van 6 als en slechts als het een veelvoud is van 2 en van 3. Leg beide richtingen uit.**

*Uitwerking:* **Altijd waar.**
- `\(6 \mid n \Rightarrow 2 \mid n \land 3 \mid n\)`: als n = 6k, dan n = 2(3k) = 3(2k).
- `\(2 \mid n \land 3 \mid n \Rightarrow 6 \mid n\)`: n is een veelvoud van 2 en van 3. Omdat 2 en 3 geen gemeenschappelijke deler groter dan 1 hebben, is n een veelvoud van `\(\operatorname{kgv}(2,3)=6\)`.

**5. Context: Op een muziekplatform staat: “Je krijgt korting als en slechts als je minstens 30 liedjes hebt beluisterd én je account minstens 1 maand oud is.” Welke twee voorwaarden horen bij “korting krijgen”? Is “korting krijgen ⇒ minstens 30 liedjes beluisterd” waar? En “minstens 30 liedjes beluisterd ⇒ korting krijgen”? Leg uit.**

*Uitwerking:* De twee voorwaarden zijn: (1) minstens 30 liedjes beluisterd én (2) je account is minstens 1 maand oud.
- “Korting krijgen ⇒ minstens 30 liedjes beluisterd” is **waar**: bij een equivalentie geldt beide richtingen, dus ook dat je aan elke voorwaarde voldoet.
- “Minstens 30 liedjes beluisterd ⇒ korting krijgen” is **niet altijd waar**: je hebt ook een account dat minstens 1 maand oud is. Voorbeeld: iemand beluisterde 40 liedjes maar zijn account is 2 weken oud: hij krijgt geen korting.

**6. Foutenanalyse: Een leerling schrijft: “Als n deelbaar is door 4, dan is n deelbaar door 2. Dus als n deelbaar is door 2, dan is n deelbaar door 4.” Welke fout maakt de leerling? Geef een tegenvoorbeeld en verbeter.**

*Uitwerking:* De leerling verwisselt een implicatie met haar omkering en doet alsof beide equivalent zijn.
- De eerste implicatie is waar: als 4 | n, dan n = 4k = 2(2k), dus 2 | n.
- De omgekeerde implicatie is niet altijd waar: tegenvoorbeeld n = 6 (of 2 of 10). 6 is deelbaar door 2, maar niet door 4.
- Verbetering: uit “4 | n ⇒ 2 | n” volgt niet “2 | n ⇒ 4 | n”. Alleen de eerste implicatie geldt; voor een equivalentie zou je “deelbaar door 4 ⇔ deelbaar door 2 én nog eens deelbaar door 2” nodig hebben, en dat is niet dezelfde uitspraak.

## B2 · Sneller klaar?

**Onderzoek: is “Een getal is deelbaar door 6 als en slechts als het deelbaar is door 2 en door 3” waar? Waarom lukt dezelfde redenering niet voor “deelbaar door 24 als en slechts als deelbaar door 4 en door 6”?**

*Uitwerking:* De eerste uitspraak is **waar**: 6 = 2 · 3 en 2 en 3 zijn onderling ondeelbaar (ggd = 1), dus 2 | n en 3 | n geven samen 6 | n.
De tweede uitspraak is **niet waar**: 4 en 6 hebben de gemeenschappelijke factor 2. Hun product 4 · 6 = 24 telt die factor 2 dubbel; het kleinste gemeenschappelijke veelvoud is 12. Tegenvoorbeeld: n = 12 is deelbaar door 4 en door 6, maar niet door 24.

## C1 · Exitticket

**Vraag:** Welke uitspraak over de deelbaarheid van een geheel getal n is waar?

**Keuzes:**
1. Als 9 | n en 4 | n, dan is 36 | n.
2. Als 12 | n, dan is 24 | n.
3. Als 6 | n, dan is 18 | n.
4. Als 9 | n, dan is 6 | n.

**Juist antwoord:** optie 1 (index 0): **Als 9 | n en 4 | n, dan is 36 | n.**
- Uitleg: 9 en 4 hebben geen gemeenschappelijke deler groter dan 1 (ggd(9, 4) = 1). Als n deelbaar is door beide, is n een veelvoud van `\(\operatorname{kgv}(9,4)=36\)`. Concreet: n = 36k = 9(4k) = 4(9k).

**Waarom de andere opties fout zijn:**
- **Optie 2** (12 | n ⇒ 24 | n): de leerling verwart “deelbaar door 12” met “deelbaar door het dubbele”. Tegenvoorbeeld: n = 12 is deelbaar door 12 maar niet door 24.
- **Optie 3** (6 | n ⇒ 18 | n): de leerling denkt dat een groter veelvoud meteen volgt. Tegenvoorbeeld: n = 6 is deelbaar door 6 maar niet door 18.
- **Optie 4** (9 | n ⇒ 6 | n): de leerling verwart deelbaarheid door 9 met deelbaarheid door een kleiner getal dat geen deler van 9 is. Tegenvoorbeeld: n = 9 is deelbaar door 9 maar niet door 6 (9 = 3 · 3, niet 6 · k).

## C2 · Doelen

| “Ik kan …”-doel | Bewijs uit B of C |
| --- | --- |
| Ik kan het verschil uitleggen tussen een implicatie, de omgekeerde implicatie en een equivalentie. | B2 opdracht 3 en 4 (beide richtingen van een equivalente uitspraak) en B1 opgave 4 (10 ⇔ 2 en 5); C1 optie 1 (9 en 4 ⇒ 36). |
| Ik kan een wiskundige uitspraak beoordelen met een eigenschap of met een tegenvoorbeeld. | B1 opgaven 2 en 3 (3 als tegenvoorbeeld; gegenereerd getal bij 4 en niet 6); B2 opdracht 2 (12 als tegenvoorbeeld voor 24); C1 (de drie foute uitspraken weerleggen met 12, 6 en 9). |
| Ik kan de waarheidswaarde van deelbaarheidsuitspraken bepalen en mijn antwoord motiveren. | B1 opgaven 1 en 4 (motivering met 6 = 2 · 3 en kgv(2, 5) = 10); B2 opdrachten 1, 2, 4 en 5; C1 met volledige motivering. |
