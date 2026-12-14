// Search Data
const searchData = [
    // Ana Sayfa
    { title: 'Ana Sayfa', category: 'Sayfa', description: 'Engineer Networking Generation ana sayfası', url: 'index.html', keywords: 'ana sayfa home eng' },
    
    // Hakkımızda
    { title: 'Hakkımızda', category: 'Sayfa', description: 'Kurumsal tarihçe ve yapılanma süreci', url: 'index.html#about', keywords: 'hakkımızda tarihçe geçmiş kuruluş' },
    { title: 'Enjo CODE', category: 'Hakkımızda', description: 'İlk girişim için belirlenen isim (2023)', url: 'index.html#about', keywords: 'enjo code başlangıç 2023' },
    { title: 'NetFork85 Markası', category: 'Hakkımızda', description: 'İş ortağı katılımıyla hedeflenen marka (10 Mart 2024)', url: 'index.html#about', keywords: 'netfork85 marka 2024 iş ortağı' },
    { title: 'ENG Kısaltması', category: 'Hakkımızda', description: 'Engineer Networking Generation kısaltması', url: 'index.html#about', keywords: 'eng kısaltma engineer networking generation' },
    { title: 'ENG Core Ecosystem', category: 'Hakkımızda', description: 'Yeniden markalaştırma (20 Aralık 2025)', url: 'department.html?dept=core-ecosystem', keywords: 'core ecosystem 2025 markalaşma ana yapı organizasyon' },
    
    { title: 'ENGCM Yönetmenlik', category: 'Sayfa', description: 'Çekirdek Yönetmen, yönetim şeması ve yönetmenlik kararları', url: 'engcm.html', keywords: 'engcm yönetmenlik yönetmen çekirdek ceo selman egemen öztürk genel müdür kararlar core management' },

    // Departmanlar - ENG Core Ecosystem
    { title: 'ENG Core Software (Enjo CODE)', category: 'Departman', description: 'Yazılım geliştirme ve sistem mimarisi departmanı', url: 'department.html?dept=core-software', keywords: 'yazılım software enjo code geliştirme backend frontend' },
    { title: 'ENG Core Electronics', category: 'Departman', description: 'Elektronik sistemlerin tasarımı ve geliştirilmesi', url: 'department.html?dept=core-electronics', keywords: 'elektronik electronics pcb devre gömülü sistem' },
    { title: 'ENG Core Automations', category: 'Departman', description: 'Endüstriyel otomasyon ve süreç kontrolü', url: 'department.html?dept=core-automations', keywords: 'otomasyon automation plc scada iot endüstri' },
    { title: 'ENG Core E-commerce System', category: 'Departman', description: 'Dijital ticaret platformları ve e-ticaret altyapı çözümleri', url: 'department.html?dept=core-ecommerce', keywords: 'e-ticaret ecommerce dijital ticaret online satış ödeme platform' },
    
    // Departmanlar - IDRA
    { title: 'IDRA', category: 'Departman Birliği', description: 'Independent Divisions and Research Arms - Ar-Ge birliği', url: 'department.html?dept=idra', keywords: 'idra ar-ge arge araştırma independent divisions research arms bağımsız birimler' },
    { title: 'ENG Institute of Physics and Chemistry', category: 'Departman', description: 'Temel bilimler araştırma enstitüsü', url: 'department.html?dept=institute-physics', keywords: 'fizik chemistry kimya araştırma enstitü bilim malzeme enerji' },
    { title: 'ENG Teams Volker Groups', category: 'Departman', description: 'Grup bazlı iş birliği platformu (Geçici kapalı)', url: 'department.html?dept=teams-volker', keywords: 'teams volker grup iş birliği kapalı 5 eylül 2026' },
    
    // Hizmetler - Yazılım Altyapıları
    { title: 'NetFork85', category: 'Yazılım Altyapısı', description: 'Sunucu işlemleri ve üye kaydı altyapısı (İş birliği sona erdi)', url: 'index.html#services', keywords: 'netfork85 sunucu üye kayıt altyapı sona erdi' },
    { title: 'XOM TLS', category: 'Yazılım Altyapısı', description: 'Geliştirme aşamasında olan sistem (Lansman: 20 Mart 2027)', url: 'index.html#services', keywords: 'xom tls güvenlik ticari operasyon 2027 lansman engcm' },
    
    { title: 'İletişim', category: 'Sayfa', description: 'E-posta ve telefon', url: 'index.html#contact', keywords: 'iletişim contact engcm e-posta mail telefon' },

    { title: 'Projelerimiz', category: 'Sayfa', description: 'RC Uçak Projesi ve yazılım altyapıları', url: 'projects.html', keywords: 'proje projeler yazılım altyapı' },
    { title: 'Lumini R-01', category: 'Proje', description: 'RC Uçak Projesi (Başlangıç: 5 Eylül 2026 · Tasarım bitişi: 2 Aralık 2026)', url: 'projects.html#lumini', keywords: 'rc uçak lumini r-01 aviyonik lora esp32 model uçak' },
    { title: 'Araştırma Kolları Birliği', category: 'Hakkımızda', description: 'IDRA yapılanması (10 Ekim 2026)', url: 'index.html#about', keywords: 'idra araştırma kolları birliği 2026' },

    { title: 'Haberler', category: 'Sayfa', description: 'ENG haberleri ve duyurular', url: 'haberler.html', keywords: 'haber haberler duyuru yenilikler' },

    // Özel Konular
    { title: 'ENGCM', category: 'Yönetim', description: 'Engineer Networking Generation Core Management - Çekirdek Yönetmenlik', url: 'index.html#about', keywords: 'engcm yönetim management çekirdek' },
    { title: 'Depilia Server', category: 'Partner', description: 'İş ortağı şirket', url: 'index.html', keywords: 'depilia server partner ortak şirket' }
];

// Search Functionality
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    const searchClear = document.getElementById('searchClear');
    const searchResults = document.getElementById('searchResults');
    
    if (!searchInput) return;
    
    // Input event
    searchInput.addEventListener('input', function() {
        const query = this.value.trim().toLocaleLowerCase('tr');
        
        // Show/hide clear button
        searchClear.style.display = query ? 'flex' : 'none';
        
        if (query.length < 2) {
            searchResults.classList.remove('active');
            return;
        }
        
        // Search with scoring
        const results = searchData.map(item => {
            let score = 0;
            const titleLower = item.title.toLocaleLowerCase('tr');
            const descLower = item.description.toLocaleLowerCase('tr');
            const keywordsLower = item.keywords.toLocaleLowerCase('tr');
            
            // Exact title match - highest priority
            if (titleLower === query) score += 100;
            else if (titleLower.startsWith(query)) score += 50;
            else if (titleLower.includes(query)) score += 30;
            
            // Keyword match
            const keywords = keywordsLower.split(' ');
            keywords.forEach(keyword => {
                if (keyword === query) score += 20;
                else if (keyword.includes(query)) score += 10;
            });
            
            // Description match
            if (descLower.includes(query)) score += 5;
            
            return { ...item, score };
        }).filter(item => item.score > 0)
          .sort((a, b) => b.score - a.score)
          .slice(0, 8); // Max 8 results
        
        // Display results
        displayResults(results, query);
    });
    
    // Clear button
    searchClear.addEventListener('click', function() {
        searchInput.value = '';
        searchClear.style.display = 'none';
        searchResults.classList.remove('active');
        searchInput.focus();
    });
    
    // Close results when clicking outside
    document.addEventListener('click', function(event) {
        if (!event.target.closest('.search-container')) {
            searchResults.classList.remove('active');
        }
    });
    
    // Close on Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            searchResults.classList.remove('active');
            searchInput.blur();
        }
    });
    
    // Focus on input
    searchInput.addEventListener('focus', function() {
        if (this.value.trim().length >= 2) {
            searchResults.classList.add('active');
        }
    });
});

function displayResults(results, query) {
    const searchResults = document.getElementById('searchResults');
    
    if (results.length === 0) {
        searchResults.innerHTML = '<div class="search-no-results">Sonuç bulunamadı</div>';
        searchResults.classList.add('active');
        return;
    }
    
    let html = '';
    results.forEach(result => {
        html += `
            <a href="${result.url}" class="search-result-item" onclick="closeSearch()">
                <div class="search-result-category">${result.category}</div>
                <div class="search-result-title">${highlightText(result.title, query)}</div>
                <div class="search-result-description">${highlightText(result.description, query)}</div>
            </a>
        `;
    });
    
    searchResults.innerHTML = html;
    searchResults.classList.add('active');
}

function highlightText(text, query) {
    if (!query) return text;
    const regex = new RegExp(`(${escapeRegex(query)})`, 'gi');
    return text.replace(regex, '<mark>$1</mark>');
}

function escapeRegex(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function closeSearch() {
    const searchResults = document.getElementById('searchResults');
    const searchInput = document.getElementById('searchInput');
    searchResults.classList.remove('active');
    searchInput.value = '';
    document.getElementById('searchClear').style.display = 'none';
}
