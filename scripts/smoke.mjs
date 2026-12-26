import assert from 'node:assert/strict'
import { createServer } from 'node:net'
import { preview } from 'vite'
import { lessons } from '../src/data/catalog.js'

const probe = createServer()
await new Promise(resolve => probe.listen(0, '127.0.0.1', resolve))
const { port } = probe.address()
await new Promise(resolve => probe.close(resolve))
const server = await preview({ preview: { host: '127.0.0.1', port, strictPort: true } })
const base = `http://127.0.0.1:${port}/stem/`
try {
  const routes = [
    ['', 'STEM · Kies je klas en vak'],
    ['lessen/', 'STEM · Kies een les'],
    ...lessons.flatMap(lesson => [
      [lesson.path, 'STEM · ABC-lesbord'],
      ...(lesson.guidedPath ? [[lesson.guidedPath, `${lesson.title} · STEM-leerpad`]] : []),
    ]),
  ]
  for (const [path, title] of routes) {
    const response = await fetch(base + path)
    assert.equal(response.status, 200)
    const html = await response.text()
    assert.ok(html.includes(`<title>${title}</title>`), `Verkeerde HTML-ingang voor ${path}`)
    const assets = [...html.matchAll(/(?:src|href)="([^\"]+\.(?:js|css))"/g)].map(match => match[1])
    for (const extension of ['.js', '.css']) assert.ok(assets.some(asset => asset.endsWith(extension)), `${extension} ontbreekt in ${path}`)
    for (const asset of assets) {
      assert.ok(asset.startsWith('/stem/assets/'), `Verkeerd basispad: ${asset}`)
      const built = await fetch(new URL(asset, base))
      assert.equal(built.status, 200, asset)
      assert.doesNotMatch(built.headers.get('content-type') ?? '', /text\/html/, asset)
      assert.ok((await built.text()).length, `Leeg asset: ${asset}`)
    }
    console.log(`✓ ${base}${path} en JS/CSS-assets`)
  }
} finally {
  await new Promise(resolve => server.httpServer.close(resolve))
}
