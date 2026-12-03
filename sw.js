// Service worker: saves the whole site on the device so it works offline.
// Online: always fetches the latest files (and refreshes the saved copy).
// Offline: serves the saved copy.
// The list of question banks and notes pages is read from data/catalog.js,
// so new handouts are included automatically.

const CACHE = "reviewer-v1";

self.window = self; // catalog.js assigns window.CATALOG
importScripts("data/catalog.js");

const CORE = [
  "./",
  "index.html",
  "app/app.js",
  "app/style.css",
  "app/notes.css",
  "app/offline.js",
  "data/catalog.js",
  "manifest.webmanifest",
  "app/icon-192.png",
  "app/icon-512.png"
];

function catalogFiles() {
  const files = [];
  for (const term of self.CATALOG || []) {
    for (const subject of term.subjects) {
      if (subject.notes) files.push(subject.notes);
      for (const h of subject.handouts) files.push(h.file);
    }
  }
  return files;
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll([...CORE, ...catalogFiles()].map((u) => new Request(u, { cache: "reload" }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy));
        }
        return res;
      })
      .catch(() =>
        caches.match(req, { ignoreSearch: true }).then(
          (hit) => hit || (req.mode === "navigate" ? caches.match("index.html") : Response.error())
        )
      )
  );
});
