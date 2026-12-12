// Haber takibi: görüntülenme sayacı (cihaz başına 1) + "Yeni" rozeti
window.ENGTakip = (function () {
    const DB = 'https://news-16daa-default-rtdb.asia-southeast1.firebasedatabase.app';
    const K_GOR = 'eng-gorulen', K_SAY = 'eng-sayildi', K_CZ = 'eng-cihaz-bildirildi';
    const BOT = navigator.webdriver || /bot|crawl|spider|slurp|headless|lighthouse|preview|facebookexternal|whatsapp|telegram/i.test(navigator.userAgent);
    const oku = k => { try { const v = JSON.parse(localStorage.getItem(k)); return Array.isArray(v) ? v : null; } catch (e) { return null; } };
    const yaz = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v.slice(-300))); } catch (e) {} };

    let gorulen = oku(K_GOR);          // null = ilk ziyaret
    let sayildi = oku(K_SAY) || [];
    let czBildirildi = oku(K_CZ) || [];
    let aktif = [];

    const yeniMi = id => !!id && !!gorulen && !gorulen.includes(id);

    function nokta() {
        const a = document.querySelector('.nav-link[href="haberler.html"]');
        if (!a) return;
        const c = aktif.filter(yeniMi).length;
        let s = a.querySelector('.nav-new');
        if (!c) { if (s) s.remove(); return; }
        if (!s) { s = document.createElement('span'); s.className = 'nav-new'; a.appendChild(s); }
        s.textContent = c; s.title = c + ' yeni haber';
    }

    // Yayındaki haber id'leri — ilk ziyarette hepsi "görülmüş" sayılır (kimseye 10 tane YENİ yağmasın)
    function liste(ids) {
        aktif = (ids || []).filter(Boolean);
        if (!gorulen) { gorulen = aktif.slice(); yaz(K_GOR, gorulen); }
        nokta();
    }
    function okundu(ids) {
        if (!gorulen) return;
        let d = false;
        (ids || []).forEach(id => { if (id && !gorulen.includes(id)) { gorulen.push(id); d = true; } });
        if (d) { yaz(K_GOR, gorulen); nokta(); }
    }
    // Cihaz adı: Android'de model kodu (Chrome verir), diğerlerinde sistem adı + tarayıcı
    async function cihazAdi() {
        const ua = navigator.userAgent; let ad = '';
        try {
            const d = navigator.userAgentData;
            if (d && d.getHighEntropyValues) {
                const h = await d.getHighEntropyValues(['model', 'platform', 'platformVersion']);
                if (h.model) ad = (/^SM-/.test(h.model) ? 'Samsung ' : '') + h.model;
                else if (h.platform === 'Windows') ad = parseInt(h.platformVersion) >= 13 ? 'Windows 11 PC' : 'Windows 10 PC';
                else if (h.platform === 'macOS') ad = 'Mac';
                else if (h.platform === 'Chrome OS') ad = 'Chromebook';
            }
        } catch (e) {}
        if (!ad) {
            const m = ua.match(/Android [\d.]+; ([^;)]+)/);
            if (/iPhone/.test(ua)) ad = 'iPhone';
            else if (/iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) ad = 'iPad';
            else if (/Android/.test(ua)) {
                const md = m ? m[1].replace(/\s*Build\/.*$/, '').trim() : '';
                ad = md && md !== 'K' ? (/^SM-/.test(md) ? 'Samsung ' : '') + md : 'Android cihaz';
            }
            else if (/Mac/.test(ua)) ad = 'Mac';
            else if (/Windows/.test(ua)) ad = 'Windows PC';
            else if (/CrOS/.test(ua)) ad = 'Chromebook';
            else if (/Linux/.test(ua)) ad = 'Linux PC';
            else ad = 'Bilinmeyen cihaz';
        }
        const br = /Edg/.test(ua) ? 'Edge' : /OPR\//.test(ua) ? 'Opera' : /SamsungBrowser/.test(ua) ? 'Samsung Internet'
            : /Firefox|FxiOS/.test(ua) ? 'Firefox' : /Chrome|CriOS/.test(ua) ? 'Chrome' : /Safari/.test(ua) ? 'Safari' : '';
        return (ad + (br ? ' · ' + br : '')).replace(/[.$#\[\]\/]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 60);
    }
    async function artir(u) {
        let r = await fetch(u, { method: 'PUT', body: JSON.stringify({ '.sv': { increment: 1 } }) });
        if (!r.ok) {
            const cur = await (await fetch(u)).json();
            r = await fetch(u, { method: 'PUT', body: JSON.stringify((cur || 0) + 1) });
        }
        if (!r.ok) throw 0;
    }
    // Cihaz adı sayaçtan bağımsız: daha önce sayılmış ama cihazı bildirilmemiş ziyaretçiler de eklenir
    async function cihazBildir(id) {
        if (czBildirildi.includes(id)) return;
        czBildirildi.push(id); yaz(K_CZ, czBildirildi);
        try { await artir(`${DB}/cihaz/${encodeURIComponent(id)}/${encodeURIComponent(await cihazAdi())}.json`); }
        catch (e) { czBildirildi = czBildirildi.filter(x => x !== id); yaz(K_CZ, czBildirildi); }
    }
    async function say(id) {
        if (BOT) return;
        cihazBildir(id);
        if (sayildi.includes(id)) return;
        sayildi.push(id); yaz(K_SAY, sayildi);
        try { await artir(`${DB}/sayac/${encodeURIComponent(id)}.json`); }
        catch (e) { sayildi = sayildi.filter(x => x !== id); yaz(K_SAY, sayildi); }
    }
    function gor(id) { if (!id) return; okundu([id]); return say(id); }
    async function kac(id) {
        try { const r = await fetch(`${DB}/sayac/${encodeURIComponent(id)}.json`); return (await r.json()) || 0; }
        catch (e) { return null; }
    }

    // Diğer sayfalarda menü noktası için hafif liste
    fetch(`${DB}/ayarlar/yayindakiler.json`).then(r => r.ok ? r.json() : null)
        .then(ids => { if (Array.isArray(ids) && !aktif.length) liste(ids); }).catch(() => {});

    return { gor, okundu, yeniMi, liste, kac };
})();
