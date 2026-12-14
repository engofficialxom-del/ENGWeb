// Ortak header & footer — tek yerden yönetilir (A-2234)
(function () {
    const path = location.pathname;
    const onIndex = !/(department|projects|haberler|haber|engcm)(\.html)?$/.test(path);
    const onProjects = /projects\.html$/.test(path);
    const onNews = /haber(ler)?\.html$/.test(path);
    const p = onIndex ? '' : 'index.html';

    const header = `
    <header class="header">
        <div class="container">
            <nav class="nav">
                <a href="index.html" class="logo" aria-label="ENG Ana Sayfa">
                    <img src="images/eng-seffaf.png" alt="ENG" class="logo-eng">
                </a>
                <div class="search-container">
                    <div class="search-box">
                        <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.35-4.35"></path>
                        </svg>
                        <input type="text" class="search-input" id="searchInput" placeholder="Ara..." autocomplete="off">
                        <button class="search-clear" id="searchClear" style="display:none" aria-label="Temizle">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                        </button>
                    </div>
                    <div class="search-results" id="searchResults"></div>
                </div>
                <ul class="nav-menu">
                    <li><a href="index.html" class="nav-link${onIndex ? ' active' : ''}">Ana Sayfa</a></li>
                    <li><a href="${onProjects ? 'projects.html' : p + '#projects'}" class="nav-link${onProjects ? ' active' : ''}">Projeler</a></li>
                    <li><a href="haberler.html" class="nav-link${onNews ? ' active' : ''}">Haberler</a></li>
                    <li><a href="${p}#about" class="nav-link">Hakkımızda</a></li>
                    <li><a href="${p}#services" class="nav-link">Hizmetler</a></li>
                    <li><a href="${p}#contact" class="nav-link">İletişim</a></li>
                </ul>
                <button class="mobile-menu-toggle" aria-label="Menü"><span></span><span></span><span></span></button>
            </nav>
        </div>
    </header>`;

    const footer = `
    <footer class="footer">
        <div class="container">
            <a href="engcm.html" class="footer-cm" aria-label="ENGCM Yönetmenlik">
            <img src="images/engcm-seal.png" alt="ENGCM" class="footer-seal">
            <div class="footer-mark">ENGCM</div>
            </a>
            <div class="footer-standard">A-2234 Standards</div>
            <div class="footer-logos">
                <img src="images/depilia-server.png" alt="Depilia Server" class="partner-logo">
            </div>
            <div class="footer-copyright">©2026 Engineer Networking Generation -tüm haklar saklıdır-</div>
        </div>
    </footer>`;

    const h = document.getElementById('site-header');
    const f = document.getElementById('site-footer');
    if (h) h.outerHTML = header;
    if (f) f.outerHTML = footer;
})();
