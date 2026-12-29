# Tabellen en diagrammen

Leerplandoel: LPD 35 · Informatie uit tabellen en diagrammen (I-Wis-a, 1e graad A-stroom).
Geldt voor alle leerlingen van de 1e graad A-stroom (basisgeletterdheid, verplicht doel). De les
oefent het lezen en gebruiken van informatie uit tabellen, staafdiagrammen, cirkeldiagrammen en
lijndiagrammen in betekenisvolle contexten.

## Benodigde middelen

- Projectie: computer met browser en beamer of groot scherm voor het ABC-bord.
- Leerlingen: schrift, potlood, lat of ruitjespapier.
- Optioneel: een rekenmachine om procentberekeningen te controleren. Niet verplicht.
- Geen handboek of werkblad nodig: alle opgaven staan op het bord en in de lesdata.
- Alle figuren en gegevens zijn fictief en eigen materiaal.

## A1 · Voorkennis

Bij deze instap horen twee open vragen met elk 40 seconden denktijd.

**1. Tabel lezen — treinritten**

Vraag: “Een trein vertrekt om 08:12 in Gent en komt aan om 08:47 in Brugge. Hoeveel minuten duurt de rit? Leg uit hoe je rekent.”

Modelantwoord: Van 08:12 tot 08:47 zijn er `47 − 12 = 35` minuten. Je kijkt hoeveel minuten na 8 uur vertrek en aankomst liggen en trekt de beginminuten af van de eindminuten.

**2. Staafdiagram lezen**

Vraag: “In een staafdiagram staan de sporten van een klas: voetbal 12 leerlingen, tennis 7 leerlingen en zwemmen 9 leerlingen. Welke sport heeft het grootste aantal? Hoeveel leerlingen verschil is er met de kleinste sport?”

Modelantwoord: Voetbal heeft het grootste aantal: 12 leerlingen. De kleinste groep is tennis met 7 leerlingen. Het verschil is `12 − 7 = 5` leerlingen.

## A2 · Presentatie

De presentatie heeft zeven dia’s en volgt de vaste volgorde.

1. **Titeldia · “Tabellen en diagrammen”** — ondertitel: “Lees de gegevens af, reken ermee en kies de juiste voorstelling.” De les draait om de drie stappen: lezen, rekenen en kiezen.
2. **Denkvraag · “Welk diagram past bij een verloop in de tijd?”** — De klas kiest tussen een tabel, een staafdiagram, een cirkeldiagram en een lijndiagram voor de temperatuur per maand.
   - Redenering: de maanden staan in tijdsvolgorde; een lijn verbindt de punten in die volgorde en toont het stijgen en dalen. Een staafdiagram vergelijkt losse categorieën; een cirkeldiagram toont delen van een geheel (samen 100 %).
3. **Stappen · “Eerst goed lezen: tabel en diagram”**
   - Lees titel, legenda, eenheden en assenopschriften. Zonder die informatie kan je een tabel of diagram verkeerd interpreteren.
   - In een tabel zoek je de juiste rij en kolom en controleer je de eenheid (min, €, leerlingen, °C).
   - Staafdiagram: hoogte van de staaf = aantal per categorie; de categorieën staan naast elkaar.
   - Cirkeldiagram: elke sector is een deel van het geheel; alle sectoren samen zijn 100 %.
   - Lijndiagram: de punten staan in volgorde verbonden en tonen het verloop.
4. **Waardentabel · “Prijslijst in de kantine”** — broodje € 2,40; soep € 3,10; koffie € 1,80.
   - Berekening: 2 broodjes + 1 soep: `2 × € 2,40 + € 3,10 = € 4,80 + € 3,10 = € 7,90`.
   - Betalen met € 10: `€ 10 − € 7,90 = € 2,10` terug.
5. **Uitgewerkt voorbeeld · “Van tabel naar berekening”** (vier stappen)
   1. `2 × 2,40 = 4,80` — twee broodjes kosten € 4,80.
   2. `4,80 + 3,10 = 7,90` — samen met één soep kost het € 7,90.
   3. `10 − 7,90 = 2,10` — met € 10 betaald krijg je € 2,10 terug.
   4. `40 + 5 = 45` — bus van 09:20 tot 10:05: 40 minuten tot 10 uur en nog 5 minuten, samen 45 minuten.
6. **Stappen · “Cirkeldiagram en lijndiagram”**
   - Cirkeldiagram: 12 van de 40 leerlingen nemen de bus: `12 : 40 = 0,3 = 30 %`.
   - Controle: de percentages van alle sectoren samen zijn 100 %.
   - Lijndiagram: januari 4 °C, februari 6 °C: stijging `6 − 4 = 2 °C`.
   - Maart 11 °C, april 8 °C: `8 − 11 = −3 °C`. Bij een daling is nieuw − oud negatief.
7. **Samenvatting · “Onthoud”** — Lees eerst titel, legenda, eenheden en assen; zoek de juiste rij of kolom; reken stap voor stap en vermeld de eenheid. Besluitlijn: een tabel of diagram krijgt pas betekenis als je weet wat elke rij, staaf, sector of punt voorstelt.

## B1 · Leerlab

Labtype: `data` (`src/labs/DataLab.vue` met `src/labs/DataFigure.vue` en `src/labs/data.js`). De leerling leest de figuur, rekent op papier, typt een getal (met eenheden zoals min, €, %, °C) of kiest een antwoord en klikt op **Controleer**. Na een fout antwoord blijft de invoer staan en verschijnt de hint; na een juist antwoord volgt de uitleg en kan de leerling verder met **Volgende** (of **Opnieuw** na de laatste opgave).

Er zijn zes opgaven.

**1. Treintijd (typen, `expected: '35'`, eenheid min)**

- Figuur: tabel “Spoorboekje · trein naar Brugge”: Gent 08:12, Brugge 08:47.
- Vraag: “Hoeveel minuten duurt de rit van Gent naar Brugge?”
- Juist antwoord: `47 − 12 = 35` min.
- Typische fout: 59 min (12 en 47 verkeerd om opgeteld of minuten en uren door elkaar gehaald) of 25 min (47 − 12 fout uitgerekend). De hint herinnert eraan dat je de minuten na 8 uur met elkaar vergelijkt.

**2. Prijslijst (typen, `expected: '7,2'`, eenheid €)**

- Figuur: tabel “Prijslijst · leerlingenrestaurant”: broodje € 2,40; soep € 3,10; koffie € 1,80.
- Vraag: “Hoeveel kosten 3 broodjes?”
- Juist antwoord: `3 × 2,40 = 7,20`, dus € 7,20 (ook `7.2` met een punt wordt aanvaard door de exacte controle).
- Typische fout: de prijs van de soep nemen (€ 3,10) of 3 + 2,40 = 5,40 rekenen (optellen in plaats van vermenigvuldigen).

**3. Hoogste sport (keuze)**

- Figuur: staafdiagram “Sportkeuze in de klas”: voetbal 12, tennis 7, zwemmen 9; y-as 0 tot 15, eenheid leerlingen.
- Vraag: “Welke sport heeft de meeste leerlingen?”
- Keuzes: 1. Voetbal · 2. Tennis · 3. Zwemmen.
- Juist: keuze 1 (Voetbal), want 12 > 9 > 7.
- Typische fout: zwemmen kiezen omdat 9 dichter bij 12 lijkt of naar de volgorde van de keuzeknoppen kijken zonder de staafhoogtes te vergelijken.

**4. Fietspercentage (typen, `expected: '50'`, eenheid %)**

- Figuur: cirkeldiagram “Vervoer naar school”: bus 10, fiets 15, te voet 5. De legenda toont de aantallen (bewust geen percentages).
- Vraag: “Hoeveel procent van de leerlingen komt met de fiets?”
- Juist antwoord: totaal `10 + 15 + 5 = 30`; `15 : 30 = 0,5`; `0,5 × 100 = 50 %`.
- Typische fout: `15 : 30 = 0,5` invullen (het percentage werd niet met 100 vermenigvuldigd), of 10/30 = 33,3 % nemen (de bus in plaats van de fiets).

**5. Temperatuurverandering (typen, `expected: '-3'`, eenheid °C)**

- Figuur: lijndiagram “Watertemperatuur in het zwembad”: jan 16, feb 18, mrt 15, apr 17, mei 20 (°C).
- Vraag: “Met hoeveel °C verandert de temperatuur van februari tot maart? Typ het getal met het juiste teken.”
- Juist antwoord: nieuw − oud = `15 − 18 = −3`. De temperatuur daalt met 3 °C; de verandering is −3 °C.
- Typische fout: `3` invullen (de daling mag niet positief worden genoteerd) of `18 − 15 = 3` rekenen (oud − nieuw in plaats van nieuw − oud).

**6. Beste voorstelling (keuze)**

- Figuur: tabel “Bezoekers van het zwembad”: ma 40, di 55, wo 48, do 60, vr 72, za 90.
- Vraag: “Je wilt tonen hoe het aantal bezoekers van maandag tot zaterdag verandert. Welke voorstelling kies je het best?”
- Keuzes:
  1. Een cirkeldiagram, want je ziet elk deel van het totaal.
  2. Een lijndiagram, want de dagen staan in volgorde en je ziet het verloop.
  3. Een tabel zonder assen, want je wilt vooral de losse getallen tonen.
- Juist: keuze 2 (lijndiagram). De dagen staan in tijdsvolgorde; het verloop is het centrale gegeven.
- Typische fout: keuze 1 (een cirkeldiagram past bij delen van een geheel die samen 100 % vormen, niet bij een verloop over zes dagen).

## B2 · Verplichte opdrachten

**1. Busrit**

Opdracht: “Bus 14 vertrekt om 09:20 en komt aan om 10:05. Hoeveel minuten duurt de rit? Leg uit.”

Uitwerking: van 09:20 tot 10:00 is 40 minuten (20 tot 60); van 10:00 tot 10:05 is 5 minuten. Samen `40 + 5 = 45` minuten. Antwoord: **45 minuten**.

**2. Kantine**

Opdracht: “In de prijslijst kosten broodjes € 2,40, soep € 3,10 en koffie € 1,80. Je koopt 2 broodjes en 1 soep en betaalt met € 10. Hoeveel kost het en hoeveel krijg je terug?”

Uitwerking: `2 × € 2,40 = € 4,80`; `€ 4,80 + € 3,10 = € 7,90`. Wisselgeld: `€ 10,00 − € 7,90 = € 2,10`. Antwoord: **€ 7,90 te betalen en € 2,10 terug**.

**3. Sporten**

Opdracht: “Een staafdiagram toont het aantal leerlingen per sport: voetbal 12, tennis 7, zwemmen 9, turnen 5. Hoeveel leerlingen doen aan een sport mee? Wat is het verschil tussen de grootste en de kleinste groep?”

Uitwerking: totaal `12 + 7 + 9 + 5 = 33` leerlingen. Grootste groep: voetbal met 12; kleinste groep: turnen met 5. Verschil: `12 − 5 = 7` leerlingen. Antwoord: **33 leerlingen en een verschil van 7 leerlingen**.

**4. Vervoer in percentages**

Opdracht: “Een cirkeldiagram toont de vervoermiddelen van 40 leerlingen: bus 12, fiets 20, te voet 8. Bereken per groep het percentage en controleer dat ze samen 100 % geven.”

Uitwerking: totaal `12 + 20 + 8 = 40`.

- Bus: `12 / 40 × 100 = 30 %`
- Fiets: `20 / 40 × 100 = 50 %`
- Te voet: `8 / 40 × 100 = 20 %`
- Controle: `30 + 50 + 20 = 100 %`.

Antwoord: **30 %, 50 % en 20 %**.

**5. Museumbezoekers**

Opdracht: “Het aantal museumbezoekers per maand staat in een lijndiagram: jan 120, feb 150, mrt 210, apr 180, mei 260, jun 300. In welke maand zijn er het meeste bezoekers? Bereken de verandering van maart tot april (nieuw − oud).”

Uitwerking: het grootste aantal is 300 in **juni**. Van maart naar april: `180 − 210 = −30` bezoekers; het aantal daalt met 30 bezoekers. Antwoord: **juni; verandering −30 bezoekers**.

**6. Foutenanalyse: percentage en aantal**

Opdracht: “Een leerling leest in een cirkeldiagram ‘25 %’ bij de fietsers. Er zijn 60 leerlingen. Hij schrijft: ‘Dus 25 leerlingen komen met de fiets.’ Wat is de fout? Bereken het juiste aantal.”

Uitwerking: 25 % betekent 25 van de 100, niet 25 leerlingen. Je moet het percentage toepassen op het totaal: `25 % van 60 = 0,25 × 60 = 15`. Antwoord: **er komen 15 leerlingen met de fiets**. De leerling verwarde het percentage met een absoluut aantal.

**Criteria voor open werk (B2):**

- Elke berekening vertrekt uit de juiste rij, kolom, staaf, sector of punt.
- De eenheid staat bij het antwoord (min, €, leerlingen, %, bezoekers).
- Bij een percentage staat de volledige berekening (`deel : totaal × 100`) en een controle dat de som 100 % is.
- Bij een daling of verandering wordt nieuw − oud berekend en het teken correct genoteerd.

## B2 · Sneller klaar?

Opdracht: “Een staafdiagram van een winkel begint op de y-as bij 45. De verkoop is maandag 46, dinsdag 50 en woensdag 48 stuks. Leg uit waarom het diagram de verschillen overdrijft. Welk percentage van de getekende schaal (45 tot en met 50) is het verschil tussen maandag en dinsdag?”

Uitwerking:

- De getekende hoogte boven de baseline 45 is maandag `46 − 45 = 1`, dinsdag `50 − 45 = 5` en woensdag `48 − 45 = 3`.
- Daardoor lijkt dinsdag vijf keer zo hoog als maandag (`5 : 1 = 5`), terwijl de werkelijke verkoop slechts `50 : 46 ≈ 1,09` keer groter is.
- Het verschil tussen maandag en dinsdag is `50 − 46 = 4` stuks. De getekende schaal loopt van 45 tot 50 en is 5 eenheden hoog: `4 : 5 = 0,8 = 80 %`.
- Met een y-as vanaf 0 zouden de staven 46, 50 en 48 bijna even hoog zijn; de verschillen worden dan eerlijk getoond.

Antwoord: **de y-as begint bij 45 in plaats van 0; het verschil van 4 is 80 % van de getekende schaal van 5**.

## C1 · Exitticket

Vraag: “De puntenstrook toont de prijzen van acht broodjes. Hoeveel procent van de broodjes kostte € 3?”

Figuur: puntenstrook met acht waarden: `2, 2, 2, 2, 3, 3, 3, 4` (as: prijs (€)).

**Juiste keuze: 37,5 % (keuze 3).**

Berekening: er zijn 8 broodjes; 3 daarvan kosten € 3. `3 : 8 = 0,375 = 37,5 %`.

| Keuze | Antwoord | Waarom fout / welke fout |
| --- | --- | --- |
| 1 | 50 % | Telt de vier broodjes van € 2 in plaats van de drie van € 3 (`4 : 8 = 50 %`). Verkeerde groep vertegenwoordigers geteld. |
| 2 | 33,3 % | Deelt 3 door 9 in plaats van door 8 (bijvoorbeeld door de prijzen 2 + 3 + 4 = 9 op te tellen) of verwart 3 van 8 met één derde. |
| 3 | **37,5 %** | **Juist:** `3 : 8 × 100 = 37,5 %`. |
| 4 | 3 % | Noteert het absolute aantal (3 broodjes) rechtstreeks als percentage en deelt niet door het totaal. |

## C2 · Doelen

- **Ik kan gegevens aflezen uit een tabel, een staafdiagram, een cirkeldiagram en een lijndiagram.** Bewijs: B1 opgaven 1–5 (tabel, staafdiagram, cirkeldiagram, lijndiagram) en B2 opgaven 1–5.
- **Ik kan met gegevens rekenen, zoals een tijdsverschil, een prijs of een percentage berekenen.** Bewijs: B1 opgaven 1 (tijdsverschil), 2 (prijs), 4 (percentage), 5 (negatieve verandering); B2 opgaven 1, 2, 4, 5; C1 (percentage uit een puntenstrook).
- **Ik kan de juiste voorstellingswijze kiezen voor een situatie en mijn keuze verklaren.** Bewijs: B1 opgave 6 (lijndiagram bij verloop in de tijd), B2 opgave 3–4 en de extra opgave over de afgeknotte y-as.
