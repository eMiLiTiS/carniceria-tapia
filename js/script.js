const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');

// Abrir/cerrar menú al pulsar la hamburguesa
hamburger.addEventListener('click', (e) => {
    e.stopPropagation(); // Evita que el click se propague al body
    nav.classList.toggle('active');
    hamburger.classList.toggle('open');
});

// Cerrar menú al hacer click fuera
document.addEventListener('click', (e) => {
    const clickDentroNav = nav.contains(e.target);
    const clickHamburger = hamburger.contains(e.target);

    if (!clickDentroNav && !clickHamburger) {
        nav.classList.remove('active');
        hamburger.classList.remove('open');
    }
});

// --- MODALES LEGALES ---
const modalLinks = document.querySelectorAll('.legal-link');

modalLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();

        const modalId = link.dataset.modal;
        const modal = document.getElementById(`modal-${modalId}`);

        if (modal) {
            modal.style.display = 'block';
        } else {
            console.error("No se encontró el modal:", modalId);
        }
    });
});

// cerrar modal haciendo click en la X
document.querySelectorAll('.close-modal').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.modal').forEach(m => m.style.display = 'none');
    });
});

// cerrar modal haciendo click fuera del contenido
window.addEventListener('click', (e) => {
    document.querySelectorAll('.modal').forEach(modal => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
});

// --- COOKIES ---
const cookieBanner = document.getElementById('cookie-banner');
const cookieAccept = document.getElementById('cookie-accept');

// Ocultar banner si ya se aceptó
if (localStorage.getItem('cookies-accepted')) {
    cookieBanner.style.display = 'none';
}

// Aceptar cookies
cookieAccept.addEventListener('click', () => {
    cookieBanner.style.display = 'none';
    localStorage.setItem('cookies-accepted', 'true');
});

// -------------------------
// ANIMACIÓN DEL FOOTER (SCROLL)
// -------------------------

const footer = document.querySelector('.footer');

const footerObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            footer.classList.add('show');
        }
    });
}, {
    threshold: 0.2  // Cuando el 20% del footer sea visible
});

footerObserver.observe(footer);

// --------------------------------------------
// ANIMACIONES REVEAL PARA TODAS LAS SECCIONES
// --------------------------------------------

const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, {
    threshold: 0.15   // aparece cuando el 15% sea visible
});

revealElements.forEach(el => revealObserver.observe(el));

// Animación suave para la sección Navidad
const navidadSection = document.querySelector('.navidad-container');

if (navidadSection) {
    navidadSection.style.opacity = "0";
    navidadSection.style.transform = "translateY(40px)";
    
    const observerNavidad = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navidadSection.style.transition = "all 0.8s ease";
                navidadSection.style.opacity = "1";
                navidadSection.style.transform = "translateY(0)";
            }
        });
    }, { threshold: 0.3 });

    observerNavidad.observe(navidadSection);
}

