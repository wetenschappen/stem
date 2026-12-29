# Het voorschrift van een parabool vanuit de grafiek

Leerplandoel: LPD 30 · Het voorschrift van een parabool vanuit de grafiek  
Geldt voor: 2e graad doorstroomfinaliteit · B+S'' (5 uur), leerplan II-WisS''-d (versie oktober 2024)  
Lesdata: `src/lessons/voorschrift-vanuit-een-grafiek.js` · Route: `/stem/lessen/voorschrift-vanuit-een-grafiek/`  
Bordtitel: *Hoe stel je het voorschrift van een parabool op vanuit de grafiek?* · Tijd: A 15 min · B 30 min · C 5 min

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen:** schrift (liefst ruitjes), potlood, lat of geodriehoek.
- **Toolbox (optioneel):** **Desmos grafiekenrekenmachine** — `https://www.desmos.com/calculator`; instructie in de lesdata: “Voer je voorschrift in en controleer of de top en het extra punt kloppen.”
- **Niet nodig:** rekenmachine, handboek, leerlingentoestellen.

## A1 · Voorkennis

**Vraag 1 (`kwadraat-verschil`)** · *Bereken (4 − 1)² en (1 − 4)². Waarom zijn beide uitkomsten gelijk?*  
Figuur: `arithmetic`, uitdrukking `(4 - 1)^2`.

Modelantwoord: \((4-1)^2=3^2=9\) en \((1-4)^2=(-3)^2=9\). Een kwadraat is altijd positief of nul: het teken van het grondtal verdwijnt.

**Vraag 2 (`top-aflezen`)** · *Wat is de top van de parabool met voorschrift f(x) = (x − 3)² + 2? Wat is de kleinste functiewaarde?*

Modelantwoord: de top is \(T(3; 2)\), want \((x-3)^2\) is minimaal 0 bij \(x=3\); dan is \(f(3)=0+2=2\). De kleinste functiewaarde is 2 en de parabool opent naar boven (\(a=1>0\)).

## A2 · Presentatie

De presentatie bestaat uit acht dia’s:

1. **Het voorschrift van een parabool vanuit de grafiek** (titel): lees de top af en gebruik één extra punt om a te bepalen.
2. **Is a groter of kleiner dan 1?** (denkvraag): top T(1; 2) en P(3; 10). Antwoord: \(a=(10-2)/(3-1)^2=8/4=2>1\), dus de parabool is smaller (steiler) dan \(y=x^2\).
3. **De topvorm** (definitie): \(f(x)=a(x-p)^2+q\), met top \(T(p;q)\). a > 0 opent naar boven, a < 0 opent naar beneden. Voorwaarde: vul een extra punt \(P(x_P;y_P)\) in en los op: \(a=\frac{y_P-q}{(x_P-p)^2}\), met \(x_P\neq p\). Voorbeeld: T(1; −2) en P(3; 2) geeft \(a=4/4=1\) en \(f(x)=(x-1)^2-2\).
4. **Uitgewerkt voorbeeld: van grafiek naar voorschrift** (stap per stap), top T(1; −2), P(3; 2):
   - \(f(x)=a(x-1)^2-2\);
   - \(2=a(3-1)^2-2\);
   - \(2=4a-2\Rightarrow 4a=4\Rightarrow a=1\);
   - \(f(x)=(x-1)^2-2\); controle: \(f(0)=(-1)^2-2=-1\), dus (0; −1) ligt op de grafiek.
5. **Stappenplan bij een grafiek** (stappen): vorm herkennen, top aflezen, extra punt zoeken, a berekenen, controleren met een ander punt en het volledige voorschrift noteren.
6. **De vorm met nulpunten (extra)** (definitie): \(f(x)=a(x-x_1)(x-x_2)\) voor nulpunten \(x_1\) en \(x_2\); vul een extra punt in: \(a=\frac{y_P}{(x_P-x_1)(x_P-x_2)}\). Voorbeeld: nulpunten 1 en 5, P(3; 4): \(a=\frac{4}{(3-1)(3-5)}=\frac{4}{-4}=-1\).
7. **Twee vormen** (vergelijking): topvorm gebruikt de top en één extra punt; nulpuntenvorm gebruikt de nulpunten en één extra punt.
8. **Controle** (denkvraag): top T(2; −1); ligt (4; 3) op de parabool als a = 1? Antwoord: ja, \(f(4)=1\cdot(4-2)^2-1=4-1=3\).

## B1 · Leerlab

Het lab is **Bepaal a en controleer** van het type `arithmetic` met vier opgaven. De leerling typt de exacte waarde.

### Opgave 1 (`a-bepalen-1`) · uitdrukking `(3 - (-1)) / (4 - 2)^2`

- Opgave: top T(2; −1) en P(4; 3); bereken \(a=\frac{y_P-q}{(x_P-p)^2}\).
- Verwachte invoer: `(3 - (-1)) / (4 - 2)^2` · exacte waarde `1`.
- Hint: vul \(p=2\), \(q=-1\), \(x_P=4\) en \(y_P=3\) in. Uitleg: \(a=(3-(-1))/(4-2)^2=4/4=1\).
- Typische fout: `2` (het kwadraat in de noemer vergeten: \(4/2=2\)) of `0,5` (teller en noemer verwisselen).

### Opgave 2 (`controle-1`) · uitdrukking `1 * (3 - 2)^2 - 1`

- Opgave: controleer met \(x=3\): bereken \(1\cdot(3-2)^2-1\).
- Verwachte invoer: `1 * (3 - 2)^2 - 1` · exacte waarde `0`.
- Hint: vul \(x=3\) in: \(f(3)=1\cdot(3-2)^2-1\). Uitleg: \(f(3)=1-1=0\), dus (3; 0) ligt op de parabool.
- Typische fout: `1` (de term \(-1\) vergeten: \(1\cdot(3-2)^2=1\)) of `2` (de constante q = −1 verkeerd optellen: \(1+1=2\)).

### Opgave 3 (`a-bepalen-2`) · uitdrukking `(0 - 4) / (1 - (-1))^2`

- Opgave: top T(−1; 4) en P(1; 0); bereken a.
- Verwachte invoer: `(0 - 4) / (1 - (-1))^2` · exacte waarde `-1`.
- Hint: \(1-(-1)=2\). Uitleg: \(a=(0-4)/(1-(-1))^2=-4/4=-1\); de parabool opent naar beneden.
- Typische fout: `-2` (de noemer niet kwadrateren: \(-4/2=-2\)) of `1` (het minteken van a verliezen).

### Opgave 4 (`nulpunten`) · uitdrukking `4 / ((3 - 1) * (3 - 5))`

- Opgave: nulpunten 1 en 5, P(3; 4); bereken a uit \(4=a(3-1)(3-5)\).
- Verwachte invoer: `4 / ((3 - 1) * (3 - 5))` · exacte waarde `-1`.
- Hint: \((3-1)(3-5)=2\cdot(-2)=-4\). Uitleg: \(a=4/(-4)=-1\), dus \(f(x)=-(x-1)(x-5)\).
- Typische fout: `1` (de volgorde \(5-3\) nemen en \((3-1)(5-3)=4\) berekenen: dan 4/4 = 1) of `-4` (alleen de noemer berekenen en de deling vergeten).

## B2 · Verplichte opdrachten

1. **Top T(1; 4), P(3; 0).**  
   \(a=\frac{0-4}{(3-1)^2}=\frac{-4}{4}=-1\). Het voorschrift is \(f(x)=-(x-1)^2+4\). Controle: \(f(1)=4\) en \(f(3)=-4+4=0\).

2. **Top T(−2; −3), P(0; 1).**  
   \(a=\frac{1-(-3)}{(0-(-2))^2}=\frac{4}{4}=1\). Het voorschrift is \(f(x)=(x+2)^2-3\). Controle: \(f(-2)=-3\) en \(f(0)=4-3=1\).

3. **Top T(4; −2), punt (2; 6).**  
   \(a=\frac{6-(-2)}{(2-4)^2}=\frac{8}{4}=2\). Het voorschrift is \(f(x)=2(x-4)^2-2\). Controle: \(f(4)=-2\) en \(f(2)=2\cdot(-2)^2-2=8-2=6\).

4. **Nulpunten −2 en 4, P(0; −8).**  
   Nulpuntenvorm: \(f(x)=a(x-(-2))(x-4)=a(x+2)(x-4)\).  
   Vul P(0; −8) in: \(-8=a(0+2)(0-4)=a\cdot2\cdot(-4)=-8a\), dus \(a=1\).  
   Het voorschrift is \(f(x)=(x+2)(x-4)=x^2-2x-8\).  
   De top ligt midden tussen de nulpunten: \(x=\frac{-2+4}{2}=1\) en \(f(1)=(3)(-3)=-9\), dus \(T(1; -9)\).

5. **Baan van een bal: T(3; 4), P(0; 1).**  
   \(a=\frac{1-4}{(0-3)^2}=\frac{-3}{9}=-\frac{1}{3}\). Het voorschrift is \(h(x)=-\frac{1}{3}(x-3)^2+4\). Controle: \(h(3)=4\) en \(h(0)=-\frac{1}{3}\cdot9+4=-3+4=1\).

6. **Foutenanalyse.** De leerling schrijft bij T(2; −1) en P(4; 3): \(a=\frac{3-(-1)}{4-2}=2\).  
   Wat gaat fout: in de noemer staat \((x_P-p)\) in plaats van \((x_P-p)^2\). Omdat de topvorm \(a(x-p)^2\) heeft, moet je het verschil kwadrateren.  
   Verbetering: \(a=\frac{3-(-1)}{(4-2)^2}=\frac{4}{4}=1\). Controle: \(f(x)=(x-2)^2-1\) geeft \(f(4)=4-1=3\) ✓.

## B2 · Sneller klaar?

**Top T(2; 5) en nulpunten 0 en 4.**

Uitwerking:
- **Topvorm:** vul T(2; 5) in: \(f(x)=a(x-2)^2+5\). Gebruik het nulpunt (0; 0): \(0=a(0-2)^2+5\), dus \(0=4a+5\), \(4a=-5\) en \(a=-\frac{5}{4}\).  
  Het voorschrift is \(f(x)=-\frac{5}{4}(x-2)^2+5\).
- **Nulpuntenvorm:** \(f(x)=a(x-0)(x-4)=ax(x-4)\). Vul de top T(2; 5) in: \(5=a\cdot2\cdot(2-4)=a\cdot2\cdot(-2)=-4a\), dus \(a=-\frac{5}{4}\).  
  Het voorschrift is \(f(x)=-\frac{5}{4}x(x-4)\).
- **Controle:** \(-\frac{5}{4}(x-2)^2+5=-\frac{5}{4}(x^2-4x+4)+5=-\frac{5}{4}x^2+5x-5+5=-\frac{5}{4}x^2+5x\), en \(-\frac{5}{4}x(x-4)=-\frac{5}{4}x^2+5x\). Beide vormen geven hetzelfde voorschrift.

## C1 · Exitticket

Vraag: een parabool heeft top T(−1; 2) en gaat door P(1; −2). Welk voorschrift hoort bij deze parabool? De figuur toont de parabool met top T en het punt P; de coördinaten staan in de opgave.

**Juist antwoord: keuze 4 · `\(f(x) = -(x+1)^2 + 2\)`** (`answerIndex: 3`).  
Uitwerking: top T(−1; 2) betekent \(p=-1\) en \(q=2\), dus \(f(x)=a(x+1)^2+2\). Vul P(1; −2) in: \(-2=a(1+1)^2+2=4a+2\), dus \(4a=-4\) en \(a=-1\). Het voorschrift is \(f(x)=-(x+1)^2+2\). Controle: \(f(-1)=2\) en \(f(1)=-4+2=-2\).

Waarom de andere keuzes fout zijn:
- **Keuze 1 · \(f(x)=(x+1)^2+2\):** de leerling krijgt een positieve a (het teken van \(-4/4\) verloren) en tekent daardoor een parabool die naar boven opent, terwijl P onder de top ligt.
- **Keuze 2 · \(f(x)=-(x-1)^2+2\):** de leerling gebruikt \(p=1\) in plaats van \(p=-1\). Het teken in \((x-p)\) is verkeerd om: top T(−1; 2) hoort bij \((x+1)^2\), niet bij \((x-1)^2\).
- **Keuze 3 · \(f(x)=-2(x+1)^2+2\):** de leerling deelt door \((x_P-p)=1-(-1)=2\) in plaats van \((x_P-p)^2=4\): \(a=-4/2=-2\). De haakjes moeten gekwadrateerd worden.

## C2 · Doelen

- **Ik kan de top aflezen uit de grafiek en de topvorm f(x) = a(x − p)² + q invullen.**  
  Bewijs: B1 opgave 1 en 3 (p en q invullen), B2 opgave 1, 2 en 3 (topvorm opstellen), C1 (p = −1 en q = 2 correct).
- **Ik kan de parameter a berekenen met één extra punt en het voorschrift controleren.**  
  Bewijs: B1 opgave 1 (\(a=1\)), opgave 2 (controle \(f(3)=0\)), opgave 3 (\(a=-1\)); B2 opgave 1 (\(a=-1\)), opgave 2 (\(a=1\)), opgave 3 (\(a=2\)), opgave 5 (\(a=-\frac{1}{3}\)), opgave 6 (foutenanalyse); C1 (\(a=-1\)).
- **Ik kan het voorschrift opstellen vanuit de nulpunten met de vorm a(x − x₁)(x − x₂).**  
  Bewijs: B1 opgave 4 (\(a=-1\)), B2 opgave 4 (\(a=1\), top \((1; -9)\)), de extra opgave (topvorm én nulpuntenvorm met \(a=-\frac{5}{4}\)).
