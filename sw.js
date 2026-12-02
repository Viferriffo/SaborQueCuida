/* Sabor que Cuida — funcionamiento sin conexión.
   Guarda todos los archivos de la app en el teléfono. Al abrirla se muestra la copia guardada
   (rápido y sin internet) y, si hay conexión, se descarga en segundo plano la versión nueva,
   que se verá la próxima vez que se abra. Cambia VERSION al publicar cambios grandes. */
var VERSION = 'sqc-v1';
var ARCHIVOS = [
  './', 'index.html', 'manifest.webmanifest', 'css/estilos.css',
  'js/iconos.js', 'js/ingredientes.js', 'js/recetas-1.js', 'js/recetas-2.js', 'js/recetas-3.js',
  'js/recetas-4.js', 'js/recetas-5.js', 'js/nutricion.js', 'js/guia.js', 'js/ilustraciones.js',
  'js/modo-cocina.js', 'js/app.js',
  'img/logo.webp', 'img/icono-192.png', 'img/icono-512.png', 'img/icono-maskable-512.png', 'img/apple-touch-icon.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(ARCHIVOS); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(function (cache) {
    return cache.match(req, { ignoreSearch: true }).then(function (guardado) {
      var red = fetch(req).then(function (resp) {
        if (resp && resp.ok) cache.put(req, resp.clone());
        return resp;
      }).catch(function () { return guardado || (req.mode === 'navigate' ? cache.match('index.html') : undefined); });
      return guardado || red;
    });
  }));
});
