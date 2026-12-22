// No service worker is used by this app. This file exists so browsers that
// previously registered a service worker update to this version, which
// unregisters itself and clears any cached assets.
self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
	event.waitUntil(
		caches
			.keys()
			.then((keys) => Promise.all(keys.map((key) => caches.delete(key))))
			.then(() => self.registration.unregister())
			.then(() => self.clients.claim()),
	);
});
