/* Riceve le notifiche e aggiorna il numero sull'icona. Non conserva copie dell'app. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) { d = { title: 'Notifica', body: e.data ? e.data.text() : '' }; }
  const jobs = [self.registration.showNotification(d.title || 'Notifica', { body: d.body || '', tag: d.tag || undefined, data: { url: d.url || '/' }, icon: "/icon-192.png", badge: "/icon-192.png" })];
  if (typeof d.badge === 'number' && self.navigator && self.navigator.setAppBadge) jobs.push(d.badge > 0 ? self.navigator.setAppBadge(d.badge) : self.navigator.clearAppBadge());
  e.waitUntil(Promise.all(jobs).catch(() => {}));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || '/', self.location.origin).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((ws) => {
    for (const w of ws) { if ('focus' in w) { if (w.navigate) w.navigate(url).catch(() => {}); return w.focus(); } }
    return self.clients.openWindow(url);
  }));
});
