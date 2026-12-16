const C = "gh300-v6";
const FILES = ["./", "index.html", "style.css", "app.js", "content.js", "content-plus.js", "content-focus.js", "narration.js", "audio/index.js", "manifest.webmanifest", "icon.svg", "icon-512.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(C).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" }))))); self.skipWaiting(); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== C && k !== "gh300-audio").map((k) => caches.delete(k))))); self.clients.claim(); });
// Network-first: online iken güncel içerik, offline iken cache
self.addEventListener("fetch", (e) => {
  if (e.request.url.includes("/audio/") && e.request.url.includes(".mp3")) return; // sesleri app.js kendi önbelleğinde tutar
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.location.origin)) return;
  // no-cache: tarayıcının HTTP önbelleğini atla, sunucuya her seferinde sor (ETag ile hızlı)
  e.respondWith(fetch(e.request.url, { cache: "no-cache" }).then((r) => { const cp = r.clone(); caches.open(C).then((c) => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
