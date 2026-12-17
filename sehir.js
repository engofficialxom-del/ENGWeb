// Ana sayfa: ziyaretçinin şehrine göre ENG'nin arkasında tarihi yapı silueti
(function () {
    const kutu = document.querySelector('.hero-top');
    if (!kutu) return;

    // plaka → çizim
    const SEHIR = {
        '06': ['ankara', 'Ankara', 'Anıtkabir'],
        '34': ['istanbul', 'İstanbul', 'Ayasofya'],
        '35': ['izmir', 'İzmir', 'Saat Kulesi'],
        '16': ['bursa', 'Bursa', 'Ulu Cami ve Uludağ'],
        '07': ['antalya', 'Antalya', 'Hadrian Kapısı ve Yivli Minare'],
        '42': ['konya', 'Konya', 'Mevlana Türbesi'],
        '50': ['nevsehir', 'Nevşehir', 'Kapadokya'],
        '17': ['canakkale', 'Çanakkale', 'Şehitler Abidesi'],
        '22': ['edirne', 'Edirne', 'Selimiye Camii'],
        '63': ['sanliurfa', 'Şanlıurfa', 'Göbeklitepe'],
        '25': ['erzurum', 'Erzurum', 'Çifte Minareli Medrese'],
        '61': ['trabzon', 'Trabzon', 'Sümela Manastırı'],
        '38': ['kayseri', 'Kayseri', 'Erciyes ve Kayseri Kalesi'],
        '09': ['aydin', 'Aydın', 'Priene Athena Tapınağı']
    };
    const IL_AD = { '39': 'Kırklareli', '59': 'Tekirdağ' };
    const ADLAR = { ankara: '06', istanbul: '34', izmir: '35', bursa: '16', antalya: '07', konya: '42', nevsehir: '50',
        canakkale: '17', edirne: '22', sanliurfa: '63', urfa: '63', erzurum: '25', trabzon: '61', kayseri: '38', aydin: '09', kirklareli: '39', tekirdag: '59' };
    // Yaka: Avrupa (mavi) / Anadolu (kırmızı)
    const AVRUPA_IL = { '22': 1, '39': 1, '59': 1 };                       // Edirne, Kırklareli, Tekirdağ
    // Boğaz orta hatları [enlem, boylam] (kuzeyden güneye)
    const BOGAZ = {
        '34': [[41.24, 29.12], [41.17, 29.07], [41.12, 29.06], [41.08, 29.045], [41.04, 29.01], [41.01, 28.995], [40.97, 29.0], [40.80, 29.0]],
        '17': [[40.50, 26.80], [40.42, 26.70], [40.30, 26.60], [40.20, 26.42], [40.15, 26.395], [40.10, 26.33], [40.03, 26.20], [40.00, 26.15]]
    };
    function yakaBul(kod, enlem, boylam) {
        if (AVRUPA_IL[kod]) return 'avrupa';
        const hat = BOGAZ[kod];
        if (!hat || enlem == null || boylam == null) return null;
        if (enlem > hat[0][0]) enlem = hat[0][0];
        if (enlem < hat[hat.length - 1][0]) return kod === '17' ? 'anadolu' : (boylam < 29.0 ? 'avrupa' : 'anadolu');
        for (let i = 0; i < hat.length - 1; i++) {
            const [a1, b1] = hat[i], [a2, b2] = hat[i + 1];
            if (enlem <= a1 && enlem >= a2) {
                const hb = b1 + (b2 - b1) * (a1 - enlem) / (a1 - a2);   // o enlemde Boğaz'ın boylamı
                return boylam < hb ? 'avrupa' : 'anadolu';
            }
        }
        return null;
    }
    const YAKA_AD = { avrupa: 'Avrupa Yakası', anadolu: 'Anadolu Yakası' };

    // ENG logosunun altında birlik logosu
    const ALT_LOGO = { '06': ['images/core.png', 'Core Ecosystem', 'is-core'], '09': ['images/idra.png', 'IDRA', 'is-idra'] };
    const sade = t => (t || '').toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/ı/g, 'i').replace(/[^a-z]/g, '');

    function goster(kod, yedekAd, yaka) {
        const s = SEHIR[kod];
        const [dosya, ad, yer] = s || ['ankara', IL_AD[kod] || yedekAd || 'Türkiye', 'Anıtkabir'];
        const sahne = document.createElement('div');
        sahne.className = 'hero-scene';
        if (yaka) sahne.classList.add('yaka-' + yaka);
        const not = document.createElement('span');
        not.className = 'hero-place';
        not.textContent = `${ad}${yaka && BOGAZ[kod] ? ' (' + YAKA_AD[yaka] + ')' : ''} · ${yer}`;
        kutu.prepend(sahne);
        const lg = ALT_LOGO[kod];
        if (lg) {
            const im = document.createElement('img');
            im.src = lg[0]; im.alt = lg[1]; im.className = 'hero-sublogo ' + lg[2];
            kutu.querySelector('.hero-mark').after(im);
            im.onload = () => requestAnimationFrame(() => im.classList.add('on'));
        }
        kutu.appendChild(not);
        // SVG sayfaya gömülür ki yaka rengi çizgilere uygulanabilsin
        fetch(`images/sehir/${dosya}.svg`).then(r => r.text()).then(t => {
            sahne.innerHTML = t;
            const svg = sahne.querySelector('svg');
            if (svg) { svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', yer); }
            requestAnimationFrame(() => { sahne.classList.add('on'); not.classList.add('on'); });
        }).catch(() => {
            sahne.innerHTML = `<img src="images/sehir/${dosya}.svg" alt="${yer}">`;
            sahne.querySelector('img').onload = () => requestAnimationFrame(() => { sahne.classList.add('on'); not.classList.add('on'); });
        });
    }

    // Deneme için: ?sehir=34 ya da ?sehir=istanbul
    const prm = new URLSearchParams(location.search), q = prm.get('sehir');
    if (q) {
        const k = SEHIR[q] || AVRUPA_IL[q] ? q : ADLAR[sade(q)];
        const y = prm.get('yaka'), yaka = AVRUPA_IL[k] ? 'avrupa' : (y === 'avrupa' || y === 'anadolu' ? y : null);
        if (k) return goster(k, null, yaka);
    }

    const ctl = new AbortController();
    setTimeout(() => ctl.abort(), 3000);
    fetch('/api/konum', { signal: ctl.signal }).then(r => r.ok ? r.json() : null).then(k => {
        if (!k || k.ulke !== 'TR') return;                      // yurt dışı: sahne yok
        const kod = SEHIR[k.bolge] || AVRUPA_IL[k.bolge] ? k.bolge : ADLAR[sade(k.sehir)];
        const bolge = kod || k.bolge;
        goster(kod, k.sehir, yakaBul(bolge, k.enlem, k.boylam));
    }).catch(() => {});
})();
