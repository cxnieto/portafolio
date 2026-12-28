const texts = {
  es: {
    lang: 'English', title: 'Corta la conexión y sigue escribiendo', lead: 'Never Offline le agrega modo sin conexión a una web que ya existe. Aquí puedes romperla: apaga la red, agrega cosas, recarga la página y mira qué llega al servidor.',
    phone: 'La web, como la ves tú', phoneNote: 'Un conteo de inventario. No sabe nada de la conexión.', server: 'Lo que tiene el servidor', serverNote: 'La única verdad: lo que llegó de verdad.', item: 'Artículo', many: 'Cantidad', add: 'Agregar', wire: 'Conexión',
    on: 'Hay conexión', off: 'No hay conexión', half: 'Se corta justo después de llegar', remembers: 'El servidor recuerda la clave de cada escritura', clear: 'Vaciar todo', saved: 'guardado', waiting: 'espera', twin: 'repetido', nothing: 'Todavía no hay nada.', examples: ['Tornillos', 'Cajas', 'Focos', 'Cinta', 'Guantes', 'Pilas'],
    hello: 'Empieza por agregar algo con la conexión encendida. Luego apágala.', isOff: 'Sin red. Agrega algo: se queda en tu equipo, aunque recargues o cierres la página.', isHalf: 'El peor caso: el dato llega, pero la respuesta se pierde. El navegador no puede saber si se guardó y lo manda otra vez.', isOn: 'Otra vez hay red. Lo que esperaba sale en orden.',
    waits: i => `«${i}» espera en tu equipo.`, arrived: i => `«${i}» llegó al servidor.`, cut: i => `«${i}» llegó, pero la respuesta se perdió. Tu lado todavía cree que falta.`, repeated: i => `«${i}» llegó otra vez. El servidor reconoció su clave y no lo guardó dos veces.`, doubled: i => `«${i}» quedó repetido: el servidor no reconoció que ya lo tenía.`,
    truth: 'El código que hace esperar y reenviar es el mismo del repositorio, sin cambios. El servidor está simulado dentro de tu navegador, así que nada sale de aquí. También funciona si apagas el wifi de verdad.', no: 'Este navegador no deja correr la demo. Prueba en una ventana normal, no privada.',
  },
  en: {
    lang: 'Español', title: 'Cut the connection and keep writing', lead: 'Never Offline adds an offline mode to a website that already exists. Here you can break it: turn the network off, add things, reload the page and see what reaches the server.',
    phone: 'The site, as you see it', phoneNote: 'A stock count. It knows nothing about the connection.', server: 'What the server has', serverNote: 'The only truth: what really arrived.', item: 'Item', many: 'Quantity', add: 'Add', wire: 'Connection',
    on: 'Connected', off: 'No connection', half: 'It breaks right after arriving', remembers: 'The server remembers the key of each write', clear: 'Empty everything', saved: 'saved', waiting: 'waiting', twin: 'repeated', nothing: 'Nothing here yet.', examples: ['Screws', 'Boxes', 'Bulbs', 'Tape', 'Gloves', 'Batteries'],
    hello: 'Start by adding something with the connection on. Then turn it off.', isOff: 'No network. Add something: it stays on your device, even if you reload or close the page.', isHalf: 'The worst case: the data arrives but the answer is lost. The browser cannot know if it was saved, so it sends it again.', isOn: 'The network is back. What was waiting goes out in order.',
    waits: i => `“${i}” is waiting on your device.`, arrived: i => `“${i}” reached the server.`, cut: i => `“${i}” arrived, but the answer was lost. Your side still thinks it is missing.`, repeated: i => `“${i}” arrived again. The server knew its key and did not save it twice.`, doubled: i => `“${i}” is there twice: the server did not know that it already had it.`,
    truth: 'The code that waits and sends again is the one in the repository, unchanged. The server is simulated inside your browser, so nothing leaves it. It also works if you turn your real wifi off.', no: 'This browser does not let the demo run. Try a normal window, not a private one.',
  },
}
const $ = id => document.getElementById(id), form = $('form')
let lang = new URLSearchParams(location.search).get('lang') ?? (navigator.language.startsWith('es') ? 'es' : 'en')
if (!texts[lang]) lang = 'en'
let t = texts[lang], saved = [], now = { line: 'on', remembers: true }, example = 0, message = ['hello']

const say = (...m) => { message = m; const x = t[m[0]]; $('said').textContent = typeof x === 'function' ? x(m[1]) : x }
const suggest = () => { form.item.value = t.examples[example++ % t.examples.length] }
function speak() {
  t = texts[lang]
  document.documentElement.lang = lang
  document.title = `Never Offline: ${t.title}`
  $('lang').textContent = t.lang
  for (const e of document.querySelectorAll('[data-t]')) e.textContent = t[e.dataset.t]
  document.querySelector('[data-label]').setAttribute('aria-label', t.wire)
  say(...message)
  draw()
}

const ledger = work => new Promise((done, fail) => {
  const open = indexedDB.open('neveroffline-demo-server', 1)
  open.onerror = () => fail(open.error)
  open.onsuccess = () => {
    const change = open.result.transaction(['moves', 'done', 'settings'], 'readwrite'), ask = work(n => change.objectStore(n))
    change.oncomplete = () => { open.result.close(); done(ask?.result) }
  }
})

function draw() {
  const row = (m, kind) => { const li = document.createElement('li'); li.className = kind; li.append(Object.assign(document.createElement('span'), { textContent: m.item }), Object.assign(document.createElement('b'), { textContent: (m.quantity > 0 ? '+' : '') + m.quantity }), Object.assign(document.createElement('small'), { textContent: t[kind] })); return li }
  const none = () => Object.assign(document.createElement('li'), { className: 'none', textContent: t.nothing })
  const waiting = (window.neveroffline?.waiting ?? []).map(w => JSON.parse(w.text)).reverse()
  const mine = [...waiting.map(m => row(m, 'waiting')), ...page.map(m => row(m, 'saved'))]
  $('mine').replaceChildren(...(mine.length ? mine : [none()]))
  const seen = new Set()
  const theirs = [...saved].reverse().map(m => { const again = seen.has(m.key); seen.add(m.key); return row(m, again ? 'twin' : 'saved') }).reverse()
  $('theirs').replaceChildren(...(theirs.length ? theirs : [none()]))
  $('world').className = `world ${now.line}`
  for (const b of document.querySelectorAll('[data-line]')) b.setAttribute('aria-pressed', b.dataset.line === now.line)
  $('remembers').checked = now.remembers
  document.querySelector('.wire').innerHTML = { on: '<path d="M0 37H250"/>', off: '<path d="M0 37H88q10 0 16 14"/><path d="M250 37H162q-10 0-16-14"/>', half: '<path d="M0 24H250"/><path d="M250 52H150q-10 0-16 12"/>' }[now.line]
}

/** The site asks its server, through the worker. The other side is read without asking anybody. */
let page = []
const load = async () => { page = await fetch('moves').then(r => r.json()).catch(() => page); saved = (await ledger(at => at('moves').getAll())).reverse(); draw() }
const look = async () => { saved = (await ledger(at => at('moves').getAll())).reverse(); draw() }

const set = async change => { now = { ...now, ...change }; await ledger(at => at('settings').put(now, 'now')); draw() }
for (const b of document.querySelectorAll('[data-line]')) b.onclick = async () => { await set({ line: b.dataset.line }); say({ on: 'isOn', off: 'isOff', half: 'isHalf' }[now.line]); if (now.line === 'on') { neveroffline.retry(); load() } }
$('remembers').onchange = e => set({ remembers: e.target.checked })
$('lang').onclick = () => { lang = lang === 'es' ? 'en' : 'es'; example = 0; speak(); suggest() }
$('clear').onclick = async () => {
  await ledger(at => { at('moves').clear(); at('done').clear() })
  await new Promise(done => { const open = indexedDB.open('neveroffline'); open.onsuccess = () => { const names = [...open.result.objectStoreNames]; if (!names.length) return done(); const change = open.result.transaction(names, 'readwrite'); names.forEach(n => change.objectStore(n).clear()); change.oncomplete = () => { open.result.close(); done() } } })
  neveroffline.waiting = []
  page = []
  await set({ line: 'on', remembers: true })
  say('hello')
  load()
}
form.onsubmit = async e => {
  e.preventDefault()
  const move = { item: form.item.value.trim(), quantity: Number(form.quantity.value) }
  if (!move.item) return
  suggest()
  const r = await fetch('moves', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(move) }).catch(() => null)
  if (r?.status === 202 && now.line === 'off') say('waits', move.item)
  if (r?.status !== 202) load()
}
addEventListener('neveroffline', ({ detail }) => (detail.waiting.length ? draw() : load()))

speak()
suggest()
if (!navigator.serviceWorker) $('said').textContent = t.no
else {
  navigator.serviceWorker.addEventListener('message', ({ data }) => {
    if (!data.demo) return
    const { what, item } = data.demo
    say(what, item)
    look()
  })
  if (!navigator.serviceWorker.controller) await new Promise(done => navigator.serviceWorker.addEventListener('controllerchange', done, { once: true }))
  now = { ...now, ...(await ledger(at => at('settings').get('now'))) }
  if (now.line !== 'on') say(now.line === 'off' ? 'isOff' : 'isHalf')
  load()
}
