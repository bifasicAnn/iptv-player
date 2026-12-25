/* Service Worker do IPTV Player
   - app shell (HTML/CSS/JS/ícones + hls.js do CDN): cache primeiro
   - listas M3U: rede primeiro, cache como reserva (funciona offline)
   - streams de vídeo (.m3u8): sempre rede direta, nunca cache */

const CACHE = "iptv-player-v2";
const SHELL = [
  "./",
  "./index.html",
  "./style.css",
  "./app.js",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "https://cdn.jsdelivr.net/npm/hls.js@1.5.20/dist/hls.min.js",
];
/* arquivos centrais: sempre atualizados da rede primeiro (cache só como reserva) */
const NETWORK_FIRST = ["index.html", "app.js", "style.css", "manifest.webmanifest"];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())
  );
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
  if (url.protocol !== "http:" && url.protocol !== "https:") return;

  const p = url.pathname.toLowerCase();

  // streams de vídeo e segmentos: rede direta, sem cache
  if (p.endsWith(".m3u8") || p.endsWith(".ts") || p.endsWith(".mp4") || p.includes("/live/")) {
    e.respondWith(fetch(req));
    return;
  }

  // listas M3U: rede primeiro, cache de reserva
  if (p.endsWith(".m3u") || p.endsWith(".m3u8?dvr=")) {
    e.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const clone = res.clone();
            caches.open(CACHE).then((c) => c.put(req, clone));
          }
          return res;
        })
        .catch(() => caches.match(req))
    );
    return;
  }

  // app shell + CDN do hls.js
  const nf = NETWORK_FIRST.includes(p.replace(/^\//, "")) || (url.origin === location.origin && (p === "/" || p === "/index.html"));
  e.respondWith(
    (async () => {
      if (nf) {
        // rede primeiro (garante atualizações), cache como reserva offline
        try {
          const res = await fetch(req);
          if (res.ok) {
            const clone = res.clone();
            caches.open(CACHE).then((c) => c.put(req, clone));
          }
          return res;
        } catch {
          return (await caches.match(req)) || caches.match("./index.html");
        }
      }
      const hit = await caches.match(req);
      const fetchAndCache = fetch(req).then((res) => {
        if (res.ok && (url.origin === location.origin || url.hostname.includes("jsdelivr"))) {
          const clone = res.clone();
          caches.open(CACHE).then((c) => c.put(req, clone));
        }
        return res;
      });
      if (hit) {
        fetchAndCache.catch(() => {});
        return hit;
      }
      return fetchAndCache.catch(() =>
        req.mode === "navigate" ? caches.match("./index.html") : Response.error()
      );
    })()
  );
});
