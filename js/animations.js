'use strict';

// 0. Initialize Lenis Smooth Scroll
// Global variable to be accessed by other scripts
let lenis;

if (typeof Lenis !== 'undefined') {
    lenis = new Lenis();

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
}

// 5. Scroll Reveal Animation (reveal once)
const revealElements = document.querySelectorAll('.reveal-on-scroll');
if (!('IntersectionObserver' in window)) {
    revealElements.forEach(el => el.classList.add('visible'));
} else {
    const observerReveal = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach(el => observerReveal.observe(el));
}
