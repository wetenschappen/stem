# Rekenen met reële getallen

Leerplandoel: LPD 7 · Rekenen met reële getallen (*II-WisS''-d*, 2e graad doorstroomfinaliteit B+S'').  
Geldt voor: 2e graad doorstroomfinaliteit · B+S'' (5 uur), 3e jaar.  
**Lesbestand:** `src/lessons/rekenen-met-reele-getallen.js` · **Route:** `/stem/lessen/rekenen-met-reele-getallen/`  
**Tijd:** A 15 min · B 30 min · C 5 min

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen:** schrift en potlood.
- **Optioneel:** rekenmachine om een wortel of wetenschappelijke schrijfwijze te controleren.
- **Niet nodig:** handboek, leerlingentoestellen of aparte werkbladen.

## A1 · Voorkennis

**Vraag 1 (met de berekening `2^3` als figuur).** Bereken \(2^3\) en \((2^3)^2\). Welke regel gebruik je?

*Modelantwoord:* \(2^3=2\cdot 2\cdot 2=8\) en \((2^3)^2=8^2=64=2^6\). Bij een macht van een macht vermenigvuldig je de exponenten: \((a^m)^n=a^{m\cdot n}\).

**Vraag 2.** Bereken \(\sqrt{36}\) en \(\sqrt{9}+\sqrt{16}\). Zijn de twee uitkomsten gelijk? Leg uit.

*Modelantwoord:* \(\sqrt{36}=6\), maar \(\sqrt{9}+\sqrt{16}=3+4=7\). De uitkomsten zijn niet gelijk. Bovendien is \(\sqrt{9+16}=\sqrt{25}=5\), dus ook \(\sqrt{9+16}\neq\sqrt{9}+\sqrt{16}\): je mag een wortel niet splitsen over een som.

## A2 · Presentatie

1. **Titel — Rekenen met reële getallen.** Ondertitel: wortels, machten, schatten en wetenschappelijke schrijfwijze.
2. **Denkvraag — Mag je de wortel splitsen?** Is \(\sqrt{9+16}\) gelijk aan \(\sqrt{9}+\sqrt{16}\)?
   - Onthulling: \(\sqrt{9+16}=\sqrt{25}=5\), maar \(\sqrt{9}+\sqrt{16}=3+4=7\). Ze zijn niet gelijk: je mag een vierkantswortel niet splitsen over een som. De regel \(\sqrt{a\cdot b}=\sqrt{a}\cdot\sqrt{b}\) geldt wel voor producten (\(a,b\ge 0\)).
3. **Stappen — Rekenregels voor vierkantswortels (\(a\ge 0\), \(b>0\)).**
   - \(\sqrt{a\cdot b}=\sqrt{a}\cdot\sqrt{b}\): \(\sqrt{4}\cdot\sqrt{9}=2\cdot 3=6=\sqrt{36}\).
   - \(\sqrt{a/b}=\sqrt{a}/\sqrt{b}\): \(\sqrt{144}/\sqrt{4}=12/2=6=\sqrt{36}\).
   - \(\sqrt{a^2}=|a|\): \(\sqrt{(-5)^2}=\sqrt{25}=5=|-5|\).
   - \(\sqrt{a}\cdot\sqrt{a}=a\): \(\sqrt{7}\cdot\sqrt{7}=7\).
4. **Uitgewerkt voorbeeld — Vereenvoudig √8.**
   - \(\sqrt{8}\): zoek het grootste kwadraat dat 8 deelt.
   - \(\sqrt{4\cdot 2}\): \(8=4\cdot 2\) en 4 is een kwadraat.
   - \(\sqrt{4}\cdot\sqrt{2}\): gebruik \(\sqrt{a\cdot b}=\sqrt{a}\cdot\sqrt{b}\).
   - \(2\sqrt{2}\): \(\sqrt{4}=2\).
5. **Uitgewerkt voorbeeld — Noemer wortelvrij maken.**
   - \(\frac{1}{\sqrt{2}}\): de noemer bevat een wortel.
   - \(\frac{1\cdot\sqrt{2}}{\sqrt{2}\cdot\sqrt{2}}\): vermenigvuldig teller en noemer met \(\sqrt{2}\).
   - \(\frac{\sqrt{2}}{2}\): \(\sqrt{2}\cdot\sqrt{2}=2\).
   - \(\frac{\sqrt{2}}{2}\approx 0{,}707\): controle \(1:\sqrt{2}\approx 0{,}707\).
6. **Stappen — Machten met gehele exponenten.**
   - \(a^n\) is \(n\) keer \(a\) vermenigvuldigen: \(2^3=2\cdot 2\cdot 2=8\).
   - \(a^0=1\) voor \(a\neq 0\): \(10^0=1\).
   - \(a^{-n}=1/a^n\): \(2^{-3}=1/8\) en \(10^{-2}=1/100\).
   - Macht van een macht: \((a^m)^n=a^{m\cdot n}\), bijvoorbeeld \((2^3)^2=2^6=64\).
7. **Stappen — Wetenschappelijke schrijfwijze en afronden.**
   - Wetenschappelijke schrijfwijze: \(a\times 10^n\) met \(1\le |a|<10\) en \(n\) een geheel getal. Voorbeeld: \(3\,450\,000=3{,}45\times 10^6\).
   - Klein getal: \(0{,}000\,072=7{,}2\times 10^{-5}\).
   - Grootteorde schatten: \(\sqrt{50}\) ligt tussen 7 en 8, want \(7^2=49<50<64=8^2\). Dus \(\sqrt{50}\approx 7{,}07\).
   - Rond pas op het einde af op het gevraagde aantal decimalen en controleer of de orde van grootte klopt.
8. **Samenvatting — Onthoud.** \(\sqrt{a\cdot b}=\sqrt{a}\cdot\sqrt{b}\) en \(\sqrt{a/b}=\sqrt{a}/\sqrt{b}\); \(\sqrt{a^2}=|a|\) en \(\sqrt{a}\cdot\sqrt{a}=a\); noemer wortelvrij maken door teller en noemer met dezelfde wortel te vermenigvuldigen; wetenschappelijke schrijfwijze \(a\times 10^n\) met \(1\le |a|<10\).

## B1 · Leerlab

De leerling typt na elke stap de exacte uitkomst: een geheel getal of een breuk als `teller/noemer` (bijvoorbeeld `3/4`). De controle vergelijkt de exacte waarde; `0,75` en `3/4` zijn dus gelijk, maar een afgeronde decimaal niet.

### Opgave 1 · \(\sqrt{4}\cdot\sqrt{9}\): `sqrt(4) * sqrt(9)` (6)

| Stap | Opgave | Juiste invoer | Uitkomst |
| :---: | --- | --- | --- |
| 1 | Bereken \(\sqrt{4}\). | `sqrt(4)` | 2 |
| 2 | Bereken \(\sqrt{9}\). | `sqrt(9)` | 3 |
| 3 | Bereken \(\sqrt{4}\cdot\sqrt{9}\). | `sqrt(4) * sqrt(9)` | 6 |

*Typische fout:* `36` bij stap 3 (de leerling vermenigvuldigt 4 · 9 in plaats van de wortels 2 · 3) of `13` (optellen). Controle: \(\sqrt{4}\cdot\sqrt{9}=2\cdot 3=6=\sqrt{36}\).

### Opgave 2 · \(\sqrt{144}:\sqrt{4}\): `sqrt(144) / sqrt(4)` (6)

| Stap | Opgave | Juiste invoer | Uitkomst |
| :---: | --- | --- | --- |
| 1 | Bereken \(\sqrt{144}\). | `sqrt(144)` | 12 |
| 2 | Bereken \(\sqrt{4}\). | `sqrt(4)` | 2 |
| 3 | Bereken \(\sqrt{144}:\sqrt{4}\). | `sqrt(144) / sqrt(4)` | 6 |

*Typische fout:* `72` bij stap 3 (de leerling deelt 144 door 2) of `18` (de leerling deelt 144 door 8). Eerst beide wortels berekenen: 12 : 2 = 6.

### Opgave 3 · \(\sqrt{\frac{9}{16}}+\sqrt{\frac{1}{16}}\): `sqrt(9/16) + sqrt(1/16)` (1)

| Stap | Opgave | Juiste invoer | Uitkomst |
| :---: | --- | --- | --- |
| 1 | Bereken \(\sqrt{\frac{9}{16}}\). | `sqrt(9/16)` | 3/4 |
| 2 | Bereken \(\sqrt{\frac{1}{16}}\). | `sqrt(1/16)` | 1/4 |
| 3 | Bereken \(\sqrt{\frac{9}{16}}+\sqrt{\frac{1}{16}}\). | `sqrt(9/16) + sqrt(1/16)` | 1 |

*Typische fout:* `√(10/16)` of `10/16` (de leerling telt de breuken onder het wortelteken op in plaats van eerst de wortels te nemen) of `1/2` (de leerling trekt af). Correct: \(\sqrt{9/16}=\sqrt{9}/\sqrt{16}=3/4\) en \(\sqrt{1/16}=1/4\); \(3/4+1/4=1\).

### Opgave 4 · \(2^3\cdot\sqrt{25}\): `2^3 * sqrt(25)` (40)

| Stap | Opgave | Juiste invoer | Uitkomst |
| :---: | --- | --- | --- |
| 1 | Bereken \(2^3\). | `2^3` | 8 |
| 2 | Bereken \(\sqrt{25}\). | `sqrt(25)` | 5 |
| 3 | Bereken \(2^3\cdot\sqrt{25}\). | `2^3 * sqrt(25)` | 40 |

*Typische fout:* `13` bij stap 3 (de leerling telt 8 + 5 op) of `125` (de leerling rekent \(5^3\)). Vermenigvuldigen: \(8\cdot 5=40\).

## B2 · Verplichte opdrachten

**1. Een vierkant heeft oppervlakte \(8\ \text{cm}^2\); de zijde is \(\sqrt{8}\ \text{cm}\). Vereenvoudig exact: \(\sqrt{8}\), \(\sqrt{12}\), \(\sqrt{18}\), \(\sqrt{50}\).**

- \(\sqrt{8}=\sqrt{4\cdot 2}=\sqrt{4}\cdot\sqrt{2}=2\sqrt{2}\).
- \(\sqrt{12}=\sqrt{4\cdot 3}=2\sqrt{3}\).
- \(\sqrt{18}=\sqrt{9\cdot 2}=3\sqrt{2}\).
- \(\sqrt{50}=\sqrt{25\cdot 2}=5\sqrt{2}\).

**2. Bereken exact: \(\frac{\sqrt{12}}{\sqrt{3}}\), \(\sqrt{50}\cdot\sqrt{2}\), \(\sqrt{3^2}\), \(\sqrt{(-7)^2}\).**

- \(\frac{\sqrt{12}}{\sqrt{3}}=\sqrt{\frac{12}{3}}=\sqrt{4}=2\).
- \(\sqrt{50}\cdot\sqrt{2}=\sqrt{50\cdot 2}=\sqrt{100}=10\).
- \(\sqrt{3^2}=\sqrt{9}=3\).
- \(\sqrt{(-7)^2}=\sqrt{49}=|-7|=7\).

**3. Maak de noemer wortelvrij: \(\frac{1}{\sqrt{2}}\), \(\frac{5}{\sqrt{5}}\), \(\frac{2}{\sqrt{3}}\).**

- \(\frac{1}{\sqrt{2}}=\frac{1\cdot\sqrt{2}}{\sqrt{2}\cdot\sqrt{2}}=\frac{\sqrt{2}}{2}\).
- \(\frac{5}{\sqrt{5}}=\frac{5\cdot\sqrt{5}}{\sqrt{5}\cdot\sqrt{5}}=\frac{5\sqrt{5}}{5}=\sqrt{5}\).
- \(\frac{2}{\sqrt{3}}=\frac{2\cdot\sqrt{3}}{\sqrt{3}\cdot\sqrt{3}}=\frac{2\sqrt{3}}{3}\).

**4. Bereken de machten: \(3^2\), \(3^{-2}\), \((-2)^3\), \((2/3)^2\), \(10^0\).**

- \(3^2=9\).
- \(3^{-2}=\frac{1}{3^2}=\frac{1}{9}\).
- \((-2)^3=(-2)\cdot(-2)\cdot(-2)=-8\).
- \((2/3)^2=\frac{2^2}{3^2}=\frac{4}{9}\).
- \(10^0=1\).

**5. Wetenschappelijke schrijfwijze.**

- \(4\,500\,000=4{,}5\times 10^6\).
- \(0{,}000\,32=3{,}2\times 10^{-4}\).
- \(7{,}2\times 10^4=72\,000\).
- \(1{,}5\times 10^{-3}=0{,}0015\).

**6. Foutenanalyse: \(\sqrt{25+16}=\sqrt{25}+\sqrt{16}=5+4=9\).**

- \(\sqrt{25+16}=\sqrt{41}\approx 6{,}40\) (want \(6{,}4^2=40{,}96\) en \(6{,}5^2=42{,}25\)), en dat is niet 9.
- De leerling splitst de wortel over een som. Dat mag niet: de regel \(\sqrt{a\cdot b}=\sqrt{a}\cdot\sqrt{b}\) geldt alleen voor een product (en voor niet-negatieve getallen \(a,b\)).
- **Antwoord:** \(\sqrt{41}\approx 6{,}40\neq 9\).

**Criteria voor open werk (B2):**

- Bij elke wortel staat de tussenstap met het kwadraat dat uit de wortel gehaald wordt.
- Bij het wortelvrij maken staat de vermenigvuldiging van teller en noemer met dezelfde wortel.
- Machten met negatieve exponenten worden als breuk geschreven.
- De wetenschappelijke schrijfwijze heeft een coëfficiënt tussen 1 en 10 (in absolute waarde) en een gehele exponent.

## B2 · Sneller klaar?

*Opdracht:* Bereken exact: \(\sqrt{12}+\sqrt{27}-\sqrt{48}\).

*Uitwerking:*

- \(\sqrt{12}=2\sqrt{3}\).
- \(\sqrt{27}=\sqrt{9\cdot 3}=3\sqrt{3}\).
- \(\sqrt{48}=\sqrt{16\cdot 3}=4\sqrt{3}\).
- Som: \(2\sqrt{3}+3\sqrt{3}-4\sqrt{3}=(2+3-4)\sqrt{3}=\sqrt{3}\).
- **Antwoord:** \(\sqrt{3}\).

## C1 · Exitticket

**Vraag:** Bereken exact: \(\sqrt{\frac{9}{25}}\cdot\sqrt{100}\).  
**Figuur:** de berekening `sqrt(9/25) * sqrt(100)`.  
**Juiste keuze:** **Keuze 1** — \(6\).

**Motivering:** \(\sqrt{\frac{9}{25}}=\frac{\sqrt{9}}{\sqrt{25}}=\frac{3}{5}\) en \(\sqrt{100}=10\), dus \(\frac{3}{5}\cdot 10=6\).

| Keuze | Antwoord | Duiding van de fout |
| :---: | --- | --- |
| 1 | **6** | **Juist:** \(\frac{3}{5}\cdot 10=6\). |
| 2 | 3/5 | **Fout:** de leerling berekent alleen de eerste factor \(\sqrt{9/25}\) en vergeet met \(\sqrt{100}=10\) te vermenigvuldigen. |
| 3 | 10 | **Fout:** de leerling berekent alleen \(\sqrt{100}=10\) en laat de eerste factor weg. |
| 4 | 30 | **Fout:** de leerling rekent \(\sqrt{9/25}=3\) (vergeet de noemer 25) en vermenigvuldigt \(3\cdot 10=30\). |

## C2 · Doelen

- **Ik kan de rekenregels voor vierkantswortels toepassen en een product of quotiënt exact vereenvoudigen.**
  - Bewijs uit B1: opgave 1 (\(\sqrt{4}\cdot\sqrt{9}\)), opgave 2 (\(\sqrt{144}/\sqrt{4}\)), opgave 3 (\(\sqrt{9/16}+\sqrt{1/16}\)), opgave 4 (\(2^3\cdot\sqrt{25}\)).
  - Bewijs uit B2: opgaven 1, 2, 6 en de extra opgave.
  - Bewijs uit C1: \(\sqrt{9/25}\cdot\sqrt{100}=6\).
- **Ik kan een noemer wortelvrij maken.**
  - Bewijs uit A2: \(\frac{1}{\sqrt{2}}=\frac{\sqrt{2}}{2}\).
  - Bewijs uit B2: opgave 3 (\(\frac{1}{\sqrt{2}}\), \(\frac{5}{\sqrt{5}}\), \(\frac{2}{\sqrt{3}}\)).
- **Ik kan machten met gehele exponenten berekenen, schatten en getallen in wetenschappelijke schrijfwijze noteren.**
  - Bewijs uit B1: opgave 4 (\(2^3\)), opgave 3 (breuken als wortel).
  - Bewijs uit B2: opgaven 4 en 5; opgave 2 (\(\sqrt{3^2}\) en \(\sqrt{(-7)^2}\)); A2 (schatten van \(\sqrt{50}\)).
