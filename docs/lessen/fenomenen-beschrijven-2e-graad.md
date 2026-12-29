# Fenomenen beschrijven met wiskundige modellen

Leerplandoel: LPD 1 · Fenomenen beschrijven (*II-WisS''-d*, 2e graad doorstroomfinaliteit B+S'').  
Geldt voor: 2e graad doorstroomfinaliteit · B+S'' (5 uur), 3e jaar.  
**Lesbestand:** `src/lessons/fenomenen-beschrijven-2e-graad.js` · **Route:** `/stem/lessen/fenomenen-beschrijven-2e-graad/`  
**Tijd:** A 15 min · B 30 min · C 5 min

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen:** schrift, potlood en lat (voor de tabel en eventueel een schets van de grafiek).
- **Optioneel:** rekenmachine of GeoGebra/Desmos voor de controle van een formule.
- **Niet nodig:** handboek, leerlingentoestellen of aparte werkbladen.

## A1 · Voorkennis

**Vraag 1 (met de berekening `6 * 4 + 15` als figuur).** Een sportzaal kost € 15 vast plus € 6 per uur. Hoeveel kost 4 uur? Welke formule past bij de prijs \(p\) in functie van het aantal uren \(t\)?

*Modelantwoord:* \(6\cdot 4+15=24+15=39\). Vier uur kost € 39. De formule is \(p(t)=6t+15\): € 15 vast en € 6 per uur. Dat is een lineair verband.

**Vraag 2.** Een rechthoek heeft een vaste oppervlakte van \(24\ \text{cm}^2\). Bereken de breedte als de lengte \(6\ \text{cm}\) is en als de lengte \(8\ \text{cm}\) is. Wat gebeurt er met de breedte als de lengte groter wordt?

*Modelantwoord:* Bij \(l=6\ \text{cm}\): \(b=24:6=4\ \text{cm}\). Bij \(l=8\ \text{cm}\): \(b=24:8=3\ \text{cm}\). Het product \(l\cdot b=24\ \text{cm}^2\) blijft gelijk: als de lengte groter wordt, wordt de breedte kleiner. Dat is een omgekeerd evenredig verband \(b=\frac{24}{l}\).

## A2 · Presentatie

1. **Titel — Fenomenen beschrijven.** Ondertitel: van een situatie naar een formule, een tabel en een grafiek.
2. **Denkvraag — Een taxirit.** Een taxirit kost € 3 startprijs en € 2 per kilometer. Hoeveel betaal je voor 10 km? En voor 20 km? Verdubbelt de prijs als de rit verdubbelt?
   - Onthulling: 10 km: \(2\cdot 10+3=23\) euro. 20 km: \(2\cdot 20+3=43\) euro. De prijs verdubbelt niet (23 wordt 43), want de startprijs van € 3 blijft er altijd bij. Het model is de lineaire functie \(f(x)=2x+3\) met \(x\) het aantal km.
3. **Stappen — Welk model past bij welk fenomeen?**
   - Lineair verband: een vaste startwaarde plus een vast bedrag per eenheid, \(f(x)=ax+b\). Voorbeelden: taxirit, abonnement, zaalverhuur.
   - Kwadratisch verband: de grootheid verandert met het kwadraat, \(f(x)=ax^2+bx+c\). Voorbeelden: de hoogte van een vallend voorwerp \(h(t)=20t-5t^2\), de vorm van een brugboog.
   - Omgekeerd evenredig verband: het product van twee grootheden blijft constant, \(f(x)=c/x\). Voorbeelden: vaste oppervlakte \(l\cdot b=60\), tijd \(=\) afstand : snelheid.
   - Verhouding of percentage: gemiddelde snelheid \(=\) afstand : tijd; korting \(=\) percentage × prijs.
4. **Waardentabel bij de taxirit** — \(f(x)=2x+3\):

   | x (km) | 0 | 2 | 4 | 6 | 8 |
   | --- | :---: | :---: | :---: | :---: | :---: |
   | f(x) (euro) | 3 | 7 | 11 | 15 | **19** |

   Berekening: \(f(8)=2\cdot 8+3=19\). Per 2 km komt er € 4 bij. De grafiek is een rechte die de y-as snijdt in \((0;3)\).
5. **Uitgewerkt voorbeeld — de taxirit.**
   - \(f(x)=2x+3\): \(x\) is het aantal km, \(f(x)\) is de prijs in euro.
   - \(f(8)=2\cdot 8+3=19\): een rit van 8 km kost € 19.
   - \(2x+3=25\): welke afstand hoort bij € 25? Stel de vergelijking op.
   - \(2x=22\Rightarrow x=11\): voor € 25 rijd je 11 km.
6. **Uitgewerkt voorbeeld — een vallend voorwerp.**
   - \(h(t)=20t-5t^2\): \(h\) is de hoogte in meter, \(t\) de tijd in seconde.
   - \(h(3)=20\cdot 3-5\cdot 3^2\): vervang \(t\) door 3.
   - \(h(3)=60-45\): \(20\cdot 3=60\) en \(5\cdot 3^2=5\cdot 9=45\).
   - \(h(3)=15\ \text{m}\): na 3 seconden is het voorwerp 15 m hoog.
7. **Stappen — Van fenomeen naar formule, tabel en grafiek.**
   - Benoem de twee grootheden en hun eenheden.
   - Zoek het type verband: vaste startwaarde (lineair), kwadraat (kwadratisch), constant product (omgekeerd evenredig) of verhouding?
   - Stel de formule op en controleer de eenheden.
   - Maak een tabel en zet de punten in een assenstelsel.
   - Lees af of bereken en sluit af met een antwoordzin met eenheid.
8. **Samenvatting — Onthoud.** Lineair \(f(x)=ax+b\); kwadratisch \(f(x)=ax^2+bx+c\); omgekeerd evenredig \(f(x)=c/x\); verhouding \(=\) afstand : tijd.

## B1 · Leerlab

De leerling typt na elke stap de uitkomst zonder eenheid. De controle vergelijkt de exacte waarde.

### Opgave 1 · Taxirit van 8 km: `2 * 8 + 3` (19 euro)

| Stap | Opgave | Juiste invoer | Uitkomst |
| :---: | --- | --- | --- |
| 1 | Bereken de ritprijs zonder starttarief: \(2\cdot 8\). | `2 * 8` | 16 |
| 2 | Tel de startprijs erbij: \(2\cdot 8+3\). | `2 * 8 + 3` | 19 |

*Typische fout:* `18` bij stap 2 (de leerling vergeet de startprijs van € 3) of `48` (de leerling vermenigvuldigt ook de startprijs: \(2\cdot 8\cdot 3=48\)). Het model is \(f(x)=2x+3\): alleen het aantal km wordt met 2 vermenigvuldigd.

### Opgave 2 · Rechthoek met vaste oppervlakte: `60 / 12` (5 cm)

| Stap | Opgave | Juiste invoer | Uitkomst |
| :---: | --- | --- | --- |
| 1 | Bereken de breedte: \(60:12\). | `60 / 12` | 5 |
| 2 | Controleer: bereken \(l\cdot b=12\cdot 5\). | `12 * 5` | 60 |

*Typische fout:* `72` bij stap 1 (de leerling telt \(60+12\) op) of `48` (trekt af). De oppervlakte is het product van lengte en breedte, dus je deelt de oppervlakte door de lengte: \(b=60:12=5\).

### Opgave 3 · Vallend voorwerp: `20 * 3 - 5 * 3^2` (15 m)

| Stap | Opgave | Juiste invoer | Uitkomst |
| :---: | --- | --- | --- |
| 1 | Bereken \(3^2\). | `3^2` | 9 |
| 2 | Bereken \(20\cdot 3\). | `20 * 3` | 60 |
| 3 | Bereken \(20\cdot 3-5\cdot 3^2\). | `20 * 3 - 5 * 3^2` | 15 |

*Typische fout:* `45` bij stap 3 (de leerling denkt \(60-15\), omdat hij \(5\cdot 3=15\) rekent en de macht vergeet) of `75` (de leerling telt \(60+45\) op). Reken eerst de macht uit: \(3^2=9\), dan \(5\cdot 9=45\) en pas dan \(60-45=15\).

### Opgave 4 · Gemiddelde snelheid: `240 / 3` (80 km/u)

| Stap | Opgave | Juiste invoer | Uitkomst |
| :---: | --- | --- | --- |
| 1 | Bereken \(240:3\). | `240 / 3` | 80 |
| 2 | Controleer: bereken \(80\cdot 3\). | `80 * 3` | 240 |

*Typische fout:* `720` bij stap 1 (de leerling vermenigvuldigt in plaats van te delen). Gemiddelde snelheid is een verhouding: afstand gedeeld door tijd.

## B2 · Verplichte opdrachten

**1. Taxibedrijf: € 4 startprijs en € 1,50 per km.**

- Formule: \(p(x)=1{,}5x+4\) (\(x\) in km, \(p(x)\) in euro).
- Voor 10 km: \(p(10)=1{,}5\cdot 10+4=15+4=19\) euro.
- Voor € 25: \(1{,}5x+4=25\), dus \(1{,}5x=21\) en \(x=14\) km.
- Controle: \(p(14)=1{,}5\cdot 14+4=21+4=25\) euro.
- **Antwoord:** 19 euro voor 10 km; 14 km voor € 25.

**2. Rechthoek met oppervlakte 72 cm².**

- Formule: \(b=\frac{72}{l}\) (omgekeerd evenredig, want \(l\cdot b=72\)).
- Bij \(l=9\ \text{cm}\): \(b=72:9=8\ \text{cm}\).
- Bij \(l=12\ \text{cm}\): \(b=72:12=6\ \text{cm}\).
- Als de lengte halveert (bijvoorbeeld van 18 cm naar 9 cm), verdubbelt de breedte: \(b(18)=72:18=4\ \text{cm}\) en \(b(9)=8\ \text{cm}\).
- **Antwoord:** 8 cm en 6 cm; de breedte verdubbelt als de lengte halveert.

**3. Vallende bal: \(h(t)=45-5t^2\) (meter, \(t\) in seconden).**

- \(h(2)=45-5\cdot 2^2=45-5\cdot 4=45-20=25\ \text{m}\).
- \(h(3)=45-5\cdot 3^2=45-5\cdot 9=45-45=0\ \text{m}\).
- De bal raakt de grond wanneer \(h(t)=0\), dus na \(t=3\) seconden.
- **Antwoord:** \(h(2)=25\ \text{m}\), \(h(3)=0\ \text{m}\); de bal raakt de grond na 3 s.

**4. Treinkaart van € 18 met 4% prijsstijging.**

- 4% van 18: \(0{,}04\cdot 18=0{,}72\) euro.
- Nieuwe prijs: \(18+0{,}72=18{,}72\) euro.
- Vermenigvuldigingsfactor: \(1+0{,}04=1{,}04\); controle: \(18\cdot 1{,}04=18{,}72\).
- **Antwoord:** € 18,72; de factor is 1,04.

**5. Foutenanalyse: “Bij \(f(x)=3x+5\) verdubbelt \(f(x)\) als \(x\) verdubbelt.”**

- \(f(2)=3\cdot 2+5=11\).
- \(f(4)=3\cdot 4+5=17\).
- Verdubbelen van \(f(2)\) geeft \(2\cdot 11=22\), maar \(f(4)=17\). De bewering is dus fout.
- Waarom? \(f(2x)=3\cdot(2x)+5=6x+5\), terwijl \(2\cdot f(x)=2\cdot(3x+5)=6x+10\). De constante 5 wordt bij \(f(2x)\) niet verdubbeld.
- **Antwoord:** niet waar; de constante term veroorzaakt dat het verband niet recht evenredig is.

**6. Twee sportclubs vergelijken.**

- Club A: \(A(x)=5x+25\) (€ 25 inschrijving + € 5 per les).
- Club B: \(B(x)=3x+45\) (€ 45 inschrijving + € 3 per les).
- Gelijkstellen: \(5x+25=3x+45\), dus \(2x=20\) en \(x=10\).
- Bij 10 lessen: \(A(10)=5\cdot 10+25=75\) euro en \(B(10)=3\cdot 10+45=75\) euro.
- Controle: bij 6 lessen is A \(= 55\) euro en B \(= 63\) euro (A goedkoper); bij 12 lessen is A \(= 85\) euro en B \(= 81\) euro (B goedkoper).
- **Antwoord:** bij 10 lessen kosten ze evenveel (€ 75); vanaf meer dan 10 lessen is B goedkoper.

**Criteria voor open werk (B2):**

- Elke opgave begint met het juiste model (lineair, kwadratisch, omgekeerd evenredig of verhouding).
- De formule, de invulling met haakjes waar nodig en de uitkomst met eenheid staan er volledig.
- De oplossing is gecontroleerd door terug te vullen of met een tweede waarde.
- Bij de foutenanalyse staat de juiste formule voor \(f(2x)\) en \(2f(x)\).

## B2 · Sneller klaar?

*Opdracht:* De remweg van een auto is bij benadering \(s=0{,}01v^2\) (in meter), met \(v\) in km/u. Bereken de remweg bij 40, 60 en 80 km/u. Wat gebeurt er met de remweg als de snelheid verdubbelt van 40 naar 80 km/u?

*Uitwerking:*

- \(v=40\): \(s=0{,}01\cdot 40^2=0{,}01\cdot 1600=16\ \text{m}\).
- \(v=60\): \(s=0{,}01\cdot 60^2=0{,}01\cdot 3600=36\ \text{m}\).
- \(v=80\): \(s=0{,}01\cdot 80^2=0{,}01\cdot 6400=64\ \text{m}\).
- De snelheid verdubbelt (40 → 80) en de remweg wordt \(64:16=4\) keer groter. Dat past bij het kwadratisch model: \(2^2=4\).

## C1 · Exitticket

**Vraag:** Een boog heeft de vorm \(y=-0{,}5x^2+4x\) (\(x\) en \(y\) in meter). Hoe hoog is de boog bij \(x=4\ \text{m}\)?  
**Figuur:** de berekening `-0.5 * 4^2 + 4 * 4`.  
**Juiste keuze:** **Keuze 1** — \(8\ \text{m}\).

**Motivering:** \(y=-0{,}5\cdot 4^2+4\cdot 4=-0{,}5\cdot 16+16=-8+16=8\ \text{m}\).

| Keuze | Antwoord | Duiding van de fout |
| :---: | --- | --- |
| 1 | **8 m** | **Juist:** \(-0{,}5\cdot 16+16=-8+16=8\). |
| 2 | 24 m | **Fout:** de leerling vergeet het minteken bij \(-0{,}5\) en rekent \(8+16=24\). |
| 3 | 14 m | **Fout:** de leerling vergeet te kwadrateren: \(-0{,}5\cdot 4+16=-2+16=14\). |
| 4 | −8 m | **Fout:** de leerling berekent alleen \(-0{,}5\cdot 4^2=-8\) en vergeet de term \(4x=16\). |

## C2 · Doelen

- **Ik kan een fenomeen herkennen als lineair, kwadratisch, omgekeerd evenredig of een verhouding.**
  - Bewijs uit B1: opgave 1 (lineair), opgave 2 (omgekeerd evenredig), opgave 3 (kwadratisch), opgave 4 (verhouding).
  - Bewijs uit B2: opgaven 1–6; extra opgave.
- **Ik kan bij een fenomeen de passende formule opstellen en een waarde berekenen.**
  - Bewijs uit B1: opgave 1 (\(f(8)=19\)), opgave 3 (\(h(3)=15\)).
  - Bewijs uit B2: opgaven 1–4 (formules \(p(x)=1{,}5x+4\), \(b=72/l\), \(h(t)=45-5t^2\), factor 1,04).
  - Bewijs uit C1: \(y=-0{,}5\cdot 4^2+4\cdot 4=8\ \text{m}\).
- **Ik kan formule, tabel, grafiek en betekenis in een context met elkaar vergelijken.**
  - Bewijs uit B1: opgave 2 (tabelwaarde 60 controleert de formule \(l\cdot b=60\)) en opgave 4 (controle \(80\cdot 3=240\)).
  - Bewijs uit B2: opgave 2 (halveren/verdubbelen), opgave 5 (foutenanalyse van \(f(2x)\) en \(2f(x)\)), opgave 6 (twee formules vergelijken).
