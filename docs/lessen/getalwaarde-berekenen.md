# Getalwaarde van een uitdrukking

Leerplandoel: LPD 30 · Getalwaarde van een uitdrukking (*I-Wis-a*, 1e graad A-stroom).  
Geldt voor: 1e graad A-stroom (2e jaar), alle leerlingen.  
**Lesbestand:** `src/lessons/getalwaarde-berekenen.js` · **Route:** `/stem/lessen/getalwaarde-berekenen/`  
**Tijd:** A 15 min · B 30 min · C 5 min

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen:** schrift en potlood.
- **Optioneel:** een rekenmachine om één getalwaarde te controleren.
- **Niet nodig:** handboek, leerlingentoestellen of aparte werkbladen.

## A1 · Voorkennis

**Vraag 1 (met de uitdrukking `2 + 3 * 4` als figuur).** Bereken \(2+3\cdot 4\). Welke bewerking doe je eerst en waarom?

*Modelantwoord:* De uitkomst is \(14\). Je doet eerst de vermenigvuldiging: \(3\cdot 4=12\). Daarna tel je op: \(2+12=14\). Vermenigvuldigen gaat voor optellen.

**Vraag 2.** Bereken \((-3)^2\) en \(-3^2\). Zijn de uitkomsten gelijk? Leg uit.

*Modelantwoord:* \((-3)^2=(-3)\cdot(-3)=9\), want de haakjes horen bij het grondtal. Bij \(-3^2\) hoort het minteken niet bij het kwadraat: \(-3^2=-(3\cdot 3)=-9\). De uitkomsten zijn dus niet gelijk.

## A2 · Presentatie

1. **Titel — Getalwaarde van een uitdrukking.** Ondertitel: vervang elke letter door haar getal en reken in de juiste volgorde.
2. **Denkvraag — Eerst haakjes rond een negatief getal.** Wat is de getalwaarde van \(3x+1\) voor \(x=-2\)?
   - Onthulling: \(3\cdot(-2)+1=-6+1=-5\). Rond een negatief getal altijd haakjes: \(3\cdot(-2)\), niet \(3\cdot -2\).
3. **Stappen — Zo bereken je een getalwaarde.**
   - Schrijf de uitdrukking opnieuw met haakjes rond elk negatief getal: \(3x^2-2x+1\) voor \(x=-2\) wordt \(3\cdot(-2)^2-2\cdot(-2)+1\).
   - Reken eerst alle machten uit: \((-2)^2=(-2)\cdot(-2)=4\).
   - Reken daarna de vermenigvuldigingen uit: \(3\cdot 4=12\) en \(-2\cdot(-2)=+4\).
   - Reken ten slotte op van links naar rechts: \(12+4+1=17\).
4. **Uitgewerkt voorbeeld — \(3x^2-2x+1\) voor \(x=-2\).**
   - \(3x^2-2x+1\): de uitdrukking met de letter \(x\).
   - \(3\cdot(-2)^2-2\cdot(-2)+1\): vervang \(x\) door \((-2)\), met haakjes.
   - \(3\cdot 4+4+1\): \((-2)^2=4\) en \(-2\cdot(-2)=+4\).
   - \(12+4+1=17\): de getalwaarde is 17.
5. **Uitgewerkt voorbeeld — \(2a+3b\) voor \(a=4\) en \(b=-5\).**
   - \(2a+3b\): vervang \(a\) door 4 en \(b\) door \((-5)\).
   - \(2\cdot 4+3\cdot(-5)\): zet haakjes rond \(-5\).
   - \(8+(-15)\): bereken de vermenigvuldigingen.
   - \(8-15=-7\): de getalwaarde is \(-7\).
6. **Formules uit de context.**
   - Oppervlakte van een rechthoek: \(O=l\cdot b\). Voor \(l=7\) en \(b=3{,}5\) is \(O=7\cdot 3{,}5=24{,}5\ \text{cm}^2\).
   - Volume van een balk: \(V=l\cdot b\cdot h\). Voor \(l=4\), \(b=2{,}5\) en \(h=3\) is \(V=4\cdot 2{,}5\cdot 3=30\ \text{cm}^3\).
   - Controleer altijd de eenheid: een oppervlakte in \(\text{cm}^2\), een volume in \(\text{cm}^3\).
7. **Samenvatting — Onthoud.** Vervang elke letter door haar getal met haakjes rond negatieve getallen; machten vóór vermenigvuldigingen vóór optellen en aftrekken; schrijf bij een context de eenheid.

## B1 · Leerlab

De leerling typt na elke stap de uitkomst. Het lab controleert de **exacte waarde**: `24,5`, `24.5` en `49/2` zijn allemaal juist voor \(24{,}5\). Een afgeronde waarde zoals `24` is fout. Een negatief getal mag ook met het minteken `−` getypt worden.

### Opgave 1 · `3 * (-2)^2 - 2 * (-2) + 1` (getalwaarde 17)

| Stap | Opgave | Juiste invoer | Uitkomst |
| :---: | --- | --- | --- |
| 1 | Bereken \((-2)^2\). | `(-2)^2` | 4 |
| 2 | Bereken \(3\cdot 4\). | `3 * 4` | 12 |
| 3 | Bereken \(3\cdot 4-2\cdot(-2)+1\). | `3 * 4 - 2 * (-2) + 1` | 17 |

*Typische fout:* bij stap 1 typt de leerling `-4`. Dat gebeurt als men alleen \(2^2=4\) uitrekent en het minteken ervoor laat staan; door de haakjes is \((-2)^2=(-2)\cdot(-2)=+4\). Bij stap 3 is `12` een typische fout als de leerling vergeet dat \(-2\cdot(-2)=+4\) en de term weglaat of als \(12-4+1=9\) rekent.

### Opgave 2 · `2 * 4 + 3 * (-5)` (getalwaarde −7)

| Stap | Opgave | Juiste invoer | Uitkomst |
| :---: | --- | --- | --- |
| 1 | Bereken \(2\cdot 4\). | `2 * 4` | 8 |
| 2 | Bereken \(3\cdot(-5)\). | `3 * (-5)` | −15 |
| 3 | Bereken \(2\cdot 4+3\cdot(-5)\). | `2 * 4 + 3 * (-5)` | −7 |

*Typische fout:* `23` bij stap 3 (de leerling telt \(8+15\) op in plaats van \(8+(-15)\)) of `7` (een minteken wordt vergeten). Positief maal negatief is negatief: \(3\cdot(-5)=-15\).

### Opgave 3 · `7 * 3,5` (oppervlakte 24,5 cm²)

| Stap | Opgave | Juiste invoer | Uitkomst |
| :---: | --- | --- | --- |
| 1 | Vervang \(l=7\) en \(b=3{,}5\) in \(O=l\cdot b\) en bereken. Typ de uitkomst in cm² zonder eenheid. | `7 * 3,5` | 24,5 |

*Typische fout:* `10,5` (de leerling telt \(7+3{,}5\) op in plaats van te vermenigvuldigen) of `21` (de leerling vergeet de \(0{,}5\): \(7\cdot 3=21\)). Controle: \(7\cdot 3=21\) en \(7\cdot 0{,}5=3{,}5\), samen \(21+3{,}5=24{,}5\).

### Opgave 4 · `3^2 + 2 * 3 + 1` (getalwaarde 16)

| Stap | Opgave | Juiste invoer | Uitkomst |
| :---: | --- | --- | --- |
| 1 | Bereken \(x^2+2x+1\) voor \(x=3\). | `3^2 + 2 * 3 + 1` | 16 |
| 2 | Bereken \((x+1)^2\) voor \(x=3\). | `(3 + 1)^2` | 16 |

*Typische fout:* `12` bij stap 1 (de leerling rekent \(9+3\) en vergeet \(+1\)) of `8` bij stap 2 (de leerling kwadrateert alleen 3 en telt 1 op in plaats van eerst \(3+1=4\) uit te rekenen). Beide uitdrukkingen geven voor \(x=3\) hetzelfde resultaat: 16.

## B2 · Verplichte opdrachten

**1. Getalwaarde van \(4x-7\) voor \(x=5\) en voor \(x=-2\).**

- Voor \(x=5\): \(4\cdot 5-7=20-7=13\).
- Voor \(x=-2\): \(4\cdot(-2)-7=-8-7=-15\).
- **Antwoord:** 13 en −15.

**2. Getalwaarde van \(x^2-3x\) voor \(x=-4\).**

- \((-4)^2-3\cdot(-4)=16-(-12)=16+12=28\).
- **Antwoord:** 28. (Met `-4^2` zou je \(-16\) krijgen; de haakjes zijn noodzakelijk.)

**3. Getalwaarde van \(2a+3b\) voor \(a=-4\) en \(b=3\).**

- \(2\cdot(-4)+3\cdot 3=-8+9=1\).
- **Antwoord:** 1.

**4. Volume van een balk met \(l=4\ \text{cm}\), \(b=2{,}5\ \text{cm}\) en \(h=3\ \text{cm}\).**

- \(V=l\cdot b\cdot h=4\cdot 2{,}5\cdot 3=10\cdot 3=30\).
- **Antwoord:** het volume is \(30\ \text{cm}^3\).

**5. Foutenanalyse: \(3x^2\) voor \(x=-2\) als \(3\cdot(-2)^2=3\cdot(-4)=-12\).**

- De leerling schrijft \((-2)^2=-4\). Dat is fout: door de haakjes is \((-2)^2=(-2)\cdot(-2)=4\).
- Verbetering: \(3\cdot(-2)^2=3\cdot 4=12\).
- **Antwoord:** de juiste getalwaarde is 12; de fout zit in het kwadrateren van het negatieve getal.

**6. Vergelijk \((a+b)^2\) en \(a^2+b^2\) voor \(a=3\) en \(b=-5\).**

- \((a+b)^2=(3+(-5))^2=(-2)^2=4\).
- \(a^2+b^2=3^2+(-5)^2=9+25=34\).
- De uitkomsten zijn niet gelijk. In \((a+b)^2\) zit ook de kruisterm \(2ab=2\cdot 3\cdot(-5)=-30\): \(a^2+2ab+b^2=9-30+25=4\).

**Criteria voor open werk (B2):**

- Bij elke opgave staat de vervanging met haakjes rond negatieve getallen.
- De machten zijn eerst berekend, daarna de vermenigvuldigingen en pas dan optellen/aftrekken.
- Elke uitkomst is exact en er staat een eenheid waar het om een oppervlakte of volume gaat.
- Bij de foutenanalyse worden de fout én de verbeterde berekening benoemd.

## B2 · Sneller klaar?

*Opdracht:* Een vierkant heeft zijde \(s\) in cm. De oppervlakte is \(s^2\) en de omtrek is \(4s\). Bereken beide voor \(s=2{,}5\) en voor \(s=4\). Leg uit waarom de oppervlakte sneller toeneemt dan de omtrek.

*Uitwerking:*

- Voor \(s=2{,}5\): oppervlakte \(s^2=2{,}5^2=6{,}25\ \text{cm}^2\); omtrek \(4s=4\cdot 2{,}5=10\ \text{cm}\).
- Voor \(s=4\): oppervlakte \(s^2=4^2=16\ \text{cm}^2\); omtrek \(4s=4\cdot 4=16\ \text{cm}\).
- De zijde wordt \(k=4:2{,}5=1{,}6\) keer groter. De omtrek wordt \(10\cdot 1{,}6=16\ \text{cm}\): ook 1,6 keer groter. De oppervlakte wordt \(6{,}25\cdot 1{,}6^2=6{,}25\cdot 2{,}56=16\ \text{cm}^2\): 2,56 keer groter.
- Besluit: de omtrek groeit evenredig met de zijde (\(4s\)), de oppervlakte groeit met het kwadraat van de zijde (\(s^2\)).

## C1 · Exitticket

**Vraag:** Bereken de getalwaarde van \(2x^2+3x-1\) voor \(x=-3\).  
**Figuur:** de uitdrukking `2 * (-3)^2 + 3 * (-3) - 1`.  
**Juiste keuze:** **Keuze 1** — \(8\).

**Motivering:** \(2\cdot(-3)^2+3\cdot(-3)-1=2\cdot 9+(-9)-1=18-9-1=8\).

| Keuze | Antwoord | Duiding van de fout |
| :---: | --- | --- |
| 1 | **8** | **Juist:** \(2\cdot 9+(-9)-1=18-9-1=8\). |
| 2 | 26 | **Fout:** de leerling rekent \(3\cdot(-3)=+9\) in plaats van \(-9\) (tekenfout) en krijgt \(18+9-1=26\). |
| 3 | −28 | **Fout:** de leerling rekent \((-3)^2=-9\) in plaats van \(9\) (het minteken niet bij het grondtal) en krijgt \(-18-9-1=-28\). |
| 4 | 10 | **Fout:** de leerling rekent \(-1\) als \(+1\) en krijgt \(18-9+1=10\). |

## C2 · Doelen

- **Ik kan een getal invullen voor een letter, met haakjes rond negatieve getallen.**
  - Bewijs uit B1: opgave 1, stap 1 en stap 3 (haakjes rond `(-2)`); opgave 2, stap 2 en 3 (haakjes rond `(-5)`).
  - Bewijs uit B2: opgaven 1, 2, 3 en 6; foutenanalyse opgave 5.
  - Bewijs uit C1: de juiste invoer `2 * (-3)^2 + 3 * (-3) - 1` en de vier keuzes.
- **Ik kan de getalwaarde berekenen met de juiste volgorde van bewerkingen.**
  - Bewijs uit B1: opgave 1 (macht → vermenigvuldiging → optellen), opgave 4 (haakjes eerst).
  - Bewijs uit B2: opgaven 1, 2, 4 en 5.
- **Ik kan een formule met de getalwaarde gebruiken om een oppervlakte of een volume te berekenen.**
  - Bewijs uit B1: opgave 3 (\(O=l\cdot b=7\cdot 3{,}5=24{,}5\ \text{cm}^2\)).
  - Bewijs uit B2: opgave 4 (\(V=30\ \text{cm}^3\)) en de extra opgave (oppervlakte en omtrek van een vierkant).
