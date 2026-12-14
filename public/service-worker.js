// The app before November 2026 installed a service worker under this name, which can keep serving that old app.
// This one replaces it: it clears the old caches, removes itself and reloads the open pages.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) await caches.delete(key)
      await self.registration.unregister()
      for (const client of await self.clients.matchAll({ type: 'window', includeUncontrolled: true })) {
        await client.navigate(client.url).catch(() => undefined)
      }
    })(),
  )
})
