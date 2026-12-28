/* neveroffline page script. Add it to every page: <script src="/neveroffline-client.js" defer></script> */
(() => {
  if (!navigator.serviceWorker) return;
  const { dataset } = document.currentScript, worker = navigator.serviceWorker;
  const say = (neveroffline, more) => worker.controller?.postMessage({ neveroffline, ...more });
  const api = (window.neveroffline = {
    waiting: [], refused: [],
    retry: () => say("drain"),
    dismiss: (id) => say("dismiss", { id }),
    /** Call it when somebody logs out: it deletes the pages kept for reading without a connection. */
    forget: () => say("forget"),
  });

  const badge = Object.assign(document.createElement("div"), { id: "neveroffline" });
  badge.setAttribute("role", "status");
  badge.style.cssText = "position:fixed;left:16px;bottom:16px;z-index:2147483000;padding:10px 14px;border-radius:8px;background:#14171c;color:#fff;font:14px/1.4 system-ui,sans-serif;max-width:320px";
  const show = () => {
    const n = api.waiting.length, bad = api.refused.length, things = (k) => `${k} change${k === 1 ? "" : "s"}`;
    badge.textContent = [n && `${things(n)} saved here, waiting for a connection.`, bad && `The server refused ${things(bad)} you made earlier.`].filter(Boolean).join(" ");
    if (badge.textContent && dataset.badge !== "off") document.body.append(badge);
    else badge.remove();
  };

  worker.addEventListener("message", ({ data }) => {
    if (!data?.neveroffline) return;
    Object.assign(api, data.neveroffline);
    show();
    dispatchEvent(new CustomEvent("neveroffline", { detail: data.neveroffline }));
  });
  const awake = () => {
    say("remember", { urls: [location.href, ...performance.getEntriesByType("resource").map((e) => e.name)].filter((u) => u.startsWith(location.origin)) });
    say("drain");
  };
  worker.register(dataset.worker ?? "/neveroffline.js").then(() => (worker.controller ? awake() : worker.addEventListener("controllerchange", awake, { once: true })));
  addEventListener("online", () => say("drain"));
  addEventListener("visibilitychange", () => document.hidden || say("drain"));
  setInterval(() => api.waiting.length && say("drain"), 5000);
})();
