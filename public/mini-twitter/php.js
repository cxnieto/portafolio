// PHP in this page, and what the person writes in the storage of the browser.
import { PhpWeb } from './php-wasm/PhpWeb.mjs'
import * as mbstring from './php-wasm-mbstring/8.4.mjs'
import * as sqlite from './php-wasm-sqlite/8.4.mjs'
import { Site } from './site.mjs'

const store = (mode, work) => new Promise((done, fail) => {
  const open = indexedDB.open('mini-twitter', 1)
  open.onupgradeneeded = () => open.result.createObjectStore('kept')
  open.onerror = () => fail(open.error)
  open.onsuccess = () => {
    const change = open.result.transaction('kept', mode), ask = work(change.objectStore('kept'))
    change.oncomplete = () => { open.result.close(); done(ask.result) }
    change.onabort = () => fail(change.error)
  }
})

const files = await (await fetch('files.json')).json()
const start = kept => Site.open(new PhpWeb({ version: '8.4', sharedLibs: [...sqlite.getLibs(), ...mbstring.getLibs()] }), files, kept)
const kept = await store('readonly', s => s.get('site')).catch(() => undefined)
let site = await start(kept).catch(() => start())

const types = { css: 'text/css', js: 'text/javascript' }

export async function again() {
  await store('readwrite', s => s.delete('site')).catch(() => {})
  site = await start()
}

/** `took` is only for what PHP answers. */
export async function ask(request) {
  const kind = types[request.path.split('.').pop()], text = files[request.path]
  if (kind && text !== undefined) return { answer: { status: 200, headers: { 'content-type': kind }, body: text } }
  const began = performance.now(), before = site.cookies.PHPSESSID
  try {
    const answer = await site.request(request)
    const took = performance.now() - began
    if (request.method !== 'GET' || site.cookies.PHPSESSID !== before) { const now = await site.keep(); await store('readwrite', s => s.put(now, 'site')).catch(() => {}) }
    return { answer, took }
  } catch (e) {
    return { answer: { status: 500, headers: {}, body: `<pre>${String(e.message).replace(/</g, '&lt;')}</pre>` }, took: performance.now() - began }
  }
}
