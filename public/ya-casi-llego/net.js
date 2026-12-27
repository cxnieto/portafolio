// Rooms without a server of our own. Whoever creates the room keeps the game; the others only send what they want to do.
const LETTERS = 'ABCDEFGHJKMNPQRSTUVWXYZ'
const local = location.hostname === 'localhost' && new URLSearchParams(location.search).get('peer')
const options = local ? { host: 'localhost', port: Number(local), path: '/', secure: false, config: { iceServers: [] }, debug: 0 } : { debug: 0 }
const load = () => (window.Peer ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'peer.js'; s.onload = ok; s.onerror = no; document.head.append(s) }))
export const clean = s => String(s).toUpperCase().replace(/[^A-Z]/g, '').slice(0, 5)

export async function host({ hello, message, gone }) {
  await load()
  for (let i = 0; i < 5; i++) {
    const code = Array.from(crypto.getRandomValues(new Uint8Array(5)), b => LETTERS[b % LETTERS.length]).join('')
    const peer = new Peer(`yacasillego-${code}`, options)
    const ok = await new Promise(done => { peer.on('open', () => done(true)); peer.on('error', e => done(e.type === 'unavailable-id' ? false : e)) })
    if (ok === false) continue
    if (ok !== true) throw ok
    peer.on('connection', line => {
      let known = false
      line.on('data', d => { if (typeof d !== 'object' || !d || JSON.stringify(d).length > 2000) return; if (!known) { known = hello(line, d); if (!known) { line.send({ no: true }); setTimeout(() => line.close(), 500) } } else message(line, d) })
      line.on('close', () => known && gone(line))
      line.on('error', () => known && gone(line))
    })
    // The meeting service may drop us; the games already open do not need it.
    peer.on('disconnected', () => setTimeout(() => !peer.destroyed && peer.reconnect(), 2000))
    return { code, close: () => peer.destroy() }
  }
  throw new Error('room')
}
export async function join(code, me, { message, closed }) {
  await load()
  const peer = new Peer(options)
  return new Promise((ok, no) => {
    const fail = e => { peer.destroy(); no(e) }
    const late = setTimeout(() => fail(new Error('late')), 20000)
    peer.on('error', fail)
    peer.on('open', () => {
      const line = peer.connect(`yacasillego-${clean(code)}`, { reliable: true })
      line.on('open', () => { clearTimeout(late); line.send(me); ok({ send: d => line.open && line.send(d), close: () => peer.destroy() }) })
      line.on('data', message); line.on('close', closed)
    })
  })
}
