# Voorschrift, grafiek, tabel en verwoording

Leerplandoel: LPD 23 · Voorschrift, grafiek, tabel en verwoording  
Geldt voor: 2e graad doorstroomfinaliteit · B+S'' (5 uur), leerplan II-WisS''-d (versie oktober 2024)  
Lesdata: `src/lessons/voorschrift-grafiek-tabel.js` · Route: `/stem/lessen/voorschrift-grafiek-tabel/`  
Bordtitel: *Hoe bepaal je het voorschrift van een eerstegraadsfunctie uit een tabel, een grafiek of een verwoording?* · Tijd: A 15 min · B 30 min · C 5 min

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen:** schrift (liefst ruitjes), potlood, lat of geodriehoek.
- **Niet nodig:** rekenmachine, handboek of leerlingentoestellen.
- **Toolbox:** de les heeft geen online tools.

## A1 · Voorkennis

**Vraag 1 (`functiewaarden`)** · *De grafiek hiernaast hoort bij f(x) = 3x − 2. Bereken f(1) en f(2). Hoe zie je in de grafiek dat de rechte stijgt?*  
Figuur: `linear-function` met a = 3, b = −2, domain [−2, 3], range [−6, 6].

Modelantwoord: \(f(1) = 3 \cdot 1 - 2 = 1\) en \(f(2) = 3 \cdot 2 - 2 = 4\). De rechte stijgt omdat \(a = 3 > 0\): elke stap van 1 naar rechts geeft 3 eenheden omhoog. In de grafiek loopt de rechte van linksonder naar rechtsboven.

**Vraag 2 (`twee-punten`)** · *Een rechte gaat door (0; 4) en (2; 10). Met hoeveel stijgt y als x met 1 toeneemt? Welk voorschrift hoort erbij?*

Modelantwoord: Van \((0; 4)\) naar \((2; 10)\) stijgt \(y\) met \(10 - 4 = 6\), terwijl \(x\) met \(2 - 0 = 2\) toeneemt. Per eenheid is dat \(6 : 2 = 3\). De waarde bij \(x = 0\) is 4, dus \(b = 4\). Het voorschrift is \(f(x) = 3x + 4\). Controle: \(f(2) = 3 \cdot 2 + 4 = 10\).

## A2 · Presentatie

De presentatie bestaat uit negen dia's:

1. **Voorschrift, grafiek, tabel en verwoording** (titel): elk eerstegraads verband is \(f(x) = ax + b\); van elke voorstelling ga je naar de andere.
2. **Taxi: welke a en b?** (denkvraag): € 4 vaste kost en € 2 per kilometer. Antwoord: \(a = 2\) (euro per kilometer) en \(b = 4\) (vaste kost), dus \(f(x) = 2x + 4\). Bij € 24: \(2x + 4 = 24 \to 2x = 20 \to x = 10\) km.
3. **De eerstegraadsfunctie f(x) = ax + b** (definitie):
   - \(a\) is de richtingscoëfficiënt: verandering van \(y\) per eenheid toename van \(x\);
   - \(b\) is het snijpunt met de y-as: \(f(0) = b\);
   - \(a > 0\): stijgend; \(a < 0\): dalend; \(a = 0\): constant;
   - uit twee punten: \(a = \frac{y_2 - y_1}{x_2 - x_1}\);
   - voorbeeld: \(f(x) = 2x + 3\), \(a = 2\), \(b = 3\), \(f(2) = 7\).
4. **De rechte van f(x) = 2x + 3** (layout `linear-function`, figuur \(a = 2, b = 3\), domain [−4, 4], range [−6, 9]):
   - het snijpunt met de y-as is \((0; 3)\), dus \(b = 3\);
   - \(f(1) = 5\) en \(f(2) = 7\);
   - de rechte stijgt met 2 eenheden per eenheid naar rechts, dus \(a = 2\);
   - het snijpunt met de x-as is \((-1{,}5; 0)\).
5. **Tabel van f(x) = 2x + 3** (layout `value-table`):

   | x | 0 | 1 | 2 | 3 |
   | --- | --- | --- | --- | --- |
   | f(x) | 3 | 5 | 7 | 9 |

   Berekening: \(a = (7 - 3)/(2 - 0) = 2\) en \(b = f(0) = 3\). De tabel toont ook meteen het snijpunt met de y-as.
6. **Uitgewerkt voorbeeld: van tabel naar voorschrift** (layout `equation-solver`):
   - \(f(x) = ax + b\) — we zoeken \(a\) en \(b\);
   - \(a = \frac{y_2 - y_1}{x_2 - x_1} = \frac{7 - 3}{2 - 0} = 2\) — met de punten \((0; 3)\) en \((2; 7)\);
   - \(b = f(0) = 3\) — de y-waarde bij \(x = 0\);
   - \(f(x) = 2x + 3\) — controle: \(f(2) = 2 \cdot 2 + 3 = 7\).
7. **Uitgewerkt voorbeeld: van verwoording naar voorschrift** (layout `equation-solver`):
   - \(f(x) = ax + b\) — \(x\) = aantal uren, \(f(x)\) = prijs in euro;
   - \(a = 2\) — € 2 per uur;
   - \(b = 5\) — € 5 vaste kost, ook bij 0 uur;
   - \(f(x) = 2x + 5\) — controle: \(f(3) = 2 \cdot 3 + 5 = 11\), dus € 11 voor 3 uur.
8. **Van voorschrift naar tabel en grafiek** (stappen):
   - kies x-waarden en bereken \(f(x) = 2x + 3\): \(f(-1) = 1\), \(f(0) = 3\), \(f(1) = 5\), \(f(2) = 7\);
   - zet de koppels in een tabel: \((-1; 1)\), \((0; 3)\), \((1; 5)\), \((2; 7)\);
   - teken de assen, zet minstens twee punten in het rooster en trek de rechte erdoor;
   - lees af: snijpunt met de y-as \((0; 3)\), nulwaarde \(x = -1{,}5\).
9. **Onthoud** (samenvatting):
   - uit een tabel: \(a = (y_2 - y_1)/(x_2 - x_1)\) en \(b\) = de y-waarde bij \(x = 0\);
   - uit een verwoording: \(a\) = de kost per eenheid of het tempo; \(b\) = de startwaarde bij \(x = 0\);
   - uit een grafiek: \(b\) = het snijpunt met de y-as en \(a = \Delta y/\Delta x\) tussen twee punten;
   - uit een voorschrift: maak een tabel met enkele x-waarden en teken de punten.

## B1 · Leerlab

Het lab is **Stel het voorschrift op** van het type `algebra` met drie opgaven. De leerling typt per opgave eerst het voorschrift en daarna de y-coördinaat van het snijpunt met de y-as. Gelijkwaardige uitdrukkingen (bijvoorbeeld `3 + 2x` voor `2x + 3`) worden aanvaard.

### Opgave 1 (`tabel-naar-voorschrift`)

Context: bij \(x = 0\) hoort \(y = 3\); bij \(x = 2\) hoort \(y = 7\).

- Stap 1: *Stel het voorschrift op in de vorm ax + b.* Verwacht: `2x + 3`.
  - Hint: bereken \(a = (7 - 3)/(2 - 0)\) en lees \(b\) af bij \(x = 0\).
  - Uitleg: \(a = 4/2 = 2\) en \(b = f(0) = 3\), dus \(f(x) = 2x + 3\). Controle: \(f(2) = 2 \cdot 2 + 3 = 7\).
- Stap 2: *Wat is het snijpunt met de y-as? Geef de y-coördinaat.* Verwacht: `3`.
  - Uitleg: \(f(0) = 3\), dus het snijpunt is \((0; 3)\).
- Typische fout: `x + 3` (de tabelrij bij \(x = 1\) niet gezien) of `4x + 3` (de noemer 2 vergeten bij \(a = 4/2\)). Een leerling die \(b = 7\) neemt, gebruikt de y-waarde bij \(x = 2\) in plaats van bij \(x = 0\).

### Opgave 2 (`punt-en-helling`)

Context: een rechte gaat door \(A(1; -1)\) en heeft richtingscoëfficiënt \(a = -3\).

- Stap 1: *Stel het voorschrift op in de vorm ax + b.* Verwacht: `-3x + 2`.
  - Hint: vul \((x; y) = (1; -1)\) en \(a = -3\) in \(y = ax + b\).
  - Uitleg: \(-1 = -3 \cdot 1 + b\), dus \(-1 = -3 + b\) en \(b = 2\). Het voorschrift is \(f(x) = -3x + 2\). Controle: \(f(1) = -3 + 2 = -1\).
- Stap 2: *Wat is het snijpunt met de y-as? Geef de y-coördinaat.* Verwacht: `2`.
  - Uitleg: \(b = 2\), dus het snijpunt is \((0; 2)\).
- Typische fout: `-3x - 2` (het teken van \(b\) verwisseld na het oplossen van \(-1 = -3 + b\)), of `-3x - 1` (de y-coördinaat van \(A\) als \(b\) gebruikt).

### Opgave 3 (`vaste-kost`)

Context: € 5 vaste kost en € 2 per uur; \(f(x)\) is het bedrag in euro, \(x\) het aantal uren.

- Stap 1: *Stel het voorschrift op.* Verwacht: `2x + 5`.
  - Hint: de kost per uur is \(a\); de vaste kost is \(b\) (bij \(x = 0\)).
  - Uitleg: \(a = 2\) en \(b = 5\), dus \(f(x) = 2x + 5\).
- Stap 2: *Wat is het snijpunt met de y-as? Geef de y-coördinaat.* Verwacht: `5`.
  - Uitleg: \(f(0) = 5\), dus het snijpunt is \((0; 5)\).
- Typische fout: `5x + 2` (de vaste kost en de kost per uur verwisseld).

## B2 · Verplichte opdrachten

1. **Van tabel naar voorschrift:** \(x = 0 \to y = -1\), \(x = 1 \to y = 2\), \(x = 2 \to y = 5\), \(x = 3 \to y = 8\). Stel \(f(x) = ax + b\) op en controleer met \(x = 3\).
   - \(a = (2 - (-1))/(1 - 0) = 3/1 = 3\); ook \((5 - (-1))/(2 - 0) = 6/2 = 3\).
   - \(b = f(0) = -1\).
   - Voorschrift: \(f(x) = 3x - 1\). Controle: \(f(3) = 3 \cdot 3 - 1 = 8\). ✓

2. **Rechte door (0; 4) en (2; 0).**
   - \(a = (0 - 4)/(2 - 0) = -4/2 = -2\).
   - \(b = f(0) = 4\).
   - Voorschrift: \(f(x) = -2x + 4\). De nulwaarde is \(x = 2\): \(f(2) = -4 + 4 = 0\). ✓

3. **Sportclub:** € 25 inschrijvingsgeld en € 4 per les.
   - Voorschrift: \(f(x) = 4x + 25\) (\(x\) = aantal lessen).
   - Tabel: \(x = 0 \to 25\); \(x = 1 \to 29\); \(x = 5 \to 45\); \(x = 10 \to 65\).
   - Voor 3 lessen: \(f(3) = 4 \cdot 3 + 25 = 12 + 25 = 37\), dus € 37.

4. **Kaars:** 18 cm lang, brandt 3 cm per uur.
   - Voorschrift: \(h(x) = -3x + 18\) (\(x\) = aantal uren).
   - Tabel: \(x = 0 \to 18\); \(x = 2 \to 12\); \(x = 4 \to 6\); \(x = 6 \to 0\).
   - De kaars is op na 6 uur: \(-3x + 18 = 0 \Rightarrow -3x = -18 \Rightarrow x = 6\). ✓
   - Verwoording: de lengte begint op 18 cm en neemt elk uur met 3 cm af.

5. **Gegeven \(f(x) = 4x - 6\).**
   - Snijpunt met de y-as: \(f(0) = -6\), dus \((0; -6)\).
   - Nulwaarde: \(4x - 6 = 0 \Rightarrow 4x = 6 \Rightarrow x = 1{,}5\). Het nulpunt is \((1{,}5; 0)\).
   - Twee punten: \(x = 1 \to f(1) = -2\), dus \((1; -2)\); \(x = 2 \to f(2) = 2\), dus \((2; 2)\).

6. **Foutenanalyse.** Een leerling krijgt \(x = 0 \to y = 5\) en \(x = 2 \to y = 11\) en schrijft: “\(a = (11 - 5)/2 = 6\), dus \(f(x) = 6x + 5\).”
   - Wat gaat fout: \(11 - 5 = 6\), maar daarna moet je nog door 2 delen: \(6 : 2 = 3\). De leerling berekende \(a\) als het verschil in y en vergat te delen door het verschil in x.
   - Verbetering: \(a = (11 - 5)/(2 - 0) = 3\) en \(b = f(0) = 5\), dus \(f(x) = 3x + 5\). Controle: \(f(2) = 3 \cdot 2 + 5 = 11\). ✓

## B2 · Sneller klaar?

**Een rechte gaat door \((-1; 4)\) en \((3; -4)\).** Bepaal het voorschrift, het snijpunt met de y-as en de nulwaarde.

Uitwerking:
- \(a = \frac{-4 - 4}{3 - (-1)} = \frac{-8}{4} = -2\).
- Vul \((-1; 4)\) in: \(4 = -2 \cdot (-1) + b = 2 + b\), dus \(b = 2\). Het voorschrift is \(f(x) = -2x + 2\).
- Controle met \((3; -4)\): \(f(3) = -2 \cdot 3 + 2 = -6 + 2 = -4\). ✓
- Snijpunt met de y-as: \((0; 2)\).
- Nulwaarde: \(-2x + 2 = 0 \Rightarrow -2x = -2 \Rightarrow x = 1\). Het nulpunt is \((1; 0)\).

## C1 · Exitticket

Vraag: *De tabel hoort bij een eerstegraadsfunctie: \(x = 1 \to y = 5\) en \(x = 3 \to y = 11\). Welk voorschrift hoort erbij?*

**Juist antwoord: keuze 1 · `\(f(x) = 3x + 2\)`** (`answerIndex: 0`).

Uitwerking: \(a = \frac{11 - 5}{3 - 1} = \frac{6}{2} = 3\). Vul \((1; 5)\) in: \(5 = 3 \cdot 1 + b\), dus \(b = 2\). Het voorschrift is \(f(x) = 3x + 2\). Controle: \(f(1) = 5\) en \(f(3) = 11\). ✓

Waarom de andere keuzes fout zijn:

- **Keuze 2 · \(f(x) = 6x - 1\):** de leerling berekent \(a = 11 - 5 = 6\) en vergeet te delen door \(\Delta x = 3 - 1 = 2\). Daarna neemt hij \(b = 5 - 6 = -1\). Controle: \(f(1) = 5\), maar \(f(3) = 17 \ne 11\).
- **Keuze 3 · \(f(x) = 3x + 5\):** de leerling gebruikt de y-waarde bij \(x = 1\) (\(y = 5\)) als \(b\), alsof dat de waarde bij \(x = 0\) was. Controle: \(f(1) = 8 \ne 5\).
- **Keuze 4 · \(f(x) = 2x + 3\):** de leerling verwisselt \(a\) en \(b\): hij rekent \(a = 5 - 3 = 2\) en \(b = 3\) zonder de tabel goed te gebruiken. Controle: \(f(1) = 5\), maar \(f(3) = 9 \ne 11\).

## C2 · Doelen

- **Ik kan de richtingscoëfficiënt berekenen uit twee punten of uit een tabel: a = (y₂ − y₁)/(x₂ − x₁).**  
  Bewijs: A1 vraag 2; A2 dia 3, 5 en 6; B1 opgave 1–3 (stap 1); B2 opgave 1, 2 en 6; B2 extra; C1 (\(a = 3\)).
- **Ik kan het snijpunt met de y-as bepalen en zo het voorschrift f(x) = ax + b opstellen.**  
  Bewijs: A2 dia 3–7; B1 opgave 1–3 (stap 2: \(b = 3, 2, 5\)); B2 opgave 2, 4 en 5; B2 extra; C1 (\(b = 2\)).
- **Ik kan een voorschrift omzetten in een tabel, een grafiek en een verwoording, en omgekeerd.**  
  Bewijs: A2 dia 4, 5, 7 en 8; B1 (voorschrift kiezen en het snijpunt met de y-as aflezen); B2 opgave 3 (verwoording → tabel en voorschrift) en opgave 4 (voorschrift → tabel en verwoording); B2 extra.
