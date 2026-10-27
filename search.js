// Search Data
const searchData = [
    // Ana Sayfa
    { title: 'Ana Sayfa', category: 'Sayfa', description: 'Engineer Networking Generation ana sayfası', url: 'index.html', keywords: 'ana sayfa home eng' },
    
    // Hakkımızda
    { title: 'Hakkımızda', category: 'Sayfa', description: 'Kurumsal tarihçe ve yapılanma süreci', url: 'index.html#about', keywords: 'hakkımızda tarihçe geçmiş kuruluş' },
    { title: 'Enjo CODE', category: 'Hakkımızda', description: 'İlk girişim için belirlenen isim (2023)', url: 'index.html#about', keywords: 'enjo code başlangıç 2023' },
    { title: 'NetFork85 Markası', category: 'Hakkımızda', description: 'İş ortağı katılımıyla hedeflenen marka (10 Mart 2024)', url: 'index.html#about', keywords: 'netfork85 marka 2024 iş ortağı' },
    { title: 'ENG Kısaltması', category: 'Hakkımızda', description: 'Engineer Networking Generation kısaltması', url: 'index.html#about', keywords: 'eng kısaltma engineer networking generation' },
    { title: 'ENG Core Ecosystem', category: 'Birlik', description: 'Ana operasyonel yapı ve ekosistem birliği (20 Aralık 2025)', url: 'department.html?dept=core-ecosystem', keywords: 'core ecosystem 2025 markalaşma ana yapı organizasyon birlik' },
    { title: 'IDRA (Independent Divisions and Research Arms)', category: 'Birlik', description: 'Araştırma departmanlarını birleştiren bağımsız birimler kolları (10 Ekim 2026)', url: 'department.html?dept=idra', keywords: 'idra independent divisions research arms bağımsız birimler araştırma kolları 10 ekim 2026 birlik fizik kimya' },
    { title: 'Geliştirici', category: 'Hakkımızda', description: 'Selman Egemen ÖZTÜRK - Web sitesi geliştiricisi', url: 'index.html#about', keywords: 'geliştirici developer selman egemen öztürk' },
    
    // Departmanlar - ENG Core Ecosystem
    { title: 'ENG Core Software (Enjo CODE)', category: 'Departman', description: 'Yazılım geliştirme ve sistem mimarisi departmanı', url: 'department.html?dept=core-software', keywords: 'yazılım software enjo code geliştirme api mikroservis veritabanı' },
    { title: 'ENG Core Electronics', category: 'Departman', description: 'Elektronik sistemlerin tasarımı ve geliştirilmesi', url: 'department.html?dept=core-electronics', keywords: 'elektronik electronics devre analizi sensör ölçüm' },
    { title: 'ENG Core Automations', category: 'Departman', description: 'Endüstriyel otomasyon ve süreç kontrolü (Planlanıyor)', url: 'department.html?dept=core-automations', keywords: 'otomasyon automation plc scada iot endüstri akıllı sistem' },
    { title: 'ENG Core E-commerce System', category: 'Departman', description: 'Dijital ticaret platformları ve e-ticaret altyapı çözümleri (Planlanıyor)', url: 'department.html?dept=core-ecommerce', keywords: 'e-ticaret ecommerce dijital ticaret online satış ödeme platform envanter sipariş' },
    
    // Departmanlar - Bağımsız Birimler
    { title: 'ENG Institute of Physics and Chemistry', category: 'Departman', description: 'Temel bilimler araştırma enstitüsü (Planlanıyor)', url: 'department.html?dept=institute-physics', keywords: 'fizik physics chemistry kimya araştırma enstitü bilim malzeme enerji idra' },
    { title: 'ENG Teams Volker Groups', category: 'Departman', description: 'Grup bazlı iş birliği platformu (Geçici kapalı - 5 Eylül 2026)', url: 'department.html?dept=teams-volker', keywords: 'teams volker grup iş birliği kapalı 5 eylül 2026 yasa dışı adres sorgulama idra' },
    
    // Hizmetler - Yazılım Altyapıları
    { title: 'Yazılım Altyapıları', category: 'Sayfa', description: 'Güvenli ve ölçeklenebilir yazılım altyapılarımız', url: 'projects.html', keywords: 'yazılım altyapı hizmetler services infrastructure' },
    { title: 'NetFork85', category: 'Yazılım Altyapısı', description: 'Sunucu işlemleri ve üye kaydı altyapısı (İş birliği sona erdi)', url: 'projects.html', keywords: 'netfork85 sunucu üye kayıt altyapı sona erdi' },
    { title: 'XOM TLS', category: 'Yazılım Altyapısı', description: 'Geliştirme aşamasında olan sistem (Çıkış: 20 Mart 2027)', url: 'projects.html', keywords: 'xom tls güvenlik ticari operasyon 2027 çıkış tarihi engcm' },
    
    // Projeler
    { title: 'Projeler', category: 'Sayfa', description: 'ENG bünyesinde geliştirilen ve yürütülen projeler', url: 'projects.html', keywords: 'projeler projects geliştirme' },
    { title: 'Projelerimiz', category: 'Sayfa', description: 'RC Uçak ve Yazılım Altyapı projeleri', url: 'index.html#projects', keywords: 'projelerimiz projects rc uçak yazılım' },
    
    // RC Uçak Projesi
    { title: 'Lumini R-01', category: 'RC Uçak Projesi', description: 'Uzaktan kumandalı uçak projesi - Modern aviyonik sistemler (Geliştirme Aşamasında)', url: 'projects.html', keywords: 'lumini r-01 rc uçak uzaktan kumanda aviyonik geliştirme 5 nisan 2026' },
    { title: 'RC Uçak Projesi', category: 'Proje', description: 'Uzaktan kumandalı uçak tasarım ve geliştirme projesi', url: 'projects.html', keywords: 'rc uçak radio control uzaktan kumanda tasarım model aviyonik' },
    
    // İletişim
    { title: 'İletişim', category: 'Sayfa', description: 'Bize ulaşın - E-posta ve telefon iletişim bilgileri', url: 'index.html#contact', keywords: 'iletişim contact e-posta email telefon phone engofficial' },
    { title: 'Telefon', category: 'İletişim', description: 'Telefon: +90 530 652 79 62 (Türkiye)', url: 'index.html#contact', keywords: 'telefon phone iletişim türkiye 05306527962' },
    
    // Özel Konular
    { title: 'ENGCM', category: 'Yönetim', description: 'Engineer Networking Generation Core Management - Çekirdek Yönetmenlik', url: 'index.html#about', keywords: 'engcm yönetim management çekirdek core' },
    { title: 'Depilia Server', category: 'Partner', description: 'İş ortağı şirket', url: 'index.html', keywords: 'depilia server partner ortak şirket' },
    
    // Tarihler
    { title: 'Kuruluş Tarihi', category: 'Tarih', description: 'Yazılım ekosistemine ilgi 2023 yılında başladı', url: 'index.html#about', keywords: '2023 başlangıç kuruluş tarih' },
    { title: 'Marka Evrimi', category: 'Tarih', description: 'ENG Core Ecosystem olarak yeniden markalaşma (20 Aralık 2025)', url: 'index.html#about', keywords: '20 aralık 2025 marka evrim' },
    { title: 'Organizasyonel Yeniden Yapılanma', category: 'Tarih', description: 'Operasyonel birimler netleştirildi (8 Mart 2026)', url: 'index.html#about', keywords: '8 mart 2026 yapılanma organizasyon' },
    { title: 'IDRA Kuruluşu', category: 'Tarih', description: 'Araştırma departmanları birliği oluşturuldu (10 Ekim 2026)', url: 'index.html#about', keywords: '10 ekim 2026 idra araştırma birliği' }
];

// Search Functionality
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    const searchClear = document.getElementById('searchClear');
    const searchResults = document.getElementById('searchResults');
    let searchTimeout = null;
    let isMobile = window.innerWidth <= 768;
    
    // Update mobile check on resize
    window.addEventListener('resize', function() {
        isMobile = window.innerWidth <= 768;
    });
    
    if (!searchInput) return;
    
    // Input event
    searchInput.addEventListener('input', function() {
        const query = this.value.trim().toLowerCase();
        
        // Clear previous timeout
        if (searchTimeout) {
            clearTimeout(searchTimeout);
        }
        
        // Show/hide clear button
        searchClear.style.display = query ? 'flex' : 'none';
        
        if (query.length < 2) {
            searchResults.classList.remove('active');
            return;
        }
        
        // Search with scoring
        const results = searchData.map(item => {
            let score = 0;
            const titleLower = item.title.toLowerCase();
            const descLower = item.description.toLowerCase();
            const keywordsLower = item.keywords.toLowerCase();
            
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
        
        // Auto-hide on mobile after 3 seconds of results showing
        if (isMobile && results.length > 0) {
            searchTimeout = setTimeout(function() {
                searchResults.classList.remove('active');
            }, 3000);
        }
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
    return text.replace(regex, '<strong>$1</strong>');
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
