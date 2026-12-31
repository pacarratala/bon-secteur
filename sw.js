// Sans internet : tous les fichiers sont copiés à l'installation. La version change toute seule avec le contenu.
const CACHE = "bon-secteur-e4b456b5d0";
const FICHIERS = [
 "./",
 "coffre.bin",
 "polices/polices.css",
 "polices/p1.woff2",
 "polices/p2.woff2",
 "manifest.webmanifest",
 "icones/icone-192.png",
 "icones/icone-512.png",
 "icones/icone-masque-512.png"
];
self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHIERS.map((f) => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((l) => Promise.all(l.filter((c) => c.startsWith("bon-secteur-") && c !== CACHE).map((c) => caches.delete(c)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  if (new URL(e.request.url).pathname.includes("/photos/")) return e.respondWith(caches.open("photos-bon-secteur").then((c) => c.match(e.request).then((r) => r ?? fetch(e.request).then((n) => { if (n.ok) c.put(e.request, n.clone()); return n; }))));
  e.respondWith(caches.open(CACHE).then((c) => c.match(e.request.mode === "navigate" ? "./" : e.request)).then((r) => r ?? fetch(e.request)));
});
