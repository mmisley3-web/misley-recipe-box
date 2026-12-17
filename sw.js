// Mercado's Kitchen service worker.
// Keeps the app shell (page, photo, icons) so the installed app opens fast and
// still shows something offline. Recipe data always comes live from the
// functions and is never cached here.
const CACHE = "mercados-kitchen-v1";
const SHELL = [
  "/",
  "/manifest.webmanifest",
  "/img/header-photo.jpg",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/apple-touch-icon.png",
  "/icons/favicon-32.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;           // fonts, recipe photos: browser default
  if (url.pathname.startsWith("/.netlify/")) return;         // live recipe data: never cached

  if (req.mode === "navigate") {
    // Page: try the network first so updates show right away, fall back to cache.
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put("/", copy));
          return res;
        })
        .catch(() => caches.match("/"))
    );
    return;
  }

  // Static files: cache first, then network.
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req)));
});
