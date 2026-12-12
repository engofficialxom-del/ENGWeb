// Haberler sayfaları için Firebase okuma (site)
const HV_DB = 'https://news-16daa-default-rtdb.asia-southeast1.firebasedatabase.app';

async function hvGet(path) {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 6000);
    try {
        const r = await fetch(`${HV_DB}/${path}.json`, { signal: ctrl.signal });
        if (!r.ok) throw new Error(r.status);
        return await r.json();
    } finally { clearTimeout(t); }
}
async function hvHaberler() {
    const data = await hvGet('haberler');
    if (!data || typeof data !== 'object') return [];
    return Object.entries(data).map(([id, n]) => ({ id, ...n }))
        .filter(n => n && n.yayinda !== false && n.baslik)
        .sort((a, b) => (a.sira ?? 0) - (b.sira ?? 0));
}
async function hvAyar() {
    try { return await hvGet('ayarlar/haberSayfasi'); } catch (e) { return null; }
}
