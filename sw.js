// shows Mooneh's notifications, even when the app is closed
self.addEventListener("push", e => {
  const m = e.data.json();
  e.waitUntil(self.registration.showNotification(m.title, {body:m.body, icon:"icon.png"}));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(clients.openWindow("./"));
});
