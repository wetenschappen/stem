# Tweedegraadsvergelijkingen en -ongelijkheden grafisch oplossen

Leerplandoel: LPD 32+ · Tweedegraadsvergelijkingen en -ongelijkheden grafisch  
Geldt voor: 2e graad doorstroomfinaliteit · B+S'' (5 uur), leerplan II-WisS''-d (versie oktober 2024)  
Lesdata: `src/lessons/tweedegraadsvergelijkingen-en-ongelijkheden-grafisch.js` · Route: `/stem/lessen/tweedegraadsvergelijkingen-en-ongelijkheden-grafisch/`  
Bordtitel: *Hoe los je een tweedegraadsvergelijking of -ongelijkheid grafisch op?* · Tijd: A 15 min · B 30 min · C 5 min

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen:** schrift (liefst ruitjes), potlood, lat of geodriehoek.
- **Niet nodig:** rekenmachine, handboek of leerlingentoestellen.
- **Toolbox:** de les heeft geen online tools.

## A1 · Voorkennis

**Vraag 1 (`nulwaarden-grafiek`)** · *De grafiek hiernaast hoort bij f(x) = x² − 4. Waar snijdt de parabool de x-as? Voor welke x is f(x) < 0?*  
Figuur: `quadratic-function` met \(a = 1\), \(p = 0\), \(q = -4\), domain [−5, 5], range [−7, 3].

Modelantwoord: \(f(x) = 0\) geeft \(x^2 - 4 = 0\), dus \(x^2 = 4\) en \(x = 2\) of \(x = -2\). De snijpunten met de x-as zijn \((2; 0)\) en \((-2; 0)\). Tussen die waarden ligt de parabool onder de x-as: \(f(x) < 0\) voor \(-2 < x < 2\), dus het interval \(]-2, 2[\).

**Vraag 2 (`vergelijking`)** · *Los op: x² = 9. Welke getallen zijn oplossingen? Hoeveel oplossingen heeft de vergelijking?*

Modelantwoord: \(x = 3\) en \(x = -3\), want \(3^2 = 9\) en \((-3)^2 = 9\). De vergelijking heeft twee oplossingen.

## A2 · Presentatie

De presentatie bestaat uit zeven dia's:

1. **Tweedegraadsvergelijkingen en -ongelijkheden grafisch** (titel): nulwaarden aflezen en het teken van \(f(x)\) zien aan de ligging van de parabool ten opzichte van de x-as.
2. **Waar ligt de parabool onder de x-as?** (denkvraag): \(f(x) = (x - 1)^2 - 4\) heeft nulwaarden \(x = -1\) en \(x = 3\). De top is \(T(1; -4)\), onder de x-as. Het deel onder de x-as ligt tussen de nulwaarden: \(-1 < x < 3\), dus het interval \(]-1, 3[\).
3. **De parabool van f(x) = x² − 2x − 3** (layout `quadratic-figure`, figuur \(a = 1, p = 1, q = -4\), domain [−4, 6], range [−7, 3]): de nulwaarden zijn \(x = -1\) en \(x = 3\) (de snijpunten met de x-as); de top is \(T(1; -4)\). Merk op: \(x^2 - 2x - 3 = (x - 1)^2 - 4\).
4. **Uitgewerkt voorbeeld: nulwaarden en tekens** (layout `equation-solver`):
   - \(x^2 - 2x - 3 = 0\) — snijpunten met de x-as: stel \(f(x) = 0\);
   - \((x - 3)(x + 1) = 0\) — want \(3 \cdot (-1) = -3\) en \(3 + (-1) = 2\);
   - \(x = 3 \text{ of } x = -1\) — de nulwaarden, dus de punten \((-1; 0)\) en \((3; 0)\);
   - \(f(0) = -3 < 0\) — bij \(x = 0\) ligt de parabool onder de x-as.
5. **Waar is f(x) negatief of positief?** (vergelijking):
   - **f(x) ≤ 0:** de parabool ligt op of onder de x-as: tussen de nulwaarden, inclusief de nulwaarden: \(-1 \le x \le 3\), dus \([-1, 3]\).
   - **f(x) > 0:** de parabool ligt strikt boven de x-as: de twee buitenste delen \(x < -1\) of \(x > 3\), dus \(]-\infty, -1[ \cup ]3, +\infty[\). Controle: \(f(4) = 5 > 0\).
6. **Stappenplan bij een tweedegraadsongelijkheid** (stappen):
   - teken of schets de parabool van \(f(x) = ax^2 + bx + c\) met de top, de nulwaarden en het teken van \(a\);
   - lees de nulwaarden af: dat zijn de snijpunten met de x-as;
   - kijk waar de parabool onder de x-as ligt (\(f(x) < 0\)) of boven de x-as (\(f(x) > 0\));
   - bij \(\le\) of \(\ge\) horen de nulwaarden erbij (gesloten haken), bij \(<\) of \(>\) niet (open haken);
   - noteer de oplossing als interval(len) en controleer met een testgetal.
7. **Onthoud** (samenvatting):
   - \(f(x) = 0\): de nulwaarden zijn de snijpunten met de x-as;
   - \(f(x) < 0\): de parabool ligt onder de x-as; \(f(x) > 0\): boven de x-as;
   - bij \(a > 0\) ligt de parabool onder de x-as tussen de nulwaarden; bij \(a < 0\) erbuiten;
   - bij \(\le\) en \(\ge\) gebruik je gesloten haken, bij \(<\) en \(>\) open haken.

## B1 · Leerlab

Het lab is **Lees de oplossing af en kies het interval** van het type `intervals` met vier taken. De leerling schetst de parabool op papier, leest af waar ze onder of boven de x-as ligt en kiest het interval. De getallenas toont de keuze; met **Controleer** volgt de feedback.

Bij elke taak liggen de grenzen strikt binnen de as en is de asbreedte hoogstens 6 eenheden (contractregel van het `number-line`-model), zodat zowel het juiste antwoord als de foute keuzes op de as passen.

### Taak 1 · Welk interval stelt de oplossing voor van \(x^2 - 2x - 3 \le 0\)? · domain [−2, 4]

- Juiste antwoord: **keuze 1 · \([-1, 3]\)** (`answerIndex: 0`).
- Uitwerking: \(x^2 - 2x - 3 = (x - 3)(x + 1)\), dus nulwaarden \(x = -1\) en \(x = 3\). Omdat \(a = 1 > 0\) ligt de parabool tussen de nulwaarden onder de x-as. Bij \(\le 0\) horen de nulwaarden erbij: \([-1, 3]\).
- Controle: \(x = 0\) geeft \(-3 \le 0\) (waar); \(x = 4\) geeft \(5 \le 0\) (onwaar).
- Waarom foute keuzes typisch zijn:
  - **keuze 2 · \(]-1, 3[\):** de leerling vergeet dat \(\le\) de nulwaarden inbegrepen maakt (open in plaats van gesloten haken);
  - **keuze 3 · \(]-\infty, -1]\) of keuze 4 · \([3, +\infty[\):** de leerling leest het deel boven de x-as af of keert de richting om.

### Taak 2 · Welk interval stelt de oplossing voor van \(x^2 - 6x + 5 < 0\)? · domain [0, 6]

- Juiste antwoord: **keuze 2 · \(]1, 5[\)** (`answerIndex: 1`).
- Uitwerking: \((x - 1)(x - 5) = 0\) geeft \(x = 1\) en \(x = 5\). De parabool opent naar boven (\(a = 1 > 0\)) en ligt onder de x-as tussen 1 en 5. Omdat de ongelijkheid strikt is (\(<\)), horen 1 en 5 er niet bij: \(]1, 5[\).
- Controle: \(x = 3\) geeft \(9 - 18 + 5 = -4 < 0\) (waar); \(x = 1\) geeft \(0 < 0\) (onwaar).
- Waarom foute keuzes typisch zijn:
  - **keuze 1 · \([1, 5]\):** de leerling gebruikt gesloten haken bij een strikte ongelijkheid;
  - **keuze 3 · \(]-\infty, 1[\) of keuze 4 · \(]5, +\infty[\):** de leerling neemt het gebied buiten de nulwaarden in plaats van tussen de nulwaarden.

### Taak 3 · Welk interval stelt de oplossing voor van \(-x^2 + 4x - 3 \ge 0\)? · domain [−2, 4]

- Juiste antwoord: **keuze 1 · \([1, 3]\)** (`answerIndex: 0`).
- Uitwerking: \(-x^2 + 4x - 3 = 0\) is hetzelfde als \(x^2 - 4x + 3 = 0\), dus \((x - 1)(x - 3) = 0\): nulwaarden 1 en 3. Omdat \(a = -1 < 0\) is het een bergparabool die tussen de nulwaarden boven de x-as ligt. Bij \(\ge 0\) horen de nulwaarden erbij: \([1, 3]\).
- Controle: \(x = 2\) geeft \(-4 + 8 - 3 = 1 \ge 0\) (waar); \(x = 0\) geeft \(-3 \ge 0\) (onwaar).
- Waarom foute keuzes typisch zijn:
  - **keuze 2 · \(]1, 3[\):** de leerling vergeet de nulwaarden bij \(\ge\);
  - **keuze 3 · \(]-\infty, 1]\) of keuze 4 · \([3, +\infty[\):** de leerling vergeet dat \(a = -1 < 0\) (bergparabool) en leest de verkeerde streken af.

### Taak 4 · Welk interval stelt de oplossing voor van \(-x^2 + 2x + 3 > 0\)? · domain [−2, 4]

- Juiste antwoord: **keuze 2 · \(]-1, 3[\)** (`answerIndex: 1`).
- Uitwerking: \(-x^2 + 2x + 3 = 0\) is hetzelfde als \(x^2 - 2x - 3 = 0\), dus \((x - 3)(x + 1) = 0\): nulwaarden −1 en 3. De parabool is een bergparabool (\(a = -1 < 0\)) en ligt boven de x-as tussen de nulwaarden. Strikt (\(>\)): \(-1\) en 3 horen er niet bij: \(]-1, 3[\).
- Controle: \(x = 0\) geeft \(3 > 0\) (waar); \(x = 3\) geeft \(0 > 0\) (onwaar).
- Waarom foute keuzes typisch zijn:
  - **keuze 1 · \([-1, 3]\):** de leerling gebruikt gesloten haken bij een strikte ongelijkheid;
  - **keuze 3 · \([1, 3]\):** de leerling maakt een tekenfout bij de nulwaarden (confundeert met \(x^2 - 2x - 3\));
  - **keuze 4 · \(]3, +\infty[\):** de leerling neemt het verkeerde deel van de parabool.

## B2 · Verplichte opdrachten

1. **\(f(x) = x^2 - 4\).** Los grafisch op: \(f(x) = 0\) en \(f(x) < 0\).
   - Nulwaarden: \(x^2 - 4 = 0 \Rightarrow x = 2\) of \(x = -2\). Snijpunten met de x-as: \((-2; 0)\) en \((2; 0)\).
   - \(a = 1 > 0\): dalparabool met top \(T(0; -4)\), onder de x-as tussen de nulwaarden.
   - \(f(x) < 0\) voor \(-2 < x < 2\), dus het interval \(]-2, 2[\). (Controle: \(f(0) = -4 < 0\).)

2. **\(g(x) = x^2 - 4x + 3\).** Los grafisch op: \(g(x) = 0\) en \(g(x) \le 0\).
   - \(x^2 - 4x + 3 = (x - 1)(x - 3) = 0\): nulwaarden \(x = 1\) en \(x = 3\); snijpunten \((1; 0)\) en \((3; 0)\).
   - Top: \(p = -\frac{-4}{2} = 2\) en \(q = g(2) = 4 - 8 + 3 = -1\), dus \(T(2; -1)\). Dalparabool (\(a = 1 > 0\)).
   - \(g(x) \le 0\) tussen de nulwaarden, inclusief: \(1 \le x \le 3\), dus het interval \([1, 3]\). (Controle: \(g(2) = -1 \le 0\).)

3. **\(h(x) = -x^2 + 2x + 8\).** Los grafisch op: \(h(x) = 0\) en \(h(x) > 0\).
   - \(h(x) = 0 \Rightarrow -x^2 + 2x + 8 = 0 \Rightarrow x^2 - 2x - 8 = 0 \Rightarrow (x - 4)(x + 2) = 0\): nulwaarden \(x = 4\) en \(x = -2\).
   - Top: \(p = -\frac{2}{2 \cdot (-1)} = 1\) en \(q = h(1) = -1 + 2 + 8 = 9\), dus \(T(1; 9)\). Bergparabool (\(a = -1 < 0\)).
   - \(h(x) > 0\) tussen de nulwaarden, strikt: \(-2 < x < 4\), dus het interval \(]-2, 4[\). (Controle: \(h(0) = 8 > 0\); \(h(4) = 0\).)

4. **\(k(x) = x^2 + 2x + 1\).** Los grafisch op: \(k(x) = 0\) en \(k(x) < 0\). Hoeveel oplossingen heeft \(k(x) < 0\)?
   - \(k(x) = (x + 1)^2\), dus \(k(x) = 0\) alleen bij \(x = -1\). De top is \(T(-1; 0)\): de parabool raakt de x-as in \((-1; 0)\).
   - Omdat \((x + 1)^2 \ge 0\) voor elk reëel getal \(x\), is \(k(x) < 0\) nooit waar: er zijn geen oplossingen (lege verzameling \(\varnothing\)). De parabool ligt op of boven de x-as.

5. **Context: tuin.** Een rechthoekige tuin heeft lengte \(x\) en breedte \(12 - x\). De oppervlakte is \(A(x) = x(12 - x) = -x^2 + 12x\). Voor welke \(x\) is de oppervlakte groter dan 27 m²?
   - \(A(x) > 27 \Rightarrow -x^2 + 12x > 27 \Rightarrow -x^2 + 12x - 27 > 0\).
   - Vermenigvuldig met \(-1\) en keer het teken om: \(x^2 - 12x + 27 < 0\).
   - Ontbind: \((x - 3)(x - 9) < 0\), dus nulwaarden 3 en 9.
   - \(A\) is een bergparabool (\(a = -1 < 0\)): \(A(x) > 27\) tussen de nulwaarden, strikt: \(3 < x < 9\), dus het interval \(]3, 9[\).
   - Controle: \(x = 6\) geeft \(A(6) = 6 \cdot 6 = 36 > 27\); \(x = 3\) geeft \(A(3) = 3 \cdot 9 = 27\), niet groter dan 27. ✓

6. **Foutenanalyse.** Een leerling lost grafisch op: \(-x^2 + 6x - 8 < 0\). De parabool snijdt de x-as in \(x = 2\) en \(x = 4\) en is een bergparabool. Hij schrijft: “oplossing: \(]2, 4[\)”.
   - Wat gaat fout: de leerling neemt het deel tussen de nulwaarden. Bij een bergparabool (\(a = -1 < 0\)) ligt ze tussen de nulwaarden juist boven de x-as: \(f(3) = -9 + 18 - 8 = 1 > 0\). Daar geldt \(f(x) > 0\), niet \(<\).
   - Verbetering: onder de x-as ligt de parabool buiten de nulwaarden: \(x < 2\) of \(x > 4\), dus \(]-\infty, 2[ \cup ]4, +\infty[\). Controle: \(f(0) = -8 < 0\) en \(f(5) = -25 + 30 - 8 = -3 < 0\). ✓

## B2 · Sneller klaar?

**Los grafisch op: \(x^2 - 5x + 6 \ge 0\). Schrijf de oplossing als vereniging van twee intervallen en controleer met een testgetal.**

Uitwerking:
- Nulwaarden: \(x^2 - 5x + 6 = (x - 2)(x - 3) = 0\), dus \(x = 2\) en \(x = 3\).
- \(a = 1 > 0\): dalparabool; ze ligt boven de x-as buiten de nulwaarden. Bij \(\ge 0\) horen de nulwaarden erbij.
- Oplossing: \(]-\infty, 2] \cup [3, +\infty[\).
- Testgetal tussen de nulwaarden: \(x = 2{,}5\) geeft \(6{,}25 - 12{,}5 + 6 = -0{,}25 < 0\) (niet in de oplossing). ✓
- Testgetal buiten: \(x = 0\) geeft \(6 \ge 0\) (waar); \(x = 4\) geeft \(16 - 20 + 6 = 2 \ge 0\) (waar). ✓

## C1 · Exitticket

Vraag: *De grafiek hiernaast hoort bij f(x) = −x² − 2x + 3. Voor welke x is f(x) ≥ 0?*

**Juist antwoord: keuze 1 · `\([-3, 1]\)`** (`answerIndex: 0`).

Uitwerking: \(-x^2 - 2x + 3 = -(x^2 + 2x - 3) = -(x + 3)(x - 1)\), dus de nulwaarden zijn \(x = -3\) en \(x = 1\). Omdat \(a = -1 < 0\) is de parabool een bergparabool die tussen de nulwaarden boven de x-as ligt. Bij \(\ge 0\) horen de nulwaarden erbij: \([-3, 1]\). Controle: \(f(0) = 3 \ge 0\) (waar) en \(f(2) = -4 - 4 + 3 = -5 < 0\) (onwaar). De figuur heeft top \(T(-1; 4)\).

Waarom de andere keuzes fout zijn:

- **Keuze 2 · \(]-3, 1[\):** de leerling neemt open haken, alsof de ongelijkheid \(f(x) > 0\) is. Daardoor vallen de nulpunten \((-3; 0)\) en \((1; 0)\) weg, hoewel ze bij \(\ge 0\) juist meetellen.
- **Keuze 3 · \(]-\infty, -3] \cup [1, +\infty[\):** de leerling leest het deel van de parabool **onder** de x-as af (daar is \(f(x) \le 0\)) in plaats van het deel boven of op de x-as. Dat is de klassieke fout van iemand die de bergparabool als een dalparabool behandelt.
- **Keuze 4 · \([-1, 3]\):** de leerling maakt een tekenfout bij de nulwaarden of verwisselt met de nulwaarden van \(x^2 - 2x - 3\) (−1 en 3). Controle: \(f(-1) = -1 + 2 + 3 = 4 \ge 0\) (waar), maar \(f(2) = -5 < 0\), dus \(x = 2\) zit niet in de oplossing.

## C2 · Doelen

- **Ik kan de nulwaarden van een tweedegraadsfunctie aflezen als de snijpunten van de parabool met de x-as.**  
  Bewijs: A1 vraag 1; A2 dia 2, 3 en 4; B2 opgave 1, 2, 3, 4 en 5; C1 (nulwaarden −3 en 1).
- **Ik kan op de parabool zien waarvoor f(x) ≤ 0, f(x) < 0, f(x) ≥ 0 of f(x) > 0.**  
  Bewijs: A2 dia 2, 5 en 6; B1 taak 1–4; B2 opgave 1, 2, 3, 4, 5 en 6; B2 extra; C1.
- **Ik kan de oplossing noteren als interval met de juiste open of gesloten haken.**  
  Bewijs: A2 dia 5 en 7; B1 taak 1–4 (open versus gesloten haken); B2 opgave 2, 5 en 6; B2 extra; C1 (gesloten haken bij \(\ge\)).
