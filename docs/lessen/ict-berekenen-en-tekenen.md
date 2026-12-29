# Berekenen en tekenen met ICT

**Bordtitel:** *Hoe gebruik je ICT om te rekenen en een grafiek te tekenen?*  
**Route:** `/stem/lessen/ict-berekenen-en-tekenen/` · **Lesdata:** `src/lessons/ict-berekenen-en-tekenen.js`  
**Tijd:** A 15 min · B 30 min · C 5 min

Leerplandoel: LPD 3 · Berekenen en tekenen met ICT (I-Wis-a, 1e graad A-stroom).  
Officiële doeltekst: “De leerlingen gebruiken ICT om berekeningen uit te voeren en grafische voorstellingen te maken.” Het doel geldt voor alle leerlingen van de 1e graad A-stroom.

De les laat zien wat je met elk ICT-middel doet (rekenmachine, spreadsheet, GeoGebra/Desmos) en hoe je het resultaat zinvol controleert. Alle voorbeelden en getallen zijn eigen materiaal.

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen:** schrift en schrijfgerei.
- **ICT (voor B2 en de toolbox):**
  - **Rekenmachine:** GeoGebra Scientific — `https://www.geogebra.org/scientific` (in de toolbox onder “Berekenen controleren”).
  - **GeoGebra:** `https://www.geogebra.org/graphing` (in de toolbox onder “Grafiek tekenen”; invoer `y = 2x + 1`).
  - **Desmos:** `https://www.desmos.com/calculator` (in de toolbox onder “Grafiek vergelijken”; invoer `y = 2x + 1`).
  - **Spreadsheet:** een bestaand spreadsheetprogramma met formule-invoer zoals `=2*A2+1` en een spreidingsdiagram.
- Zonder internet kan de leerkracht de berekeningen klassikaal uitwerken op het bord; de ICT-opdrachten in B2 3 en 4 worden dan klassikaal getoond.

## A1 · Voorkennis

**Vraag 1 (`rekenmachine`)**

*Opdracht:* “Je typt in de rekenmachine 7,2 × 3,5. Schat eerst de uitkomst. Bereken daarna exact. Hoe controleer je of je geen typfout maakte?”

*Figuur bij de vraag:* `7.2 * 3.5`.

*Modelantwoord:* Schatting: 7 × 3,5 = 24,5 of 7 × 4 = 28, dus de uitkomst ligt rond 25. Exact: 7,2 × 3,5 = 25,2. De exacte uitkomst ligt dicht bij de schatting, dus er is vermoedelijk geen typfout. Je kunt ook de deling controleren: 25,2 : 3,5 = 7,2.

**Vraag 2 (`spreadsheet`)**

*Opdracht:* “Waarom gebruik je voor een tabel met veel x-waarden liever een spreadsheet dan een rekenmachine? Leg uit.”

*Modelantwoord:* In een spreadsheet typ je de formule één keer. Als je de formule naar beneden sleept, rekent de spreadsheet alle waarden automatisch uit. Bovendien kun je de tabel direct als grafiek voorstellen en wijzig je een getal meteen overal.

## A2 · Presentatie

**Dia 1 · titel:** “Berekenen en tekenen met ICT” — ondertitel: “Rekenmachine, spreadsheet en GeoGebra: reken, teken en controleer.”

**Dia 2 · predict:** “Je typt 2x + 1 in het invoervak van GeoGebra. Wat verschijnt er op het tekenvlak?”  
Onthulling: GeoGebra tekent de rechte y = 2x + 1. Het punt (0; 1) ligt op de rechte en bij x = 1 is y = 3.

**Dia 3 · steps — Welk ICT-middel gebruik je waarvoor?**

- Rekenmachine: één berekening exact uitvoeren, bijvoorbeeld 1236 : 24.
- Spreadsheet: een tabel met veel waarden, bijvoorbeeld de formule `=2*A2+1`, en een grafiek van de tabel.
- GeoGebra of Desmos: een functie tekenen en aflezen, bijvoorbeeld y = 2x + 1.
- Controleer altijd: schatting, eenheid en het aantal decimalen.

**Dia 4 · value-table — Waardentabel van y = 2x + 1**

| x | −2 | −1 | 0 | 1 | 2 |
| --- | :---: | :---: | :---: | :---: | :---: |
| y = 2x + 1 | −3 | −1 | 1 | 3 | 5 |

Berekening: y = 2 · 1 + 1 = 3 bij x = 1.

**Dia 5 · equation-solver — Zo maak je deze tabel in een spreadsheet**

1. `A2 = -2` — Typ in cel A2 de eerste x-waarde: −2. Vul daarna −1, 0, 1 en 2 aan.
2. `B2 = 2 · A2 + 1` — Typ in cel B2 de formule `=2*A2+1`.
3. `B2 = 2 · (-2) + 1 = -3` — De spreadsheet berekent −3. Vul de formule naar beneden aan: −3, −1, 1, 3, 5.
4. `y = 2x + 1` — Selecteer de kolommen A en B en maak een spreidingsdiagram (of typ `2x+1` in GeoGebra).

**Dia 6 · steps — Zo lees je de grafiek en de tabel af**

- De punten uit de tabel liggen op één rechte: bij elke stap van 1 in x stijgt y met 2.
- Snijpunt met de y-as: (0; 1), want 2 · 0 + 1 = 1.
- Nulpunt: 2x + 1 = 0 geeft x = −0,5. De rechte snijdt de x-as tussen x = −1 en x = 0.

**Dia 7 · predict — Waarom haakjes bij de rekenmachine?**  
Vraag: “Je wilt 2,5 + 0,75 vermenigvuldigen met 4. Wat geeft de rekenmachine als je `2,5+0,75*4` typt? En wat moet je typen om 13 te krijgen?”  
Onthulling: zonder haakjes rekent de rekenmachine eerst 0,75 × 4 = 3 uit: 2,5 + 3 = 5,5. Met haakjes: `(2,5+0,75)*4` = 3,25 × 4 = 13.

## B1 · Leerlab

Het lab is het rekenlab (`type: 'arithmetic'`). De leerlingen mogen de berekening met ICT maken, maar moeten de exacte uitdrukking of het tussenresultaat typen. De controle vergelijkt de exacte waarde.

### Opgave 1 · `vermenigvuldigen`

*Uitdrukking bovenaan:* `48.7 * 21.2` (waarde 1032,44).

| Stap | Wat de leerling typt | Juiste waarde | Hint bij fout |
| --- | --- | --- | --- |
| 1. Schat eerst: 50 × 20 = 1000. Typ nu de exacte berekening 48,7 × 21,2. | `48.7 * 21.2` | 1032,44 | Reken 487 × 212 = 103 244 en plaats de komma: twee cijfers na de komma. |
| 2. Controleer met afgeronde factoren: bereken 49 × 21. | `49 * 21` | 1029 | 49 × 21 = 50 × 21 − 21 = 1050 − 21. |

*Uitleg:* 48,7 × 21,2 = 1032,44. 49 × 21 = 1029 ligt dicht bij 1032,44, dus de exacte uitkomst is aannemelijk.

*Typische fouten:* `48.7 * 21` = 1022,7 (de leerling rondt 21,2 af en vergeet 0,2 × 48,7 = 9,74); `487 * 212` = 103 244 (de leerling vergeet de komma twee plaatsen naar links te schuiven).

### Opgave 2 · `delen`

*Uitdrukking bovenaan:* `1236 / 24` (waarde 51,5).

| Stap | Wat de leerling typt | Juiste waarde | Hint bij fout |
| --- | --- | --- | --- |
| 1. Typ de deling: 1236 : 24. | `1236 / 24` | 51,5 | 24 × 50 = 1200, dus de uitkomst is iets meer dan 50. |
| 2. Controleer: vermenigvuldig de uitkomst opnieuw met 24. Bereken 51,5 × 24. | `51.5 * 24` | 1236 | Delen en vermenigvuldigen heffen elkaar op. |

*Uitleg:* 1236 : 24 = 51,5 en 51,5 × 24 = 1236. De deling klopt.

*Typische fouten:* `1236 * 24` = 29 664 (de leerling vermenigvuldigt in plaats van te delen); `1236 / 24 = 51` (de leerling rondt 51,5 af op een geheel getal).

### Opgave 3 · `haakjes`

*Uitdrukking bovenaan:* `(2.5 + 0.75) * 4` (waarde 13).

| Stap | Wat de leerling typt | Juiste waarde | Hint bij fout |
| --- | --- | --- | --- |
| 1. Bereken eerst wat tussen de haakjes staat: 2,5 + 0,75. | `2.5 + 0.75` | 3,25 | 2,50 + 0,75. |
| 2. Vermenigvuldig dat resultaat met 4. Typ de volledige berekening met haakjes. | `(2.5 + 0.75) * 4` | 13 | 3,25 × 4 = 13. |

*Uitleg:* 3,25 × 4 = 13. Zonder haakjes rekent de rekenmachine eerst 0,75 × 4 uit: 2,5 + 3 = 5,5.

*Typische fouten:* `2.5 + 0.75 * 4` = 5,5 (de leerling vergeet de haakjes en laat de vermenigvuldiging voorgaan); `2.5 + 0.75 = 3.25` als eindantwoord (de leerling vergeet nog met 4 te vermenigvuldigen).

## B2 · Verplichte opdrachten

**1. Rekenmachine en schatting**  
*Opdracht:* “Een tafel is 78,6 cm lang en 34,5 cm breed. Bereken de oppervlakte met de rekenmachine: 78,6 × 34,5. Een pak papier heeft 1584 bladen in 36 gelijke pakketten: hoeveel bladen zitten er in één pakket? Controleer beide met een schatting.”

*Uitwerking:* 78,6 × 34,5 = 2711,7. Schatting: 80 × 35 = 2800, dicht bij 2711,7. 1584 : 36 = 44. Schatting: 1600 : 40 = 40, dezelfde grootteorde. Controle: 44 × 36 = 1584.  
**Antwoorden:** de oppervlakte is 2711,7 cm² en er zitten 44 bladen in één pakket.

**2. Volgorde van bewerkingen met de rekenmachine**  
*Opdracht:* “Bereken met de rekenmachine: (7,2 − 2,45) × 5 en 7,2 − 2,45 × 5. Vergelijk de uitkomsten en leg uit waarom ze verschillen.”

*Uitwerking:* (7,2 − 2,45) × 5 = 4,75 × 5 = 23,75. 7,2 − 2,45 × 5 = 7,2 − 12,25 = −5,05. De haakjes zorgen ervoor dat je eerst de aftrekking doet. Zonder haakjes gaat de vermenigvuldiging voor.  
**Antwoorden:** 23,75 en −5,05.

**3. Tabel in een spreadsheet**  
*Opdracht:* “Maak in een spreadsheet een tabel voor y = 3x − 2 met x = −2, −1, 0, 1, 2. Typ in B2 de formule `=3*A2-2`. Geef de volledige tabel.”

*Uitwerking:*

| x | −2 | −1 | 0 | 1 | 2 |
| --- | :---: | :---: | :---: | :---: | :---: |
| y = 3x − 2 | −8 | −5 | −2 | 1 | 4 |

Controle: 3 · (−2) − 2 = −8; 3 · 0 − 2 = −2; 3 · 2 − 2 = 4.

**4. Grafiek in een spreadsheet**  
*Opdracht:* “Maak bij de tabel van opdracht 3 een spreidingsdiagram. Beschrijf wat je ziet en haal drie punten uit de grafiek die ook in de tabel staan.”

*Uitwerking:* De punten (−2; −8), (−1; −5), (0; −2), (1; 1) en (2; 4) liggen op één stijgende rechte. Bij elke stap van 1 in x stijgt y met 3. Drie punten uit de grafiek: (−2; −8), (0; −2) en (2; 4).  
**Antwoord:** de grafiek is een stijgende rechte door onder andere (−2; −8), (0; −2) en (2; 4).

**5. GeoGebra: snijpunten aflezen**  
*Opdracht:* “Typ in GeoGebra y = −2x + 3. Geef de coördinaten van het snijpunt met de y-as en voor welke x de y-waarde 0 is.”

*Uitwerking:* De y-as is x = 0, dus y = −2 · 0 + 3 = 3. Snijpunt: (0; 3). Voor y = 0 lost je op: −2x + 3 = 0 → −2x = −3 → x = 1,5. Snijpunt met de x-as: (1,5; 0).  
**Antwoorden:** (0; 3) en x = 1,5.

**6. Foutenanalyse — procenten in de rekenmachine**  
*Opdracht:* “Een leerling wil 15 % van 240 berekenen en typt `240 * 15` in de rekenmachine. Hij krijgt 3600 en zegt dat 15 % van 240 gelijk is aan 3600. Wat gaat er fout? Welke invoer is correct?”

*Uitwerking:* 15 % is 15/100 = 0,15, niet 15. De leerling vermenigvuldigt met 15 en vergeet te delen door 100. Correct: 240 × 0,15 = 36 (of 240 × 15 : 100 = 3600 : 100 = 36).  
**Antwoord:** de leerling gebruikt 15 in plaats van 0,15. De juiste invoer is `240*0.15` en de uitkomst is 36.

## B2 · Sneller klaar?

*Opdracht:* “Onderzoek met een spreadsheet of GeoGebra: maak de tabel van y = 2x + 1 voor x = 0, 1, 2, 3, 4, 5, 6 en bereken de som van alle y-waarden. Gebruik de functie SOM. Controleer daarna met een berekening.”

*Uitwerking:*

| x | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| y = 2x + 1 | 1 | 3 | 5 | 7 | 9 | 11 | 13 |

Som: 1 + 3 + 5 + 7 + 9 + 11 + 13 = 49. In een spreadsheet: `=SOM(B2:B8)` (of de taalgebonden naam van SOM in het programma).  
**Antwoord:** de som van de y-waarden is 49.

## C1 · Exitticket

*Opdracht:* “Je typt met de rekenmachine 18,4 × 7,5. Welke uitkomst is juist?” Figuur: `18.4 * 7.5`.

*Berekening:* 18,4 × 7,5 = 138. Controle: 18,4 × 7 = 128,8 en 18,4 × 0,5 = 9,2; 128,8 + 9,2 = 138. Schatting: 18 × 7,5 = 135.  
**Juiste antwoord: 138 (derde keuze, `answerIndex: 2`).**

| Keuze | Waardoor de leerling dit zou kiezen |
| --- | --- |
| 128,8 | De leerling vermenigvuldigt alleen met 7 en vergeet de 0,5: 18,4 × 7 = 128,8. |
| 13,8 | De leerling zet de komma één plaats te ver naar links (deelt door 10): 138 : 10 = 13,8. |
| **138** | **Juist:** 18,4 × 7,5 = 138 (128,8 + 9,2). |
| 1380 | De leerling zet de komma één plaats te ver naar rechts (vermenigvuldigt met 10): 138 × 10 = 1380. |

*Korte uitleg voor de leerkracht:* laat de leerlingen altijd de orde van grootte vergelijken. 18,4 × 7,5 moet ongeveer 140 zijn, dus 13,8 en 1380 kunnen niet kloppen.

## C2 · Doelen

| “Ik kan …”-doel | Bewijs uit B of C |
| --- | --- |
| Ik kan een berekening met de rekenmachine uitvoeren en het resultaat met een schatting controleren. | B1 opgaven 1–3: elk resultaat vergelijken met een schatting of controleberekening. B2 1–2 en 6: rekenmachine, schatting en volgorde van bewerkingen. C1: de juiste uitkomst 138 kiezen met een schatting rond 140. |
| Ik kan in een spreadsheet een tabel met een formule maken en de waarden aflezen. | B1 opgave 3: de formule met haakjes eerst uitwerken. B2 3–4: tabel voor y = 3x − 2 en spreidingsdiagram. Extra: tabel y = 2x + 1 met SOM. |
| Ik kan met GeoGebra of Desmos de grafiek tekenen van een eerstegraadsfunctie en aflezen. | B2 5: y = −2x + 3 invoeren en de snijpunten (0; 3) en (1,5; 0) aflezen. A2: tabel en grafiek van y = 2x + 1. Extra: grafiek van y = 2x + 1. |
