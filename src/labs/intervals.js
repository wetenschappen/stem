// Pure wiskunde voor intervallen op de gedeelde getallenas.
// Een grens is een geheel aantal streepjes vanaf nul: bij divisions 2 stelt 3
// dus 3/2 voor. Null betekent de overeenkomstige onbegrensde zijde.
// De lescontrole bewaakt het schema; deze functies lezen al geldige data.
// Geen Vue-imports: de lescontrole en Node-tests lezen dit bestand rechtstreeks.
import { fraction, numberLatex } from '../guided/rational.js'
import { integerLabel } from './number-line.js'

function boundLabel(tick, divisions) {
  const [numerator, denominator] = fraction(tick, divisions)
  return denominator === 1 ? integerLabel(numerator) : `${integerLabel(numerator)}/${denominator}`
}

// Vlaamse notatie met open haken: ]a,b[. Eindige grenzen worden exacte
// breuken via de bestaande breukweergave; oneindig is nooit gesloten.
export function intervalLatex(interval, divisions) {
  const { lower, upper } = interval
  const includeLower = lower !== null && Boolean(interval.includeLower)
  const includeUpper = upper !== null && Boolean(interval.includeUpper)
  const leftBracket = includeLower ? '[' : ']'
  const rightBracket = includeUpper ? ']' : '['
  const low = lower === null ? '-\\infty' : numberLatex(fraction(lower, divisions))
  const high = upper === null ? '+\\infty' : numberLatex(fraction(upper, divisions))
  return `${leftBracket}${low},${high}${rightBracket}`
}

// Tekstalternatief zonder expliciete intervalnotatie: welke grens, open of
// gesloten (open bolletje of volle stip) en de richting bij oneindig.
export function intervalDescription(interval, divisions) {
  const { lower, upper } = interval
  const includeLower = lower !== null && Boolean(interval.includeLower)
  const includeUpper = upper !== null && Boolean(interval.includeUpper)
  const lowerText = lower === null
    ? 'Links is er geen ondergrens: de band loopt onbegrensd door, met een open zijde en een pijl naar links'
    : `De ondergrens (links) is ${boundLabel(lower, divisions)}: ${includeLower ? 'gesloten, volle stip (inbegrepen)' : 'open, open bolletje (niet inbegrepen)'}`
  const upperText = upper === null
    ? 'Rechts is er geen bovengrens: de band loopt onbegrensd door, met een open zijde en een pijl naar rechts'
    : `De bovengrens (rechts) is ${boundLabel(upper, divisions)}: ${includeUpper ? 'gesloten, volle stip (inbegrepen)' : 'open, open bolletje (niet inbegrepen)'}`
  return `${lowerText}. ${upperText}.`
}

// Canonieke vergelijking: ontbrekende vlaggen zijn false en de vlag bij een
// onbegrensde zijde telt niet. De lescontrole gebruikt dit na haar validatie.
export function sameInterval(a, b) {
  if (!a || !b) return false
  const includeLower = interval => interval.lower !== null && Boolean(interval.includeLower)
  const includeUpper = interval => interval.upper !== null && Boolean(interval.includeUpper)
  return a.lower === b.lower
    && a.upper === b.upper
    && includeLower(a) === includeLower(b)
    && includeUpper(a) === includeUpper(b)
}
