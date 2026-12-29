# De grafiek van een tweedegraadsfunctie

Leerplandoel: LPD 29 · De grafiek van een tweedegraadsfunctie  
Geldt voor: 2e graad doorstroomfinaliteit · B+S'' (5 uur), leerplan II-WisS''-d (versie oktober 2024)  
Lesdata: `src/lessons/grafiek-van-een-tweedegraadsfunctie.js` · Route: `/stem/lessen/grafiek-van-een-tweedegraadsfunctie/`  
Bordtitel: *Hoe teken je de grafiek van een tweedegraadsfunctie vanuit het voorschrift?* · Tijd: A 15 min · B 30 min · C 5 min

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen:** schrift (liefst ruitjes), potlood, lat of geodriehoek.
- **Niet nodig:** rekenmachine, handboek of leerlingentoestellen.
- **Toolbox:** de les heeft geen online tools.

## A1 · Voorkennis

**Vraag 1 (`top-uit-grafiek`)** · *De grafiek hiernaast hoort bij f(x) = (x + 1)² + 2. Lees de top T af en bereken f(0). Ligt het punt (0; 3) op de grafiek?*  
Figuur: `quadratic-function` met \(a = 1\), \(p = -1\), \(q = 2\), domain [−4, 5], range [−2, 7].

Modelantwoord: De top is \(T(-1; 2)\): de kwadraatterm \((x + 1)^2 = (x - (-1))^2\) is 0 bij \(x = -1\), en dan is \(f(-1) = 2\). Verder is \(f(0) = (0 + 1)^2 + 2 = 1 + 2 = 3\). Het punt \((0; 3)\) ligt dus op de grafiek.

**Vraag 2 (`top-berekenen`)** · *Bereken de top van f(x) = x² − 2x − 3 met p = −b/(2a). Welke waarden vind je voor p en q?*

Modelantwoord: Hier is \(a = 1\), \(b = -2\) en \(c = -3\). \(p = -\frac{-2}{2 \cdot 1} = 1\). Dan is \(q = f(1) = 1^2 - 2 \cdot 1 - 3 = 1 - 2 - 3 = -4\). De top is \(T(1; -4)\).

## A2 · Presentatie

De presentatie bestaat uit acht dia's:

1. **De grafiek van een tweedegraadsfunctie** (titel): van \(f(x) = a(x - p)^2 + q\) naar de top en de parabool, en terug met \(p = -b/(2a)\).
2. **Waar ligt de top?** (denkvraag): bij \(f(x) = 2(x - 2)^2 - 3\) is de kwadraatterm \((x - 2)^2\) minimaal 0 bij \(x = 2\). Dan is \(f(2) = 0 - 3 = -3\), dus de top is \(T(2; -3)\).
3. **De topvorm** (definitie):
   - \(f(x) = a(x - p)^2 + q\) heeft top \(T(p; q)\);
   - \(a > 0\): dalparabool, de top is het minimum; \(a < 0\): bergparabool, de top is het maximum;
   - \(a \ne 0\); bij \(|a| > 1\) is de parabool smaller dan \(y = x^2\), bij \(|a| < 1\) breder;
   - de symmetrieas is de verticale rechte \(x = p\);
   - voorbeeld: \(f(x) = 2(x - 2)^2 - 3\), top \(T(2; -3)\), \(a = 2\): dalparabool, smaller dan \(y = x^2\).
4. **De parabool van f(x) = 2(x − 2)² − 3** (layout `quadratic-figure`, figuur \(a = 2, p = 2, q = -3\), domain [−3,5; 7,5], range [−6,5; 2,5]): de parabool opent omhoog (\(a = 2 > 0\)) en heeft top \(T(2; -3)\); de symmetrieas is \(x = 2\).
5. **Uitgewerkt voorbeeld: van ax² + bx + c naar topvorm** (layout `equation-solver`), \(f(x) = 2x^2 - 8x + 5\):
   - \(a = 2\), \(b = -8\), \(c = 5\);
   - \(p = -\frac{b}{2a} = -\frac{-8}{2 \cdot 2} = \frac{8}{4} = 2\);
   - \(q = f(2) = 2 \cdot 2^2 - 8 \cdot 2 + 5 = 8 - 16 + 5 = -3\);
   - topvorm: \(f(x) = 2(x - 2)^2 - 3\); controle: \(2(x - 2)^2 - 3 = 2(x^2 - 4x + 4) - 3 = 2x^2 - 8x + 8 - 3 = 2x^2 - 8x + 5\).
6. **Tekenen met top, symmetrie en een extra punt** (stappen):
   - top \(T(2; -3)\) in het assenstelsel zetten;
   - symmetrieas tekenen: de verticale rechte \(x = 2\);
   - extra punt \(x = 0\): \(f(0) = 2 \cdot (-2)^2 - 3 = 8 - 3 = 5\); spiegelbeeld \(x = 4\): \(f(4) = 2 \cdot 2^2 - 3 = 5\);
   - nog een punt \(x = 1\): \(f(1) = 2 \cdot (-1)^2 - 3 = -1\); spiegelbeeld \(x = 3\): \(f(3) = 2 \cdot 1^2 - 3 = -1\);
   - de punten met een vloeiende dalparabool door de top verbinden.
7. **Van y = x² naar a = 2** (layout `quadratic-figure`, figuur \(a = 2\) met `reference: 1`, dezelfde top \(T(2; -3)\)):
   - streeplijn: \(y = (x - 2)^2 - 3\) (\(a = 1\));
   - volle lijn: \(f(x) = 2(x - 2)^2 - 3\) (\(a = 2\));
   - dezelfde top, maar de volle parabool is smaller: één eenheid naast de top is de stijging tweemaal zo groot (\(a = 1\): \(f(3) = -2\); \(a = 2\): \(f(3) = -1\)).
8. **Onthoud** (samenvatting):
   - topvorm \(f(x) = a(x - p)^2 + q\): top \(T(p; q)\) direct aflezen;
   - standaardvorm \(f(x) = ax^2 + bx + c\): \(p = -\frac{b}{2a}\) en \(q = f(p)\);
   - \(a > 0\): dalparabool; \(a < 0\): bergparabool; symmetrieas \(x = p\);
   - gebruik de top, symmetrische punten en een extra punt om te tekenen.

## B1 · Leerlab

Het lab is **Onderzoek de parabool met top T(2; −3)** van het type `quadratic-function`. Instellingen: `p: 2`, `q: -3`, `domain: [-3.5, 7.5]`, `range: [-6.5, 2.5]` (asverhouding \(11 : 9 \approx 1{,}22\)). De beginstand is \(a = 1\), dus \(f(x) = (x - 2)^2 - 3\).

Wat de leerling doet en de juiste antwoorden:

- **Voorspelling 1 (richting):** *Wat als a van 1 naar −1 gaat?*
  - Juiste keuze: **Opent omlaag** (keuze 2).
  - Uitleg: bij \(a = 1\) is de parabool een dalparabool; bij \(a = -1\) wordt het voorschrift \(f(x) = -(x - 2)^2 - 3\), een bergparabool met dezelfde top \(T(2; -3)\).
- **Voorspelling 2 (breedte):** *Wat als a van 1 naar 2 gaat?*
  - Juiste keuze: **Wordt smaller** (keuze 1).
  - Uitleg: \(|a| = 2 > 1\), dus de parabool wordt smaller dan bij \(a = 1\). Bij \(x = 3\) is \(f(3) = 2(1)^2 - 3 = -1\) in plaats van \(-2\).
- **Typische fout:** een leerling denkt dat de top verschuift als \(a\) verandert. Fout: voor elke \(a \ne 0\) is \((x - 2)^2\) minimaal 0 bij \(x = 2\), dus de top blijft \(T(2; -3)\). Bij \(a = 0\) wordt de grafiek de horizontale rechte \(y = -3\) en is er geen top.

## B2 · Verplichte opdrachten

1. **\(f(x) = (x - 3)^2 + 1\).** Bepaal de top en de openingsrichting en schets met twee extra punten.
   - Topvorm met \(p = 3\), \(q = 1\), dus \(T(3; 1)\).
   - \(a = 1 > 0\): dalparabool, de top is het minimum 1.
   - Extra punten: \(f(2) = (-1)^2 + 1 = 2\) en \(f(4) = 1^2 + 1 = 2\). De punten \((2; 2)\) en \((4; 2)\) liggen symmetrisch ten opzichte van \(x = 3\).

2. **\(f(x) = x^2 - 6x + 5\) naar topvorm.**
   - \(a = 1\), \(b = -6\), \(c = 5\).
   - \(p = -\frac{-6}{2 \cdot 1} = 3\).
   - \(q = f(3) = 9 - 18 + 5 = -4\).
   - Topvorm: \(f(x) = (x - 3)^2 - 4\), top \(T(3; -4)\).
   - Controle: \(f(2) = 4 - 12 + 5 = -3\) en \(f(4) = 16 - 24 + 5 = -3\); met de topvorm: \((2 - 3)^2 - 4 = -3\) en \((4 - 3)^2 - 4 = -3\). ✓

3. **\(f(x) = -2x^2 + 4x + 1\) naar topvorm.** Is de top een maximum of een minimum?
   - \(a = -2\), \(b = 4\), \(c = 1\).
   - \(p = -\frac{4}{2 \cdot (-2)} = -\frac{4}{-4} = 1\).
   - \(q = f(1) = -2 \cdot 1^2 + 4 \cdot 1 + 1 = -2 + 4 + 1 = 3\).
   - Topvorm: \(f(x) = -2(x - 1)^2 + 3\), top \(T(1; 3)\).
   - Omdat \(a = -2 < 0\) is het een bergparabool: de top is het maximum, namelijk 3.
   - Controle: \(f(0) = 1\) en \(f(2) = -8 + 8 + 1 = 1\); met de topvorm: \(-2(0 - 1)^2 + 3 = 1\) en \(-2(2 - 1)^2 + 3 = 1\). ✓

4. **\(f(x) = 3x^2 + 6x + 1\).** Bepaal de top en schets.
   - \(a = 3\), \(b = 6\), \(c = 1\).
   - \(p = -\frac{6}{2 \cdot 3} = -1\).
   - \(q = f(-1) = 3 \cdot (-1)^2 + 6 \cdot (-1) + 1 = 3 - 6 + 1 = -2\).
   - Topvorm: \(f(x) = 3(x + 1)^2 - 2\), top \(T(-1; -2)\), dalparabool (\(a = 3 > 0\)).
   - Extra punten: \(f(0) = 1\) en \(f(-2) = 12 - 12 + 1 = 1\).

5. **Context: bal.** \(h(t) = -5t^2 + 20t + 1\) (hoogte in meter na \(t\) seconden). Wat is de maximale hoogte en na hoeveel seconden bereikt de bal die?
   - \(a = -5\), \(b = 20\), \(c = 1\).
   - \(p = t = -\frac{20}{2 \cdot (-5)} = -\frac{20}{-10} = 2\) s.
   - \(q = h(2) = -5 \cdot 2^2 + 20 \cdot 2 + 1 = -20 + 40 + 1 = 21\) m.
   - De top is \(T(2; 21)\) en omdat \(a = -5 < 0\) is dit het maximum: de bal bereikt na 2 seconden een maximale hoogte van 21 m.
   - Controle: \(h(0) = 1\) en \(h(4) = -80 + 80 + 1 = 1\): op 0 s en 4 s is de hoogte gelijk, symmetrisch rond \(t = 2\). ✓

6. **Foutenanalyse.** Een leerling berekent bij \(f(x) = x^2 + 4x + 1\): \(p = -\frac{b}{2a} = -\frac{4}{2} = -2\) en schrijft: “de top is \(T(-2; -2)\)”.
   - Wat gaat fout: de leerling gebruikt \(p\) ook als \(q\). De y-coördinaat van de top is niet \(p\), maar \(q = f(p)\).
   - Verbetering: \(q = f(-2) = (-2)^2 + 4 \cdot (-2) + 1 = 4 - 8 + 1 = -3\). De top is \(T(-2; -3)\) en de topvorm is \(f(x) = (x + 2)^2 - 3\).

## B2 · Sneller klaar?

**Bepaal de top en het voorschrift in topvorm van \(f(x) = -x^2 + 8x - 12\). Bereken daarna ook de nulwaarden.**

Uitwerking:
- \(a = -1\), \(b = 8\), \(c = -12\).
- \(p = -\frac{8}{2 \cdot (-1)} = -\frac{8}{-2} = 4\).
- \(q = f(4) = -4^2 + 8 \cdot 4 - 12 = -16 + 32 - 12 = 4\).
- Topvorm: \(f(x) = -(x - 4)^2 + 4\), top \(T(4; 4)\) (bergparabool, maximum 4).
- Nulwaarden: \(-(x - 4)^2 + 4 = 0 \Rightarrow (x - 4)^2 = 4 \Rightarrow x - 4 = 2\) of \(x - 4 = -2\), dus \(x = 6\) of \(x = 2\).
- Controle: \(f(2) = -4 + 16 - 12 = 0\) en \(f(6) = -36 + 48 - 12 = 0\). ✓

## C1 · Exitticket

Vraag: *Wat is de top van \(f(x) = 2x^2 + 4x - 1\)?*

**Juist antwoord: keuze 1 · `\(T(-1; -3)\)`** (`answerIndex: 0`).

Uitwerking: \(a = 2\), \(b = 4\), \(c = -1\). \(p = -\frac{4}{2 \cdot 2} = -1\). Dan is \(q = f(-1) = 2 \cdot (-1)^2 + 4 \cdot (-1) - 1 = 2 - 4 - 1 = -3\). De top is \(T(-1; -3)\). Controle met de topvorm: \(2(x + 1)^2 - 3 = 2x^2 + 4x + 2 - 3 = 2x^2 + 4x - 1\). ✓

Waarom de andere keuzes fout zijn:

- **Keuze 2 · \(T(1; 5)\):** de leerling gebruikt \(p = +\frac{b}{2a} = \frac{4}{4} = 1\) (tekenfout in \(p\)) en berekent \(q = 2 \cdot 1^2 + 4 \cdot 1 - 1 = 5\). Controle: \(f(1) = 2 + 4 - 1 = 5\), maar de symmetrieas is \(x = -1\), niet \(x = 1\).
- **Keuze 3 · \(T(-1; -1)\):** de leerling rekent \(q = 2 - 4 + 1 = -1\) en maakt daardoor een tekenfout bij de constante \(c = -1\) (of verwisselt \(-c\) met \(c\)). Fout: \(c = -1\), dus er gaat nog 1 af.
- **Keuze 4 · \(T(-1; 5)\):** de leerling rekent \(q = 2 + 4 - 1 = 5\) en gebruikt daarbij \(+4p\) in plaats van \(4p = 4 \cdot (-1) = -4\). Fout: bij \(p = -1\) is \(4p = -4\).

## C2 · Doelen

- **Ik kan de top aflezen uit de topvorm f(x) = a(x − p)² + q.**  
  Bewijs: A1 vraag 1; A2 dia 2 en 3 (topvorm van \(f(x) = 2(x - 2)^2 - 3\)); B2 opgave 1 (\(T(3; 1)\)) en opgave 2 (topvorm \((x - 3)^2 - 4\)); B2 extra.
- **Ik kan de top berekenen met p = −b/(2a) en q = f(p).**  
  Bewijs: A1 vraag 2; A2 dia 5 (voorbeeld \(f(x) = 2x^2 - 8x + 5\)); B2 opgave 2, 3, 4 en 5; B2 extra; C1 (\(T(-1; -3)\)).
- **Ik kan de parabool tekenen met de top, de symmetrieas en een extra punt.**  
  Bewijs: A2 dia 4, 6 en 7; B1 (a veranderen bij vaste top); B2 opgave 1–5 (schetsen met extra punten); B2 extra.
