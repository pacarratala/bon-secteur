// Sans internet : tous les fichiers sont copiés à l'installation. La version change toute seule avec le contenu.
const CACHE = "bon-secteur-57ced0b900";
const FICHIERS = [
 "./",
 "coffre.bin",
 "polices/polices.css",
 "polices/p1.woff2",
 "polices/p2.woff2",
 "polices/p3.woff2",
 "polices/p4.woff2",
 "manifest.webmanifest",
 "icones/icone-192.png",
 "icones/icone-512.png",
 "icones/icone-masque-512.png"
];
self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHIERS.map((f) => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((l) => Promise.all(l.filter((c) => c.startsWith("bon-secteur-") && c !== CACHE).map((c) => caches.delete(c)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then((c) => c.match(e.request.mode === "navigate" ? "./" : e.request)).then((r) => r ?? fetch(e.request)));
});
