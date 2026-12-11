/**
 * Service worker retirado: se autodestruye al activarse para liberar visitas
 * atrapadas por la PWA vieja (p. ej. navegador embebido de Instagram).
 */
self.addEventListener('install', (event) => {
  self.skipWaiting()
  event.waitUntil(Promise.resolve())
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys()
      await Promise.all(keys.map((key) => caches.delete(key)))
      await self.registration.unregister()
      // No forzar client.navigate(): recargaba cada pestaña en bucle al activarse el SW.
    })()
  )
})
