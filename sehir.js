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
    const ADLAR = { ankara: '06', istanbul: '34', izmir: '35', bursa: '16', antalya: '07', konya: '42', nevsehir: '50',
        canakkale: '17', edirne: '22', sanliurfa: '63', urfa: '63', erzurum: '25', trabzon: '61', kayseri: '38', aydin: '09' };
    // ENG logosunun altında birlik logosu
    const ALT_LOGO = { '06': ['images/core.png', 'Core Ecosystem', 'is-core'], '09': ['images/idra.png', 'IDRA', 'is-idra'] };
    const sade = t => (t || '').toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/ı/g, 'i').replace(/[^a-z]/g, '');

    function goster(kod, yedekAd) {
        const s = SEHIR[kod];
        const [dosya, ad, yer] = s || ['ankara', yedekAd || 'Türkiye', 'Anıtkabir'];
        const sahne = document.createElement('div');
        sahne.className = 'hero-scene';
        sahne.innerHTML = `<img src="images/sehir/${dosya}.svg" alt="${yer}">`;
        const not = document.createElement('span');
        not.className = 'hero-place';
        not.textContent = `${ad} · ${yer}`;
        kutu.prepend(sahne);
        const lg = ALT_LOGO[kod];
        if (lg) {
            const im = document.createElement('img');
            im.src = lg[0]; im.alt = lg[1]; im.className = 'hero-sublogo ' + lg[2];
            kutu.querySelector('.hero-mark').after(im);
            im.onload = () => requestAnimationFrame(() => im.classList.add('on'));
        }
        kutu.appendChild(not);
        sahne.querySelector('img').onload = () => requestAnimationFrame(() => { sahne.classList.add('on'); not.classList.add('on'); });
    }

    // Deneme için: ?sehir=34 ya da ?sehir=istanbul
    const q = new URLSearchParams(location.search).get('sehir');
    if (q) { const k = SEHIR[q] ? q : ADLAR[sade(q)]; if (k) return goster(k); }

    const ctl = new AbortController();
    setTimeout(() => ctl.abort(), 3000);
    fetch('/api/konum', { signal: ctl.signal }).then(r => r.ok ? r.json() : null).then(k => {
        if (!k || k.ulke !== 'TR') return;                      // yurt dışı: sahne yok
        const kod = SEHIR[k.bolge] ? k.bolge : ADLAR[sade(k.sehir)];
        goster(kod, k.sehir);
    }).catch(() => {});
})();
