# Spreidingsdiagrammen

Leerplandoel: LPD 40 · Spreidingsdiagrammen (II-WisS''-d, 2e graad doorstroomfinaliteit · B+S'' (5 uur)).
Geldt voor alle leerlingen van de 2e graad doorstroomfinaliteit B+S'' (5 uur), verplicht doel
`II-WisS''-d:40`: “De leerlingen analyseren het verband tussen twee numerieke grootheden in een
dataset met behulp van een spreidingsdiagram.”

In deze les bepalen de leerlingen een trendlijn (rechte van de kleinste kwadraten), voorspellen ze
een waarde en interpreteren ze de correlatiecoëfficiënt `r` (tussen −1 en 1), ook met ICT
(GeoGebra, Desmos of rekenmachine).

## Benodigde middelen

- Projectie: computer met browser en beamer of groot scherm voor het ABC-bord.
- Leerlingen: schrift, potlood en lat (voor het tekenen van een spreidingsdiagram).
- Optioneel: GeoGebra, Desmos of een rekenmachine met statistische functies om `r` te bepalen.
- Geen handboek of werkblad nodig; alle datasets zijn fictief en eigen materiaal.

## A1 · Voorkennis

Twee open vragen met 40 seconden denktijd.

**1. Regelmaat in een tabel**

Vraag: “In een tabel staan de punten (1; 4), (2; 7), (3; 10) en (4; 13). Met hoeveel stijgt y telkens als x met 1 toeneemt? Welke y hoort bij x = 5? Leg uit.”

Modelantwoord: bij elke stap van 1 in x stijgt y met `7 − 4 = 3`. Het verband is `y = 3x + 1` (controle: `3 · 1 + 1 = 4`, `3 · 4 + 1 = 13`). Bij `x = 5` hoort `y = 3 · 5 + 1 = 16`.

**2. Positieve correlatie**

Vraag: “Wat betekent een positieve correlatie tussen twee grootheden? Geef een voorbeeld.”

Modelantwoord: een positieve correlatie betekent dat als de ene grootheid toeneemt, de andere gemiddeld ook toeneemt: de puntenwolk stijgt. Voorbeeld: hoe meer uren je studeert, hoe hoger het behaalde punt gemiddeld. Dat bewijst nog geen oorzaak en gevolg.

## A2 · Presentatie

Acht dia’s.

1. **Titeldia · “Spreidingsdiagrammen”** — ondertitel: “Twee numerieke grootheden samen in één assenstelsel: verband, trendlijn en correlatiecoëfficiënt r.”
2. **Denkvraag · “Wat is het teken van r?”** — Lengte en gewicht van tien personen stijgen samen.
   - Antwoord: positief, `r` ligt tussen 0 en 1. Als de lengte toeneemt, neemt het gewicht gemiddeld ook toe.
3. **Stappen · “Wat is een spreidingsdiagram?”**
   - Elk punt stelt één waarneming voor: x-coördinaat = eerste grootheid, y-coördinaat = tweede.
   - De puntenwolk toont of er een verband is: stijgend, dalend of geen duidelijk verband.
   - Een uitschieter is een punt dat ver van de rest van de puntenwolk ligt.
   - Op beide assen horen een schaal en een label met de eenheid.
4. **Stappen · “De trendlijn en de correlatiecoëfficiënt r”**
   - De trendlijn (rechte van de kleinste kwadraten) past zo goed mogelijk bij de puntenwolk en voorspelt `y` voor een gegeven `x`.
   - `r` ligt altijd tussen −1 en 1. `r > 0`: positief verband, stijgende trendlijn. `r < 0`: negatief verband, dalende trendlijn. `r = 0`: geen lineair verband.
   - De absolute waarde `|r|` toont de sterkte: dicht bij 1 is sterk, ongeveer 0,5 is matig, dicht bij 0 is zwak.
   - Let op: `r` meet alleen een lineair verband; een parabolisch verband kan `r ≈ 0` hebben.
5. **Vergelijking oplossen · “Trendlijn: voorspellen met y = 1,5x + 2”**
   1. `y = 1,5x + 2` — vergelijking van de trendlijn.
   2. `x = 4: y = 1,5 · 4 + 2` — vul de gegeven x in.
   3. `y = 6 + 2 = 8` — de trendlijn voorspelt y = 8 bij x = 4.
   4. `1,5 · 0 + 2 = 2` — bij x = 0 snijdt de trendlijn de y-as in (0; 2).
6. **Vergelijking oplossen · “Zo bereken je r”** — voor de vier punten (1; 2), (2; 4), (3; 5) en (4; 7):
   1. Formule: `r = Σ((xᵢ − x̄)(yᵢ − ȳ)) / √(Σ(xᵢ − x̄)² · Σ(yᵢ − ȳ)²)`.
   2. Gemiddelden: `x̄ = (1+2+3+4)/4 = 2,5` en `ȳ = (2+4+5+7)/4 = 4,5`.
   3. Sommen: `Σ(xᵢ − x̄)(yᵢ − ȳ) = (−1,5)(−2,5) + (−0,5)(−0,5) + (0,5)(0,5) + (1,5)(2,5) = 3,75 + 0,25 + 0,25 + 3,75 = 8`; `Σ(xᵢ − x̄)² = 2,25 + 0,25 + 0,25 + 2,25 = 5`; `Σ(yᵢ − ȳ)² = 6,25 + 0,25 + 0,25 + 6,25 = 13`.
   4. `r = 8 / √(5 · 13) = 8 / √65 ≈ 0,9923 ≈ 0,99` — sterk positief lineair verband.
7. **Stappen · “r bepalen met ICT en goed interpreteren”**
   - **GeoGebra:** voer de x-waarden in kolom A en de y-waarden in kolom B in. Typ `Correlatiecoëfficiënt(A1:A6, B1:B6)` (Engels: `CorrelationCoefficient`). Maak ook een spreidingsdiagram van de punten.
   - **Desmos:** maak een tabel met `x1` en `y1`, plot de punten en typ de regressie `y1 ~ a·x1 + b`. Desmos toont `r²`; het teken van `r` volgt uit de richting van de puntenwolk en `r = teken(a)·√(r²)`.
   - **Rekenmachine:** zet STAT aan, voer de paren x en y in en kies `LinReg(ax+b)`. Lees `a`, `b` en `r` af.
   - **Controleer altijd het spreidingsdiagram:** bij de punten (−2; 4), (−1; 1), (0; 0), (1; 1) en (2; 4) op `y = x²` is `r = 0`, hoewel er een duidelijk niet-lineair verband is. En correlatie is nog geen oorzaak en gevolg.
8. **Samenvatting · “Onthoud”** — Teken eerst het spreidingsdiagram met gelabelde assen; de trendlijn voorspelt y voor een gegeven x; `r` ligt tussen −1 en 1, het teken geeft de richting en `|r|` de sterkte van het lineaire verband; `r = 0` sluit een niet-lineair verband niet uit. Besluitlijn: bekijk altijd de puntenwolk samen met de trendlijn en r.

## B1 · Leerlab

Labtype `data`. De leerling bekijkt het spreidingsdiagram (met of zonder trendlijn), rekent op papier en typt een getal of kiest een antwoord. Met **Controleer** volgt feedback: bij een fout antwoord de hint, bij een juist antwoord de uitleg. Er zijn zes opgaven.

**1. Voorspellen met de trendlijn (typen, `expected: '11'`)**

- Figuur: spreidingsdiagram met punten (0; 3), (1; 6), (2; 6), (3; 8), (4; 12), `trendLine: true`, venster x van 0 tot 5 en y van 0 tot 14.
- Vraag: “Welke y voorspelt de trendlijn voor x = 4?”
- Juist: de rechte van de kleinste kwadraten door deze punten is `y = 2x + 3` (gemiddeld punt (2; 7), helling 2). Voor `x = 4`: `y = 2 · 4 + 3 = 11`.
- Typische fout: het punt (4; 12) aflezen (dat ligt boven de trendlijn) in plaats van de rechte te gebruiken. De voorspelling gebruikt de trendlijn, niet het dichtstbijzijnde punt.

**2. Teken van de correlatie (keuze)**

- Figuur: spreidingsdiagram “Schermtijd en punten” met punten (1; 9), (2; 8), (3; 6), (4; 5), (5; 3) en trendlijn.
- Keuzes: positief (r > 0), negatief (r < 0), geen correlatie (r = 0).
- Juist: keuze 2 (negatief). De punten dalen: hoe meer uren schermtijd, hoe lager de punten. De berekende correlatie is `r ≈ −0,9934 ≈ −0,99`.
- Typische fout: “positief” omdat de getallen stijgen als je van links naar rechts de x-as leest, terwijl de y-waarden dalen.

**3. Sterkte van r (keuze)**

- Figuur: spreidingsdiagram met punten (1; 13), (2; 10), (3; 10), (4; 9), (5; 8), (6; 3) en trendlijn; de correlatie van deze punten is `r ≈ −0,9200`.
- Vraag: “Een dataset heeft correlatiecoëfficiënt r = −0,92. Welke uitspraak is juist?”
- Keuzes:
  1. Sterk negatief lineair verband: als x toeneemt, daalt y ongeveer volgens een rechte.
  2. Zwak negatief verband, want r is kleiner dan 0.
  3. Sterk positief verband, want |r| is dicht bij 1.
  4. Geen verband, want r is niet gelijk aan 1.
- Juist: keuze 1. Het minteken geeft de richting (dalend), `|r| = 0,92` is dicht bij 1 (sterk).
- Waarom de andere keuzes fout zijn: keuze 2 verwart het teken met de sterkte; keuze 3 vergeet het minteken; keuze 4 denkt dat alleen `r = 1` een verband geeft, terwijl ook `|r|` dicht bij 1 sterk is en `r` tussen −1 en 1 ligt.

**4. Uitschieter herkennen (keuze)**

- Figuur: spreidingsdiagram met punten (1; 2), (2; 4), (3; 5), (4; 7), (5; 8), (6; 18), venster x 0–7 en y 0–20.
- Vraag: “Welk punt is een uitschieter in dit spreidingsdiagram?”
- Keuzes: (2; 4), (5; 8), (6; 18), er is geen uitschieter.
- Juist: keuze 3, punt (6; 18). De eerste vijf punten stijgen regelmatig (de trend door de eerste vijf is ongeveer `y = 1,5x + 0,7`; bij x = 6 verwacht je ongeveer 9,7). Het punt (6; 18) ligt ver boven die trend.
- Typische fout: (5; 8) kiezen omdat het hoogste van de regelmatige punten is; (5; 8) past wel bij de trend.

**5. Niet-lineair verband (keuze)**

- Figuur: spreidingsdiagram van de punten (−2; 4), (−1; 1), (0; 0), (1; 1), (2; 4) op `y = x²`.
- Vraag: “De punten liggen op de parabool y = x². Wat is de correlatiecoëfficiënt ongeveer?”
- Keuzes: ongeveer 1 want er is een duidelijk verband; ongeveer 0 want het verband is niet lineair en symmetrisch; ongeveer −1 want de punten dalen daarna stijgen; ongeveer 0,5 want de helft van de punten stijgt.
- Juist: keuze 2, `r = 0`. De rechte van de kleinste kwadraten is `y = 2` (helling 0) en de positieve en negatieve producten `(x − x̄)(y − ȳ)` heffen elkaar precies op. Er is wel een duidelijk verband, maar het is niet lineair.
- Typische fout: keuze 1: een duidelijk verband verwarren met een lineair verband.

**6. Tweede trendlijn (typen, `expected: '8'`)**

- Figuur: spreidingsdiagram met punten (0; 2), (1; 2), (2; 5), (3; 6), (4; 5), (5; 7), `trendLine: true`, venster x 0–7 en y 0–9.
- Vraag: “Welke y voorspelt de trendlijn voor x = 6?”
- Juist: de trendlijn is `y = x + 2` (gemiddeld punt (2,5; 4,5), helling 1; punten:
  x̄ = 2,5, ȳ = 4,5, Σ(x−x̄)(y−ȳ) = 17,5, Σ(x−x̄)² = 17,5, dus a = 1 en b = 4,5 − 1·2,5 = 2).
  Voor `x = 6`: `y = 6 + 2 = 8`.
- Typische fout: het hoogste gegeven punt (5; 7) als antwoord geven of de helling 1 vergeten en 2 + 6 verkeerd berekenen.

## B2 · Verplichte opdrachten

**1. Verband beschrijven en r bepalen (context)**

Opdracht: “Een leerling onderzoekt het verband tussen het aantal uren studie (x) en het behaalde punt (y). De punten zijn (1; 10), (2; 11), (3; 10), (4; 14), (5; 13) en (6; 16). Beschrijf de puntenwolk: stijgt of daalt ze? Is r positief of negatief? Bepaal r met GeoGebra of Desmos.”

Uitwerking: de puntenwolk stijgt: over het algemeen stijgt het punt als er meer uren gestudeerd wordt. Dus is `r` positief. Met GeoGebra/Desmos vind je `r ≈ 0,8827 ≈ 0,88` (dus een sterk positief lineair verband). De rechte van de kleinste kwadraten is ongeveer `y = 1,14x + 8,33`.

**2. Sterkte vergelijken**

Opdracht: “Twee datasets hebben correlatiecoëfficiënt r = −0,92 (dataset A) en r = 0,65 (dataset B). Welke dataset heeft het sterkste lineaire verband? Verklaar met de absolute waarde van r en vermeld de richting.”

Uitwerking: `|−0,92| = 0,92` en `|0,65| = 0,65`. Omdat 0,92 > 0,65 heeft **dataset A** het sterkste lineaire verband. Dataset A heeft een negatief verband (dalende trendlijn), dataset B een positief verband (stijgende trendlijn).

**3. Trendlijn gebruiken en interpreteren (foutenanalyse)**

Opdracht: “De regressierechte van uren studie (x) en punt (y) is y = 0,8x + 12,4. Een leerling schrijft: ‘Bij 5 uur studie is het punt 5 × 12,4 + 0,8.’ Wat is de fout? Bereken het juiste voorspelde punt. Wat betekent het getal 12,4 en wat betekent de helling 0,8?”

Uitwerking: de leerling verwisselt de plaats van `x` en de constante: hij vermenigvuldigt 5 met 12,4 en telt 0,8 erbij op. Correct is `y = 0,8 · 5 + 12,4 = 4 + 12,4 = 16,4`. Het getal **12,4** is de voorspelde waarde bij `x = 0` (0 uur studie); dat is een extrapolatie en dus voorzichtig te interpreteren. De helling **0,8** betekent dat het voorspelde punt met 0,8 stijgt per extra uur studie.

**4. Uitschieter en trendlijn**

Opdracht: “Een dataset van tien punten ligt bijna op een stijgende rechte, behalve één punt dat veel hoger ligt. Leg uit wat dat uitschietpunt doet met de trendlijn en met r. Moet je dat punt altijd verwijderen? Leg uit.”

Uitwerking: het hoge punt trekt de trendlijn omhoog (de helling en/of het snijpunt met de y-as veranderen) en verlaagt de absolute waarde van `r`, omdat het punt niet bij het patroon van de andere punten past. Je mag het punt **niet zomaar verwijderen**: controleer eerst of het een meetfout is of een echte waarneming. Is het echt, dan meld je beide resultaten (met en zonder het punt) en verklaar je het verschil.

**5. Parabolisch verband**

Opdracht: “Een verband is parabolisch: de punten zijn (−2; 4), (−1; 1), (0; 0), (1; 1) en (2; 4). Leg uit waarom r = 0. Betekent r = 0 dat er geen verband is?”

Uitwerking: de gemiddelden zijn `x̄ = 0` en `ȳ = (4 + 1 + 0 + 1 + 4)/5 = 2`. De producten `(x − x̄)(y − ȳ)` zijn:
`(−2)(2) = −4`, `(−1)(−1) = 1`, `0·(−2) = 0`, `1·(−1) = −1`, `2·2 = 4`; de som is `−4 + 1 + 0 − 1 + 4 = 0`. De teller van `r` is dus 0 en `r = 0`. Dat betekent **geen lineair verband**, niet geen verband: het spreidingsdiagram toont een duidelijke U-vorm.

**6. Context: correlatie en oorzaak**

Opdracht: “Een ijsverkoop vergelijkt de temperatuur (°C) met het aantal verkochte ijsjes. De correlatiecoëfficiënt is r = 0,85. Is het verband positief of negatief? Is het sterk of matig? Mag je besluiten dat warmte de verkoop veroorzaakt? Verklaar.”

Uitwerking: `r = 0,85 > 0`, dus positief verband: bij hogere temperatuur worden er gemiddeld meer ijsjes verkocht. `|r| = 0,85` ligt dicht bij 1: een redelijk sterk tot sterk positief lineair verband. Je mag **niet** zonder meer besluiten dat warmte de verkoop veroorzaakt: correlatie is geen causaal verband. Andere factoren (vakantie, seizoen, promotie) spelen ook mee; je zou een experiment of meer gegevens nodig hebben.

**Criteria voor open werk (B2):**

- Het spreidingsdiagram wordt beschreven met richting (stijgend/dalend) en sterkte.
- Het teken van `r` en de absolute waarde `|r|` worden afzonderlijk geduid.
- Een voorspelling met de trendlijn wordt berekend door x in te vullen, niet door een punt af te lezen.
- Bij een uitschieter worden effect op trendlijn en r benoemd; verwijderen wordt genuanceerd.
- Het verschil tussen correlatie en causaliteit wordt expliciet gemaakt.

## B2 · Sneller klaar?

Opdracht: “Gegeven de punten (0; 1), (1; 2), (2; 3) en (3; 4). Bepaal de trendlijn. Vervang daarna (3; 4) door (3; 10) en bepaal de nieuwe trendlijn en de nieuwe correlatiecoëfficiënt r met GeoGebra of met de formule. Wat is het effect van het nieuwe punt op de helling en op r?”

Uitwerking:

- Originele punten liggen op `y = x + 1`: helling `a = 1`, snijpunt `b = 1`, `r = 1` (perfect positief lineair verband).
- Nieuwe punten: (0; 1), (1; 2), (2; 3), (3; 10).
  - `x̄ = 1,5`, `ȳ = (1 + 2 + 3 + 10)/4 = 4`.
  - `Σ(x − x̄)² = (−1,5)² + (−0,5)² + (0,5)² + (1,5)² = 2,25 + 0,25 + 0,25 + 2,25 = 5`.
  - `Σ(x − x̄)(y − ȳ) = (−1,5)(−3) + (−0,5)(−2) + (0,5)(−1) + (1,5)(6) = 4,5 + 1 − 0,5 + 9 = 14`.
  - Helling `a = 14 : 5 = 2,8`; snijpunt `b = 4 − 2,8 · 1,5 = 4 − 4,2 = −0,2`. Nieuwe trendlijn: `y = 2,8x − 0,2`.
  - `Σ(y − ȳ)² = (−3)² + (−2)² + (−1)² + 6² = 9 + 4 + 1 + 36 = 50`.
  - `r = 14 / √(5 · 50) = 14 / √250 ≈ 0,8854 ≈ 0,89`.
- Effect: het nieuwe punt trekt de trendlijn sterk omhoog: de helling stijgt van 1 naar 2,8 en het snijpunt daalt van 1 naar −0,2. De correlatie daalt van 1 naar ongeveer 0,89 omdat het nieuwe punt niet op de oude rechte ligt; er ontstaat meer spreiding rond de nieuwe trendlijn.

## C1 · Exitticket

Vraag: “Voor een dataset van 15 punten vindt een leerling de correlatiecoëfficiënt r = 0,12. Welke conclusie is juist?”

**Juiste keuze: “Er is een zwak positief lineair verband; bekijk zeker het spreidingsdiagram, want er kan een niet-lineair verband zijn.” (keuze 1).**

Uitleg: `r = 0,12` is positief (stijgende, maar zeer zwakke lineaire tendens) en ligt dicht bij 0. `|r| = 0,12` is dus een zwak lineair verband. Omdat `r` alleen een lineair verband meet, kan er toch een duidelijk niet-lineair verband zijn (zoals een parabool, waar `r = 0` kan zijn); daarom bekijk je altijd het spreidingsdiagram.

| Keuze | Antwoord | Waarom fout / welke fout |
| --- | --- | --- |
| 1 | **Zwak positief lineair verband; bekijk zeker het spreidingsdiagram.** | **Juist:** positief teken, `|r| = 0,12` is zwak, en `r` sluit een niet-lineair verband niet uit. |
| 2 | Er is een sterk positief verband, want r is positief. | Fout: verwart het teken (richting) met de sterkte. Een klein positief getal zoals 0,12 is zwak, niet sterk. |
| 3 | Er is zeker geen enkel verband, want r ligt dicht bij 0. | Fout: `r ≈ 0` betekent alleen geen (sterk) lineair verband; een parabool of andere niet-lineaire relatie kan wel bestaan. |
| 4 | De trendlijn daalt, want r is kleiner dan 0,5. | Fout: de trendlijn daalt alleen bij `r < 0`; hier is `r = 0,12 > 0`, dus de trendlijn stijgt licht. 0,5 is geen schakel tussen stijgen en dalen. |

## C2 · Doelen

- **Ik kan punten in een spreidingsdiagram plaatsen en aflezen bij twee numerieke grootheden.** Bewijs: B1 opgaven 1–6 (puntenwolken en trendlijnen aflezen), B2 opgave 1 en de schetsopdrachten.
- **Ik kan de trendlijn gebruiken om een waarde te voorspellen en het teken van de correlatie bepalen.** Bewijs: B1 opgaven 1, 2, 6; B2 opgaven 2 en 3.
- **Ik kan de sterkte van de correlatiecoëfficiënt r interpreteren en een niet-lineair verband herkennen.** Bewijs: B1 opgaven 3, 4 en 5; B2 opgaven 2, 4 en 5; C1.
