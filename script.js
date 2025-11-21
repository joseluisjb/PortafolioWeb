// ===========================
// MENÚ HAMBURGUESA
// ===========================
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle menú hamburguesa
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Cerrar menú al hacer clic en un enlace
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Cerrar menú al hacer clic fuera
    document.addEventListener('click', function(event) {
        const isClickInsideNav = navMenu.contains(event.target);
        const isClickOnHamburger = hamburger.contains(event.target);

        if (!isClickInsideNav && !isClickOnHamburger && navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
});

// ===========================
// SCROLL SUAVE Y ACTIVOS
// ===========================
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    // Actualizar enlace activo al hacer scroll
    window.addEventListener('scroll', function() {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });

    // Scroll suave al hacer clic en enlaces
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// ===========================
// ANIMACIONES AL SCROLL
// ===========================
document.addEventListener('DOMContentLoaded', function() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observar elementos
    const elementsToAnimate = document.querySelectorAll(
        '.about-content, .skills-column, .education-item, .contact-method'
    );

    elementsToAnimate.forEach(element => {
        element.style.opacity = '0';
        observer.observe(element);
    });
});

// ===========================
// EFECTOS DE HOVER EN TARJETAS
// ===========================
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.skills-column, .education-item, .contact-method');

    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});

// ===========================
// CONTADOR DE SCROLL PARA NAVBAR
// ===========================
document.addEventListener('DOMContentLoaded', function() {
    const navbar = document.querySelector('.navbar');
    let lastScrollTop = 0;

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop > 100) {
            navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
        }

        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    });
});

// ===========================
// VALIDACIÓN DE ENLACES DE CONTACTO
// ===========================
document.addEventListener('DOMContentLoaded', function() {
    const contactLinks = document.querySelectorAll('a[href^="tel:"], a[href^="mailto:"]');

    contactLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Los navegadores manejan automáticamente tel: y mailto:
            // Este evento es solo para logging o análisis futuro
            console.log('Contacto iniciado:', this.href);
        });
    });
});

// ===========================
// MEJORA DE ACCESIBILIDAD
// ===========================
document.addEventListener('DOMContentLoaded', function() {
    // Agregar atributos ARIA a elementos interactivos
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach((link, index) => {
        link.setAttribute('role', 'menuitem');
    });

    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.setAttribute('role', 'button');
    });
});

// ===========================
// DETECCIÓN DE PREFERENCIA DE TEMA (Futuro)
// ===========================
document.addEventListener('DOMContentLoaded', function() {
    // Detectar preferencia de tema oscuro del sistema
    const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;

    // Aquí se puede implementar un tema oscuro en el futuro
    if (prefersDarkMode) {
        // document.body.classList.add('dark-mode');
        console.log('Sistema en modo oscuro detectado');
    }
});

// ===========================
// FUNCIONALIDAD ADICIONAL: SCROLL SUAVE GLOBAL
// ===========================
document.addEventListener('DOMContentLoaded', function() {
    // Asegurar que todos los enlaces internos tengan scroll suave
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                const target = document.querySelector(href);
                const offsetTop = target.offsetTop - 80;

                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// ===========================
// PERFORMANCE: Lazy Loading de imágenes
// ===========================
document.addEventListener('DOMContentLoaded', function() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img').forEach(img => {
            imageObserver.observe(img);
        });
    }
});

// ===========================
// CONSOLE LOG BIENVENIDA
// ===========================
console.log('%c¡Bienvenido al portafolio de Jose Luis Jiménez Bayona!', 'color: #3498db; font-size: 16px; font-weight: bold;');
console.log('%cPortafolio creado con HTML, CSS y JavaScript puro.', 'color: #2c3e50; font-size: 12px;');
