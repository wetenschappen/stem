# Tweedegraadsvergelijkingen oplossen

Leerplandoel: LPD 33 · Tweedegraadsvergelijkingen algebraïsch oplossen  
Geldt voor: 2e graad doorstroomfinaliteit · B+S'' (5 uur), leerplan II-WisS''-d (versie oktober 2024)  
Lesdata: `src/lessons/tweedegraadsvergelijkingen-oplossen.js` · Route: `/stem/lessen/tweedegraadsvergelijkingen-oplossen/`  
Bordtitel: *Hoe los je een tweedegraadsvergelijking algebraïsch op?* · Tijd: A 15 min · B 30 min · C 5 min

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen:** schrift, potlood, rekenmachine (voor vierkantswortels en controles).
- **Niet nodig:** handboek, leerlingentoestellen.
- **Toolbox:** de les heeft geen online tools.

## A1 · Voorkennis

**Vraag 1 (`negatief-kwadraat`)** · *Bereken (−4)² en −4². Leg uit waarom de uitkomsten verschillen.*  
Figuur: `arithmetic`, uitdrukking `(-4)^2`.

Modelantwoord: \((-4)^2=(-4)\cdot(-4)=16\), want de haakjes laten het minteken meetellen in het kwadraat. \(-4^2=-(4^2)=-16\), want de macht gaat vóór het minteken.

**Vraag 2 (`ontbinden`)** · *Ontbind in factoren: x² + 5x en x² − 9.*

Modelantwoord: \(x^2+5x=x(x+5)\) (gemeenschappelijke factor \(x\)) en \(x^2-9=(x-3)(x+3)\) (verschil van twee kwadraten).

## A2 · Presentatie

De presentatie bestaat uit acht dia’s:

1. **Tweedegraadsvergelijkingen oplossen** (titel): ontbinden in factoren en de discriminant.
2. **Mag je delen door x?** (denkvraag): bij \(x^2-5x=0\) mag je niet zomaar door x delen; je verliest dan de oplossing \(x=0\). Antwoord: \(x(x-5)=0\), dus \(x=0\) of \(x=5\).
3. **Wat is een tweedegraadsvergelijking?** (definitie): \(a\cdot x^2+b\cdot x+c=0\) met \(a\neq0\); alles naar één lid brengen; het aantal reële oplossingen hangt af van \(D=b^2-4ac\). Voorbeeld: \(x^2-5x+6=0\) met a = 1, b = −5, c = 6.
4. **Volgorde van technieken** (stappen): alles naar één lid; gemeenschappelijke factor afzonderen (bijv. \(x^2-7x=x(x-7)=0\)); merkwaardig product herkennen (\(x^2-9=(x-3)(x+3)\), \(x^2-6x+9=(x-3)^2\)); anders de discriminant gebruiken; altijd controleren.
5. **Uitgewerkt voorbeeld: de discriminant** (stap per stap), \(x^2+2x-3=0\):
   - \(a=1\), \(b=2\), \(c=-3\);
   - \(D=b^2-4ac=2^2-4\cdot1\cdot(-3)=4+12=16\);
   - \(x=\frac{-b\pm\sqrt{D}}{2a}=\frac{-2\pm\sqrt{16}}{2}\);
   - \(x_1=\frac{-2+4}{2}=1\) en \(x_2=\frac{-2-4}{2}=-3\); controle: \(1^2+2\cdot1-3=0\) en \((-3)^2+2\cdot(-3)-3=0\).
6. **Uitgewerkt voorbeeld: ontbinden in factoren** (stap per stap):
   - \(x^2-7x=0\);
   - \(x(x-7)=0\);
   - \(x=0\) of \(x=7\);
   - \(x^2-9=(x-3)(x+3)=0\), dus \(x=3\) of \(x=-3\).
7. **De drie gevallen van de discriminant** (stappen):
   - \(D>0\): twee verschillende reële oplossingen, bijv. \(x^2-4=0\) → \(x=2\) of \(x=-2\) (D = 16);
   - \(D=0\): precies één reële oplossing, bijv. \(x^2-6x+9=(x-3)^2=0\) → \(x=3\);
   - \(D<0\): geen reële oplossing, bijv. \(x^2+1=0\) → \(D=-4<0\);
   - in een context kan één oplossing wegvallen (lengte of aantal kan niet negatief zijn).
8. **Context: oppervlakte** (denkvraag): rechthoek met oppervlakte 40 m² en lengte 3 m groter dan breedte: \(x(x+3)=40\) → \(x^2+3x-40=0\) → \(D=169\) → \(x=5\) of \(x=-8\). Breedte 5 m, lengte 8 m.

## B1 · Leerlab

Het lab is **Los de vergelijkingen op** van het type `arithmetic` met vier opgaven. De leerling typt exacte waarden; breuken als `1/2`.

### Opgave 1 (`discriminant-1`) · uitdrukking `(-5)^2 - 4*1*6` · \(x^2-5x+6=0\)

- Stap 1: bereken D. Verwachte invoer: `(-5)^2 - 4*1*6` · exacte waarde `1`. Hint: a = 1, b = −5, c = 6. Uitleg: \(D=25-24=1\).
- Stap 2: grootste oplossing. Verwachte invoer: `(5 + sqrt(1)) / 2` · exacte waarde `3`. Hint: −b = 5, √D = 1, 2a = 2. Uitleg: \(x=(5+1)/2=3\).
- Stap 3: kleinste oplossing. Verwachte invoer: `(5 - sqrt(1)) / 2` · exacte waarde `2`. Uitleg: \(x=(5-1)/2=2\); controle \(2^2-5\cdot2+6=0\).
- Typische fout: `49` (in plaats van `1`: 25 + 24 in plaats van 25 − 24) of de oplossingen `6` en `4` (de noemer 2a vergeten). Let ook op dat \(b=-5\), dus \((-5)^2=25\), niet −25.

### Opgave 2 (`discriminant-2`) · uitdrukking `3^2 - 4*2*(-2)` · \(2x^2+3x-2=0\)

- Stap 1: bereken D. Verwachte invoer: `3^2 - 4*2*(-2)` · exacte waarde `25`. Hint: −4·2·(−2) = +16. Uitleg: \(D=9+16=25\).
- Stap 2: grootste oplossing. Verwachte invoer: `(-3 + sqrt(25)) / 4` · exacte waarde `1/2`. Uitleg: \(x=(-3+5)/4=2/4=1/2\).
- Stap 3: kleinste oplossing. Verwachte invoer: `(-3 - sqrt(25)) / 4` · exacte waarde `-2`. Uitleg: \(x=(-3-5)/4=-8/4=-2\).
- Typische fout: `-7` (het teken van c = −2 vergeten: \(9-16=-7\)) of `2` (het minteken van −b vergeten en \((3+5)/4=2\) berekenen).

### Opgave 3 (`factor-afzonderen`) · uitdrukking `7` · \(x^2-7x=0\)

- Stap 1: los op door x af te zonderen; geef de grootste oplossing. Verwachte invoer: `7` · exacte waarde `7`. Hint: \(x(x-7)=0\). Uitleg: oplossingen 0 en 7; de grootste is 7.
- Stap 2: controleer via de discriminant: bereken \(D=(-7)^2-4\cdot1\cdot0\). Verwachte invoer: `(-7)^2 - 4*1*0` · exacte waarde `49`.
- Stap 3: bereken de grootste oplossing met \((-b+\sqrt{D})/(2a)\). Verwachte invoer: `(7 + sqrt(49)) / 2` · exacte waarde `7`. Uitleg: \((7+7)/2=7\); de andere oplossing is \((7-7)/2=0\).
- Typische fout: `0` als grootste oplossing geven (alleen de factor \(x=0\) zien) of `3,5` (de noemer 2a vergeten of √49 niet gebruikt). Delen door x is fout omdat je dan de oplossing \(x=0\) verliest.

### Opgave 4 (`geen-rele-oplossing`) · uitdrukking `1^2 - 4*1*2` · \(x^2+x+2=0\)

- Stap 1: bereken D. Verwachte invoer: `1^2 - 4*1*2` · exacte waarde `-7`. Hint: a = 1, b = 1, c = 2. Uitleg: \(D=1-8=-7<0\): geen reële oplossing.
- Typische fout: `9` (1 + 8 in plaats van 1 − 8) en dan toch oplossingen zoeken. Bij \(D<0\) bestaat \(\sqrt{D}\) niet in de reële getallen.

## B2 · Verplichte opdrachten

1. **\(3x^2-12x=0\) (gemeenschappelijke factor).**  
   \(3x(x-4)=0\), dus \(x=0\) of \(x-4=0\). Oplossingen: \(x=0\) of \(x=4\).

2. **\(x^2-25=0\) (merkwaardig product).**  
   \((x-5)(x+5)=0\), dus \(x=5\) of \(x=-5\). Controle: \(5^2=25\) en \((-5)^2=25\).

3. **\(x^2+6x+9=0\).**  
   \((x+3)^2=0\), dus \(x+3=0\) en \(x=-3\). Er is één oplossing (dubbele wortel): \(D=6^2-4\cdot1\cdot9=0\).

4. **\(x^2+4x-21=0\) (discriminant).**  
   \(a=1\), \(b=4\), \(c=-21\). \(D=4^2-4\cdot1\cdot(-21)=16+84=100\).  
   \(x=\frac{-4\pm\sqrt{100}}{2}=\frac{-4\pm10}{2}\), dus \(x_1=\frac{-4+10}{2}=3\) en \(x_2=\frac{-4-10}{2}=-7\).  
   Controle: \(3^2+4\cdot3-21=9+12-21=0\) en \((-7)^2+4\cdot(-7)-21=49-28-21=0\).

5. **Context: rechthoek met oppervlakte 24 m², lengte 2 m langer dan breedte.**  
   - (a) Met \(x\) = breedte is de lengte \(x+2\), dus \(x(x+2)=24\), of \(x^2+2x-24=0\).  
   - (b) \(D=2^2-4\cdot1\cdot(-24)=4+96=100\), dus \(x=\frac{-2\pm10}{2}\). Dat geeft \(x=4\) of \(x=-6\).  
   - (c) De breedte is een lengte en kan niet negatief zijn: \(x=-6\) valt weg. Dus breedte = 4 m en lengte = 6 m. Controle: \(4\cdot6=24\) m².

6. **Foutenanalyse.** De leerling schrijft bij \(x^2+3x-10=0\): \(D=3^2-4\cdot1\cdot10=9-40=-31\), dus geen oplossingen.  
   Wat gaat fout: \(c=-10\), niet 10. Daardoor is \(-4ac=-4\cdot1\cdot(-10)=+40\) en niet −40.  
   Verbetering: \(D=9+40=49\), dus \(x=\frac{-3\pm7}{2}\): \(x=2\) of \(x=-5\). Controle: \(2^2+3\cdot2-10=4+6-10=0\) en \((-5)^2+3\cdot(-5)-10=25-15-10=0\).

## B2 · Sneller klaar?

**Rechthoekige tuin met omtrek 34 m en oppervlakte 60 m².**

Uitwerking:
- De omtrek is 34 m, dus \(2(x+\text{lengte})=34\), waaruit lengte + breedte = 17 en lengte = \(17-x\).
- De oppervlakte is 60 m²: \(x(17-x)=60\).
- Uitwerken: \(17x-x^2=60\), dus \(x^2-17x+60=0\).
- \(D=(-17)^2-4\cdot1\cdot60=289-240=49\).
- \(x=\frac{17\pm\sqrt{49}}{2}=\frac{17\pm7}{2}\), dus \(x=12\) of \(x=5\).
- Bij \(x=5\) is de andere zijde \(17-5=12\); bij \(x=12\) is de andere zijde \(5\). De tuin is **12 m bij 5 m**. Controle: omtrek \(2(12+5)=34\) m en oppervlakte \(12\cdot5=60\) m².

## C1 · Exitticket

Vraag: los op in \(\mathbb{R}\): \(x^2-x-12=0\). Welke oplossingen heeft de vergelijking?

**Juist antwoord: keuze 1 · `\(x = 4 \text{ of } x = -3\)`** (`answerIndex: 0`).  
Uitwerking: \(a=1\), \(b=-1\), \(c=-12\).  
\(D=(-1)^2-4\cdot1\cdot(-12)=1+48=49\).  
\(x=\frac{-(-1)\pm\sqrt{49}}{2}=\frac{1\pm7}{2}\), dus \(x=4\) of \(x=-3\).  
Controle: \(4^2-4-12=0\) en \((-3)^2-(-3)-12=9+3-12=0\). Ook \((x-4)(x+3)=x^2-x-12\).

Waarom de andere keuzes fout zijn:
- **Keuze 2 · \(x = -4\) of \(x = 3\):** dat zijn de oplossingen van \(x^2+x-12=0\). De leerling heeft een tekenfout gemaakt in b (of de oplossingen van tekens verwisseld): \((−4)+3=−1\) klopt wel voor de som, maar \((−4)\cdot3=−12\) en dan hoort het voorschrift \(x^2+x-12=0\).
- **Keuze 3 · \(x = 12\) of \(x = -1\):** de leerling kijkt alleen naar het product \(c=-12\) (\(12\cdot(-1)=-12\)) en controleert niet de som. Voor \(x^2-x-12\) is de som van de oplossingen 1, en \(12+(-1)=11\neq1\).
- **Keuze 4 · geen reële oplossing:** de leerling maakt een tekenfout in de discriminant, bijvoorbeeld \(D=(-1)^2-4\cdot1\cdot12=1-48=-47<0\) (c als +12 genomen). De echte \(D=49>0\), dus er zijn twee verschillende reële oplossingen.

## C2 · Doelen

- **Ik kan een tweedegraadsvergelijking oplossen door een gemeenschappelijke factor af te zonderen en door een merkwaardig product te herkennen.**  
  Bewijs: B1 opgave 3 (\(x^2-7x=0\) geeft 0 en 7, grootste 7), B2 opgave 1 (\(3x^2-12x=0\): 0 en 4), opgave 2 (\(x^2-25=0\): 5 en −5) en opgave 3 (\((x+3)^2=0\): −3).
- **Ik kan de discriminant berekenen en de oplossingen vinden met x = (−b ± √D)/(2a).**  
  Bewijs: B1 opgave 1 (D = 1; 3 en 2), opgave 2 (D = 25; 1/2 en −2), opgave 3 (D = 49; 7 en 0); B2 opgave 4 (D = 100; 3 en −7); C1 (D = 49; 4 en −3).
- **Ik kan het aantal oplossingen interpreteren met het teken van D en oplossingen in een context controleren.**  
  Bewijs: B1 opgave 4 (D = −7 < 0: geen reële oplossing), B2 opgave 3 (D = 0: één oplossing), opgave 5 (context: −6 valt weg, breedte 4 m en lengte 6 m), opgave 6 (foutenanalyse met tekenfout in D), extra opgave (tuin 12 m bij 5 m).
