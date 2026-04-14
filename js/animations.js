class ScrollAnimations {
    constructor() {
        this.init();
    }

    init() {
        // Анимация элементов при скролле
        const elements = document.querySelectorAll('.lookbook-item, .collection-card, .about-text, .about-image, .contact-card');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        elements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(40px)';
            el.style.transition = 'all 0.8s cubic-bezier(0.2, 0.9, 0.4, 1.1)';
            observer.observe(el);
        });

        // Параллакс для hero-изображения
        window.addEventListener('scroll', () => {
            const heroImage = document.querySelector('.hero-image');
            if (heroImage) {
                const scrolled = window.scrollY;
                heroImage.style.transform = `scale(1.05) translateY(${scrolled * 0.2}px)`;
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new ScrollAnimations();
});