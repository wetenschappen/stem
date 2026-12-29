# Eerstegraadsvergelijkingen in ℝ

Leerplandoel: II-WisS''-d LPD 18 · Eerstegraadsvergelijkingen in ℝ. Dit doel geldt voor leerlingen van de 2e graad doorstroomfinaliteit · B+S'' (5 uur), leerplan II-WisS''-d.

## Benodigde middelen

Geen. Schrift en potlood; eventueel een rekenmachine om decimale oplossingen te controleren, maar dat is niet nodig.

## A1 · Voorkennis

1. **Vraag:** Los op: \(2x - 3 = 9\).
   **Modelantwoord:** \(2x = 9 + 3 = 12\), dus \(x = 12 : 2 = 6\). Controle: \(2 \cdot 6 - 3 = 12 - 3 = 9\).
2. **Vraag:** Bereken het kgv van 2 en 3. Waarvoor gebruik je het bij de vergelijking \(\frac{x}{2} + \frac{x}{3} = 5\)?
   **Modelantwoord:** Het kgv van 2 en 3 is 6. Vermenigvuldig beide leden met 6, dan verdwijnen de noemers: \(6 \cdot \frac{x}{2} = 3x\), \(6 \cdot \frac{x}{3} = 2x\) en \(6 \cdot 5 = 30\). Je krijgt \(3x + 2x = 30\).

## A2 · Presentatie

1. **Titel:** Eerstegraadsvergelijkingen in ℝ. Haakjes wegwerken, noemers wegwerken en de oplossing controleren.
2. **Denkvraag “Klopt deze uitwerking?”** \(3(x - 2) = 3x - 6\), niet \(3x - 2\): je vermenigvuldigt 3 met beide termen tussen de haakjes.
3. **Voorbeeld 1: haakjes wegwerken.**
   \(3(x - 2) + 4 = 2x + 5\) → \(3x - 6 + 4 = 2x + 5\) → \(3x - 2 = 2x + 5\) → \(x = 7\).
   Controle: \(3(7 - 2) + 4 = 19\) en \(2 \cdot 7 + 5 = 19\).
4. **Voorbeeld 2: noemers wegwerken.**
   \(\frac{x + 1}{2} + \frac{x}{3} = 5\). Het kgv van 2 en 3 is 6. Vermenigvuldig elk lid met 6: \(3(x + 1) + 2x = 30\). Haakjes wegwerken: \(3x + 3 + 2x = 30\), dus \(5x = 27\) en \(x = \frac{27}{5} = 5{,}4\). Controle: \(\frac{6{,}4}{2} + \frac{5{,}4}{3} = 3{,}2 + 1{,}8 = 5\).
5. **Voorbeeld 3: x aan beide kanten.**
   \(5 - 2x = 3x + 15\) → \(-2x - 3x = 15 - 5\) → \(-5x = 10\) → \(x = -2\).
   Controle: \(5 - 2(-2) = 9\) en \(3(-2) + 15 = 9\).
6. **Definitie · vergelijking in ℝ:** een oplossing is elk reëel getal dat de gelijkheid waar maakt. Je mag aan beide leden dezelfde bewerking uitvoeren. Haakjes wegwerken, noemers wegwerken met het kgv (ook in het rechterlid), onbekenden naar één lid, getallen naar het andere, en delen door de coëfficiënt van \(x\) (niet 0). Voorbeeld: \(\frac{x}{2} + \frac{x}{3} = 5\) wordt met het kgv 6 omgezet.
7. **Denkvraag “Met een parameter”:** \(ax + b = 0\) met \(a \ne 0\) geeft \(ax = -b\), dus \(x = -\frac{b}{a}\). Is \(a = 0\), dan is het geen eerstegraadsvergelijking meer.
8. **Samenvatting:** eerst haakjes en noemers wegwerken, dan \(x\) isoleren, daarna controleren; oplossingsverzameling in ℝ, bijvoorbeeld \(V = \{7\}\).

## B1 · Leerlab

De leerling typt de oplossing als getal of breuk en daarna de controlewaarde. Het lab controleert numeriek: `27/5` en `5,4` zijn gelijkwaardig.

| Opgave | Stap | Juist antwoord | Typische fout en waarom |
| --- | --- | --- | --- |
| 1 · met-haakjes: \(3(x - 2) + 4 = 2x + 5\) | Welke waarde heeft \(x\)? | `7` | `3` komt van \(3(x - 2) = 3x - 2\) (de −2 niet met 3 vermenigvuldigd): dan is \(3x - 2 + 4 = 3x + 2 = 2x + 5\), dus \(x = 3\). Juist is \(3x - 6 + 4 = 3x - 2 = 2x + 5\), dus \(x = 7\). |
| 1 · met-haakjes | Controleer \(3(x - 2) + 4\) voor \(x = 7\). | `19` | `15` vergeet de +4 (\(3 \cdot 5 = 15\)); \(3 \cdot 5 + 4 = 19\). |
| 2 · met-breuken: \((x + 1)/2 + x/3 = 5\) | Welke waarde heeft \(x\)? | `27/5` (= `5,4`) | `0,4` komt van \(5x + 3 = 5\) als je het rechterlid niet met 6 vermenigvuldigt. `5,8` komt van \(3x + 1 + 2x = 30\) als je de haakjes rond \(x + 1\) vergeet. |
| 2 · met-breuken | Controleer \((x + 1)/2 + x/3\) voor \(x = 5,4\). | `5` | `4,5` komt van \(5,4/2 + 5,4/3\) (de +1 vergeten in de teller); juist is \(6,4/2 + 5,4/3 = 3,2 + 1,8 = 5\). |
| 3 · twee-leden: \(5 - 2x = 3x + 15\) | Welke waarde heeft \(x\)? | `-2` | `2` verliest het minteken bij het delen door −5. `4` komt van \(5 - 2x = 3x + 15 \Rightarrow 5x = 20\) (tekens verkeerd verplaatst). |
| 3 · twee-leden | Controleer \(5 - 2x\) voor \(x = -2\). | `9` | `1` komt van \(5 - 2 \cdot 2\) (het minteken van \(x\) vergeten); juist is \(5 - 2 \cdot (-2) = 5 + 4 = 9\). |

## B2 · Verplichte opdrachten

1. \(4(x - 1) - 3 = 2x + 7\) → \(4x - 4 - 3 = 2x + 7\) → \(4x - 7 = 2x + 7\) → \(2x = 14\) → \(x = 7\). Controle: \(4(7 - 1) - 3 = 21\) en \(2 \cdot 7 + 7 = 21\). \(V = \{7\}\).
2. \((x + 3)/4 - x/2 = 1\). Vermenigvuldig met 4: \(x + 3 - 2x = 4\) → \(-x + 3 = 4\) → \(-x = 1\) → \(x = -1\). Controle: \(2/4 - (-1)/2 = 0{,}5 + 0{,}5 = 1\). \(V = \{-1\}\).
3. \(2x/3 + 1 = x/6 + 3\). Vermenigvuldig met 6: \(4x + 6 = x + 18\) → \(3x = 12\) → \(x = 4\). Controle: \(8/3 + 1 = 11/3\) en \(4/6 + 3 = 11/3\). \(V = \{4\}\).
4. \(0{,}5x + 3 = 2x - 6\) → \(0{,}5x - 2x = -6 - 3\) → \(-1{,}5x = -9\) → \(x = 6\). Controle: \(0{,}5 \cdot 6 + 3 = 6\) en \(2 \cdot 6 - 6 = 6\). \(V = \{6\}\).
5. Context: feestzaal A kost \(150 + 8p\), feestzaal B kost \(250 + 6p\), met \(p\) het aantal personen. Gelijkstellen: \(150 + 8p = 250 + 6p\) → \(2p = 100\) → \(p = 50\). Bij 50 personen kost elke zaal \(150 + 8 \cdot 50 = 550\) euro en \(250 + 6 \cdot 50 = 550\) euro. Antwoord: bij 50 personen.
6. Foutenanalyse: bij \(2(x + 3) = 10\) moet je 2 met beide termen vermenigvuldigen: \(2x + 6 = 10\), dus \(2x = 4\) en \(x = 2\). De leerling schreef \(2x + 3 = 10\) en vergat de 3 met 2 te vermenigvuldigen. Controle: \(2(2 + 3) = 10\).

## B2 · Sneller klaar?

\((2x - 1)/3 - (x - 2)/4 = 1\). Het kgv van 3 en 4 is 12. Vermenigvuldig met 12: \(4(2x - 1) - 3(x - 2) = 12\). Haakjes wegwerken: \(8x - 4 - 3x + 6 = 12\) → \(5x + 2 = 12\) → \(5x = 10\) → \(x = 2\). Controle: \((4 - 1)/3 - (0)/4 = 3/3 = 1\). \(V = \{2\}\).

## C1 · Exitticket

Oplossing: \(\frac{x + 2}{3} + \frac{x}{2} = 4\). Vermenigvuldig met het kgv 6: \(2(x + 2) + 3x = 24\) → \(2x + 4 + 3x = 24\) → \(5x + 4 = 24\) → \(5x = 20\) → \(x = 4\). Controle: \(\frac{6}{3} + \frac{4}{2} = 2 + 2 = 4\). **Juist is keuze 1** (\(x = 4\)).

| Keuze | Antwoord | Waarom fout |
| :---: | --- | --- |
| 1 | **\(x = 4\)** | Juist: \(5x = 20\), dus \(x = 4\). |
| 2 | \(x = \frac{22}{5}\) | De leerling werkt \(2(x + 2)\) fout uit als \(2x + 2\): dan wordt \(5x + 2 = 24\) en \(5x = 22\). |
| 3 | \(x = 0\) | De leerling vergeet het rechterlid met 6 te vermenigvuldigen: \(5x + 4 = 4\) geeft \(5x = 0\). |
| 4 | \(x = 20\) | De leerling stopt bij \(5x = 20\) en vergeet nog door 5 te delen. |

## C2 · Doelen

- **Ik kan haakjes wegwerken in een eerstegraadsvergelijking zonder de oplossing te veranderen.** Bewijs: B1 opgave 1, B2 opgaven 1 en 6, C1.
- **Ik kan de noemers wegwerken door elk lid met het kgv te vermenigvuldigen.** Bewijs: B1 opgave 2, B2 opgaven 2, 3 en de extra opgave, C1.
- **Ik kan de oplossing controleren door ze in beide leden van de beginvergelijking in te vullen.** Bewijs: B1 opgaven 1–3 (controlewaarden 19, 5 en 9), B2 opgave 5 (controle 550 euro).
