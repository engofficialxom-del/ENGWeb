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

// Ensure page starts at the top
window.addEventListener('load', function() {
    setTimeout(function() {
        window.scrollTo(0, 0);
    }, 0);
});

// Prevent scroll restoration
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}

// Mobile touch interaction for department cards
document.addEventListener('DOMContentLoaded', function() {
    const deptCards = document.querySelectorAll('.dept-logo-item');
    
    if (deptCards.length > 0 && 'ontouchstart' in window) {
        let activeCard = null;
        
        deptCards.forEach(card => {
            card.addEventListener('touchstart', function(e) {
                // Remove active class from all cards
                deptCards.forEach(c => c.classList.remove('touch-active'));
                
                // Add active class to touched card
                this.classList.add('touch-active');
                activeCard = this;
            });
        });
        
        // Remove active class when touching outside
        document.addEventListener('touchstart', function(e) {
            if (!e.target.closest('.dept-logo-item')) {
                deptCards.forEach(c => c.classList.remove('touch-active'));
                activeCard = null;
            }
        });
    }
});
