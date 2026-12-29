# Tweedegraadsongelijkheden algebraïsch oplossen

Leerplandoel: LPD 34 · Tweedegraadsongelijkheden  
Geldt voor: 2e graad doorstroomfinaliteit · B+S'' (5 uur), leerplan II-WisS''-d (versie oktober 2024)  
Lesdata: `src/lessons/tweedegraadsongelijkheden.js` · Route: `/stem/lessen/tweedegraadsongelijkheden/`  
Bordtitel: *Hoe los je een tweedegraadsongelijkheid algebraïsch op?* · Tijd: A 15 min · B 30 min · C 5 min

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen:** schrift (liefst ruitjes), potlood.
- **Niet nodig:** rekenmachine, handboek of leerlingentoestellen. De discriminant wordt in deze les met eenvoudige getallen berekend.
- **Toolbox:** de les heeft geen online tools.

## A1 · Voorkennis

**Vraag 1 (`nulwaarden-en-teken`)** · *De grafiek hiernaast hoort bij f(x) = x² − 4x + 3. Waar snijdt de parabool de x-as? Voor welke x is f(x) > 0?*  
Figuur: `quadratic-function` met \(a = 1\), \(p = 2\), \(q = -1\), domain [−1, 5], range [−4, 2].

Modelantwoord: \(f(x) = 0\) geeft \(x^2 - 4x + 3 = 0\), dus \((x - 1)(x - 3) = 0\). De snijpunten met de x-as zijn \((1; 0)\) en \((3; 0)\). Omdat \(a = 1 > 0\) opent de parabool naar boven; ze ligt boven de x-as buiten de nulwaarden: \(x < 1\) of \(x > 3\).

**Vraag 2 (`vergelijking`)** · *Los op: x² − 5x + 6 = 0. Welke oplossingen vind je?*

Modelantwoord: Ontbind: \((x - 2)(x - 3) = 0\), want \(2 \cdot 3 = 6\) en \(2 + 3 = 5\). Dus \(x = 2\) of \(x = 3\). Controle met de discriminant: \(D = (-5)^2 - 4 \cdot 1 \cdot 6 = 25 - 24 = 1 = 1^2\).

## A2 · Presentatie

De presentatie bestaat uit acht dia's:

1. **Tweedegraadsongelijkheden** (titel): vergelijking oplossen, tekentabel opstellen en de oplossing als intervallen noteren.
2. **Waar is de parabool negatief?** (denkvraag): bij \(f(x) = x^2 - 7x + 10\) is \(a = 1\) en zijn de nulwaarden 2 en 5. Omdat \(a = 1 > 0\) opent de parabool naar boven; tussen de nulwaarden ligt ze onder de x-as: voor \(2 < x < 5\) is \(f(x) < 0\).
3. **Wat is een tweedegraadsongelijkheid?** (definitie):
   - vorm: \(ax^2 + bx + c \le 0\) (of \(<\), \(\ge\), \(>\)) met \(a \ne 0\);
   - breng alle termen naar één lid;
   - los de bijbehorende vergelijking \(f(x) = 0\) op: nulwaarden of geen reële oplossing;
   - stel de tekentabel op: let op het teken van \(a\) en op de nulwaarden;
   - lees af waar het gevraagde teken optreedt: \(\le\) / \(\ge\) zijn grenzen inbegrepen, \(<\) / \(>\) niet;
   - voorbeeld: \(x^2 - 7x + 10 \le 0\) met nulwaarden 2 en 5, \(a = 1 > 0\), oplossing \([2, 5]\).
4. **Uitgewerkt voorbeeld: x² − 7x + 10 ≤ 0** (layout `equation-solver`):
   - \(x^2 - 7x + 10 = 0\) — los eerst de bijbehorende vergelijking op;
   - \((x - 2)(x - 5) = 0\) — zoek twee getallen met som −7 en product 10: −2 en −5;
   - \(x = 2 \text{ of } x = 5\) — de nulwaarden (ook: \(D = (-7)^2 - 4 \cdot 1 \cdot 10 = 49 - 40 = 9\));
   - \(f(3) = 9 - 21 + 10 = -2 < 0\) — tussen de nulwaarden is \(f(x)\) negatief.
5. **Tekentabel van f(x) = x² − 7x + 10** (layout `value-table` met de tabel van tekens):

   | x | x < 2 | x = 2 | 2 < x < 5 | x = 5 | x > 5 |
   | --- | --- | --- | --- | --- | --- |
   | f(x) | + | 0 | − | 0 | + |

   Testwaarden: \(f(0) = 10 > 0\); \(f(3) = 9 - 21 + 10 = -2 < 0\); \(f(6) = 36 - 42 + 10 = 4 > 0\). Omdat \(a = 1 > 0\) zijn de tekens buiten de nulwaarden positief en tussen de nulwaarden negatief. Voor \(f(x) \le 0\) lees je af: \(2 \le x \le 5\), dus \([2, 5]\).
6. **Tekens bij a > 0 en a < 0** (stappen):
   - \(a > 0\) (dalparabool): + buiten de nulwaarden, − tussen de nulwaarden: \(+ \ 0 \ - \ 0 \ +\).
   - \(a < 0\) (bergparabool): − buiten de nulwaarden, + tussen de nulwaarden: \(- \ 0 \ + \ 0 \ -\).
   - Twee verschillende nulwaarden: het teken wisselt bij elke nulwaarde.
   - \(D = 0\): één nulwaarde, de parabool raakt de x-as. \(D < 0\): geen nulwaarden, het teken blijft het teken van \(a\).
7. **Tweede voorbeeld: −x² + x + 6 ≥ 0** (layout `equation-solver`):
   - \(-x^2 + x + 6 \ge 0\) — \(a = -1 < 0\): bergparabool;
   - \(x^2 - x - 6 \le 0\) — vermenigvuldig beide leden met −1: het teken keert om;
   - \((x - 3)(x + 2) \le 0\) — de nulwaarden zijn −2 en 3;
   - \([-2, 3]\) — tussen de nulwaarden, inclusief.
8. **Onthoud** (samenvatting):
   - los eerst \(f(x) = 0\) op: nulwaarden of “geen reële oplossing”;
   - tekentabel: \(a > 0\) geeft \(+ \ 0 \ - \ 0 \ +\); \(a < 0\) geeft \(- \ 0 \ + \ 0 \ -\);
   - \(\le 0\): de negatieve streken én de nulwaarden; \(< 0\): alleen de negatieve streken;
   - noteer de oplossingsverzameling als intervallen en controleer met een testgetal.

## B1 · Leerlab

Het lab is **Los algebraïsch op en kies het interval** van het type `intervals` met vier taken. De leerling lost eerst op papier op (nulwaarden, tekens, interval), kiest dan het interval en controleert met **Controleer**.

Let op: de as mag volgens het contract hoogstens 6 eenheden breed zijn en beide grenzen moeten strikt binnen de as liggen. Een ongelijkheid met nulwaarden \(-2\) en \(3\) zou een as van minstens 7 eenheden nodig hebben. Daarom gebruikt taak 3 de ongelijkheid \(-x^2 + x + 2 \ge 0\) (nulwaarden −1 en 2), die wel binnen een as van 5 eenheden past.

### Taak 1 · Los op: \(x^2 - 7x + 10 \le 0\) · domain [0, 6]

- Juiste antwoord: **keuze 1 · \([2, 5]\)** (`answerIndex: 0`).
- Uitwerking: \((x - 2)(x - 5) = 0\) geeft nulwaarden \(x = 2\) en \(x = 5\). Omdat \(a = 1 > 0\), is de parabool negatief tussen de nulwaarden en positief erbuiten. Bij \(\le 0\) horen 2 en 5 erbij: \([2, 5]\).
- Controle: \(x = 3\) geeft \(-2 \le 0\) (waar); \(x = 0\) geeft \(10 \le 0\) (onwaar).
- Waarom foute keuzes typisch zijn:
  - **keuze 2 · \(]2, 5[\):** de leerling vergeet dat de nulwaarden bij \(\le\) inbegrepen zijn;
  - **keuze 3 · \(]-\infty, 2]\) of keuze 4 · \([5, +\infty[\):** de leerling neemt het positieve deel in plaats van het negatieve deel.

### Taak 2 · Los op: \(x^2 - 7x + 10 < 0\) · domain [0, 6]

- Juiste antwoord: **keuze 2 · \(]2, 5[\)** (`answerIndex: 1`).
- Uitwerking: de nulwaarden zijn 2 en 5 en \(a = 1 > 0\), dus de parabool ligt tussen de nulwaarden onder de x-as. Omdat de ongelijkheid strikt is, horen 2 en 5 er niet bij: \(]2, 5[\).
- Controle: \(x = 3\) geeft \(-2 < 0\) (waar); \(x = 2\) geeft \(0 < 0\) (onwaar).
- Waarom foute keuzes typisch zijn:
  - **keuze 1 · \([2, 5]\):** de leerling gebruikt gesloten haken bij een strikte ongelijkheid;
  - **keuze 3 · \(]-\infty, 2[\) of keuze 4 · \(]5, +\infty[\):** de leerling neemt het gebied buiten de nulwaarden.

### Taak 3 · Los op: \(-x^2 + x + 2 \ge 0\) · domain [−2, 3]

- Juiste antwoord: **keuze 1 · \([-1, 2]\)** (`answerIndex: 0`).
- Uitwerking: \(-x^2 + x + 2 \ge 0\) is hetzelfde als \(x^2 - x - 2 \le 0\) (vermenigvuldig met −1 en keer het teken om). Dan is \((x - 2)(x + 1) \le 0\): de nulwaarden zijn −1 en 2. Met \(a = 1 > 0\) ligt de parabool van \(x^2 - x - 2\) onder de x-as tussen de nulwaarden, inclusief: \([-1, 2]\).
- Controle: \(x = 0\) geeft \(2 \ge 0\) (waar); \(x = 3\) geeft \(-4 \ge 0\) (onwaar).
- Waarom foute keuzes typisch zijn:
  - **keuze 2 · \(]-1, 2[\):** de nulwaarden worden ten onrechte uitgesloten bij \(\ge\);
  - **keuze 3 · \(]-\infty, -1]\) of keuze 4 · \([2, +\infty[\):** de leerling vergeet het teken om te keren of leest de verkeerde streken af.

### Taak 4 · Los op: \(x^2 - 4 < 0\) · domain [−3, 3]

- Juiste antwoord: **keuze 2 · \(]-2, 2[\)** (`answerIndex: 1`).
- Uitwerking: \(x^2 - 4 = (x - 2)(x + 2)\), dus nulwaarden −2 en 2. Omdat \(a = 1 > 0\), ligt de parabool onder de x-as tussen de nulwaarden. Bij de strikte ongelijkheid \(<\) horen −2 en 2 er niet bij: \(]-2, 2[\).
- Controle: \(x = 0\) geeft \(-4 < 0\) (waar); \(x = 2\) geeft \(0 < 0\) (onwaar); \(x = 3\) geeft \(5 < 0\) (onwaar).
- Waarom foute keuzes typisch zijn:
  - **keuze 1 · \([-2, 2]\):** de leerling gebruikt gesloten haken bij \(<\) (vergist zich tussen \(\le\) en \(<\));
  - **keuze 3 · \(]-\infty, -2[\) of keuze 4 · \(]2, +\infty[\):** de leerling neemt het gebied buiten de nulwaarden.

## B2 · Verplichte opdrachten

1. **Los op: \(x^2 - 6x + 8 \le 0\).**
   - Ontbind: \((x - 2)(x - 4) = 0\), dus nulwaarden 2 en 4.
   - \(a = 1 > 0\): tekens \(+ \ 0 \ - \ 0 \ +\).
   - \(\le 0\): de negatieve streek én de nulwaarden: \(2 \le x \le 4\), dus \([2, 4]\).
   - Controle: \(x = 3\) geeft \(9 - 18 + 8 = -1 \le 0\) (waar); \(x = 0\) geeft \(8 \le 0\) (onwaar).

2. **Los op: \(x^2 - 2x - 3 > 0\).**
   - Ontbind: \((x - 3)(x + 1) = 0\), dus nulwaarden −1 en 3.
   - \(a = 1 > 0\): tekens \(+ \ 0 \ - \ 0 \ +\).
   - \(> 0\): alleen de positieve streken, zonder de nulwaarden: \(x < -1\) of \(x > 3\), dus \(]-\infty, -1[ \cup ]3, +\infty[\).
   - Controle: \(x = 0\) geeft \(-3 > 0\) (onwaar); \(x = 4\) geeft \(16 - 8 - 3 = 5 > 0\) (waar).

3. **Los op: \(-x^2 + 4x - 3 \le 0\).**
   - Vermenigvuldig met −1 en keer het teken om: \(x^2 - 4x + 3 \ge 0\).
   - Ontbind: \((x - 1)(x - 3) = 0\), dus nulwaarden 1 en 3.
   - \(a = 1 > 0\): tekens \(+ \ 0 \ - \ 0 \ +\).
   - \(\ge 0\): de positieve streken én de nulwaarden: \(x \le 1\) of \(x \ge 3\), dus \(]-\infty, 1] \cup [3, +\infty[\).
   - Controle: \(x = 2\) geeft \(-4 + 8 - 3 = 1 \le 0\) (onwaar); \(x = 0\) geeft \(-3 \le 0\) (waar); \(x = 4\) geeft \(-16 + 16 - 3 = -3 \le 0\) (waar).

4. **Los op: \(2x^2 + x - 6 \ge 0\).**
   - Discriminant: \(D = b^2 - 4ac = 1^2 - 4 \cdot 2 \cdot (-6) = 1 + 48 = 49\).
   - Oplossingen van \(2x^2 + x - 6 = 0\): \(x = \frac{-1 \pm \sqrt{49}}{2 \cdot 2} = \frac{-1 \pm 7}{4}\).
     - \(x_1 = \frac{-1 + 7}{4} = \frac{6}{4} = \frac{3}{2}\);
     - \(x_2 = \frac{-1 - 7}{4} = \frac{-8}{4} = -2\).
   - \(a = 2 > 0\): tekens \(+ \ 0 \ - \ 0 \ +\).
   - \(\ge 0\): de positieve streken én de nulwaarden: \(x \le -2\) of \(x \ge \frac{3}{2}\), dus \(]-\infty, -2] \cup [\frac{3}{2}, +\infty[\).
   - Controle: \(x = 0\) geeft \(-6 \ge 0\) (onwaar); \(x = 2\) geeft \(8 + 2 - 6 = 4 \ge 0\) (waar).

5. **Context: winst.** Een handelaar verkoopt een product aan prijs \(x\) euro. Zijn winst in euro is \(w(x) = -x^2 + 10x - 16\). Voor welke verkoopprijs is de winst minstens € 8? Noteer als interval.
   - \(w(x) \ge 8 \Rightarrow -x^2 + 10x - 16 \ge 8 \Rightarrow -x^2 + 10x - 24 \ge 0\).
   - Vermenigvuldig met −1 en keer het teken om: \(x^2 - 10x + 24 \le 0\).
   - Ontbind: \((x - 4)(x - 6) = 0\), dus nulwaarden 4 en 6.
   - \(a = 1 > 0\): tekens \(+ \ 0 \ - \ 0 \ +\); bij \(\le 0\) hoort het negatieve deel met de nulwaarden: \(4 \le x \le 6\), dus \([4, 6]\).
   - Controle: \(w(4) = -16 + 40 - 16 = 8\); \(w(5) = -25 + 50 - 16 = 9\); \(w(6) = -36 + 60 - 16 = 8\). Voor \(x = 3\) is \(w(3) = -9 + 30 - 16 = 5 < 8\). ✓

6. **Foutenanalyse.** Een leerling lost \(x^2 - 4x + 3 > 0\) op en schrijft: “nulwaarden 1 en 3, dus oplossing \(]1, 3[\)”.
   - Wat gaat fout: de leerling neemt het deel tussen de nulwaarden. Omdat \(a = 1 > 0\), ligt de parabool daar juist onder de x-as: \(f(2) = 4 - 8 + 3 = -1 < 0\). Daar geldt \(f(x) < 0\), niet \(>\).
   - Verbetering: boven de x-as liggen de buitenste delen, zonder de nulwaarden: \(x < 1\) of \(x > 3\), dus \(]-\infty, 1[ \cup ]3, +\infty[\). Controle: \(f(0) = 3 > 0\) en \(f(4) = 16 - 16 + 3 = 3 > 0\). ✓

## B2 · Sneller klaar?

**Los op: \(x^2 + 2x + 5 > 0\). Verklaar met de discriminant.**

Uitwerking:
- \(a = 1\), \(b = 2\), \(c = 5\).
- \(D = b^2 - 4ac = 2^2 - 4 \cdot 1 \cdot 5 = 4 - 20 = -16 < 0\).
- Omdat \(D < 0\) heeft de vergelijking \(x^2 + 2x + 5 = 0\) geen reële oplossingen: de parabool snijdt de x-as niet.
- Omdat \(a = 1 > 0\) opent de parabool naar boven en ligt ze overal boven de x-as. Controle: \(x^2 + 2x + 5 = (x + 1)^2 + 4 \ge 4 > 0\) voor elke \(x\).
- Oplossing: elk reëel getal, dus \(\mathbb{R}\) (interval \(]-\infty, +\infty[\)).

## C1 · Exitticket

Vraag: *Los op in \(\mathbb{R}\): \(x^2 - 3x - 4 > 0\). Welke oplossingsverzameling is juist?*

**Juist antwoord: keuze 1 · `\(]-\infty, -1[ \cup ]4, +\infty[\)`** (`answerIndex: 0`).

Uitwerking: \(x^2 - 3x - 4 = (x - 4)(x + 1) = 0\) geeft nulwaarden \(x = 4\) en \(x = -1\). Omdat \(a = 1 > 0\) opent de parabool naar boven: tekens \(+ \ 0 \ - \ 0 \ +\). Bij \(> 0\) horen alleen de positieve streken, zonder de nulwaarden: \(]-\infty, -1[ \cup ]4, +\infty[\). Controle: \(f(0) = -4\) (niet groter dan 0) en \(f(5) = 25 - 15 - 4 = 6 > 0\). ✓

Waarom de andere keuzes fout zijn:

- **Keuze 2 · \(]-1, 4[\):** de leerling denkt dat de parabool tussen de nulwaarden boven de x-as ligt (zoals bij \(a < 0\)) of verwart \(> 0\) met \(< 0\). Tussen de nulwaarden is \(f(2) = 4 - 6 - 4 = -6 < 0\), dus daar geldt \(> 0\) niet.
- **Keuze 3 · \([-1, 4]\):** de leerling maakt zowel de richtingsfout (tussen de nulwaarden in plaats van erbuiten) als een fout met de haken (gesloten in plaats van open bij een strikte ongelijkheid).
- **Keuze 4 · \(]-\infty, -1] \cup [4, +\infty[\):** de streken zijn juist, maar de leerling gebruikt gesloten haken alsof de ongelijkheid \(\ge 0\) is. Bij \(x = -1\) en \(x = 4\) is \(f(x) = 0\), en \(0 > 0\) is onwaar. De nulwaarden horen er dus niet bij.

## C2 · Doelen

- **Ik kan de bijbehorende tweedegraadsvergelijking oplossen door te ontbinden of met de discriminant.**  
  Bewijs: A1 vraag 2; A2 dia 4 en 7; B1 taak 1–4 (nulwaarden bepalen); B2 opgave 1, 2, 3 en 4 (o.a. discriminant \(D = 49\)); B2 extra (discriminant \(D = -16\)); C1 (nulwaarden −1 en 4).
- **Ik kan een tekentabel opstellen en de tekens koppelen aan het teken van a.**  
  Bewijs: A2 dia 5 en 6 (tekentabel van \(x^2 - 7x + 10\)); B2 opgave 1–6 (tekens \(+ \ 0 \ - \ 0 \ +\) en \(a < 0\)); B2 extra; C1.
- **Ik kan de oplossingsverzameling als intervallen noteren en controleren met een testgetal.**  
  Bewijs: A2 dia 5, 6 en 8; B1 taak 1–4 (open en gesloten haken); B2 opgave 2–6 en extra; C1.
