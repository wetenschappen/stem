# Vraagstukken oplossen

**Bordtitel:** *Hoe los je een vraagstuk stap voor stap op?*  
**Route:** `/stem/lessen/vraagstukken-oplossen/` · **Lesdata:** `src/lessons/vraagstukken-oplossen.js`  
**Tijd:** A 15 min · B 30 min · C 5 min

Leerplandoel: LPD 2 · Vraagstukken en problemen oplossen (I-Wis-a, 1e graad A-stroom).  
Officiële doeltekst: “De leerlingen lossen vraagstukken en problemen op door te mathematiseren en demathematiseren en door gebruik te maken van heuristieken.” Het doel geldt voor alle leerlingen van de 1e graad A-stroom.

De les oefent een vast stappenplan (gegeven/gevraagd → schets → berekening → controle → antwoordzin) en verschillende heuristieken, aansluitend bij Nando 1. Alle contexten en getallen zijn eigen materiaal.

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen:** schrift (bij voorkeur met ruitjes voor schetsen) en schrijfgerei.
- **Optioneel:** rekenmachine voor controle. De opgaven zijn met exacte getallen gemaakt en kunnen met de hand worden berekend.

## A1 · Voorkennis

**Vraag 1 (`drie-schriften`)**

*Opdracht:* “Je koopt 3 schriften van € 1,85. Hoeveel moet je betalen? Welke bewerking gebruik je?”

*Figuur bij de vraag:* `3 * 1.85`.

*Modelantwoord:* Je betaalt 3 × 1,85 = 5,55, dus € 5,55. Je gebruikt een vermenigvuldiging: aantal schriften × prijs per stuk.

**Vraag 2 (`gemiddelde-snelheid`)**

*Opdracht:* “Een auto rijdt 180 km in 2 uur. Hoeveel kilometer rijdt hij gemiddeld per uur? Leg uit.”

*Modelantwoord:* 180 : 2 = 90. De auto rijdt gemiddeld 90 km/u: je deelt de afstand door de tijd.

## A2 · Presentatie

**Dia 1 · titel:** “Vraagstukken oplossen” — ondertitel: “Lees, schets, reken, controleer en antwoord.”

**Dia 2 · predict:** “Je koopt 3 schriften van € 1,85 en betaalt met € 10. Hoeveel wisselgeld krijg je? Wat reken je eerst uit?”  
Onthulling: eerst de prijs: 3 × 1,85 = 5,55. Dan het wisselgeld: 10 − 5,55 = 4,45. Je krijgt € 4,45 terug.

**Dia 3 · steps — Het stappenplan**

1. Gegeven en gevraagde: noteer wat je weet en wat je zoekt, met de eenheden.
2. Schets of tabel: maak het probleem zichtbaar.
3. Kies een heuristiek en bereken stap voor stap.
4. Controleer: schatting, terugrekenen of de eenheid klopt.
5. Antwoordzin: schrijf een volledige zin met eenheid.

**Dia 4 · equation-solver — Uitgewerkt vraagstuk: wisselgeld**

1. `3 · 1,85 = 5,55` — Gegeven: 3 schriften van € 1,85. Prijs = aantal × prijs per stuk = € 5,55.
2. `10 − 5,55 = 4,45` — Gevraagd: wisselgeld. Betaald bedrag − prijs = € 4,45.
3. `5,55 + 4,45 = 10` — Controle: prijs + wisselgeld = betaald bedrag.
4. `4,45` — Antwoordzin: je krijgt € 4,45 wisselgeld.

**Dia 5 · equation-solver — Gemiddelde snelheid**

1. `v = s / t` — Formule: snelheid = afstand : tijd.
2. `v = 45 : 2,5 = 18` — Afstand 45 km, tijd 2,5 uur.
3. `18 · 2,5 = 45` — Controle: snelheid × tijd = afstand. Antwoordzin: de fietser rijdt gemiddeld 18 km/u.

**Dia 6 · equation-solver — Werken van achter naar voor**

1. `(x + 7) · 2 = 30` — Een getal: tel er 7 bij op en verdubbel het resultaat. Uitkomst: 30.
2. `x + 7 = 30 : 2 = 15` — Werk van achter naar voor: deel eerst door 2.
3. `x = 15 − 7 = 8` — Trek daarna 7 af.
4. `(8 + 7) · 2 = 30` — Controle: vul 8 in en reken vooruit. (15 · 2 = 30)

**Dia 7 · steps — Kies een heuristiek**

- Stappenplan: gegeven en gevraagde → schets → berekening → controle → antwoordzin.
- Maak een schets of tabel: een tekening of tabel maakt het probleem zichtbaar.
- Deel het probleem op in kleinere stukken.
- Onderzoek een bijzonder geval of maak een schatting.
- Werk van achter naar voor: vertrek van het resultaat en doe de bewerkingen in omgekeerde orde.
- Schrijf alle mogelijkheden op en schrap wat niet past.

## B1 · Leerlab

Het lab is het rekenlab (`type: 'arithmetic'`). De leerling noteert eerst gegeven en gevraagde op papier, kiest een heuristiek en typt daarna elk tussenresultaat. De controle vergelijkt de exacte waarde.

### Opgave 1 · `wisselgeld`

*Uitdrukking bovenaan:* `10 - 3 * 1.85` (waarde 4,45).

| Stap | Wat de leerling typt | Juiste waarde | Hint bij fout |
| --- | --- | --- | --- |
| 1. Je koopt 3 schriften van € 1,85. Bereken de prijs: 3 × 1,85. | `3 * 1.85` | 5,55 (euro) | Vermenigvuldig het aantal schriften met de prijs per stuk. |
| 2. Je betaalt met € 10. Bereken het wisselgeld: 10 − 5,55. | `10 - 5.55` | 4,45 (euro) | Wisselgeld = betaald bedrag − prijs. |

*Uitleg:* 3 × 1,85 = 5,55 en 10 − 5,55 = 4,45. Je krijgt € 4,45 terug.

*Typische fouten:* `3 + 1.85` = 4,85 (vermenigvuldigen met optellen verwarren); `10 - 3` = 7 of `10 - 1.85` = 8,15 (de leerling vergeet eerst de prijs van 3 schriften te berekenen); `10 + 5.55` = 15,55 (wisselgeld optellen in plaats van aftrekken).

### Opgave 2 · `gemiddelde-snelheid`

*Uitdrukking bovenaan:* `45 / 2.5` (waarde 18).

| Stap | Wat de leerling typt | Juiste waarde | Hint bij fout |
| --- | --- | --- | --- |
| 1. Een fietser rijdt 45 km in 2,5 uur. Bereken de gemiddelde snelheid in km/u: 45 : 2,5. | `45 / 2.5` | 18 (km/u) | Gemiddelde snelheid = afstand : tijd. |
| 2. Controleer: hoeveel km rijdt de fietser aan 18 km/u in 2,5 uur? Bereken 18 × 2,5. | `18 * 2.5` | 45 (km) | Afstand = snelheid × tijd. Je moet terug 45 km krijgen. |

*Uitleg:* 45 : 2,5 = 18 en 18 × 2,5 = 45. De controle klopt.

*Typische fouten:* `45 * 2.5` = 112,5 (de leerling vermenigvuldigt afstand en tijd); `2.5 / 45` ≈ 0,056 (verkeerde volgorde bij delen); bij stap 2 `18 / 2.5` = 7,2 (deelt in plaats van te vermenigvuldigen).

### Opgave 3 · `tuin`

*Uitdrukking bovenaan:* `12 * 7.5` (waarde 90).

| Stap | Wat de leerling typt | Juiste waarde | Hint bij fout |
| --- | --- | --- | --- |
| 1. Een tuin is 12 m lang en 7,5 m breed. Bereken de oppervlakte: 12 × 7,5. | `12 * 7.5` | 90 (m²) | Oppervlakte van een rechthoek = lengte × breedte. |
| 2. Eén zak graszaden is genoeg voor 15 m². Bereken hoeveel zakken je nodig hebt: 90 : 15. | `90 / 15` | 6 (zakken) | Deel de oppervlakte door 15 m² per zak. |

*Uitleg:* 12 × 7,5 = 90 m² en 90 : 15 = 6 zakken.

*Typische fouten:* `12 + 7.5` = 19,5 (omtrekdeel in plaats van oppervlakte: de leerling telt in plaats van te vermenigvuldigen); `90 * 15` = 1350 (vermenigvuldigt in plaats van te delen).

## B2 · Verplichte opdrachten

De leerling noteert bij elke opgave de heuristiek.

**1. Wisselgeld bij broodjes en water** *(heuristiek: stappenplan en opdelen)*  
*Opdracht:* “Een leerling koopt 4 broodjes van € 1,75 en 2 flessen water van € 1,20. Hij betaalt met € 20. Hoeveel wisselgeld krijgt hij?”

*Uitwerking:* broodjes: 4 × 1,75 = 7,00. Water: 2 × 1,20 = 2,40. Totaal: 7,00 + 2,40 = 9,40. Wisselgeld: 20 − 9,40 = 10,60.  
**Antwoord:** hij krijgt € 10,60 wisselgeld.

**2. Van achter naar voor** *(heuristiek: van achter naar voor werken)*  
*Opdracht:* “Als je een getal met 4 vermenigvuldigt en er dan 6 bij optelt, krijg je 34. Welk getal was het?”

*Uitwerking:* Noem het getal x. Dan geldt (x · 4) + 6 = 34. Werk terug: 34 − 6 = 28; 28 : 4 = 7. Controle: 7 × 4 + 6 = 28 + 6 = 34.  
**Antwoord:** het getal is 7.

**3. Hek rond een tuin** *(heuristiek: schets maken)*  
*Opdracht:* “Een rechthoekige tuin is 8 m lang en 5 m breed. Rondom de tuin komt een hek aan € 12 per meter. Hoeveel kost het hek?”

*Uitwerking:* Schets een rechthoek met lengte 8 m en breedte 5 m. De omtrek is 2 × (8 + 5) = 2 × 13 = 26 m. Kosten: 26 × 12 = 312.  
**Antwoord:** het hek kost € 312.

**4. Som en product** *(heuristiek: alle mogelijkheden opschrijven en elimineren)*  
*Opdracht:* “Zoek alle tweetallen natuurlijke getallen (groter dan 0) waarvan de som 10 is en het product 24. Maak een tabel van alle mogelijkheden en schrap wat niet past.”

*Uitwerking:*

| tweetal | som | product |
| --- | :---: | :---: |
| (1, 9) | 10 | 9 |
| (2, 8) | 10 | 16 |
| (3, 7) | 10 | 21 |
| **(4, 6)** | **10** | **24** |
| (5, 5) | 10 | 25 |

**Antwoord:** de tweetallen zijn (4, 6) en (6, 4); het enige koppel verschillende getallen is 4 en 6.

**5. Wandeling** *(heuristiek: tijdlijn of schets + stappenplan)*  
*Opdracht:* “Een wandelaar vertrekt om 9:20 en wandelt 12 km aan 4 km/u. Hoe laat komt hij aan?”

*Uitwerking:* tijd = afstand : snelheid = 12 : 4 = 3 uur. 9:20 + 3 uur = 12:20.  
**Antwoord:** hij komt om 12:20 aan.

**6. Foutenanalyse — snelheid**  
*Opdracht:* “Een leerling lost dit vraagstuk op: ‘Een fietser rijdt 30 km in 2 uur. Wat is de gemiddelde snelheid?’ Hij schrijft 30 × 2 = 60 km/u. Wat gaat er fout? Verbeter de berekening.”

*Uitwerking:* De leerling vermenigvuldigt afstand en tijd, maar gemiddelde snelheid = afstand : tijd = 30 : 2 = 15 km/u. Controle: 15 km/u × 2 u = 30 km.  
**Antwoord:** de leerling vermenigvuldigt in plaats van te delen. De juiste gemiddelde snelheid is 15 km/u.

## B2 · Sneller klaar?

*Opdracht:* “Een spaarpot bevat € 15. Elke week leg je € 4 bij. Na hoeveel weken heb je minstens € 40? Maak een tabel en controleer je antwoord.”

*Uitwerking:*

| week | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| bedrag (€) | 15 | 19 | 23 | 27 | 31 | 35 | 39 | 43 |

Na 6 weken is er € 39 en dat is minder dan € 40. Na 7 weken is er € 43, dus meer dan € 40. Controle: 15 + 7 × 4 = 43.  
**Antwoord:** na 7 weken heb je voor het eerst minstens € 40.

## C1 · Exitticket

*Opdracht:* “Zes vrienden huren samen een kajak voor 2,5 uur. De huur kost € 18 per uur. Hoeveel betaalt elke vriend?” Figuur: `18 * 2.5 / 6`.

*Berekening:* totale huur: 18 × 2,5 = 45 euro. Per persoon: 45 : 6 = 7,50 euro.  
**Juiste antwoord: € 7,50 (derde keuze, `answerIndex: 2`).**

| Keuze | Waardoor de leerling dit zou kiezen |
| --- | --- |
| € 45,00 | De leerling berekent de totale huur (18 × 2,5 = 45) maar vergeet te delen door 6. |
| € 3,00 | De leerling deelt alleen het uurtarief door 6 (18 : 6 = 3) en vergeet de 2,5 uur. |
| **€ 7,50** | **Juist:** 18 × 2,5 = 45 en 45 : 6 = 7,50. |
| € 6,00 | De leerling rekent met 2 uur in plaats van 2,5 uur: 18 × 2 = 36 en 36 : 6 = 6. |

*Korte uitleg voor de leerkracht:* splits het vraagstuk in twee delers: eerst de totale prijs, dan de prijs per persoon. Controle: 6 × € 7,50 = € 45 en € 45 : 2,5 u = € 18/u.

## C2 · Doelen

| “Ik kan …”-doel | Bewijs uit B of C |
| --- | --- |
| Ik kan gegeven en gevraagde uit een vraagstuk halen en opschrijven. | B1 opgaven 1–3: de leerling haalt de gegevens per stap uit de context. B2 1–6: bij elk vraagstuk de gevraagde grootheid bepalen. C1: gegeven 6 personen, 2,5 uur, € 18/u; gevraagd prijs per persoon. |
| Ik kan een schets of tabel maken en een heuristiek kiezen om het probleem op te lossen. | B2 3 (schets rechthoek/omtrek), B2 4 (tabel van tweetallen), B2 2 (van achter naar voor), B2 1 en 5 (stappenplan). Extra: tabel van de spaarpot. |
| Ik kan mijn berekening controleren en het antwoord met eenheid in een antwoordzin formuleren. | B1: controles bij gemiddelde snelheid (`18 * 2.5` = 45). B2 2–5: controles en antwoordzinnen met eenheid. Extra: controle 15 + 7 × 4 = 43. C1: het antwoord in euro met controle 6 × 7,50 = 45. |
