// Yenilikler slaytı — veriler Firebase Realtime Database'den gelir.
// Veritabanında yayında haber yoksa (ya da ulaşılamazsa) sabit "yakında" duyurusu gösterilir.
(function () {
    const DB_URL = 'https://news-16daa-default-rtdb.asia-southeast1.firebasedatabase.app';
    const DURATION = 6000; // her haber 6 saniye

    const root = document.getElementById('news');
    if (!root) return;
    const track = root.querySelector('.news-track');
    const dotsBox = root.querySelector('.news-dots');
    const bar = root.querySelector('.news-progress span');
    const counter = root.querySelector('.news-count');

    const hasDetail = n => !!((Array.isArray(n.icerik) && n.icerik.length) || (n.detay && String(n.detay).trim()));
    let items = [];
    let dots = [];
    let index = 0;
    const T = window.ENGTakip;

    const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const slide = n => {
        const mode = n.gorsel ? (n.gorunum || 'duz') : 'duz';
        const img = esc(n.gorsel);
        return `
        <article class="news-slide ${mode}">
            ${mode === 'arka' ? `<div class="news-bg" style="background-image:url('${img}')"></div>` : ''}
            <div class="news-body">
                <div class="news-meta">
                    ${n.etiket ? `<span class="news-tag">${esc(n.etiket)}</span>` : ''}
                    ${T && T.yeniMi(n.id) ? '<span class="news-yeni">Yeni</span>' : ''}
                    ${n.tarih ? `<time>${esc(n.tarih)}</time>` : ''}
                </div>
                <h3 class="news-title">${esc(n.baslik)}</h3>
                <p class="news-text">${esc(n.metin)}</p>
                ${(hasDetail(n) || n.link) ? `<a class="news-more" href="${esc(hasDetail(n) ? 'haber.html?id=' + encodeURIComponent(n.id) : n.link)}">Devamını oku →</a>` : ''}
            </div>
            ${mode === 'yan' ? `<div class="news-side"><img src="${img}" alt=""></div>` : ''}
        </article>`;
    };

    function render(list) {
        items = list;
        root.style.display = items.length ? '' : 'none';
        root.classList.toggle('single', items.length === 1);
        bar.style.animation = 'none';
        if (!items.length) return;

        track.innerHTML = items.map(slide).join('') + (items.length > 1 ? slide(items[0]) : '');
        dotsBox.innerHTML = items.length > 1
            ? items.map((_, i) => `<button aria-label="Haber ${i + 1}"></button>`).join('') : '';
        dots = Array.from(dotsBox.children);
        dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
        go(0, false);
    }

    function go(i, animate = true) {
        if (!items.length) return;
        track.style.transition = animate ? '' : 'none';
        index = i;
        track.style.transform = `translateX(-${index * 100}%)`;
        const real = index % items.length;
        dots.forEach((d, k) => d.classList.toggle('active', k === real));
        if (T && items[real].id) T.gor(items[real].id);
        counter.textContent = `${String(real + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
        if (items.length > 1) {
            bar.style.animation = 'none';
            void bar.offsetWidth; // animasyonu sıfırla
            bar.style.animation = `newsProgress ${DURATION}ms linear forwards`;
        }
    }

    bar.addEventListener('animationend', () => { if (items.length > 1) go(index + 1); });
    track.addEventListener('transitionend', () => { if (index === items.length) go(0, false); });
    root.addEventListener('mouseenter', () => root.classList.add('paused'));
    root.addEventListener('mouseleave', () => root.classList.remove('paused'));

    // Firebase verisini siteye uygun listeye çevir
    function normalize(data) {
        if (!data || typeof data !== 'object') return [];
        return Object.entries(data).map(([id, n]) => ({ id, ...n }))
            .filter(n => n && n.yayinda !== false && n.baslik)
            .sort((a, b) => (a.sira ?? 0) - (b.sira ?? 0));
    }

    const fallback = () => [{ etiket: 'Duyuru', tarih: '', baslik: 'Yakında reklam hizmeti verilecek', metin: '', link: '' }];

    async function load() {
        try {
            const ctrl = new AbortController();
            const t = setTimeout(() => ctrl.abort(), 5000);
            const res = await fetch(`${DB_URL}/haberler.json`, { signal: ctrl.signal });
            clearTimeout(t);
            if (!res.ok) throw new Error(res.status);
            const list = normalize(await res.json());
            if (T) T.liste(list.map(n => n.id));
            render(list.length ? list : fallback());
            return true;
        } catch (e) {
            render(fallback());
            return false;
        }
    }

    // İlk yükleme + canlı güncelleme (programdan yayınlanan haber sayfa yenilenmeden gelir)
    load().then(ok => {
        if (!ok || !window.EventSource) return;
        const stream = new EventSource(`${DB_URL}/haberler.json`);
        let first = true;
        stream.addEventListener('put', () => { if (first) { first = false; return; } load(); });
        stream.addEventListener('patch', () => load());
        stream.addEventListener('cancel', () => stream.close());
    });
})();
