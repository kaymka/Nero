class CustomCursor {
    constructor() {
        this.cursor = document.querySelector('.cursor');
        this.follower = document.querySelector('.cursor-follower');

        if (!this.cursor || !this.follower) return;

        this.init();
    }

    init() {
        document.addEventListener('mousemove', (e) => {
            this.cursor.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;

            setTimeout(() => {
                this.follower.style.transform = `translate(${e.clientX - 20}px, ${e.clientY - 20}px)`;
            }, 50);
        });

        // Эффект при наведении на ссылки и кнопки
        const interactive = document.querySelectorAll('a, button, .btn, .collection-card');

        interactive.forEach(el => {
            el.addEventListener('mouseenter', () => {
                this.follower.style.width = '60px';
                this.follower.style.height = '60px';
                this.follower.style.borderColor = '#FF00FF';
                this.follower.style.background = 'rgba(255, 0, 255, 0.1)';
            });

            el.addEventListener('mouseleave', () => {
                this.follower.style.width = '40px';
                this.follower.style.height = '40px';
                this.follower.style.borderColor = '#00FF88';
                this.follower.style.background = 'transparent';
            });
        });

        // Скрываем курсор при уходе с окна
        document.addEventListener('mouseleave', () => {
            this.cursor.style.opacity = '0';
            this.follower.style.opacity = '0';
        });

        document.addEventListener('mouseenter', () => {
            this.cursor.style.opacity = '1';
            this.follower.style.opacity = '1';
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new CustomCursor();
});