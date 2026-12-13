// Firebase Cloud Messaging ayarları (site + service worker ortak)
// messagingSenderId, appId: Firebase Console → Proje ayarları → Genel → Web uygulaması
// vapidKey: Proje ayarları → Cloud Messaging → Web Push sertifikaları → Anahtar çifti
self.ENG_FCM = {
    config: {
        apiKey: 'AIzaSyCmCuOynBWun3JrQhmkhOzCCDHYoJeGg6c',
        authDomain: 'news-16daa.firebaseapp.com',
        databaseURL: 'https://news-16daa-default-rtdb.asia-southeast1.firebasedatabase.app',
        projectId: 'news-16daa',
        storageBucket: 'news-16daa.firebasestorage.app',
        messagingSenderId: '',
        appId: ''
    },
    vapidKey: ''
};
self.ENG_FCM.hazir = !!(self.ENG_FCM.config.messagingSenderId && self.ENG_FCM.config.appId && self.ENG_FCM.vapidKey);
