// Whatever the app asks for inside app/ goes to the page that has PHP, and not to the network.
const APP = new URL('app/', registration.scope).pathname

addEventListener('install', () => skipWaiting())
addEventListener('activate', e => e.waitUntil(clients.claim()))
addEventListener('fetch', e => {
  const url = new URL(e.request.url)
  if (url.origin === location.origin && url.pathname.startsWith(APP)) e.respondWith(answer(e.request, url))
})

async function answer(request, url) {
  const [tab, ...rest] = url.pathname.slice(APP.length).split('/')
  const body = request.method === 'GET' ? '' : await request.text(), line = new MessageChannel()
  const said = new Promise(done => { line.port1.onmessage = e => done(e.data); setTimeout(done, 60_000) })
  const pages = (await clients.matchAll({ type: 'window', includeUncontrolled: true })).filter(c => !new URL(c.url).pathname.startsWith(APP))
  if (!pages.length) return Response.redirect(new URL('index.html', registration.scope), 302)
  // Each open page has its own PHP, and only the one with this name takes the port.
  for (const page of pages) {
    const one = new MessageChannel()
    one.port1.onmessage = e => line.port2.postMessage(e.data)
    page.postMessage({ tab, request: { method: request.method, path: rest.join('/'), query: url.search.slice(1), body } }, [one.port2])
  }
  const a = await said
  if (!a) return new Response('504', { status: 504 })
  if (a.headers.location) return Response.redirect(new URL(a.headers.location, url), 303)
  return new Response(a.body, { status: a.status, headers: { 'content-type': 'text/html; charset=utf-8', ...a.headers } })
}
