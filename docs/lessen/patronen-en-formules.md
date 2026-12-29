# Patronen en formules

Leerplandoel: I-Wis-a LPD 31 · Formules bij patronen en schema’s. Dit doel geldt voor alle leerlingen van de 1e graad A-stroom (verplicht doel in het leerplan I-Wis-a).

## Benodigde middelen

Geen. Schrift, potlood en eventueel kladpapier om het patroon te tekenen. Een rekenmachine is niet nodig.

## A1 · Voorkennis

1. **Vraag:** Bekijk de reeks 2, 5, 8, 11, … Welk getal komt erop volgend? Hoeveel moet je telkens bijdoen?
   **Modelantwoord:** Je moet telkens 3 bijdoen: \(5 - 2 = 3\), \(8 - 5 = 3\) en \(11 - 8 = 3\). Het volgende getal is \(11 + 3 = 14\).
2. **Vraag:** De formule \(n^2\) geeft het aantal kleine vierkantjes in een vierkant van \(n\) bij \(n\). Hoeveel vierkantjes heb je bij \(n = 5\)? En bij \(n = 6\)?
   **Modelantwoord:** Bij \(n = 5\): \(5^2 = 5 \cdot 5 = 25\) vierkantjes. Bij \(n = 6\): \(6^2 = 6 \cdot 6 = 36\) vierkantjes.

## A2 · Presentatie

1. **Titel:** Patronen en formules. Zoek de regelmaat en beschrijf ze met letters.
2. **Denkvraag “Lucifers tellen”:** figuur 1 heeft 4 lucifers, figuur 2 heeft 7, figuur 3 heeft 10. Het verschil is telkens 3, dus figuur 4 heeft \(10 + 3 = 13\) lucifers. De formule is \(3n + 1\): controleer \(3 \cdot 1 + 1 = 4\) en \(3 \cdot 2 + 1 = 7\).
3. **Van reeks naar formule:** de reeks \(4, 7, 10, \ldots\) heeft verschil 3 → \(3n\); invullen van \(n = 1\) geeft 3, maar figuur 1 heeft 4 lucifers, dus het vaste getal is 1 → \(3n + 1\). Voor figuur 10: \(3 \cdot 10 + 1 = 31\).
4. **Drie soorten patronen:**
   - Luciferspatroon \(3, 5, 7, 9, \ldots\): verschil 2 → \(2n + 1\) (\(n = 1\) geeft 3).
   - Vierkante tegels \(1, 4, 9, 16, \ldots\): figuur \(n\) heeft \(n \cdot n = n^2\) tegels; figuur 5 heeft 25 tegels.
   - Tafelschikking \(4, 6, 8, 10, \ldots\): verschil 2 → \(2n + 2\); bij 6 tafels: \(2 \cdot 6 + 2 = 14\) personen.
5. **Denkvraag “Niet elk patroon is lineair”:** bij vierkante tegels zijn de verschillen 3, 5, 7, … niet constant. Figuur 10 heeft \(10^2 = 100\) tegels.
6. **Het volgende getal en de 10e term:** bij \(3, 5, 7, 9\) is het verschil 2, de formule \(2n + 1\), de controle voor \(n = 1\): \(2 \cdot 1 + 1 = 3\), en de 10e term \(2 \cdot 10 + 1 = 21\). Bij vierkante tegels is de 10e term \(10^2 = 100\).
7. **Samenvatting:** zoek het constante verschil; stel de formule \(a \cdot n + b\) op; controleer voor \(n = 1, 2, 3\); bij vierkante patronen hoort \(n^2\).

## B1 · Leerlab

De leerling typt een getal of een formule met de letter \(n\). Het lab controleert numeriek, dus ook `n*n` of `2*n+1` is geldig.

| Opgave | Stap | Juist antwoord | Typische fout en waarom |
| --- | --- | --- | --- |
| 1 · lucifers \(3, 5, 7\) | Figuur 4 | `9` | `10` komt van \(5 \cdot 2\) of van figuur 3 + 3; je moet van 7 nog 2 bijdoen: 9. |
| 1 · lucifers | Formule voor figuur \(n\) | `2n + 1` | `2n` geeft bij \(n = 1\) het getal 2 in plaats van 3. `n + 2` geeft 3 bij \(n = 1\), maar 4 bij \(n = 2\) in plaats van 5. |
| 1 · lucifers | Figuur 10 | `21` | `20` komt van \(2 \cdot 10\) en vergeet het vaste getal 1. |
| 2 · vierkante tegels \(1, 4, 9, 16\) | Figuur 5 | `25` | `20` komt van \(4 \cdot 5\) en gebruikt het vaste verschil in plaats van \(n^2\). |
| 2 · vierkante tegels | Formule voor figuur \(n\) | `n^2` | `2n` geeft 1, 2, 3, … in plaats van 1, 4, 9, … `n*n` is ook juist. |
| 2 · vierkante tegels | Figuur 10 | `100` | `20` komt van \(2 \cdot 10\); figuur 10 is een vierkant van 10 bij 10. |
| 3 · tafels \(4, 6, 8\) | 5 tafels | `12` | `10` vergeet dat bij twee tafels het aantal 6 is en niet 4 + 4; je telt telkens 2 bij. |
| 3 · tafels | Formule voor \(n\) tafels | `2n + 2` | `2n` geeft 2 bij één tafel in plaats van 4. `4n` geeft 4, 8, 12, … en verdubbelt te veel. |
| 3 · tafels | 10 tafels | `22` | `20` komt van \(2 \cdot 10\) en vergeet het vaste getal 2. |

## B2 · Verplichte opdrachten

1. \(5, 8, 11\): het verschil is telkens 3. Figuur 4: \(11 + 3 = 14\) stokjes. De formule is \(3n + 2\): controle \(n = 1\) geeft \(3 \cdot 1 + 2 = 5\) en \(n = 2\) geeft \(3 \cdot 2 + 2 = 8\).
2. \(3n + 2\) bij \(n = 7\): \(3 \cdot 7 + 2 = 21 + 2 = 23\) stoelen.
3. Vierkante getallen \(1, 4, 9, 16, \ldots\): formule \(n^2\). De 12e term is \(12^2 = 144\).
4. \(20, 17, 14, 11, \ldots\): je trekt telkens 3 af (verschil −3). Het volgende getal is \(11 - 3 = 8\). De formule is \(20 - 3(n - 1) = 23 - 3n\). De 8e term: \(23 - 3 \cdot 8 = 23 - 24 = -1\). Controle van de reeks: 20, 17, 14, 11, 8, 5, 2, −1.
5. Vierkante moestuin met zijde \(n = 7\) m: omtrek \(4n = 4 \cdot 7 = 28\) m; oppervlakte \(n^2 = 7^2 = 49\) m².
6. Foutenanalyse: bij \(n = 1\) geeft \(2n + 4\) de waarde \(2 \cdot 1 + 4 = 6\), maar de reeks begint met 4. Het verschil 2 is wel juist, maar het vaste getal is 2 te groot. De juiste formule is \(2n + 2\): controle \(2 \cdot 1 + 2 = 4\), \(2 \cdot 2 + 2 = 6\), \(2 \cdot 3 + 2 = 8\).

## B2 · Sneller klaar?

Voor het patroon \(2, 6, 12, 20, \ldots\) is de formule \(n(n + 1)\). Bij \(n = 1\): \(1 \cdot 2 = 2\); bij \(n = 2\): \(2 \cdot 3 = 6\); bij \(n = 3\): \(3 \cdot 4 = 12\). Figuur 10 heeft \(10 \cdot 11 = 110\) blokjes. De formule is niet lineair: de verschillen zijn 4, 6, 8, … en groeien.

## C1 · Exitticket

Oplossing: \(6, 11, 16, 21\) heeft verschil 5. De formule is \(5n + 1\) (controle \(n = 1\): \(6\); \(n = 2\): \(11\)). Figuur 10 heeft \(5 \cdot 10 + 1 = 51\) eenheden. **Juist is keuze 3** (\(51\)).

| Keuze | Antwoord | Waarom fout |
| :---: | --- | --- |
| 1 | \(46\) | De leerling gebruikt \(n = 9\) in plaats van \(n = 10\): \(5 \cdot 9 + 1 = 46\) (één overgang te weinig). |
| 2 | \(50\) | De leerling berekent \(5 \cdot 10\) en vergeet het vaste getal 1. |
| 3 | **\(51\)** | Juist: \(5 \cdot 10 + 1 = 51\). |
| 4 | \(56\) | De leerling telt 10 keer de stap 5 op bij het eerste getal: \(6 + 5 \cdot 10 = 56\), maar er zijn maar 9 overgangen van figuur 1 naar figuur 10. |

## C2 · Doelen

- **Ik kan een regelmaat herkennen in een reeks getallen of een patroon.** Bewijs: A1, B1 opgaven 1–3 en B2 opgave 4.
- **Ik kan een letterformule opstellen bij een patroon met lucifers, tegels of tafels.** Bewijs: B1 opgaven 1–3 (formules `2n + 1`, `n^2`, `2n + 2`) en B2 opgaven 1, 3 en 5.
- **Ik kan een formule gebruiken om het volgende getal of de 10e term te berekenen.** Bewijs: B1 opgaven 1–3 (10e term/5e figuur), B2 opgaven 2, 4 en de extra opgave en C1 (10e term bij \(6, 11, 16, 21\)).
