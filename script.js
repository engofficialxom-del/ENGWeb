// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                mobileMenuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        const isClickInsideNav = event.target.closest('.nav');
        if (!isClickInsideNav && navMenu.classList.contains('active')) {
            mobileMenuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
});

// Smooth scroll with offset for fixed header
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Scroll-spy: bulunulan bölümü işaretle, alt çizgiyi kaydır
document.addEventListener('DOMContentLoaded', function () {
    const menu = document.querySelector('.nav-menu');
    if (!menu) return;
    const links = Array.from(menu.querySelectorAll('.nav-link'));
    const indicator = document.createElement('span');
    indicator.className = 'nav-indicator';
    menu.appendChild(indicator);

    const sections = links.map(link => {
        const href = link.getAttribute('href');
        if (!href.includes('#') && href !== 'index.html') return { link, el: null };
        const id = href.includes('#') ? href.split('#')[1] : 'home';
        return { link, el: document.getElementById(id) };
    }).filter(s => s.el);

    function setActive(link) {
        links.forEach(l => l.classList.toggle('active', l === link));
        if (!link) { indicator.style.opacity = 0; return; }
        indicator.style.opacity = 1;
        indicator.style.width = link.offsetWidth + 'px';
        indicator.style.transform = `translateX(${link.offsetLeft}px)`;
    }

    function update() {
        if (!sections.length) { setActive(menu.querySelector('.nav-link.active')); return; }
        const line = window.scrollY + window.innerHeight * 0.35;
        let current = sections[0];
        sections.forEach(s => { if (s.el.offsetTop <= line) current = s; });
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
            current = sections[sections.length - 1];
        }
        setActive(current.link);
    }

    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) { requestAnimationFrame(() => { update(); ticking = false; }); ticking = true; }
    }, { passive: true });
    window.addEventListener('resize', update);
    document.fonts && document.fonts.ready.then(update);
    update();
});
