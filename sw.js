const CACHE = "lugat-v36";
const FILES = [
  "./", "style.css", "app.js", "words.js", "zero.js", "grammar-check.js", "tenses1.js", "tenses2.js", "texts-read.js", "texts-read2.js", "texts-listen.js", "config.js",
  "manifest.webmanifest", "icon.svg", "icon-192.png", "icon-512.png",
  "pack-business.js", "pack-medical.js", "pack-family.js", "pack-home.js", "pack-food.js", "pack-shopping.js", "pack-city.js", "pack-body.js", "pack-nature.js", "pack-school.js", "pack-tech.js", "pack-hobbies.js", "pack-jobs.js", "pack-clothes.js", "pack-transport.js", "pack-travel.js", "pack-money.js", "pack-feelings.js", "pack-ielts.js", "pack-toefl.js", "pack-sat.js", "pack-sat-cp.js", "pack-sat-st.js", "syn.js", "pack-gre.js", "pack-awl.js", "pack-phrases-daily.js", "pack-phrases-travel.js"
];

/* Hamma fayl saqlanmaguncha yangi versiya o'rnatilmaydi */
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

/* Avval keshdan (internetsiz va sekin internetda ham darhol ochiladi),
   orqada yangisi yuklanib, keyingi ochishda ko'rinadi */
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin || url.pathname.startsWith("/__/")) return;
  const nav = e.request.mode === "navigate";
  const fresh = fetch(e.request, { cache: "no-cache" }).then(async r => {
    if (r.ok) await (await caches.open(CACHE)).put(nav ? "./" : e.request, r.clone());
    return r;
  });
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith(caches.open(CACHE).then(c => c.match(nav ? "./" : e.request)).then(hit => hit || fresh));
});

self.addEventListener("notificationclick", e => {
  e.notification.close();
  const d = e.notification.data || {};
  if (e.action === "answer") {
    e.waitUntil(self.registration.showNotification(d.en + " — " + d.uz, {
      body: "Ilovani ochib mashq qiling",
      tag: "lugat-answer",
      icon: "icon-192.png",
      badge: "icon-192.png"
    }));
  } else {
    e.waitUntil(clients.matchAll({ type: "window" }).then(l =>
      l.length ? l[0].focus() : clients.openWindow("./")));
  }
});
