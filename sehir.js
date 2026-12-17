// Ana sayfa: ziyaretçinin şehrine göre ENG'nin arkasında tarihi yapı silueti
(function () {
    const kutu = document.querySelector('.hero-top');
    if (!kutu) return;

    // plaka → çizim
    const SEHIR = {
        '01': ['adana', 'Adana', 'Sabancı Merkez Camii ve Taşköprü'],
        '02': ['adiyaman', 'Adıyaman', 'Nemrut Dağı'],
        '03': ['afyonkarahisar', 'Afyonkarahisar', 'Afyon Kalesi'],
        '04': ['agri', 'Ağrı', 'İshak Paşa Sarayı ve Ağrı Dağı'],
        '05': ['amasya', 'Amasya', 'Kral Kaya Mezarları'],
        '06': ['ankara', 'Ankara', 'Anıtkabir'],
        '07': ['antalya', 'Antalya', 'Hadrian Kapısı ve Yivli Minare'],
        '08': ['artvin', 'Artvin', 'Şavşat Karagöl'],
        '09': ['aydin', 'Aydın', 'Priene Athena Tapınağı'],
        '10': ['balikesir', 'Balıkesir', 'Saat Kulesi'],
        '11': ['bilecik', 'Bilecik', 'Ertuğrul Gazi Türbesi'],
        '12': ['bingol', 'Bingöl', 'Yüzen Adalar'],
        '13': ['bitlis', 'Bitlis', 'Ahlat Ulu Kümbet'],
        '14': ['bolu', 'Bolu', 'Abant Gölü'],
        '15': ['burdur', 'Burdur', 'Sagalassos Antoninler Çeşmesi'],
        '16': ['bursa', 'Bursa', 'Ulu Cami ve Uludağ'],
        '17': ['canakkale', 'Çanakkale', 'Şehitler Abidesi'],
        '18': ['cankiri', 'Çankırı', 'Çankırı Kalesi'],
        '19': ['corum', 'Çorum', 'Hattuşa Aslanlı Kapı'],
        '20': ['denizli', 'Denizli', 'Pamukkale ve Hierapolis'],
        '21': ['diyarbakir', 'Diyarbakır', 'On Gözlü Köprü ve Surlar'],
        '22': ['edirne', 'Edirne', 'Selimiye Camii'],
        '23': ['elazig', 'Elazığ', 'Harput Kalesi'],
        '24': ['erzincan', 'Erzincan', 'Girlevik Şelalesi'],
        '25': ['erzurum', 'Erzurum', 'Çifte Minareli Medrese'],
        '26': ['eskisehir', 'Eskişehir', 'Odunpazarı Evleri'],
        '27': ['gaziantep', 'Gaziantep', 'Gaziantep Kalesi'],
        '28': ['giresun', 'Giresun', 'Giresun Adası ve Kalesi'],
        '29': ['gumushane', 'Gümüşhane', 'Santa Harabeleri'],
        '30': ['hakkari', 'Hakkâri', 'Cilo Dağları ve Meydan Medresesi'],
        '31': ['hatay', 'Hatay', 'St. Pierre Kilisesi'],
        '32': ['isparta', 'Isparta', 'Lavanta Bahçeleri ve Eğirdir Gölü'],
        '33': ['mersin', 'Mersin', 'Kızkalesi'],
        '34': ['istanbul', 'İstanbul', 'Ayasofya'],
        '35': ['izmir', 'İzmir', 'Saat Kulesi'],
        '36': ['kars', 'Kars', 'Ani Harabeleri'],
        '37': ['kastamonu', 'Kastamonu', 'Kastamonu Kalesi ve Saat Kulesi'],
        '38': ['kayseri', 'Kayseri', 'Erciyes ve Kayseri Kalesi'],
        '39': ['kirklareli', 'Kırklareli', 'Dupnisa Mağarası'],
        '40': ['kirsehir', 'Kırşehir', 'Cacabey Medresesi'],
        '41': ['kocaeli', 'Kocaeli', 'İzmit Saat Kulesi'],
        '42': ['konya', 'Konya', 'Mevlana Türbesi'],
        '43': ['kutahya', 'Kütahya', 'Kütahya Kalesi ve Çini Vazo'],
        '44': ['malatya', 'Malatya', 'Battalgazi Ulu Camii ve Kayısı Bahçeleri'],
        '45': ['manisa', 'Manisa', 'Muradiye Camii ve Spil Dağı'],
        '46': ['kahramanmaras', 'Kahramanmaraş', 'Maraş Kalesi'],
        '47': ['mardin', 'Mardin', 'Taş Evler ve Kasımiye Medresesi'],
        '48': ['mugla', 'Muğla', 'Bodrum Kalesi ve Yel Değirmenleri'],
        '49': ['mus', 'Muş', 'Muş Ovası ve Muş Lalesi'],
        '50': ['nevsehir', 'Nevşehir', 'Kapadokya'],
        '51': ['nigde', 'Niğde', 'Aladağlar ve Saat Kulesi'],
        '52': ['ordu', 'Ordu', 'Boztepe Teleferik'],
        '53': ['rize', 'Rize', 'Zil Kale ve Çay Bahçeleri'],
        '54': ['sakarya', 'Sakarya', 'Justinianus Köprüsü'],
        '55': ['samsun', 'Samsun', 'Bandırma Vapuru'],
        '56': ['siirt', 'Siirt', 'Ulu Camii'],
        '57': ['sinop', 'Sinop', 'Sinop Kalesi ve İnceburun Feneri'],
        '58': ['sivas', 'Sivas', 'Gök Medrese'],
        '59': ['tekirdag', 'Tekirdağ', 'Rüstem Paşa Camii'],
        '60': ['tokat', 'Tokat', 'Saat Kulesi ve Tokat Kalesi'],
        '61': ['trabzon', 'Trabzon', 'Sümela Manastırı'],
        '62': ['tunceli', 'Tunceli', 'Pertek Kalesi ve Munzur Dağları'],
        '63': ['sanliurfa', 'Şanlıurfa', 'Göbeklitepe'],
        '64': ['usak', 'Uşak', 'Ulubey Kanyonu'],
        '65': ['van', 'Van', 'Akdamar Kilisesi ve Van Kedisi'],
        '66': ['yozgat', 'Yozgat', 'Saat Kulesi ve Çamlık'],
        '67': ['zonguldak', 'Zonguldak', 'Maden Kuyu Kulesi'],
        '68': ['aksaray', 'Aksaray', 'Ihlara Vadisi ve Hasan Dağı'],
        '69': ['bayburt', 'Bayburt', 'Bayburt Kalesi'],
        '70': ['karaman', 'Karaman', 'Karaman Kalesi'],
        '71': ['kirikkale', 'Kırıkkale', 'Çeşnigir Köprüsü'],
        '72': ['batman', 'Batman', 'Hasankeyf'],
        '73': ['sirnak', 'Şırnak', 'Cudi Dağı ve Kırmızı Medrese'],
        '74': ['bartin', 'Bartın', 'Amasra'],
        '75': ['ardahan', 'Ardahan', 'Çıldır Gölü'],
        '76': ['igdir', 'Iğdır', 'Ağrı Dağları'],
        '77': ['yalova', 'Yalova', 'Atatürk Köşkü'],
        '78': ['karabuk', 'Karabük', 'Safranbolu Konakları'],
        '79': ['kilis', 'Kilis', 'Tekke Camii ve Zeytinlikler'],
        '80': ['osmaniye', 'Osmaniye', 'Toprakkale'],
        '81': ['duzce', 'Düzce', 'Güzeldere Şelalesi']
    };
    const IL_AD = { '39': 'Kırklareli', '59': 'Tekirdağ' };
    const ADLAR = { adana: '01', adiyaman: '02', afyonkarahisar: '03', agri: '04', amasya: '05', ankara: '06', antalya: '07', artvin: '08', aydin: '09', balikesir: '10', bilecik: '11', bingol: '12', bitlis: '13', bolu: '14', burdur: '15', bursa: '16', canakkale: '17', cankiri: '18', corum: '19', denizli: '20', diyarbakir: '21', edirne: '22', elazig: '23', erzincan: '24', erzurum: '25', eskisehir: '26', gaziantep: '27', giresun: '28', gumushane: '29', hakkari: '30', hatay: '31', isparta: '32', mersin: '33', istanbul: '34', izmir: '35', kars: '36', kastamonu: '37', kayseri: '38', kirklareli: '39', kirsehir: '40', kocaeli: '41', konya: '42', kutahya: '43', malatya: '44', manisa: '45', kahramanmaras: '46', mardin: '47', mugla: '48', mus: '49', nevsehir: '50', nigde: '51', ordu: '52', rize: '53', sakarya: '54', samsun: '55', siirt: '56', sinop: '57', sivas: '58', tekirdag: '59', tokat: '60', trabzon: '61', tunceli: '62', sanliurfa: '63', usak: '64', van: '65', yozgat: '66', zonguldak: '67', aksaray: '68', bayburt: '69', karaman: '70', kirikkale: '71', batman: '72', sirnak: '73', bartin: '74', ardahan: '75', igdir: '76', yalova: '77', karabuk: '78', kilis: '79', osmaniye: '80', duzce: '81', urfa: '63', afyon: '03', maras: '46', antep: '27', icel: '33', izmit: '41', hakkari: '30', adapazari: '54', antakya: '31' };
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
    const ALT_LOGO = {
        '06': [['images/index-group.png', 'Index Group', 'is-index'], ['images/core.png', 'Core Ecosystem', 'is-core'], ['images/engcm-seal.png', 'ENGCM', 'is-engcm']],
        '09': [['images/idra.png', 'IDRA', 'is-idra']]
    };
    const sade = t => (t || '').toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/ı/g, 'i').replace(/[^a-z]/g, '');

    // Avrupa bayrağı (12 altın yıldız, lacivert zemin, 3:2) — dalgalı, küçük
    function avrupaBayragi() {
        const fh = 40, fw = 60, A = 3.2, ph = 0.6, px = 4, py = 6;
        const warp = (u, v) => [px + u, py + v + A * Math.sin(2 * Math.PI * u / fw * 1.1 + ph) * (u / fw)];
        const pd = pts => 'M' + pts.map(p => p.map(n => n.toFixed(2)).join(',')).join(' L') + ' Z';
        const body = [];
        for (let i = 0; i <= 24; i++) body.push(warp(fw * i / 24, 0));
        for (let i = 0; i <= 8; i++) body.push(warp(fw, fh * i / 8));
        for (let i = 24; i >= 0; i--) body.push(warp(fw * i / 24, fh));
        let yildiz = '';
        for (let k = 0; k < 12; k++) {
            const t = k / 12 * 2 * Math.PI, cu = fw / 2 + fh / 3 * Math.sin(t), cv = fh / 2 - fh / 3 * Math.cos(t), r = fh / 18;
            const p = [];
            for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.382 : r; p.push(warp(cu + rr * Math.cos(a), cv + rr * Math.sin(a))); }
            yildiz += `<path d="${pd(p)}" fill="#FFCC00"/>`;
        }
        return `<svg viewBox="0 0 70 100" aria-label="Avrupa bayrağı" role="img">
<line x1="${px}" y1="2" x2="${px}" y2="100" stroke="#A9CBFF" stroke-opacity=".7" stroke-width="1.6" stroke-linecap="round"/>
<circle cx="${px}" cy="3" r="2" fill="#A9CBFF" fill-opacity=".8"/>
<path d="${pd(body)}" fill="#003399"/>${yildiz}
<path d="${pd(body)}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width=".8"/></svg>`;
    }

    function temizle() {
        kutu.querySelectorAll('.hero-scene, .hero-place, .hero-sublogo, .hero-eu').forEach(el => {
            el.classList.remove('on');
            setTimeout(() => el.remove(), 900);
        });
    }

    let simdiki = null;   // 'kod|yaka'
    function goster(kod, yedekAd, yaka) {
        const anahtar = (kod || yedekAd || '') + '|' + (yaka || '');
        if (anahtar === simdiki) return;
        const ilk = simdiki === null;
        simdiki = anahtar;
        if (!ilk) temizle();
        const s = SEHIR[kod];
        const [dosya, ad, yer] = s || ['ankara', IL_AD[kod] || yedekAd || 'Türkiye', 'Anıtkabir'];
        const sahne = document.createElement('div');
        sahne.className = 'hero-scene';
        if (yaka) sahne.classList.add('yaka-' + yaka);
        const not = document.createElement('span');
        not.className = 'hero-place';
        not.textContent = `${ad}${yaka && BOGAZ[kod] ? ' (' + YAKA_AD[yaka] + ')' : ''} · ${yer}`;
        kutu.prepend(sahne);
        const lgs = ALT_LOGO[kod];
        if (lgs) {
            const sira = document.createElement('div');
            sira.className = 'hero-sublogo';
            lgs.forEach(([src, alt, cls]) => { const im = document.createElement('img'); im.src = src; im.alt = alt; im.className = cls; sira.appendChild(im); });
            kutu.querySelector('.hero-mark').after(sira);
            Promise.all([...sira.querySelectorAll("img")].map(im => im.complete ? 0 : new Promise(r => { im.onload = im.onerror = r; })))
                .then(() => requestAnimationFrame(() => sira.classList.add('on')));
        }
        kutu.appendChild(not);
        let ab = null;
        if (yaka === 'avrupa') {
            ab = document.createElement('div');
            ab.className = 'hero-eu';
            ab.title = 'Avrupa Yakası';
            ab.innerHTML = avrupaBayragi();
            kutu.appendChild(ab);
        }
        const ac = () => requestAnimationFrame(() => { sahne.classList.add('on'); not.classList.add('on'); if (ab) ab.classList.add('on'); });
        // SVG sayfaya gömülür ki yaka rengi çizgilere uygulanabilsin
        fetch(`images/sehir/${dosya}.svg`).then(r => r.text()).then(t => {
            sahne.innerHTML = t;
            const svg = sahne.querySelector('svg');
            if (svg) { svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', yer); }
            ac();
        }).catch(() => {
            sahne.innerHTML = `<img src="images/sehir/${dosya}.svg" alt="${yer}">`;
            sahne.querySelector('img').onload = ac;
        });
    }

    // Deneme için: ?sehir=34 ya da ?sehir=istanbul (&yaka=avrupa|anadolu)
    const prm = new URLSearchParams(location.search), q = prm.get('sehir');
    if (q) {
        const k = SEHIR[q] || AVRUPA_IL[q] ? q : ADLAR[sade(q)];
        const y = prm.get('yaka'), yaka = AVRUPA_IL[k] ? 'avrupa' : (y === 'avrupa' || y === 'anadolu' ? y : null);
        if (k) return goster(k, null, yaka);
    }

    // Konum: açılışta ve sekme açıkken 15 saniyede bir yenilenir; değişirse sahne yumuşakça değişir
    function konumAl() {
        if (document.hidden) return;
        const ctl = new AbortController();
        setTimeout(() => ctl.abort(), 3000);
        fetch('/api/konum', { signal: ctl.signal, cache: 'no-store' }).then(r => r.ok ? r.json() : null).then(k => {
            if (!k) return;
            if (k.ulke !== 'TR') { if (simdiki) { temizle(); simdiki = ''; } return; }   // yurt dışı: sahne yok
            const kod = SEHIR[k.bolge] || AVRUPA_IL[k.bolge] ? k.bolge : ADLAR[sade(k.sehir)];
            goster(kod, k.sehir, yakaBul(kod || k.bolge, k.enlem, k.boylam));
        }).catch(() => {});
    }
    konumAl();
    setInterval(konumAl, 15000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) konumAl(); });
})();
