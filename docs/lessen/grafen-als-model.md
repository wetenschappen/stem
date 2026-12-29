# Grafen als model

**Bordtitel:** *Hoe lees je een netwerk als een graaf?*  
**Route:** `/stem/lessen/grafen-als-model/` · **Lesdata:** `src/lessons/grafen-als-model.js`  
**Tijd:** A 15 min · B 30 min · C 5 min

Leerplandoel: LPD K2 · Grafen als model (II-WisS''-d).

Dit doel geldt voor de leerlingen van de 2de graad doorstroomfinaliteit · B+S'' (5 uur) en is een **keuzedeel** van het leerplan Wiskunde II-WisS''-d (versie oktober 2024). Officiële doeltekst: “De leerlingen interpreteren een graaf als een model van een concrete situatie.”

De les gebruikt uitsluitend eigen, fictieve situaties en figuren.

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen:** schrift en schrijfgerei; een lat is handig om bogen netjes te tekenen.
- **Niet nodig:** rekenmachine, handboek of leerlingentoestellen.

## A1 · Voorkennis

Twee open vragen met elk 40 seconden denktijd. De vragen halen op wat leerlingen al weten over rechtstreekse en onrechtstreekse bereikbaarheid in een netwerk.

**Vraag 1 (`bereikbaarheid`)**

*Opdracht:* “Rond een ruilbeurs kunnen vier leerlingen A, B, C en D elkaar rechtstreeks bereiken volgens deze lijst: A–B, A–C en B–D. Wie kan B rechtstreeks bereiken? Hoeveel rechtstreekse contacten heeft B?”

*Modelantwoord:* B kan rechtstreeks bereikt worden door A (contact A–B) en door D (contact B–D). Dat zijn 2 rechtstreekse contacten. C staat niet rechtstreeks bij B: C kan B wel via A bereiken.

**Vraag 2 (`rechtstreeks-of-via`)**

*Opdracht:* “Leg met dezelfde lijst (A–B, A–C, B–D) het verschil uit tussen ‘rechtstreeks verbonden’ en ‘via iemand anders verbonden’. Geef bij beide een voorbeeld.”

*Modelantwoord:* A en B zijn rechtstreeks verbonden, want A–B staat in de lijst. A en D zijn niet rechtstreeks verbonden, maar D is vanuit A via iemand anders bereikbaar: A → B → D. Je kan dus met iemand verbonden zijn langs een ketting van contacten, zonder een rechtstreeks contact.

## A2 · Presentatie

De presentatie gebruikt de bestaande slidelayouts en bevat een denkvraag, een uitgewerkt voorbeeld met graden en een tabel met knopen en graden.

1. **Titel · “Grafen als model”** — ondertitel: “Een netwerk beschrijven met knopen en bogen, en het daarna aflezen.”
2. **Predict · “Buren en graad”**  
   *Vraag:* “In een graaf hangen aan knoop B de bogen AB, BC en BD. Wie zijn de buren van B en hoe groot is de graad van B?”  
   *Onthulling:* De buren van B zijn A, C en D: dat zijn 3 knopen. De graad van B is 3, want er hangen 3 bogen aan B.
3. **Definition · “Wat is een graaf?”**  
   Een graaf bestaat uit knopen en bogen. In een graaf als model stellen de knopen de dingen uit de situatie voor en de bogen de rechtstreekse relaties of verbindingen.
   - Een knoop wordt voorgesteld door een punt of een cirkel met een label, bijvoorbeeld A.
   - Een boog wordt voorgesteld door een lijn tussen twee knopen. We schrijven AB voor de boog tussen A en B.
   - Twee knopen zijn buren als er een boog tussen hen hangt.
   - De graad van een knoop is het aantal bogen dat aan die knoop hangt. We noteren dat als d(A) = 2.
   - Voorbeelden: d(B) = 3 omdat aan B de bogen AB, BC en BD hangen; AB = BA omdat een boog ongericht is.
4. **Steps · “Een graaf opstellen uit een verhaaltje”**  
   Verhaal: vier dorpen A, B, C en D zijn verbonden door de buslijnen A–B, B–C, C–D en A–D.
   - Kies wat de knopen voorstellen: hier elk dorp. Teken vier knopen met de letters erbij.
   - Teken voor elke rechtstreekse verbinding één boog: AB, BC, CD en AD.
   - Lees de graden af: d(A) = 2 (AB en AD), d(B) = 2 (AB en BC), d(C) = 2 (BC en CD), d(D) = 2 (CD en AD).
   - Controle: de som van de graden is 2 + 2 + 2 + 2 = 8 = 2 × 4 bogen. Elke boog telt bij twee knopen mee.
5. **Equation-solver · “Graden berekenen en controleren”**  
   Voor de graaf met de bogen AB, AC, BC en BD:
   - `\(d(A)=2\)` — A hangt aan AB en AC.
   - `\(d(B)=3\)` — B hangt aan AB, BC en BD.
   - `\(d(C)=2\)` — C hangt aan AC en BC.
   - `\(d(A)+d(B)+d(C)+d(D)=2+3+2+1=8=2\cdot 4\)` — controle: vier bogen, elke boog telt bij twee knopen mee.
6. **Value-table · “Knopen en graden in een tabel”**  

   | knoop | A | B | C | D |
   | --- | :-: | :-: | :-: | :-: |
   | graad | 2 | 3 | 2 | 1 |

   De graaf heeft vier bogen: AB, AC, BC en BD. De som van de graden is 2 + 3 + 2 + 1 = 8 = 2 × 4.
7. **Comparison · “Wandeling of pad?”**  
   - **Wandeling:** een rij knopen waarbij je telkens een boog volgt. Je mag knopen en bogen herhalen, bijvoorbeeld A → B → C → B → D.
   - **Pad:** een wandeling waarin geen enkele knoop herhaald wordt, bijvoorbeeld A → B → C → D. Elk pad is ook een wandeling.
8. **Properties · “Buren, graad en samenhang”**  
   - Buren van B: A, C en D, de knopen die met één boog aan B hangen.
   - Graad van B: d(B) = 3, het aantal bogen dat aan B hangt.
   - Samenhangend: je kan van elke knoop naar elke andere knoop geraken door enkel bogen te volgen.
   - Samenhangende component: een maximaal deel van de graaf waarin alle knopen met elkaar verbonden zijn.
   - Besluit: de knopen en de bogen krijgen hun betekenis door de concrete situatie die ze voorstellen.
9. **Realworld · “Dezelfde graaf, een andere betekenis”**  
   Een graaf is een model: dezelfde tekening kan verschillende situaties voorstellen. In een sociaal netwerk zijn de knopen leerlingen en de bogen vriendschappen. In een transportnetwerk zijn de knopen haltes en de bogen buslijnen. In een stamboom zijn de knopen personen en verbindt elke boog een ouder met een kind. In een wegennetwerk kan elke boog een gewicht krijgen, bijvoorbeeld de afstand in kilometer. Benoem bij elke graaf eerst wat de knopen en de bogen voorstellen.
10. **Summary · “Onthoud”**
    - Een graaf bestaat uit knopen en bogen.
    - De buren van een knoop zijn de knopen waarmee ze door één boog verbonden is.
    - De graad van een knoop is het aantal bogen dat aan die knoop hangt. Tel daarvoor alleen de bogen aan die knoop, niet alle bogen van de graaf.
    - De som van alle graden is 2 × het aantal bogen.
    - Een graaf is samenhangend als je van elke knoop naar elke andere knoop kan geraken door bogen te volgen.

## B1 · Leerlab

Het lab **Lees het busnetwerk** gebruikt de graaf met de dorpen A, B, C, D, E, F en G en de bogen AB, BC, CD, BE en FG. De knopen zijn de dorpen, de bogen zijn de rechtstreekse buslijnen. Er zijn dus twee samenhangende componenten: {A, B, C, D, E} en {F, G}.

De graden zijn: d(A) = 1, d(B) = 3, d(C) = 2, d(D) = 1, d(E) = 1, d(F) = 1, d(G) = 1.

**Opgave 1 (`graad-b`) · getal**  
*Vraag:* “Hoeveel graad heeft knoop B in het busnetwerk?”  
*Juist antwoord:* **3**.  
*Waarom:* aan B hangen de bogen AB, BC en BE.  
*Typische fout:* **5** (het aantal bogen van de hele graaf in plaats van de bogen aan B) of **2** (alleen AB en BC geteld en BE vergeten).

**Opgave 2 (`buren-c`) · tekst**  
*Vraag:* “Welke dorpen zijn de buren van knoop C? Noteer de letters gescheiden door een komma.”  
*Juist antwoord:* **B, D** (ook D, B of B D wordt aanvaard).  
*Waarom:* aan C hangen de bogen BC en CD.  
*Typische fout:* **B** (de boog CD vergeten) of **BC, CD** (de bogen genoemd in plaats van de dorpen).

**Opgave 3 (`samenhang`) · keuze**  
*Vraag:* “Is dit busnetwerk samenhangend?”  
*Juist antwoord:* keuze 2: **“Nee, de dorpen F en G vormen een apart deel dat niet met de rest verbonden is.”**  
*Waarom:* van A kan je B, C, D en E bereiken, maar F en G zijn alleen met elkaar verbonden door FG. Er zijn twee componenten.  
*Typische fout:* keuze 1 (“Ja …”), omdat de tekening één netwerk lijkt; of keuze 3 (“er is een dorp zonder buslijn”), hoewel elke knoop minstens één boog heeft.

**Opgave 4 (`pad-a-d`) · tekst**  
*Vraag:* “Geef een pad van A naar D zonder een knoop te herhalen. Noteer de letters in volgorde, gescheiden door komma's of pijlen.”  
*Juist antwoord:* **A, B, C, D** (ook A → B → C → D).  
*Waarom:* A hangt alleen aan B, B is met C verbonden en C met D. Het enige pad zonder herhaling is A → B → C → D.  
*Typische fout:* **A, B, E, B, C, D** (herhaalt B, dus een wandeling en geen pad) of **A, B, D** (BD is geen boog in deze graaf).

**Opgave 5 (`betekenis-boog`) · keuze**  
*Vraag:* “Wat betekent de boog CD in dit model?”  
*Juist antwoord:* keuze 1: **“Er is een rechtstreekse buslijn tussen dorp C en dorp D.”**  
*Waarom:* elke boog stelt één rechtstreekse buslijn voor.  
*Typische fout:* keuze 2 (“twee bussen”), omdat leerlingen het getal 2 in een graaf met een gewicht verwarren; hier is er geen gewicht en dus één lijn per boog.

## B2 · Verplichte opdrachten

**1. Graaf opstellen uit een verhaaltje**  
*Opdracht:* Vier vrienden A, B, C en D spreken af om samen te sporten: A spreekt af met B en C; B spreekt af met C en D; C spreekt af met D. Teken de graaf, geef elke boog en vul de tabel in met voor elke knoop de graad. Hoeveel bogen heeft de graaf?

*Uitwerking:*
- Knopen: A, B, C, D (de vier vrienden).
- Bogen: AB, AC, BC, BD en CD (dat zijn 5 bogen).

  | knoop | A | B | C | D |
  | --- | :-: | :-: | :-: | :-: |
  | graad | 2 | 3 | 3 | 2 |

- Controle: d(A) = 2 (AB, AC), d(B) = 3 (AB, BC, BD), d(C) = 3 (AC, BC, CD), d(D) = 2 (BD, CD). Som = 2 + 3 + 3 + 2 = 10 = 2 × 5.  
- De graaf heeft **5 bogen** en is samenhangend (je geraakt van elke knoop naar elke andere knoop).

**2. Tabel met buren en graad**  
*Opdracht:* Voor de graaf met de bogen AB, AC, BC, BD en DE: vul een tabel in met per knoop de buren en de graad. Is de graaf samenhangend? Verklaar.

*Uitwerking:*

| knoop | buren | graad |
| --- | --- | :-: |
| A | B, C | 2 |
| B | A, C, D | 3 |
| C | A, B | 2 |
| D | B, E | 2 |
| E | D | 1 |

- Som van de graden: 2 + 3 + 2 + 2 + 1 = 10 = 2 × 5 bogen.  
- De graaf is **samenhangend**: A, B en C hangen aan elkaar, B hangt via BD aan D en D hangt via DE aan E. Van elke knoop kan je elke andere knoop bereiken.

**3. Wandeling en pad**  
*Opdracht:* In de graaf van opgave 2: (a) geef een wandeling van A naar E waarin je knoop B twee keer bezoekt; (b) geef een pad van A naar E zonder herhaalde knoop. Leg het verschil uit.

*Uitwerking:*
- (a) Een wandeling: **A → B → C → B → D → E**. De bogen AB, BC, CB, BD en DE bestaan en B wordt twee keer bezocht.
- (b) Een pad: **A → B → D → E** (ook A → C → B → D → E is een pad).
- Verschil: een **wandeling** mag knopen en bogen herhalen; een **pad** herhaalt geen enkele knoop. Elk pad is een wandeling, maar niet elke wandeling is een pad.

**4. Busnetwerk tijdens werken**  
*Opdracht:* Een busnetwerk heeft haltes P, Q, R, S en T met de buslijnen PQ, QR, RS en ST. Tijdens werken valt de lijn RS weg. (a) Is het netwerk dan nog samenhangend? (b) Welke haltes zijn dan niet bereikbaar vanuit P? Teken de graaf met en zonder de lijn RS.

*Uitwerking:*
- Oorspronkelijk is de graaf één ketting: P – Q – R – S – T.
- Zonder RS blijven er twee componenten over: **{P, Q, R}** en **{S, T}**.
- (a) Het netwerk is **niet samenhangend**: er is geen boog meer tussen het deel {P, Q, R} en het deel {S, T}.
- (b) Vanuit P zijn **S en T** niet bereikbaar. P kan wel Q en R bereiken.

**5. Graad van de zesde knoop**  
*Opdracht:* Een graaf heeft 6 knopen en 8 bogen. Vijf knopen hebben graad 2, 2, 2, 3 en 3. Bereken de graad van de zesde knoop. Verklaar je berekening.

*Uitwerking:*
- De som van alle graden is 2 × het aantal bogen = 2 × 8 = **16**.
- De som van de vijf gekende graden is 2 + 2 + 2 + 3 + 3 = **12**.
- De graad van de zesde knoop is 16 − 12 = **4**.
- Controle: 2 + 2 + 2 + 3 + 3 + 4 = 16 = 2 × 8.

**6. Foutenanalyse**  
*Opdracht:* Een leerling bekijkt een graaf met de bogen AB, BC, BE en CD en schrijft: “Knoop B heeft graad 4, want er zijn vier bogen.” (a) Wat gaat er fout? (b) Bepaal de juiste graad van B en van elke knoop. (c) Controleer met de som van de graden.

*Uitwerking:*
- (a) De leerling verwart het **aantal bogen van de hele graaf** (4) met de **graad van B**. De graad van een knoop telt alleen de bogen die aan die knoop hangen.
- (b) d(A) = 1 (AB), d(B) = 3 (AB, BC, BE), d(C) = 2 (BC, CD), d(D) = 1 (CD), d(E) = 1 (BE).
- (c) Som = 1 + 3 + 2 + 1 + 1 = 8 = 2 × 4 bogen. De controle klopt; de graad van B is **3**, niet 4.

## B2 · Sneller klaar?

*Opdracht:* Kan een graaf met 5 knopen bestaan waarin elke knoop graad 3 heeft? Leg uit met de som van de graden.

*Uitwerking:*  
Als elke van de 5 knopen graad 3 heeft, is de som van de graden 5 × 3 = **15**. Maar de som van de graden is altijd 2 × het aantal bogen, dus een **even** getal. 15 is oneven: zo een graaf bestaat **niet**. (De som van de graden moet altijd even zijn, ook al is de graad 3 op zich toelaatbaar in een eenvoudige graaf met 5 knopen, want de maximale graad is daar 4.)

## C1 · Exitticket

*Vraag:* Een sportclub heeft vier ploegen K, L, M en N. Er werden wedstrijden gespeeld tussen K en L, tussen L en M, tussen M en N en tussen K en M. Welke uitspraak over deze graaf is juist?

De graaf heeft de bogen KL, LM, MN en KM. De graden zijn: d(K) = 2 (KL, KM), d(L) = 2 (KL, LM), d(M) = 3 (LM, MN, KM) en d(N) = 1 (MN). De som van de graden is 2 + 2 + 3 + 1 = 8 = 2 × 4. De graaf is samenhangend: K–L–M–N is een ketting die alle knopen bevat (en K is ook rechtstreeks met M verbonden).

**Juist antwoord: keuze 1 · “De graaf is samenhangend en de graad van M is 3.”**

**Waarom de andere keuzes fout zijn:**
- **Keuze 2 · “De graaf is niet samenhangend, want N heeft maar één buur.”**  
  Fout: een knoop met graad 1 is niet geïsoleerd. N hangt met de boog MN aan M, en van daaruit geraak je via LM en MK bij alle andere knopen. De graaf is dus wel samenhangend.
- **Keuze 3 · “De graad van M is 2, want M is alleen met L en N verbonden.”**  
  Fout: de leerling vergeet de boog KM. M hangt aan LM, MN én KM, dus d(M) = 3.
- **Keuze 4 · “De som van de graden is 4, want er zijn vier bogen.”**  
  Fout: elke boog telt bij beide eindpunten mee. De som van de graden is 2 × 4 = 8, niet 4.

## C2 · Doelen

Bij het doelenvenster **Controleer de doelen** gebruiken leerlingen hun eigen werk als bewijs:

1. **Ik kan benoemen wat de knopen en de bogen in een graaf voorstellen.**  
   Bewijs: B1 opgave 5 (`betekenis-boog`: de boog CD is een rechtstreekse buslijn), B2 opgave 1 (knopen = vrienden, bogen = afspraken), C1 (knopen = ploegen, bogen = gespeelde wedstrijden).
2. **Ik kan de buren en de graad van een knoop bepalen.**  
   Bewijs: B1 opgave 1 (`graad-b` = 3) en opgave 2 (`buren-c` = B, D), B2 opgave 1, 2, 5 en 6, C1 (d(M) = 3).
3. **Ik kan onderzoeken of een graaf samenhangend is en een wandeling van een pad onderscheiden.**  
   Bewijs: B1 opgave 3 (`samenhang`: twee componenten) en opgave 4 (`pad-a-d`: A → B → C → D zonder herhaling), B2 opgave 3 (wandeling met herhaling van B tegenover een pad) en opgave 4 (weggevallen lijn RS), C1 (de graaf is samenhangend).
