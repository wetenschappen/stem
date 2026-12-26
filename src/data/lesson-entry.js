// GitHub Pages kan dezelfde pagina met een slash of met index.html openen.
export function lessonAt(entries, field, pathname, base) {
  if (!pathname.startsWith(base)) return
  const path = pathname.slice(base.length).replace(/\/(index\.html)?$/, '')
  if (path) return entries.find(item => item[field] === `${path}/`)
}
