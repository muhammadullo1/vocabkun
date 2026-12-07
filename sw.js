const CACHE = "lugat-v29";
const FILES = [
  "./", "index.html", "style.css", "app.js", "words.js", "zero.js", "grammar-check.js", "tenses1.js", "tenses2.js", "texts-read.js", "texts-read2.js", "texts-listen.js", "config.js",
  "manifest.webmanifest", "icon.svg", "icon-192.png", "icon-512.png",
  "pack-business.js", "pack-medical.js", "pack-family.js", "pack-home.js", "pack-food.js", "pack-shopping.js", "pack-city.js", "pack-body.js", "pack-nature.js", "pack-school.js", "pack-tech.js", "pack-hobbies.js", "pack-jobs.js", "pack-clothes.js", "pack-transport.js", "pack-travel.js", "pack-money.js", "pack-feelings.js", "pack-ielts.js", "pack-toefl.js", "pack-sat.js", "pack-sat-cp.js", "pack-sat-st.js", "syn.js", "pack-gre.js", "pack-awl.js", "pack-phrases-daily.js", "pack-phrases-travel.js"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(f => c.add(f).catch(() => {})))));
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

/* Tarmoq birinchi, internet bo'lmasa keshdan */
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return r;
    }).catch(() => caches.match(e.request).then(m => m || caches.match("index.html")))
  );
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
