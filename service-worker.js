
/* DRAG SOCIAL
   Safe retirement worker.
   No offline caching. No Supabase request interception.
*/

const DRAG_SOCIAL_RETIREMENT = 'drag-social-retirement-v1';

self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    // Remove existing app caches from previous versions.
    const cacheNames = await caches.keys();
    await Promise.all(cacheNames.map(name => caches.delete(name)));

    // Take control, then unregister.
    await self.clients.claim();
    await self.registration.unregister();
  })());
});

// Intentionally no fetch event.
// No requests are cached or intercepted.
