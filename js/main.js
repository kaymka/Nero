class Main {
    constructor() {
        this.initMobileMenu();
        this.initForm();
        this.initGlitchEffect();
        this.initNeonCat(); // Добавляем инициализацию котика
    }

    initMobileMenu() {
        const toggle = document.querySelector('.mobile-toggle');
        const nav = document.querySelector('.nav');

        if (toggle && nav) {
            toggle.addEventListener('click', () => {
                nav.classList.toggle('active');
                toggle.classList.toggle('active');

                const spans = toggle.querySelectorAll('span');
                if (nav.classList.contains('active')) {
                    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                    spans[1].style.opacity = '0';
                    spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
                } else {
                    spans[0].style.transform = 'none';
                    spans[1].style.opacity = '1';
                    spans[2].style.transform = 'none';
                }
            });
        }
    }

    initForm() {
        const form = document.querySelector('.subscribe-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const input = form.querySelector('input');
                const email = input.value;

                if (email && email.includes('@')) {
                    alert('🔥 Спасибо! Ты в списке избранных. Жди промокод.');
                    input.value = '';
                } else {
                    alert('❌ Введи корректный email, бро');
                }
            });
        }
    }

    initGlitchEffect() {
        const glitchElement = document.querySelector('.glitch');
        if (glitchElement) {
            setInterval(() => {
                const original = glitchElement.textContent;
                const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*';
                let glitched = '';

                for (let i = 0; i < original.length; i++) {
                    if (Math.random() > 0.9) {
                        glitched += chars[Math.floor(Math.random() * chars.length)];
                    } else {
                        glitched += original[i];
                    }
                }

                glitchElement.setAttribute('data-text', glitched);

                setTimeout(() => {
                    glitchElement.setAttribute('data-text', original);
                }, 100);
            }, 3000);
        }
    }

    initNeonCat() {
        // Ждем появления котика в DOM
        const checkCat = setInterval(() => {
            const cat = document.getElementById('neonCat');
            if (cat) {
                clearInterval(checkCat);
                new NeonCat(cat);
            }
        }, 100);
    }
}

// Неоновый котик прыгает на блоки
class NeonCat {
    constructor(catElement) {
        this.cat = catElement;
        // Добавляем больше селекторов для надежности
        this.hoverElements = document.querySelectorAll(
            '.feature-card, .btn-primary, .btn-secondary, ' +
            '.advantages-content, .form-card, .hero-chip, ' +
            '.feature-item, .nav-link, .stat'
        );

        if (this.hoverElements.length === 0) {
            console.warn('No hover elements found for NeonCat');
        }

        this.init();
    }

    init() {
        this.hoverElements.forEach(element => {
            element.addEventListener('mouseenter', (e) => {
                // Получаем реальный целевой элемент
                const target = e.currentTarget;
                this.jumpToElement(target);
            });
        });
    }

    jumpToElement(element) {
        if (!this.cat) return;

        const rect = element.getBoundingClientRect();

        // Проверяем, что элемент видим на экране
        if (rect.top < 0 || rect.bottom > window.innerHeight) return;

        // Позиционируем котика рядом с элементом
        this.cat.style.left = (rect.left - 70) + 'px';
        this.cat.style.top = (rect.top - 20) + 'px';
        this.cat.style.position = 'fixed';
        this.cat.classList.add('visible');
        this.cat.classList.add('jumping');

        // Убираем класс прыжка после анимации
        setTimeout(() => {
            this.cat.classList.remove('jumping');
        }, 500);

        // Добавляем эффект неона на элемент
        element.style.transition = 'all 0.3s ease';
        element.style.boxShadow = '0 0 20px rgba(0, 255, 136, 0.5)';

        setTimeout(() => {
            element.style.boxShadow = '';
        }, 300);
    }
}

// Инициализация только один раз
document.addEventListener('DOMContentLoaded', () => {
    new Main();
});