export const NAMES_KEY = 'stem:lesbord:voornamen'
export const cleanNames = text => [...new Set(text.split(/[,;\n]/).map(name => name.trim()).filter(Boolean))]

export function createNamePicker(names, random = Math.random) {
  let unused = []
  return () => {
    if (!unused.length) unused = [...names]
    return unused.splice(Math.floor(random() * unused.length), 1)[0] ?? ''
  }
}
