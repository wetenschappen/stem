# Sinus, cosinus en tangens

Leerplandoel: LPD 11 · Sinus, cosinus en tangens  
Geldt voor: 2e graad doorstroomfinaliteit · B+S'' (5 uur), leerplan II-WisS''-d (versie oktober 2024)  
Lesdata: `src/lessons/sinus-cosinus-tangens.js` · Route: `/stem/lessen/sinus-cosinus-tangens/`  
Bordtitel: *Hoe bereken je zijden en hoeken met sinus, cosinus en tangens?* · Tijd: A 15 min · B 30 min · C 5 min

Officiële doeltekst bij LPD 11: “De leerlingen gebruiken de goniometrische getallen sinus, cosinus en tangens in rechthoekige driehoeken om meetkundige problemen op te lossen.”

De les gebruikt uitsluitend eigen materiaal en fictieve contexten. De leerling leert eerst de drie verhoudingen SOH CAH TOA benoemen, bewijst daarna de grondformule met Pythagoras en rekent dan met de rekenmachine zijden en scherpe hoeken uit.

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen:** schrift en schrijfgerei.
- **Rekenmachine:** een rekenmachine met sin, cos en tan (en sin⁻¹, cos⁻¹, tan⁻¹ voor B2 opgave 5 en de presentatie). Zet de rekenmachine op **graden (DEG)**, niet op radialen (RAD). Voor de exacte waarden in het lab is de rekenmachine niet nodig.
- **Niet nodig:** handboek of leerlingentoestellen.
- **Toolbox:** de les heeft geen online tools.

## A1 · Voorkennis

Denktijd: 40 seconden per vraag (`thinkSeconds: 40`).

**Vraag 1 (`soh-cah-toa`)**

*Vraag:* “In een rechthoekige driehoek: welke verhouding is de sinus van een scherpe hoek? En de cosinus? En de tangens? Gebruik de woorden overstaande, aanliggende en schuine zijde.”

*Modelantwoord (volledige redenering):* Kies een scherpe hoek \(\alpha\) in een rechthoekige driehoek.
- De **overstaande zijde** is de zijde tegenover \(\alpha\) (ze raakt \(\alpha\) niet).
- De **aanliggende zijde** is de rechthoekszijde die aan \(\alpha\) grenst (niet de schuine zijde).
- De **schuine zijde** (hypotenusa) is de zijde tegenover de rechte hoek; ze is de langste zijde.

De drie verhoudingen:
- **SOH:** \(\sin\alpha = \dfrac{\text{overstaande zijde}}{\text{schuine zijde}}\)
- **CAH:** \(\cos\alpha = \dfrac{\text{aanliggende zijde}}{\text{schuine zijde}}\)
- **TOA:** \(\tan\alpha = \dfrac{\text{overstaande zijde}}{\text{aanliggende zijde}}\)

Geheugensteun: **SOH CAH TOA**. Omdat de rechthoekszijden korter zijn dan de schuine zijde, is voor een scherpe hoek \(\alpha\): \(0 < \sin\alpha < 1\) en \(0 < \cos\alpha < 1\). De tangens kan groter zijn dan 1 (bijvoorbeeld \(\tan 60^\circ \approx 1{,}73\)).

**Vraag 2 (`verhoudingen-6-8-10`)**

*Vraag:* “Een rechthoekige driehoek heeft rechthoekszijden 6 cm en 8 cm en schuine zijde 10 cm. Wat is de sinus van de hoek tegenover de zijde van 6 cm? En de cosinus van die hoek?”

*Modelantwoord (volledige redenering):* Noem \(\alpha\) de hoek tegenover de zijde van 6 cm. Voor die hoek \(\alpha\):
- de **overstaande zijde** is de zijde van 6 cm;
- de **aanliggende zijde** is de andere rechthoekszijde, 8 cm;
- de **schuine zijde** is 10 cm (tegenover de rechte hoek).

Dan is:
\[
\sin\alpha = \frac{6}{10} = \frac{3}{5} = 0{,}6 \qquad\text{en}\qquad \cos\alpha = \frac{8}{10} = \frac{4}{5} = 0{,}8
\]

Controle met Pythagoras: \(6^2 + 8^2 = 36 + 64 = 100 = 10^2\). ✓ Controle met de grondformule: \(\sin^2\alpha + \cos^2\alpha = 0{,}36 + 0{,}64 = 1\). ✓ (Er geldt ook \(\tan\alpha = \frac{6}{8} = \frac{3}{4} = 0{,}75\).)

## A2 · Presentatie

De presentatie (*Sinus, cosinus en tangens*) bestaat uit zeven dia’s:

1. **Sinus, cosinus en tangens** (titel): ondertitel “Gebruik SOH CAH TOA in rechthoekige driehoeken en de grondformule sin²α + cos²α = 1.” Overzicht van de les.

2. **Kan sin α groter zijn dan 1?** (denkvraag / `predict`): “Een rechthoekige driehoek heeft schuine zijde 10 cm en overstaande zijde 6 cm bij hoek α. Hoe groot is sin α? Kan sin α groter zijn dan 1?”
   - Berekening: \(\sin\alpha = \dfrac{\text{overstaande}}{\text{schuine}} = \dfrac{6}{10} = \dfrac{3}{5} = 0{,}6\).
   - Antwoord: nee, \(\sin\alpha\) kan niet groter zijn dan 1. De overstaande zijde is een rechthoekszijde en is dus altijd korter dan de schuine zijde (de langste zijde); de verhouding overstaande : schuine is dus altijd kleiner dan 1 (voor een scherpe hoek tussen 0 en 1). In het algemeen geldt \(-1 \le \sin\alpha \le 1\), met \(\sin\alpha = 1\) alleen bij \(\alpha = 90^\circ\).

3. **SOH CAH TOA** (definitie): term “Sinus, cosinus en tangens”. Uitleg: in een rechthoekige driehoek kies je een scherpe hoek α. De zijde tegenover α is de overstaande zijde; de zijde die aan α grenst (en niet de schuine zijde is) is de aanliggende zijde; de zijde tegenover de rechte hoek is de schuine zijde.
   - SOH: \(\sin\alpha =\) overstaande zijde / schuine zijde
   - CAH: \(\cos\alpha =\) aanliggende zijde / schuine zijde
   - TOA: \(\tan\alpha =\) overstaande zijde / aanliggende zijde
   - De schuine zijde is de langste zijde en ligt tegenover de rechte hoek.

4. **Uitgewerkt voorbeeld: hoek van 35°** (`equation-solver`): in driehoek PQR is \(\angle Q = 90^\circ\) en \(\angle P = 35^\circ\); \(PR = 8\) cm is de schuine zijde. Bereken PQ en QR.
   - \(\cos 35^\circ = \dfrac{PQ}{PR} = \dfrac{PQ}{8}\) — de aanliggende rechthoekszijde bij hoek P.
   - \(PQ = 8 \cdot \cos 35^\circ \approx 8 \times 0{,}819152 \approx 6{,}55\ \text{cm}\).
   - \(\sin 35^\circ = \dfrac{QR}{PR} = \dfrac{QR}{8}\) — QR is de overstaande rechthoekszijde bij hoek P.
   - \(QR = 8 \cdot \sin 35^\circ \approx 8 \times 0{,}573576 \approx 4{,}59\ \text{cm}\).
   - Controle met Pythagoras: \(6{,}55^2 + 4{,}59^2 \approx 42{,}9025 + 21{,}0681 = 63{,}9706 \approx 64 = 8^2\). ✓ (Met niet-afgeronde waarden: \((8\cos 35^\circ)^2 + (8\sin 35^\circ)^2 = 64\).)

5. **Uitgewerkt voorbeeld: de hoek berekenen** (`equation-solver`): in een rechthoekige driehoek is de overstaande zijde 3 cm, de aanliggende zijde 4 cm en de schuine zijde 5 cm. Bereken α.
   - \(\tan\alpha = \dfrac{\text{overstaande}}{\text{aanliggende}} = \dfrac{3}{4} = 0{,}75\) — kies de verhouding waarvan je beide zijden kent.
   - \(\alpha = \tan^{-1}(0{,}75) \approx 36{,}87^\circ\) — met de rekenmachine: tan⁻¹ of arctan (in graden).
   - Controle 1: \(\sin\alpha = \dfrac{3}{5} = 0{,}6 \Rightarrow \alpha = \sin^{-1}(0{,}6) \approx 36{,}87^\circ\).
   - Controle 2: \(\cos\alpha = \dfrac{4}{5} = 0{,}8 \Rightarrow \alpha = \cos^{-1}(0{,}8) \approx 36{,}87^\circ\).
   - Alle drie de verhoudingen geven dezelfde hoek omdat \(3^2 + 4^2 = 5^2\). ✓

6. **Bewijs van de grondformule via Pythagoras** (`steps`):
   - In een rechthoekige driehoek met rechthoekszijden \(a\) en \(b\) en schuine zijde \(c\) geldt de stelling van Pythagoras: \(a^2 + b^2 = c^2\).
   - Deel beide leden door \(c^2\) (\(c \ne 0\)): \(\dfrac{a^2}{c^2} + \dfrac{b^2}{c^2} = 1\).
   - Herschrijf als \(\left(\dfrac{a}{c}\right)^2 + \left(\dfrac{b}{c}\right)^2 = 1\).
   - Voor de hoek α tegenover \(a\) geldt \(\sin\alpha = \dfrac{a}{c}\) en \(\cos\alpha = \dfrac{b}{c}\). Daarom is \(\sin^2\alpha + \cos^2\alpha = 1\).
   - Controle met de zijden 3, 4 en 5: \(\left(\dfrac{3}{5}\right)^2 + \left(\dfrac{4}{5}\right)^2 = \dfrac{9}{25} + \dfrac{16}{25} = \dfrac{25}{25} = 1\). ✓

7. **Onthoud** (`summary`):
   - SOH: \(\sin\alpha =\) overstaande / schuine
   - CAH: \(\cos\alpha =\) aanliggende / schuine
   - TOA: \(\tan\alpha =\) overstaande / aanliggende
   - \(\sin^2\alpha + \cos^2\alpha = 1\) voor elke hoek α.
   - Zijde berekenen: vermenigvuldig de schuine zijde met \(\sin\alpha\) of \(\cos\alpha\). Hoek berekenen: gebruik \(\sin^{-1}\), \(\cos^{-1}\) of \(\tan^{-1}\).
   - Kernzin (`keyTakeaway`): “Kies altijd eerst de rechte hoek en benoem de schuine zijde; daarna kies je SOH, CAH of TOA.”

## B1 · Leerlab

Het lab **Bereken in de rechthoekige driehoek** (kaart `lab`, “Bekijk de driehoek en bereken.”) is van het type `geometry` (`GeometryLab.vue`, figuur via `GeometryFigure.vue`).
- Opdracht aan de leerling: “In de figuur is hoek B een rechte hoek en is α hoek A. Reken eerst op papier en druk daarna op Controleer.”
- **Figuur in alle vijf opgaven:** driehoek ABC met A(2; 1), B(8; 1) en C(8; 5,5); labels A, B, C; \(|AB| = 4\ \text{cm}\) (zijlabel onder AB), \(|BC| = 3\ \text{cm}\), \(|CA| = 5\ \text{cm}\); rechte hoek bij B; hoek A aangeduid met α.
  - Dus: α = hoek A, **overstaande zijde** = BC = 3 cm, **aanliggende zijde** = AB = 4 cm, **schuine zijde** = AC = 5 cm. Controle: \(3^2 + 4^2 = 9 + 16 = 25 = 5^2\). ✓
- Bij een getalopgave typt de leerling een breuk of een decimaal getal in het veld **Jouw antwoord** en drukt op **Controleer**. De controle (`checkGeometryNumber` in `src/labs/geometry.js`, die de invoer met `checkArithmeticInput` uit `src/labs/arithmetic.js` als exacte breuk evalueert) vergelijkt de **exacte waarde**: `3/5`, `6/10` en `0,6` zijn allemaal juist; een afgerond getal (bijvoorbeeld `0,67`) is fout.
- Na een fout antwoord blijft de invoer staan en verschijnt de **hint**; na een juist antwoord verschijnt de **uitleg** en klikt de leerling op **Volgende** (bij de laatste opgave: **Opnieuw**). Bij de keuzevraag klikt de leerling eerst een antwoordknop en daarna op **Controleer**.

### Opgave 1 (`sin-alpha`) · getal (number)

- **Opgave (letterlijk):** “Bereken \(\sin \alpha\) in de figuur. Typ een breuk of een decimaal getal.”
- **Wat de leerling typt:** bijvoorbeeld `3/5` of `0,6` (ook `0.6` of `6/10` is juist).
- **Juist antwoord:** **3/5** = **0,6**. De lesdata controleren met `expected: '3/5'`.
- **Redenering:** de overstaande zijde bij α is BC = 3 cm, de schuine zijde is AC = 5 cm:
  \[
  \sin\alpha = \frac{\text{overstaande zijde}}{\text{schuine zijde}} = \frac{BC}{AC} = \frac{3}{5} = 0{,}6
  \]
- **Hint in het lab:** \(\sin \alpha = \frac{\text{overstaande zijde}}{\text{schuine zijde}}\).
- **Uitleg in het lab:** “De overstaande zijde van \(\alpha\) is BC = 3 cm; de schuine zijde is AC = 5 cm. Dus \(\sin \alpha = \frac{3}{5} = 0{,}6\).”
- **Typische fout:** `4/5` (= 0,8): de leerling neemt de aanliggende zijde AB = 4 cm in plaats van de overstaande zijde BC = 3 cm (dat is de cosinus). Of `3/4` (= 0,75): de leerling deelt door de aanliggende zijde in plaats van door de schuine zijde (dat is de tangens).

### Opgave 2 (`cos-alpha`) · getal (number)

- **Opgave (letterlijk):** “Bereken \(\cos \alpha\) in de figuur. Typ een breuk of een decimaal getal.”
- **Wat de leerling typt:** bijvoorbeeld `4/5` of `0,8`.
- **Juist antwoord:** **4/5** = **0,8**. De lesdata controleren met `expected: '4/5'`.
- **Redenering:** de aanliggende zijde bij α is AB = 4 cm, de schuine zijde is AC = 5 cm:
  \[
  \cos\alpha = \frac{\text{aanliggende zijde}}{\text{schuine zijde}} = \frac{AB}{AC} = \frac{4}{5} = 0{,}8
  \]
- **Hint in het lab:** \(\cos \alpha = \frac{\text{aanliggende zijde}}{\text{schuine zijde}}\).
- **Uitleg in het lab:** “De aanliggende zijde van \(\alpha\) is AB = 4 cm; de schuine zijde is AC = 5 cm. Dus \(\cos \alpha = \frac{4}{5} = 0{,}8\).”
- **Typische fout:** `3/5` (= 0,6): de leerling neemt de overstaande zijde BC = 3 cm in plaats van de aanliggende zijde AB = 4 cm (dat is de sinus). Of `4/3` (≈ 1,33): de leerling deelt door de overstaande zijde in plaats van door de schuine zijde (dat is de tangens, en een cosinus kan nooit groter zijn dan 1).

### Opgave 3 (`tan-alpha`) · getal (number)

- **Opgave (letterlijk):** “Bereken \(\tan \alpha\) in de figuur. Typ een breuk of een decimaal getal.”
- **Wat de leerling typt:** bijvoorbeeld `3/4` of `0,75`.
- **Juist antwoord:** **3/4** = **0,75**. De lesdata controleren met `expected: '3/4'`.
- **Redenering:** de overstaande zijde bij α is BC = 3 cm, de aanliggende zijde is AB = 4 cm:
  \[
  \tan\alpha = \frac{\text{overstaande zijde}}{\text{aanliggende zijde}} = \frac{BC}{AB} = \frac{3}{4} = 0{,}75
  \]
- **Hint in het lab:** \(\tan \alpha = \frac{\text{overstaande zijde}}{\text{aanliggende zijde}}\).
- **Uitleg in het lab:** “De overstaande zijde van \(\alpha\) is BC = 3 cm; de aanliggende zijde is AB = 4 cm. Dus \(\tan \alpha = \frac{3}{4} = 0{,}75\).”
- **Typische fout:** `3/5` (= 0,6): de leerling gebruikt de schuine zijde AC = 5 cm in plaats van de aanliggende zijde (dat is de sinus). Of `4/3` (≈ 1,33): de leerling keert de breuk om en deelt de aanliggende zijde door de overstaande zijde.

### Opgave 4 (`grondformule`) · getal (number)

- **Opgave (letterlijk):** “Bereken \(\sin^2 \alpha + \cos^2 \alpha\) met de waarden uit de figuur. Typ een getal of een breuk.”
- **Wat de leerling typt:** bijvoorbeeld `1` of `25/25`.
- **Juist antwoord:** **1**. De lesdata controleren met `expected: '(3/5)^2 + (4/5)^2'`.
- **Redenering:**
  \[
  \sin^2\alpha + \cos^2\alpha = \left(\frac{3}{5}\right)^2 + \left(\frac{4}{5}\right)^2 = \frac{9}{25} + \frac{16}{25} = \frac{25}{25} = 1
  \]
  Dat is precies de grondformule \(\sin^2\alpha + \cos^2\alpha = 1\).
- **Hint in het lab:** Gebruik \(\sin \alpha = \frac{3}{5}\) en \(\cos \alpha = \frac{4}{5}\).
- **Uitleg in het lab:** “\((3/5)^2 + (4/5)^2 = 9/25 + 16/25 = 25/25 = 1\). Dat is de grondformule \(\sin^2\alpha + \cos^2\alpha = 1\).”
- **Typische fout:** `7/5` (= 1,4): de leerling telt de breuken op zonder te kwadrateren (\(\frac{3}{5} + \frac{4}{5} = \frac{7}{5}\)). Of `49/25` (= 1,96): de leerling telt eerst op en kwadrateert daarna: \((\frac{3}{5} + \frac{4}{5})^2 = (\frac{7}{5})^2 = \frac{49}{25}\). In beide gevallen past hij de volgorde van de bewerkingen verkeerd toe: eerst kwadrateren, dan optellen.

### Opgave 5 (`schuine-zijde`) · keuze (choice)

- **Opgave (letterlijk):** “Welke zijde is in de figuur de schuine zijde ten opzichte van de rechte hoek bij B?”
- **Keuzes (in volgorde):** 1. `AB` · 2. `BC` · 3. `AC` · 4. `Geen van deze`
- **Wat de leerling kiest:** **keuze 3** (`AC`), daarna op **Controleer**. Juiste index: `answerIndex: 2`.
- **Redenering:** de rechte hoek staat bij B. De schuine zijde (hypotenusa) ligt tegenover de rechte hoek en verbindt de eindpunten van de twee rechthoekszijden AB en BC: dat is de zijde AC = 5 cm.
- **Hint in het lab:** “De schuine zijde ligt tegenover de rechte hoek.”
- **Uitleg in het lab:** “De rechte hoek is bij B; de zijde tegenover B is AC. AC = 5 cm is de schuine zijde (hypotenusa).”
- **Typische fout bij de andere keuzes:**
  - Keuze 1 (**AB**) en keuze 2 (**BC**): dat zijn de twee rechthoekszijden die aan de rechte hoek B grenzen (AB = 4 cm, BC = 3 cm). Een leerling die “de zijde tegenover α” of “de langste andere zijde” kiest, verwart een rechthoekszijde met de schuine zijde. BC is bovendien de overstaande zijde van α, niet de schuine zijde.
  - Keuze 4 (**Geen van deze**): fout omdat AC wel degelijk een van de zijden is; de leerling herkent de schuine zijde niet als een van de genoemde zijden.

## B2 · Verplichte opdrachten

1. **“In een rechthoekige driehoek zijn de rechthoekszijden 5 cm en 12 cm en is de schuine zijde 13 cm. Bereken sin α, cos α en tan α voor de hoek α tegenover de zijde van 5 cm.”**

   Uitwerking: voor de hoek α tegenover de zijde van 5 cm is de **overstaande zijde** 5 cm, de **aanliggende zijde** 12 cm en de **schuine zijde** 13 cm.
   \[
   \sin\alpha = \frac{\text{overstaande}}{\text{schuine}} = \frac{5}{13} \approx 0{,}3846
   \]
   \[
   \cos\alpha = \frac{\text{aanliggende}}{\text{schuine}} = \frac{12}{13} \approx 0{,}9231
   \]
   \[
   \tan\alpha = \frac{\text{overstaande}}{\text{aanliggende}} = \frac{5}{12} \approx 0{,}4167
   \]
   Controle: \(5^2 + 12^2 = 25 + 144 = 169 = 13^2\) ✓ en \(\sin^2\alpha + \cos^2\alpha = \frac{25}{169} + \frac{144}{169} = \frac{169}{169} = 1\). ✓ Het antwoord is \(\sin\alpha = \frac{5}{13}\), \(\cos\alpha = \frac{12}{13}\), \(\tan\alpha = \frac{5}{12}\).

2. **“In een rechthoekige driehoek zijn de zijden 6 cm, 8 cm en 10 cm. Bereken sin β voor de hoek β tegenover de zijde van 8 cm.”**

   Uitwerking: controleer eerst de rechte hoek: \(6^2 + 8^2 = 36 + 64 = 100 = 10^2\), dus 10 cm is de schuine zijde en 6 cm en 8 cm zijn de rechthoekszijden. Voor β tegenover de zijde van 8 cm is de overstaande zijde 8 cm en de schuine zijde 10 cm:
   \[
   \sin\beta = \frac{\text{overstaande}}{\text{schuine}} = \frac{8}{10} = \frac{4}{5} = 0{,}8
   \]
   Controle: dan is \(\cos\beta = \frac{6}{10} = 0{,}6\) en is \(\sin^2\beta + \cos^2\beta = 0{,}64 + 0{,}36 = 1\). ✓ Het antwoord is **4/5 = 0,8**.

3. **“Gegeven: sin α = 0,6 en α is een scherpe hoek. Bereken cos α met de grondformule.”**

   Uitwerking: de grondformule zegt \(\sin^2\alpha + \cos^2\alpha = 1\).
   \[
   0{,}6^2 + \cos^2\alpha = 1 \Rightarrow 0{,}36 + \cos^2\alpha = 1 \Rightarrow \cos^2\alpha = 1 - 0{,}36 = 0{,}64
   \]
   \[
   \cos\alpha = \sqrt{0{,}64} = 0{,}8 \quad\text{(positief, want α is scherp)}
   \]
   Controle met een 3–4–5-driehoek: \(\sin\alpha = \frac{3}{5} = 0{,}6\) en \(\cos\alpha = \frac{4}{5} = 0{,}8\). Het antwoord is **cos α = 0,8**.

4. **“Een ladder van 12 m leunt tegen een muur en maakt met de grond een hoek van 35°. Bereken hoe hoog de ladder tegen de muur komt en hoe ver de voet van de muur staat. Rond af op 0,01 m.”**

   Uitwerking: de muur staat loodrecht op de grond, dus de ladder, de muur en de grond vormen een rechthoekige driehoek. De ladder is de **schuine zijde**: 12 m. De hoek tussen de ladder en de grond is \(\alpha = 35^\circ\).
   - **Hoogte tegen de muur** = de overstaande rechthoekszijde (tegenover de hoek van 35°):
     \[
     \sin 35^\circ = \frac{\text{hoogte}}{12} \Rightarrow \text{hoogte} = 12 \cdot \sin 35^\circ \approx 12 \times 0{,}573576 \approx 6{,}8829\ \text{m} \approx 6{,}88\ \text{m}
     \]
   - **Afstand van de voet tot de muur** = de aanliggende rechthoekszijde (die aan de hoek van 35° grenst):
     \[
     \cos 35^\circ = \frac{\text{afstand}}{12} \Rightarrow \text{afstand} = 12 \cdot \cos 35^\circ \approx 12 \times 0{,}819152 \approx 9{,}8298\ \text{m} \approx 9{,}83\ \text{m}
     \]
   Controle met Pythagoras: \(6{,}88^2 + 9{,}83^2 \approx 47{,}3344 + 96{,}6289 = 143{,}9633 \approx 144 = 12^2\). ✓ (Met niet-afgeronde waarden is de som exact 144.) Antwoord: **hoogte ≈ 6,88 m; afstand ≈ 9,83 m**.

5. **“In een rechthoekige driehoek zijn de overstaande zijde 7 cm en de aanliggende zijde 24 cm. Bereken de hoek α in graden, afgerond op 0,01°.”**

   Uitwerking: we kennen de overstaande en de aanliggende zijde, dus we gebruiken de tangens:
   \[
   \tan\alpha = \frac{\text{overstaande}}{\text{aanliggende}} = \frac{7}{24} \approx 0{,}291667
   \]
   \[
   \alpha = \tan^{-1}\!\left(\frac{7}{24}\right) \approx 16{,}2602^\circ \approx 16{,}26^\circ
   \]
   Controle: de schuine zijde is \(\sqrt{7^2 + 24^2} = \sqrt{49 + 576} = \sqrt{625} = 25\) cm; dan is \(\sin\alpha = \frac{7}{25} = 0{,}28\) en \(\sin^{-1}(0{,}28) \approx 16{,}26^\circ\), en \(\cos\alpha = \frac{24}{25} = 0{,}96\) en \(\cos^{-1}(0{,}96) \approx 16{,}26^\circ\). Het antwoord is **α ≈ 16,26°**.

6. **“Een leerling berekent bij een rechthoekige driehoek met schuine zijde 10 cm en aanliggende zijde 8 cm: sin α = 8/10 = 0,8. Wat is fout? Geef de juiste berekening.”**

   Wat is fout: de leerling gebruikt de **aanliggende** zijde in de sinusformule. De sinus is juist de verhouding van de **overstaande** zijde tot de schuine zijde: \(\sin\alpha = \dfrac{\text{overstaande}}{\text{schuine}}\). Met de aanliggende zijde bereken je de **cosinus**:
   \[
   \cos\alpha = \frac{\text{aanliggende zijde}}{\text{schuine zijde}} = \frac{8}{10} = \frac{4}{5} = 0{,}8
   \]

   Juiste berekening: bereken eerst de overstaande rechthoekszijde met Pythagoras:
   \[
   \text{overstaande} = \sqrt{10^2 - 8^2} = \sqrt{100 - 64} = \sqrt{36} = 6\ \text{cm}
   \]
   Dan is
   \[
   \sin\alpha = \frac{\text{overstaande}}{\text{schuine}} = \frac{6}{10} = \frac{3}{5} = 0{,}6
   \]
   Controle: \(\sin^2\alpha + \cos^2\alpha = 0{,}6^2 + 0{,}8^2 = 0{,}36 + 0{,}64 = 1\). ✓ (Er geldt ook \(\tan\alpha = \frac{6}{8} = \frac{3}{4} = 0{,}75\).)

## B2 · Sneller klaar?

**“In een rechthoekige driehoek is tan α = 3/4. Bereken sin α en cos α zonder de hoek te berekenen. Tip: kies overstaande zijde 3k en aanliggende zijde 4k.”**

Uitwerking:
- Omdat \(\tan\alpha = \dfrac{\text{overstaande}}{\text{aanliggende}} = \dfrac{3}{4}\), kies je de overstaande zijde \(= 3k\) en de aanliggende zijde \(= 4k\) (met \(k > 0\)). De werkelijke lengtes zijn een veelvoud van 3 en 4; het resultaat zal niet van \(k\) afhangen.
- Pythagoras geeft de schuine zijde:
  \[
  (\text{schuine})^2 = (3k)^2 + (4k)^2 = 9k^2 + 16k^2 = 25k^2 \Rightarrow \text{schuine} = \sqrt{25k^2} = 5k
  \]
- Dan is:
  \[
  \sin\alpha = \frac{\text{overstaande}}{\text{schuine}} = \frac{3k}{5k} = \frac{3}{5} = 0{,}6
  \]
  \[
  \cos\alpha = \frac{\text{aanliggende}}{\text{schuine}} = \frac{4k}{5k} = \frac{4}{5} = 0{,}8
  \]
- Controle: \(\tan\alpha = \dfrac{\sin\alpha}{\cos\alpha} = \dfrac{3/5}{4/5} = \dfrac{3}{4}\) ✓ en \(\sin^2\alpha + \cos^2\alpha = \dfrac{9}{25} + \dfrac{16}{25} = 1\) ✓.
- We mochten dus gewoon \(k = 1\) kiezen: de driehoek met zijden 3, 4 en 5. Het antwoord is **sin α = 3/5 = 0,6 en cos α = 4/5 = 0,8**.

## C1 · Exitticket

**Vraag:** “In een rechthoekige driehoek ABC met een rechte hoek bij B geldt: \(AB = 12\ \text{cm}\) en \(AC = 15\ \text{cm}\). Hoe groot is \(\sin \angle ACB\)?”

**Keuzes:** 1. `3/5` · 2. `4/5` · 3. `3/4` · 4. `4/3`

**Juist antwoord: keuze 2 · `4/5`** (`answerIndex: 1`).

Uitwerking:
- De rechte hoek is bij B, dus de zijde tegenover B is de schuine zijde: AC = 15 cm.
- De gevraagde hoek is \(\angle ACB\), de hoek bij C. Daarvan is de overstaande zijde AB = 12 cm (tegenover C) en de aanliggende zijde BC. Bereken BC met Pythagoras:
  \[
  BC = \sqrt{AC^2 - AB^2} = \sqrt{15^2 - 12^2} = \sqrt{225 - 144} = \sqrt{81} = 9\ \text{cm}
  \]
- Dan is:
  \[
  \sin \angle ACB = \frac{\text{overstaande zijde}}{\text{schuine zijde}} = \frac{AB}{AC} = \frac{12}{15} = \frac{4}{5} = 0{,}8
  \]
- Controle: \(AB^2 + BC^2 = 12^2 + 9^2 = 144 + 81 = 225 = 15^2\) ✓ en \(\sin^2\angle ACB + \cos^2\angle ACB = \left(\frac{4}{5}\right)^2 + \left(\frac{3}{5}\right)^2 = \frac{16}{25} + \frac{9}{25} = 1\) ✓.

Waarom de andere keuzes fout zijn:
- **Keuze 1 · 3/5:** de leerling deelt de **aanliggende** zijde BC = 9 cm door de schuine zijde AC = 15 cm: \(\frac{9}{15} = \frac{3}{5}\). Hij gebruikt de aanliggende zijde in plaats van de overstaande: dit is \(\cos \angle ACB\) (en ook \(\sin \angle BAC\)).
- **Keuze 3 · 3/4:** de leerling deelt de aanliggende zijde door de overstaande zijde: \(\frac{BC}{AB} = \frac{9}{12} = \frac{3}{4}\). Dat is de tangens van de andere scherpe hoek (\(\tan \angle BAC\)), niet de sinus van \(\angle ACB\); hij verwart de aanliggende met de overstaande zijde en gebruikt de schuine zijde niet.
- **Keuze 4 · 4/3:** de leerling deelt de overstaande zijde door de aanliggende zijde: \(\frac{AB}{BC} = \frac{12}{9} = \frac{4}{3}\). Dat is \(\tan \angle ACB\), niet \(\sin \angle ACB\): de sinus gebruikt de schuine zijde. Bovendien kan een sinus nooit groter zijn dan 1, terwijl \(\frac{4}{3} \approx 1{,}33 > 1\).

## C2 · Doelen

- **Ik kan sinus, cosinus en tangens bepalen in een rechthoekige driehoek.**
  Bewijs: A2 uitgewerkt voorbeeld (3–4–5: \(\tan\alpha = \frac{3}{4} = 0{,}75\)); B1 opgaven 1, 2 en 3 (`sin-alpha` = 3/5, `cos-alpha` = 4/5, `tan-alpha` = 3/4) en opgave 5 (`schuine-zijde`: AC); B2 opgave 1 (\(\frac{5}{13}, \frac{12}{13}, \frac{5}{12}\)) en opgave 2 (\(\sin\beta = \frac{4}{5}\)).

- **Ik kan de grondformule toepassen om een goniometrisch getal te berekenen.**
  Bewijs: A2 bewijs van de grondformule via Pythagoras (\(\frac{9}{25} + \frac{16}{25} = 1\)); B1 opgave 4 (`grondformule`: \(\frac{25}{25} = 1\)); B2 opgave 3 (\(\sin\alpha = 0{,}6 \Rightarrow \cos\alpha = 0{,}8\)); de extra opgave (\(\sin^2\alpha + \cos^2\alpha = \frac{9}{25} + \frac{16}{25} = 1\)).

- **Ik kan zijden en scherpe hoeken berekenen met behulp van sinus, cosinus en tangens.**
  Bewijs: A2 uitgewerkte voorbeelden (35°: \(PQ \approx 6{,}55\) cm en \(QR \approx 4{,}59\) cm; \(\alpha \approx 36{,}87^\circ\)); B2 opgave 4 (ladder van 12 m, 35°: hoogte ≈ 6,88 m, afstand ≈ 9,83 m), opgave 5 (\(\alpha \approx 16{,}26^\circ\)), opgave 6 (foutenanalyse: \(\sin\alpha = \frac{6}{10} = 0{,}6\)); C1 (\(\sin \angle ACB = \frac{4}{5}\)).
