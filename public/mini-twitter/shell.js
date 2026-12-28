const texts = {
  es: { title: 'Mini Twitter, con su PHP en tu navegador', lead: 'Es el mismo código del repositorio. Lo que escribas se queda en este equipo.', again: 'Empezar de cero', sure: '¿Borrar lo que escribiste y tu cuenta de prueba?', lang: 'English', what: 'Encendiendo PHP', note: 'La primera vez baja unos 5 MB: PHP 8.4 y SQLite compilados para el navegador.', log: 'Lo que atiende el servidor', account: 'Entra con <b>invitado</b> y la contraseña <b>mini-twitter</b>, o crea tu cuenta.', no: 'Este navegador no deja correr la demo. Prueba en una ventana normal, no privada, de Chrome, Edge, Firefox o Safari.', to: 'va a' },
  en: { title: 'Mini Twitter, with its PHP in your browser', lead: 'It is the same code as the repository. The app is in Spanish. What you write stays on this device.', again: 'Start over', sure: 'Delete what you wrote and your test account?', lang: 'Español', what: 'Starting PHP', note: 'The first time it downloads about 5 MB: PHP 8.4 and SQLite compiled for the browser.', log: 'What the server answers', account: 'Log in as <b>invitado</b> with the password <b>mini-twitter</b>, or create your account.', no: 'This browser does not let the demo run. Try a normal window, not a private one, of Chrome, Edge, Firefox or Safari.', to: 'goes to' },
}
const $ = id => document.getElementById(id)
let lang = new URLSearchParams(location.search).get('lang') ?? (navigator.language.startsWith('es') ? 'es' : 'en')
if (!texts[lang]) lang = 'en'
const speak = () => { const t = texts[lang]; document.documentElement.lang = lang; document.title = t.title; for (const k of ['title', 'lead', 'again', 'lang', 'what', 'note', 'log']) $(k).textContent = t[k]; $('account').innerHTML = t.account }
speak()
$('lang').onclick = () => { lang = lang === 'es' ? 'en' : 'es'; speak() }

const stop = e => { console.error(e); $('what').textContent = texts[lang].no; $('note').textContent = ''; document.querySelector('#wait i').remove() }
const tab = crypto.randomUUID().slice(0, 8)

try {
  if (!navigator.serviceWorker) throw new Error('no service worker')
  const { again, ask } = await import('./php.js')

  navigator.serviceWorker.addEventListener('message', async ({ data, ports: [port] }) => {
    if (data.tab !== tab) return
    const { answer, took } = await ask(data.request)
    port.postMessage(answer)
    if (took === undefined) return
    const { method, path, query } = data.request, line = document.createElement('li')
    const parts = [[method, 'b'], [`${path}${query && `?${query}`}${answer.headers.location ? ` ${texts[lang].to} ${answer.headers.location}` : ''}`, 'span'], [`${answer.status}, ${Math.round(took)} ms`, 'small']]
    line.append(...parts.map(([text, tag]) => Object.assign(document.createElement(tag), { textContent: text })))
    line.firstChild.className = method
    $('lines').prepend(line)
    if ($('lines').children.length > 80) $('lines').lastChild.remove()
  })
  navigator.serviceWorker.startMessages()
  const registration = await navigator.serviceWorker.register('sw.js')
  const worker = registration.active ?? registration.waiting ?? registration.installing
  if (worker.state !== 'activated') await new Promise(done => worker.addEventListener('statechange', () => worker.state === 'activated' && done()))

  const go = () => { $('app').src = `app/${tab}/feed.php` }
  $('app').onload = () => { if ($('app').src) { $('wait').hidden = true; $('app').hidden = false } }
  $('again').onclick = async () => { if (!confirm(texts[lang].sure)) return; $('app').hidden = true; $('wait').hidden = false; await again(); $('lines').replaceChildren(); go() }
  go()
} catch (e) { stop(e) }
