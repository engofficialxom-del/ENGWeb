// "Bildirimleri aç" butonu — Firebase Cloud Messaging (Console'dan gönderilen bildirimler)
(function () {
    const C = window.ENG_FCM;
    const yerler = document.querySelectorAll('[data-bildirim]');
    if (!C || !C.hazir || !yerler.length) return;

    const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
    const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
    const destek = 'serviceWorker' in navigator && 'Notification' in window && 'PushManager' in window;

    function ciz(durum) {
        const html = {
            ac: '<button type="button" class="bildirim-btn">🔔 Bildirimleri aç</button>',
            bekle: '<span class="bildirim-btn is-off">🔔 Açılıyor...</span>',
            acik: '<span class="bildirim-btn is-on">🔔 Bildirimler açık</span>',
            engel: '<span class="bildirim-btn is-off" title="Tarayıcı ayarlarından bu siteye bildirim izni verebilirsin">🔕 Bildirimler engellendi</span>',
            ios: '<span class="bildirim-btn is-off" title="Safari’de Paylaş → Ana Ekrana Ekle, sonra uygulamadan aç">📲 Bildirim için ana ekrana ekle</span>',
            hata: '<button type="button" class="bildirim-btn">🔔 Tekrar dene</button>'
        }[durum];
        yerler.forEach(y => {
            y.innerHTML = html;
            const b = y.querySelector('button');
            if (b) b.onclick = ac;
        });
    }

    let sdk;
    function yukle(src) {
        return new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
    }
    async function messaging() {
        if (!sdk) sdk = (async () => {
            await yukle('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
            await yukle('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
            if (!firebase.apps.length) firebase.initializeApp(C.config);
            const m = firebase.messaging();
            const reg = await navigator.serviceWorker.register('/firebase-messaging-sw.js');
            // Site açıkken gelen bildirim de görünsün
            m.onMessage(p => {
                const n = p.notification || {};
                reg.showNotification(n.title || 'ENG', { body: n.body || '', icon: n.image || '/images/app-192.png', data: { link: (p.data && p.data.link) || '/haberler.html' } });
            });
            return { m, reg };
        })();
        return sdk;
    }
    async function token() {
        const { m, reg } = await messaging();
        return m.getToken({ vapidKey: C.vapidKey, serviceWorkerRegistration: reg });
    }
    async function ac() {
        ciz('bekle');
        try {
            const izin = await Notification.requestPermission();
            if (izin !== 'granted') return ciz(izin === 'denied' ? 'engel' : 'ac');
            await token();
            ciz('acik');
        } catch (e) { console.warn('Bildirim:', e); ciz('hata'); }
    }

    if (!destek) return ios && !standalone ? ciz('ios') : null;
    if (Notification.permission === 'denied') return ciz('engel');
    if (Notification.permission === 'granted') {
        ciz('acik');
        token().catch(() => ciz('hata'));   // jetonu tazele
        return;
    }
    ciz('ac');

    // İzni cihaz kendisi sorsun: ilk dokunuşta bir kez (tarayıcılar dokunmadan sormaya izin vermiyor)
    const K = 'eng-bildirim-soruldu';
    let soruldu = false; try { soruldu = !!localStorage.getItem(K); } catch (e) {}
    if (!soruldu) {
        const ilk = () => {
            ['pointerdown', 'keydown'].forEach(t => removeEventListener(t, ilk, true));
            try { localStorage.setItem(K, '1'); } catch (e) {}
            if (Notification.permission === 'default') ac();
        };
        ['pointerdown', 'keydown'].forEach(t => addEventListener(t, ilk, true));
    }
})();
