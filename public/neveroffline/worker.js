/* The real worker of neveroffline, with a server of its own behind a connection that you can break. Nothing leaves this browser. */
const ledger = new Promise((done, fail) => {
  const ask = indexedDB.open("neveroffline-demo-server", 1);
  ask.onupgradeneeded = () => {
    ask.result.createObjectStore("moves", { keyPath: "id", autoIncrement: true });
    ask.result.createObjectStore("done");
    ask.result.createObjectStore("settings");
  };
  ask.onsuccess = () => done(ask.result);
  ask.onerror = () => fail(ask.error);
});
const inLedger = async (mode, work) => {
  const change = (await ledger).transaction(["moves", "done", "settings"], mode);
  const out = work((name) => change.objectStore(name));
  await new Promise((done, fail) => ((change.oncomplete = done), (change.onabort = () => fail(change.error))));
  return typeof out === "function" ? out() : out?.result;
};
const tell = async (event) => {
  for (const page of await clients.matchAll({ includeUncontrolled: true })) page.postMessage({ demo: event });
};
const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

/** What example/server.js does with SQLite: the move and its key are saved together, or neither is. */
const serve = async (method, body, key, remembers) => {
  if (method === "GET") {
    const all = (await inLedger("readonly", (at) => at("moves").getAll())).reverse().map(({ key, ...move }) => move);
    // An answer made here is not "basic" like one from the network, and neveroffline only keeps those.
    return Object.defineProperty(json(200, all), "type", { value: "basic" });
  }
  const { item, quantity } = JSON.parse(body);
  if (!item || !Number.isInteger(quantity)) return json(422, { error: "Say what and how many" });
  let known, seen, made;
  await inLedger("readwrite", (at) => {
    const ask = at("done").get(key ?? "");
    ask.onsuccess = () => {
      known = ask.result;
      if (remembers && (seen = known)) return;
      const add = at("moves").add({ item, quantity, key, at: new Date().toISOString() });
      add.onsuccess = () => ((made = { id: add.result, item, quantity }), at("done").put(made, key));
    };
  });
  tell({ what: seen ? "repeated" : known ? "doubled" : "arrived", item });
  return json(201, seen ?? made);
};

const network = self.fetch.bind(self);
self.fetch = async (input, init = {}) => {
  const url = new URL(input.url ?? input, location.href);
  if (!url.pathname.endsWith("/moves")) return network(input, init);
  const method = init.method ?? input.method ?? "GET";
  const headers = new Headers(init.headers ?? input.headers);
  const body = init.body ? new TextDecoder().decode(init.body) : "";
  const { line = "on", remembers = true } = (await inLedger("readonly", (at) => at("settings").get("now"))) ?? {};
  const broken = () => new TypeError("Failed to fetch");
  if (line === "off" || !navigator.onLine) throw broken();
  await new Promise((done) => setTimeout(done, 250));
  const answer = await serve(method, body, headers.get("idempotency-key"), remembers);
  if (line === "half" && method !== "GET") {
    tell({ what: "cut", item: JSON.parse(body).item });
    throw broken();
  }
  return answer;
};

importScripts("neveroffline.js");
