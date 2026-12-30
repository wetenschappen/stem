# Berekenen en tekenen met ICT

Leerplandoel: LPD 3 · Berekenen en tekenen met ICT (*II-WisS''-d*, 2e graad doorstroomfinaliteit B+S'').  
Geldt voor: 2e graad doorstroomfinaliteit · B+S'' (5 uur), 3e jaar.  
**Lesbestand:** `src/lessons/ict-berekenen-en-tekenen-2e-graad.js` · **Route:** `/stem/lessen/ict-berekenen-en-tekenen-2e-graad/`  
**Tijd:** A 15 min · B 30 min · C 5 min

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen:** schrift, potlood, ruitjespapier of een getekend assenstelsel.
- **ICT:** voor de ICT-opdrachten in B2 is één toestel per leerling of per tweetal nodig met:
  - een rekenmachine (of de GeoGebra rekenmachine: `https://www.geogebra.org/scientific`);
  - een spreadsheet (Excel, LibreOffice Calc of Google Spreadsheets);
  - GeoGebra (`https://www.geogebra.org/graphing`) of Desmos (`https://www.desmos.com/calculator`).
- **Toolbox in de lesdata:** de links naar GeoGebra rekenmachine, GeoGebra en Desmos staan klaar in de Toolbox.
- **Niet nodig:** handboek of aparte werkbladen.

## A1 · Voorkennis

**Vraag 1 (met de berekening `2 * 3 + 1` als figuur).** Voor \(f(x)=2x+1\): bereken \(f(3)\) en \(f(-1)\). Welke getallen vul je in de formule in?

*Modelantwoord:* Je vervangt \(x\) door 3 en door \((-1)\). \(f(3)=2\cdot 3+1=7\) en \(f(-1)=2\cdot(-1)+1=-2+1=-1\).

**Vraag 2.** Je wilt in een spreadsheet een tabel maken voor \(f(x)=x^2-2x\). Welke twee kolommen heb je nodig? Welke formule typ je in de tweede kolom als de x-waarde in cel A2 staat?

*Modelantwoord:* Je hebt een kolom met de x-waarden (in kolom A) en een kolom met de functiewaarden \(f(x)\) (in kolom B) nodig. In cel B2 typ je de formule `=A2^2-2*A2`. Daarna kopieer je de formule naar de cellen eronder zodat elke x-waarde automatisch meegerekend wordt.

## A2 · Presentatie

1. **Titel — Berekenen en tekenen met ICT.** Ondertitel: rekenmachine, spreadsheet en GeoGebra of Desmos.
2. **Denkvraag — Een formule in een spreadsheet.** Je typt in cel B2 de formule `=2*A2+1` en cel A2 bevat 3. Wat verschijnt in B2? Wat verandert er als A2 het getal 5 wordt?
   - Onthulling: B2 toont 7, want \(2\cdot 3+1=7\). Bij A2 = 5 toont B2 de waarde 11, want de formule verwijst naar de cel A2 en rekent automatisch opnieuw. Zo maak je in één keer een volledige tabel.
3. **Stappen — Drie hulpmiddelen en hun taak.**
   - Rekenmachine (GeoGebra wetenschappelijk): één berekening uitvoeren en een uitkomst snel controleren.
   - Spreadsheet: een tabel met veel x-waarden en bijbehorende functiewaarden berekenen met één formule. Je vult de formule één keer in en sleept ze naar beneden.
   - GeoGebra of Desmos: de grafiek van een functie tekenen, de snijpunten met de assen aflezen en je tabel controleren.
4. **Waardentabel bij \(f(x)=2x+1\):**

   | x | −2 | −1 | 0 | 1 | 2 |
   | --- | :---: | :---: | :---: | :---: | :---: |
   | f(x) | −3 | −1 | 1 | 3 | **5** |

   Berekening: \(f(2)=2\cdot 2+1=5\). In een spreadsheet typ je in B2 de formule `=2*A2+1` en sleep je de formule naar beneden.
5. **Uitgewerkt voorbeeld — \(f(x)=2x+1\).**
   - \(f(x)=2x+1\): kies enkele x-waarden voor de tabel.
   - \(f(-2)=2\cdot(-2)+1=-3\): vul \(x=-2\) in; denk aan de haakjes.
   - \(f(0)=2\cdot 0+1=1\): het snijpunt met de y-as is \((0;1)\).
   - \(f(2)=2\cdot 2+1=5\): de punten \((-2;-3)\), \((0;1)\) en \((2;5)\) liggen op één rechte.
6. **Stappen — Zo werk je met de spreadsheet en met GeoGebra.**
   - Spreadsheet: zet de x-waarden in kolom A. Typ in B2 de formule met `=`, bijvoorbeeld `=2*A2+1`, en kopieer ze naar beneden. Controleer de eerste cel met de hand.
   - GeoGebra of Desmos: typ `f(x)=2x+1` en druk op Enter. Kijk waar de rechte de y-as snijdt en controleer met je tabel.
   - Controleer de tabel: hoort bij \(x=0\) de waarde 1? Klopt de richting van de rechte met helling 2? Bij elke stap van 1 in \(x\) stijgt \(f(x)\) met 2.
   - Lees snijpunten af en bevestig ze met een berekening: \(f(x)=0\) geeft \(2x+1=0\), dus \(x=-1/2\).
7. **Stappen — Wat controleer je altijd?**
   - Reken minstens één tabelwaarde met de hand na en vergelijk met het scherm.
   - Controleer de snijpunten met de assen: \(f(0)\) is het snijpunt met de y-as; \(f(x)=0\) geeft het snijpunt met de x-as.
   - Controleer de eenheid en de afronding. Rond pas op het einde af.
8. **Samenvatting — Onthoud.** De rekenmachine rekent snel, maar je controleert het resultaat met een schatting of een handberekening. In een spreadsheet verwijst een formule naar cellen (`=2*A2+1`), zodat de tabel automatisch opnieuw rekent. In GeoGebra of Desmos teken je de grafiek en lees je snijpunten en tabelwaarden af.

## B1 · Leerlab

De leerling typt na elke stap de uitkomst zonder eenheid. De controle vergelijkt de exacte waarde.

### Opgave 1 · \(f(x)=x^2-2x\): \(f(3)\) met `3^2 - 2 * 3` (3)

| Stap | Opgave | Juiste invoer | Uitkomst |
| :---: | --- | --- | --- |
| 1 | Bereken \(3^2\). | `3^2` | 9 |
| 2 | Bereken \(2\cdot 3\). | `2 * 3` | 6 |
| 3 | Bereken \(f(3)=3^2-2\cdot 3\). | `3^2 - 2 * 3` | 3 |

*Typische fout:* `12` bij stap 3 (de leerling telt \(9+6\) op in plaats van af te trekken) of `15` (de leerling vergeet de macht te gebruiken en rekent \(3\cdot 2\cdot 3\)). In de spreadsheet zou de formule `=A2^2-2*A2` zijn.

### Opgave 2 · \(f(x)=2x+1\): \(f(-2)\) met `2 * (-2) + 1` (−3)

| Stap | Opgave | Juiste invoer | Uitkomst |
| :---: | --- | --- | --- |
| 1 | Bereken \(2\cdot(-2)\). | `2 * (-2)` | −4 |
| 2 | Bereken \(2\cdot(-2)+1\). | `2 * (-2) + 1` | −3 |

*Typische fout:* `4` bij stap 1 (de leerling vergeet het minteken: \(2\cdot 2=4\)) of `5` bij stap 2 (de leerling rekent met \(x=2\) in plaats van \(x=-2\)). Gebruik haakjes rond het negatieve getal in de rekenmachine: `2*(-2)+1`.

### Opgave 3 · Tabel \(f(x)=3x-4\) bij \(x=2\): `3 * 2 - 4` (2)

| Stap | Opgave | Juiste invoer | Uitkomst |
| :---: | --- | --- | --- |
| 1 | Bereken \(3\cdot 2\). | `3 * 2` | 6 |
| 2 | Bereken \(3\cdot 2-4\). | `3 * 2 - 4` | 2 |

*Typische fout:* `10` bij stap 2 (de leerling telt \(6+4\) op). Als de spreadsheet `=3*A2-4` toont bij A2 = 2, verwacht je 2 in de cel.

### Opgave 4 · 12,5% van 240: `12,5% * 240` (30)

| Stap | Opgave | Juiste invoer | Uitkomst |
| :---: | --- | --- | --- |
| 1 | Bereken \(240:100\). | `240 / 100` | 2,4 |
| 2 | Bereken \(12{,}5\%\cdot 240\). | `12,5% * 240` | 30 |

*Typische fout:* `12,5` of `240` (de leerling neemt het percentage of het geheel over) of `300` (de leerling telt 25% op). In een spreadsheet typ je `=12,5%*240` of `=0,125*240`; beide geven 30. Controle: 10% van 240 is 24 en 2,5% is 6, samen 30.

## B2 · Verplichte opdrachten

**1. ICT: tabel voor \(f(x)=x^2-4\) voor \(x=-3,-2,-1,0,1,2,3\).**

- Formule in de spreadsheet: in A2 staat de eerste x-waarde, in B2 typ je `=A2^2-4` en sleep je naar beneden.
- Tabel:

  | x | −3 | −2 | −1 | 0 | 1 | 2 | 3 |
  | --- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
  | f(x) | 5 | 0 | −3 | −4 | −3 | 0 | 5 |

- Handcontrole: \(f(-3)=(-3)^2-4=9-4=5\) en \(f(2)=2^2-4=4-4=0\).
- **Antwoord:** de formule is `=A2^2-4`; de tabel is symmetrisch rond \(x=0\), met minimum −4 bij \(x=0\).

**2. ICT: grafiek van \(f(x)=-x+4\) in GeoGebra of Desmos.**

- Snijpunt met de y-as: \(f(0)=-0+4=4\), dus \((0;4)\).
- Snijpunt met de x-as: \(f(x)=0\) geeft \(-x+4=0\), dus \(x=4\), dus \((4;0)\).
- Controle op de grafiek: de rechte daalt (helling −1) en snijdt de y-as 4 eenheden boven de oorsprong.
- **Antwoord:** de snijpunten zijn \((0;4)\) en \((4;0)\).

**3. ICT: tabel voor \(g(x)=3x-5\) voor \(x=0,1,2,3,4\).**

- Tabel:

  | x | 0 | 1 | 2 | 3 | 4 |
  | --- | :---: | :---: | :---: | :---: | :---: |
  | g(x) | −5 | −2 | 1 | 4 | 7 |

- In de tabel is \(g(4)=7\). Controle met een vergelijking: \(3x-5=7\), dus \(3x=12\) en \(x=4\).
- **Antwoord:** \(x=4\).

**4. Rekenmachine: 7,5% korting op een bestelling van € 1250.**

- \(7{,}5\%=0{,}075\).
- \(0{,}075\cdot 1250=93{,}75\).
- Controle met de hand: 10% van 1250 is 125; 2,5% is 31,25; \(125-31{,}25=93{,}75\).
- **Antwoord:** de korting is € 93,75.

**5. ICT: \(f(x)=x^2\) en \(g(x)=x+2\) in hetzelfde venster.**

- De grafieken snijden elkaar in twee punten: \((-1;1)\) en \((2;4)\).
- Controle: \(f(-1)=(-1)^2=1\) en \(g(-1)=-1+2=1\); \(f(2)=2^2=4\) en \(g(2)=2+2=4\).
- **Antwoord:** de snijpunten zijn \((-1;1)\) en \((2;4)\).

**6. Foutenanalyse: `=2^A2+1` in plaats van `=2*A2+1` bij A2 = 3.**

- De leerling gebruikt `^` (machtsverheffing) in plaats van `*` (vermenigvuldigen): het werkblad berekent \(2^3+1=8+1=9\) in plaats van \(2\cdot 3+1=7\).
- Bij A2 = 4 toont het werkblad \(2^4+1=16+1=17\) in plaats van \(2\cdot 4+1=9\).
- **Antwoord:** de fout is het gebruik van het machtsymbool `^`; bij A2 = 4 toont het werkblad 17.

**Criteria voor open werk (B2):**

- De spreadsheetformule staat volledig met `=` en celverwijzing (bijvoorbeeld `=A2^2-4`) en de tabel is correct ingevuld.
- Bij de grafiek staan de assen benoemd, de schaal is leesbaar en de afgelezen snijpunten zijn met de hand gecontroleerd.
- Elke ICT-uitkomst is met minstens één eigen berekening gecontroleerd.
- Bij de foutenanalyse wordt het verschil tussen `^` en `*` juist benoemd en met getallen aangetoond.

## B2 · Sneller klaar?

*Opdracht:* Maak in een spreadsheet een tabel voor de oppervlakte van een rechthoek met omtrek \(20\ \text{cm}\). Voor \(l=1,2,\ldots,9\) is \(b=10-l\) en \(A=l\cdot b\). Bereken A voor elke lengte en zoek de grootste oppervlakte.

*Uitwerking:*

- De omtrek is \(2\cdot(l+b)=20\), dus \(l+b=10\) en \(b=10-l\).
- Tabel:

  | l (cm) | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
  | --- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
  | b = 10 − l (cm) | 9 | 8 | 7 | 6 | 5 | 4 | 3 | 2 | 1 |
  | A = l · b (cm²) | 9 | 16 | 21 | 24 | **25** | 24 | 21 | 16 | 9 |

- In de spreadsheet staan bijvoorbeeld in A2 de lengte en in B2 `=10-A2`; in C2 staat `=A2*B2`.
- **Grootste oppervlakte:** \(25\ \text{cm}^2\) bij \(l=5\ \text{cm}\) en \(b=5\ \text{cm}\): een vierkant. De waarden stijgen tot \(l=5\) en dalen daarna symmetrisch.

## C1 · Exitticket

**Vraag:** In een spreadsheet staat in cel A2 het getal 3 en in cel B2 de formule `=A2^2+2*A2-5`. Welke waarde toont B2?  
**Figuur:** de berekening `3^2 + 2 * 3 - 5`.  
**Juiste keuze:** **Keuze 1** — \(10\).

**Motivering:** \(3^2+2\cdot 3-5=9+6-5=10\).

| Keuze | Antwoord | Duiding van de fout |
| :---: | --- | --- |
| 1 | **10** | **Juist:** \(9+6-5=10\). |
| 2 | 4 | **Fout:** de leerling vergeet de term `2*A2` en rekent \(9-5=4\). |
| 3 | 20 | **Fout:** de leerling draait het teken van `-5` om: \(9+6+5=20\). |
| 4 | −2 | **Fout:** de leerling draait het teken van `+2*A2` om: \(9-6-5=-2\). |

## C2 · Doelen

- **Ik kan met een spreadsheet een tabel met functiewaarden berekenen.**
  - Bewijs uit B1: opgave 1 (`=A2^2-2*A2`), opgave 3 (`=3*A2-4`), opgave 4 (`=12,5%*240`).
  - Bewijs uit B2: opgaven 1, 3 en 6; extra opgave.
  - Bewijs uit C1: de tabelwaarde bij A2 = 3 in `=A2^2+2*A2-5`.
- **Ik kan met GeoGebra of Desmos de grafiek van een functie tekenen en controleren.**
  - Bewijs uit B1: opgave 1 en 2 (functiewaarden die je op de grafiek van \(f(x)=x^2-2x\) en \(f(x)=2x+1\) controleert).
  - Bewijs uit B2: opgaven 2 en 5 (grafiek tekenen en snijpunten met de hand controleren).
- **Ik kan een ICT-resultaat controleren met een eigen berekening.**
  - Bewijs uit B1: opgave 4 (percentage met 1% als tussenstap), opgave 2 (haakjes rond −2).
  - Bewijs uit B2: opgave 2 (snijpunten met de hand), opgave 4 (7,5% van 1250), opgave 6 (fout in de formule aantonen met getallen).
