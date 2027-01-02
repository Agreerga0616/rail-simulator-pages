// One-time migration for browsers that still have an older Godot PWA worker.
// The current Web export does not register a service worker.
self.addEventListener("install", (event) => {
	event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", (event) => {
	event.waitUntil((async () => {
		const keys = await caches.keys();
		await Promise.all(keys
			.filter((key) => key.startsWith("Railroad Simulat-sw-cache-"))
			.map((key) => caches.delete(key)));
		await self.clients.claim();
		const clients = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
		await self.registration.unregister();
		await Promise.all(clients.map((client) => client.navigate(client.url)));
	})());
});
