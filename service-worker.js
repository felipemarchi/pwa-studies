const CACHE_NAME = "meu-pwa-cache-v1";
const FILES_TO_CACHE = [
  "/",
  "/index.html",
  "/style.css",
  "/icons/icon-192.png",
  "/icons/icon-512.png"
];

// Instala e faz o cache dos arquivos
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(FILES_TO_CACHE))
  );
});

// Intercepta as requisições e serve do cache quando possível
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => response || fetch(event.request))
  );
});

self.addEventListener('notificationclick', function(event) {
  event.notification.close();

  // clique do botão na notificação realiza ação personalizada
  if (event.action === 'ok') {
    clients.openWindow('https://google.com');
  } else {
    //alert('Notificação cancelada');
  }
});

// mais dicas:
// https://dev.to/lucaspereiradesouzat/manifest-e-service-workers-em-pwa-1m7f
// https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers
