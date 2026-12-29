# Afstand en hoek tussen rechten

Leerplandoel: LPD B5 · Afstand tot een rechte en hoek tussen rechten  
Geldt voor: 2e graad doorstroomfinaliteit · B+S'' (5 uur) · differentieel doel, leerplan II-WisS''-d (versie oktober 2024)  
Lesdata: `src/lessons/afstand-en-hoek-tussen-rechten.js` · Route: `/stem/lessen/afstand-en-hoek-tussen-rechten/`  
Bordtitel: *Hoe bereken je de afstand van een punt tot een rechte en de hoek tussen twee rechten?* · Tijd: A 15 min · B 30 min · C 5 min

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen:** schrift, potlood, lat of geodriehoek, rekenmachine met graadstand (voor tan⁻¹ in B2 en in het lab is alleen de exacte tangens gevraagd).
- **Toolbox (optioneel):** **GeoGebra rekenmachine** — `https://www.geogebra.org/scientific`; instructie in de lesdata: “Zet de rekenmachine op graden (°) om tan⁻¹ te berekenen.”
- **Niet nodig:** handboek, leerlingentoestellen.

## A1 · Voorkennis

**Vraag 1 (`absolute-waarde`)** · *Bereken |2 · (−3) + 4|. Leg uit waarom een afstand nooit negatief kan zijn.*  
Figuur: `arithmetic`, uitdrukking `abs(2 * (-3) + 4)`.

Modelantwoord: \(|2\cdot(-3)+4|=|-6+4|=|-2|=2\). Een afstand is een lengte, dus altijd positief of 0; de absolute waarde laat het teken verdwijnen.

**Vraag 2 (`loodrecht`)** · *Wat is de richtingscoëfficiënt van y = 3x − 2? Welke richtingscoëfficiënt heeft een rechte die loodrecht op deze rechte staat? Leg uit.*

Modelantwoord: de richtingscoëfficiënt is \(3\). Loodrechte rechten hebben een product van \(-1\): \(3\cdot m_2=-1\), dus \(m_2=-\frac{1}{3}\).

## A2 · Presentatie

De presentatie bestaat uit acht dia’s:

1. **Afstand en hoek tussen rechten** (titel): de afstandsformule van een punt tot een rechte en de hoek tussen twee rechten.
2. **Welke hoek is groter?** (denkvraag): \(r: y=x\), \(s: y=x+1\), \(t: y=2x\). Antwoord: tussen r en s is de hoek 0° (evenwijdig, dezelfde m); tussen r en t is \(\tan\theta=\frac{|1-2|}{1+1\cdot2}=\frac{1}{3}\), dus θ ≈ 18,4°.
3. **De afstandsformule** (definitie): \(d(P,r)=\frac{|a x_0+b y_0+c|}{\sqrt{a^2+b^2}}\) voor \(P(x_0;y_0)\) en \(ax+by+c=0\). Voorwaarden: eerst de vorm \(ax+by+c=0\), absolute waarde maakt d positief, noemer is de lengte van de normaalvector \((a;b)\), en \(d=0\) als P op r ligt. Voorbeeld P(1; 2) en 3x + 4y − 5 = 0: \(\frac{|3+8-5|}{\sqrt{9+16}}=\frac{6}{5}=1{,}2\).
4. **Uitgewerkt voorbeeld: afstand van een punt tot een rechte** (stap per stap):
   - \(a=3\), \(b=4\), \(c=-5\) uit \(3x+4y-5=0\), met P(1; 2);
   - \(d=\frac{|3\cdot1+4\cdot2-5|}{\sqrt{3^2+4^2}}\);
   - \(d=\frac{|3+8-5|}{\sqrt{9+16}}=\frac{|6|}{5}\);
   - \(d=\frac{6}{5}=1{,}2\).
5. **De hoek tussen twee rechten** (definitie): \(\tan\theta=\left|\frac{m_1-m_2}{1+m_1m_2}\right|\). Geldt voor rechten met een richtingscoëfficiënt; de absolute waarde geeft de scherpe hoek tussen 0° en 90°; bij \(1+m_1m_2=0\) is θ = 90°; bij evenwijdige rechten is \(m_1=m_2\) en θ = 0°. Voorbeeld: \(m_1=1\), \(m_2=3\) geeft \(\tan\theta=\frac{2}{4}=\frac{1}{2}\), θ ≈ 26,6°.
6. **Uitgewerkt voorbeeld: hoek tussen twee rechten** (stap per stap): rechten \(y=2x+1\) en \(y=3x-4\).
   - \(m_1=2\), \(m_2=3\);
   - \(\tan\theta=\left|\frac{2-3}{1+2\cdot3}\right|\);
   - \(\tan\theta=\frac{1}{7}\);
   - \(\theta\approx 8{,}13^\circ\) (tan⁻¹(1/7) met de rekenmachine in graden).
7. **Evenwijdig en loodrecht** (stappen): evenwijdig als \(m_1=m_2\) (θ = 0°); loodrecht als \(m_1\cdot m_2=-1\) (dan is \(1+m_1m_2=0\) en θ = 90°); voorbeeld \(y=2x+1\) en \(y=-\frac{1}{2}x+3\): \(2\cdot(-\frac{1}{2})=-1\); een horizontale rechte \(y=3\) heeft \(m=0\), een verticale rechte \(x=3\) heeft geen richtingscoëfficiënt.
8. **Let op bij het invullen** (stappen): breng \(ax+by+c=0\) eerst in die vorm; laat de absolute strepen niet weg; de noemer is \(\sqrt{a^2+b^2}\); bij de hoek staat \(m_1\cdot m_2\) onder \(1+m_1m_2\).

## B1 · Leerlab

Het lab is **Bereken afstanden en hoeken** van het type `arithmetic` met vier opgaven. De leerling typt de exacte waarde.

### Opgave 1 (`afstand-punt-rechte`) · uitdrukking `abs(3*2 + 4*3 - 5) / sqrt(3^2 + 4^2)`

- Stap 1: bereken de teller \(|3\cdot2+4\cdot3-5|\). Verwachte invoer: `abs(3*2 + 4*3 - 5)` · exacte waarde `13`. Hint: vul x = 2 en y = 3 in. Uitleg: \(6+12-5=13\), \(|13|=13\).
- Stap 2: bereken de afstand. Verwachte invoer: `abs(3*2 + 4*3 - 5) / sqrt(3^2 + 4^2)` · exacte waarde `13/5` (= 2,6). Hint: de noemer is \(\sqrt{3^2+4^2}=\sqrt{25}=5\). Uitleg: \(d=13/5=2{,}6\).
- Typische fout: `13/25` (vierkantswortel in de noemer vergeten) of `13/7` (noemer \(\sqrt{3+4}=\sqrt{7}\) gebruikt in plaats van \(\sqrt{3^2+4^2}\)).

### Opgave 2 (`afstand-oorsprong`) · uitdrukking `abs(6*0 + 8*0 - 10) / sqrt(6^2 + 8^2)`

- Opgave: afstand van O(0; 0) tot 6x + 8y − 10 = 0.
- Verwachte invoer: `abs(6*0 + 8*0 - 10) / sqrt(6^2 + 8^2)` · exacte waarde `1`.
- Hint: vul x = 0 en y = 0 in; de teller is \(|−10|=10\). Uitleg: \(d=\frac{10}{\sqrt{36+64}}=\frac{10}{10}=1\).
- Typische fout: `0` (denken dat de oorsprong altijd afstand 0 heeft) of `−1` (de absolute waarde weglaten). De oorsprong ligt niet op deze rechte: \(6\cdot0+8\cdot0-10=-10\neq0\).

### Opgave 3 (`hoek-tussen-rechten`) · uitdrukking `abs(2 - 1) / (1 + 2 * 1)`

- Opgave: rechten \(y=x+1\) en \(y=2x\) met \(m_1=1\) en \(m_2=2\); bereken \(\tan\theta=\frac{|m_1-m_2|}{1+m_1m_2}\).
- Verwachte invoer: `abs(2 - 1) / (1 + 2 * 1)` · exacte waarde `1/3`.
- Hint: vul \(|1-2|/(1+1\cdot2)\) in. Uitleg: \(\tan\theta=1/3\), dus θ ≈ 18,4°. Typ de exacte waarde `1/3`, niet `0,33`.
- Typische fout: `3` (teller en noemer verwisselen: (1+2)/|2−1|) of `1/2` (de `1` in de noemer vergeten en \(1/(2\cdot1)\) berekenen).

### Opgave 4 (`loodrecht`) · uitdrukking `-2 * (1/2)`

- Opgave: rechten \(y=-2x+1\) en \(y=\frac{1}{2}x+3\); controleer de loodrechte stand door \(m_1\cdot m_2\) te berekenen.
- Verwachte invoer: `-2 * (1/2)` · exacte waarde `-1`.
- Hint en uitleg: \((-2)\cdot\frac{1}{2}=-1\); het product is −1, dus de rechten staan loodrecht.
- Typische fout: `1` (het minteken vergeten) of `-2` (alleen \(m_1\) ingevuld).

## B2 · Verplichte opdrachten

1. **Afstand van P(4; −1) tot 3x − 4y + 5 = 0.**  
   \(d=\frac{|3\cdot4-4\cdot(-1)+5|}{\sqrt{3^2+(-4)^2}}=\frac{|12+4+5|}{\sqrt{9+16}}=\frac{21}{5}=4{,}2\).

2. **Afstand van A(5; 0) tot 2x + 3y − 6 = 0.**  
   \(d=\frac{|2\cdot5+3\cdot0-6|}{\sqrt{2^2+3^2}}=\frac{|10-6|}{\sqrt{13}}=\frac{4}{\sqrt{13}}=\frac{4\sqrt{13}}{13}\approx 1{,}11\).

3. **Afstand van B(−1; 4) tot y = 2.**  
   Schrijf \(y-2=0\): \(a=0\), \(b=1\), \(c=-2\).  
   \(d=\frac{|0\cdot(-1)+1\cdot4-2|}{\sqrt{0^2+1^2}}=\frac{|2|}{1}=2\).  
   Het verticale verschil is \(|4-2|=2\): bij een horizontale rechte is de loodrechte afstand precies het verschil in y-coördinaten.

4. **Hoek tussen y = 2x en y = (1/3)x.**  
   \(m_1=2\), \(m_2=\frac{1}{3}\).  
   \(\tan\theta=\left|\frac{2-\frac{1}{3}}{1+2\cdot\frac{1}{3}}\right|=\frac{\frac{5}{3}}{\frac{5}{3}}=1\).  
   Dus \(\theta=45^\circ\).

5. **Robotarm en sensor.** Afstand van S(2; 5) tot 4x + 3y − 12 = 0.  
   \(d=\frac{|4\cdot2+3\cdot5-12|}{\sqrt{4^2+3^2}}=\frac{|8+15-12|}{\sqrt{16+9}}=\frac{11}{5}=2{,}2\). De afstand is 2,2 eenheden.

6. **Foutenanalyse.** De leerling schrijft \(\frac{3\cdot1+4\cdot(-1)-3}{\sqrt{3^2+4^2}}=-\frac{4}{5}=-0{,}8\).  
   Wat gaat fout: de absolute waarde in de teller is weggelaten. \(3-4-3=-4\), en een afstand kan niet negatief zijn.  
   Verbetering: \(d=\frac{|3-4-3|}{\sqrt{9+16}}=\frac{|-4|}{5}=\frac{4}{5}=0{,}8\).

## B2 · Sneller klaar?

**Hoek tussen y = 2x + 3 en y = −x + 1; loodrechte stand controleren.**

Uitwerking:
- \(m_1=2\) en \(m_2=-1\).
- \(\tan\theta=\left|\frac{2-(-1)}{1+2\cdot(-1)}\right|=\left|\frac{3}{-1}\right|=3\).
- \(\theta=\tan^{-1}(3)\approx 71{,}6^\circ\) (71,57°).
- Loodrechte stand met \(y=-\frac{1}{2}x+5\): \(2\cdot\left(-\frac{1}{2}\right)=-1\). Het product is −1, dus de rechten \(y=2x+3\) en \(y=-\frac{1}{2}x+5\) staan loodrecht.

## C1 · Exitticket

Vraag: bereken de afstand van het punt P(1; 4) tot de rechte 4x − 3y + 5 = 0.

**Juist antwoord: keuze 3 · `\(\frac{3}{5}\)`** (`answerIndex: 2`).  
Uitwerking: \(d=\frac{|4\cdot1-3\cdot4+5|}{\sqrt{4^2+(-3)^2}}=\frac{|4-12+5|}{\sqrt{16+9}}=\frac{|-3|}{5}=\frac{3}{5}=0{,}6\).

Waarom de andere keuzes fout zijn:
- **Keuze 1 · \(-\frac{3}{5}\):** de leerling laat de absolute waarde weg: \(\frac{4-12+5}{5}=-\frac{3}{5}\). Een afstand is altijd positief of 0.
- **Keuze 2 · \(\frac{3}{\sqrt{7}}\):** de leerling rekent de noemer als \(\sqrt{a+b}=\sqrt{4+3}=\sqrt{7}\) in plaats van \(\sqrt{a^2+b^2}=\sqrt{16+9}=5\).
- **Keuze 4 · \(\frac{3}{25}\):** de leerling vergeet de vierkantswortel in de noemer: \(\frac{3}{4^2+(-3)^2}=\frac{3}{25}\) in plaats van \(\frac{3}{5}\).

## C2 · Doelen

- **Ik kan de afstand van een punt tot een rechte berekenen met de afstandsformule.**  
  Bewijs: B1 opgave 1 (13/5) en opgave 2 (1), B2 opgave 1 (4,2), opgave 2 (4/√13), opgave 3 (2), opgave 5 (2,2) en opgave 6 (foutenanalyse), C1 (3/5).
- **Ik kan de hoek tussen twee snijdende rechten berekenen met hun richtingscoëfficiënten.**  
  Bewijs: B1 opgave 3 (tan θ = 1/3), B2 opgave 4 (45°) en de extra opgave (3 → 71,6°).
- **Ik kan de loodrechte stand van twee rechten controleren met het product van hun richtingscoëfficiënten.**  
  Bewijs: B1 opgave 4 (\((-2)\cdot\frac{1}{2}=-1\)), A1 vraag 2 (\(3\cdot(-\frac{1}{3})=-1\)), extra opgave (\(2\cdot(-\frac{1}{2})=-1\)), A2 dia *Evenwijdig en loodrecht*.
