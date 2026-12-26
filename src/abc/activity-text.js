import { splitMathText } from '../guided/math.js'

function emphasisTerms(emphasis) {
  const list = Array.isArray(emphasis) ? emphasis : []
  return [...new Set(list.filter(term => typeof term === 'string' && term.length))]
}

function splitPlainText(text, terms) {
  const result = []
  let cursor = 0
  while (cursor < text.length) {
    let matchIndex = text.length
    let matchTerm = ''
    for (const term of terms) {
      const index = text.indexOf(term, cursor)
      if (index !== -1 && (index < matchIndex || (index === matchIndex && term.length > matchTerm.length))) {
        matchIndex = index
        matchTerm = term
      }
    }
    if (!matchTerm) break
    if (matchIndex > cursor) result.push({ text: text.slice(cursor, matchIndex), emphasis: false })
    result.push({ text: matchTerm, emphasis: true })
    cursor = matchIndex + matchTerm.length
  }
  if (cursor < text.length) result.push({ text: text.slice(cursor), emphasis: false })
  return result
}

export function splitActivityText(text, emphasis = []) {
  const source = String(text ?? '')
  if (!source) return []
  const terms = emphasisTerms(emphasis)
  let segments
  try {
    segments = splitMathText(source)
  } catch {
    // Laat MathText één foutmelding geven voor de oorspronkelijke invoer.
    return [{ text: source, emphasis: false }]
  }
  const result = []
  for (const segment of segments) {
    const pieces = segment.type === 'math'
      ? [{ text: segment.value, emphasis: false }]
      : splitPlainText(segment.value, terms)
    for (const piece of pieces) {
      if (!piece.text) continue
      const previous = result.at(-1)
      if (previous && !previous.emphasis && !piece.emphasis) previous.text += piece.text
      else result.push({ ...piece })
    }
  }
  return result
}
