# De stelling van Pythagoras

Leerplandoel: LPD 10 · Stelling van Pythagoras  
Geldt voor: 2e graad doorstroomfinaliteit · B+S'' (5 uur), leerplan II-WisS''-d (versie oktober 2024)  
Lesdata: `src/lessons/stelling-van-pythagoras.js` · Route: `/stem/lessen/stelling-van-pythagoras/`  
Bordtitel: *Hoe gebruik je de stelling van Pythagoras in het vlak en in de ruimte?* · Tijd: A 15 min · B 30 min · C 5 min

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen:** schrift (liefst ruitjes), potlood, lat of geodriehoek.
- **Optioneel:** rekenmachine voor vierkantswortels. Alle uitkomsten in de les zijn exact gekozen (5, 12, 13, 15, 10, 26, 8 en 2,4), dus een rekenmachine is niet verplicht.
- **Niet nodig:** handboek of leerlingentoestellen.
- **Toolbox:** de les heeft geen online tools.

## A1 · Voorkennis

**Vraag 1 (`kwadraten`)** · *Bereken 6² + 8². En welk getal heeft als kwadraat dezelfde uitkomst?*  
Figuur: `arithmetic`, uitdrukking `6^2 + 8^2`.

Modelantwoord: \(6^2 + 8^2 = 36 + 64 = 100\). Omdat \(10^2 = 100\), is 10 het getal met dezelfde uitkomst. De schuine zijde van een rechthoekige driehoek met rechthoekszijden 6 cm en 8 cm is dus 10 cm.

**Vraag 2 (`oppervlakte-vierkant`)** · *Wat is de oppervlakte van een vierkant met zijde 5 cm? En met zijde 12 cm? Leg het verband met het kwadraat.*

Modelantwoord: de oppervlakte van een vierkant met zijde \(s\) is \(s^2\): \(5^2=25\) cm² en \(12^2=144\) cm². Het kwadraat in de stelling van Pythagoras stelt precies zo’n vierkant op een zijde voor.

## A2 · Presentatie

De presentatie bestaat uit negen dia’s:

1. **De stelling van Pythagoras** (titel): in een rechthoekige driehoek is de som van de kwadraten van de rechthoekszijden het kwadraat van de schuine zijde.
2. **Hoe lang is de schuine zijde?** (denkvraag): rechthoekszijden 6 cm en 8 cm. Antwoord: \(6^2+8^2=36+64=100\) en \(\sqrt{100}=10\) cm; de schuine zijde is de langste zijde.
3. **De stelling van Pythagoras** (definitie): \(a^2+b^2=c^2\), met de rechte hoek tussen a en b en c tegenover de rechte hoek. Voorbeeld: \(3^2+4^2=9+16=25=5^2\).
4. **De schuine zijde berekenen** (uitgewerkt voorbeeld): rechthoekszijden 9 cm en 12 cm.
   - \(c^2=9^2+12^2\)
   - \(c^2=81+144=225\)
   - \(c=\sqrt{225}=15\), dus 15 cm
   - Controle: \(15^2=225=9^2+12^2\)
5. **Een rechthoekszijde berekenen** (uitgewerkt voorbeeld): schuine zijde 13 cm, één rechthoekszijde 5 cm.
   - \(13^2=5^2+b^2\)
   - \(b^2=13^2-5^2=169-25=144\)
   - \(b=\sqrt{144}=12\), dus 12 cm
   - Controle: \(12^2+5^2=144+25=169=13^2\)
6. **Schuine zijde of rechthoekszijde?** (stappen): eerst de rechte hoek zoeken; de zijden eraan zijn rechthoekszijden, de overstaande is de schuine zijde. Schuine zijde onbekend → optellen; rechthoekszijde onbekend → aftrekken; altijd eenheid en controle.
7. **De omgekeerde stelling van Pythagoras** (stappen): zijden 6, 8 en 10. \(10^2=100\) en \(6^2+8^2=36+64=100\). Omdat \(100=100\) is de driehoek rechthoekig; de rechte hoek ligt tegenover de zijde van 10.
8. **Afstand en ruimtediagonaal** (definitie):
   - afstand: \(d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}\);
   - balk: \(d=\sqrt{l^2+b^2+h^2}\);
   - voorbeeld P(0; 0) en Q(6; 8): \(d=\sqrt{36+64}=10\);
   - voorbeeld balk 6 × 8 × 24: vloerdiagonaal \(\sqrt{36+64}=10\), ruimtediagonaal \(\sqrt{10^2+24^2}=\sqrt{676}=26\).
9. **Is deze driehoek rechthoekig?** (denkvraag): zijden 5, 12 en 13 cm. Antwoord: ja, want \(5^2+12^2=25+144=169=13^2\); de rechte hoek ligt tegenover 13 cm.

## B1 · Leerlab

Het lab is **Bereken met Pythagoras** van het type `arithmetic` met vier opgaven. De leerling rekent op papier en typt daarna enkel het getal (zonder eenheid). De controle vergelijkt de exacte waarde.

### Opgave 1 (`schuine-zijde`) · uitdrukking `sqrt(3^2 + 4^2)`

- Stap 1: rechthoekige driehoek met rechthoekszijden 3 cm en 4 cm; bereken \(c^2=3^2+4^2\). Verwachte invoer: `3^2 + 4^2` · exacte waarde `25`. Hint: vul de rechthoekszijden in. Uitleg: \(c^2=9+16=25\).
- Stap 2: bereken nu de schuine zijde c. Verwachte invoer: `sqrt(3^2 + 4^2)` · exacte waarde `5`. Hint: c is positief, \(c=\sqrt{c^2}=\sqrt{25}\). Uitleg: \(c=\sqrt{25}=5\) cm.
- Typische fout: `7` (3 + 4 in plaats van de kwadraten op te tellen) of `25` bij de tweede stap (de vierkantswortel vergeten).

### Opgave 2 (`rechthoekszijde`) · uitdrukking `sqrt(13^2 - 5^2)`

- Stap 1: schuine zijde 13 cm, één rechthoekszijde 5 cm; bereken \(b^2=13^2-5^2\). Verwachte invoer: `13^2 - 5^2` · exacte waarde `144`. Hint: de onbekende is een rechthoekszijde, dus trek af. Uitleg: \(169-25=144\).
- Stap 2: bereken nu b. Verwachte invoer: `sqrt(13^2 - 5^2)` · exacte waarde `12`. Hint: \(b=\sqrt{144}\). Uitleg: \(b=12\) cm; controle \(5^2+12^2=25+144=169=13^2\).
- Typische fout: \(13^2+5^2=194\) of \(13+5=18\) (de schuine zijde en de rechthoekszijde verwisselen en optellen). De schuine zijde is altijd de langste zijde en staat alleen in het kwadraat rechts van \(c^2=a^2+b^2\).

### Opgave 3 (`afstand-punten`) · uitdrukking `sqrt((4 - 1)^2 + (6 - 2)^2)`

- Stap 1: bereken de afstand tussen P(1; 2) en Q(4; 6). Bereken eerst \((4-1)^2\). Verwachte invoer: `(4 - 1)^2` · exacte waarde `9`. Uitleg: \(3^2=9\).
- Stap 2: bereken nu \(d=\sqrt{(4-1)^2+(6-2)^2}\). Verwachte invoer: `sqrt((4 - 1)^2 + (6 - 2)^2)` · exacte waarde `5`. Hint: \((6-2)^2=4^2=16\). Uitleg: \(d=\sqrt{9+16}=\sqrt{25}=5\).
- Typische fout: `7` (de verschillen 3 en 4 optellen zonder kwadraten) of `sqrt(7)`.

### Opgave 4 (`balk`) · uitdrukking `sqrt(3^2 + 4^2 + 12^2)`

- Stap 1: balk 3 cm × 4 cm × 12 cm. Bereken eerst de vloerdiagonaal \(\sqrt{3^2+4^2}\). Verwachte invoer: `sqrt(3^2 + 4^2)` · exacte waarde `5`. Uitleg: \(\sqrt{9+16}=\sqrt{25}=5\) cm.
- Stap 2: bereken nu de ruimtediagonaal \(\sqrt{\text{vloerdiagonaal}^2+12^2}\). Verwachte invoer: `sqrt(3^2 + 4^2 + 12^2)` · exacte waarde `13`. Hint: vul \(\sqrt{5^2+12^2}\) in. Uitleg: \(\sqrt{25+144}=\sqrt{169}=13\) cm.
- Typische fout: `19` (3 + 4 + 12) of `12` (alleen de hoogte nemen). Vergeet niet dat je binnen de ruimtediagonaal twee keer Pythagoras gebruikt: eerst de vloer (5 cm), dan de hoogte (12 cm).

## B2 · Verplichte opdrachten

1. **Schuine zijde.** Rechthoekszijden 6 cm en 8 cm.  
   Uitwerking: \(c^2=6^2+8^2=36+64=100\), dus \(c=\sqrt{100}=10\) cm.

2. **Rechthoekszijde.** Schuine zijde 17 cm, rechthoekszijde 8 cm.  
   Uitwerking: \(b^2=17^2-8^2=289-64=225\), dus \(b=\sqrt{225}=15\) cm. Controle: \(8^2+15^2=64+225=289=17^2\).

3. **Afstand tussen A(−2; 1) en B(4; 9).**  
   Uitwerking: \(\Delta x=4-(-2)=6\), \(\Delta y=9-1=8\). \(d=\sqrt{6^2+8^2}=\sqrt{36+64}=\sqrt{100}=10\).

4. **Rechthoekig?** Zijden 9 cm, 12 cm en 15 cm.  
   Uitwerking: de langste zijde is 15 cm. \(15^2=225\) en \(9^2+12^2=81+144=225\). Omdat \(9^2+12^2=15^2\), is de driehoek **rechthoekig**. De rechte hoek ligt tegenover de zijde van 15 cm.

5. **Ruimtediagonaal van een kartonnen doos 6 cm × 8 cm × 24 cm.**  
   Uitwerking: vloerdiagonaal \(=\sqrt{6^2+8^2}=\sqrt{36+64}=\sqrt{100}=10\) cm. Het lint loopt langs de ruimtediagonaal \(=\sqrt{10^2+24^2}=\sqrt{100+576}=\sqrt{676}=26\) cm.

6. **Foutenanalyse.** Een leerling schrijft \(b^2=10^2+6^2=136\), dus \(b\approx 11{,}66\).  
   Wat gaat fout: hij telt de kwadraten op terwijl de onbekende een **rechthoekszijde** is; hij behandelt de rechthoekszijde 6 als schuine zijde en de schuine zijde 10 als rechthoekszijde. Bovendien ontbreekt de eenheid bij de lengte.  
   Verbetering: \(b^2=10^2-6^2=100-36=64\), dus \(b=\sqrt{64}=8\) cm. Controle: \(6^2+8^2=36+64=100=10^2\).

## B2 · Sneller klaar?

**Ladder tegen een muur.** Een ladder van 2,5 m staat tegen een muur. De voet staat 0,7 m van de muur. Hoe hoog reikt de ladder?

Uitwerking:
- De ladder is de schuine zijde (2,5 m); de afstand tot de muur (0,7 m) is een rechthoekszijde.
- \(h^2=2{,}5^2-0{,}7^2=6{,}25-0{,}49=5{,}76\).
- \(h=\sqrt{5{,}76}=2{,}4\) m.
- Exact met breuken: \(2{,}5=\frac{5}{2}\) en \(0{,}7=\frac{7}{10}\), dus \(h^2=\frac{25}{4}-\frac{49}{100}=\frac{625-49}{100}=\frac{576}{100}=\frac{144}{25}\) en \(h=\frac{12}{5}=2{,}4\) m.

## C1 · Exitticket

Vraag: een rechthoek is 15 cm lang en 8 cm breed. Hoe lang is de diagonaal?

**Juist antwoord: keuze 3 · `\(17\) cm`** (`answerIndex: 2`).  
Uitwerking: de diagonaal is de schuine zijde van een rechthoekige driehoek met rechthoekszijden 15 cm en 8 cm: \(d^2=15^2+8^2=225+64=289\), dus \(d=\sqrt{289}=17\) cm.

Waarom de andere keuzes fout zijn:
- **Keuze 1 · 23 cm:** de leerling telt de zijden op (\(15+8=23\)) in plaats van de kwadraten op te tellen en te worteltrekken.
- **Keuze 2 · √161 cm:** de leerling trekt af als bij een rechthoekszijde: \(\sqrt{15^2-8^2}=\sqrt{225-64}=\sqrt{161}\). Dat hoort bij een driehoek waarvan 15 cm de schuine zijde is, maar hier is de diagonaal de schuine zijde.
- **Keuze 4 · 289 cm:** de leerling berekent \(15^2+8^2=289\) maar vergeet de vierkantswortel te nemen.

## C2 · Doelen

- **Ik kan de stelling van Pythagoras toepassen om de schuine zijde van een rechthoekige driehoek te berekenen.**  
  Bewijs: B1 opgave 1 (c² = 25, c = 5), B2 opgave 1 (10 cm), C1 (17 cm met \(\sqrt{289}\)).
- **Ik kan een rechthoekszijde berekenen en met de omgekeerde stelling controleren of een driehoek rechthoekig is.**  
  Bewijs: B1 opgave 2 (b² = 144, b = 12), B2 opgave 2 (15 cm), opgave 4 (9² + 12² = 15², rechthoekig), opgave 6 (foutenanalyse schuine zijde vs. rechthoekszijde + eenheid).
- **Ik kan de afstand tussen twee punten en de ruimtediagonaal van een balk berekenen.**  
  Bewijs: B1 opgave 3 (afstand 5) en opgave 4 (vloer 5, ruimte 13), B2 opgave 3 (afstand 10) en opgave 5 (vloer 10, ruimte 26), extra opgave ladder (2,4 m).
