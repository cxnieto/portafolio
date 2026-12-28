/* neveroffline service worker. It has to be served from the root of your site. */
const PAGES = "neveroffline-pages-1";
const PATIENCE = 4000;
const TRY_AGAIN = new Set([408, 425, 429, 502, 503, 504]);
const LOGGED_OUT = new Set([401, 403]);

let opened;
const database = () =>
  (opened ??= new Promise((done, fail) => {
    const ask = indexedDB.open("neveroffline", 1);
    ask.onupgradeneeded = () => {
      ask.result.createObjectStore("outbox", { keyPath: "id", autoIncrement: true });
      ask.result.createObjectStore("refused", { keyPath: "id" });
    };
    ask.onsuccess = () => done(ask.result);
    ask.onerror = () => ((opened = null), fail(ask.error));
  }));

/** Resolves once the change is on the disk, not when the browser took note of it. */
const store = async (names, mode, work) => {
  const db = await database();
  return new Promise((done, fail) => {
    const change = db.transaction(names, mode, { durability: "strict" });
    const request = work((name) => change.objectStore(name));
    change.oncomplete = () => done(request?.result);
    change.onabort = () => fail(change.error);
  });
};

const view = ({ id, url, method, body, type, when, status }) => ({ id, url, method, when, status, text: /json|text|urlencoded/.test(type) ? new TextDecoder().decode(body) : null });
const report = async () => {
  const [waiting, refused] = await Promise.all(["outbox", "refused"].map((name) => store([name], "readonly", (at) => at(name).getAll())));
  for (const page of await clients.matchAll({ includeUncontrolled: true })) page.postMessage({ neveroffline: { waiting: waiting.map(view), refused: refused.map(view) } });
};

const send = async (item) => {
  const response = await fetch(item.url, {
    method: item.method, headers: [...item.headers.filter(([name]) => name !== "idempotency-key"), ["idempotency-key", item.key]], body: item.body.byteLength ? item.body : undefined,
    credentials: "include", redirect: item.navigates ? "manual" : "follow", signal: AbortSignal.timeout(20000),
  });
  if (response.type === "opaqueredirect") return response;
  const body = await response.arrayBuffer(), headers = new Headers(response.headers);
  headers.delete("content-encoding");
  return new Response(body.byteLength ? body : null, { status: response.status, statusText: response.statusText, headers });
};

const listening = new Map();
let wait = 1000, timer;

/** Sends what is waiting, oldest first and one at a time. A write leaves the outbox only once the server has answered it. */
const drain = (synced) => navigator.locks.request("neveroffline", async () => {
  for (;;) {
    const [item] = await store(["outbox"], "readonly", (at) => at("outbox").getAll(null, 1));
    if (!item) return void (wait = 1000);
    const response = await send(item).catch(() => null);
    const page = listening.get(item.id);
    if (!response || TRY_AGAIN.has(response.status) || (LOGGED_OUT.has(response.status) && !page)) return later(synced);
    await store(["outbox", "refused"], "readwrite", (at) => {
      if (response.status >= 400 && !page) at("refused").put({ ...item, status: response.status });
      return at("outbox").delete(item.id);
    });
    page?.(response);
  }
}).finally(report);

/** The browser fires a sync at once when it thinks there is a connection. Asking for one from inside another would never stop, so that one fails and the browser spaces it out. */
const later = (synced) => {
  clearTimeout(timer);
  timer = setTimeout(drain, wait);
  wait = Math.min(wait * 2, 30000);
  if (synced) throw new Error("There are changes waiting");
  return self.registration.sync?.register("neveroffline").catch(() => {});
};

const write = async (request) => {
  const navigates = request.mode === "navigate";
  const item = { url: request.url, method: request.method, headers: [...request.headers], body: await request.arrayBuffer(), type: request.headers.get("content-type") ?? "", navigates, when: Date.now(), key: request.headers.get("idempotency-key") ?? crypto.randomUUID() };
  const id = await store(["outbox"], "readwrite", (at) => at("outbox").add(item));
  let give;
  const answered = new Promise((done) => (give = done));
  listening.set(id, give);
  const response = await Promise.race([answered, drain().then(() => null), new Promise((done) => setTimeout(done, PATIENCE))]);
  listening.delete(id);
  if (response) return response;
  if (navigates) return Response.redirect(request.referrer || "/", 303);
  return new Response(JSON.stringify({ queued: true, id }), { status: 202, headers: { "content-type": "application/json", "x-neveroffline": "queued" } });
};

const read = async (event) => {
  const { request } = event, pages = await caches.open(PAGES), known = await pages.match(request);
  try {
    const response = await fetch(request, known ? { signal: AbortSignal.timeout(PATIENCE) } : {});
    // Half a page is worse than the kept copy, so wait for the end of it when there is a copy.
    if (known) await response.clone().arrayBuffer();
    if (response.status === 200 && response.type === "basic") {
      const copy = response.clone();
      event.waitUntil(pages.put(request, copy).catch(() => {}));
    }
    return response;
  } catch (error) {
    if (known) return known;
    if (request.mode !== "navigate") throw error;
    return new Response("<!doctype html><meta name=viewport content='width=device-width'><title>No connection</title><p>There is no connection, and this page has not been opened before.", { status: 503, headers: { "content-type": "text/html" } });
  }
};

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(clients.claim().then(drain)));
self.addEventListener("sync", (event) => event.waitUntil(drain(true)));
self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (new URL(request.url).origin !== location.origin || /event-stream/.test(request.headers.get("accept"))) return;
  if (request.method === "GET") return event.respondWith(read(event));
  if (request.method !== "HEAD") event.respondWith(write(request));
});
self.addEventListener("message", (event) => {
  const { neveroffline: ask, urls, id } = event.data ?? {};
  if (ask === "drain") event.waitUntil(drain());
  if (ask === "remember") event.waitUntil(caches.open(PAGES).then((pages) => Promise.allSettled(urls.map(async (u) => (await pages.match(u)) ?? pages.add(u)))));
  if (ask === "dismiss") event.waitUntil(store(["refused"], "readwrite", (at) => at("refused").delete(id)).then(report));
  if (ask === "forget") event.waitUntil(caches.delete(PAGES));
});
