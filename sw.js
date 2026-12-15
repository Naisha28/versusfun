/* Minimal service worker: makes the app installable. Network-first, no offline caching (online rooms need the network anyway). */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
