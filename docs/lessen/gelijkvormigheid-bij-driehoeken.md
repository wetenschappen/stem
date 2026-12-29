# Gelijkvormige driehoeken

Leerplandoel: LPD 9 · Gelijkvormigheidskenmerken van driehoeken  
Geldt voor: 2e graad doorstroomfinaliteit · B+S'' (5 uur), leerplan II-WisS''-d (versie oktober 2024)  
Lesdata: `src/lessons/gelijkvormigheid-bij-driehoeken.js` · Route: `/stem/lessen/gelijkvormigheid-bij-driehoeken/`  
Bordtitel: *Hoe herken en gebruik je gelijkvormige driehoeken?* · Tijd: A 15 min · B 30 min · C 5 min

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen:** schrift, potlood, lat of geodriehoek.
- **Niet nodig:** handboek, rekenmachine, leerlingentoestellen. Alle getallen zijn exact gekozen; alleen de vergelijking met 20/3 vraagt een exacte breuk.
- **Toolbox:** de les heeft geen online tools.

## A1 · Voorkennis

**Vraag 1 (`derde-hoek`)** · *Een driehoek heeft twee hoeken van 55° en 65°. Hoe groot is de derde hoek?*  
Figuur: `arithmetic`, uitdrukking `180 - 55 - 65`.

Modelantwoord: de som van de hoeken van een driehoek is \(180^\circ\). De derde hoek is \(180^\circ - 55^\circ - 65^\circ = 60^\circ\).

**Vraag 2 (`evenwijdige-lijnen`)** · *Twee evenwijdige rechten worden gesneden door een derde rechte. Welke hoeken zijn even groot? Waarom heb je dat nodig bij driehoeken?*

Modelantwoord: bij evenwijdige rechten en een snijlijn zijn overstaande hoeken, corresponderende hoeken (F-hoeken) en verwisselende binnenhoeken (Z-hoeken) even groot. Daardoor kan je in twee driehoeken gelijke overeenkomstige hoeken aantonen, wat precies nodig is voor het gelijkvormigheidskenmerk AA.

## A2 · Presentatie

De presentatie bestaat uit negen dia’s:

1. **Gelijkvormige driehoeken** (titel): zelfde vorm, misschien andere grootte.
2. **Zelfde vorm, andere grootte?** (denkvraag): twee driehoeken met hoeken 50°, 60° en 70°; de kleinste heeft zijden 4 cm, 5 cm en 6 cm. Antwoord: ja, overeenkomstige hoeken zijn gelijk, dus gelijkvormig; de tweede is een vergroting met één gelijkvormigheidsfactor k.
3. **Wanneer zijn twee driehoeken gelijkvormig?** (definitie): overeenkomstige hoeken gelijk, dan zijn de verhoudingen van de overeenkomstige zijden gelijk. Kenmerken: AA, ZZZ en ZHZ. Voorbeeld: 4 : 6 = 5 : 7,5 = 8 : 12, dus k = 1,5.
4. **Uitgewerkt voorbeeld: de ontbrekende zijde** (stap per stap):
   - Gegeven: `AB = 4`, `BC = 5`, `AC = 8`, `DE = 6`, `DF = 12`; `EF` is onbekend.
   - \(AB \leftrightarrow DE\), dus \(k=\frac{|DE|}{|AB|}=\frac{6}{4}=1{,}5\).
   - \(|EF|=k\cdot |BC|=1{,}5\cdot 5=7{,}5\) cm.
   - Controle: \(\frac{|EF|}{|BC|}=\frac{7{,}5}{5}=1{,}5\), dezelfde factor.
5. **De gelijkvormigheidskenmerken** (stappen): AA/AAA, ZZZ, ZHZ; congruentie is het bijzondere geval met k = 1.
6. **Gelijkvormig of congruent?** (vergelijking): gelijkvormig mag verschillen in grootte (voorbeeld 4, 5, 8 → 6, 7,5, 12); congruent is gelijkvormig met k = 1.
7. **Stelling van Thales (evenwijdige lijnen)** (stappen): bij \(DE \parallel BC\) in driehoek \(ABC\) is driehoek \(ADE\) gelijkvormig met driehoek \(ABC\), dus \(AD/AB = AE/AC = DE/BC\); omgekeerd volgt uit gelijke verhoudingen dat \(DE \parallel BC\).
8. **Toepassen in een context** (denkvraag): paal 3 m met schaduw 4 m; boom met schaduw 16 m. k = 16 : 4 = 4, dus de boom is 4 · 3 = 12 m hoog.
9. **Onthoud** (samenvatting): gelijkvormig = gelijke overeenkomstige hoeken en evenredige zijden; k = tweede : eerste; congruent = k = 1; Thales geeft een gelijkvormige kleinere driehoek.

## B1 · Leerlab

Het lab is **Bereken met gelijkvormigheid** van het type `arithmetic` met vier opgaven. De leerling rekent eerst op papier en typt daarna het getal of de exacte breuk. De controle vergelijkt alleen de exacte waarde.

### Opgave 1 (`ontbrekende-zijde`) · uitdrukking `6 * 4 / 3`

- Opgave: twee gelijkvormige driehoeken met zijden 3, 4, 6 cm en overeenkomstige zijden 6, x, 12 cm. Bereken x.
- Verwachte invoer: `6 * 4 / 3` · exacte waarde `8` (8 cm).
- Hint: bepaal eerst de gelijkvormigheidsfactor 6 : 3 = 2 en vermenigvuldig 4 met die factor.
- Uitleg na juist antwoord: \(\frac{6}{3}=2\), dus \(x=4\cdot 2=8\); controle \(12=6\cdot 2\).
- Typische fout: `2` (de omgekeerde factor 3/6 = 1/2 gebruiken en 4 · 1/2 = 2 berekenen) of `4,5` (6 : 4 als factor nemen); beide komen van het verwisselen van overeenkomstige zijden.

### Opgave 2 (`factor-1-5`) · uitdrukking `8 * 1.5`

- Opgave: k = 1,5 en een zijde van 8 cm. Bereken de overeenkomstige zijde in de tweede driehoek.
- Verwachte invoer: `8 * 1.5` · exacte waarde `12` (12 cm).
- Hint en uitleg: 8 · 1,5 = 12.
- Typische fout: `5,33…` (8 : 1,5 in plaats van 8 · 1,5) of `8` (de factor vergeten). De eerste fout hoort bij het idee dat de tweede driehoek kleiner is; k > 1 betekent een vergroting.

### Opgave 3 (`factor-bepalen`) · uitdrukking `10 / 4`

- Stap 1: de zijde die bij 4 cm hoort, is 10 cm. Bereken k. Verwachte invoer: `10 / 4` · exacte waarde `5/2` = 2,5. Hint: k = tweede : eerste. Uitleg: k = 10 : 4 = 2,5.
- Stap 2: bereken de zijde die bij 6 cm hoort. Verwachte invoer: `6 * 10 / 4` · exacte waarde `15` (15 cm). Hint: 6 · 2,5. Uitleg: 6 · 2,5 = 15.
- Typische fout: `0,4` (4 : 10 in plaats van 10 : 4) en dan `2,4` (6 · 0,4). Dat is de omgekeerde factor en maakt de tweede driehoek kleiner in plaats van groter.

### Opgave 4 (`thales`) · uitdrukking `4 * 5 / 3`

- Opgave: twee evenwijdige lijnen snijden twee halfrechten; op de ene 3 cm en 4 cm, op de andere 5 cm en y cm in dezelfde volgorde. Bereken y met de stelling van Thales. Typ de exacte breuk.
- Verwachte invoer: `4 * 5 / 3` · exacte waarde `20/3` (cm).
- Hint: 3/5 = 4/y, dus y = 4 · 5 / 3.
- Uitleg: \(y=\frac{4\cdot 5}{3}=\frac{20}{3}\) cm. Een afgeronde decimaal zoals `6,67` is niet exact en wordt afgekeurd.
- Typische fout: `6,67` (afgeronde decimaal) of `12/5 = 2,4` (de verhouding omkeren: 4 · 3 / 5). De opgave vraagt de exacte breuk `20/3`.

## B2 · Verplichte opdrachten

1. **Gelijkvormigheid en DF.**  
   Gegeven: \(AB=4\), \(BC=6\), \(AC=9\) en \(DE=8\), \(EF=12\).  
   Uitwerking: \(k=\frac{DE}{AB}=\frac{8}{4}=2\). Controle: \(\frac{EF}{BC}=\frac{12}{6}=2\). Dus \(DF=k\cdot AC=2\cdot 9=18\) cm.

2. **Zijn de driehoeken gelijkvormig?**  
   Zijden 6, 8, 10 en 3, 4, 5.  
   Uitwerking: \(\frac{6}{3}=2\), \(\frac{8}{4}=2\) en \(\frac{10}{5}=2\). Alle drie de verhoudingen zijn gelijk, dus de driehoeken zijn gelijkvormig (kenmerk ZZZ) met \(k=2\).

3. **Schaduw van een stok en een boom.**  
   Stok 1,5 m met schaduw 2 m; boom met schaduw 12 m.  
   Uitwerking: de zonnestralen zijn evenwijdig, dus de overeenkomstige hoeken zijn gelijk (kenmerk AA); bovendien staan stok en boom loodrecht op de bodem. De gelijkvormigheidsfactor is \(k=\frac{12}{2}=6\). De boom is \(1{,}5\cdot 6=9\) m hoog.

4. **Thales.**  
   \(DE \parallel BC\), \(AD=6\) cm, \(DB=3\) cm, \(AE=8\) cm, \(BC=15\) cm.  
   Uitwerking: \(\frac{AD}{DB}=\frac{AE}{EC}\), dus \(\frac{6}{3}=\frac{8}{EC}\) en \(6\cdot EC=24\), dus \(EC=4\) cm. Dan is \(AC=AE+EC=8+4=12\) cm. Omdat driehoek \(ADE\) gelijkvormig is met driehoek \(ABC\), is \(\frac{DE}{BC}=\frac{AD}{AB}=\frac{6}{9}=\frac{2}{3}\), dus \(DE=\frac{2}{3}\cdot 15=10\) cm.

5. **Foutenanalyse.**  
   Gegeven: zijden 3, 4, 5 en 6, x, y; een leerling schrijft \(x=\frac{4\cdot 3}{6}=2\).  
   Uitwerking: de leerling gebruikt de omgekeerde verhouding \(\frac{3}{6}=\frac{1}{2}\) in plaats van \(k=\frac{6}{3}=2\). Correct: \(x=4\cdot 2=8\) en \(y=5\cdot 2=10\).

6. **Gelijkvormig, congruent of geen van beide?**  
   - (a) 4, 5, 6 en 4, 5, 6: alle zijden even lang, dus **congruent** (gelijkvormig met \(k=1\)).  
   - (b) 4, 5, 6 en 8, 10, 12: \(\frac{8}{4}=\frac{10}{5}=\frac{12}{6}=2\), dus **gelijkvormig**, niet congruent (\(k=2\)).  
   - (c) 4, 5, 6 en 4, 5, 7: \(\frac{4}{4}=1\), \(\frac{5}{5}=1\), maar \(\frac{6}{7}\neq 1\), dus **geen van beide** (niet gelijkvormig en niet congruent).

## B2 · Sneller klaar?

**Breedte van een rivier.**

Gegeven: een boom \(A\) op de overkant; \(B\) op de eigen oever loodrecht tegenover \(A\); langs de oever \(BX=20\) m en \(XC=10\) m met \(X\) tussen \(B\) en \(C\); vanuit \(C\) gaat het 12 m loodrecht van de rivier weg naar \(D\); de lijn van \(D\) door \(X\) gaat precies naar \(A\).

Uitwerking:
- In driehoek \(ABX\) is \(\angle ABX=90^\circ\) (AB staat loodrecht op de oever). In driehoek \(DCX\) is \(\angle DCX=90^\circ\) (CD staat loodrecht op de oever).
- De hoeken \(\angle AXB\) en \(\angle DXC\) zijn overstaande hoeken en dus gelijk.
- Twee gelijke hoeken volstaan (AA): driehoek \(ABX\) is gelijkvormig met driehoek \(DCX\).
- Overeenkomstige zijden: \(AB \leftrightarrow DC\) en \(BX \leftrightarrow CX\). Dus \(\frac{AB}{DC}=\frac{BX}{CX}\).
- Invullen: \(\frac{AB}{12}=\frac{20}{10}=2\), dus \(AB=12\cdot 2=24\) m.

De rivier is **24 m** breed. Controle: \(DC \cdot \frac{BX}{XC}=12\cdot\frac{20}{10}=24\).

## C1 · Exitticket

Vraag: twee gelijkvormige driehoeken, zijden 5, 7, 8 cm en in de tweede hoort bij 5 cm een zijde van 10 cm. Hoe lang is de zijde die hoort bij 8 cm?

**Juist antwoord: keuze 2 · `\(16\) cm`** (`answerIndex: 1`).  
Uitwerking: \(k=\frac{10}{5}=2\), dus de zijde bij 8 cm is \(8\cdot 2=16\) cm.

Waarom de andere keuzes fout zijn:
- **Keuze 1 · 8 cm:** de leerling vergeet de gelijkvormigheidsfactor toe te passen en neemt gewoon de zijde van de eerste driehoek over.
- **Keuze 3 · 4 cm:** de leerling gebruikt de omgekeerde factor \(5/10=\frac{1}{2}\): \(8\cdot\frac{1}{2}=4\). Dat zou de tweede driehoek kleiner maken, terwijl \(10>5\) juist een vergroting aangeeft.
- **Keuze 4 · 20 cm:** de leerling vermenigvuldigt de zijde 10 van de tweede driehoek met 2 (10 · 2) in plaats van de overeenkomstige zijde 8 van de eerste driehoek te nemen. Dat verwart de corresponderende zijden.

## C2 · Doelen

- **Ik kan de gelijkvormigheidskenmerken van driehoeken herkennen en benoemen.**  
  Bewijs: A2 (definitie + dia *De gelijkvormigheidskenmerken*), B2 opgave 2 (ZZZ) en opgave 6 (gelijkvormig, congruent of geen van beide), C1 (de factor k en de keuze van de overeenkomstige zijden). In het schrift noteert de leerling welk kenmerk (AA, ZZZ of ZHZ) gebruikt wordt.
- **Ik kan de gelijkvormigheidsfactor bepalen en het verschil met congruentie uitleggen.**  
  Bewijs: B1 opgave 3 (k = 10/4 = 2,5), B2 opgave 1 (k = 2), opgave 2 (k = 2) en opgave 6 (k = 1 bij congruentie), A2 dia *Gelijkvormig of congruent?*.
- **Ik kan ontbrekende zijden berekenen bij gelijkvormige driehoeken, ook met de stelling van Thales.**  
  Bewijs: B1 opgave 1 (x = 8), opgave 2 (12 cm), opgave 4 (20/3 cm), B2 opgave 3 (9 m), opgave 4 (EC = 4 cm, AC = 12 cm, DE = 10 cm), de extra Thales-opgave (24 m) en C1 (16 cm).
