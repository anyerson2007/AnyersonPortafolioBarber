// Navegación suave
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Actualizar link activo
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // Cerrar menú en móvil
            if (window.innerWidth <= 768) {
                document.querySelector('.sidebar').classList.remove('active');
            }
        }
    });
});

// Menú hamburguesa
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.querySelector('.sidebar');

menuToggle.addEventListener('click', () => {
    sidebar.classList.toggle('active');
});

// Cerrar menú al hacer click fuera
document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {
        if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
            sidebar.classList.remove('active');
        }
    }
});

// Detectar sección visible
const observerOptions = {
    threshold: 0.5,
    rootMargin: '-100px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}, observerOptions);

// Observar todas las secciones
document.querySelectorAll('.section').forEach(section => {
    observer.observe(section);
});

// Animación de aparición para elementos
const fadeElements = document.querySelectorAll('.service-card, .gallery-item, .about-text');

const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '0';
            entry.target.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                entry.target.style.transition = 'all 0.6s ease';
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, 100);
            
            fadeObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.2
});

fadeElements.forEach(element => {
    fadeObserver.observe(element);
});

// Efecto parallax suave en hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero-content');
    
    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.3}px)`;
        hero.style.opacity = 1 - (scrolled / 500);
    }
});

// Animación del logo al cargar
window.addEventListener('load', () => {
    const logo = document.querySelector('.logo');
    logo.style.transform = 'scale(0) rotate(-180deg)';
    logo.style.opacity = '0';
    
    setTimeout(() => {
        logo.style.transition = 'all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        logo.style.transform = 'scale(1) rotate(0deg)';
        logo.style.opacity = '1';
    }, 200);
});

// Efecto de hover en galería
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.zIndex = '10';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.zIndex = '1';
    });
});

// Funcionalidad para expandir imágenes de galería al hacer clic
const galleryItems = document.querySelectorAll('.gallery-item');
let backdrop = document.createElement('div');
backdrop.className = 'gallery-backdrop';
document.body.appendChild(backdrop);

galleryItems.forEach(item => {
    item.addEventListener('click', function(e) {
        if (!this.classList.contains('expanded')) {
            this.classList.add('expanded');
            backdrop.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });
});

backdrop.addEventListener('click', function() {
    document.querySelectorAll('.gallery-item.expanded').forEach(item => {
        item.classList.remove('expanded');
    });
    backdrop.classList.remove('active');
    document.body.style.overflow = 'auto';
});

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        document.querySelectorAll('.gallery-item.expanded').forEach(item => {
            item.classList.remove('expanded');
        });
        backdrop.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Actualizar año en footer si existe
const yearElement = document.querySelector('.year');
if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
