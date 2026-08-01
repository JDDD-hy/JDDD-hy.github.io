function canonicalTarget(value) {
  const url = new URL(value);
  const match = url.pathname.match(
    /(?:^|\/)invite\/([A-Za-z0-9_-]{40,128})\/?$/i,
  );
  return match
    ? `/Youjian/invite/${match[1]}?cache-reset=2`
    : '/Youjian/?cache-reset=2';
}

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.map((key) => caches.delete(key)));
      const windows = await clients.matchAll({
        type: 'window',
        includeUncontrolled: true,
      });
      await self.registration.unregister();
      await Promise.all(
        windows.map((client) => client.navigate(canonicalTarget(client.url))),
      );
    })(),
  );
});
