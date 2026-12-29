# Reële getallen ordenen

Leerplandoel: LPD 6 · Reële getallen ordenen (*II-WisS''-d*, 2e graad doorstroomfinaliteit B+S'').  
Geldt voor: 2e graad doorstroomfinaliteit · B+S'' (5 uur), 3e jaar.  
**Lesbestand:** `src/lessons/reele-getallen-ordenen.js` · **Route:** `/stem/lessen/reele-getallen-ordenen/`  
**Tijd:** A 15 min · B 30 min · C 5 min

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen:** schrift, potlood en een lat voor de getallenas.
- **Optioneel:** rekenmachine om een vierkantswortel te controleren.
- **Niet nodig:** handboek, leerlingentoestellen of aparte werkbladen.

## A1 · Voorkennis

**Vraag 1 (met de berekening `22/7` als figuur).** Zet \(\frac{1}{3}\) en \(\frac{22}{7}\) om naar een decimaal getal (afgerond op drie decimalen). Welk van de twee is groter?

*Modelantwoord:* \(\frac{1}{3}=0{,}333\ldots\approx 0{,}333\) en \(\frac{22}{7}=3{,}142857\ldots\approx 3{,}143\). Dus is \(\frac{22}{7}\) groter. Merk op: \(\frac{22}{7}\approx 3{,}143\) is iets groter dan \(\pi\approx 3{,}14159\).

**Vraag 2.** Bereken \(12^2\), \(13^2\) en \(14^2\). Tussen welke twee opeenvolgende gehele getallen ligt \(\sqrt{170}\)?

*Modelantwoord:* \(12^2=144\), \(13^2=169\) en \(14^2=196\). Omdat \(144<170<196\) is \(12<\sqrt{170}<13\) (numeriek ongeveer 13,04).

## A2 · Presentatie

1. **Titel — Reële getallen ordenen.** Ondertitel: breuken, decimalen, wortels en π op één getallenas.
2. **Denkvraag — Is √2 groter of kleiner dan 1,5?**
   - Onthulling: \(1{,}5^2=2{,}25\) en \(2{,}25>2\), dus \(\sqrt{2}<1{,}5\). Ook \(1{,}4^2=1{,}96<2\), dus \(1{,}4<\sqrt{2}\). Daarom ligt \(\sqrt{2}\) tussen 1,4 en 1,5.
3. **Stappen — Rationale en irrationale getallen.**
   - Een rationaal getal kun je als breuk van twee gehele getallen schrijven: \(1/3\), \(0{,}75=3/4\), \(-5\), \(\sqrt{9}=3\). De decimale vorm is eindig of repeterend.
   - Een irrationaal getal kun je niet als zo'n breuk schrijven: \(\sqrt{2}\), \(\pi\). De decimale vorm is niet eindig en niet repeterend.
   - De reële getallen zijn alle getallen op de getallenas: de rationale en de irrationale samen.
   - Ordenen doe je met \(<\) (kleiner dan), \(>\) (groter dan), \(\le\) (kleiner dan of gelijk aan) en \(\ge\) (groter dan of gelijk aan).
4. **Vergelijking — Positieve en negatieve getallen.**
   - Positieve getallen: bij positieve getallen bewaart kwadrateren de orde: als \(0<a<b\), dan is \(a^2<b^2\). Daarom mag je uit \(a^2<b^2\) besluiten dat \(a<b\) voor \(a,b\ge 0\). Voorbeeld: \(1{,}4^2=1{,}96<2<2{,}25=1{,}5^2\), dus \(1{,}4<\sqrt{2}<1{,}5\).
   - Negatieve getallen: bij negatieve getallen keert de orde om: \(-5<-4\), maar \((-5)^2=25>16=(-4)^2\). Om \(-\sqrt{20}\) te plaatsen: \(4^2=16<20<25=5^2\), dus \(4<\sqrt{20}<5\) en dus \(-5<-\sqrt{20}<-4\). Voorbeeld: \(-\sqrt{20}\approx -4{,}47\) ligt tussen −5 en −4.
5. **Uitgewerkt voorbeeld — √2 situeren.**
   - \(1{,}4^2=1{,}96\): kwadraat van de ondergrens.
   - \(1{,}5^2=2{,}25\): kwadraat van de bovengrens.
   - \(1{,}96<2<2{,}25\): het getal 2 ligt tussen beide kwadraten.
   - \(1{,}4<\sqrt{2}<1{,}5\): voor positieve getallen bewaart kwadrateren de orde.
6. **Uitgewerkt voorbeeld — −√20 situeren.**
   - \(4^2=16\) en \(5^2=25\).
   - \(16<20<25\Rightarrow 4<\sqrt{20}<5\): √20 ligt tussen 4 en 5.
   - \(-5<-\sqrt{20}<-4\): vermenigvuldig met −1, dan keert de ongelijkheid om. \(-\sqrt{20}\approx -4{,}47\).
7. **Stappen — Plaatsen en vergelijken op de getallenas.**
   - Ken de veelgebruikte waarden: \(\sqrt{2}\approx 1{,}414\); \(\pi\approx 3{,}14159\); \(22/7\approx 3{,}142857\); \(1/3\approx 0{,}333\).
   - Vergelijk met kwadraten: \(1{,}4^2=1{,}96<2<2{,}25=1{,}5^2\), dus \(1{,}4<\sqrt{2}<1{,}5\).
   - Voor negatieve getallen: bepaal eerst de positieve wortel en keer daarna de orde om.
   - Controleer: een kleiner getal ligt links op de getallenas.
8. **Samenvatting — Onthoud.** Voor \(a,b\ge 0\) geldt: \(a<b\) geeft \(a^2<b^2\), en omgekeerd. Voor negatieve getallen keert de ongelijkheid om bij kwadrateren. Zoek bij “tussen welke gehele getallen” het paar \(n^2<x<(n+1)^2\).

## B1 · Leerlab

De leerling typt na elke stap de uitkomst zonder eenheid. De controle vergelijkt de exacte waarde. Breuken mogen als `3/4` getypt worden; decimalen met komma of punt.

### Opgave 1 · √2 situeren: `1.4^2` (1,96)

| Stap | Opgave | Juiste invoer | Uitkomst |
| :---: | --- | --- | --- |
| 1 | Bereken \(1{,}4^2\). | `1.4^2` | 1,96 |
| 2 | Bereken \(1{,}5^2\). | `1.5^2` | 2,25 |

*Typische fout:* `1,16` (de leerling telt \(1+0{,}4^2\)) of `2,8` (de leerling verdubbelt 1,4). \(1{,}4^2=1{,}4\cdot 1{,}4=1{,}96\). Omdat \(1{,}96<2<2{,}25\) ligt √2 tussen 1,4 en 1,5.

### Opgave 2 · Grootste gehele getal kleiner dan √30: `5^2` (25)

| Stap | Opgave | Juiste invoer | Uitkomst |
| :---: | --- | --- | --- |
| 1 | Bereken \(5^2\). | `5^2` | 25 |
| 2 | Bereken \(6^2\). | `6^2` | 36 |
| 3 | Grootste gehele getal kleiner dan √30. | `5` | 5 |

*Typische fout:* `6` bij stap 3 (de leerling ziet dat 30 tussen 25 en 36 ligt en neemt het bovenste getal) of `25` (de leerling geeft het kwadraat in plaats van het getal). Omdat \(25<30<36\), is \(5<\sqrt{30}<6\) (\(\sqrt{30}\approx 5{,}48\)); het grootste gehele getal kleiner dan √30 is 5.

### Opgave 3 · Kleinste gehele getal groter dan √50: `7^2` (49)

| Stap | Opgave | Juiste invoer | Uitkomst |
| :---: | --- | --- | --- |
| 1 | Bereken \(7^2\). | `7^2` | 49 |
| 2 | Bereken \(8^2\). | `8^2` | 64 |
| 3 | Kleinste gehele getal groter dan √50. | `8` | 8 |

*Typische fout:* `7` bij stap 3 (de leerling kiest het onderste getal). Omdat \(49<50<64\), is \(7<\sqrt{50}<8\) (\(\sqrt{50}\approx 7{,}07\)); het kleinste gehele getal groter dan √50 is 8.

### Opgave 4 · \(-\sqrt{20}\): `4^2` (16)

| Stap | Opgave | Juiste invoer | Uitkomst |
| :---: | --- | --- | --- |
| 1 | Bereken \(4^2\). | `4^2` | 16 |
| 2 | Bereken \(5^2\). | `5^2` | 25 |
| 3 | Typ het rechtergrenseinde van \(-5<-\sqrt{20}<-4\). | `-4` | −4 |

*Typische fout:* `-5` bij stap 3 (de leerling verwisselt het linkse en het rechtse grenseinde) of `4` (de leerling vergeet het minteken). \(-\sqrt{20}\approx -4{,}47\) ligt tussen −5 en −4; het grotere gehele grenseinde is −4.

## B2 · Verplichte opdrachten

**1. Orden: \(-\sqrt{9}\), \(-2{,}5\), \(\frac{1}{2}\), \(\sqrt{4}\), \(\frac{7}{3}\).**

- \(-\sqrt{9}=-3\); \(-2{,}5\); \(\frac{1}{2}=0{,}5\); \(\sqrt{4}=2\); \(\frac{7}{3}=2{,}333\ldots\)
- Stijgende volgorde: \(-\sqrt{9}<-2{,}5<\frac{1}{2}<\sqrt{4}<\frac{7}{3}\).
- **Antwoord:** \(-\sqrt{9}<-2{,}5<\frac{1}{2}<\sqrt{4}<\frac{7}{3}\).

**2. Een vierkant terras heeft oppervlakte 41 m². Tussen welke opeenvolgende gehele getallen ligt de zijlengte √41?**

- \(6^2=36\) en \(7^2=49\).
- \(36<41<49\), dus \(6<\sqrt{41}<7\).
- **Antwoord:** tussen 6 en 7 (√41 ≈ 6,40).

**3. Tussen welke opeenvolgende gehele getallen ligt \(-\sqrt{30}\)?**

- \(5^2=25\) en \(6^2=36\).
- \(25<30<36\), dus \(5<\sqrt{30}<6\).
- Vermenigvuldig met −1: de ongelijkheid keert om: \(-6<-\sqrt{30}<-5\).
- **Antwoord:** tussen −6 en −5 (−√30 ≈ −5,48).

**4. Ligt √7 tussen 2,6 en 2,7?**

- \(2{,}6^2=6{,}76\) en \(2{,}7^2=7{,}29\).
- \(6{,}76<7<7{,}29\), dus \(2{,}6<\sqrt{7}<2{,}7\).
- **Antwoord:** ja (√7 ≈ 2,65).

**5. Plaatsen en ordenen: \(-\sqrt{4}\), \(-\frac{1}{2}\), \(0\), \(\frac{1}{3}\), \(\sqrt{2}\), \(\pi\), \(\frac{22}{7}\).**

- Numerieke waarden: \(-2\); \(-0{,}5\); \(0\); \(0{,}333\ldots\); \(\sqrt{2}\approx 1{,}414\); \(\pi\approx 3{,}14159\); \(22/7\approx 3{,}142857\).
- Let op: \(\pi<22/7\), want \(3{,}14159\ldots<3{,}142857\ldots\)
- **Antwoord:** \(-\sqrt{4}<-\frac{1}{2}<0<\frac{1}{3}<\sqrt{2}<\pi<\frac{22}{7}\).

**6. Foutenanalyse: “\(\sqrt{16}<x<\sqrt{25}\), dus x kan 20 zijn.”**

- \(\sqrt{16}=4\) en \(\sqrt{25}=5\), dus de voorwaarde is \(4<x<5\). Het getal 20 ligt niet tussen 4 en 5.
- De leerling gebruikte de getallen onder de wortel (16 en 25) in plaats van de wortels zelf (4 en 5).
- Voor de negatieve variant: \(-\sqrt{25}=-5\) en \(-\sqrt{16}=-4\), dus het interval is \(-5<x<-4\). Het getal \(-20\) ligt daar niet tussen, want \(-20<-5\). Merk op dat de orde omkeert: \(-\sqrt{25}<-\sqrt{16}\) hoewel \(25>16\).
- **Antwoord:** 20 is fout; voor de eerste ongelijkheid geldt \(x\in]4;5[\). \(-20\) ligt niet tussen \(-5\) en \(-4\).

**Criteria voor open werk (B2):**

- Bij elke vergelijking staan de kwadraten van de grenzen genoteerd.
- Bij negatieve getallen wordt de ongelijkheid omgekeerd en dat wordt expliciet vermeld.
- Bij de ordening staan de approximatieve waarden of de kwadraten als verantwoording.
- Bij de foutenanalyse wordt de fout in de redenering én het juiste interval gegeven.

## B2 · Sneller klaar?

*Opdracht:* Voor welke positieve getallen \(x\) is \(\sqrt{x}>x\)? En voor welke positieve getallen is \(\sqrt{x}<x\)? Test met \(x=\frac{1}{4}\), \(x=1\), \(x=4\) en \(x=9\) en verklaar.

*Uitwerking:*

- \(x=\frac{1}{4}\): \(\sqrt{\frac{1}{4}}=\frac{1}{2}>\frac{1}{4}\).
- \(x=1\): \(\sqrt{1}=1\).
- \(x=4\): \(\sqrt{4}=2<4\).
- \(x=9\): \(\sqrt{9}=3<9\).
- **Antwoord:** voor \(0<x<1\) is \(\sqrt{x}>x\); voor \(x=1\) is \(\sqrt{x}=x\); voor \(x>1\) is \(\sqrt{x}<x\).
- Verklaring: noem \(y=\sqrt{x}\), dan is \(x=y^2\). Als \(0<y<1\), dan is \(y^2<y\), dus \(x<y=\sqrt{x}\). Als \(y>1\), dan is \(y^2>y\), dus \(x>y=\sqrt{x}\).

## C1 · Exitticket

**Vraag:** Tussen welke twee opeenvolgende gehele getallen ligt \(-\sqrt{40}\)?  
**Figuur:** geen figuur; alle gegevens staan in de vraag.  
**Juiste keuze:** **Keuze 1** — Tussen \(-7\) en \(-6\).

**Motivering:** \(6^2=36\) en \(7^2=49\), dus \(36<40<49\) en \(6<\sqrt{40}<7\) (\(\sqrt{40}\approx 6{,}32\)). Vermenigvuldig met −1: de ongelijkheid keert om: \(-7<-\sqrt{40}<-6\).

| Keuze | Antwoord | Duiding van de fout |
| :---: | --- | --- |
| 1 | **Tussen −7 en −6** | **Juist:** \(-\sqrt{40}\approx -6{,}32\) ligt tussen −7 en −6. |
| 2 | Tussen −6 en −5 | **Fout:** de leerling vergeet dat de orde omkeert bij negatieve getallen en plaatst −6,32 rechts van −6. |
| 3 | Tussen 6 en 7 | **Fout:** de leerling laat het minteken weg en lokaliseert \(\sqrt{40}\) in plaats van \(-\sqrt{40}\). |
| 4 | Tussen −49 en −36 | **Fout:** de leerling neemt de kwadraten 36 en 49 als grenzen voor het negatieve getal (\(-49<-40<-36\)) en trekt daaruit verkeerd besluit dat \(-\sqrt{40}\) tussen −49 en −36 ligt; hij neemt de wortel van de grenzen niet. |

## C2 · Doelen

- **Ik kan rationale en irrationale getallen onderscheiden en herkennen.**
  - Bewijs uit A1: 1/3 en 22/7 zijn rationale getallen; 22/7 benadert π.
  - Bewijs uit A2: de vergelijking tussen rationale getallen (1/3, 0,75, −5, √9 = 3) en irrationale getallen (√2, π).
  - Bewijs uit B2: opgave 5 (de waarden van √2, π en 22/7 vergelijken).
- **Ik kan reële getallen ordenen met symbolen en op de getallenas plaatsen.**
  - Bewijs uit B1: opgave 1–4 (tussen welke opeenvolgende gehele getallen, inclusief negatief).
  - Bewijs uit B2: opgaven 1, 2, 3, 4 en 5.
  - Bewijs uit C1: de juiste keuze tussen −7 en −6.
- **Ik kan twee getallen vergelijken door te kwadrateren of af te ronden.**
  - Bewijs uit B1: opgave 1 (\(1{,}4^2=1{,}96<2<2{,}25=1{,}5^2\)), opgave 2 (\(5^2=25<30<36=6^2\)), opgave 3 (\(7^2=49<50<64=8^2\)).
  - Bewijs uit B2: opgaven 2, 3, 4 (2,6² = 6,76 < 7 < 7,29 = 2,7²) en foutenanalyse opgave 6.
