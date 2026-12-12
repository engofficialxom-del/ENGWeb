// =========================================================
//  ENG Haberler sayfası çizici — site + Haber Stüdyo ortak
//  Bu dosya iki yerde birebir aynıdır: site/ ve ENG Studio/
// =========================================================
const HS_VARSAYILAN = {
    baslik: 'Haberler',
    altBaslik: 'Engineer Networking Generation\'dan son gelişmeler ve duyurular',
    duzen: 'manset',     // izgara | liste | manset
    sutun: 3,            // 2 | 3 | 4
    kart: 'ust',         // ust | arka | yazi
    filtre: true,        // etiket filtresi
    ozet: true           // kartlarda haber metni
};

const hsEsc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Haberin kendi sayfası var mı? (blok içerik ya da eski düz detay metni)
function hsHasDetail(n) {
    return !!((Array.isArray(n.icerik) && n.icerik.length) || (n.detay && String(n.detay).trim()));
}
function hsLink(n) {
    if (hsHasDetail(n)) return `haber.html?id=${encodeURIComponent(n.id)}`;
    return n.link || '';
}

/* ---------- Güvenli satır içi HTML ---------- */
const HS_RENKLER = { '#ffffff': 'c-beyaz', '#9a9a9a': 'c-gri', '#ff0808': 'c-kirmizi', '#f39a2b': 'c-turuncu', '#3fb950': 'c-yesil' };
const HS_RENK_SINIF = Object.values(HS_RENKLER);
function hsSafeHref(h) {
    h = String(h || '').trim();
    return /^(https?:|mailto:|tel:|#|\/|[\w.-]+\.html|[\w-]+(\?|#|$))/i.test(h) && !/^javascript:/i.test(h) ? h : '';
}
function hsSanitize(html, allowLi) {
    const doc = new DOMParser().parseFromString(`<div>${html || ''}</div>`, 'text/html');
    const out = node => {
        let s = '';
        node.childNodes.forEach(c => {
            if (c.nodeType === 3) { s += hsEsc(c.nodeValue); return; }
            if (c.nodeType !== 1) return;
            const tag = c.tagName, inner = out(c);
            if (tag === 'B' || tag === 'STRONG') s += `<b>${inner}</b>`;
            else if (tag === 'I' || tag === 'EM') s += `<i>${inner}</i>`;
            else if (tag === 'U') s += `<u>${inner}</u>`;
            else if (tag === 'S' || tag === 'STRIKE' || tag === 'DEL') s += `<s>${inner}</s>`;
            else if (tag === 'BR') s += '<br>';
            else if (tag === 'A') { const h = hsSafeHref(c.getAttribute('href')); s += h ? `<a href="${hsEsc(h)}">${inner}</a>` : inner; }
            else if (tag === 'FONT') { const k = HS_RENKLER[String(c.getAttribute('color') || '').toLowerCase()]; s += k ? `<span class="${k}">${inner}</span>` : inner; }
            else if (tag === 'SPAN') { const k = [...c.classList].find(x => HS_RENK_SINIF.includes(x)); s += k ? `<span class="${k}">${inner}</span>` : inner; }
            else if (tag === 'LI' && allowLi) s += `<li>${inner}</li>`;
            else if (tag === 'DIV' || tag === 'P' || tag === 'LI') s += (s && !/<br>$/.test(s) ? '<br>' : '') + inner;
            else s += inner;
        });
        return s;
    };
    return out(doc.body.firstChild).replace(/(<br>)+$/, '');
}

/* ---------- Detay blokları ---------- */
function hsBlockHtml(b) {
    if (!b || !b.t) return '';
    switch (b.t) {
        case 'p': return `<p>${hsSanitize(b.html)}</p>`;
        case 'h2': return `<h2 class="hd-h2">${hsSanitize(b.html)}</h2>`;
        case 'h3': return `<h3 class="hd-h3">${hsSanitize(b.html)}</h3>`;
        case 'quote': return `<blockquote class="hd-quote">${hsSanitize(b.html)}</blockquote>`;
        case 'kutu': return `<div class="hd-box">${hsSanitize(b.html)}</div>`;
        case 'ul': return `<ul class="hd-ul">${hsSanitize(b.html, true)}</ul>`;
        case 'hr': return '<hr class="hd-hr">';
        case 'img': return b.src ? `<figure class="hd-fig hd-fig-${hsEsc(b.boyut || 'tam')}"><img src="${hsEsc(b.src)}" alt="${hsEsc(b.cap || '')}" loading="lazy">${b.cap ? `<figcaption>${hsEsc(b.cap)}</figcaption>` : ''}</figure>` : '';
        case 'btn': { const h = hsSafeHref(b.href); return b.text ? `<p class="hd-btn-row"><a class="hd-btn solid" href="${hsEsc(h || '#')}">${hsEsc(b.text)}</a></p>` : ''; }
        default: return '';
    }
}
function hsBlocksHtml(n) {
    if (Array.isArray(n.icerik) && n.icerik.length) return n.icerik.map(hsBlockHtml).join('');
    return hsParagraphs(n.detay);
}

function hsCard(n, cfg, opts = {}) {
    const href = opts.noLinks ? '#' : (hsLink(n) || '#');
    const img = n.gorsel ? `<div class="hs-media"><img src="${hsEsc(n.gorsel)}" alt="" loading="lazy"></div>` : '';
    const more = hsLink(n) ? `<span class="hs-more">${hsHasDetail(n) ? 'Haberi oku' : 'Devamını oku'} <span>→</span></span>` : '';
    return `
        <a class="hs-card ${n.gorsel ? 'has-img' : ''}" href="${href}" data-etiket="${hsEsc(n.etiket || '')}" ${opts.noLinks ? 'onclick="return false"' : ''}>
            ${img}
            <div class="hs-body">
                <div class="hs-meta">
                    ${n.etiket ? `<span class="hs-tag">${hsEsc(n.etiket)}</span>` : ''}
                    ${n.tarih ? `<span class="hs-date">${hsEsc(n.tarih)}</span>` : ''}
                    ${opts.yeni && opts.yeni(n.id) ? '<span class="hs-yeni">Yeni</span>' : ''}
                </div>
                <h3 class="hs-title">${hsEsc(n.baslik)}</h3>
                ${cfg.ozet && n.metin ? `<p class="hs-text">${hsEsc(n.metin)}</p>` : ''}
                ${more}
            </div>
        </a>`;
}

// root: kapsayıcı · items: yayındaki haberler (sıralı, id'li) · ayar: Firebase'den gelen sayfa ayarları
function hsRenderPage(root, items, ayar, opts = {}) {
    const cfg = { ...HS_VARSAYILAN, ...(ayar || {}) };
    const etiketler = [...new Set(items.map(n => n.etiket).filter(Boolean))];
    const feature = cfg.duzen === 'manset' && items.length ? items[0] : null;
    const rest = feature ? items.slice(1) : items;

    root.innerHTML = `
        <div class="hs hs-${cfg.duzen} hs-col-${cfg.sutun} hs-kart-${cfg.kart} ${opts.mobile ? 'hs-mobile' : ''}">
            <header class="hs-head">
                <h1>${hsEsc(cfg.baslik)}</h1>
                <hr>
                ${cfg.altBaslik ? `<p>${hsEsc(cfg.altBaslik)}</p>` : ''}
            </header>
            ${cfg.filtre && etiketler.length > 1 ? `
                <div class="hs-chips">
                    <button class="on" data-f="">Tümü</button>
                    ${etiketler.map(e => `<button data-f="${hsEsc(e)}">${hsEsc(e)}</button>`).join('')}
                </div>` : ''}
            ${feature ? `<div class="hs-feature">${hsCard(feature, cfg, opts)}</div>` : ''}
            ${rest.length ? `<div class="hs-grid">${rest.map(n => hsCard(n, cfg, opts)).join('')}</div>` : ''}
            ${!items.length ? '<div class="hs-empty">Henüz yayınlanmış haber yok.</div>' : ''}
        </div>`;

    root.querySelectorAll('.hs-chips button').forEach(b => b.addEventListener('click', () => {
        root.querySelectorAll('.hs-chips button').forEach(x => x.classList.toggle('on', x === b));
        const f = b.dataset.f;
        root.querySelectorAll('.hs-card').forEach(c => { c.hidden = !!f && c.dataset.etiket !== f; });
        const feat = root.querySelector('.hs-feature');
        if (feat) feat.hidden = !!f && feat.querySelector('.hs-card').hidden;
    }));
}

// Detay metni: boş satırlar paragraf, tek satır sonu <br>
function hsParagraphs(text) {
    return String(text || '').trim().split(/\n\s*\n/).filter(Boolean)
        .map(p => `<p>${hsEsc(p).replace(/\n/g, '<br>')}</p>`).join('');
}

function hsRenderDetail(heroRoot, bodyRoot, n, opts = {}) {
    heroRoot.className = 'hd-hero' + (n.gorsel ? ' has-img' : '');
    heroRoot.innerHTML = `
        ${n.gorsel ? `<div class="hd-bg" style="background-image:url('${hsEsc(n.gorsel)}')"></div>` : ''}
        <div class="${opts.container || 'container'} hd-hero-in">
            <div class="hs-meta">
                ${n.etiket ? `<span class="hs-tag">${hsEsc(n.etiket)}</span>` : ''}
                ${n.tarih ? `<span class="hs-date" style="color:#cfcfcf">${hsEsc(n.tarih)}</span>` : ''}
            </div>
            <h1>${hsEsc(n.baslik)}</h1>
        </div>`;
    bodyRoot.innerHTML = `
        <div class="hd-body">
            ${n.metin ? `<p class="hd-lead">${hsEsc(n.metin)}</p>` : ''}
            ${hsBlocksHtml(n)}
            <div class="hd-actions">
                <a class="hd-btn" href="haberler.html">← Tüm haberler</a>
                ${n.link ? `<a class="hd-btn solid" href="${hsEsc(n.link)}">İlgili sayfa →</a>` : ''}
            </div>
        </div>`;
}
