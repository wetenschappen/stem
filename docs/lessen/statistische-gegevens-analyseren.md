# Statistische gegevens analyseren

Leerplandoel: LPD 39 · Statistische gegevens analyseren (II-WisS''-d, 2e graad doorstroomfinaliteit · B+S'' (5 uur)).
Geldt voor alle leerlingen van de 2e graad doorstroomfinaliteit B+S'' (5 uur), verplicht doel
`II-WisS''-d:39`: “De leerlingen analyseren statistische gegevens aan de hand van
voorstellingswijzen, centrum- en spreidingsmaten.”

De les richt zich op **misleidingen**: percentages die niet kloppen, een afgeknotte y-as,
mediaan versus rekenkundig gemiddelde bij uitschieters, ontbrekende informatie, en de vorm van de
verdeling (klokvormig, scheef) met uitschieters.

## Benodigde middelen

- Projectie: computer met browser en beamer of groot scherm voor het ABC-bord.
- Leerlingen: schrift en potlood; ruitjes of lat zijn handig voor een tekening.
- Optioneel: rekenmachine voor decimale tussenstappen.
- Geen handboek of werkblad nodig; alle datasets en contexten zijn fictief en eigen materiaal.

## A1 · Voorkennis

Twee open vragen met 40 seconden denktijd.

**1. Gemiddelde en mediaan met een uitschieter**

Vraag: “De puntenstrook toont de wachttijden 3, 4, 4, 5 en 20 minuten. Bereken het gemiddelde en de mediaan. Welke waarde valt op?”

Figuur: puntenstrook met waarden 3, 4, 4, 5 en 20 op de as “wachttijd (min)”, domein 0 tot 22.

Modelantwoord: het gemiddelde is `(3 + 4 + 4 + 5 + 20) : 5 = 36 : 5 = 7,2` min. De mediaan is de middelste waarde na het ordenen: 4 min. De waarde 20 valt op: ze ligt ver van de andere vier metingen en trekt het gemiddelde omhoog.

**2. Percentages controleren**

Vraag: “Een cirkeldiagram toont vier sectoren met 35 %, 25 %, 20 % en 15 %. Wat valt op? Wat zou het totaal moeten zijn?”

Modelantwoord: de som is `35 + 25 + 20 + 15 = 95 %`. Een cirkeldiagram stelt een geheel voor en moet samen 100 % zijn; er ontbreekt dus 5 % of er is fout afgerond.

## A2 · Presentatie

Zes dia’s.

1. **Titeldia · “Misleidende diagrammen en gegevens”** — ondertitel: “Kijk verder dan de vorm: controleer as, schaal, percentages en welke maat je gebruikt.”
2. **Denkvraag · “Welke staaf lijkt veel groter?”** — Drie filialen verkopen 94, 96 en 98 fietsen; de y-as begint bij 90.
   - De getekende hoogte boven 90 is 4, 6 en 8. Het echte verschil tussen het kleinste en het grootste filiaal is slechts `98 − 94 = 4` fietsen, maar visueel lijkt het grootste dubbel zo hoog als het kleinste (`8 : 4 = 2`).
   - Conclusie: de afgeknotte y-as overdrijft de verschillen.
3. **Stappen · “Vier soorten misleiding”**
   - **Afgeknotte y-as:** de verticale as begint niet bij 0; kleine verschillen lijken groot. Controleer altijd de ondergrens en de schaal.
   - **Foutief percentage:** controleer of de percentages samen 100 % zijn en bereken een percentage van het juiste totaal (deel : totaal × 100).
   - **Verkeerde maat:** bij een uitschieter is het gemiddelde niet representatief; de mediaan beschrijft de meeste waarnemingen beter.
   - **Ontbrekende informatie:** zonder legenda, eenheid, aantal waarnemingen of periode kan je een diagram niet goed interpreteren.
4. **Vergelijking oplossen · “Gemiddelde en mediaan bij een uitschieter”** — reeks 4, 5, 5, 6, 30.
   1. Ordenen: 4, 5, 5, 6, 30 (5 waarden).
   2. Gemiddelde: `(4 + 5 + 5 + 6 + 30) : 5 = 50 : 5 = 10`.
   3. Mediaan: de middelste (derde) waarde is 5.
   4. `10 ≠ 5`: de uitschieter 30 trekt het gemiddelde omhoog; de mediaan blijft bij de meeste metingen.
5. **Stappen · “Vorm van de verdeling en uitschieters”**
   - Klokvormig (symmetrisch): waarden liggen rond een centrum, ongeveer evenveel links als rechts; gemiddelde en mediaan liggen dicht bij elkaar.
   - Scheef naar rechts: lange staart van hoge waarden; het gemiddelde is groter dan de mediaan.
   - Scheef naar links: lange staart van lage waarden; het gemiddelde is kleiner dan de mediaan.
   - Uitschieter: een waarde die ver van de rest ligt; gebruik dan ook mediaan, kwartielen en boxplot.
6. **Samenvatting · “Onthoud”** — Controleer waar de verticale as begint; tel percentages op (samen 100 %) en reken van het juiste totaal; vergelijk gemiddelde en mediaan bij een uitschieter; controleer legenda, eenheid, aantal waarnemingen en periode. Besluitlijn: vraag bij elk diagram waar de as begint, waarop de percentages berekend zijn, welke maat past en wat ontbreekt.

## B1 · Leerlab

Labtype `data`. De leerling bekijkt de figuur, rekent op papier en kiest of typt het antwoord. Met **Controleer** volgt feedback: bij een fout antwoord de hint, bij een juist antwoord de uitleg. Er zijn zes opgaven.

**1. Afgeknotte y-as (keuze)**

- Figuur: staafdiagram “Verkochte fietsen in drie winkels”: winkel A 94, winkel B 96 en winkel C 98 fietsen; y-as van 90 tot 100.
- Vraag: “Wat misleidt in dit staafdiagram?”
- Keuzes:
  1. De verticale as begint bij 90 in plaats van bij 0, dus de verschillen lijken veel groter.
  2. De percentages tellen niet op tot 100 %.
  3. De waarde 90 is een uitschieter in de gegevens.
  4. De mediaan ligt ver van het gemiddelde.
- Juist: keuze 1. De staven verschillen telkens 2 fietsen, maar vullen bijna de volledige hoogte van de as.
- Waarom de andere keuzes typisch fout zijn: keuze 2 verwart een staafdiagram van aantallen met een cirkeldiagram; keuze 3 ziet de ondergrens van de y-as (90) als een datapunt; keuze 4 klopt niet: voor 94, 96 en 98 zijn gemiddelde en mediaan beide 96, en 90 is geen meting.

**2. Gemiddelde (typen, `expected: '10'`, eenheid min)**

- Figuur: puntenstrook met wachttijden `4, 5, 5, 6, 30` op “wachttijd (min)”.
- Juist: som `4 + 5 + 5 + 6 + 30 = 50`; `50 : 5 = 10` min.
- Typische fout: de mediaan 5 invullen in plaats van het gemiddelde, of 30 vergeten.

**3. Mediaan (typen, `expected: '5'`, eenheid min)**
- Juist: geordend 4, 5, 5, 6, 30; de middelste waarde is 5 min.
- Typische fout: het gemiddelde 10 invullen, of (5 + 6) : 2 = 5,5 rekenen alsof er een even aantal metingen is. Bij 5 metingen is de derde waarde van de geordende reeks de mediaan.

**4. Welke maat beschrijft de meeste wachttijden beter? (keuze)**
- Keuzes:
  1. De mediaan (5 min), want 30 is een uitschieter en trekt het gemiddelde omhoog.
  2. Het gemiddelde (10 min), want je gebruikt dan alle metingen.
  3. De variatiebreedte (26 min), want die beschrijft één typische wachttijd.
  4. De modus (30 min), want de grootste waarde valt op.
- Juist: keuze 1. Vier van de vijf waarden liggen tussen 4 en 6 min; de mediaan is 5 min.
- Waarom de andere keuzes fout zijn: keuze 2 vergeet dat de uitschieter 30 het gemiddelde van 5 naar 10 tilt; keuze 3 beschrijft de spreiding (`30 − 4 = 26`) en niet één typische waarde; keuze 4 haalt modus en uitschieter door elkaar: de modus is 5 (twee keer), niet 30 (één keer).

**5. Vorm van de verdeling (keuze)**

- Figuur: puntenstrook met `1, 2, 2, 3, 3, 3, 4, 4, 5, 9` op “aantal boeken per leerling”.
- Vraag: “Welke vorm heeft deze verdeling?”
- Keuzes: klokvormig (symmetrisch); scheef naar rechts met een lange staart van hoge waarden; scheef naar links met een lange staart van lage waarden; uniform.
- Juist: keuze 2 (scheef naar rechts). De waarde 9 ligt ver van de rest. Het gemiddelde is `36 : 10 = 3,6`, de mediaan is 3: het gemiddelde is groter dan de mediaan, wat past bij een rechtsscheve verdeling.
- Typische fout: keuze 1 (denkt dat de meeste waarden rond 3 liggen en de verdeling dus symmetrisch is) of keuze 3 (verwart de richting van de staart).

**6. Ontbrekende informatie (keuze)**

- Figuur: tabel “Vervoermiddelen van de leerlingen (afgerond)” met categorie en percentage: bus 35 %, fiets 25 %, te voet 20 %, step 15 %.
- Vraag: “Wat is het probleem met deze tabel van een cirkeldiagram?”
- Keuzes:
  1. De som van de percentages is 95 % in plaats van 100 %; er ontbreekt dus 5 % of er is fout afgerond.
  2. Er ontbreekt een legenda: zonder legenda weet je niet welke sector bij welke categorie hoort.
  3. De percentages zijn niet omgerekend naar aantallen; daarom kan je geen cirkeldiagram tekenen.
  4. De kleinste sector is 15 % en dat is te klein om te tekenen.
- Juist: keuze 1, want `35 + 25 + 20 + 15 = 95 %`.
- Waarom de andere keuzes fout zijn: de tabel bevat wel degelijk de categorieën als legenda (keuze 2); met percentages die samen 100 % zijn kan je een cirkeldiagram tekenen zonder aantallen (keuze 3); 15 % is 54° en dus goed te tekenen (keuze 4).

## B2 · Verplichte opdrachten

**1. De afgeknotte y-as doorrekenen**

Opdracht: “Een staafdiagram toont de verkoop per filiaal: A 94, B 96 en C 98 fietsen. De y-as loopt van 90 tot 100. Wat misleidt? Bereken het echte verschil tussen C en A en hoeveel keer hoger staaf C visueel lijkt (hoogte boven de baseline 90).”

Uitwerking: de y-as begint bij 90 in plaats van 0. Het echte verschil C − A is `98 − 94 = 4` fietsen. Visueel: hoogte A = `94 − 90 = 4`, hoogte C = `98 − 90 = 8`, dus C lijkt `8 : 4 = 2` keer zo hoog, terwijl de werkelijke verhouding `98 : 94 ≈ 1,04` is. Antwoord: **de afgeknotte y-as overdrijft; echt verschil 4, visueel tweemaal zo hoog**.

**2. Reeks met een uitschieter**

Opdracht: “De wachttijden (min) zijn 4, 5, 5, 6, 8 en 30. Bereken het gemiddelde, de mediaan, de modus, Q1, Q3 en de IQR. Welke maten beschrijven de meeste wachttijden het best? Verklaar.”

Uitwerking: geordend 4, 5, 5, 6, 8, 30 (n = 6).

- Gemiddelde: som `58`; `58 : 6 ≈ 9,67` min.
- Mediaan: `(5 + 6) : 2 = 5,5` min.
- Modus: 5 (twee keer).
- Q1: onderste helft 4, 5, 5 → `Q1 = 5`.
- Q3: bovenste helft 6, 8, 30 → `Q3 = 8`.
- IQR: `8 − 5 = 3` min.

De mediaan (5,5) en de IQR (3) beschrijven de meeste metingen, want vijf van de zes waarden liggen tussen 4 en 8. Het gemiddelde (9,67) wordt opgetrokken door de uitschieter 30.

**3. Percentages controleren**

Opdracht: “Een cirkeldiagram van 40 leerlingen heeft de aantallen bus 12, fiets 20 en te voet 8. Een leerling noteerde de percentages bus 25 %, fiets 50 % en te voet 25 %. Controleer elk percentage en verbeter.”

Uitwerking: totaal `12 + 20 + 8 = 40`.

- Bus: `12 : 40 × 100 = 30 %` (niet 25 %).
- Fiets: `20 : 40 × 100 = 50 %` (juist).
- Te voet: `8 : 40 × 100 = 20 %` (niet 25 %).

De genoteerde percentages tellen wel op tot 100 %, maar ze zijn niet juist berekend. Antwoord: **30 %, 50 % en 20 %**.

**4. Vorm van de verdeling**

Opdracht: “De scores zijn 2, 3, 3, 3, 4, 4, 5, 5, 6 en 15. Bereken het gemiddelde en de mediaan. Beschrijf de vorm van de verdeling en wijs de uitschieter aan.”

Uitwerking: `n = 10`; som `2 + 3 + 3 + 3 + 4 + 4 + 5 + 5 + 6 + 15 = 50`; gemiddelde `50 : 10 = 5`. Mediaan: `(4 + 4) : 2 = 4`. Q1 = mediaan van `2, 3, 3, 3, 4` = 3; Q3 = mediaan van `4, 5, 5, 6, 15` = 5; IQR = 2. De waarde 15 is een uitschieter: ze ligt ver boven de andere waarden (2 tot 6). De verdeling is scheef naar rechts: de staart loopt naar de hoge waarde 15 en het gemiddelde (5) is groter dan de mediaan (4).

**5. Gemiddelde en mediaan vergelijken**

Opdracht: “Twee klassen hebben beide een gemiddelde van 7. In klas A is de mediaan 7; in klas B is de mediaan 6. In welke klas is het gemiddelde waarschijnlijk opgetrokken door een hoge uitschieter? Leg uit.”

Uitwerking: in **klas B**. Bij klas B is het gemiddelde (7) groter dan de mediaan (6): een of enkele hoge waarden trekken het gemiddelde omhoog, terwijl de mediaan bij de meeste waarden blijft. Dat past bij een rechtsscheve verdeling met een hoge uitschieter. Bij klas A liggen gemiddelde en mediaan gelijk; dat past bij een meer symmetrische verdeling.

**6. Percentage en aantal (foutenanalyse)**

Opdracht: “Een leerling ziet ‘35 %’ bij de bus in een cirkeldiagram van 80 leerlingen en schrijft: ‘Dus 35 leerlingen nemen de bus.’ Wat is de fout? Bereken het juiste aantal.”

Uitwerking: 35 % betekent 35 van de 100, niet 35 leerlingen. `35 % van 80 = 0,35 × 80 = 28`. Antwoord: **er nemen 28 leerlingen de bus**. De leerling gebruikte het percentagecijfer als absoluut aantal.

**Criteria voor open werk (B2):**

- De leerling controleert altijd de ondergrens van de y-as en benoemt de schaal.
- Percentages worden volledig berekend en gecontroleerd (som 100 %).
- Gemiddelde en mediaan worden beide berekend en vergeleken om de vorm van de verdeling te verklaren.
- Een uitschieter wordt aangeduid en de gevolgen voor gemiddelde, mediaan, kwartielen en IQR worden uitgelegd.

## B2 · Sneller klaar?

Opdracht: “Neem de reeks 4, 5, 5, 6 en 30. Vervang 30 door 8. Bereken het nieuwe gemiddelde en de nieuwe mediaan. Leg uit waarom het gemiddelde zoveel daalt en de mediaan niet verandert.”

Uitwerking: de nieuwe reeks is `4, 5, 5, 6, 8`. Som `4 + 5 + 5 + 6 + 8 = 28`; gemiddelde `28 : 5 = 5,6` (was 10). Geordend blijft de middelste (derde) waarde 5, dus de mediaan blijft 5. Het gemiddelde gebruikt de som: de waarde daalde van 30 naar 8, een verschil van 22, dus de som daalt van 50 naar 28 (22 : 5 = 4,4 minder). De mediaan kijkt alleen naar de middelste positie; 8 blijft groter dan 5, dus de middelste waarde verandert niet.

## C1 · Exitticket

Vraag: “De puntenstrook toont de scores van acht leerlingen: 3, 4, 4, 4, 5, 5, 6 en 20. Welke uitspraak is juist?”

Figuur: puntenstrook met `3, 4, 4, 4, 5, 5, 6, 20` op “score (punten)”, domein 0 tot 22.

**Juiste keuze: “Het gemiddelde is groter dan de mediaan door de uitschieter 20.” (keuze 1).**

Berekening: som `3 + 4 + 4 + 4 + 5 + 5 + 6 + 20 = 51`; gemiddelde `51 : 8 = 6,375`. Mediaan bij 8 waarden: gemiddelde van de 4e en de 5e waarde = `(4 + 5) : 2 = 4,5`. Dus `6,375 > 4,5`. De waarde 20 is een uitschieter.

| Keuze | Antwoord | Waarom fout / welke fout |
| --- | --- | --- |
| 1 | **Het gemiddelde is groter dan de mediaan door de uitschieter 20.** | **Juist:** `6,375 > 4,5`; de 20 verhoogt de som sterk. |
| 2 | Het gemiddelde en de mediaan zijn gelijk, want de verdeling is symmetrisch. | Fout: de verdeling is niet symmetrisch (lange staart naar 20) en het gemiddelde 6,375 verschilt van de mediaan 4,5. |
| 3 | De mediaan is groter dan het gemiddelde, omdat 4 drie keer voorkomt. | Fout: het vaakst voorkomen van 4 beïnvloedt de modus, niet zomaar de mediaan; bovendien is 4,5 kleiner dan 6,375. |
| 4 | De uitschieter 20 verandert de mediaan, maar niet het gemiddelde. | Fout: het is omgekeerd: de uitschieter verhoogt het gemiddelde sterk (zonder 20 is de som 31 en het gemiddelde ≈ 4,43); de mediaan blijft bij de meeste waarden. |

## C2 · Doelen

- **Ik kan misleidingen in diagrammen herkennen, zoals een afgeknotte y-as en percentages die niet kloppen.** Bewijs: B1 opgaven 1 en 6; B2 opgaven 1 en 3; de extra opgave over percentages.
- **Ik kan het verschil tussen het rekenkundig gemiddelde en de mediaan verklaren, zeker bij een uitschieter.** Bewijs: B1 opgaven 2–4; B2 opgaven 2 en 5; C1 (keuze 1).
- **Ik kan ontbrekende informatie opsporen en de vorm van een verdeling beschrijven (klokvormig of scheef).** Bewijs: B1 opgaven 5 en 6; B2 opgaven 4 en 6.
