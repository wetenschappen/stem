# Sinusregel en cosinusregel

Leerplandoel: LPD 17 · Sinusregel en cosinusregel  
Geldt voor: 2e graad doorstroomfinaliteit · B+S'' (5 uur), leerplan II-WisS''-d (versie oktober 2024)  
Lesdata: `src/lessons/sinusregel-en-cosinusregel.js` · Route: `/stem/lessen/sinusregel-en-cosinusregel/`  
Bordtitel: *Hoe bereken je zijden en hoeken in een willekeurige driehoek?* · Tijd: A 15 min · B 30 min · C 5 min

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen:** schrift, potlood, lat of geodriehoek, rekenmachine (vooral voor sinus-, cosinus- en tangenswaarden en voor de hoeken in graden in B2).
- **Toolbox (optioneel):** **GeoGebra rekenmachine** — `https://www.geogebra.org/scientific`; instructie in de lesdata: “Zet de rekenmachine op graden (°). In het lab typ je exacte waarden zoals 1/2.”
- **Niet nodig:** handboek, leerlingentoestellen.

## A1 · Voorkennis

**Vraag 1 (`pythagoras`)** · *Bereken de schuine zijde van een rechthoekige driehoek met rechthoekszijden 5 cm en 12 cm.*  
Figuur: `arithmetic`, uitdrukking `sqrt(5^2 + 12^2)`.

Modelantwoord: \(5^2+12^2=25+144=169\) en \(\sqrt{169}=13\), dus de schuine zijde is 13 cm.

**Vraag 2 (`bijzondere-hoeken`)** · *Wat is de exacte waarde van sin 30°? En van sin 150°? En van cos 60°?*

Modelantwoord: \(\sin 30^\circ=\frac{1}{2}\), \(\sin 150^\circ=\frac{1}{2}\) en \(\cos 60^\circ=\frac{1}{2}\). Merk op dat \(\sin 30^\circ=\sin 150^\circ\): twee verschillende hoeken hebben dezelfde sinus.

## A2 · Presentatie

De presentatie bestaat uit negen dia’s:

1. **Sinusregel en cosinusregel** (titel): zijden en hoeken berekenen in elke driehoek, ook zonder rechte hoek.
2. **Wanneer valt de derde term weg?** (denkvraag): \(b=5\), \(c=5\), \(\alpha=60^\circ\). Antwoord: \(a^2=5^2+5^2-2\cdot5\cdot5\cdot\frac{1}{2}=25+25-25=25\), dus \(a=5\): de driehoek is gelijkzijdig en alle hoeken zijn 60°.
3. **De cosinusregel** (definitie): \(a^2=b^2+c^2-2bc\cos\alpha\). α is de ingesloten hoek tussen b en c, tegenover a. Bij 90° is \(\cos\alpha=0\) en valt de laatste term weg (Pythagoras). Bij een scherpe hoek is \(\cos\alpha>0\) (je trekt af), bij een stompe hoek is \(\cos\alpha<0\) (aftrekken van een negatief getal wordt optellen). Voorbeeld: α = 60°, cos 60° = 1/2.
4. **De sinusregel** (definitie): \(\frac{a}{\sin\alpha}=\frac{b}{\sin\beta}=\frac{c}{\sin\gamma}\). Gebruik ze bij twee hoeken en een zijde, of bij één hoek met haar overstaande zijde plus nog een gegeven. Bij SSA zijn er mogelijk twee driehoeken, want \(\sin\beta=\sin(180^\circ-\beta)\). Voorbeeld: sin 30° = sin 150° = 1/2.
5. **Uitgewerkt voorbeeld met de cosinusregel** (stap per stap): \(b=6\), \(c=10\), \(\alpha=60^\circ\).
   - \(a^2=b^2+c^2-2bc\cos\alpha\)
   - \(a^2=6^2+10^2-2\cdot6\cdot10\cdot\cos 60^\circ\)
   - \(a^2=36+100-120\cdot\frac{1}{2}=136-60=76\)
   - \(a=\sqrt{76}\approx 8{,}72\) cm
6. **Uitgewerkt voorbeeld met de sinusregel** (stap per stap): \(\alpha=30^\circ\), \(\beta=60^\circ\), \(a=8\).
   - \(\frac{a}{\sin\alpha}=\frac{b}{\sin\beta}\)
   - \(\frac{8}{\sin 30^\circ}=\frac{b}{\sin 60^\circ}\)
   - \(b=\frac{8\cdot\sin 60^\circ}{\sin 30^\circ}=\frac{8\cdot\frac{\sqrt{3}}{2}}{\frac{1}{2}}\)
   - \(b=8\sqrt{3}\approx 13{,}86\) cm
7. **Welke regel kies je?** (stappen):
   - twee zijden en de ingesloten hoek → cosinusregel voor de derde zijde;
   - drie zijden → cosinusregel omgekeerd: \(\cos\alpha=\frac{b^2+c^2-a^2}{2bc}\);
   - twee hoeken en een zijde → sinusregel;
   - een hoek met haar overstaande zijde + nog een gegeven → sinusregel;
   - bij drie zijden of twee zijden met ingesloten hoek is er geen dubbelzinnigheid.
8. **Dubbelzinnig bij de sinusregel (SSA)** (stappen): \(\sin\beta=b\sin\alpha/a\). Omdat \(\sin\beta=\sin(180^\circ-\beta)\), zijn er soms twee hoeken. Voorbeeld: α = 30°, a = 6, b = 10 geeft \(\sin\beta=\frac{10\cdot0{,}5}{6}=\frac{5}{6}\), dus β ≈ 56,4° of β ≈ 123,6°. Beide sommen blijven onder 180°.
9. **Controle bij 90°** (denkvraag): \(b=8\), \(c=15\). Antwoord: \(a^2=8^2+15^2-2\cdot8\cdot15\cdot\cos 90^\circ=64+225-0=289\), dus \(a=17\).

## B1 · Leerlab

Het lab is **Bereken met de sinus- en cosinusregel** van het type `arithmetic` met vier opgaven. De leerling typt exacte waarden (breuken), geen afgeronde decimalen. De controle vergelijkt de exacte waarde.

### Opgave 1 (`cosinusregel-a2`) · uitdrukking `5^2 + 8^2 - 2 * 5 * 8 * 1/2`

- Stap 1: \(b=5\), \(c=8\), \(\alpha=60^\circ\); bereken \(a^2\). Verwachte invoer: `5^2 + 8^2 - 2 * 5 * 8 * 1/2` · exacte waarde `49`. Hint: vul de cosinusregel in. Uitleg: \(a^2=25+64-40=49\).
- Stap 2: bereken nu a. Verwachte invoer: `sqrt(49)` · exacte waarde `7`. Hint: \(a=\sqrt{a^2}\), a is positief. Uitleg: \(a=\sqrt{49}=7\) cm.
- Typische fout: `89` (de term \(2bc\cos\alpha\) vergeten en dus Pythagoras gebruikt), `129` (het teken plus gebruikt: 25 + 64 + 40), of bij stap 2 `49` (de vierkantswortel vergeten).

### Opgave 2 (`cosinusregel-90`) · uitdrukking `3^2 + 4^2 - 2 * 3 * 4 * 0`

- Stap 1: \(a=3\), \(b=4\), \(\gamma=90^\circ\); bereken \(c^2\). Verwachte invoer: `3^2 + 4^2 - 2 * 3 * 4 * 0` · exacte waarde `25`. Hint: bij 90° valt de laatste term weg. Uitleg: \(c^2=9+16-0=25\).
- Stap 2: bereken nu c. Verwachte invoer: `sqrt(3^2 + 4^2 - 2 * 3 * 4 * 0)` · exacte waarde `5`. Uitleg: \(c=5\) cm, precies de stelling van Pythagoras.
- Typische fout: \(\cos 90^\circ=1\) invullen in plaats van 0: dan wordt \(c^2=9+16-24=1\), wat fout is. \(\cos 90^\circ=0\), dus de derde term verdwijnt.

### Opgave 3 (`sinusregel-30-90`) · uitdrukking `5 * 1 / (1/2)`

- Opgave: \(\alpha=30^\circ\), \(\beta=90^\circ\), \(a=5\); bereken b.
- Verwachte invoer: `5 * 1 / (1/2)` · exacte waarde `10` (10 cm).
- Hint: \(b=\frac{a\cdot\sin\beta}{\sin\alpha}\). Uitleg: \(b=5\cdot1/(\frac{1}{2})=10\) cm.
- Typische fout: `2,5` (de sinussen verwisselen en \(5\cdot\frac{1}{2}/1=2{,}5\) berekenen) of `5` (denken dat de sinusregel bij 90° niets verandert).

### Opgave 4 (`sinusregel-30-150`) · uitdrukking `6 * (1/2) / (1/2)`

- Opgave: \(\alpha=30^\circ\), \(\beta=150^\circ\), \(a=6\); bereken b.
- Verwachte invoer: `6 * (1/2) / (1/2)` · exacte waarde `6` (6 cm).
- Hint: \(\sin 150^\circ=\sin 30^\circ=\frac{1}{2}\). Uitleg: \(b=6\cdot\frac{1/2}{1/2}=6\) cm.
- Typische fout: `12` (sin 150° verwarren met 1) of `1,5` (de sinussen vermenigvuldigen in plaats van te delen: \(6\cdot\frac{1}{2}\cdot\frac{1}{2}\)).

## B2 · Verplichte opdrachten

1. **\(b=4\), \(c=7\), \(\alpha=60^\circ\).**  
   \(a^2=4^2+7^2-2\cdot4\cdot7\cdot\cos 60^\circ=16+49-56\cdot\frac{1}{2}=65-28=37\), dus \(a=\sqrt{37}\approx 6{,}08\).

2. **\(b=6\), \(c=8\).**  
   - (a) \(\alpha=90^\circ\): \(a^2=6^2+8^2-2\cdot6\cdot8\cdot0=36+64=100\), dus \(a=10\).  
   - (b) \(\alpha=60^\circ\): \(a^2=36+64-2\cdot6\cdot8\cdot\frac{1}{2}=100-48=52\), dus \(a=\sqrt{52}=2\sqrt{13}\approx 7{,}21\).  
   Vergelijking: bij 90° valt de term \(2bc\cos\alpha\) weg, omdat \(\cos 90^\circ=0\). Zo wordt de cosinusregel precies \(a^2=b^2+c^2\), de stelling van Pythagoras. Bij een scherpe hoek is \(\cos\alpha>0\), dus trek je iets af en is a kleiner dan bij 90°.

3. **\(\alpha=30^\circ\), \(\beta=45^\circ\), \(a=6\).**  
   \(b=\frac{a\cdot\sin\beta}{\sin\alpha}=\frac{6\cdot\sin 45^\circ}{\sin 30^\circ}=\frac{6\cdot\frac{\sqrt{2}}{2}}{\frac{1}{2}}=6\sqrt{2}\approx 8{,}49\).

4. **\(a=5\), \(b=6\), \(c=7\): bereken α.**  
   \(\cos\alpha=\frac{b^2+c^2-a^2}{2bc}=\frac{36+49-25}{2\cdot6\cdot7}=\frac{60}{84}=\frac{5}{7}\approx 0{,}7143\). Met de rekenmachine in graden: \(\alpha\approx 44{,}4^\circ\).

5. **Ruimtelijke toepassing: mast en kabels.**  
   De mast staat loodrecht op de vloer, dus driehoek \(TFA\) en driehoek \(TFB\) zijn rechthoekig met rechthoekszijden 12 m en 5 m, respectievelijk 12 m en 9 m.  
   - \(TA=\sqrt{12^2+5^2}=\sqrt{144+25}=\sqrt{169}=13\) m.  
   - \(TB=\sqrt{12^2+9^2}=\sqrt{144+81}=\sqrt{225}=15\) m.  
   In driehoek \(ATB\) zijn de zijden 13 m, 15 m en 10 m. De hoek in T ligt tegenover AB:  
   \(\cos\angle ATB=\frac{13^2+15^2-10^2}{2\cdot13\cdot15}=\frac{169+225-100}{390}=\frac{294}{390}=\frac{49}{65}\approx 0{,}7538\).  
   Dus \(\angle ATB\approx 41{,}1^\circ\).

6. **Foutenanalyse.** De leerling schrijft \(a^2=5^2+8^2+2\cdot5\cdot8\cdot\frac{1}{2}=129\).  
   Wat gaat fout: in de cosinusregel wordt de term \(2bc\cos\alpha\) **afgetrokken**, niet opgeteld. Hij gebruikt dus een plusteken waar een minteken hoort.  
   Verbetering: \(a^2=25+64-40=49\), dus \(a=\sqrt{49}=7\) cm.

## B2 · Sneller klaar?

**Dubbelzinnigheid bij de sinusregel.** In driehoek \(ABC\) is \(\alpha=30^\circ\), \(a=6\) en \(b=10\).

Uitwerking:
- \(\frac{a}{\sin\alpha}=\frac{b}{\sin\beta}\), dus \(\sin\beta=\frac{b\cdot\sin\alpha}{a}=\frac{10\cdot\frac{1}{2}}{6}=\frac{5}{6}\).
- \(\beta\approx 56{,}4^\circ\) of \(\beta=180^\circ-56{,}4^\circ\approx 123{,}6^\circ\).
- Controle van de hoekensom: met \(\beta\approx 56{,}4^\circ\) is \(\gamma\approx 180^\circ-30^\circ-56{,}4^\circ=93{,}6^\circ>0\); met \(\beta\approx 123{,}6^\circ\) is \(\gamma\approx 180^\circ-30^\circ-123{,}6^\circ=26{,}4^\circ>0\). Beide mogelijkheden bestaan.
- Er passen dus **twee verschillende driehoeken** bij de gegevens (het SSA-geval).

## C1 · Exitticket

Vraag: in driehoek \(ABC\) zijn \(b=3\) cm, \(c=8\) cm en \(\alpha=60^\circ\). Hoe lang is de zijde \(a\)?

**Juist antwoord: keuze 1 · `\(7\) cm`** (`answerIndex: 0`).  
Uitwerking: \(a^2=b^2+c^2-2bc\cos\alpha=3^2+8^2-2\cdot3\cdot8\cdot\frac{1}{2}=9+64-24=49\), dus \(a=\sqrt{49}=7\) cm.

Waarom de andere keuzes fout zijn:
- **Keuze 2 · √73 cm:** de leerling vergeet de term \(2bc\cos\alpha\) en gebruikt Pythagoras alsof α = 90°: \(\sqrt{3^2+8^2}=\sqrt{73}\).
- **Keuze 3 · √97 cm:** de leerling telt de term op in plaats van af te trekken: \(\sqrt{9+64+24}=\sqrt{97}\). Dat hoort bij een stompe hoek, maar α = 60° is scherp en \(\cos 60^\circ\) is positief.
- **Keuze 4 · 11 cm:** de leerling telt gewoon de twee gekende zijden op: \(3+8=11\), zonder de cosinusregel te gebruiken.

## C2 · Doelen

- **Ik kan de cosinusregel toepassen om een zijde in een willekeurige driehoek te berekenen.**  
  Bewijs: B1 opgave 1 (\(a^2=49\), \(a=7\)) en opgave 2 (\(c^2=25\), \(c=5\)), B2 opgave 1, 2 en 5 (mast: hoek in T), C1 (a = 7 cm).
- **Ik kan de sinusregel toepassen en de mogelijke dubbelzinnigheid herkennen.**  
  Bewijs: B1 opgave 3 (b = 10) en opgave 4 (b = 6), B2 opgave 3 (b = 6√2) en de extra opgave (twee mogelijke driehoeken met sin β = 5/6).
- **Ik kan uitleggen waarom de cosinusregel de stelling van Pythagoras veralgemeent.**  
  Bewijs: A2 dia’s over de cosinusregel en de controle bij 90°, B1 opgave 2 (γ = 90° → c = 5), B2 opgave 2 (vergelijking α = 90° en α = 60°).
