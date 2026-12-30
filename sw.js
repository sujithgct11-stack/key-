// Service worker: required by Android Chrome to show notifications with buttons.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const action = e.action || 'open';
  e.waitUntil((async () => {
    const list = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    if (list.length) {
      await list[0].focus();
      list[0].postMessage({ action });
    } else {
      await self.clients.openWindow('./index.html');
    }
  })());
});
