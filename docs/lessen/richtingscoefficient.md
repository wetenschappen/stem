# Richtingscoëfficiënt

Leerplandoel: LPD 22 · Richtingscoëfficiënt  
Geldt voor: 2e graad doorstroomfinaliteit · B+S'' (5 uur), leerplan II-WisS''-d (versie oktober 2024)  
Lesdata: `src/lessons/richtingscoefficient.js` · Route: `/stem/lessen/richtingscoefficient/`  
Bordtitel: *Hoe bepaal je de richtingscoëfficiënt van een eerstegraadsfunctie?* · Tijd: A 15 min · B 30 min · C 5 min

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen:** schrift (liefst ruitjes voor de grafiek), potlood, lat of geodriehoek.
- **Toolbox (optioneel):** **Desmos grafiekenrekenmachine** — `https://www.desmos.com/calculator`; instructie in de lesdata: “Voer f(x) = 2x + 1 en g(x) = 2x − 4 in en vergelijk de hellingen.”
- **Niet nodig:** rekenmachine, handboek, leerlingentoestellen.

## A1 · Voorkennis

**Vraag 1 (`toename-per-eenheid`)** · *Een tabel geeft x = 0 → y = 2 en x = 5 → y = 12. Hoeveel neemt y toe als x met 5 toeneemt? Hoeveel per eenheid x?*  
Figuur: `arithmetic`, uitdrukking `(12 - 2) / 5`.

Modelantwoord: y neemt toe met \(12-2=10\) als x met 5 toeneemt. Per eenheid x is dat \(10:5=2\). Dat is precies de richtingscoëfficiënt (het hellingsgetal) van de rechte.

**Vraag 2 (`functiewaarden`)** · *Voor f(x) = 3x − 5: bereken f(0), f(1) en f(2). Wat valt je op?*

Modelantwoord: \(f(0)=-5\), \(f(1)=-2\) en \(f(2)=1\). Bij elke stap van x naar x + 1 stijgt y met 3: dat is de richtingscoëfficiënt a = 3.

## A2 · Presentatie

De presentatie bestaat uit acht dia’s:

1. **De richtingscoëfficiënt** (titel): bij \(f(x)=ax+b\) bepaalt a hoe de rechte loopt.
2. **Evenwijdig?** (denkvraag): \(f(x)=2x+1\) en \(g(x)=2x-4\). Antwoord: ja, beide hebben a = 2; alleen b verschilt, dus snijden ze de y-as in verschillende punten.
3. **Wat is de richtingscoëfficiënt?** (definitie): \(f(x)=a\cdot x+b\); a geeft de verandering van y als x met 1 toeneemt; b is de functiewaarde bij x = 0. a > 0 stijgt, a < 0 daalt, a = 0 is constant (horizontale rechte), evenwijdige rechten hebben dezelfde a. Voorbeelden: \(f(x)=3x-2\) (a = 3, b = −2), \(g(x)=-x+5\) (a = −1, b = 5), \(h(x)=4\) (a = 0, b = 4).
4. **Vier manieren om a te bepalen** (stappen): uit het voorschrift, uit een tabel via Δy/Δx, uit twee punten via \((y_2-y_1)/(x_2-x_1)\), en uit de grafiek via Δy/Δx tussen twee roosterpunten.
5. **Uitgewerkt voorbeeld: twee punten** (stap per stap): A(2; 1) en B(5; 10).
   - \(a=\frac{y_B-y_A}{x_B-x_A}\);
   - \(\Delta y=10-1=9\) en \(\Delta x=5-2=3\);
   - \(a=\frac{9}{3}=3\);
   - \(1=3\cdot2+b\Rightarrow b=-5\), dus \(f(x)=3x-5\); controle \(f(5)=15-5=10\).
6. **Uitgewerkt voorbeeld: een tabel** (stap per stap): x = −1 → y = 7 en x = 0 → y = 4.
   - \(\Delta y=4-7=-3\);
   - \(\Delta x=0-(-1)=1\);
   - \(a=\frac{-3}{1}=-3\);
   - \(b=4\) omdat \(f(0)=4\), dus \(f(x)=-3x+4\); controle \(f(1)=-3+4=1\).
7. **Wat betekent de richtingscoëfficiënt?** (stappen): a = Δy/Δx; a = 2 betekent 2 omhoog per stap van 1 naar rechts; a = −1/2 betekent een halve eenheid omlaag; a = 0 is horizontaal; evenwijdige rechten hebben dezelfde a.
8. **Wat gebeurt er met y?** (denkvraag): bij \(f(x)=-3x+4\) en Δx = 1 is Δy = −3, dus y neemt met 3 af.

## B1 · Leerlab

Het lab is **Bereken de richtingscoëfficiënt** van het type `arithmetic` met vier opgaven. De leerling typt de exacte waarde.

### Opgave 1 (`twee-punten-1`) · uitdrukking `(9 - 3) / (4 - 1)`

- Opgave: rechte door A(1; 3) en B(4; 9); bereken \(a=\frac{9-3}{4-1}\).
- Verwachte invoer: `(9 - 3) / (4 - 1)` · exacte waarde `2`.
- Hint: vul (9 − 3)/(4 − 1) in. Uitleg: \(a=6/3=2\).
- Typische fout: `-2` (de y-verschillen omgekeerd noteren: (3 − 9)/(4 − 1)) of `1/2` (Δx/Δy verwisselen: 3/6).

### Opgave 2 (`twee-punten-2`) · uitdrukking `(1 - 5) / (4 - 0)`

- Opgave: rechte door A(0; 5) en B(4; 1); bereken a.
- Verwachte invoer: `(1 - 5) / (4 - 0)` · exacte waarde `-1`.
- Hint: Δy = 1 − 5 = −4 en Δx = 4 − 0 = 4. Uitleg: \(a=-4/4=-1\): de rechte daalt.
- Typische fout: `1` (het minteken weglaten) of `-4` (de deling door Δx vergeten).

### Opgave 3 (`tabel`) · uitdrukking `(-1 - 7) / (3 - (-1))`

- Opgave: x = −1 → y = 7 en x = 3 → y = −1; bereken \(a=(y_2-y_1)/(x_2-x_1)\).
- Verwachte invoer: `(-1 - 7) / (3 - (-1))` · exacte waarde `-2`.
- Hint: \(3-(-1)=4\). Uitleg: \(a=(-8)/4=-2\).
- Typische fout: `-4` (de dubbele min verkeerd uitrekenen: \(3-1=2\), dus −8/2 = −4) of `2` (het teken van a verliezen).

### Opgave 4 (`verandering`) · uitdrukking `-3 * 1`

- Opgave: bij \(f(x)=-3x+4\), hoeveel verandert y als x met 1 toeneemt?
- Verwachte invoer: `-3 * 1` · exacte waarde `-3`.
- Hint: de richtingscoëfficiënt is de verandering van y per eenheid toename van x. Uitleg: a = −3, dus bij Δx = 1 is Δy = −3: y neemt met 3 af.
- Typische fout: `3` (alleen de absolute waarde nemen en het dalen vergeten) of `1` (de functiewaarde \(f(1)=-3\cdot1+4=1\) berekenen in plaats van de verandering).

## B2 · Verplichte opdrachten

1. **a en b uit het voorschrift.**  
   - \(f(x)=4x-7\): \(a=4\), \(b=-7\).  
   - \(g(x)=-2x+3\): \(a=-2\), \(b=3\).  
   - \(h(x)=5\): \(a=0\), \(b=5\). De grafiek van h is horizontaal (constante functie).

2. **Uit een tabel.** x = −2, 0, 2, 4 met y = 9, 5, 1, −3.  
   \(a=\frac{5-9}{0-(-2)}=\frac{-4}{2}=-2\). Omdat \(f(0)=5\) is \(b=5\), dus \(f(x)=-2x+5\). Controle: \(f(4)=-2\cdot4+5=-3\) ✓. (Ook \(\frac{1-5}{2-0}=-2\) en \(\frac{-3-1}{4-2}=-2\).)

3. **Uit twee punten.** A(−1; −4) en B(3; 8).  
   \(a=\frac{8-(-4)}{3-(-1)}=\frac{12}{4}=3\). Vul A in: \(-4=3\cdot(-1)+b\), dus \(-4=-3+b\) en \(b=-1\). Het voorschrift is \(f(x)=3x-1\). Controle: \(f(3)=9-1=8\) ✓.

4. **Taxirit.** \(f(x)=2{,}5x+10\) met x in km en f(x) in euro.  
   - (a) De richtingscoëfficiënt is 2,5: elke kilometer meer kost 2,5 euro.  
   - (b) Bij \(\Delta x=4\) is \(\Delta y=2{,}5\cdot4=10\) euro. De prijs stijgt met 10 euro (van \(f(0)=10\) euro tot \(f(4)=20\) euro).

5. **Evenwijdige rechte door P(2; 5).**  
   Evenwijdig met \(y=-3x+7\) betekent dezelfde richtingscoëfficiënt: \(a=-3\). Vul P(2; 5) in: \(5=-3\cdot2+b\), dus \(5=-6+b\) en \(b=11\). Het voorschrift is \(y=-3x+11\). Controle: \(-3\cdot2+11=5\) ✓.

6. **Foutenanalyse.** Een leerling schrijft bij A(2; 5) en B(5; 11): \(\frac{5-11}{5-2}=-2\).  
   Wat gaat fout: in de teller is \(y_A-y_B\) gebruikt in plaats van \(y_B-y_A\). De volgorde in teller en noemer moet dezelfde zijn (van A naar B). Daardoor krijgt hij het verkeerde teken.  
   Verbetering: \(a=\frac{y_B-y_A}{x_B-x_A}=\frac{11-5}{5-2}=\frac{6}{3}=2\). De rechte stijgt, want a > 0.

## B2 · Sneller klaar?

**Welke tabel hoort bij een eerstegraadsfunctie?** Bereken de verschillen in y bij een toename van 1 in x.

- Tabel A: (0; 1), (1; 4), (2; 9), (3; 16). Verschillen: 4 − 1 = 3; 9 − 4 = 5; 16 − 9 = 7. Niet constant → geen eerstegraadsfunctie.
- Tabel B: (0; 2), (1; 5), (2; 8), (3; 11). Verschillen: 5 − 2 = 3; 8 − 5 = 3; 11 − 8 = 3. Constant → eerstegraadsfunctie met \(a=3\). Omdat \(f(0)=2\) is \(b=2\), dus \(f(x)=3x+2\).
- Tabel C: (0; 10), (1; 7), (2; 3), (3; 2). Verschillen: 7 − 10 = −3; 3 − 7 = −4; 2 − 3 = −1. Niet constant → geen eerstegraadsfunctie.

Besluit: alleen **tabel B** hoort bij een eerstegraadsfunctie: \(f(x)=3x+2\).

## C1 · Exitticket

Vraag: een rechte gaat door P(−2; 1) en Q(2; 9). Wat is de richtingscoëfficiënt?

**Juist antwoord: keuze 2 · `\(2\)`** (`answerIndex: 1`).  
Uitwerking: \(a=\frac{y_Q-y_P}{x_Q-x_P}=\frac{9-1}{2-(-2)}=\frac{8}{4}=2\).

Waarom de andere keuzes fout zijn:
- **Keuze 1 · −2:** de leerling trekt in de teller in de verkeerde volgorde af: \(\frac{1-9}{2-(-2)}=-\frac{8}{4}=-2\). Daardoor krijgt de stijgende rechte een negatief hellingsgetal.
- **Keuze 3 · \(\frac{1}{2}\):** de leerling verwisselt Δy en Δx: \(\frac{2-(-2)}{9-1}=\frac{4}{8}=\frac{1}{2}\).
- **Keuze 4 · 8:** de leerling berekent alleen \(\Delta y=9-1=8\) en vergeet te delen door \(\Delta x=2-(-2)=4\).

## C2 · Doelen

- **Ik kan de richtingscoëfficiënt bepalen uit een voorschrift, een tabel, twee punten of een grafiek.**  
  Bewijs: B1 opgave 1 (2), opgave 2 (−1), opgave 3 (−2), opgave 4 (−3); B2 opgave 1 (a uit voorschrift), opgave 2 (tabel), opgave 3 (twee punten) en opgave 5 (evenwijdig + punt); C1 (2).
- **Ik kan de richtingscoëfficiënt interpreteren als de verandering van y als x met 1 toeneemt.**  
  Bewijs: B1 opgave 4 (−3), B2 opgave 4 (2,5 euro per km; 10 euro voor 4 km), A1 vraag 2 en A2 dia *Wat betekent de richtingscoëfficiënt?*
- **Ik kan het verband uitleggen tussen de richtingscoëfficiënt en stijgen, dalen, constant zijn en evenwijdige rechten.**  
  Bewijs: B2 opgave 1 (h(x) = 5: a = 0, horizontaal), opgave 5 (evenwijdig: a = −3), A2 dia *Evenwijdig?* en de extra tabelopgave (constante verschillen).
