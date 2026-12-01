
/* DRAG SOCIAL SERVICE WORKER
   Version: 3
   Caching is disabled intentionally while the app is stabilized.
*/

const DRAG_SOCIAL_SW_VERSION = 'drag-social-v3';

self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      // Clear outdated caches from previous Drag Social versions.
      const keys = await caches.keys();
      await Promise.all(keys.map((key) => caches.delete(key)));

      // Take control of open tabs before retiring this worker.
      await self.clients.claim();

      // Retire this worker. The website will run without offline caching.
      await self.registration.unregister();
    })()
  );
});

// No fetch handler.
// Requests go directly to the website and Supabase.
