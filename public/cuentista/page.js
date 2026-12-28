const texts = {
  es: {
    lang: 'English', title: 'Escribe el comienzo y Cuentista sigue', lead: 'Es un modelo de lenguaje pequeño que entrené desde cero con libros antiguos en español. Corre entero en tu navegador: lo que escribas no se envía a nadie.',
    begin: 'El comienzo', go: 'Escribir', stop: 'Parar', more: 'Seguir', other: 'Otro comienzo', odds: 'Qué otra cosa pudo decir', heat: 'Al elegir la palabra', cold: 'prudente', hot: 'atrevido',
    empty: 'Aquí va el cuento.', first: 'Mientras escribe, aquí se ve qué opciones tenía y cuánto apostaba por cada una.', live: 'Así va eligiendo. Toca una palabra del cuento para detenerte en ella.', pick: 'Elige otra y el cuento sigue por ahí.',
    down: n => `Bajando el modelo, ${n} de 13 MB`, wake: 'Leyendo tu comienzo', speed: n => `${n} trozos por segundo`, wrong: 'No se pudo bajar el modelo. Revisa la conexión y vuelve a intentarlo.', paragraph: 'párrafo nuevo',
    about: 'Tiene 12,6 millones de parámetros, muy pocos para un modelo de lenguaje, y aprendió en 150 minutos en un procesador común. Por eso suena a libro del siglo XIX y pierde el hilo rápido. Escribe por trozos de palabra y recuerda los últimos 256. <a href="https://github.com/cxnieto/cuentista">Cómo está hecho</a>',
  },
  en: {
    lang: 'Español', title: 'Write the beginning and Cuentista goes on', lead: 'It is a small language model that I trained from scratch on old Spanish books. It writes in Spanish and runs whole in your browser: what you write is not sent to anybody.',
    begin: 'The beginning, in Spanish', go: 'Write', stop: 'Stop', more: 'Go on', other: 'Another beginning', odds: 'What else it could have said', heat: 'When it picks a word', cold: 'careful', hot: 'daring',
    empty: 'The story goes here.', first: 'While it writes, this shows the options it had and how much it bet on each one.', live: 'This is how it is choosing. Tap a word of the story to stop at it.', pick: 'Pick another one and the story goes on from there.',
    down: n => `Downloading the model, ${n} of 13 MB`, wake: 'Reading your beginning', speed: n => `${n} pieces per second`, wrong: 'The model could not be downloaded. Check the connection and try again.', paragraph: 'new paragraph',
    about: 'It has 12.6 million parameters, very few for a language model, and it learned in 150 minutes on a common processor. That is why it sounds like a book of the 19th century and soon loses the thread. It writes in pieces of words and remembers the last 256. <a href="https://github.com/cxnieto/cuentista">How it is made</a>',
  },
}
const begins = ['El viejo pescador miró el mar y', 'Cuando llegó la noche, la niña', 'Nadie en el pueblo quería abrir aquella puerta, porque', 'El rey mandó llamar a su hija y le dijo:', 'Había una vez un zapatero que']
const $ = id => document.getElementById(id), worker = new Worker('worker.js', { type: 'module' })
let lang = new URLSearchParams(location.search).get('lang') ?? (navigator.language.startsWith('es') ? 'es' : 'en')
if (!texts[lang]) lang = 'en'
let t, begin = [], story = [], here = -1, busy = false, state = null, since = 0, wrote = 0, starts = 0

const tell = (key, n) => { state = key && [key, n]; $('state').textContent = !key ? '' : typeof t[key] === 'function' ? t[key](n) : t[key] }
function speak() {
  t = texts[lang]
  document.documentElement.lang = lang
  document.title = `Cuentista: ${t.title}`
  for (const e of document.querySelectorAll('[data-t]')) e.textContent = t[e.dataset.t]
  document.querySelector('[data-html]').innerHTML = t.about
  $('lang').textContent = t.lang
  if ($('page').className) $('page').textContent = t.empty
  tell(...(state ?? []))
  buttons()
  odds()
}
function buttons() { $('go').textContent = busy ? t.stop : t.go; $('more').hidden = busy || !story.length }

function odds() {
  const at = here < 0 ? story.length - 1 : here, one = story[at]
  $('hint').textContent = !one ? t.first : busy ? t.live : t.pick
  $('options').replaceChildren(...(one?.options ?? []).map(o => {
    const li = document.createElement('li'), b = document.createElement('button')
    b.type = 'button'
    b.disabled = busy || o.id === one.id
    b.style.setProperty('--part', o.chance * 100)
    b.append(Object.assign(document.createElement('b'), { textContent: o.text === '\n\n' ? t.paragraph : o.text.replace(/\s+$/, '') || '…' }), Object.assign(document.createElement('i'), { textContent: `${o.chance < .01 ? '<1' : Math.round(o.chance * 100)} %` }))
    if (o.id === one.id) li.className = 'was'
    b.onclick = () => { cut(at); add({ ...one, id: o.id, text: o.text }); if (innerWidth <= 860) $('page').lastChild.scrollIntoView({ block: 'center' }); ask() }
    li.append(b)
    return li
  }))
}
function look(at) { $('page').querySelector('.here')?.classList.remove('here'); here = at; if (at >= 0) $('page').children[at + 1].classList.add('here'); odds() }
function add(one) {
  story.push(one)
  const span = Object.assign(document.createElement('span'), { textContent: one.text }), at = story.length - 1
  span.onclick = () => { if (busy) stop(); look(at); if (innerWidth <= 860) $('options').parentElement.scrollIntoView({ block: 'nearest' }) }
  $('page').append(span)
}
function cut(at) { story.length = at; here = -1; while ($('page').children.length > at + 1) $('page').lastChild.remove() }

function ask(more) { busy = true; since = 0; wrote = 0; look(-1); buttons(); worker.postMessage({ ids: [...begin, ...story.map(s => s.id)], heat: Number($('heat').value), count: 70, ...more }) }
function stop() { busy = false; worker.postMessage({ stop: true }); buttons(); odds(); tell() }

worker.onmessage = ({ data }) => {
  if (data.down) return busy && tell('down', (data.down / 1e6).toFixed(0))
  if (data.error) { console.error(data.error); busy = false; buttons(); return tell('wrong') }
  if (!busy) return
  if (data.begin) { begin = data.begin; return tell('wake') }
  if (data.pause) { busy = false; buttons(); return odds() }
  add(data)
  odds()
  since ||= performance.now()
  if (++wrote % 8 === 0) tell('speed', Math.round((wrote - 1) / ((performance.now() - since) / 1000)))
}
$('form').onsubmit = e => {
  e.preventDefault()
  if (busy) return stop()
  const text = $('begin').value.trim()
  if (!text) return $('begin').focus()
  begin = []
  story = []
  here = -1
  $('page').className = ''
  $('page').replaceChildren(Object.assign(document.createElement('span'), { className: 'you', textContent: text }))
  ask({ text, ids: undefined })
}
$('begin').onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); $('form').requestSubmit() } }
$('more').onclick = () => ask()
$('other').onclick = () => { if (busy) stop(); $('begin').value = begins[++starts % begins.length] }
$('lang').onclick = () => { lang = lang === 'es' ? 'en' : 'es'; speak() }
$('begin').value = begins[0]
speak()
