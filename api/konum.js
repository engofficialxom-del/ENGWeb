// Ziyaretçinin yaklaşık konumu — Vercel'in IP başlıklarından (izin istemez, hiçbir yere kaydedilmez)
module.exports = (req, res) => {
    const h = n => { const v = req.headers[n] || ''; try { return decodeURIComponent(v); } catch (e) { return v; } };
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({
        ulke: h('x-vercel-ip-country'),            // TR
        bolge: h('x-vercel-ip-country-region'),     // ISO 3166-2 → Türkiye'de plaka kodu (06, 34...)
        sehir: h('x-vercel-ip-city'),
        enlem: parseFloat(h('x-vercel-ip-latitude')) || null,
        boylam: parseFloat(h('x-vercel-ip-longitude')) || null
    }));
};
