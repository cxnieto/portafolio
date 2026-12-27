// The key that opens the vault is worked out by the phone's own security chip, and only after the fingerprint. This page stores nothing.
const $ = id => document.getElementById(id)
const es = navigator.language.startsWith('es')
const t = es
  ? { link: 'Vincular este celular', linkText: 'Tu huella va a poder abrir tu llavero en la PC. Te la pide una o dos veces.', linkGo: 'Usar mi huella', open: 'Abrir mi llavero', openText: 'Deja Llavero abierto en la PC y pon tu huella.', openGo: 'Abrir con mi huella', calling: 'Buscando tu PC…', linked: 'Listo. Agrega esta página a la pantalla de inicio para tenerla como app.', opened: n => `Abierto en ${n}.`, no: 'La PC no aceptó este celular. Vincúlalo otra vez desde Ajustes.', away: 'No encuentro tu PC. Revisa que Llavero esté abierto, bloqueado y con internet.', cancel: 'No se usó la huella. Prueba otra vez.', old: 'Este navegador no puede sacar una llave de la huella. En Android usa Chrome; en iPhone, Safari con iOS 18.4 o más nuevo.', none: 'Aún no hay un celular vinculado. En la PC abre Llavero, entra en Ajustes y elige «Vincular mi celular».' }
  : { link: 'Link this phone', linkText: 'Your fingerprint will be able to open your key ring on the PC. It asks for it once or twice.', linkGo: 'Use my fingerprint', open: 'Open my key ring', openText: 'Leave Llavero open on the PC and use your fingerprint.', openGo: 'Open with my fingerprint', calling: 'Looking for your PC…', linked: 'Done. Add this page to the home screen to have it as an app.', opened: n => `Open on ${n}.`, no: 'The PC did not accept this phone. Link it again from Settings.', away: 'I cannot find your PC. Check that Llavero is open, locked and online.', cancel: 'The fingerprint was not used. Try again.', old: 'This browser cannot get a key from the fingerprint. On Android use Chrome; on iPhone, Safari with iOS 18.4 or newer.', none: 'No phone is linked yet. On the PC open Llavero, go to Settings and choose “Link my phone”.' }
const say = (title, text, go) => { if (title) $('title').textContent = title; $('say').textContent = text; $('go').hidden = !go; if (go) $('go').textContent = go }

const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
const raw = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0))
const salt = new TextEncoder().encode('llavero vault 1')
const random = n => crypto.getRandomValues(new Uint8Array(n))
class Told extends Error {}

/** Asks for the fingerprint. Gives the secret of this phone and the two numbers of the link, which travel inside the passkey. */
async function touch(id) {
  const c = await navigator.credentials.get({ publicKey: { challenge: random(32), rpId: location.hostname, userVerification: 'required', allowCredentials: id ? [{ type: 'public-key', id }] : [], extensions: { prf: { eval: { first: salt } } } } })
  const secret = c.getClientExtensionResults().prf?.results?.first
  if (!secret) throw new Told(t.old)
  return { secret: b64(secret), who: new Uint8Array(c.response.userHandle ?? []) }
}
async function enrol(who) {
  const c = await navigator.credentials.create({ publicKey: { challenge: random(32), rp: { id: location.hostname, name: 'Llavero' }, user: { id: who, name: 'Llavero', displayName: 'Llavero' }, pubKeyCredParams: [{ type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }], authenticatorSelection: { residentKey: 'required', userVerification: 'required' }, extensions: { prf: { eval: { first: salt } } } } })
  const prf = c.getClientExtensionResults().prf
  if (!prf?.enabled && !prf?.results) throw new Told(t.old)
  return prf.results?.first ? b64(prf.results.first) : (await touch(c.rawId)).secret
}

/** Calls the PC and hands the secret over, locked with the key of the QR and tied to the question that the PC just made. */
async function call(who, secret) {
  const id = b64(who.slice(0, 16))
  const key = await crypto.subtle.importKey('raw', who.slice(16, 48), 'AES-GCM', false, ['encrypt', 'decrypt'])
  const hash = [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(id)))].map(b => b.toString(16).padStart(2, '0')).join('')
  const local = location.hostname === 'localhost' && new URLSearchParams(location.search).get('peer')
  const peer = new Peer(undefined, local ? { host: 'localhost', port: Number(local), path: '/', secure: false, config: { iceServers: [] }, debug: 0 } : { debug: 0 })
  try {
    return await new Promise((ok, fail) => {
      const lost = () => fail(new Told(t.away))
      setTimeout(lost, 25000)
      peer.on('error', lost)
      peer.on('open', () => {
        const line = peer.connect(`llavero-${hash.slice(0, 32)}`, { reliable: true })
        let hello, aad
        line.on('error', lost); line.on('close', lost)
        line.on('data', async text => {
          try {
            if (!hello) {
              hello = JSON.parse(text); aad = new TextEncoder().encode(hello.challenge)
              const iv = random(12), locked = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: aad }, key, new TextEncoder().encode(secret)))
              line.send(b64(new Uint8Array([...iv, ...locked])))
            } else {
              const letter = raw(text)
              const answer = new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: letter.slice(0, 12), additionalData: aad }, key, letter.slice(12)))
              answer === 'ok' ? ok(hello) : fail(new Told(t.no))
            }
          } catch { lost() }
        })
      })
    })
  } finally { peer.destroy() }
}

const [id, key] = location.hash.slice(1).split('.')
let fresh = /^[\w-]{22}$/.test(id) && /^[\w-]{43}$/.test(key ?? '') ? new Uint8Array([...raw(id), ...raw(key)]) : null
// The numbers of the QR do not stay in the address nor in the history.
if (location.hash) history.replaceState(null, '', location.pathname + location.search)

if (!window.PublicKeyCredential) say(null, t.old)
else if (fresh) say(t.link, t.linkText, t.linkGo)
else say(t.open, t.openText, t.openGo)

$('go').addEventListener('click', async () => {
  $('go').disabled = true
  try {
    if (fresh) {
      const secret = await enrol(fresh)
      $('say').textContent = t.calling
      await call(fresh, secret)
      fresh = null
      say(t.open, t.linked, t.openGo)
    } else {
      const { secret, who } = await touch()
      if (who.length !== 48) throw new Told(t.none)
      $('say').textContent = t.calling
      const pc = await call(who, secret)
      navigator.vibrate?.(40)
      $('say').textContent = t.opened(pc.name)
    }
  } catch (e) { $('say').textContent = e instanceof Told ? e.message : t.cancel } finally { $('go').disabled = false }
})
if ('serviceWorker' in navigator && location.protocol === 'https:') void navigator.serviceWorker.register('sw.js')
