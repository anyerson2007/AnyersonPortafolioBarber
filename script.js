// ===================== NAVEGACIÓN SUAVE =====================
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            if (window.innerWidth <= 768) {
                document.querySelector('.sidebar').classList.remove('active');
            }
        }
    });
});

// Scroll-down arrow
const scrollDownBtn = document.querySelector('.scroll-down');
if (scrollDownBtn) {
    scrollDownBtn.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
}

// ===================== MENÚ HAMBURGUESA =====================
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.querySelector('.sidebar');

menuToggle.addEventListener('click', () => {
    sidebar.classList.toggle('active');
});

document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {
        if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
            sidebar.classList.remove('active');
        }
    }
});

// ===================== INTERSECTION OBSERVER: SECCIÓN ACTIVA =====================
const observerOptions = { threshold: 0.5, rootMargin: '-100px' };

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) link.classList.add('active');
            });
        }
    });
}, observerOptions);

document.querySelectorAll('.section').forEach(section => observer.observe(section));

// ===================== FADE IN ELEMENTS =====================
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
}, { threshold: 0.2 });

fadeElements.forEach(el => fadeObserver.observe(el));

// ===================== PARALLAX HERO =====================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero-content');
    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.3}px)`;
        hero.style.opacity = 1 - (scrolled / 500);
    }
});

// ===================== ANIMACIÓN LOGO =====================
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

// ===================== LIGHTBOX CON ZOOM =====================
const galleryItems  = document.querySelectorAll('.gallery-item');
const lightbox      = document.getElementById('lightbox');
const lightboxImg   = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxCounter = document.getElementById('lightboxCounter');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev  = document.getElementById('lightboxPrev');
const lightboxNext  = document.getElementById('lightboxNext');
const zoomInBtn     = document.getElementById('zoomIn');
const zoomOutBtn    = document.getElementById('zoomOut');
const zoomResetBtn  = document.getElementById('zoomReset');
const zoomLevelEl   = document.getElementById('zoomLevel');

let currentIndex = 0;
let currentZoom  = 1;
const ZOOM_STEP   = 0.25;
const ZOOM_MIN    = 0.5;
const ZOOM_MAX    = 4;

// Recolectar imágenes de la galería
const galleryData = Array.from(galleryItems).map(item => ({
    src: item.querySelector('img').src,
    alt: item.querySelector('img').alt,
    caption: item.querySelector('.gallery-overlay p')?.textContent || ''
}));

function openLightbox(index) {
    currentIndex = index;
    currentZoom = 1;
    updateLightboxImage();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

function updateLightboxImage() {
    const data = galleryData[currentIndex];
    lightboxImg.src = data.src;
    lightboxImg.alt = data.alt;
    lightboxCaption.textContent = data.caption;
    lightboxCounter.textContent = `${currentIndex + 1} / ${galleryData.length}`;
    applyZoom(1); // reset zoom on image change
}

function applyZoom(zoom) {
    currentZoom = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, zoom));
    lightboxImg.style.transform = `scale(${currentZoom})`;
    zoomLevelEl.textContent = `${Math.round(currentZoom * 100)}%`;
}

function navigate(direction) {
    currentIndex = (currentIndex + direction + galleryData.length) % galleryData.length;
    updateLightboxImage();
}

// Abrir al hacer click en el item o en el botón de zoom
galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => openLightbox(index));
    const zoomBtn = item.querySelector('.gallery-zoom-btn');
    if (zoomBtn) {
        zoomBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            openLightbox(index);
        });
    }
});

lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', (e) => { e.stopPropagation(); navigate(-1); });
lightboxNext.addEventListener('click', (e) => { e.stopPropagation(); navigate(1); });

// Cerrar al hacer click en el fondo
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
});

// Controles de zoom
zoomInBtn.addEventListener('click', (e) => { e.stopPropagation(); applyZoom(currentZoom + ZOOM_STEP); });
zoomOutBtn.addEventListener('click', (e) => { e.stopPropagation(); applyZoom(currentZoom - ZOOM_STEP); });
zoomResetBtn.addEventListener('click', (e) => { e.stopPropagation(); applyZoom(1); });

// Zoom con rueda del ratón
lightbox.addEventListener('wheel', (e) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -ZOOM_STEP : ZOOM_STEP;
    applyZoom(currentZoom + delta);
}, { passive: false });

// Zoom con pellizco táctil (pinch-to-zoom)
let initialPinchDist = null;
let pinchStartZoom   = 1;

lightbox.addEventListener('touchstart', (e) => {
    if (e.touches.length === 2) {
        initialPinchDist = Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
        );
        pinchStartZoom = currentZoom;
    }
}, { passive: true });

lightbox.addEventListener('touchmove', (e) => {
    if (e.touches.length === 2 && initialPinchDist) {
        const dist = Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
        );
        applyZoom(pinchStartZoom * (dist / initialPinchDist));
    }
}, { passive: true });

lightbox.addEventListener('touchend', () => { initialPinchDist = null; });

// Swipe táctil para navegar
let touchStartX = null;
lightbox.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) touchStartX = e.touches[0].clientX;
}, { passive: true });

lightbox.addEventListener('touchend', (e) => {
    if (touchStartX === null || e.touches.length > 0) return;
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) navigate(diff > 0 ? 1 : -1);
    touchStartX = null;
});

// Teclado: flechas, Escape, +/-
document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    switch (e.key) {
        case 'ArrowLeft':  navigate(-1); break;
        case 'ArrowRight': navigate(1);  break;
        case 'Escape':     closeLightbox(); break;
        case '+':
        case '=':          applyZoom(currentZoom + ZOOM_STEP); break;
        case '-':          applyZoom(currentZoom - ZOOM_STEP); break;
        case '0':          applyZoom(1); break;
    }
});

// ===================== AÑO EN FOOTER =====================
const yearEl = document.querySelector('.year');
if (yearEl) yearEl.textContent = new Date().getFullYear();