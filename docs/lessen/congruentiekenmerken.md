# Congruentiekenmerken van driehoeken

Leerplandoel: LPD 24 · Congruentiekenmerken van driehoeken  
Geldt voor: 1e graad A-stroom, leerplan I-Wis-a (Wiskunde 1ste graad A-stroom · D/2024/13.758/017 · versie oktober 2024)  
Lesdata: `src/lessons/congruentiekenmerken.js` · Route: `/stem/lessen/congruentiekenmerken/`  
Bordtitel: *Hoe bewijs je dat twee driehoeken congruent zijn?* · Tijd: A 15 min · B 30 min · C 5 min

Het leerplandoel luidt: «De leerlingen passen congruentiekenmerken van driehoeken toe.»

- **Les-id:** `congruentiekenmerken`
- **Labtype:** `geometry` (4 opgaven: 4 keuzevragen)
- **Toolbox:** de les heeft geen online tools
- **Bron:** alle voorbeelden, opdrachten en figuren zijn eigen materiaal.

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen:** schrift en schrijfgerei (potlood, lat of geodriehoek om de figuren in het schrift te tekenen).
- **Niet nodig:** handboek, rekenmachine, leerlingentoestellen of aparte werkbladen. Alle getallen zijn exact gekozen; er zijn geen afrondingen nodig.

## A1 · Voorkennis

Elke vraag krijgt 40 seconden denktijd. Het modelantwoord wordt klassikaal besproken.

### Vraag 1 (`congruent-betekenis`)

**Vraag:** Wanneer zijn twee figuren congruent? Welk symbool gebruik je?

**Modelantwoord:** Twee figuren zijn congruent als ze precies dezelfde vorm en grootte hebben: alle overeenkomstige zijden en hoeken zijn even groot. Je kunt de ene figuur door verschuiven, draaien of spiegelen op de andere leggen. Het symbool is ≅, bijvoorbeeld △ABC ≅ △DEF. Let op de volgorde: A hoort bij D, B bij E en C bij F.

**Volledige redenering:**

- **Zelfde vorm én zelfde grootte:** elke zijde van de ene figuur is even lang als de overeenkomstige zijde van de andere figuur, en elke hoek is even groot als de overeenkomstige hoek.
- **Bewegingen die congruentie bewaren:** verschuiven (transleren), draaien (roteren) en spiegelen. Je kunt de ene figuur dus letterlijk op de andere leggen.
- **Notatie:** △ABC ≅ △DEF. De volgorde van de letters is belangrijk: A ↔ D, B ↔ E, C ↔ F. Daaruit volgt AB = DE, BC = EF en CA = FD, en ∠A = ∠D, ∠B = ∠E, ∠C = ∠F.
- **Tegenvoorbeeld van niet-congruent:** de driehoeken met zijden 3, 4, 5 cm en 6, 8, 10 cm hebben dezelfde vorm (ze zijn gelijkvormig) maar niet dezelfde grootte: ze zijn niet congruent.

### Vraag 2 (`twee-zijden-hoek`)

**Vraag:** Je kent van twee driehoeken twee zijden en de ingesloten hoek. Kun je besluiten dat ze congruent zijn? Waarom?

**Modelantwoord:** Ja, als de overeenkomstige twee zijden even lang zijn en de hoek ertussen even groot is, zijn de driehoeken congruent: dat is het kenmerk ZHZ. De derde zijde ligt dan vast, want de twee cirkelbogen met de gegeven stralen snijden in precies één punt.

**Volledige redenering:**

- Gegeven: \(AB = DE\), \(AC = DF\) en \(\angle A = \angle D\) (de hoek tussen de twee gegeven zijden).
- Teken eerst AB en de hoek bij A. Zet daarna de passerpunt in A en teken een boog met straal AC: C ligt op die boog op het tweede been van de hoek. Er is precies één snijpunt: de lengten van AB en AC en de grootte van de ingesloten hoek leggen C volledig vast.
- Daardoor is ook de derde zijde BC eenduidig bepaald. De twee driehoeken hebben dezelfde twee zijden en dezelfde ingesloten hoek, dus ze zijn congruent: **ZHZ** (zijde-hoek-zijde).
- Let op: de hoek moet **tussen** de twee gegeven zijden liggen. Twee zijden en een niet-ingesloten hoek (ZZH) volstaan niet (zie B2 opgave 5 en de onthoudregel).

## A2 · Presentatie

De presentatie bestaat uit negen dia’s:

1. **Titel — Congruentiekenmerken van driehoeken.**  
   Onderschrift: *Herken ZZZ, ZHZ, HZH en ZZ90° en gebruik het symbool ≅.*

2. **Denkvraag — Twee gelijke zijden: genoeg?**  
   Vraag: *Twee driehoeken hebben twee gelijke zijden. Zijn ze daarmee congruent?*  
   Antwoord (na onthulling): *Nee. Als de ingesloten hoek verschilt, is de derde zijde verschillend. Je hebt een derde gegeven nodig: de derde zijde (ZZZ), de ingesloten hoek (ZHZ), twee hoeken met de ingesloten zijde (HZH) of een rechte hoek met schuine zijde en rechthoekszijde (ZZ90°).*  
   Waarom niet? Voorbeeld met twee zijden van 5 cm:
   - Hoek tussen de zijden 60°: de twee zijden van 5 cm en de hoek van 60° geven een gelijkzijdige driehoek; de derde zijde is ook 5 cm (alle hoeken 60°).
   - Hoek tussen de zijden 90°: de derde zijde is de schuine zijde van een rechthoekige driehoek: \(\sqrt{5^2 + 5^2} = \sqrt{25 + 25} = \sqrt{50} \approx 7{,}07\ \text{cm}\).
   - Zelfde twee zijden (5 cm en 5 cm), maar verschillende derde zijde (5 cm tegenover ongeveer 7,07 cm): de driehoeken zijn niet congruent. Het derde gegeven bepaalt dus of er congruentie is.

3. **Definitie — Congruente driehoeken.**  
   Term: **Congruente driehoeken** — *Twee driehoeken zijn congruent als alle overeenkomstige zijden en hoeken even groot zijn. Je schrijft △ABC ≅ △DEF: de volgorde geeft de overeenkomst aan (A ↔ D, B ↔ E, C ↔ F).*  
   Voorwaarden:
   - Overeenkomstige zijden zijn even lang.
   - Overeenkomstige hoeken zijn even groot.
   - Je kunt de ene driehoek door verschuiven, draaien of spiegelen op de andere leggen.  
   Toelichting: de volgorde in de notatie is essentieel. △ABC ≅ △DEF betekent AB = DE, BC = EF en CA = FD; ∠A = ∠D, ∠B = ∠E en ∠C = ∠F.

4. **Eigenschappen — De vier congruentiekenmerken.**
   - **ZZZ:** Drie overeenkomstige zijden zijn even lang.
   - **ZHZ:** Twee zijden en de ingesloten hoek zijn gelijk.
   - **HZH:** Twee hoeken en de ingesloten zijde zijn gelijk.
   - **ZZ90°:** Bij twee rechthoekige driehoeken zijn de schuine zijde en één rechthoekszijde gelijk.
   - **Niet voldoende:** Twee zijden en een niet-ingesloten hoek (ZZH) of alleen drie even grote hoeken bewijzen geen congruentie.  
   Toelichting bij «niet voldoende»:
   - Twee gelijke hoeken (AA) leggen alleen de vorm vast, niet de grootte: driehoeken met zijden 3, 4, 5 cm en 6, 8, 10 cm hebben gelijke hoeken (beide zijn rechthoekig met dezelfde scherpe hoeken) maar verschillende zijden; ze zijn gelijkvormig, niet congruent.
   - ZZH (twee zijden en een niet-ingesloten hoek) kan twee verschillende driehoeken opleveren (zie B2 opgave 5).

5. **Waarom werken de kenmerken?** (stappen)
   - **ZZZ:** met de drie zijlengtes snijden de twee cirkelbogen met de gegeven stralen elkaar in precies één punt. De driehoek ligt volledig vast.
   - **ZHZ:** twee zijden en de ingesloten hoek leggen het derde hoekpunt vast; daardoor is ook de derde zijde bepaald.
   - **HZH:** de derde hoek is 180° − de som van de twee gegeven hoeken. De ingesloten zijde tussen de twee gegeven hoeken legt daarna de grootte vast.
   - **ZZ90°:** met de schuine zijde c en één rechthoekszijde a volgt de andere rechthoekszijde uit Pythagoras: b² = c² − a². Daarna zijn alle drie zijden gelijk.
   - Elk kenmerk bepaalt de hele driehoek: vorm én grootte.

6. **Uitgewerkt voorbeeld: overeenkomstige gegevens** (stap per stap):
   - \(\triangle ABC \cong \triangle DEF\) — «De volgorde van de letters geeft de overeenkomst aan.» Concreet: A ↔ D, B ↔ E, C ↔ F.
   - \(AB = DE = 6\ \text{cm}\) — «Overeenkomstige zijden zijn even lang.»
   - \(\angle B = \angle E = 90^\circ\) — «Overeenkomstige hoeken zijn even groot.» De rechte hoek ligt bij B en E.
   - \(AC = DF = 10\ \text{cm}\) — «De schuine zijde komt overeen met de schuine zijde.» (AC ligt tegenover ∠B, DF tegenover ∠E.)
   - Aanvullende berekening: BC en EF zijn de andere rechthoekszijden. Met de stelling van Pythagoras: \(BC^2 = AC^2 - AB^2 = 10^2 - 6^2 = 100 - 36 = 64\), dus \(BC = \sqrt{64} = 8\ \text{cm}\). Evenzo is \(EF = 8\ \text{cm}\). De twee driehoeken hebben dus de rechthoekszijden 6 cm en 8 cm en de schuine zijde 10 cm: ze zijn congruent volgens ZZ90° (en ook volgens ZZZ: 6 = 6, 8 = 8, 10 = 10).

7. **Stappenplan — Zo herken je het juiste kenmerk.**
   - Markeer in beide driehoeken de gegevens: streepjes voor gelijke zijden, boogjes voor gelijke hoeken, een vierkantje voor 90°.
   - Drie zijden gekend? → ZZZ.
   - Twee zijden en de hoek daartussen? → ZHZ.
   - Twee hoeken en de zijde daartussen? → HZH.
   - Twee rechthoekige driehoeken met gelijke schuine zijde en één rechthoekszijde? → ZZ90°.
   - Let op de volgorde van de letters in △ABC ≅ △DEF: A hoort bij D, B bij E en C bij F.  
   Toelichting: tel eerst welke gegevens je van beide driehoeken kent (3 zijden? 2 zijden + ingesloten hoek? 2 hoeken + ingesloten zijde? rechte hoek + schuine zijde + rechthoekszijde?). Kies dan het kenmerk dat precies bij die gegevens past en schrijf de congruentie in de juiste lettervolgorde.

8. **Vergelijking — Congruent en gelijkvormig.**  
   - **Congruent (≅):** zelfde vorm en zelfde grootte. Alle overeenkomstige zijden en hoeken zijn even groot. Bewijs met ZZZ, ZHZ, HZH of ZZ90°. Voorbeeld: △ABC ≅ △DEF betekent AB = DE, BC = EF en CA = FD.
   - **Gelijkvormig:** zelfde vorm, maar niet noodzakelijk dezelfde grootte. Overeenkomstige hoeken zijn even groot en de zijden zijn evenredig. Een vergroting of verkleining geeft een gelijkvormige figuur. Voorbeeld: «Driehoeken met zijden 3, 4, 5 en 6, 8, 10 zijn gelijkvormig maar niet congruent.»
   - Uitgewerkt: \(\frac{6}{3} = 2\), \(\frac{8}{4} = 2\), \(\frac{10}{5} = 2\): alle zijden zijn in dezelfde verhouding 2 vergroot. De hoeken blijven gelijk: \(3^2 + 4^2 = 9 + 16 = 25 = 5^2\) (rechthoekig) en \(6^2 + 8^2 = 36 + 64 = 100 = 10^2\) (ook rechthoekig, met dezelfde scherpe hoeken). De zijden verschillen, dus de driehoeken zijn gelijkvormig (factor 2) maar niet congruent.

9. **Samenvatting — Onthoud.**
   - ZZZ: drie overeenkomstige zijden gelijk.
   - ZHZ: twee zijden en de ingesloten hoek gelijk.
   - HZH: twee hoeken en de ingesloten zijde gelijk.
   - ZZ90°: rechthoekige driehoeken met gelijke schuine zijde en één gelijke rechthoekszijde.
   - △ABC ≅ △DEF: let op de volgorde van de hoekpunten.  
   Kernzin: *ZZH (twee zijden en een niet-ingesloten hoek) is geen congruentiekenmerk.*

## B1 · Leerlab

Het lab is van het type `geometry` en bestaat uit **4 keuzevragen**. Bij elke opgave bekijkt de leerling twee figuren (`congruence`: twee driehoeken met gegeven zijden, hoeken of rechte hoeken), kiest een van de vier antwoorden — in het scherm genummerd 1 tot 4: 1 = ZZZ, 2 = ZHZ, 3 = HZH, 4 = ZZ90° — en drukt op **Controleer**. Na een fout antwoord volgt de hint; na een juist antwoord de uitleg.

| Opgave | Gegevens | Juiste antwoord |
| --- | --- | --- |
| 1 · `zzz-5-6-7` | drie zijden: 5 cm, 6 cm, 7 cm | keuze 1 · ZZZ |
| 2 · `zhz-4-6-50` | zijden 4 cm en 6 cm + ingesloten hoek 50° | keuze 2 · ZHZ |
| 3 · `hzh-60-70` | hoeken 60° en 70° + ingesloten zijde 5 cm | keuze 3 · HZH |
| 4 · `zz90-6-10` | rechthoekig; rechthoekszijde 6 cm en schuine zijde 10 cm | keuze 4 · ZZ90° |

### Opgave 1 (`zzz-5-6-7`) · keuzevraag

- **Figuur:** `congruence` met twee driehoeken; zijlabels in ABC: 5 cm, 6 cm, 7 cm; in DEF: 5 cm, 6 cm, 7 cm. Beschrijving: «Twee driehoeken ABC en DEF. Van elke driehoek zijn de drie zijden gegeven: 5 cm, 6 cm en 7 cm.»
- **Opgave:** Van twee driehoeken zijn de zijden gegeven. Zijn de driehoeken congruent? Welk congruentiekenmerk gebruik je?
- **Wat de leerling kiest:** **keuze 1 · ZZZ** (`answerIndex: 0`).
- **Redenering:** \(AB = DE = 5\ \text{cm}\), \(BC = EF = 6\ \text{cm}\) en \(CA = FD = 7\ \text{cm}\). Alle drie de paren overeenkomstige zijden zijn even lang. Controle of de driehoek kan bestaan: \(5 + 6 = 11 > 7\), \(5 + 7 = 12 > 6\), \(6 + 7 = 13 > 5\). Dus \(\triangle ABC \cong \triangle DEF\) volgens **ZZZ**.
- **Hint:** Je kent van beide driehoeken alle drie de zijden.
- **Uitleg na juist antwoord:** AB = DE = 5 cm, BC = EF = 6 cm en CA = FD = 7 cm. De drie overeenkomstige zijden zijn gelijk: \(\triangle ABC \cong \triangle DEF\) volgens ZZZ.
- **Waarom de foute keuzes typisch zijn:**
  - **Keuze 2 · ZHZ:** de leerling denkt dat je met drie zijden «ook de hoek kent» en dus ZHZ mag gebruiken. ZHZ vereist echter dat de ingesloten hoek gegeven is; hier zijn geen hoeken gegeven. Het directe kenmerk is ZZZ (de hoeken volgen pas uit de zijden).
  - **Keuze 3 · HZH:** er zijn geen hoeken gegeven; HZH kan niet toegepast worden.
  - **Keuze 4 · ZZ90°:** er is geen rechte hoek gegeven. Bovendien is de driehoek niet eens rechthoekig: \(5^2 + 6^2 = 25 + 36 = 61 \neq 49 = 7^2\). Typische fout: een kenmerk kiezen zonder te controleren of de bijbehorende hoek (90°) gegeven is.

### Opgave 2 (`zhz-4-6-50`) · keuzevraag

- **Figuur:** `congruence` met twee driehoeken; zijlabels 4 cm, ?, 6 cm; hoek 50° bij A en bij D. Beschrijving: «Twee driehoeken ABC en DEF. In elke driehoek zijn twee zijden gegeven (4 cm en 6 cm) en de hoek tussen die twee zijden (50°). De derde zijde is onbekend.»
- **Opgave:** Zijn de driehoeken ABC en DEF congruent? Welk congruentiekenmerk pas je toe?
- **Wat de leerling kiest:** **keuze 2 · ZHZ** (`answerIndex: 1`).
- **Redenering:** \(AB = DE = 4\ \text{cm}\), \(AC = DF = 6\ \text{cm}\) en \(\angle A = \angle D = 50^\circ\). De hoek van 50° ligt tussen de twee gegeven zijden (AB en AC in △ABC; DE en DF in △DEF): het is de ingesloten hoek. Volgens **ZHZ** is \(\triangle ABC \cong \triangle DEF\).
- **Hint:** Kijk naar de twee zijden en de hoek daartussen.
- **Uitleg na juist antwoord:** AB = DE = 4 cm, AC = DF = 6 cm en \(\angle A = \angle D = 50^\circ\), de hoek tussen die twee zijden. Volgens ZHZ is \(\triangle ABC \cong \triangle DEF\).
- **Waarom de foute keuzes typisch zijn:**
  - **Keuze 1 · ZZZ:** de derde zijde BC is onbekend (vraagteken); je kent niet alle drie de zijden. Typische fout: denken dat twee zijden en een hoek genoeg zijn om ZZZ te gebruiken.
  - **Keuze 3 · HZH:** er is slechts één hoek gegeven, niet twee. Typische fout: de «H» van «hoek» en de gegeven hoek meteen met HZH verbinden zonder twee hoeken na te gaan.
  - **Keuze 4 · ZZ90°:** er is geen rechte hoek gegeven; de hoek is 50°, niet 90°.
- **Controle (niet vereist in de 1e graad):** met de cosinusregel zou de onbekende zijde zijn: \(BC^2 = 4^2 + 6^2 - 2 \cdot 4 \cdot 6 \cdot \cos 50^\circ = 16 + 36 - 48 \cdot 0{,}6428 \approx 52 - 30{,}85 = 21{,}15\), dus \(BC \approx 4{,}60\ \text{cm} = EF\). De derde zijde is dus vast en gelijk in beide driehoeken.

### Opgave 3 (`hzh-60-70`) · keuzevraag

- **Figuur:** `congruence` met twee driehoeken; zijlabels ?, 5 cm, ?; hoeken 60° bij B/E en 70° bij C/F. Beschrijving: «Twee driehoeken ABC en DEF. In elke driehoek zijn twee hoeken gegeven (60° bij B en E, 70° bij C en F) en de zijde tussen die twee hoeken (5 cm). De andere zijden zijn onbekend.»
- **Opgave:** Zijn de driehoeken ABC en DEF congruent? Welk congruentiekenmerk pas je toe?
- **Wat de leerling kiest:** **keuze 3 · HZH** (`answerIndex: 2`).
- **Redenering:** in beide driehoeken zijn twee hoeken gelijk (\(\angle B = \angle E = 60^\circ\) en \(\angle C = \angle F = 70^\circ\)) en is de zijde tussen die twee hoeken gelijk: \(BC = EF = 5\ \text{cm}\). Volgens **HZH** is \(\triangle ABC \cong \triangle DEF\). De derde hoek is bepaald: \(180^\circ - 60^\circ - 70^\circ = 50^\circ\), dus ook \(\angle A = \angle D = 50^\circ\).
- **Hint:** Kijk naar de twee hoeken en de zijde daartussen.
- **Uitleg na juist antwoord:** In beide driehoeken zijn twee hoeken gelijk (60° en 70°) en is de ingesloten zijde gelijk: BC = EF = 5 cm. Volgens HZH is \(\triangle ABC \cong \triangle DEF\). De derde hoek is \(180^\circ - 60^\circ - 70^\circ = 50^\circ\).
- **Waarom de foute keuzes typisch zijn:**
  - **Keuze 1 · ZZZ:** slechts één zijde is gegeven (BC = EF = 5 cm); de andere twee zijden zijn onbekend.
  - **Keuze 2 · ZHZ:** er zijn geen twee zijden gegeven, maar twee hoeken. Typische fout: HZH en ZHZ verwisselen; ZHZ vraagt twee zijden met de hoek ertussen, HZH vraagt twee hoeken met de zijde ertussen.
  - **Keuze 4 · ZZ90°:** er is geen rechte hoek: de hoeken zijn 50°, 60° en 70°.

### Opgave 4 (`zz90-6-10`) · keuzevraag

- **Figuur:** `congruence` met twee driehoeken; zijlabels 6 cm, ?, 10 cm; rechte hoek bij B/E. Beschrijving: «Twee rechthoekige driehoeken ABC en DEF met een rechte hoek bij B en bij E. In elke driehoek is één rechthoekszijde 6 cm en de schuine zijde 10 cm. De andere rechthoekszijde is onbekend.»
- **Opgave:** Beide driehoeken zijn rechthoekig. Zijn ze congruent? Welk congruentiekenmerk pas je toe?
- **Wat de leerling kiest:** **keuze 4 · ZZ90°** (`answerIndex: 3`).
- **Redenering:** beide driehoeken zijn rechthoekig (rechte hoek bij B en E). De schuine zijden zijn gelijk: \(AC = DF = 10\ \text{cm}\) (de zijde tegenover de rechte hoek). Eén rechthoekszijde is gelijk: \(AB = DE = 6\ \text{cm}\). Volgens **ZZ90°** is \(\triangle ABC \cong \triangle DEF\). De andere rechthoekszijde volgt uit Pythagoras: \(BC^2 = AC^2 - AB^2 = 10^2 - 6^2 = 100 - 36 = 64\), dus \(BC = 8\ \text{cm} = EF\).
- **Hint:** De schuine zijde en één rechthoekszijde zijn gelijk.
- **Uitleg na juist antwoord:** De schuine zijden AC = DF = 10 cm en één rechthoekszijde AB = DE = 6 cm zijn gelijk; de rechte hoek ligt bij B en E. Volgens ZZ90° is \(\triangle ABC \cong \triangle DEF\). Met Pythagoras is BC = EF = 8 cm.
- **Waarom de foute keuzes typisch zijn:**
  - **Keuze 1 · ZZZ:** de derde zijde BC = EF is niet gegeven, maar wordt pas berekend met Pythagoras. Typische fout: eerst 8 cm berekenen en daarna ZZZ zeggen — dat is niet fout als controle, maar het kenmerk dat rechtstreeks bij de gegevens (schuine zijde 10 cm en rechthoekszijde 6 cm) past, is ZZ90°.
  - **Keuze 2 · ZHZ:** de leerling denkt dat de rechte hoek de ingesloten hoek tussen de twee gegeven zijden is. Maar de gegeven zijden AB = 6 cm en AC = 10 cm liggen niet samen op de rechte hoek: AC is de schuine zijde; de ingesloten hoek tussen AB en AC is ∠A, niet de hoek van 90°.
  - **Keuze 3 · HZH:** er is slechts één hoek gegeven (de rechte hoek), niet twee.

## B2 · Verplichte opdrachten

Leerlingen werken in hun schrift.

1. **Van driehoeken ABC en DEF weet je: AB = DE = 7 cm, BC = EF = 5 cm en CA = FD = 6 cm. Zijn ze congruent? Schrijf de congruentie met het symbool ≅.**
   - Controle of de driehoek kan bestaan: \(5 + 6 = 11 > 7\), \(5 + 7 = 12 > 6\), \(6 + 7 = 13 > 5\). Ja.
   - Overeenkomstige zijden: AB en DE (7 cm), BC en EF (5 cm), CA en FD (6 cm). Alle drie de paren zijn even lang → kenmerk **ZZZ**.
   - Volgorde van de letters: A ↔ D (omdat AB ↔ DE en CA ↔ FD), B ↔ E, C ↔ F.
   - **Besluit:** \(\triangle ABC \cong \triangle DEF\) (volgens ZZZ).

2. **Van driehoeken ABC en DEF weet je: AB = DE = 5 cm, ∠A = ∠D = 40° en AC = DF = 8 cm. Welk kenmerk gebruik je? Welke zijde komt overeen met BC?**
   - De hoek ∠A ligt tussen AB en AC; de hoek ∠D ligt tussen DE en DF. De twee zijden en de ingesloten hoek zijn gelijk → kenmerk **ZHZ**.
   - **Besluit:** \(\triangle ABC \cong \triangle DEF\) (volgens ZHZ).
   - De zijde die overeenkomt met BC is **EF**: B ↔ E en C ↔ F, dus BC ↔ EF. Omdat de driehoeken congruent zijn, is EF = BC.
   - Controle (niet vereist in de 1e graad): met de cosinusregel is \(BC^2 = 5^2 + 8^2 - 2 \cdot 5 \cdot 8 \cdot \cos 40^\circ = 25 + 64 - 80 \cdot 0{,}7660 \approx 89 - 61{,}28 = 27{,}72\), dus \(BC = EF \approx 5{,}26\ \text{cm}\).

3. **Van driehoeken ABC en DEF weet je: ∠A = ∠D = 55°, ∠B = ∠E = 65° en AB = DE = 4 cm. Welk kenmerk gebruik je? Hoe groot zijn de derde hoeken?**
   - De zijde AB ligt tussen ∠A en ∠B; de zijde DE ligt tussen ∠D en ∠E. Twee hoeken en de ingesloten zijde zijn gelijk → kenmerk **HZH**.
   - **Besluit:** \(\triangle ABC \cong \triangle DEF\) (volgens HZH).
   - De derde hoeken: de som van de hoeken van een driehoek is 180°.
     - \(\angle C = 180^\circ - 55^\circ - 65^\circ = 180^\circ - 120^\circ = 60^\circ\).
     - \(\angle F = 180^\circ - 55^\circ - 65^\circ = 60^\circ\).
   - **Antwoord:** de derde hoeken zijn \(\angle C = \angle F = 60^\circ\).

4. **Een timmerman zaagt twee rechthoekige driehoeken met schuine zijde 13 cm en één rechthoekszijde 5 cm. Zijn ze congruent? Hoe lang is de andere rechthoekszijde?**
   - Beide stukken zijn rechthoekig, de schuine zijden zijn gelijk (13 cm) en één rechthoekszijde is gelijk (5 cm) → kenmerk **ZZ90°**. Dus ja, de twee driehoeken zijn congruent.
   - Andere rechthoekszijde met de stelling van Pythagoras: \(5^2 + b^2 = 13^2\), dus \(b^2 = 13^2 - 5^2 = 169 - 25 = 144\) en \(b = \sqrt{144} = 12\ \text{cm}\).
   - **Antwoord:** ja, congruent (ZZ90°); de andere rechthoekszijde is 12 cm. Controle: \(5^2 + 12^2 = 25 + 144 = 169 = 13^2\).

5. **Twee driehoeken hebben zijden 4 cm en 6 cm en een hoek van 30° die niet tussen die twee zijden ligt. Kun je besluiten dat ze congruent zijn? Leg uit.**
   - **Nee.** Dit is ZZH: twee zijden en een niet-ingesloten hoek. ZZH is geen congruentiekenmerk: twee zijden en een niet-ingesloten hoek leggen de derde zijde niet vast.
   - Waarom niet? Concreet: teken AB = 6 cm en een halfrechte vanuit A onder een hoek van 30° met AB. De afstand van B tot die halfrechte is \(6 \cdot \sin 30^\circ = 6 \cdot 0{,}5 = 3\ \text{cm}\) (in een 30°-60°-90°-driehoek is de kortste rechthoekszijde de helft van de schuine zijde). Een cirkel om B met straal 4 cm snijdt die halfrechte in **twee** punten C, want 3 cm < 4 cm. Je krijgt dus twee verschillende driehoeken met dezelfde gegevens: AB = 6 cm, BC = 4 cm en ∠A = 30° (niet tussen de zijden AB en BC).
   - Controle (niet vereist in de 1e graad): de twee snijpunten geven \(AC \approx 2{,}55\ \text{cm}\) en \(AC \approx 7{,}84\ \text{cm}\) (uit \(AC^2 - 6\sqrt{3}\cdot AC + 20 = 0\)). De twee driehoeken zijn niet congruent, hoewel ze dezelfde twee zijden en dezelfde niet-ingesloten hoek hebben.
   - **Besluit:** je kunt niet besluiten dat de driehoeken congruent zijn; je hebt een extra gegeven nodig (de ingesloten hoek, de derde zijde of nog een hoek).

6. **Een leerling ziet dat ∠A = ∠D = 50° en ∠B = ∠E = 60° en besluit dat △ABC ≅ △DEF. Wat is fout? Wat ontbreekt?**
   - **Wat is fout:** met alleen twee gelijke hoeken kun je niet besluiten dat de driehoeken congruent zijn. De twee hoeken leggen alleen de vorm vast: de derde hoek is ook gelijk (\(\angle C = \angle F = 180^\circ - 50^\circ - 60^\circ = 70^\circ\)), maar de grootte van de driehoeken is niet vastgelegd. De leerling verwart congruent met gelijkvormig: even grote hoeken geven gelijkvormige driehoeken, niet noodzakelijk congruente.
   - **Wat ontbreekt:** de lengte van één paar overeenkomstige zijden. Als bijvoorbeeld \(AB = DE\), dan zijn \(\angle A = \angle D = 50^\circ\), \(\angle B = \angle E = 60^\circ\) en de ingesloten zijde AB = DE gegeven: dan is \(\triangle ABC \cong \triangle DEF\) volgens **HZH**. Hetzelfde geldt voor een ander overeenkomstig zijpaar, omdat de derde hoek (70°) dan ook gekend is: bv. \(AC = DF\) geeft HZH met ∠A en ∠C.
   - **Contra-voorbeeld bij de fout:** de driehoeken met zijden 3, 4, 5 cm en 6, 8, 10 cm hebben dezelfde hoeken (allebei rechthoekig met dezelfde scherpe hoeken), maar de zijden van de tweede zijn dubbel zo lang: ze zijn gelijkvormig, niet congruent.

**Criteria voor open werk (B2):**

- Bij elke congruentie worden de overeenkomstige zijden/hoeken expliciet benoemd en wordt het kenmerk (ZZZ, ZHZ, HZH of ZZ90°) genoemd.
- De congruentie wordt met het symbool ≅ genoteerd, in de juiste volgorde van de hoekpunten.
- De leerling controleert of de gegevens volstaan en benoemt bij ZZH of AA waarom niet.
- Berekeningen met Pythagoras worden volledig uitgeschreven (formule, invulling, uitkomst en eenheid).

## B2 · Sneller klaar?

**Opdracht:** Leg uit waarom ZZ90° werkt. Gebruik de stelling van Pythagoras: in een rechthoekige driehoek geldt a² + b² = c² met c de schuine zijde. Als c en één rechthoekszijde a gelijk zijn in beide driehoeken, is de andere rechthoekszijde b ook gelijk. Waarom?

**Uitwerking:**

- In elke rechthoekige driehoek geldt de stelling van Pythagoras: \(a^2 + b^2 = c^2\), met a en b de twee rechthoekszijden en c de schuine zijde (de langste zijde, tegenover de rechte hoek).
- Los op naar b: \(b^2 = c^2 - a^2\).
- Als in twee rechthoekige driehoeken de schuine zijde gelijk is (\(c_1 = c_2 = c\)) en één rechthoekszijde gelijk is (\(a_1 = a_2 = a\)), dan is \(c^2 - a^2\) in beide driehoeken hetzelfde getal.
- Dus is \(b_1^2 = b_2^2 = c^2 - a^2\). Omdat een lengte positief is, volgt daaruit \(b_1 = b_2 = \sqrt{c^2 - a^2}\): de andere rechthoekszijde is ook gelijk.
- Beide driehoeken hebben dan drie gelijke overeenkomstige zijden (a, b en c), dus ze zijn congruent volgens ZZZ; bovendien hebben ze allebei een rechte hoek. Daarom mag je met de twee gegevens «schuine zijde + één rechthoekszijde» besluiten dat de driehoeken congruent zijn: dat is het kenmerk **ZZ90°**.
- Voorbeeld: \(c = 10\ \text{cm}\) en \(a = 6\ \text{cm}\): \(b^2 = 10^2 - 6^2 = 100 - 36 = 64\), dus \(b = 8\ \text{cm}\) (zie B1 opgave 4).
- Opmerking: c moet de schuine zijde zijn en a een rechthoekszijde; de schuine zijde is altijd langer dan een rechthoekszijde (\(c > a\), want \(c^2 = a^2 + b^2 > a^2\)).

## C1 · Exitticket

**Vraag:** In \(\triangle ABC\) en \(\triangle DEF\) geldt: \(\angle A = \angle D = 65^\circ\), \(\angle B = \angle E = 45^\circ\) en \(AC = DF = 8\ \text{cm}\). Welk congruentiekenmerk kun je gebruiken?

**Juiste keuze:** **Keuze 3 · HZH** (`answerIndex: 2`).

**Volledige redenering:**

- De som van de hoeken van een driehoek is 180°:
  - \(\angle C = 180^\circ - 65^\circ - 45^\circ = 70^\circ\)
  - \(\angle F = 180^\circ - 65^\circ - 45^\circ = 70^\circ\)
- Dus \(\angle A = \angle D = 65^\circ\), \(\angle B = \angle E = 45^\circ\) en \(\angle C = \angle F = 70^\circ\).
- De gegeven zijde AC ligt tussen de hoeken ∠A en ∠C (de eindpunten van het lijnstuk AC zijn A en C). DF ligt tussen ∠D en ∠F.
- Omdat ∠A = ∠D = 65°, ∠C = ∠F = 70° en de ingesloten zijde AC = DF = 8 cm, zijn twee hoeken en de ingesloten zijde gelijk: volgens **HZH** is \(\triangle ABC \cong \triangle DEF\).
- Belangrijke opmerking voor de leerkracht: AC is niet de zijde tussen de twee *gegeven* hoeken ∠A en ∠B. Omdat de twee gegeven hoeken de derde hoek bepalen (180° − 65° − 45° = 70°), ken je echter alle drie de hoeken en vind je een paar hoeken (∠A en ∠C) waartussen AC wél ligt. HZH blijft dus van toepassing.

**Waarom de drie afleiders fout zijn (welke fout de leerling maakt):**

- **Keuze 1 · ZZZ:** er is maar één zijde gegeven (AC = DF = 8 cm); de lengtes van AB, BC, DE en EF zijn niet gekend. Typische fout: denken dat twee gelijke hoeken ook gelijke zijden geven (gelijkvormig verwarren met congruent) of niet merken dat er slechts één zijde gegeven is.
- **Keuze 2 · ZHZ:** voor ZHZ heb je twee even lange overeenkomstige zijden én de ingesloten hoek nodig. Hier is er maar één zijde gegeven. Typische fout: HZH en ZHZ verwisselen, of denken dat «een hoek en een zijde» al tot ZHZ leiden.
- **Keuze 4 · ZZ90°:** er is geen rechte hoek gegeven. De hoeken zijn 65°, 45° en 70°: alle drie scherp. Typische fout: 45° associëren met een rechthoekige gelijkbenige driehoek (45°-45°-90°) en zonder controle een rechte hoek aannemen; hier is \(65^\circ + 45^\circ = 110^\circ\), dus de derde hoek is \(70^\circ\) en niet \(90^\circ\).

## C2 · Doelen

- **Ik kan de congruentiekenmerken herkennen ZZZ, ZHZ, HZH en ZZ90°.**
  - Bewijs: A1 vraag 2 (waarom ZHZ werkt), A2 dia 4 («De vier congruentiekenmerken») en dia 6 («Zo herken je het juiste kenmerk»), B1 opgave 1 (ZZZ), opgave 2 (ZHZ), opgave 3 (HZH), opgave 4 (ZZ90°), B2 opgave 1 (ZZZ), opgave 2 (ZHZ), opgave 3 (HZH), opgave 4 (ZZ90°), C1 (HZH).
- **Ik kan onderzoeken of twee driehoeken congruent zijn en de congruentie met ≅ noteren.**
  - Bewijs: B1 opgaven 1–4 (telkens de conclusie \(\triangle ABC \cong \triangle DEF\) bij het gekozen kenmerk), B2 opgave 1 (\(\triangle ABC \cong \triangle DEF\) volgens ZZZ), B2 opgave 2 (ZHZ; BC ↔ EF), B2 opgave 3 (HZH; derde hoeken 60°), B2 opgave 5 (ZZH: je kunt niet besluiten dat ze congruent zijn), B2 opgave 6 (wat ontbreekt: één paar overeenkomstige zijden), C1 (\(\triangle ABC \cong \triangle DEF\) volgens HZH).
- **Ik kan uit een congruentie besluiten dat overeenkomstige zijden en hoeken even groot zijn.**
  - Bewijs: A2 dia 5 (uit \(\triangle ABC \cong \triangle DEF\): AB = DE = 6 cm, ∠B = ∠E = 90°, AC = DF = 10 cm en BC = EF = 8 cm), B1 opgave 4 (BC = EF = 8 cm uit de congruentie en Pythagoras), B2 opgave 2 (BC ↔ EF), B2 opgave 3 (∠C = ∠F = 60°), B2 opgave 4 (de tweede rechthoekszijde is in beide driehoeken 12 cm), B2 Sneller klaar (\(b = \sqrt{c^2 - a^2}\) is in beide driehoeken gelijk).
