# Wiskundige uitspraken bewijzen

Leerplandoel: LPD B1 · Wiskundige uitspraken bewijzen
Geldt voor: 2e graad doorstroomfinaliteit · B+S'' (5 uur) · differentieel doel (`II-WisS''-d:B1`, zie `src/data/leerplandoelen.js`).

- **Bordtitel:** Hoe bewijs je een wiskundige uitspraak rechtstreeks of uit het ongerijmde?
- **Lesdata:** `src/lessons/wiskundige-uitspraken-bewijzen.js`
- **Route na integratie:** `/stem/lessen/wiskundige-uitspraken-bewijzen/`
- **Tijd:** A 15 min · B 30 min · C 5 min

## Benodigde middelen

- **Projectie:** een computer met browser en beamer of groot scherm voor het ABC-bord.
- **Voor de leerlingen:** schrift en schrijfgerei.
- **Niet nodig:** rekenmachine, handboek of GeoGebra. De les werkt met algebraïsche vormen (2m, 2k+1, p/q).

## A1 · Voorkennis

**1. Schrijf een willekeurig even getal en een willekeurig oneven getal in algemene vorm. Wat is de som van twee even getallen?**

*Modelantwoord:* Een even getal heeft de vorm 2m en een oneven getal de vorm 2n+1, met m en n gehele getallen. De som van twee even getallen is 2m + 2k = 2(m + k), dus weer even.

**2. Als een breuk p/q onvereenvoudigbaar is, wat weet je dan over p en q? Wat betekent een tegenspraak in een bewijs?**

*Modelantwoord:* Dan is de grootste gemeenschappelijke deler van p en q gelijk aan 1: ggd(p, q) = 1. Een tegenspraak betekent dat uit een veronderstelling iets volgt wat onmogelijk is (bv. dat een getal tegelijk even en oneven is). Dan moet de veronderstelling onwaar zijn.

## A2 · Presentatie

De presentatie bevat zes dia’s:

1. **Wiskundige uitspraken bewijzen** (`title`) — rechtstreeks bewijs en bewijs uit het ongerijmde, met een reden bij elke stap.
2. **Waarom is een voorbeeld geen bewijs?** (`predict`) — 2 + 4 = 6 en 10 + 14 = 24 controleert twee gevallen. Voor een bewijs werk je met willekeurige even getallen: 2m en 2k, dus 2m + 2k = 2(m + k), altijd even.
3. **Rechtstreeks bewijs: de som van twee even getallen is even** (`equation-solver`, 4 stappen):
   - `\(n=2m,\ p=2k\)`: m en k zijn willekeurige gehele getallen.
   - `\(n+p=2m+2k\)`
   - `\(=2(m+k)\)`
   - `\(n+p=2(m+k)\)`: m + k is een geheel getal, dus n + p is even.
4. **Het kwadraat van een oneven getal is oneven** (`equation-solver`, 4 stappen):
   - `\(n=2k+1\)`: elk oneven getal heeft deze vorm.
   - `\(n^2=(2k+1)^2=4k^2+4k+1\)`
   - `\(=2(2k^2+2k)+1\)`
   - `\(2(2k^2+2k)+1\)`: 2 keer een geheel getal plus 1, dus n² is oneven. Contrapositie: als n² even is, dan is n even.
5. **Bewijs uit het ongerijmde: √2 is niet rationaal** (`equation-solver`, 4 stappen):
   - `\(\sqrt{2}=\frac{p}{q}\)`: veronderstel het tegendeel, p en q geheel, q ≠ 0 en ggd(p, q) = 1.
   - `\(2=\frac{p^2}{q^2}\ \Rightarrow\ p^2=2q^2\)`: p² is even.
   - `\(p=2k\ \Rightarrow\ 4k^2=2q^2\ \Rightarrow\ q^2=2k^2\)`: p is even, en dan is q² en dus ook q even.
   - `\(\text{ggd}(p,q)\ge 2\)`: tegenspraak met ggd(p, q) = 1; dus √2 is niet rationaal.
6. **Kies de juiste bewijsvorm** (`steps`): rechtstreeks bewijs (vertrek van de voorwaarde en werk tot de conclusie), bewijs uit het ongerijmde (veronderstel dat de conclusie niet waar is en leid een tegenspraak af), contrapositie (bewijs “als niet Q, dan niet P” om “als P, dan Q” te bewijzen), reden bij elke stap, en een bewijs geldt voor alle gevallen.

## B1 · Leerlab

Het lab **Orden de bewijzen** is van het type `logic` en heeft vijf opgaven.

**1. Orden de stappen van het rechtstreekse bewijs dat de som van twee even getallen even is.** (`order`)
- Juiste volgorde:
  1. Kies twee willekeurige even getallen en schrijf ze als 2m en 2k, met m en k gehele getallen.
  2. Tel op: 2m + 2k.
  3. Ontbind: 2m + 2k = 2(m + k).
  4. Omdat m + k een geheel getal is, is 2(m + k) even. Besluit: de som is even.
- Uitleg: elk even getal is 2m of 2k; de som is een evenveelvoud en dat geldt voor alle even getallen.
- Typische fout: de conclusie vooraan zetten of een concreet voorbeeld als stap gebruiken. Een bewijs vertrekt van de algemene vormen 2m en 2k.

**2. Orden de stappen van het bewijs uit het ongerijmde dat √2 niet rationaal is.** (`order`)
- Juiste volgorde:
  1. Veronderstel dat √2 rationaal is: √2 = p/q met p en q gehele getallen, q ≠ 0 en ggd(p, q) = 1.
  2. Kwadrateer: 2 = p²/q², dus p² = 2q². Dan is p² even.
  3. Het kwadraat van een oneven getal is oneven, dus p is even: p = 2k.
  4. Invullen: 4k² = 2q², dus q² = 2k². Dan is q ook even.
  5. p en q zijn beide even, in tegenspraak met ggd(p, q) = 1. Dus √2 is niet rationaal.
- Uitleg: de breuk is onvereenvoudigbaar, maar uit p² = 2q² volgt dat zowel p als q even zijn: tegenspraak.
- Typische fout: de stap “p is even” overslaan en direct q even besluiten, of de tegenspraak (ggd(p, q) = 1) vergeten.

**3. Om te bewijzen dat uit “n² is oneven” volgt dat “n oneven is”, welke aanpak past het best?** (`statement`)
- Keuzes: *Een rechtstreeks bewijs door n = 2k+1 te schrijven* / *De contrapositie bewijzen: als n even is, dan is n² even* / *Een tegenvoorbeeld zoeken met n = 3* / *Voldoende voorbeelden n = 1, 3, 5 invullen*.
- Juiste keuze: **De contrapositie bewijzen: als n even is, dan is n² even** (index 1).
- Uitleg: stel n even, n = 2k, dan n² = 4k² = 2(2k²), even. Daaruit volgt n² oneven ⇒ n oneven.
- Typische fout: een rechtstreeks bewijs willen starten met n = 2k+1 (dan bewijs je “n oneven ⇒ n² oneven”, de omgekeerde richting) of voorbeelden invullen (dat bewijst niets).

**4. In het bewijs dat √2 niet rationaal is, leid je uit p² = 2q² af dat p even is. Is die tussenstap geldig?** (`statement`)
- Keuzes: *Ja, want p² is even en het kwadraat van een oneven getal is oneven.* / *Nee, p kan ook oneven zijn.* / *Nee, je moet eerst q even kiezen.* / *Ja, maar alleen als p > 0.*
- Juiste keuze: de eerste keuze (index 0).
- Uitleg: p² = 2q² is even. Als p oneven was, p = 2k+1, dan p² = 4k²+4k+1 = 2(2k²+2k)+1, oneven. Tegenspraak met p² even, dus p is even.
- Typische fout: denken dat je eerst iets over q moet weten; je gebruikt alleen dat p² even is.

**5. In een bewijs uit het ongerijmde besluit je tot de oorspronkelijke uitspraak nadat je een tegenspraak hebt gevonden. Waarom?** (`statement`)
- Juiste keuze: **Omdat de veronderstelling dat de uitspraak onwaar is dan niet kan kloppen.** (index 0).
- Uitleg: je vertrekt van het tegendeel, leidt daaruit iets onmogelijks af en besluit dat je veronderstelling onwaar was; dus is de oorspronkelijke uitspraak waar.
- Typische fout: denken dat een tegenspraak betekent dat beide beweringen waar zijn, of dat de oorspronkelijke uitspraak juist onwaar is.

## B2 · Verplichte opdrachten

**1. Bewijs rechtstreeks: de som van twee oneven getallen is even.**

*Uitwerking:* Schrijf de twee oneven getallen als 2m + 1 en 2n + 1 met m, n gehele getallen. Dan is (2m + 1) + (2n + 1) = 2m + 2n + 2 = 2(m + n + 1). Omdat m + n + 1 een geheel getal is, is de som 2 keer een geheel getal, dus even.

**2. Bewijs rechtstreeks: het product van twee even getallen is deelbaar door 4.**

*Uitwerking:* Schrijf de even getallen als 2m en 2n met m, n gehele getallen. Het product is (2m)(2n) = 4mn. Dit is 4 keer een geheel getal, dus deelbaar door 4.

**3. Bewijs uit het ongerijmde of via contrapositie: als n² even is, dan is n even.**

*Uitwerking:* **Via contrapositie:** we bewijzen “als n oneven is, dan is n² oneven”. Schrijf n = 2k+1. Dan n² = 4k² + 4k + 1 = 2(2k² + 2k) + 1, dus n² is oneven. De contrapositie is bewezen, dus geldt ook: als n² even is, dan is n even.
**Of uit het ongerijmde:** veronderstel dat n² even is en n oneven. Dan n = 2k+1 en n² = 2(2k²+2k)+1, oneven: tegenspraak. Dus n is even.

**4. Foutenanalyse: Een leerling schrijft: “Bewijs dat de som van twee even getallen even is: neem 2 en 4, 2 + 4 = 6, dat is even.” Waarom is dit geen volledig bewijs? Verbeter met een algemeen bewijs.**

*Uitwerking:* De leerling controleert slechts één concreet geval (2 en 4). Eén voorbeeld maakt een uitspraak aannemelijk, maar bewijst ze niet voor alle even getallen.
Verbetering: neem twee willekeurige even getallen 2m en 2k. Dan 2m + 2k = 2(m + k), en m + k is een geheel getal, dus de som is even. Dit geldt voor alle m en k, dus voor alle even getallen.

**5. Reconstrueer het bewijs dat √2 niet rationaal is. Vul telkens de reden aan: (a) Waarom mag je schrijven √2 = p/q met ggd(p, q) = 1? (b) Waarom volgt uit p² = 2q² dat p even is? (c) Waarom is q daarna ook even? (d) Welke tegenspraak besluit het bewijs?**

*Uitwerking:*
- (a) De veronderstelling is dat √2 rationaal is. Een rationaal getal is een breuk van twee gehele getallen met noemer niet 0. Je mag de breuk vereenvoudigen tot ggd(p, q) = 1.
- (b) Uit p² = 2q² is p² even. Het kwadraat van een oneven getal is oneven (want (2k+1)² = 4k² + 4k + 1), dus p kan niet oneven zijn. Dus p is even, p = 2k.
- (c) Invullen geeft (2k)² = 2q², dus 4k² = 2q² en q² = 2k². Dan is q² even, en om dezelfde reden is q even.
- (d) p en q zijn beide even, dus ze hebben minstens de gemeenschappelijke deler 2. Dat is in tegenspraak met ggd(p, q) = 1. De veronderstelling dat √2 rationaal is, is dus onwaar: √2 is irrationaal.

**6. Context: Een leerling beweert: “De som van drie opeenvolgende paginanummers is altijd deelbaar door 3.” Bewijs dit.**

*Uitwerking:* Schrijf de drie opeenvolgende gehele getallen als n, n + 1 en n + 2. De som is n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1). Omdat n + 1 een geheel getal is, is de som een 3-voud en dus deelbaar door 3. Voorbeeld: 7 + 8 + 9 = 24 = 3 · 8.

## B2 · Sneller klaar?

**Bewijs uit het ongerijmde dat √3 niet rationaal is.**

*Uitwerking:* Veronderstel dat √3 = p/q met p en q gehele getallen, q ≠ 0 en ggd(p, q) = 1.
Kwadrateren geeft 3 = p²/q², dus p² = 3q². Dan is p² deelbaar door 3. Omdat 3 een priemgetal is, moet p zelf deelbaar zijn door 3: als p = 3k + 1 of p = 3k + 2, dan is p² niet deelbaar door 3 (p² geeft rest 1 modulo 3). Schrijf p = 3k.
Invullen: (3k)² = 3q², dus 9k² = 3q² en q² = 3k². Dan is q² deelbaar door 3, en om dezelfde reden is q deelbaar door 3.
p en q zijn dus beide deelbaar door 3, in tegenspraak met ggd(p, q) = 1. De veronderstelling is onwaar: √3 is irrationaal.

## C1 · Exitticket

**Vraag:** Bewijs uit het ongerijmde dat `\(\sqrt{5}\)` niet rationaal is: stel `\(\sqrt{5}=\frac{p}{q}\)` met ggd(p, q) = 1. Welke conclusie is juist na het kwadrateren en het wegwerken van de noemer?

**Keuzes:**
1. `\(p^2=5q^2\)`, dus `\(5 \mid p^2\)` en omdat 5 priem is, `\(5 \mid p\)`.
2. `\(p^2=5q^2\)`, dus `\(5 \mid q\)` en dus `\(q=5\)`.
3. `\(p^2=5q^2\)`, dus `\(p=5q\)`.
4. `\(p^2=5q^2\)`, dus p en q zijn beide even.

**Juist antwoord:** optie 1 (index 0): `\(p^2=5q^2\)`, dus `\(5 \mid p^2\)` en omdat 5 priem is, `\(5 \mid p\)`.
- Uitleg: kwadrateren van `\(\sqrt{5}=\frac{p}{q}\)` geeft `\(5=\frac{p^2}{q^2}\)`, dus `\(p^2=5q^2\)`. Het rechterlid is deelbaar door 5, dus is `\(p^2\)` deelbaar door 5. Als 5 priem is en 5 | p², dan is 5 | p. Daarna schrijf je p = 5k, vul je in: 25k² = 5q², dus q² = 5k², waaruit ook 5 | q volgt. Dat geeft een tegenspraak met ggd(p, q) = 1, dus √5 is irrationaal.

**Waarom de andere opties fout zijn:**
- **Optie 2:** de leerling verwisselt p en q. Uit p² = 5q² besluit je eerst iets over p² en dus over p, niet dat 5 | q. Bovendien volgt uit 5 | q niet dat q letterlijk 5 is.
- **Optie 3:** de leerling verwart het kwadraat met de wortel. Uit p² = 5q² volgt p = √5 · q (niet p = 5q); als p = 5q, dan is p² = 25q², niet 5q².
- **Optie 4:** de leerling kopieert het bewijs voor √2, waar de factor 2 even is en zowel p als q even worden. Bij √5 is de factor 5 oneven; de conclusie is deelbaarheid door 5 (5 | p en daarna 5 | q), niet dat p en q even zijn.

## C2 · Doelen

| “Ik kan …”-doel | Bewijs uit B of C |
| --- | --- |
| Ik kan een rechtstreeks bewijs opbouwen door gegeven en conclusie in algemene vorm te schrijven. | B1 opgave 1 (som van twee even getallen ordenen); B2 opdrachten 1, 2 en 6 (som van twee oneven getallen, product van twee even getallen, som van drie opeenvolgende getallen). |
| Ik kan een bewijs uit het ongerijmde herkennen en reconstrueren door een tegenspraak af te leiden. | B1 opgave 2 (√2 ordenen) en opgave 5 (waarom tegenspraak); B2 opdracht 3 (n² even ⇒ n even), opdracht 5 (√2 reconstrueren); C1 (√5). |
| Ik kan bij elke tussenstap verantwoorden waarom ze geldt. | B1 opgave 3 (keuze van contrapositie), opgave 4 (tussenstap p even); B2 opdracht 5 (redenen (a)–(d)); B2 extra (√3) en C1 (verantwoording per optie). |
