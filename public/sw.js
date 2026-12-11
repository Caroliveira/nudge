/*
 * Retires the web version's service worker, which kept serving the old app from its cache. Browsers that
 * have it fetch this file in its place: it deletes the caches, unregisters itself and reloads the open
 * pages, so they get the current site. The saved cards live in localStorage and are not touched.
 *
 * Keep this file for as long as someone may still open the old version. The site never registers it.
 */
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      await Promise.all(names.map((name) => caches.delete(name)));
      await self.registration.unregister();

      const pages = await self.clients.matchAll({ type: 'window' });
      await Promise.all(
        pages
          // Reloading would interrupt the hand-off of the cards to the app; that page works as it is.
          .filter((page) => new URL(page.url).pathname !== '/migrar')
          .map((page) => page.navigate(page.url).catch(() => undefined)),
      );
    })(),
  );
});
