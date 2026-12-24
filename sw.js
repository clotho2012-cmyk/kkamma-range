// 인터넷이 되면 최신 파일을 받고, 안 되면 저장해 둔 파일로 실행 (오프라인 지원)
const CACHE = 'kkamma-b1f93202', FILES = ["./", "index.html", "matter.min.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "img/bottle.png", "img/can_boss.png", "img/can_c.png", "img/can_g.png", "img/can_h.png", "img/can_s.png", "img/can_t.png", "img/can_x.png", "img/cat_arm.png", "img/cat_body.png", "img/cat_head.png", "img/cat_tail.png", "img/gun.png", "img/kibble.png", "img/mouse.png", "img/plank.png", "img/room.jpg", "img/table.png"]
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())) })
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())) })
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return
  e.respondWith(fetch(e.request).then((r) => { const cp = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, cp)); return r }).catch(() => caches.match(e.request, { ignoreSearch: true })))
})
