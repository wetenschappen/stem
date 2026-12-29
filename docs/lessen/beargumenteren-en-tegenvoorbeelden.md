# Beargumenteren met eigenschappen of tegenvoorbeeld

Leerplandoel: LPD 4 · Beargumenteren met eigenschappen of tegenvoorbeeld
Geldt voor: 2e graad doorstroomfinaliteit · B+S'' (5 uur) (`II-WisS''-d:4`, zie `src/data/leerplandoelen.js`).

- **Bordtitel:** Hoe bewijs je dat een uitspraak altijd waar is of weerleg je ze met één tegenvoorbeeld?
- **Lesdata:** `src/lessons/beargumenteren-en-tegenvoorbeelden.js`
- **Route na integratie:** `/stem/lessen/beargumenteren-en-tegenvoorbeelden/`
- **Tijd:** A 15 min · B 30 min · C 5 min

## Benodigde middelen

- **Projectie:** een computer met browser en beamer of groot scherm voor het ABC-bord.
- **Voor de leerlingen:** schrift en schrijfgerei.
- **Niet nodig:** rekenmachine, handboek of GeoGebra. Het lab controleert getypte tegenvoorbeelden met een vaste voorwaarde.

## A1 · Voorkennis

**1. Is het product van twee oneven getallen oneven? Leg uit met een algemene schrijfwijze.**

*Modelantwoord:* Ja. Schrijf de oneven getallen als `\(2m+1\)` en `\(2n+1\)`. Het product is `\((2m+1)(2n+1)=4mn+2m+2n+1=2(2mn+m+n)+1\)`: 2 keer een geheel getal plus 1, dus oneven. Voorbeeld: `\(3 \cdot 5 = 15\)`.

**2. Een leerling meet de hoeken van één driehoek en vindt samen 180°. Is dat een bewijs dat de hoeken van elke driehoek samen 180° zijn? Leg uit.**

*Modelantwoord:* Nee. Eén meting bij één driehoek is een vermoeden: het maakt de uitspraak aannemelijk, maar bewijst niets voor alle driehoeken. Een bewijs redeneert voor alle gevallen, bijvoorbeeld met een algemene eigenschap.

## A2 · Presentatie

De presentatie bevat zeven dia’s:

1. **Beargumenteren met eigenschappen of tegenvoorbeeld** (`title`) — een bewering geldt voor alle gevallen; één tegenvoorbeeld weerlegt ze.
2. **Is één voorbeeld genoeg?** (`predict`) — voor n = 1, 2, 3 en 4 is n² − n gelijk aan 0, 2, 6 en 12: allemaal deelbaar door 2. Toch bewijst dat niets voor alle gehele getallen. De eigenschap n² − n = n(n − 1) toont: van twee opeenvolgende gehele getallen is er altijd één even, dus het product is altijd even.
3. **Bewering, vermoeden en tegenvoorbeeld** (`steps`):
   - Een bewering is een uitspraak die waar of onwaar is, vaak voor alle getallen of figuren: “voor elk geheel getal n …”.
   - Een vermoeden is nog niet bewezen. Voorbeelden maken het aannemelijk, maar bewijzen het niet.
   - Een tegenvoorbeeld is één geval waarvoor de voorwaarde geldt en het besluit niet. Eén tegenvoorbeeld weerlegt een universele uitspraak onmiddellijk.
   - Een bewijs met een eigenschap vertaalt de situatie naar een algemene vorm en geldt voor alle gevallen.
4. **Vier uitspraken beoordelen** (`steps`):
   - De som van twee oneven getallen is even: **waar**, want (2m+1) + (2n+1) = 2(m+n+1).
   - Alle priemgetallen zijn oneven: **niet waar**, tegenvoorbeeld 2 (priem en even).
   - Als x² > 4, dan x > 2: **niet waar**, tegenvoorbeeld x = −3, want (−3)² = 9 > 4 maar −3 > 2 is onwaar.
   - Voor elk reëel getal a is a² ≥ a: **niet waar**, tegenvoorbeeld a = 1/2, want (1/2)² = 1/4 < 1/2.
5. **Uitgewerkt bewijs: de som van twee oneven getallen is even** (`equation-solver`, 4 stappen):
   - `\(n=2m+1,\ p=2k+1\)`: m en k zijn willekeurige gehele getallen.
   - `\(n+p=(2m+1)+(2k+1)\)`
   - `\(=2m+2k+2\)`
   - `\(=2(m+k+1)\)`: m + k + 1 is een geheel getal, dus de som is even.
6. **Uitgewerkt tegenvoorbeeld: x² > 4 ⇒ x > 2?** (`equation-solver`, 4 stappen):
   - `\(x=-3\)`: kies een concreet getal.
   - `\(x^2=(-3)^2=9\)`: 9 > 4, de voorwaarde is vervuld.
   - `\(-3>2\)`: onwaar, −3 is kleiner dan 2; het gevolg is dus onwaar.
   - `\(x^2>4 \not\Rightarrow x>2\)`: één tegenvoorbeeld volstaat om de uitspraak te weerleggen.
7. **Zo schrijf je een gestructureerd argument** (`steps`): geef het gegeven (voorwaarde), de conclusie, gebruik bij een bewijs de algemene vorm (2m+1, 2k+1, x, …), kies bij een tegenvoorbeeld één concreet geval dat aan de voorwaarde voldoet maar niet aan de conclusie, en besluit met waar (bewezen) of niet altijd waar (tegenvoorbeeld).

## B1 · Leerlab

Het lab **Beoordeel of weerleg** is van het type `logic` en heeft vijf opgaven.

**1. De som van twee oneven getallen is even.** (`statement`)
- Keuzes: *Altijd waar / Niet altijd waar / Nooit waar*.
- Juiste keuze: **Altijd waar** (index 0).
- Uitleg: (2m+1) + (2k+1) = 2m + 2k + 2 = 2(m+k+1), 2 keer een geheel getal, dus altijd even.
- Typische fout: *Niet altijd waar* kiezen door aan negatieve oneven getallen te denken, maar de optelling (−3) + (−5) = −8 is ook even.

**2. Alle priemgetallen zijn oneven.** (`statement`)
- Juiste keuze: **Niet altijd waar** (index 1).
- Uitleg: 2 is een priemgetal en 2 is even. De uitspraak is dus niet altijd waar; 2 is een tegenvoorbeeld.
- Typische fout: *Altijd waar* kiezen omdat bijna alle priemgetallen die je eerst probeert (3, 5, 7, 11) oneven zijn; 2 wordt vergeten.

**3. Voor elk reëel getal n geldt: als n² > 4, dan n > 2. Geef een getal n dat de uitspraak weerlegt.** (`counterexample`)
- Wat de leerling doet: een getal typen in **Jouw getal**; het lab controleert `n^2 > 4 and n <= 2`.
- Juist antwoord: bv. **−3** (ook −4 of −5): (−3)² = 9 > 4, maar −3 ≤ 2.
- Typische fout: alleen positieve getallen proberen; voor positieve n met n² > 4 geldt inderdaad n > 2. Het tegenvoorbeeld ligt bij de negatieve getallen.

**4. Voor elk reëel getal a is a² ≥ a. Geef een getal a dat de uitspraak weerlegt.** (`counterexample`)
- Wat de leerling doet: een getal typen; het lab controleert `a^2 < a`.
- Juist antwoord: bv. **0,5** (elke a met 0 < a < 1): 0,5² = 0,25 < 0,5.
- Typische fout: grote gehele getallen proberen (daar is a² ≥ a waar); tussen 0 en 1 wordt het kwadraat juist kleiner dan het getal.

**5. Om te bewijzen dat de som van twee even getallen even is voor alle even getallen, is één voorbeeld zoals 4 + 6 = 10 voldoende.** (`statement`)
- Keuzes: *Ja, één kloppend voorbeeld is voldoende.* / *Nee, een voorbeeld maakt een uitspraak alleen aannemelijk; een bewijs geldt voor alle gevallen.* / *Nee, je hebt minstens honderd voorbeelden nodig.*
- Juiste keuze: de tweede keuze (index 1).
- Uitleg: voorbeelden bewijzen niets voor alle gevallen; je bewijst met n = 2m en p = 2k dat n + p = 2(m + k).
- Typische fout: de eerste keuze nemen omdat 4 + 6 = 10 juist is; een kloppend voorbeeld is een controle, geen bewijs.

## B2 · Verplichte opdrachten

**1. Bewijs of weerleg: de som van drie opeenvolgende gehele getallen is deelbaar door 3.**

*Uitwerking:* **Waar.** Schrijf de drie opeenvolgende gehele getallen als n, n + 1 en n + 2. De som is n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1). Dat is 3 keer een geheel getal, dus altijd deelbaar door 3. Voorbeeld: 4 + 5 + 6 = 15 = 3 · 5.

**2. Onderzoek: voor elk reëel getal x geldt x² ≥ 2x. Is dat altijd waar? Geef een tegenvoorbeeld als het niet waar is.**

*Uitwerking:* **Niet altijd waar.** Neem x = 1: x² = 1 en 2x = 2, en 1 ≥ 2 is onwaar. (Elk getal tussen 0 en 2 geeft een tegenvoorbeeld: x² − 2x = x(x − 2) is dan negatief.) Voor x ≤ 0 en x ≥ 2 is de uitspraak wel waar.

**3. Bewijs of weerleg beide richtingen: “Als een positief geheel getal op 0 eindigt, dan is het deelbaar door 2 en door 5.” En omgekeerd: “Als een positief geheel getal deelbaar is door 2 en door 5, dan eindigt het op 0.”**

*Uitwerking:* **Beide richtingen zijn waar.**
- Vooruit: eindigt n op 0, dan is n = 10k (k positief geheel). Dan is n = 2(5k) en n = 5(2k), dus deelbaar door 2 en door 5.
- Omgekeerd: als 2 | n en 5 | n, dan is n een veelvoud van `\(\operatorname{kgv}(2,5)=10\)`. Dus n = 10k en eindigt n op 0.

**4. Is de uitspraak “Alle vierhoeken met vier gelijke zijden zijn vierkanten” waar? Geef een tegenvoorbeeld of bewijs. Bedenk een ruit met zijden van 5 cm en hoeken van 60° en 120°.**

*Uitwerking:* **Niet waar.** Een ruit met vier zijden van 5 cm en hoeken van 60° en 120° heeft vier gelijke zijden, maar geen rechte hoeken. Een vierkant moet vier gelijke zijden én vier rechte hoeken hebben. De ruit is dus een tegenvoorbeeld.

**5. Foutenanalyse: Een leerling controleert “alle priemgetallen zijn oneven” bij 3, 5, 7, 11 en 13 en besluit dat de uitspraak waar is. Welke redeneerfout maakt de leerling? Verbeter met een tegenvoorbeeld.**

*Uitwerking:* De leerling verwart een reeks kloppende voorbeelden met een bewijs. Voorbeelden maken een uitspraak alleen aannemelijk; om ze te bewijzen moet je alle gevallen behandelen. Bovendien is de uitspraak niet waar: **2** is een priemgetal en 2 is even. Verbetering: de uitspraak “alle priemgetallen zijn oneven” is onwaar; het tegenvoorbeeld is 2.

**6. Context: In een klas zijn de punten van twee groepjes: groep A: 4 en 10 (gemiddelde 7); groep B: 6 en 6 (gemiddelde 6). Een leerling besluit: “Dus elke leerling van groep A scoorde hoger dan elke leerling van groep B.” Is dat besluit juist? Geef een tegenvoorbeeld en verklaar.**

*Uitwerking:* **Niet juist.** Het gemiddelde van groep A (7) is hoger dan dat van groep B (6), maar dat zegt niets over elke afzonderlijke leerling. Tegenvoorbeeld: de leerling van groep A met 4 punten scoorde lager dan elke leerling van groep B (6 punten). Het gemiddelde is een kenmerk van de hele groep, niet van elk element apart.

## B2 · Sneller klaar?

**Onderzoek voor welke gehele getallen n geldt dat n² − n deelbaar is door 2. Bewijs je antwoord met een eigenschap.**

*Uitwerking:* Voor **elk geheel getal n** geldt dat n² − n = n(n − 1) deelbaar is door 2. De factoren n en n − 1 zijn twee opeenvolgende gehele getallen: één van de twee is even. Het product van een even en een willekeurig geheel getal is even, dus n(n − 1) is altijd deelbaar door 2. Voorbeelden: n = 0 → 0; n = 1 → 0; n = 2 → 2; n = −3 → (−3)(−4) = 12.

## C1 · Exitticket

**Vraag:** Een leerling beweert: “Voor elk reëel getal x geldt `\(x^2 \ge x + 1\)`.” Welk getal is een tegenvoorbeeld?

**Keuzes:** 1. `\(x=-2\)` · 2. `\(x=-1\)` · 3. `\(x=1\)` · 4. `\(x=2\)`

**Juist antwoord:** optie 3, **`\(x=1\)`** (index 2).
- Controle: x = 1 geeft x² = 1 en x + 1 = 2; 1 ≥ 2 is **onwaar**. Dus x = 1 voldoet niet aan de uitspraak en is een tegenvoorbeeld.

**Waarom de andere opties geen tegenvoorbeeld zijn:**
- **Optie 1, x = −2:** (−2)² = 4 en −2 + 1 = −1; 4 ≥ −1 is **waar**, dus geen tegenvoorbeeld. Typische fout: (−2)² als −4 berekenen en zo denken dat −4 ≥ −1 onwaar is.
- **Optie 2, x = −1:** (−1)² = 1 en −1 + 1 = 0; 1 ≥ 0 is **waar**, dus geen tegenvoorbeeld. Typische fout: ook hier het kwadraat van een negatief getal negatief maken.
- **Optie 4, x = 2:** 2² = 4 en 2 + 1 = 3; 4 ≥ 3 is **waar**, dus geen tegenvoorbeeld. Typische fout: het ongelijkheidsteken omdraaien of denken dat een groter positief getal vanzelf niet aan een ongelijkheid met ± kan voldoen.

## C2 · Doelen

| “Ik kan …”-doel | Bewijs uit B of C |
| --- | --- |
| Ik kan het verschil uitleggen tussen een bewering en een vermoeden en aangeven wanneer een bewijs of een tegenvoorbeeld nodig is. | B1 opgave 5 (één voorbeeld bewijst niets); B2 opdracht 5 (foutenanalyse: voorbeelden als bewijs); A2-dia 2 en 3. |
| Ik kan een wiskundige uitspraak beoordelen met een eigenschap of met een tegenvoorbeeld. | B1 opgaven 1–4 (eigenschap voor de som van oneven getallen; tegenvoorbeelden 2, −3 en 0,5); B2 opdrachten 1–4; C1 met x = 1 als tegenvoorbeeld. |
| Ik kan mijn redenering gestructureerd opschrijven met gegeven, conclusie en verantwoording. | B2 opdrachten 1, 3 en 6 (volledige uitwerking met voorwaarde, conclusie en verklaring); B1 tegenvoorbeeld-opgaven 3 en 4 (concreet getal dat aan de voorwaarde voldoet en de conclusie weerlegt). |
