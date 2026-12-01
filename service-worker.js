
/*
 * DRAG SOCIAL SERVICE WORKER
 * No application caching.
 * Retires old workers and removes outdated caches.
 */

const DS_WORKER_VERSION = 'drag-social-retire-v3';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      // Remove caches left by previous versions.
      const cacheNames = await caches.keys();

      await Promise.all(
        cacheNames.map((name) => caches.delete(name))
      );

      // Take control of open tabs.
      await self.clients.claim();

      // This app is intentionally not using a service worker
      // until caching is reintroduced safely.
      await self.registration.unregister();
    })()
  );
});

// Intentionally no fetch handler.
// Browser requests go directly to GitHub Pages and Supabase.
