# Wat is een functie?

Leerplandoel: LPD 21 · Wat is een functie?  
Geldt voor: 2e graad doorstroomfinaliteit · B+S'' (5 uur), leerplan II-WisS''-d (versie oktober 2024)  
Lesdata: `src/lessons/wat-is-een-functie.js` · Route: `/stem/lessen/wat-is-een-functie/`  
Bordtitel: *Wat is een functie en hoe herken je ze in tabel, grafiek, voorschrift en verwoording?* · Tijd: A 15 min · B 30 min · C 5 min

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen:** schrift, potlood.
- **Niet nodig:** rekenmachine, handboek of leerlingentoestellen.
- **Toolbox:** de les heeft geen online tools.

## A1 · Voorkennis

**Vraag 1 (`functiewaarde`)** · *De grafiek hiernaast hoort bij f(x) = 2x − 1. Bereken f(2). Ligt het punt (2; 3) op de grafiek? Leg uit.*  
Figuur: `linear-function` met a = 2, b = −1, domain [−2, 3], range [−4, 4].

Modelantwoord: \(f(2) = 2 \cdot 2 - 1 = 4 - 1 = 3\). Het punt \((2; 3)\) ligt dus op de grafiek: bij de invoer \(x = 2\) hoort de uitvoer \(y = 3\). De rechte door \((0; -1)\) met richtingscoëfficiënt 2 gaat inderdaad door \((2; 3)\).

**Vraag 2 (`automaat`)** · *Een automaat vermenigvuldigt elk getal met 3 en trekt er daarna 2 af. Welke uitvoer geeft de automaat voor de invoer 5? Welke invoer hoort bij de uitvoer 10?*

Modelantwoord: Voor de invoer 5: \(3 \cdot 5 - 2 = 15 - 2 = 13\). Bij de uitvoer 10: \(3x - 2 = 10\), dus \(3x = 12\) en \(x = 4\). Controle: \(3 \cdot 4 - 2 = 10\).

## A2 · Presentatie

De presentatie bestaat uit negen dia's:

1. **Wat is een functie?** (titel): van invoer naar precies één uitvoer, in verwoording, tabel, grafiek en voorschrift.
2. **Is deze tabel een functie?** (denkvraag): een tabel geeft \(x = 1 \to y = 4\); \(x = 2 \to y = 5\); \(x = 1 \to y = 6\). Antwoord: nee, de invoer 1 heeft twee verschillende uitvoerwaarden (4 en 6). Bij een functie hoort bij elke invoer precies één uitvoer.
3. **Wat is een functie?** (definitie):
   - formule: \(y = f(x)\);
   - een functie koppelt aan elke invoer \(x\) uit het domein precies één uitvoer \(y = f(x)\);
   - invoer \(x\) = onafhankelijke variabele, uitvoer \(y\) = afhankelijke variabele;
   - voorwaarden: bij elke invoer precies één uitvoer; twee verschillende invoeren mogen dezelfde uitvoer hebben; één invoer mag nooit twee verschillende uitvoerwaarden hebben; de grafiek slaagt de verticale test;
   - voorbeelden: \(f(x) = 2x + 1\) met \(f(3) = 7\); \(x^2 + y^2 = 25\) is geen functie \(y = f(x)\), want bij \(x = 3\) is \(y = 4\) of \(y = -4\).
4. **De grafiek van f(x) = 2x + 1** (layout `linear-function`, figuur \(a = 2, b = 1\), domain [−4, 4], range [−6, 6]):
   - bij \(x = 1\) hoort \(f(1) = 3\): het punt \((1; 3)\) ligt op de rechte;
   - de rechte snijdt de y-as in \((0; 1)\), dus \(f(0) = 1\);
   - de nulwaarde is \(x = -\frac{1}{2}\): \(2x + 1 = 0\) geeft \(2x = -1\);
   - elke verticale rechte snijdt de grafiek hoogstens één keer: het is de grafiek van een functie.
5. **Tabel van functiewaarden bij f(x) = 2x + 1** (layout `value-table`):

   | x | −2 | −1 | 0 | 1 | 2 |
   | --- | --- | --- | --- | --- | --- |
   | f(x) | −3 | −1 | 1 | 3 | 5 |

   Berekening: \(f(1) = 2 \cdot 1 + 1 = 3\) (de kolom van \(x = 1\) is gemarkeerd). Bij \(x = 1\) hoort precies één y-waarde; twee verschillende x-waarden mogen wel dezelfde y-waarde hebben.
6. **Zo bereken je f(2)** (layout `equation-solver`):
   - \(f(x) = 2x + 1\) — het voorschrift met invoer \(x\);
   - \(f(2) = 2 \cdot 2 + 1\) — vervang \(x\) door 2;
   - \(f(2) = 4 + 1 = 5\) — vermenigvuldig eerst, tel daarna op;
   - \((2; 5)\) — het punt op de grafiek: invoer 2, uitvoer 5.
7. **Vier representaties van dezelfde functie** (stappen):
   - verwoording: verdubbel de invoer en tel er 1 bij;
   - tabel: \(x = -2, -1, 0, 1, 2\) geeft \(y = -3, -1, 1, 3, 5\);
   - grafiek: de rechte door \((0; 1)\) en \((1; 3)\), met richtingscoëfficiënt 2;
   - voorschrift: \(f(x) = 2x + 1\).
8. **Wel een functie of geen functie?** (vergelijking):
   - **Wel een functie:** bij elke invoer hoort precies één uitvoer. In de tabel \(x = -1 \to y = 1\); \(x = 0 \to y = 0\); \(x = 1 \to y = 1\) heeft elke x één y. Dat de uitvoer 1 twee keer voorkomt, mag.
   - **Geen functie:** bij de cirkel \(x^2 + y^2 = 25\) hoort bij \(x = 3\) zowel \(y = 4\) als \(y = -4\), want \(3^2 + 4^2 = 25\) en \(3^2 + (-4)^2 = 25\).
9. **Onthoud** (samenvatting): een functie geeft bij elke invoer precies één uitvoer; invoer \(x\) is onafhankelijk, uitvoer \(y\) afhankelijk; verwoording, tabel, grafiek en voorschrift beschrijven dezelfde functie; een tabel met dezelfde x en twee verschillende y's is geen functie; een grafiek die door een verticale rechte meer dan één keer gesneden wordt, is geen functie.

## B1 · Leerlab

Het lab is **Onderzoek f(x) = 2x + 1** van het type `linear-function`. Instellingen: `a: 2`, `b: 1`, `aMin: -4`, `aMax: 4`, `bMin: -6`, `bMax: 6`, `step: 0.5`, `domain: [-4, 4]`, `range: [-5, 5]`, `tableValues: [-2, -1, 0, 1, 2]`.

Wat de leerling doet en de juiste antwoorden:

- **Tabblad Tabel** met de beginwaarden \(a = 2, b = 1\):
  - \(x = -2 \to f(-2) = -3\)
  - \(x = -1 \to f(-1) = -1\)
  - \(x = 0 \to f(0) = 1\)
  - \(x = 1 \to f(1) = 3\)
  - \(x = 2 \to f(2) = 5\)
- **b van 1 naar 3:** het voorschrift wordt \(f(x) = 2x + 3\). Alle y-waarden stijgen met 2: −1, 1, 3, 5, 7. Het snijpunt met de y-as verschuift van \((0; 1)\) naar \((0; 3)\); de rechte blijft even steil en evenwijdig.
- **a van 2 naar 0:** het voorschrift wordt \(f(x) = 1\). Voor elke x is \(y = 1\): de grafiek is een horizontale rechte op hoogte 1. Er is geen nulpunt meer en de tabel bevat vijf keer de waarde 1.

Typische fouten en wat ze betekenen:

- Een leerling denkt dat dezelfde y-waarde bij twee verschillende x-waarden betekent dat het geen functie is (bijvoorbeeld \(f(-1) = f(1)\)). Fout: de voorwaarde geldt voor de invoer, niet voor de uitvoer.
- Bij \(x = 0\) wordt soms \(y = 0\) ingevuld. Fout: \(x = 0\) betekent alleen dat je 0 invult: \(f(0) = 2 \cdot 0 + 1 = 1\).
- De volgorde van bewerkingen wordt vergeten bij het uitrekenen van \(2x + 1\): eerst vermenigvuldigen, dan optellen.

## B2 · Verplichte opdrachten

1. **Van tabel naar voorschrift.** Gegeven \(x = 0 \to y = 2\), \(x = 1 \to y = 5\), \(x = 2 \to y = 8\), \(x = 3 \to y = 11\). Stel \(f(x) = ax + b\) op.
   - \(a = (5 - 2)/(1 - 0) = 3\) (elke stap van 1 in x geeft 3 meer in y; controle met 0 en 2: \((8 - 2)/(2 - 0) = 3\)).
   - \(b = f(0) = 2\).
   - Voorschrift: \(f(x) = 3x + 2\). Controle: \(f(3) = 3 \cdot 3 + 2 = 11\). ✓

2. **Van verwoording naar tabel.** Fietsverhuur: € 4 basiskost en € 1,50 per uur.
   - Voorschrift: \(f(x) = 1{,}5x + 4\) (x = aantal uren, f(x) = kost in euro).
   - Tabel: \(x = 0 \to 4\); \(x = 1 \to 5{,}5\); \(x = 2 \to 7\); \(x = 4 \to 10\).
   - Voor 3 uur: \(f(3) = 1{,}5 \cdot 3 + 4 = 4{,}5 + 4 = 8{,}50\), dus € 8,50.

3. **Hoort deze tabel bij een functie?** \(x = 1 \to y = 3\); \(x = 2 \to y = 5\); \(x = 1 \to y = 7\).
   - Nee: de invoer 1 heeft twee verschillende uitvoerwaarden (3 en 7).
   - Verander de derde rij zo dat de tabel een functie wordt, bijvoorbeeld \(x = 3 \to y = 7\). Dan is \(f(x) = 2x + 1\): \(f(1) = 3\), \(f(2) = 5\), \(f(3) = 7\). ✓

4. **Vierkant:** \(A(x) = x^2\) met zijde \(x\).
   - Tabel: \(x = 1 \to A = 1\); \(x = 2 \to A = 4\); \(x = 3 \to A = 9\); \(x = 4 \to A = 16\).
   - Ja, \(A\) is een functie van \(x\): bij elke zijde hoort precies één oppervlakte. De verschillen (3, 5, 7) zijn niet constant, dus dit is geen eerstegraadsfunctie.

5. **Gegeven \(f(x) = -3x + 7\).**
   - \(f(0) = -3 \cdot 0 + 7 = 7\).
   - \(f(2) = -3 \cdot 2 + 7 = -6 + 7 = 1\).
   - Nulwaarde: \(-3x + 7 = 0 \Rightarrow -3x = -7 \Rightarrow x = \frac{7}{3} \approx 2{,}33\). Het nulpunt is \((\frac{7}{3}; 0)\).
   - Controle: \(f(1) = -3 \cdot 1 + 7 = 4\). ✓

6. **Foutenanalyse.** De leerling ziet \(x = -1 \to y = 3\), \(x = 0 \to y = 5\), \(x = 1 \to y = 3\) en zegt: “Dit is geen functie, want de y-waarde 3 komt twee keer voor.”
   - Wat gaat fout: de leerling kijkt naar de uitvoer. Dezelfde uitvoer bij twee verschillende invoeren mag juist wel: \(-1 \ne 1\).
   - Verbetering: elke invoer (\(-1\), \(0\), \(1\)) heeft precies één uitvoer. Het is dus wel een functie (het voorschrift is \(f(x) = -2x^2 + 5\)).

## B2 · Sneller klaar?

**De cirkel \(x^2 + y^2 = 25\).** Toon met \(x = 0\), \(x = 3\) en \(x = 5\) aan dat \(y\) geen functie van \(x\) is. Geef telkens alle y-waarden.

Uitwerking:
- \(x = 0\): \(0^2 + y^2 = 25 \Rightarrow y^2 = 25 \Rightarrow y = 5\) of \(y = -5\). Twee uitvoerwaarden.
- \(x = 3\): \(9 + y^2 = 25 \Rightarrow y^2 = 16 \Rightarrow y = 4\) of \(y = -4\). Twee uitvoerwaarden.
- \(x = 5\): \(25 + y^2 = 25 \Rightarrow y^2 = 0 \Rightarrow y = 0\). Eén uitvoerwaarde.
- Besluit: bij \(x = 0\) en bij \(x = 3\) horen telkens twee verschillende y-waarden, dus \(y\) is geen functie van \(x\). De verticale rechte \(x = 3\) snijdt de cirkel in twee punten.

## C1 · Exitticket

Vraag: *Welke tabel stelt een functie y = f(x) voor?*

**Juist antwoord: keuze 2 · `x = 1 → y = 4; x = 2 → y = 4; x = 3 → y = 4`** (`answerIndex: 1`).

Uitwerking: in deze tabel heeft elke invoer precies één uitvoer: 1 → 4, 2 → 4 en 3 → 4. Dat dezelfde uitvoer 4 drie keer voorkomt, is toegelaten: de voorwaarde geldt voor de invoer.

Waarom de andere keuzes fout zijn:

- **Keuze 1 · `x = 1 → y = 4; x = 2 → y = 5; x = 1 → y = 6`:** de invoer 1 heeft twee verschillende uitvoerwaarden (4 en 6). De leerling ziet niet dat dezelfde invoer twee keer voorkomt met verschillende y-waarden.
- **Keuze 3 · `x = 0 → y = 0; x = 0 → y = 2; x = 2 → y = 4`:** de invoer 0 heeft twee verschillende uitvoerwaarden (0 en 2). De leerling denkt misschien dat \(x = 0\) altijd \(y = 0\) geeft en keurt de tabel niet op de dubbele invoer.
- **Keuze 4 · `x = 3 → y = 1; x = 4 → y = 2; x = 4 → y = 5`:** de invoer 4 heeft twee verschillende uitvoerwaarden (2 en 5). De leerling verwart “dezelfde invoer” met “dezelfde uitvoer” of controleert alleen de eerste twee rijen.

## C2 · Doelen

- **Ik kan uitleggen wat een functie is: bij elke invoer hoort precies één uitvoer.**  
  Bewijs: A1 vraag 1 en 2; A2 dia 2, 3 en 8; B2 opgave 3, 4 en 6; B2 extra (cirkel); C1 (alleen keuze 2 voldoet).
- **Ik kan bij een functie schakelen tussen verwoording, tabel, grafiek en voorschrift.**  
  Bewijs: A2 dia 4–7 (f(x) = 2x + 1); B1 (tabel en grafiek bij a en b wijzigen); B2 opgave 1, 2, 4 en 5.
- **Ik kan controleren of een tabel of verband een functie is door een invoer met twee verschillende uitvoerwaarden op te sporen.**  
  Bewijs: B2 opgave 3 (tabel met x = 1 twee keer) en opgave 6 (foutenanalyse met herhaalde y-waarde); B2 extra (cirkel: x = 0 en x = 3 geven telkens twee y-waarden); C1.
