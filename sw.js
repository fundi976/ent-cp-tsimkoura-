const CACHE = "cp-tsimkoura-v1";

const FILES = [
  "./",
  "./index.html",
  "./activites.json",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./mathematiques-dizaines-unites.html",
  "./Mon_squelette_CP_CD_boutons_visibles.html"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(FILES))
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(key =>
          key.startsWith("cp-tsimkoura-") && key !== CACHE
        ).map(key => caches.delete(key))
      )
    )
  );
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  if (new URL(event.request.url).origin !== self.location.origin) return;

  event.respondWith(
    fetch(event.request).then(response => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE).then(cache =>
          cache.put(event.request, copy)
        );
      }
      return response;
    }).catch(() =>
      caches.match(event.request).then(response =>
        response || Response.error()
      )
    )
  );
});
