# Oppervlakte en volume van ruimtefiguren

Leerplandoel: LPD 27 · Oppervlakte en volume van ruimtefiguren (I-Wis-a, Wiskunde 1ste graad A-stroom) — geldt voor alle leerlingen van de 1e graad A-stroom. Het leerplandoel vraagt dat leerlingen oppervlakte en volume van ruimtefiguren berekenen: kubus, balk en cilinder.

- **Les-id:** `oppervlakte-en-volume`
- **Route:** `/stem/lessen/oppervlakte-en-volume/`
- **Lesdata:** `src/lessons/oppervlakte-en-volume.js`
- **Bordtitel:** *Hoe bereken je de oppervlakte en het volume van een kubus, balk en cilinder?*
- **Tijdsindicatie:** A 15 min · B 30 min · C 5 min
- **Labtype:** `arithmetic` (4 opgaven, 7 stappen)
- **Bron:** geïnspireerd op Nando 1, LPD 27 (oppervlakte en volume van ruimtefiguren). Alle voorbeelden, contexten en opdrachten zijn eigen materiaal. In het lab en in de oefeningen gebruiken we de afspraak π ≈ 3,14.

## Benodigde middelen

- **Projectie:** ABC-bord in de browser op beamer of groot scherm.
- **Leerlingen:** schrift, potlood en eventueel een liniaal om schetsen te maken.
- **Optionele Toolbox (internet):** **GeoGebra rekenmachine** — `https://www.geogebra.org/scientific` om de uitkomsten te controleren.
- **Niet nodig:** handboek, leerlingentoestellen of aparte werkbladen.

## A1 · Voorkennis

### Vraag 1 (`kubusvolume`)

**Vraag:** Een kubus heeft ribbe 3 cm. Hoeveel kleine kubusjes van 1 cm³ passen erin? Bereken met een macht.

**Figuur:** `arithmetic` met de uitdrukking `3^3`.

**Modelantwoord:** 3³ = 3 · 3 · 3 = 27, dus er passen 27 kubusjes van 1 cm³ in: het volume is 27 cm³.

### Vraag 2 (`balkvolume`)

**Vraag:** Een balk heeft lengte 4 cm, breedte 3 cm en hoogte 5 cm. Bereken het volume.

**Modelantwoord:** 4 · 3 · 5 = 60 cm³. Eerst de oppervlakte van het grondvlak: 4 · 3 = 12 cm², daarna 12 · 5 = 60 cm³.

## A2 · Presentatie

1. **Titel — Oppervlakte en volume van ruimtefiguren.** Onderschrift: kubus, balk en cilinder.
2. **Denkvraag — Hoeveel zijvlakken heeft een kubus?** Een kubus heeft 6 even grote vierkante zijvlakken. Eén zijvlak bij ribbe 3 cm: 3² = 9 cm². Totale oppervlakte: 6 · 9 = 54 cm².
3. **Definitie — Oppervlakte en volume.** De oppervlakte van een ruimtefiguur is de som van de oppervlakten van alle grensvlakken. Het volume is de grootte van de ruimte binnenin de figuur.
   - Volume van een balk of kubus: volume = oppervlakte van het grondvlak · hoogte = l · b · h.
   - Volume van een cilinder: volume = π · r² · h (oppervlakte van het grondvlak keer de hoogte).
   - Oppervlakte van een kubus: 6 · z².
   - Oppervlakte van een balk: 2 · (l · b + l · h + b · h).
   - Oppervlakte van een cilinder: 2 · π · r² + 2 · π · r · h (twee grondvlakken + mantel).
   - 1 dm³ = 1 L en 1 cm³ = 1 mL.
   - Voorbeelden: kubus ribbe 3 cm: V = 3³ = 27 cm³ en A = 6 · 3² = 54 cm²; balk 4 × 3 × 5 cm: V = 4 · 3 · 5 = 60 cm³ en A = 2 · (12 + 20 + 15) = 94 cm².
4. **Uitgewerkt voorbeeld — Kubus met ribbe 3 cm.**
   - V = z³ = 3³ = 27 cm³ (ribbe · ribbe · ribbe).
   - A = 6 · z² = 6 · 3² = 6 · 9 = 54 cm² (zes even grote vierkante zijvlakken).
   - Let op de eenheden: volume in cm³, oppervlakte in cm².
5. **Uitgewerkt voorbeeld — Balk 4 cm × 3 cm × 5 cm.**
   - V = l · b · h = 4 · 3 · 5 = 60 cm³ (eerst het grondvlak: 4 · 3 = 12 cm²; dan 12 · 5 = 60 cm³).
   - A = 2 · (l · b + l · h + b · h): twee vlakken van 4 × 3, twee van 4 × 5 en twee van 3 × 5.
   - A = 2 · (12 + 20 + 15) = 2 · 47 = 94 cm².
6. **Uitgewerkt voorbeeld — Cilinder met straal 2 cm en hoogte 5 cm (π ≈ 3,14).**
   - Grondvlak: π · r² = 3,14 · 4 = 12,56 cm².
   - V = π · r² · h = 3,14 · 2² · 5 = 12,56 · 5 = 62,8 cm³.
   - Mantel: A_mantel = 2 · π · r · h = 2 · 3,14 · 2 · 5 = 62,8 cm² (de uitgerolde mantel is een rechthoek: omtrek van de cirkel · hoogte).
   - Totale oppervlakte: A = 2 · 3,14 · 2² + 62,8 = 25,12 + 62,8 = 87,92 cm².
7. **Vergelijking — Volume of oppervlakte?**
   - **Oppervlakte:** som van de grensvlakken; je berekent elk vlak en telt ze op; eenheid cm², m²; voorbeeld kubus ribbe 3: 6 · 3² = 54 cm².
   - **Volume:** de ruimte binnenin: oppervlakte van het grondvlak keer de hoogte; eenheid cm³, dm³, m³; voorbeeld kubus ribbe 3: 3³ = 27 cm³.
8. **Uitgewerkt voorbeeld — Eenheden omrekenen.**
   - 1 dm³ = 1 L (een kubus van 10 cm op 10 cm op 10 cm is 1 dm³).
   - 1 dm³ = 10 · 10 · 10 = 1000 cm³. Dus 1 L = 1000 cm³ = 1000 mL.
   - 1 cm³ = 1 mL. En 1 m³ = 1000 dm³ = 1000 L.
9. **Samenvatting — Onthoud.**
   - Kubus: V = z³ en A = 6 · z².
   - Balk: V = l · b · h en A = 2 · (l · b + l · h + b · h).
   - Cilinder: V = π · r² · h, mantel = 2 · π · r · h en A = 2 · π · r² + 2 · π · r · h.
   - 1 dm³ = 1 L, 1 cm³ = 1 mL en 1 dm³ = 1000 cm³.
   - Volume in cm³, oppervlakte in cm².

## B1 · Leerlab

De leerling typt per stap de uitkomst in (zonder eenheid). De controle vergelijkt de exacte waarde: `62,8` en `62.8` zijn gelijk; `62` is niet gelijk aan `62,8`. Voor de cilinder gebruiken we π ≈ 3,14, zoals in de opgave vermeld staat.

| Opgave | Stap | Wat de leerling doet | Juiste invoer | Waarde |
| --- | --- | --- | --- | --- |
| 1 · `kubus` (`3^3`) | 1 | volume: 3³ | `3^3` | 27 |
|  | 2 | oppervlakte: 6 · 3² | `6 * 3^2` | 54 |
| 2 · `balk` (`4 * 3 * 5`) | 1 | volume: 4 · 3 · 5 | `4 * 3 * 5` | 60 |
|  | 2 | oppervlakte: 2 · (4·3 + 4·5 + 3·5) | `2 * (4*3 + 4*5 + 3*5)` | 94 |
| 3 · `cilinder-volume` (`3,14 * 2^2 * 5`) | 1 | volume: 3,14 · 2² · 5 | `3,14 * 2^2 * 5` | 62,8 |
| 4 · `cilinder-oppervlakte` (`2 * 3,14 * 2 * 5`) | 1 | mantel: 2 · 3,14 · 2 · 5 | `2 * 3,14 * 2 * 5` | 62,8 |
|  | 2 | oppervlakte: 2 · 3,14 · 2² + mantel | `2 * 3,14 * 2^2 + 2 * 3,14 * 2 * 5` | 87,92 |

**Typische fouten en feedback:**

- **Opgave 1, stap 1:** `9` (berekent 3² = 9 en vergeet de derde ribbe) of `6` (3 + 3). De hint: ribbe · ribbe · ribbe = 3 · 3 · 3.
- **Opgave 1, stap 2:** `27` (het volume ingevuld) of `9` (alleen 3², vergeet 6 vlakken). De hint: eerst 3² = 9, dan 6 · 9.
- **Opgave 2, stap 1:** `12` (alleen het grondvlak 4 · 3) of `47` (12 + 20 + 15). De hint: vermenigvuldig lengte, breedte en hoogte.
- **Opgave 2, stap 2:** `47` (vergeet te vermenigvuldigen met 2; elk rechthoekig vlak komt twee keer voor). De hint: 12 + 20 + 15 = 47 en dan maal 2.
- **Opgave 3, stap 1:** `25,12` (3,14 · 2³ of 3,14 · 4 · 2) of `31,4` (vergeet 2², rekent 3,14 · 2 · 5). De hint: eerst 2² = 4, dan 3,14 · 4 = 12,56 en 12,56 · 5.
- **Opgave 4, stap 1:** `25,12` (vergeet de hoogte of de factor 2) of `125,6` (3,14 · 2² · 5, dat is het volume). De hint: de mantel is 2 · π · r · h.
- **Opgave 4, stap 2:** `62,8` (alleen de mantel, vergeet de twee grondvlakken) of `25,12` (alleen de twee grondvlakken). De hint: twee grondvlakken 2 · 3,14 · 4 = 25,12 plus 62,8.

## B2 · Verplichte opdrachten

1. **Bereken het volume en de oppervlakte van een kubus met ribbe 4 cm.**
   - Volume: V = 4³ = 4 · 4 · 4 = 64 cm³.
   - Oppervlakte: A = 6 · 4² = 6 · 16 = 96 cm².

2. **Bereken het volume en de oppervlakte van een balk met lengte 6 cm, breedte 4 cm en hoogte 2 cm.**
   - Volume: V = 6 · 4 · 2 = 48 cm³.
   - Oppervlakte: A = 2 · (6·4 + 6·2 + 4·2) = 2 · (24 + 12 + 8) = 2 · 44 = 88 cm².

3. **Bereken het volume van een cilinder met straal 3 cm en hoogte 10 cm (π ≈ 3,14).**
   - Grondvlak: 3,14 · 3² = 3,14 · 9 = 28,26 cm².
   - Volume: V = 28,26 · 10 = 282,6 cm³.

4. **Een balkvormige doos meet 30 cm op 20 cm op 15 cm. Bereken het volume in cm³, dm³ en liter.**
   - Volume: 30 · 20 · 15 = 9000 cm³.
   - 1000 cm³ = 1 dm³, dus 9000 cm³ = 9 dm³.
   - 1 dm³ = 1 L, dus 9 dm³ = 9 L.
   - **Antwoord:** 9000 cm³ = 9 dm³ = 9 L.

5. **Context:** Een aquarium is een balk van 60 cm lang, 30 cm breed en 40 cm hoog. Hoeveel liter water bevat het als het tot 35 cm hoogte gevuld is?
   - Volume water: 60 · 30 · 35 = 63 000 cm³.
   - 63 000 cm³ = 63 dm³ = 63 L (want 1000 cm³ = 1 dm³ = 1 L).
   - **Antwoord:** 63 L.

6. **Foutenanalyse:** Een leerling berekent voor een kubus met ribbe 3 cm: «Oppervlakte = 3³ = 27 cm³ en volume = 6 · 3² = 54 cm².» Wat verwisselt de leerling? Verbeter met de juiste eenheden. En hij berekent de oppervlakte van een balk 4 × 3 × 5 als 4 · 3 + 4 · 5 + 3 · 5 = 47 cm². Wat vergeet hij?
   - De leerling verwisselt oppervlakte en volume: volume = 3³ = 27 cm³ en oppervlakte = 6 · 3² = 54 cm².
   - Bij de balk vergeet hij dat elk rechthoekig vlak twee keer voorkomt (voor- en achterkant, links en rechts, boven en onder). Hij moet nog met 2 vermenigvuldigen: A = 2 · (4·3 + 4·5 + 3·5) = 2 · 47 = 94 cm².

**Criteria voor open werk (B2):**

- De leerling schrijft achter elk resultaat de juiste eenheid: cm³ voor volume, cm² voor oppervlakte, dm³ of L voor inhoud.
- Bij de balk staat de factor 2 en drie verschillende rechthoekige vlakken.
- Bij de cilinder staat eerst het grondvlak (π · r²) en daarna de vermenigvuldiging met de hoogte.
- Bij de contextopgave staat de omzetting 1000 cm³ = 1 dm³ = 1 L expliciet.

## B2 · Sneller klaar?

**Opdracht:** Een kubus met ribbe 6 cm heeft een cilindervormig gat met straal 2 cm over de volle hoogte (π ≈ 3,14). Bereken het volume dat overblijft.

**Uitwerking:**

- Volume van de kubus: V = 6³ = 216 cm³.
- Volume van het cilindervormige gat: V = π · r² · h = 3,14 · 2² · 6 = 3,14 · 4 · 6 = 12,56 · 6 = 75,36 cm³.
- Resterend volume: 216 − 75,36 = 140,64 cm³.
- **Antwoord:** 140,64 cm³.

## C1 · Exitticket

**Vraag:** Een balkvormige doos is 10 cm lang, 5 cm breed en 4 cm hoog. Hoeveel bedraagt het volume?

**Figuur:** `arithmetic` met de uitdrukking `10 * 5 * 4`.

**Berekening:** V = l · b · h = 10 · 5 · 4 = 200 cm³.

**Juiste keuze:** **Keuze 1** — 200 cm³.

| Keuze | Antwoord | Duiding van de fout |
| :---: | --- | --- |
| 1 | **200 cm³** | **Juist:** 10 · 5 · 4 = 200 cm³. |
| 2 | 200 cm² | **Fout:** juist getal, maar verkeerde eenheid: cm² is een oppervlakte-eenheid, niet een volume-eenheid. |
| 3 | 220 cm³ | **Fout:** berekent de totale oppervlakte 2 · (10·5 + 10·4 + 5·4) = 2 · 110 = 220 cm² en noemt die volume. |
| 4 | 110 cm³ | **Fout:** berekent alleen de som van de drie verschillende vlakken (50 + 40 + 20 = 110) en vergeet de factor 2; bovendien is dat een oppervlakte, geen volume. |

## C2 · Doelen

- **Ik kan de oppervlakte van een kubus, balk en cilinder berekenen als de som van de grensvlakken.**
  - Bewijs: B1 opgaven 1, 2 en 4 (kubus 54 cm²; balk 94 cm²; cilinder 87,92 cm²), B2 opgaven 1, 2 en 6 (foutenanalyse: vergeten factor 2) en C1 (afleider 220 cm³).
- **Ik kan het volume berekenen als de oppervlakte van het grondvlak keer de hoogte.**
  - Bewijs: B1 opgaven 1, 2 en 3 (kubus 27 cm³; balk 60 cm³; cilinder 62,8 cm³), B2 opgaven 1–4 en 6, B2 Sneller klaar (140,64 cm³) en C1 (200 cm³).
- **Ik kan rekenen met de eenheden cm², cm³, dm³ en liter en daarbij 1 dm³ = 1 L gebruiken.**
  - Bewijs: B2 opgaven 4 (9000 cm³ = 9 dm³ = 9 L) en 5 (63 000 cm³ = 63 L), B2 opgave 6 (eenheden cm² versus cm³), C1 (afleider 200 cm²).
