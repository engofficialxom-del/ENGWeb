// Department Data
const departmentData = {
    'core-ecosystem': {
        title: 'ENG Core Ecosystem',
        logo: 'images/core.png',
        status: 'Ana Yapı',
        statusClass: 'status-main',
        function: 'Engineer Networking Generation organizasyonunun ana operasyonel yapısını oluşturan ekosistem birliğidir.',
        description: 'ENG Core Ecosystem, yazılım, elektronik, otomasyon ve e-ticaret alanlarında faaliyet gösteren tüm çekirdek departmanları bünyesinde barındıran ana organizasyonel yapıdır. 20 Aralık 2025 tarihinde marka kimliğinin daha kapsayıcı bir ifadeye kavuşması amacıyla oluşturulmuştur.',
        subdepartments: [
            {
                name: 'ENG Core Software (Enjo CODE)',
                logo: 'images/enjo-code.png',
                url: 'department.html?dept=core-software',
                description: 'Yazılım geliştirme ve sistem mimarisi'
            },
            {
                name: 'ENG Core Electronics',
                logo: 'images/eng-seffaf.png',
                url: 'department.html?dept=core-electronics',
                description: 'Elektronik sistem tasarımı ve geliştirme'
            },
            {
                name: 'ENG Core Automations',
                logo: 'images/eng-seffaf.png',
                url: 'department.html?dept=core-automations',
                description: 'Endüstriyel otomasyon ve kontrol sistemleri'
            },
            {
                name: 'ENG Core E-commerce System',
                logo: 'images/e-commerce.png',
                url: 'department.html?dept=core-ecommerce',
                description: 'Dijital ticaret platformları ve e-ticaret altyapı'
            }
        ]
    },
    'idra': {
        title: 'IDRA',
        logo: 'images/idra.png',
        status: 'Ar-Ge Birliği',
        statusClass: 'status-main',
        function: 'Independent Divisions and Research Arms (IDRA); ENGCM yönetmenliği tarafından desteklenen, bağımsız birimlerden ve araştırma kollarından oluşan Ar-Ge departman birliğidir.',
        subdepartments: [
            {
                name: 'ENG Institute of Physics and Chemistry',
                logo: 'images/eng-atom.png',
                url: 'department.html?dept=institute-physics',
                description: 'Temel bilimler araştırma enstitüsü'
            },
            {
                name: 'ENG Teams Volker Groups',
                logo: 'images/teams-volker.png',
                url: 'department.html?dept=teams-volker',
                description: 'Grup bazlı iş birliği platformu (Geçici kapalı)'
            }
        ]
    },
    'teams-volker': {
        title: 'ENG Teams Volker Groups',
        logo: 'images/teams-volker.png',
        status: 'Geçici Olarak Kapatıldı',
        statusClass: 'status-closed',
        function: 'Grup bazlı iş birliği faaliyetlerinin yürütüldüğü, ortak projelerin geliştirildiği ve stratejik fikir alışverişlerinde bulunulduğu çalışma platformudur.',
        closureReason: '5 Eylül 2026 tarihinde, sistemin kontrolden çıkması ve gerçekleştirilen yasa dışı adres sorgulama faaliyetleri nedeniyle, Engineer Networking Generation Çekirdek Yönetmenliği (ENGCM) kararıyla bu departmanın faaliyetleri geçici bir süreliğine durdurulmuştur.',
        futurePlan: 'Söz konusu birimin yeniden yapılandırılarak tekrar faaliyete geçirilmesi planlanmaktadır.'
    },
    'core-software': {
        title: 'ENG Core Software (Enjo CODE)',
        logo: 'images/enjo-code.png',
        status: 'Aktif',
        statusClass: 'status-active',
        function: 'Yazılım geliştirme, sistem mimarisi tasarımı ve yazılım altyapı hizmetlerinin sağlandığı ana birimdir.',
        description: 'ENG Core Software, organizasyonun yazılım geliştirme faaliyetlerini yürüten ana departmanıdır. Enjo CODE markası altında faaliyet göstermektedir.',
        activities: [
            'Yazılım geliştirme ve sistem mimarisi',
            'Backend ve frontend uygulama geliştirme',
            'API ve mikroservis mimarileri',
            'Veritabanı yönetimi ve optimizasyonu'
        ]
    },
    'core-electronics': {
        title: 'ENG Core Electronics',
        logo: 'images/eng-seffaf.png',
        status: 'Aktif',
        statusClass: 'status-active',
        function: 'Elektronik sistemlerin tasarımı, geliştirilmesi ve entegrasyonunun gerçekleştirildiği teknik birimdir.',
        description: 'Elektronik mühendislik alanında donanım tasarımı, devre analizi ve elektronik sistem entegrasyonu hizmetleri sunmaktadır.',
        activities: [
            'PCB tasarım ve üretim',
            'Elektronik devre analizi',
            'Gömülü sistem geliştirme',
            'Sensör ve ölçüm sistemleri'
        ]
    },
    'core-automations': {
        title: 'ENG Core Automations',
        logo: 'images/eng-seffaf.png',
        status: 'Planlanıyor',
        statusClass: 'status-planned',
        function: 'Endüstriyel otomasyon, süreç kontrolü ve akıllı sistem çözümlerinin geliştirilmesi planlanan birimdir.',
        description: 'Otomasyon teknolojileri, akıllı sistem entegrasyonu ve endüstriyel kontrol çözümlerinin geliştirilmesi için kurulması planlanan departmandır.',
        activities: [
            'PLC programlama ve otomasyon (Planlanan)',
            'SCADA sistemleri (Planlanan)',
            'IoT ve akıllı cihaz entegrasyonu (Planlanan)',
            'Endüstriyel kontrol sistemleri (Planlanan)'
        ]
    },
    'core-ecommerce': {
        title: 'ENG Core E-commerce System',
        logo: 'images/e-commerce.png',
        status: 'Planlanıyor',
        statusClass: 'status-planned',
        function: 'Dijital ticaret platformları, çevrimiçi satış sistemleri ve e-ticaret altyapı çözümlerinin geliştirilmesi planlanan birimdir.',
        description: 'Modern e-ticaret teknolojileri, ödeme sistemleri entegrasyonu ve dijital satış kanallarının yönetimi konusunda hizmet verecek departmandır.',
        activities: [
            'E-ticaret platform geliştirme (Planlanan)',
            'Ödeme sistemi entegrasyonları (Planlanan)',
            'Dijital pazarlama araçları (Planlanan)',
            'Envanter ve sipariş yönetim sistemleri (Planlanan)',
            'Müşteri deneyimi optimizasyonu (Planlanan)'
        ]
    },
    'institute-physics': {
        title: 'ENG Institute of Physics and Chemistry',
        logo: 'images/eng-atom.png',
        status: 'Planlanıyor',
        statusClass: 'status-planned',
        function: 'Temel bilimler alanında araştırma ve geliştirme faaliyetlerinin yürütülmesi planlanan akademik nitelikli birimdir.',
        description: 'Fizik ve kimya alanlarında temel ve uygulamalı araştırmalar yürütecek, bilimsel çalışmaların gerçekleştirileceği enstitü birimidir.',
        activities: [
            'Temel fizik ve kimya araştırmaları (Planlanan)',
            'Malzeme bilimi çalışmaları (Planlanan)',
            'Enerji sistemleri araştırmaları (Planlanan)',
            'Bilimsel yayın ve raporlama (Planlanan)'
        ]
    }
};

// Sıradaki departman (liste sonunda başa döner)
function nextBtn(deptId) {
    // Ana sayfadaki Organizasyonel Yapı sırası
    const ids = ['core-ecosystem', 'core-software', 'core-electronics', 'core-automations', 'core-ecommerce',
        'idra', 'institute-physics', 'teams-volker'].filter(id => departmentData[id]);
    const next = ids[(ids.indexOf(deptId) + 1) % ids.length];
    if (!next || next === deptId) return '';
    return `<a href="department.html?dept=${next}" class="btn btn-next">Devam et: ${departmentData[next].title} →</a>`;
}

// Load Department Content
function loadDepartment() {
    const urlParams = new URLSearchParams(window.location.search);
    const deptId = urlParams.get('dept');
    
    const contentDiv = document.getElementById('department-content');
    
    if (!deptId || !departmentData[deptId]) {
        contentDiv.innerHTML = `
            <section class="page-hero">
                <div class="container">
                    <h1 class="page-title">Departman Bulunamadı</h1>
                    <p class="page-subtitle">
                        <a href="index.html#about">Ana sayfaya dön</a>
                    </p>
                </div>
            </section>
        `;
        return;
    }
    
    const dept = departmentData[deptId];
    document.title = `${dept.title} - Engineer Networking Generation`;
    
    let html = `
        <section class="page-hero">
            <div class="container">
                <div class="dept-hero-header">
                    <div class="dept-hero-text">
                        <h1 class="page-title">${dept.title}</h1>
                        <span class="service-status ${dept.statusClass}">${dept.status}</span>
                    </div>
                    ${dept.logo ? `<img src="${dept.logo}" alt="${dept.title}" class="dept-hero-logo" onerror="this.src='images/eng-seffaf.png'">` : ''}
                </div>
            </div>
        </section>
        <hr class="dept-hero-rule">
        
        <section class="content-section">
            <div class="container">
                <div class="dept-detail">
                    <div class="dept-section">
                        <h2 class="dept-section-title">İşlevi:</h2>
                        <p class="dept-text">${dept.function}</p>
                    </div>
    `;
    
    if (dept.description) {
        html += `
                    <div class="dept-section">
                        <h2 class="dept-section-title">Açıklama:</h2>
                        <p class="dept-text">${dept.description}</p>
                    </div>
        `;
    }
    
    if (dept.activities) {
        html += `
                    <div class="dept-section">
                        <h2 class="dept-section-title">Faaliyet Alanları:</h2>
                        <ul class="dept-activities">
                            ${dept.activities.map(activity => `<li>${activity}</li>`).join('')}
                        </ul>
                    </div>
        `;
    }
    
    if (dept.subdepartments) {
        html += `
                    <div class="dept-section">
                        <h2 class="dept-section-title">Bağlı Departmanlar:</h2>
                        <div class="subdepartments-grid">
                            ${dept.subdepartments.map(sub => `
                                <a href="${sub.url}" class="subdept-card">
                                    <img src="${sub.logo}" alt="${sub.name}" class="subdept-logo">
                                    <div class="subdept-info">
                                        <h3 class="subdept-name">${sub.name}</h3>
                                        <p class="subdept-desc">${sub.description}</p>
                                    </div>
                                    <span class="subdept-arrow">→</span>
                                </a>
                            `).join('')}
                        </div>
                    </div>
        `;
    }
    
    if (dept.closureReason) {
        html += `
                    <div class="dept-section alert-section">
                        <h2 class="dept-section-title">Kapanış Gerekçesi:</h2>
                        <p class="dept-text">${dept.closureReason}</p>
                    </div>
        `;
    }
    
    if (dept.futurePlan) {
        html += `
                    <div class="dept-section">
                        <h2 class="dept-section-title">Gelecek Planlaması:</h2>
                        <p class="dept-text">${dept.futurePlan}</p>
                    </div>
        `;
    }
    
    html += `
                    <div class="dept-back">
                        <a href="index.html#about" class="btn btn-primary">← Ana Sayfaya Dön</a>
                        ${nextBtn(deptId)}
                    </div>
                </div>
            </div>
        </section>
    `;
    
    contentDiv.innerHTML = html;
}

// Load content when page loads
document.addEventListener('DOMContentLoaded', loadDepartment);
