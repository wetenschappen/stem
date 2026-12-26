import { spawnSync } from 'node:child_process'
import { readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'

const root = fileURLToPath(new URL('../../', import.meta.url))
const browserOnly = process.argv.includes('--browser-only')

function run(label, args) {
  console.log(`\n▶ ${label}`)
  const result = spawnSync(process.execPath, args, { cwd: root, stdio: 'inherit' })
  if (result.error) throw result.error
  const status = result.status ?? 1
  if (status !== 0) {
    console.error(`\n✗ ${label} mislukt (exitcode ${status})`)
    process.exit(status)
  }
}

const testFiles = readdirSync(resolve(root, 'scripts'))
  .filter(name => name.endsWith('.test.mjs'))
  .sort()
  .map(name => resolve(root, 'scripts', name))
const vite = resolve(root, 'node_modules/vite/bin/vite.js')

if (!browserOnly) {
  run('check', ['--test', ...testFiles])
}
run('build', [vite, 'build'])
if (!browserOnly) {
  run('smoke', [resolve(root, 'scripts/smoke.mjs')])
}
run('browser: demo', [resolve(root, 'scripts/demo.browser.mjs')])
run('browser: varianten', [resolve(root, 'scripts/variants.browser.mjs')])
run('browser: routes', [resolve(root, 'scripts/routes.browser.mjs')])
