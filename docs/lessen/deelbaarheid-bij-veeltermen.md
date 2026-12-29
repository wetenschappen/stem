# Deelbaarheid bij veeltermen

Leerplandoel: II-WisS''-d LPD B6 · Deelbaarheid bij veeltermen. Dit doel is een differentieel doel voor de 2e graad doorstroomfinaliteit · B+S'' (5 uur), leerplan II-WisS''-d.

## Benodigde middelen

Geen. Schrift en potlood. Een rekenmachine is niet nodig; controleer liever met \(D = d \cdot Q + R\).

## A1 · Voorkennis

1. **Vraag:** Bereken \(P(2)\) voor \(P(x) = x^2 - 3x + 1\).
   **Modelantwoord:** \(P(2) = 2^2 - 3 \cdot 2 + 1 = 4 - 6 + 1 = -1\).
2. **Vraag:** Deel 17 door 5 met rest. Schrijf als \(17 = 5 \cdot q + r\).
   **Modelantwoord:** \(17 = 5 \cdot 3 + 2\), dus het quotiënt \(q = 3\) en de rest \(r = 2\). De rest is kleiner dan de deler: \(0 \le 2 < 5\).

## A2 · Presentatie

1. **Titel:** Deelbaarheid bij veeltermen. Euclidische deling, reststelling, schema van Horner en veeltermvergelijkingen.
2. **Denkvraag “Welke graad heeft het quotiënt?”** Bij \((x^3 + 2x^2) : (x + 1)\) is de graad van het quotiënt \(3 - 1 = 2\). De rest heeft graad kleiner dan 1, dus de rest is een constant getal.
3. **Euclidische deling:** \(x^3 - 2x^2 + 3x - 5\) gedeeld door \(x - 2\). Algemeen: \(D = d \cdot Q + R\) met \(\text{graad}(R) < \text{graad}(d)\). Hier is \((x - 2)(x^2 + 3) + 1 = (x^3 - 2x^2 + 3x - 6) + 1 = x^3 - 2x^2 + 3x - 5\). Dus \(Q(x) = x^2 + 3\) en \(R(x) = 1\).
4. **Reststelling:** de rest van \(P(x)\) bij deling door \(x - a\) is \(P(a)\). Voor \(P(x) = x^3 - 2x^2 + 3x - 5\) en \(a = 2\): \(P(2) = 2^3 - 2 \cdot 2^2 + 3 \cdot 2 - 5 = 8 - 8 + 6 - 5 = 1\). De rest is 1, zoals bij de Euclidische deling.
5. **Schema van Horner:** coëfficiënten van \(P(x) = x^3 - 2x^2 + 3x - 5\): \(1, -2, 3, -5\) met \(a = 2\).
   - Breng 1 naar beneden.
   - \(2 \cdot 1 + (-2) = 0\).
   - \(2 \cdot 0 + 3 = 3\).
   - \(2 \cdot 3 + (-5) = 1\).
   De nieuwe coëfficiënten 1, 0 en 3 geven het quotiënt \(x^2 + 3\); de laatste waarde 1 is de rest.
6. **Deelbaarheid en veeltermvergelijking:** \(P(x) = x^3 - 3x^2 + 2x\). \(P(1) = 1 - 3 + 2 = 0\), dus \(x - 1\) is een deler. Horner met \(a = 1\) op \(1, -3, 2, 0\): 1; \(1 \cdot 1 + (-3) = -2\); \(1 \cdot (-2) + 2 = 0\); \(1 \cdot 0 + 0 = 0\). Het quotiënt is \(x^2 - 2x\) en de rest 0. Dan \(x^3 - 3x^2 + 2x = (x - 1)(x^2 - 2x) = (x - 1) \cdot x(x - 2)\). De oplossingen zijn \(x = 0\), \(x = 1\) en \(x = 2\).
7. **Samenvatting:** \(D = d \cdot Q + R\) met graad van \(R\) kleiner dan graad van \(d\); reststelling \(P(x) : (x - a) \Rightarrow\) rest \(P(a)\); \(x - a\) is een deler precies als \(P(a) = 0\); Horner geeft quotiënt en rest tegelijk.

## B1 · Leerlab

De leerling typt de getallen en het quotiënt. Het lab controleert numeriek: `x^2 + 3`, `x^2+3` en `3+x^2` zijn gelijkwaardig.

| Opgave | Stap | Juist antwoord | Typische fout en waarom |
| --- | --- | --- | --- |
| 1 · deling \(x^3 - 2x^2 + 3x - 5\) door \(x - 2\) | Rest via \(P(2)\) | `1` | `-1` komt van \(2^3 = 6\) in plaats van \(2^3 = 8\): \(6 - 8 + 6 - 5 = -1\). Correct is \(8 - 8 + 6 - 5 = 1\). |
| 1 · deling | Quotiënt \(Q(x)\) via Horner | `x^2 + 3` | `x^2 - 3` komt van een tekenfout in de laatste Hornerstap: \(2 \cdot 0 - 3 = -3\) in plaats van \(2 \cdot 0 + 3 = 3\). Controleer met \(D = d \cdot Q + R\). |
| 1 · deling | Controle bij \(x = 1\) | `-3` | `-5` komt van \((1 - 2)(1 + 3) - 1 = -5\): de leerling trekt de rest 1 af in plaats van op te tellen. Juist is \(P(1) = 1 - 2 + 3 - 5 = -3\) en \((1 - 2)(1 + 3) + 1 = -3\). |
| 2 · reststelling \(2x^3 + x^2 - 4x + 1\) door \(x + 1\) | Welke \(a\) gebruik je? | `-1` | `1` komt van \(x + 1\) lezen als \(x - 1\); \(x + 1 = x - (-1)\), dus \(a = -1\). |
| 2 · reststelling | Rest \(P(-1)\) | `4` | `-4` komt van vergeten dat \(-4 \cdot (-1) = +4\): \(2 \cdot (-1) + 1 - 4 + 1 = -4\). Juist is \(2 \cdot (-1)^3 + (-1)^2 - 4 \cdot (-1) + 1 = -2 + 1 + 4 + 1 = 4\). |
| 2 · reststelling | Quotiënt via Horner | `2x^2 - x - 3` | `2x^2 + 3x - 1` is het quotiënt dat je krijgt als je Horner met \(a = 1\) uitvoert in plaats van met \(a = -1\). Controle: \((x + 1)(2x^2 - x - 3) + 4 = 2x^3 + x^2 - 4x + 1\). |
| 3 · veeltermvergelijking \(x^3 - 3x^2 + 2x = 0\) | \(P(1)\) | `0` | `6` komt van \(1 + 3 + 2\) (alle tekens positief); juist is \(1 - 3 + 2 = 0\). |
| 3 · veeltermvergelijking | Quotiënt bij deling door \(x - 1\) | `x^2 - 2x` | `x^2 + 2x` komt van een tekenfout: \(1 \cdot 1 + (-3) = -2\). |
| 3 · veeltermvergelijking | Grootste oplossing van \(x^2 - 2x = 0\) | `2` | `0` is ook een oplossing, maar niet de grootste; \(x(x - 2) = 0\) geeft \(x = 0\) of \(x = 2\). |
| 3 · veeltermvergelijking | Product van de drie factoren | `x*(x - 1)*(x - 2)` | `(x - 1)(x^2 + 2x)` komt van het verkeerde teken in het quotiënt; controleer \(x^3 - 3x^2 + 2x\). |

## B2 · Verplichte opdrachten

1. Deling van \(x^3 + x^2 - 5x + 3\) door \(x - 2\) met Horner op \(1, 1, -5, 3\) en \(a = 2\):
   - 1 naar beneden;
   - \(2 \cdot 1 + 1 = 3\);
   - \(2 \cdot 3 + (-5) = 1\);
   - \(2 \cdot 1 + 3 = 5\).
   Quotiënt \(Q(x) = x^2 + 3x + 1\), rest \(R = 5\). Controle: \((x - 2)(x^2 + 3x + 1) + 5 = x^3 + 3x^2 + x - 2x^2 - 6x - 2 + 5 = x^3 + x^2 - 5x + 3\).
2. Rest van \(P(x) = 3x^3 - 2x^2 + x - 4\) bij deling door \(x + 2\): \(P(-2) = 3(-8) - 2(4) + (-2) - 4 = -24 - 8 - 2 - 4 = -38\).
3. \(P(x) = x^3 - 4x^2 + x + 6\). \(P(3) = 27 - 36 + 3 + 6 = 0\), dus \(x - 3\) is een deler. Horner met \(a = 3\) op \(1, -4, 1, 6\): 1; \(3 \cdot 1 - 4 = -1\); \(3 \cdot (-1) + 1 = -2\); \(3 \cdot (-2) + 6 = 0\). Het quotiënt is \(x^2 - x - 2 = (x - 2)(x + 1)\). Dus \(P(x) = (x - 3)(x - 2)(x + 1)\) en de nulpunten zijn \(x = 3\), \(x = 2\) en \(x = -1\).
4. \(2x^3 + x^2 - 5x + 2 = 0\). Proberen met \(x = 1\): \(2 + 1 - 5 + 2 = 0\). Horner met \(a = 1\) op \(2, 1, -5, 2\): 2; \(2 \cdot 1 + 1 = 3\); \(3 \cdot 1 - 5 = -2\); \((-2) \cdot 1 + 2 = 0\). Quotiënt \(2x^2 + 3x - 2 = (2x - 1)(x + 2)\), dus de oplossingen zijn \(x = 1\), \(x = \frac{1}{2}\) en \(x = -2\). Controle: \(2(1) + 1 - 5 + 2 = 0\); voor \(x = \frac{1}{2}\) is \(2 \cdot \frac{1}{8} + \frac{1}{4} - \frac{5}{2} + 2 = \frac{1}{4} + \frac{1}{4} - \frac{5}{2} + 2 = 0\); voor \(x = -2\) is \(2(-8) + 4 + 10 + 2 = 0\).
5. Context: de inhoud is \(V(x) = x(x + 2)(x - 1) = x^3 + x^2 - 2x\). We zoeken \(V(x) = 30\), dus \(x^3 + x^2 - 2x - 30 = 0\). Probeer \(x = 3\): \(27 + 9 - 6 - 30 = 0\). Horner met \(a = 3\) op \(1, 1, -2, -30\): 1; \(3 + 1 = 4\); \(3 \cdot 4 - 2 = 10\); \(3 \cdot 10 - 30 = 0\). Het quotiënt is \(x^2 + 4x + 10\); de discriminant is \(4^2 - 4 \cdot 1 \cdot 10 = 16 - 40 = -24 < 0\), dus er zijn geen andere reële oplossingen. De positieve waarde is \(x = 3\). De afmetingen zijn dan \(5\) cm, \(3\) cm en \(2\) cm, en \(5 \cdot 3 \cdot 2 = 30\) cm³.
6. Foutenanalyse: bij deling door \(x + 2\) moet je \(P(-2)\) berekenen, niet \(P(2)\). \(P(2) = 8 - 8 + 8 + 5 = 13\) is fout. Juist is \(P(-2) = (-2)^3 - 2(-2)^2 + 4(-2) + 5 = -8 - 8 - 8 + 5 = -19\). De rest is \(-19\).

## B2 · Sneller klaar?

\(P(x) = x^4 - 3x^3 + 3x^2 - x\). Met de reststelling: \(P(1) = 1 - 3 + 3 - 1 = 0\), dus \(x - 1\) is een deler. Horner met \(a = 1\) op \(1, -3, 3, -1\): 1; \(1 - 3 = -2\); \(-2 + 3 = 1\); \(1 - 1 = 0\). Het quotiënt is \(x^3 - 2x^2 + x = x(x^2 - 2x + 1) = x(x - 1)^2\). Dus \(P(x) = (x - 1) \cdot x(x - 1)^2 = x(x - 1)^3\). De oplossingen van \(P(x) = 0\) zijn \(x = 0\) en \(x = 1\).

## C1 · Exitticket

Oplossing: de rest bij deling door \(x - 2\) is \(P(2)\) met \(P(x) = 2x^3 - 3x^2 + x - 5\). Dus \(P(2) = 2 \cdot 8 - 3 \cdot 4 + 2 - 5 = 16 - 12 + 2 - 5 = 1\). **Juist is keuze 1** (\(1\)).

| Keuze | Antwoord | Waarom fout |
| :---: | --- | --- |
| 1 | **\(1\)** | Juist: \(P(2) = 16 - 12 + 2 - 5 = 1\). |
| 2 | \(-35\) | De leerling vult \(x = -2\) in, terwijl de deler \(x - 2\) is: \(P(-2) = 2(-8) - 3(4) - 2 - 5 = -35\). |
| 3 | \(-11\) | De leerling rekent \(2 \cdot 2\) in plaats van \(2 \cdot 2^3\): \(4 - 12 + 2 - 5 = -11\). |
| 4 | \(25\) | De leerling maakt een tekenfout en telt \(3 \cdot 4\) op in plaats van af te trekken: \(16 + 12 + 2 - 5 = 25\). |

## C2 · Doelen

- **Ik kan de Euclidische deling van veeltermen uitvoeren en het quotiënt en de rest bepalen.** Bewijs: B1 opgave 1, B2 opgaven 1, 3 en 4, C1.
- **Ik kan de reststelling toepassen om de rest bij deling door \(x - a\) te berekenen.** Bewijs: B1 opgaven 1 en 2, B2 opgaven 2, 3, 5 en 6, C1.
- **Ik kan het schema van Horner gebruiken om een veelterm te delen en de veeltermvergelijking op te lossen.** Bewijs: B1 opgaven 1–3, B2 opgaven 1, 3, 4, 5 en de extra opgave.
