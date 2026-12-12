// Haber takibi: görüntülenme sayacı (cihaz başına 1) + "Yeni" rozeti
window.ENGTakip = (function () {
    const DB = 'https://news-16daa-default-rtdb.asia-southeast1.firebasedatabase.app';
    const K_GOR = 'eng-gorulen', K_SAY = 'eng-sayildi';
    const oku = k => { try { const v = JSON.parse(localStorage.getItem(k)); return Array.isArray(v) ? v : null; } catch (e) { return null; } };
    const yaz = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v.slice(-300))); } catch (e) {} };

    let gorulen = oku(K_GOR);          // null = ilk ziyaret
    let sayildi = oku(K_SAY) || [];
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
    async function say(id) {
        if (sayildi.includes(id)) return;
        sayildi.push(id); yaz(K_SAY, sayildi);
        const u = `${DB}/sayac/${encodeURIComponent(id)}.json`;
        try {
            let r = await fetch(u, { method: 'PUT', body: JSON.stringify({ '.sv': { increment: 1 } }) });
            if (!r.ok) {
                const cur = await (await fetch(u)).json();
                r = await fetch(u, { method: 'PUT', body: JSON.stringify((cur || 0) + 1) });
            }
            if (!r.ok) throw 0;
        } catch (e) { sayildi = sayildi.filter(x => x !== id); yaz(K_SAY, sayildi); }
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
