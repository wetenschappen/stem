# Effect van schaalverandering

Leerplandoel: LPD 8 · Effect van schaalverandering (*II-WisS''-d*, 2e graad doorstroomfinaliteit B+S'').  
Geldt voor: 2e graad doorstroomfinaliteit · B+S'' (5 uur), 3e jaar.  
**Lesbestand:** `src/lessons/schaalverandering.js` · **Route:** `/stem/lessen/schaalverandering/`  
**Tijd:** A 15 min · B 30 min · C 5 min

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen:** schrift, potlood en een rekenmachine (handig voor de decimalen).
- **Optioneel:** een vierkant en een kubus als concreet materiaal (papier, blokje) om de schaalverandering te tonen.
- **Niet nodig:** handboek, leerlingentoestellen of aparte werkbladen.

## A1 · Voorkennis

**Vraag 1 (met de berekening `3^2` als figuur).** Een vierkant heeft zijde \(3\ \text{cm}\). Bereken de oppervlakte. De zijde wordt dubbel zo lang. Hoe groot is de nieuwe oppervlakte?

*Modelantwoord:* De oppervlakte is \(3\cdot 3=3^2=9\ \text{cm}^2\). De nieuwe zijde is \(6\ \text{cm}\), dus de nieuwe oppervlakte is \(6^2=36\ \text{cm}^2=4\cdot 9\ \text{cm}^2\). De oppervlakte wordt 4 keer zo groot.

**Vraag 2.** Een kubus heeft ribbe \(2\ \text{cm}\). Bereken de inhoud. De ribbe wordt 3 keer zo lang. Hoe groot is de nieuwe inhoud?

*Modelantwoord:* De inhoud is \(2^3=2\cdot 2\cdot 2=8\ \text{cm}^3\). De nieuwe ribbe is \(6\ \text{cm}\), dus de nieuwe inhoud is \(6^3=216\ \text{cm}^3=27\cdot 8\ \text{cm}^3=3^3\cdot 8\ \text{cm}^3\). Het volume wordt 27 keer zo groot.

## A2 · Presentatie

1. **Titel — Effect van schaalverandering.** Ondertitel: de vorm blijft gelijk; lengte × k, oppervlakte × k², volume × k³.
2. **Denkvraag — Een foto vergroten.** Een foto van 10 cm bij 15 cm wordt vergroot met factor 2. De originele oppervlakte is 150 cm². Hoe groot is de nieuwe oppervlakte? Verdubbelt ze?
   - Onthulling: nee, de oppervlakte wordt vier keer zo groot. De nieuwe afmetingen zijn 20 cm bij 30 cm, dus \(20\cdot 30=600\ \text{cm}^2\). En \(600=4\cdot 150=2^2\cdot 150\).
3. **Stappen — Wat blijft en wat verandert?**
   - De vorm blijft gelijk: alle hoeken blijven even groot en de verhouding tussen de zijden blijft dezelfde. De figuren zijn gelijkvormig.
   - Lengte (en omtrek): wordt vermenigvuldigd met de gelijkvormigheidsfactor \(k\).
   - Oppervlakte: wordt vermenigvuldigd met \(k^2\). Elke lengte in de formule wordt \(k\) keer groter, dus twee lengten geven \(k\cdot k=k^2\).
   - Volume: wordt vermenigvuldigd met \(k^3\). Drie lengten geven \(k\cdot k\cdot k=k^3\).
4. **Uitgewerkt voorbeeld — Een foto vergroten met factor 2.**
   - \(k=2\): de foto van 10 cm bij 15 cm wordt 2 keer zo groot.
   - \(10\cdot 2=20\ \text{cm}\): nieuwe lengte.
   - \(15\cdot 2=30\ \text{cm}\): nieuwe breedte.
   - \(150\ \text{cm}^2\to 600\ \text{cm}^2=4\cdot 150\ \text{cm}^2\): de oppervlakte wordt vermenigvuldigd met \(k^2=2^2=4\).
5. **Uitgewerkt voorbeeld — Het volume van een kubus.**
   - \(k=2\): een kubus met ribbe 3 cm wordt met factor 2 vergroot.
   - \(3\cdot 2=6\ \text{cm}\): nieuwe ribbe.
   - \(3^3=27\ \text{cm}^3\): oorspronkelijke inhoud.
   - \(27\cdot 2^3=27\cdot 8=216\ \text{cm}^3\): nieuwe inhoud = oorspronkelijke inhoud × \(k^3\).
6. **Uitgewerkt voorbeeld — Omgekeerd: van oppervlakte naar de factor.**
   - \(k^2=9\): de oppervlakte wordt 9 keer groter.
   - \(k=\sqrt{9}=3\): de gelijkvormigheidsfactor is 3.
   - \(k^3=3^3=27\): het volume wordt dan 27 keer groter.
   - \(4\ \text{cm}\cdot 3=12\ \text{cm}\): elke lengte wordt 3 keer groter.
7. **Samenvatting — Onthoud.** Vorm blijft gelijk (gelijkvormig); lengte en omtrek × k; oppervlakte × k²; volume × k³. Omgekeerd: \(k=\sqrt{\text{oppervlakteverhouding}}\) en \(k=\sqrt[3]{\text{volumeverhouding}}\).

## B1 · Leerlab

De leerling typt na elke stap de uitkomst zonder eenheid. De controle vergelijkt de exacte waarde.

### Opgave 1 · Vierkant met zijde 4 cm, factor 3: `12^2` (144 cm²)

| Stap | Opgave | Juiste invoer | Uitkomst |
| :---: | --- | --- | --- |
| 1 | Bereken de nieuwe zijde: \(4\cdot 3\). | `4 * 3` | 12 |
| 2 | Bereken de nieuwe oppervlakte: \(12^2\). | `12^2` | 144 |
| 3 | Controleer met de factor: \(4^2\cdot 3^2\). | `4^2 * 3^2` | 144 |

*Typische fout:* `36` bij stap 2 (de leerling rekent \(12\cdot 3\) of vergeet te kwadrateren) of `48` bij stap 3 (de leerling telt \(16+32\) op). De oppervlakte wordt met \(k^2=3^2=9\) vermenigvuldigd: \(16\cdot 9=144\).

### Opgave 2 · Rechthoek 5 cm bij 3 cm, factor 2,5: `5 * 2.5` (12,5 cm)

| Stap | Opgave | Juiste invoer | Uitkomst |
| :---: | --- | --- | --- |
| 1 | Bereken de nieuwe lengte: \(5\cdot 2{,}5\). | `5 * 2.5` | 12,5 |
| 2 | Bereken de nieuwe breedte: \(3\cdot 2{,}5\). | `3 * 2.5` | 7,5 |
| 3 | Bereken de nieuwe oppervlakte: \((5\cdot 2{,}5)\cdot(3\cdot 2{,}5)\). | `(5 * 2.5) * (3 * 2.5)` | 93,75 |

*Typische fout:* `15` bij stap 3 (de leerling vergeet de factor en gebruikt de oorspronkelijke oppervlakte) of `37,5` (de leerling vermenigvuldigt met 2,5 in plaats van met \(2{,}5^2=6{,}25\)). Controle: \(15\cdot 6{,}25=93{,}75\ \text{cm}^2\).

### Opgave 3 · Oppervlakte wordt 9 keer groter: `sqrt(9)` (factor 3)

| Stap | Opgave | Juiste invoer | Uitkomst |
| :---: | --- | --- | --- |
| 1 | Bereken de gelijkvormigheidsfactor: \(\sqrt{9}\). | `sqrt(9)` | 3 |
| 2 | Controleer: bereken \(3^2\). | `3^2` | 9 |
| 3 | Hoeveel keer groter wordt het volume? Bereken \(3^3\). | `3^3` | 27 |

*Typische fout:* `9` bij stap 1 (de leerling neemt de oppervlakteverhouding zelf als factor) of `6` (de leerling deelt door 1,5). Omdat oppervlakte × k², is \(k=\sqrt{9}=3\); het volume wordt dan × \(3^3=27\).

### Opgave 4 · Kubus met inhoud 8 cm³, factor 2: `8 * 2^3` (64 cm³)

| Stap | Opgave | Juiste invoer | Uitkomst |
| :---: | --- | --- | --- |
| 1 | Bereken de volumefactor: \(2^3\). | `2^3` | 8 |
| 2 | Bereken de nieuwe inhoud: \(8\cdot 2^3\). | `8 * 2^3` | 64 |

*Typische fout:* `16` bij stap 2 (de leerling gebruikt de factor 2 in plaats van \(2^3=8\)). Controle: inhoud 8 cm³ betekent ribbe 2 cm; nieuwe ribbe 4 cm; \(4^3=64\ \text{cm}^3\).

## B2 · Verplichte opdrachten

**1. Rechthoek 8 cm bij 5 cm, vergroot met factor 4.**

- Nieuwe afmetingen: \(8\cdot 4=32\ \text{cm}\) en \(5\cdot 4=20\ \text{cm}\).
- Nieuwe oppervlakte: \(32\cdot 20=640\ \text{cm}^2\).
- Controle met \(k^2\): oorspronkelijke oppervlakte \(8\cdot 5=40\ \text{cm}^2\); \(40\cdot 4^2=40\cdot 16=640\ \text{cm}^2\).
- **Antwoord:** \(32\ \text{cm}\) bij \(20\ \text{cm}\); de oppervlakte is \(640\ \text{cm}^2\) (× 16).

**2. Kubus met ribbe 2 cm, vergroot met factor 4.**

- Nieuwe ribbe: \(2\cdot 4=8\ \text{cm}\).
- Nieuwe oppervlakte: \(6\cdot 8^2=6\cdot 64=384\ \text{cm}^2\). Controle: oorspronkelijk \(6\cdot 2^2=24\ \text{cm}^2\); \(24\cdot 4^2=24\cdot 16=384\ \text{cm}^2\).
- Nieuwe inhoud: \(8^3=512\ \text{cm}^3\). Controle: oorspronkelijk \(2^3=8\ \text{cm}^3\); \(8\cdot 4^3=8\cdot 64=512\ \text{cm}^3\).
- **Antwoord:** ribbe 8 cm, oppervlakte \(384\ \text{cm}^2\), inhoud \(512\ \text{cm}^3\).

**3. De oppervlakte wordt 25 keer zo groot. Bereken de factor.**

- \(k^2=25\), dus \(k=\sqrt{25}=5\).
- **Antwoord:** \(k=5\).

**4. Het volume van een kubus wordt 27 keer zo groot. Bereken de factor.**

- \(k^3=27\). Omdat \(3^3=27\), is \(k=3\).
- **Antwoord:** \(k=3\).

**5. Maquette op schaal 1 : 50; het huis is 12 m lang, 8 m breed en 6 m hoog.**

- Factor \(k=\frac{1}{50}\).
- \(12\ \text{m}=1200\ \text{cm}\to 1200:50=24\ \text{cm}\).
- \(8\ \text{m}=800\ \text{cm}\to 800:50=16\ \text{cm}\).
- \(6\ \text{m}=600\ \text{cm}\to 600:50=12\ \text{cm}\).
- **Antwoord:** de maquette is \(24\ \text{cm}\) bij \(16\ \text{cm}\) bij \(12\ \text{cm}\).

**6. Foutenanalyse: “Als een kubus met factor 2 wordt vergroot, wordt de inhoud ook 2 keer zo groot.”**

- Fout: het volume wordt vermenigvuldigd met \(k^3=2^3=8\), niet met 2.
- Voorbeeld: een kubus met ribbe 1 cm heeft inhoud \(1^3=1\ \text{cm}^3\). Na vergroting met factor 2 is de ribbe 2 cm en de inhoud \(2^3=8\ \text{cm}^3\). Dat is 8 keer zo groot.
- **Antwoord:** de leerling verwisselt de factor voor lengte (× 2) met de volumefactor (× 8).

**Criteria voor open werk (B2):**

- Bij elke opgave staat de formule met de juiste macht: × k voor lengte, × k² voor oppervlakte, × k³ voor volume.
- De controle met de oorspronkelijke waarde en de factor staat vermeld.
- Bij omgekeerde opgaven wordt de wortel of derde machtswortel berekend en gecontroleerd.
- Bij de maquette worden de eenheden eerst omgezet naar cm.

## B2 · Sneller klaar?

*Opdracht:* Een balk van \(4\ \text{cm}\) bij \(3\ \text{cm}\) bij \(2\ \text{cm}\) wordt vergroot zodat de inhoud 8 keer groter wordt. Bereken de factor, de nieuwe afmetingen en de nieuwe oppervlakte. Gebruik \(O=2(lb+bh+hl)\).

*Uitwerking:*

- Volumefactor \(=8\), dus \(k^3=8\) en \(k=2\) (want \(2^3=8\)).
- Nieuwe afmetingen: \(4\cdot 2=8\ \text{cm}\), \(3\cdot 2=6\ \text{cm}\) en \(2\cdot 2=4\ \text{cm}\).
- Oorspronkelijke oppervlakte: \(O=2(4\cdot 3+3\cdot 2+2\cdot 4)=2(12+6+8)=2\cdot 26=52\ \text{cm}^2\).
- Nieuwe oppervlakte: \(O=2(8\cdot 6+6\cdot 4+4\cdot 8)=2(48+24+32)=2\cdot 104=208\ \text{cm}^2\).
- Controle: \(208=4\cdot 52=k^2\cdot 52\). Het volume is \(8\cdot 6\cdot 4=192\ \text{cm}^3=8\cdot 24\ \text{cm}^3\).
- **Antwoord:** factor 2; afmetingen 8 cm, 6 cm en 4 cm; oppervlakte \(208\ \text{cm}^2\).

## C1 · Exitticket

**Vraag:** Een vierkant met zijde \(5\ \text{cm}\) wordt vergroot met factor \(2{,}5\). Met welk getal wordt de oppervlakte vermenigvuldigd?  
**Figuur:** de berekening `2.5^2`.  
**Juiste keuze:** **Keuze 1** — \(6{,}25\).

**Motivering:** de oppervlakte wordt vermenigvuldigd met \(k^2=2{,}5^2=6{,}25\). Controle: oorspronkelijke oppervlakte \(5^2=25\ \text{cm}^2\); nieuwe zijde \(5\cdot 2{,}5=12{,}5\ \text{cm}\); nieuwe oppervlakte \(12{,}5^2=156{,}25\ \text{cm}^2=6{,}25\cdot 25\ \text{cm}^2\).

| Keuze | Antwoord | Duiding van de fout |
| :---: | --- | --- |
| 1 | **6,25** | **Juist:** \(k^2=2{,}5^2=6{,}25\). |
| 2 | 2,5 | **Fout:** de leerling gebruikt de gelijkvormigheidsfactor k voor de oppervlakte en vergeet te kwadrateren. |
| 3 | 5 | **Fout:** de leerling neemt de oorspronkelijke zijde over en verwart die met de oppervlaktefactor. |
| 4 | 15,625 | **Fout:** de leerling gebruikt \(k^3=2{,}5^3=15{,}625\), de volumefactor in plaats van de oppervlaktefactor. |

## C2 · Doelen

- **Ik kan het effect van een gelijkvormigheidsfactor k op lengte, oppervlakte en volume bepalen.**
  - Bewijs uit B1: opgave 1 (vierkant × 3: zijde 12, oppervlakte 144), opgave 2 (rechthoek × 2,5: 12,5 bij 7,5, oppervlakte 93,75), opgave 4 (kubus × 2: volume 64).
  - Bewijs uit B2: opgaven 1, 2, 5 en de extra opgave.
  - Bewijs uit C1: oppervlaktefactor \(2{,}5^2=6{,}25\).
- **Ik kan het verschil tussen de factor k, haar kwadraat k² en haar derde macht k³ uitleggen.**
  - Bewijs uit B1: opgave 1 (stap 3: \(4^2\cdot 3^2\)), opgave 3 (k = 3, k² = 9, k³ = 27).
  - Bewijs uit B2: opgave 1, opgave 2 (24 × 16 en 8 × 64), foutenanalyse opgave 6 (2 tegenover 8).
- **Ik kan uit een oppervlakte- of volumeverhouding de gelijkvormigheidsfactor berekenen.**
  - Bewijs uit B1: opgave 3 (\(\sqrt{9}=3\)).
  - Bewijs uit B2: opgaven 3 (\(\sqrt{25}=5\)) en 4 (\(k^3=27\Rightarrow k=3\)); extra opgave (\(k^3=8\Rightarrow k=2\)).
