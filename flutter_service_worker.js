// Replaces the old Flutter offline service worker that earlier builds
// installed on her phone. When the browser picks up this version it:
//   1. activates immediately (no waiting for the app to be closed),
//   2. deletes every cache the old worker created,
//   3. unregisters itself, and
//   4. reloads open windows so they fetch the new app from the network.
// tool/deploy.sh copies this over the empty file Flutter generates.
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map((k) => caches.delete(k)));
    await self.registration.unregister();
    const clients = await self.clients.matchAll({ type: 'window' });
    for (const client of clients) {
      client.navigate(client.url);
    }
  })());
});
