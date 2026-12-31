// Life RPG offline worker. Bump VERSION whenever any app file changes.
const VERSION = "liferpg-v7";
const SHELL = ["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","icon-maskable-512.png","apple-touch-icon.png","favicon.png",
  "fonts/ChakraPetch-500.woff2","fonts/ChakraPetch-600.woff2","fonts/ChakraPetch-700.woff2","fonts/Inter-400.woff2","fonts/JetBrainsMono-500.woff2"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== "liferpg-generated").map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  // Calendar file the app generated on the phone
  if (url.pathname.endsWith("/quest-reminders.ics")) {
    e.respondWith(caches.open("liferpg-generated").then(c => c.match("./quest-reminders.ics")).then(r => r || new Response("Open Life RPG and tap the calendar button again.", {status: 404})));
    return;
  }
  // The page: try the network for updates, fall back to the saved copy when offline
  if (req.mode === "navigate") {
    e.respondWith((async () => {
      try {
        const ctrl = new AbortController(); const t = setTimeout(() => ctrl.abort(), 3500);
        const fresh = await fetch(req.url, {signal: ctrl.signal, cache: "no-store", credentials: "same-origin"}); clearTimeout(t);
        if (fresh.ok) { const c = await caches.open(VERSION); c.put("index.html", fresh.clone()); }
        return fresh;
      } catch (err) {
        return (await caches.match("index.html")) || (await caches.match("./"));
      }
    })());
    return;
  }
  // Everything else: saved copy first
  e.respondWith(caches.match(req, {ignoreSearch: true}).then(r => r || fetch(req).then(res => {
    if (res.ok) caches.open(VERSION).then(c => c.put(req, res.clone()));
    return res;
  })));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const target = (e.notification.data && e.notification.data.url) || "./";
  e.waitUntil(self.clients.matchAll({type: "window", includeUncontrolled: true}).then(list => {
    for (const c of list) { if ("focus" in c) { c.navigate && c.navigate(target).catch(()=>{}); return c.focus(); } }
    return self.clients.openWindow(target);
  }));
});
