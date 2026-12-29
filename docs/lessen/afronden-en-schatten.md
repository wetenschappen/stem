# Afronden en schatten

Leerplandoel: LPD 17 · Afronden en schatten (I-Wis-a, Wiskunde 1ste graad A-stroom) — geldt voor alle leerlingen van de 1e graad A-stroom. Het leerplandoel vraagt dat leerlingen resultaten van bewerkingen afronden en schatten.

- **Les-id:** `afronden-en-schatten`
- **Route:** `/stem/lessen/afronden-en-schatten/`
- **Lesdata:** `src/lessons/afronden-en-schatten.js`
- **Bordtitel:** *Hoe rond je af en hoe schat je een uitkomst?*
- **Tijdsindicatie:** A 15 min · B 30 min · C 5 min
- **Labtype:** `arithmetic` (4 opgaven, 5 stappen)
- **Bron:** geïnspireerd op Nando 1, LPD 17 (afronden en schatten). Alle voorbeelden, contexten en opdrachten zijn eigen materiaal.

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen:** schrift en potlood.
- **Optionele Toolbox (internet):** **GeoGebra rekenmachine** — `https://www.geogebra.org/scientific` om de exacte uitkomst met de schatting te vergelijken.
- **Niet nodig:** handboek, leerlingentoestellen of aparte werkbladen.

## A1 · Voorkennis

### Vraag 1 (`afronden`)

**Vraag:** Rond 3,456 af op één cijfer na de komma en op twee cijfers na de komma.

**Figuur:** `arithmetic` met de uitdrukking `3,456`.

**Modelantwoord:** 3,5 en 3,46. Voor één cijfer na de komma kijk je naar de tweede decimaal (5): 5 is 5 of meer, dus 3,4 wordt 3,5. Voor twee cijfers na de komma kijk je naar de derde decimaal (6): 6 is 5 of meer, dus 3,45 wordt 3,46.

### Vraag 2 (`schatten`)

**Vraag:** Schat 39 · 21 door beide factoren af te ronden op een tiental. Klopt de schatting als de exacte uitkomst 819 is?

**Modelantwoord:** 40 · 20 = 800. De exacte uitkomst 819 ligt dicht bij 800, dus de schatting bevestigt de orde van grootte. Een schatting is niet exact: ze dient om fouten zoals een vergeten nul of een verkeerde bewerking op te sporen.

## A2 · Presentatie

1. **Titel — Afronden en schatten.** Onderschrift: kijk naar het eerste cijfer dat wegvalt.
2. **Denkvraag — Rond 4,96 af op de eenheid: 4 of 5?** 5. De eenheid is 4 en het eerste cijfer dat wegvalt is de tiende: 9. Omdat 9 ≥ 5, wordt de eenheid één groter: 4 wordt 5.
3. **Definitie — Afronden.** Om af te ronden op een bepaalde plaats kijk je alleen naar het eerste cijfer rechts van die plaats.
   - Cijfer 0, 1, 2, 3 of 4 (kleiner dan 5): het cijfer ervoor blijft gelijk.
   - Cijfer 5, 6, 7, 8 of 9 (5 of groter): het cijfer ervoor wordt één groter.
   - Op eenheden: kijk naar de tienden. Op tienden: kijk naar de honderdsten. Op honderdsten: kijk naar de duizendsten.
   - Rond pas op het einde af, niet bij tussenstappen.
   - Voorbeelden: 3,147 op tienden → 3,1 (honderdsten 4 is kleiner dan 5); 3,147 op honderdsten → 3,15 (duizendsten 7 is 5 of meer); 17,382 op tienden → 17,4 (honderdsten 8 is 5 of meer).
4. **Uitgewerkt voorbeeld — Afronden op verschillende plaatsen: 17,382.**
   - Op één cijfer na de komma (tienden): kijk naar 8 → 17,3 wordt 17,4.
   - Op twee cijfers na de komma (honderdsten): kijk naar 2 → blijft 17,38.
   - Op de eenheid: kijk naar 3 (kleiner dan 5) → blijft 17.
5. **Uitgewerkt voorbeeld — Zinvol afronden in contexten.**
   - 29 leerlingen over busjes van 6: 29 : 6 = 4,833… Je hebt geen 4,83 busjes; 4 busjes zijn te weinig (4 · 6 = 24), dus je rondt naar boven af tot 5 busjes.
   - Geld: 12,346 euro → 12,35 euro. Je rondt af op centen (twee cijfers na de komma): de duizendsten 6 is 5 of meer.
6. **Uitgewerkt voorbeeld — Schatten om te controleren: 48,7 · 21,2.**
   - 48,7 ≈ 50 en 21,2 ≈ 20.
   - Schatting: 50 · 20 = 1000.
   - Exact: 48,7 · 21,2 = 1032,44. De schatting 1000 ligt dichtbij, dus de uitkomst is aannemelijk. Afgerond op de eenheid is de exacte uitkomst 1032.
7. **Stappen — Schatten om te controleren.**
   - Rond de getallen af op ronde getallen (tientallen, honderdtallen, eenheden) en reken eenvoudig verder.
   - Vergelijk de schatting met de exacte uitkomst: ze moeten in dezelfde orde van grootte liggen.
   - Een schatting is geen exact antwoord; ze dient om grove fouten op te sporen, zoals een vergeten nul of een verkeerde bewerking.
   - Rond pas op het einde af als je een afgerond exact antwoord nodig hebt.
8. **Samenvatting — Onthoud.**
   - Afronden: kijk naar het eerste cijfer dat wegvalt. Kleiner dan 5: blijft; 5 of groter: één omhoog.
   - Geld: afronden op centen (twee cijfers na de komma).
   - Aantallen in context (busjes, personen): rond zinvol naar boven of naar beneden af.
   - Schatten: ronde getallen gebruiken om de uitkomst te controleren.

## B1 · Leerlab

De leerling typt per stap de uitkomst in. De controle vergelijkt de exacte waarde: `17,4` en `17.4` zijn gelijk; `17,38` is niet gelijk aan `17,4`. Voor de schatting mag de leerling de berekening (`50 * 20`) of de uitkomst (`1000`) typen; beide hebben dezelfde exacte waarde.

| Opgave | Stap | Wat de leerling doet | Juiste invoer | Waarde |
| --- | --- | --- | --- | --- |
| 1 · `rond-tiende` (`17,382`) | 1 | 17,382 afronden op één cijfer na de komma | `17,4` | 17,4 |
| 2 · `rond-eenheid` (`2,95`) | 1 | 2,95 afronden op de eenheid | `3` | 3 |
| 3 · `schatten` (`48,7 * 21,2`) | 1 | 48,7 · 21,2 schatten met tientallen | `50 * 20` | 1000 |
| 4 · `exact-en-afronden` (`48,7 * 21,2`) | 1 | 48,7 · 21,2 exact | `48,7 * 21,2` | 1032,44 |
|  | 2 | 1032,44 afronden op de eenheid | `1032` | 1032 |

**Typische fouten en feedback:**

- **Opgave 1:** `17,38` (afgerond op twee cijfers na de komma in plaats van op één) of `17,3` (alleen de cijfers overgeschreven, de 8 niet gebruikt). De hint: kijk naar het eerste cijfer dat wegvalt: 8.
- **Opgave 2:** `2` (het cijfer 9 na de komma niet in rekening gebracht) of `2,9` (afgerond op tienden). De hint: kijk naar de tiende: 9 is 5 of meer, dus 2 wordt 3.
- **Opgave 3:** `49 * 21` (afgerond op eenheden in plaats van op tientallen) of `48,7 * 21,2` (niet geschat). De hint: 48,7 ≈ 50 en 21,2 ≈ 20.
- **Opgave 4, stap 1:** `1000` (de schatting ingevuld in plaats van de exacte berekening). De hint: vermenigvuldig beide decimale getallen.
- **Opgave 4, stap 2:** `1032,4` (afgerond op tienden) of `1033` (verkeerd naar boven afgerond). De hint: de tiende is 4, kleiner dan 5.

## B2 · Verplichte opdrachten

1. **Rond af op de eenheid: 7,62, 7,48 en 7,5.**
   - 7,62: tiende 6 ≥ 5 → 8.
   - 7,48: tiende 4 < 5 → 7.
   - 7,5: tiende 5 ≥ 5 → 8.

2. **Rond af op één cijfer na de komma: 3,247 en 3,253. Rond 3,247 daarna ook af op twee cijfers na de komma.**
   - 3,247 op tienden: honderdsten 4 < 5 → 3,2.
   - 3,253 op tienden: honderdsten 5 ≥ 5 → 3,3.
   - 3,247 op honderdsten: duizendsten 7 ≥ 5 → 3,25.

3. **Rond in euro's af op centen: 12,346 euro en 5,995 euro.**
   - 12,346 euro op twee cijfers na de komma: duizendsten 6 ≥ 5 → € 12,35.
   - 5,995 euro: duizendsten 5 ≥ 5 → 5,99 wordt 6,00, dus € 6,00.

4. **Schat eerst met ronde getallen en bereken daarna exact: 31,8 · 19,4.**
   - Schatting: 30 · 20 = 600.
   - Exact: 31,8 · 19,4 = 616,92.
   - De schatting 600 ligt dicht bij 616,92; afgerond op de eenheid is de exacte uitkomst 617.

5. **Context:** Een klas van 32 leerlingen gaat met busjes van 7 zitplaatsen naar een museum. Hoeveel busjes heb je minstens nodig? Reken uit en concludeer.
   - 32 : 7 = 4,571…
   - 4 busjes hebben 4 · 7 = 28 plaatsen: te weinig. 5 busjes hebben 5 · 7 = 35 plaatsen: genoeg.
   - **Antwoord:** minstens 5 busjes. Je rondt hier naar boven af, want je hebt geen 4,57 busjes.

6. **Foutenanalyse:** Een leerling schrijft: «Rond 3,456 af op één cijfer na de komma: 3,4, want het eerste cijfer na de komma is 4.» En hij schrijft «48,7 × 21,2 = 1000» als exacte uitkomst. Wat gaat er in beide zinnen fout? Verbeter.
   - Bij 3,456 op één cijfer na de komma kijk je niet naar de tiende (4), maar naar het eerste cijfer dat wegvalt: de honderdsten (5). Omdat 5 ≥ 5 wordt 3,4 afgerond naar 3,5. Juist: 3,456 ≈ 3,5.
   - 1000 is alleen een schatting (50 · 20). De exacte uitkomst is 48,7 · 21,2 = 1032,44. Juist: 1032,44 (of afgerond op de eenheid 1032).

**Criteria voor open werk (B2):**

- De leerling schrijft bij elke afronding welk cijfer het eerste is dat wegvalt.
- Bij contexten staat de berekening én de conclusie (naar boven of naar beneden afronden, met reden).
- De exacte uitkomst en de schatting worden duidelijk onderscheiden.
- De eenheden (€, cm, m²) staan in het antwoord.

## B2 · Sneller klaar?

**Opdracht:** Een doos bevat 1250 stickers. Je vult zakjes met 24 stickers. Hoeveel volledige zakjes kun je vullen en hoeveel stickers blijven over? Moet je hier naar boven of naar beneden afronden?

**Uitwerking:**

- 1250 : 24 = 52,0833…
- 52 volledige zakjes: 52 · 24 = 1248 stickers.
- 1250 − 1248 = 2 stickers blijven over.
- Je rondt hier naar beneden af op 52 zakjes, want het gaat om volledige zakjes: voor een 53e zakje heb je tekort (je hebt maar 2 stickers over).
- Controle: 53 · 24 = 1272 > 1250.
- **Antwoord:** 52 volledige zakjes en 2 stickers over.

## C1 · Exitticket

**Vraag:** Rond 2,347 af op twee cijfers na de komma.

**Figuur:** `arithmetic` met de uitdrukking `2,347`.

**Berekening:** het eerste cijfer dat wegvalt is de duizendsten: 7. Omdat 7 ≥ 5, wordt de honderdsten 4 één groter: 2,35.

**Juiste keuze:** **Keuze 2** — 2,35.

| Keuze | Antwoord | Duiding van de fout |
| :---: | --- | --- |
| 1 | 2,34 | **Fout:** neemt alleen de eerste twee decimalen over en rondt niet af met de 7 (duizendsten). |
| 2 | **2,35** | **Juist:** de duizendsten 7 is 5 of meer, dus 2,34 wordt 2,35. |
| 3 | 2,3 | **Fout:** rondt af op één cijfer na de komma (tienden) in plaats van op twee cijfers na de komma. |
| 4 | 2,4 | **Fout:** rondt twee keer af: eerst 2,347 → 2,35, daarna 2,35 → 2,4. Je rondt maar één keer af en kijkt naar het eerste cijfer dat wegvalt (7), dus het resultaat is 2,35. |

## C2 · Doelen

- **Ik kan een getal afronden op eenheden, tienden of honderdsten.**
  - Bewijs: B1 opgaven 1 en 2 (17,382 → 17,4; 2,95 → 3), B2 opgaven 1 en 2 (7,62 → 8; 3,247 → 3,2 en 3,25) en C1 (2,347 → 2,35).
- **Ik kan zinvol afronden in een context zoals geld of aantallen personen.**
  - Bewijs: B1 opgaven 3 en 4 (schatten en afronden van 1032,44 → 1032), B2 opgaven 3 (€ 12,35; € 6,00) en 5 (32 leerlingen → 5 busjes), B2 Sneller klaar (1250 stickers → 52 zakjes en 2 over).
- **Ik kan een uitkomst schatten met ronde getallen en die schatting gebruiken als controle.**
  - Bewijs: B1 opgave 3 (50 · 20 = 1000), B2 opgave 4 (600 versus 616,92), B2 opgave 6 (foutenanalyse: 1000 is enkel de schatting, exact 1032,44) en A1 vraag 2.
