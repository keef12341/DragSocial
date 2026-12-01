/* DRAG SOCIAL SERVICE WORKER
   Version: 4
   Kill-switch worker: caching is intentionally disabled.
   index.html no longer registers a worker and also unregisters any old one.
   This file stays on the server so browsers that still hold an old worker
   fetch this version, clear every cache, and then remove themselves.
*/

const DRAG_SOCIAL_SW_VERSION = 'drag-social-v4';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      try {
        const keys = await caches.keys();
        await Promise.all(keys.map((key) => caches.delete(key)));
      } catch (err) {
        // Cache cleanup is best effort; keep going so the worker still retires.
      }

      try {
        await self.clients.claim();
      } catch (err) {
        // Ignore: nothing else depends on claiming.
      }

      try {
        await self.registration.unregister();
      } catch (err) {
        // Ignore: the page-side cleanup in index.html also unregisters workers.
      }
    })()
  );
});

// No fetch handler: every request goes straight to the site and Supabase.
