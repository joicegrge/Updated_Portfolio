// ---- Typing effect for hero "whoami" line ----
const typedNameEl = document.getElementById('typed-name');
const fullName = 'Joice George';
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (typedNameEl) {
    if (prefersReducedMotion) {
        typedNameEl.textContent = fullName;
    } else {
        let i = 0;
        (function typeChar() {
            if (i <= fullName.length) {
                typedNameEl.textContent = fullName.slice(0, i);
                i++;
                setTimeout(typeChar, 90);
            }
        })();
    }
}

// ---- Mobile menu toggle ----
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');

if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
        mobileMenu.classList.toggle('open');
    });
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => mobileMenu.classList.remove('open'));
    });
}

// ---- Scroll reveal ----
const revealTargets = document.querySelectorAll(
    '.experience-card, .project-card, .certification-card, .timeline-item, .skill-category, .contact-item'
);
revealTargets.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

revealTargets.forEach(el => observer.observe(el));

// ---- Active tab highlighting on scroll ----
const sections = document.querySelectorAll('main section[id]');
const tabs = document.querySelectorAll('.tab');

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            tabs.forEach(tab => {
                tab.classList.toggle('active', tab.getAttribute('href') === `#${id}`);
            });
        }
    });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(section => sectionObserver.observe(section));
