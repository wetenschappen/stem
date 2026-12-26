import katex from 'katex'

// Eén opsplitsing voor de nadruk op het lesbord en de weergave met KaTeX.
// Bewaar de oorspronkelijke formule inclusief afbakening tot aan de weergave.
export function splitMathText(text) {
  const source = String(text ?? '')
  const parts = []
  const delimiter = /\\[()[\]]/g
  let offset = 0
  let match
  while ((match = delimiter.exec(source))) {
    if (match.index > offset) parts.push({ type: 'text', value: source.slice(offset, match.index) })
    if (match[0] !== '\\(' && match[0] !== '\\[') throw new Error('Wiskunde heeft een sluitteken zonder opening')
    const display = match[0] === '\\['
    const closing = display ? '\\]' : '\\)'
    const end = source.indexOf(closing, delimiter.lastIndex)
    if (end < 0) throw new Error('Wiskunde mist een sluitteken')
    const formula = source.slice(delimiter.lastIndex, end).trim()
    if (!formula || /\\[()[\]]/.test(formula)) throw new Error('Lege of geneste wiskundedelimiters')
    offset = end + closing.length
    parts.push({ type: 'math', value: source.slice(match.index, offset), formula, display })
    delimiter.lastIndex = offset
  }
  if (offset < source.length) parts.push({ type: 'text', value: source.slice(offset) })
  return parts
}

export function parseMathText(text) {
  return splitMathText(text).map(part => {
    if (part.type === 'text') return part
    const { formula, display } = part
    // Nederlandse decimalen blijven decimalen, zonder interpunctiespatie.
    const normalized = formula.replace(/(\d),(\d)/g, '$1{,}$2')
    const html = katex.renderToString(normalized, {
      displayMode: display,
      throwOnError: true,
      strict: 'error',
      trust: false,
      output: 'htmlAndMathml',
      maxExpand: 1000,
    })
    return { type: 'math', formula, display, html }
  })
}
