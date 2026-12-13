// ENG bildirim servis çalışanı — site kapalıyken gelen bildirimleri gösterir
self.addEventListener('notificationclick', e => {
    const d = e.notification.data || {};
    const link = (d.FCM_MSG && d.FCM_MSG.data && d.FCM_MSG.data.link) || d.link || '/haberler.html';
    e.notification.close();
    e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(ws => {
        for (const w of ws) if (w.url.includes(self.location.origin) && 'focus' in w) { w.navigate(link); return w.focus(); }
        return clients.openWindow(link);
    }));
});
importScripts('fcm-config.js');
if (self.ENG_FCM.hazir) {
    importScripts(
        'https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js',
        'https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js'
    );
    firebase.initializeApp(self.ENG_FCM.config);
    firebase.messaging();   // console'dan gelen bildirimler otomatik gösterilir
}
