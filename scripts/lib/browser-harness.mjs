// Optionele Chrome/CDP-testhulp zonder extra npm-dependency. Node 22+.
import { spawn } from 'node:child_process'
import { mkdtemp, writeFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'node:net'
import { setTimeout as delay } from 'node:timers/promises'

const projectRoot = fileURLToPath(new URL('../../', import.meta.url))

async function freePort() {
  const server = createServer()
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  const port = server.address().port
  await new Promise(resolve => server.close(resolve))
  return port
}

export async function runBrowser(name, test, { dev = false } = {}) {
  const artifacts = await mkdtemp(join(tmpdir(), `${name}-browser-`))
  const profile = join(artifacts, 'profile')
  const port = await freePort(), chromePort = await freePort()
  const origin = `http://127.0.0.1:${port}/stem/`
  const preview = spawn(process.execPath, [join(projectRoot, 'node_modules/vite/bin/vite.js'), ...(dev ? [] : ['preview']), '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { cwd: projectRoot, stdio: 'pipe' })
  const chromeArgs = [
    '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
    '--window-size=1280,800',
    ...(process.platform === 'linux' ? ['--no-sandbox', '--disable-dev-shm-usage'] : []),
    `--remote-debugging-port=${chromePort}`, `--user-data-dir=${profile}`, 'about:blank',
  ]
  const chrome = spawn(process.env.CHROME_PATH || (process.platform === 'win32' ? 'C:/Program Files/Google/Chrome/Application/chrome.exe' : 'google-chrome'), chromeArgs, { stdio: 'pipe' })
  let socket, nextId = 0, launchError
  const pending = new Map(), exceptions = []
  chrome.on('error', error => { launchError = error })
  preview.on('error', error => { launchError = error })
  async function waitFor(fn, label) {
    for (let attempt = 0; attempt < 200; attempt++) {
      if (launchError) throw launchError
      try { const value = await fn(); if (value) return value } catch { /* Wacht op render/server. */ }
      await delay(75)
    }
    throw Error(`Timeout: ${label}`)
  }
  function command(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = ++nextId
      const timer = setTimeout(() => { pending.delete(id); reject(Error(`CDP timeout: ${method}`)) }, 15000)
      pending.set(id, { resolve, reject, timer })
      socket.send(JSON.stringify({ id, method, params }))
    })
  }
  async function evaluate(expression) {
    const result = await command('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })
    if (result.exceptionDetails) throw Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text)
    return result.result.value
  }
  async function action(expression) { await evaluate(expression); await delay(60) }
  async function screenshot(filename, fullPage = false) {
    const clip = fullPage ? (await command('Page.getLayoutMetrics')).cssContentSize : null
    const result = await command('Page.captureScreenshot', {
      format: 'png', ...(clip && { clip: { ...clip, scale: 1 }, captureBeyondViewport: true }),
    })
    await writeFile(join(artifacts, `${filename}.png`), Buffer.from(result.data, 'base64'))
  }
  async function click(text) {
    await action(`(() => { const e=[...document.querySelectorAll('button')].find(e=>e.getClientRects().length && e.textContent.trim()===${JSON.stringify(text)}); if(!e || e.disabled)throw Error('Button unavailable: '+${JSON.stringify(text)});e.click() })()`)
  }
  async function visit(path, readySelector = '.guided-sheet h1') {
    await command('Page.navigate', { url: origin + path })
    await waitFor(() => evaluate(`!!document.querySelector(${JSON.stringify(readySelector)})`), path)
  }
  try {
    await waitFor(async () => (await fetch(origin)).ok, 'preview')
    const target = await waitFor(async () => (await (await fetch(`http://127.0.0.1:${chromePort}/json`)).json()).find(item => item.type === 'page'), 'Chrome')
    socket = new WebSocket(target.webSocketDebuggerUrl)
    await new Promise(resolve => socket.addEventListener('open', resolve, { once: true }))
    socket.addEventListener('message', event => {
      const message = JSON.parse(event.data)
      if (message.id) {
        const entry = pending.get(message.id)
        if (!entry) return
        clearTimeout(entry.timer)
        pending.delete(message.id)
        if (message.error) entry.reject(Error(message.error.message))
        else entry.resolve(message.result)
      } else if (message.method === 'Runtime.exceptionThrown') exceptions.push(message.params.exceptionDetails.text)
    })
    await command('Runtime.enable')
    await command('Page.enable')
    await test({ origin, command, evaluate, action, click, screenshot, waitFor, visit, exceptions })
    console.log(`Screenshots: ${artifacts}`)
  } catch (error) {
    let page = null
    try { page = await evaluate(`({ url: location.href, title: document.title })`) } catch { /* Pagina niet bereikbaar. */ }
    let failureScreenshot = join(artifacts, 'fout.png')
    let saved = false
    if (socket && socket.readyState === WebSocket.OPEN) {
      try {
        const result = await command('Page.captureScreenshot', { format: 'png' })
        await writeFile(failureScreenshot, Buffer.from(result.data, 'base64'))
        saved = true
      } catch { /* Laat de oorspronkelijke fout niet verdwijnen. */ }
    }
    const lines = [
      `Browsertest "${name}" mislukt: ${error.message}`,
      `URL: ${page?.url ?? 'onbekend'}`,
      saved ? `Screenshot: ${failureScreenshot}` : 'Screenshot: kon niet worden opgeslagen',
      `Artefacten: ${artifacts}`,
    ]
    if (exceptions.length) lines.push(`Paginafouten: ${JSON.stringify(exceptions)}`)
    const wrapped = new Error(lines.join('\n'), { cause: error })
    if (error.stack) wrapped.stack = `${lines.join('\n')}\n\n${error.stack}`
    throw wrapped
  } finally {
    socket?.close()
    for (const entry of pending.values()) clearTimeout(entry.timer)
    chrome.kill()
    preview.kill()
    await delay(500)
    await rm(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 250 }).catch(() => {})
  }
}
