# Waarheidstabellen

Leerplandoel: LPD 36 · Waarheidstabellen
Geldt voor: 2e graad doorstroomfinaliteit · B+S'' (5 uur) (`II-WisS''-d:36`, zie `src/data/leerplandoelen.js`).

- **Bordtitel:** Hoe bepaal je met een waarheidstabel of een logische uitspraak altijd waar is?
- **Lesdata:** `src/lessons/waarheidstabellen.js`
- **Route na integratie:** `/stem/lessen/waarheidstabellen/`
- **Tijd:** A 15 min · B 30 min · C 5 min

## Benodigde middelen

- **Projectie:** een computer met browser en beamer of groot scherm voor het ABC-bord.
- **Voor de leerlingen:** schrift en schrijfgerei (om de tabellen eerst op papier te maken).
- **Niet nodig:** rekenmachine, handboek of GeoGebra. Het lab controleert de ingevulde tabel cel per cel.

## A1 · Voorkennis

**1. Als een uitspraak A waar is, wat is dan de waarheidswaarde van ¬A? En als A onwaar is? Wat is de waarheidswaarde van A ∧ B als A waar is en B onwaar?**

*Modelantwoord:* Als A waar is, is ¬A onwaar; als A onwaar is, is ¬A waar. A ∧ B is onwaar als B onwaar is: een conjunctie is alleen waar als beide delen waar zijn.

**2. Hoeveel verschillende combinaties van waar (W) en onwaar (O) zijn er voor twee uitspraken A en B? Schrijf ze alle vier op.**

*Modelantwoord:* Vier combinaties: (A = W, B = W), (A = W, B = O), (A = O, B = W) en (A = O, B = O). In het algemeen zijn er 2^n combinaties voor n uitspraken.

## A2 · Presentatie

De presentatie bevat zeven dia’s:

1. **Waarheidstabellen** (`title`) — de waarden van ¬A, A ∧ B, A ∨ B, A ⇒ B en A ⇔ B systematisch in een tabel.
2. **Wat is A ⇒ B als A onwaar is?** (`predict`) — A is onwaar en B is onwaar: A ⇒ B is **waar**. Een implicatie is alleen onwaar als A waar en B onwaar is; is A onwaar, dan is de implicatie altijd waar (vacuüm waar).
3. **De vijf basisbewerkingen** (`steps`):
   - ¬A (negatie): waar als A onwaar is, onwaar als A waar is.
   - A ∧ B (conjunctie): waar alleen als A én B waar zijn.
   - A ∨ B (disjunctie): waar als minstens één van beide waar is.
   - A ⇒ B (implicatie): onwaar alleen als A waar en B onwaar is; anders waar.
   - A ⇔ B (equivalentie): waar als A en B dezelfde waarheidswaarde hebben.
4. **De volledige tabel voor twee uitspraken** (`steps`, W = waar, O = onwaar):
   - A = W, B = W: ¬A = O; A ∧ B = W; A ∨ B = W; A ⇒ B = W; A ⇔ B = W.
   - A = W, B = O: ¬A = O; A ∧ B = O; A ∨ B = W; A ⇒ B = O; A ⇔ B = O.
   - A = O, B = W: ¬A = W; A ∧ B = O; A ∨ B = W; A ⇒ B = W; A ⇔ B = O.
   - A = O, B = O: ¬A = W; A ∧ B = O; A ∨ B = O; A ⇒ B = W; A ⇔ B = W.
5. **A ⇒ B is hetzelfde als ¬A ∨ B** (`equation-solver`, 4 stappen):
   - A = W, B = W: ¬A ∨ B = O ∨ W = W; A ⇒ B = W.
   - A = W, B = O: ¬A ∨ B = O ∨ O = O; A ⇒ B = O.
   - A = O, B = W: ¬A ∨ B = W ∨ W = W; A ⇒ B = W.
   - A = O, B = O: ¬A ∨ B = W ∨ O = W; A ⇒ B = W. De kolommen zijn identiek: A ⇒ B ⇔ ¬A ∨ B.
6. **De contrapositie: A ⇒ B ⇔ ¬B ⇒ ¬A** (`equation-solver`, 4 stappen):
   - A = W, B = W: A ⇒ B = W; ¬B = O en ¬A = O, dus ¬B ⇒ ¬A = W.
   - A = W, B = O: A ⇒ B = O; ¬B = W en ¬A = O, dus ¬B ⇒ ¬A = O.
   - A = O, B = W: A ⇒ B = W; ¬B = O en ¬A = W, dus ¬B ⇒ ¬A = W.
   - A = O, B = O: A ⇒ B = W; ¬B = W en ¬A = W, dus ¬B ⇒ ¬A = W.
7. **Tautologie, contradictie en equivalentie** (`steps`):
   - Tautologie: altijd waar, in elke rij W. Voorbeeld: A ∨ ¬A.
   - Contradictie: altijd onwaar, in elke rij O. Voorbeeld: A ∧ ¬A.
   - Geen van beide: soms waar, soms onwaar. Voorbeeld: A ∧ B.
   - Equivalente uitspraken hebben in elke rij dezelfde waarheidswaarde; hun kolommen in de tabel zijn identiek (bv. A ⇒ B en ¬A ∨ B).
   - Je controleert een bewering over alle gevallen door alle 2^n rijen in te vullen.

## B1 · Leerlab

Het lab **Vul de waarheidstabellen in** is van het type `logic` en heeft zes opgaven. De leerling klikt in elke cel om te wisselen tussen *Waar* en *Onwaar* (beginstand `?`) en drukt daarna op *Controleer*.

**1. Vul de waarheidstabel voor A ⇒ B in.** (`table`, variabelen A, B; kolom A ⇒ B)

| A | B | A ⇒ B |
| --- | --- | --- |
| Waar | Waar | Waar |
| Waar | Onwaar | Onwaar |
| Onwaar | Waar | Waar |
| Onwaar | Onwaar | Waar |

- Uitleg: alleen in de rij A waar, B onwaar is de implicatie onwaar.
- Typische fout: bij (Onwaar, Onwaar) *Onwaar* invullen omdat beide delen onwaar zijn; de implicatie is daar net waar.

**2. Vul de waarheidstabel voor ¬A ∨ B in.** (`table`, variabelen A, B; kolom ¬A ∨ B)

| A | B | ¬A | ¬A ∨ B |
| --- | --- | --- | --- |
| Waar | Waar | Onwaar | Waar |
| Waar | Onwaar | Onwaar | Onwaar |
| Onwaar | Waar | Waar | Waar |
| Onwaar | Onwaar | Waar | Waar |

- Uitleg: ¬A ∨ B is onwaar alleen als ¬A onwaar (A waar) en B onwaar is. Dat is dezelfde rij als bij A ⇒ B: de kolommen zijn identiek.
- Typische fout: de negatie bij B zetten in plaats van bij A, of (Waar, Onwaar) als Waar invullen doordat men ¬A vergeet.

**3. Vul de waarheidstabel voor A ⇔ B in.** (`table`, variabelen A, B; kolom A ⇔ B)

| A | B | A ⇔ B |
| --- | --- | --- |
| Waar | Waar | Waar |
| Waar | Onwaar | Onwaar |
| Onwaar | Waar | Onwaar |
| Onwaar | Onwaar | Waar |

- Uitleg: A ⇔ B is waar als A en B dezelfde waarheidswaarde hebben (W/W of O/O), en onwaar als ze verschillen (W/O of O/W). Dat is precies wanneer (A ⇒ B) ∧ (B ⇒ A) waar is.
- Typische fout: de waarheidswaarden van A en B verwisselen of (Onwaar, Onwaar) als onwaar invullen; twee onware uitspraken zijn wel equivalent.

**4. Vul de waarheidstabel voor A ⇒ (B ∨ C) in.** (`table`, variabelen A, B, C; kolom A ⇒ (B ∨ C))

| A | B | C | B ∨ C | A ⇒ (B ∨ C) |
| --- | --- | --- | --- | --- |
| Waar | Waar | Waar | Waar | Waar |
| Waar | Waar | Onwaar | Waar | Waar |
| Waar | Onwaar | Waar | Waar | Waar |
| Waar | Onwaar | Onwaar | Onwaar | Onwaar |
| Onwaar | Waar | Waar | Waar | Waar |
| Onwaar | Waar | Onwaar | Waar | Waar |
| Onwaar | Onwaar | Waar | Waar | Waar |
| Onwaar | Onwaar | Onwaar | Onwaar | Waar |

- Uitleg: de enige rij met A ⇒ (B ∨ C) onwaar is A waar en B ∨ C onwaar, dus B onwaar en C onwaar.
- Typische fout: bij (Onwaar, Onwaar, Onwaar) *Onwaar* invullen; omdat A onwaar is, is de implicatie waar, ongeacht B ∨ C.

**5. De uitspraak A ∨ ¬A is een tautologie.** (`statement`)
- Keuzes: *Altijd waar / Niet altijd waar / Nooit waar*.
- Juiste keuze: **Altijd waar** (index 0).
- Uitleg: als A waar is, is A ∨ ¬A waar; als A onwaar is, is ¬A waar. De disjunctie is dus altijd waar.
- Typische fout: *Niet altijd waar* kiezen omdat ¬A onwaar kan zijn; dan is A wel waar, dus de disjunctie blijft waar.

**6. De uitspraak A ∧ ¬A is een tautologie.** (`statement`)
- Juiste keuze: **Nooit waar** (index 2).
- Uitleg: als A waar is, is ¬A onwaar; als A onwaar is, is ¬A waar. In beide gevallen is A ∧ ¬A onwaar. Het is geen tautologie maar een contradictie.
- Typische fout: *Altijd waar* kiezen door te denken dat “A en niet A” alle mogelijkheden dekt; het is juist in geen enkele rij waar.

## B2 · Verplichte opdrachten

**1. Maak de waarheidstabel voor ¬A ∨ ¬B en vergelijk met ¬(A ∧ B). Zijn ze equivalent? Formuleer de regel van De Morgan.**

*Uitwerking:*

| A | B | ¬A | ¬B | ¬A ∨ ¬B | A ∧ B | ¬(A ∧ B) |
| --- | --- | --- | --- | --- | --- | --- |
| W | W | O | O | O | W | O |
| W | O | O | W | W | O | W |
| O | W | W | O | W | O | W |
| O | O | W | W | W | O | W |

Ja, de kolommen van ¬A ∨ ¬B en ¬(A ∧ B) zijn identiek. **Regel van De Morgan:** ¬(A ∧ B) ⇔ ¬A ∨ ¬B.

**2. Maak de waarheidstabel voor A ∧ (B ∨ C) en noteer de kolom.**

*Uitwerking:*

| A | B | C | B ∨ C | A ∧ (B ∨ C) |
| --- | --- | --- | --- | --- |
| W | W | W | W | W |
| W | W | O | W | W |
| W | O | W | W | W |
| W | O | O | O | O |
| O | W | W | W | O |
| O | W | O | W | O |
| O | O | W | W | O |
| O | O | O | O | O |

De kolom is: W, W, W, O, O, O, O, O.

**3. Toon met een waarheidstabel aan dat (A ⇒ B) ∧ (B ⇒ A) equivalent is met A ⇔ B.**

*Uitwerking:*

| A | B | A ⇒ B | B ⇒ A | (A ⇒ B) ∧ (B ⇒ A) | A ⇔ B |
| --- | --- | --- | --- | --- | --- |
| W | W | W | W | W | W |
| W | O | O | W | O | O |
| O | W | W | O | O | O |
| O | O | W | W | W | W |

De kolommen zijn identiek, dus (A ⇒ B) ∧ (B ⇒ A) ⇔ (A ⇔ B).

**4. Wat is een tautologie? Geef een voorbeeld en controleer het met een waarheidstabel. Geef daarnaast een contradictie en controleer die ook.**

*Uitwerking:* Een **tautologie** is een uitspraak die voor elke combinatie van waarheidswaarden waar is. Voorbeeld: A ∨ ¬A.

| A | ¬A | A ∨ ¬A |
| --- | --- | --- |
| W | O | W |
| O | W | W |

Een **contradictie** is een uitspraak die voor elke combinatie onwaar is. Voorbeeld: A ∧ ¬A.

| A | ¬A | A ∧ ¬A |
| --- | --- | --- |
| W | O | O |
| O | W | O |

**5. Bepaal of (A ∨ B) ∧ ¬A equivalent is met B ∧ ¬A. Maak daarvoor de volledige waarheidstabel.**

*Uitwerking:*

| A | B | A ∨ B | ¬A | (A ∨ B) ∧ ¬A | B ∧ ¬A |
| --- | --- | --- | --- | --- | --- |
| W | W | W | O | O | O |
| W | O | W | O | O | O |
| O | W | W | W | W | W |
| O | O | O | W | O | O |

De kolommen zijn identiek: de uitspraken zijn equivalent. Beide zijn alleen waar als A onwaar en B waar is.

**6. Foutenanalyse bij een online formulier: het formulier geeft een foutmelding als “het wachtwoord is fout OF de e-mail is niet ingevuld”. Stel W = het wachtwoord is juist en E = de e-mail is ingevuld. Een leerling beweert: “Als W waar is en E onwaar is, is er geen foutmelding, want het wachtwoord is juist.” Klopt dat? En wat als W onwaar is en E waar? Maak de volledige waarheidstabel voor ¬W ∨ ¬E en leg uit.**

*Uitwerking:* De foutmelding is ¬W ∨ ¬E (het wachtwoord is fout OF de e-mail is niet ingevuld).

| W | E | ¬W | ¬E | ¬W ∨ ¬E (foutmelding) |
| --- | --- | --- | --- | --- |
| W | W | O | O | O |
| W | O | O | W | W |
| O | W | W | O | W |
| O | O | W | W | W |

- De bewering van de leerling is **fout**: bij W = W en E = O is ¬W = O maar ¬E = W, dus O ∨ W = W: er **is** wel een foutmelding, want de e-mail is niet ingevuld.
- Juist wachtwoord en ingevulde e-mail (W = W, E = W): ¬W = O en ¬E = O, dus O ∨ O = O: **geen foutmelding**.
- Fout wachtwoord en ingevulde e-mail (W = O, E = W): ¬W = W, dus W ∨ O = W: **wel een foutmelding**.

## B2 · Sneller klaar?

**Is de uitspraak ((A ⇒ B) ∧ (B ⇒ C)) ⇒ (A ⇒ C) een tautologie? Maak de volledige waarheidstabel met drie variabelen.**

*Uitwerking:* Ja, het is een **tautologie**.

| A | B | C | A ⇒ B | B ⇒ C | (A ⇒ B) ∧ (B ⇒ C) | A ⇒ C | geheel |
| --- | --- | --- | --- | --- | --- | --- | --- |
| W | W | W | W | W | W | W | W |
| W | W | O | W | O | O | O | W |
| W | O | W | O | W | O | W | W |
| W | O | O | O | W | O | O | W |
| O | W | W | W | W | W | W | W |
| O | W | O | W | O | O | O | W |
| O | O | W | W | W | W | W | W |
| O | O | O | W | W | W | W | W |

De laatste kolom is in elke rij W: de uitspraak is altijd waar. (Als de voorwaarde (A ⇒ B) ∧ (B ⇒ C) onwaar is, is de implicatie automatisch waar.)

## C1 · Exitticket

**Vraag:** Welke uitspraak is equivalent met `\(\neg(A \lor B)\)`?

**Keuzes:**
1. `\(\neg A \lor \neg B\)`
2. `\(\neg A \land \neg B\)`
3. `\(A \land B\)`
4. `\(A \Rightarrow B\)`

**Juist antwoord:** optie 2 (index 1): **`\(\neg A \land \neg B\)`**.
- Uitleg met de waarheidstabel:

| A | B | A ∨ B | ¬(A ∨ B) | ¬A | ¬B | ¬A ∧ ¬B |
| --- | --- | --- | --- | --- | --- | --- |
| W | W | W | O | O | O | O |
| W | O | W | O | O | W | O |
| O | W | W | O | W | O | O |
| O | O | O | W | W | W | W |

De kolommen van ¬(A ∨ B) en ¬A ∧ ¬B zijn identiek: O, O, O, W. Dat is de regel van De Morgan: ¬(A ∨ B) ⇔ ¬A ∧ ¬B.

**Waarom de andere opties fout zijn:**
- **Optie 1, ¬A ∨ ¬B:** de leerling past De Morgan toe maar vergeet dat de disjunctie in het geheel een conjunctie wordt. Bij A = W, B = O is ¬(A ∨ B) = O, maar ¬A ∨ ¬B = O ∨ W = W: niet equivalent.
- **Optie 3, A ∧ B:** de leerling laat de negaties weg. Bij A = W, B = W is ¬(A ∨ B) = O, maar A ∧ B = W.
- **Optie 4, A ⇒ B:** dit is gelijk aan ¬A ∨ B, niet aan ¬(A ∨ B). Bij A = O, B = W is A ⇒ B = W, maar ¬(A ∨ B) = O.

## C2 · Doelen

| “Ik kan …”-doel | Bewijs uit B of C |
| --- | --- |
| Ik kan de waarheidswaarde van samenstellingen met ¬, ∧, ∨, ⇒ en ⇔ bepalen met een waarheidstabel. | B1 opgaven 1–4 (A ⇒ B, ¬A ∨ B, A ⇔ B en A ⇒ (B ∨ C) met drie variabelen); B2 opdrachten 1, 2 en 5; C1 met ¬(A ∨ B). |
| Ik kan controleren of twee logische uitspraken equivalent zijn door hun waarheidstabellen te vergelijken. | B1 opgaven 1 en 2 (A ⇒ B en ¬A ∨ B hebben dezelfde kolom); B2 opdrachten 1, 3 en 5; C1 met ¬(A ∨ B) ⇔ ¬A ∧ ¬B. |
| Ik kan herkennen of een uitspraak een tautologie, een contradictie of geen van beide is. | B1 opgaven 5 en 6 (A ∨ ¬A, A ∧ ¬A); B2 opdracht 4; B2 extra (hypothetische syllogisme is een tautologie); C1 uitleg. |
