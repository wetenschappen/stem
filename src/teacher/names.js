export function createNamePicker(names, random = Math.random) {
  const roster = [...new Set(names.map(name => name.trim()).filter(Boolean))]
  let unused = []
  return () => {
    if (!unused.length) unused = [...roster]
    return unused.splice(Math.floor(random() * unused.length), 1)[0] ?? ''
  }
}
