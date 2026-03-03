// ==================== 配置 ====================
const CONFIG = {
    signatureTexts: ['有了天才的头脑就免不了要忍受孤独'],
    city: '大连',
    typingSpeed: 80,
    deletingSpeed: 40,
    pauseDuration: 2000,
};

// ==================== 打字机效果 ====================
class Typewriter {
    constructor(element, texts) {
        this.element = element;
        this.texts = texts;
        this.textIndex = 0;
        this.charIndex = 0;
        this.isDeleting = false;
        this.init();
    }

    init() {
        this.type();
    }

    type() {
        const currentText = this.texts[this.textIndex];

        if (this.isDeleting) {
            this.charIndex--;
        } else {
            this.charIndex++;
        }

        this.element.textContent = currentText.substring(0, this.charIndex);

        let timeout = this.isDeleting ? CONFIG.deletingSpeed : CONFIG.typingSpeed;

        if (!this.isDeleting && this.charIndex === currentText.length) {
            timeout = CONFIG.pauseDuration;
            this.isDeleting = true;
        } else if (this.isDeleting && this.charIndex === 0) {
            this.isDeleting = false;
            this.textIndex = (this.textIndex + 1) % this.texts.length;
        }

        setTimeout(() => this.type(), timeout);
    }
}

// ==================== 实时时钟 ====================
class Clock {
    constructor(element) {
        this.element = element;
        this.update();
        setInterval(() => this.update(), 1000);
    }

    update() {
        const now = new Date();
        const hours = now.getHours().toString().padStart(2, '0');
        const minutes = now.getMinutes().toString().padStart(2, '0');
        const seconds = now.getSeconds().toString().padStart(2, '0');
        this.element.textContent = `${hours}:${minutes}:${seconds}`;
    }
}

// ==================== 鼠标跟随光斑 ====================
class GlowOrb {
    constructor(element) {
        this.element = element;
        this.mouseX = 0;
        this.mouseY = 0;
        this.currentX = 0;
        this.currentY = 0;
        this.init();
    }

    init() {
        document.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
            this.show();
        });

        document.addEventListener('mouseleave', () => {
            this.hide();
        });

        this.animate();
    }

    show() {
        this.element.style.opacity = '1';
    }

    hide() {
        this.element.style.opacity = '0';
    }

    animate() {
        // 平滑移动
        this.currentX += (this.mouseX - this.currentX) * 0.1;
        this.currentY += (this.mouseY - this.currentY) * 0.1;

        this.element.style.left = `${this.currentX}px`;
        this.element.style.top = `${this.currentY}px`;

        requestAnimationFrame(() => this.animate());
    }
}

// ==================== Stagger 淡入动画 ====================
class StaggerAnimation {
    constructor() {
        this.init();
    }

    init() {
        const elements = document.querySelectorAll('.link-card');
        elements.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.animation = `fadeInUp 0.6s ease ${0.2 + index * 0.1}s forwards`;
        });
    }
}

// ==================== 初始化 ====================
document.addEventListener('DOMContentLoaded', () => {
    // 初始化打字机效果
    const signatureElement = document.querySelector('.typewriter');
    if (signatureElement) {
        new Typewriter(signatureElement, CONFIG.signatureTexts);
    }

    // 初始化时钟
    const timeElement = document.querySelector('.time');
    if (timeElement) {
        new Clock(timeElement);
    }

    // 初始化光斑效果
    const glowOrb = document.querySelector('.glow-orb');
    if (glowOrb) {
        new GlowOrb(glowOrb);
    }

    // 初始化 stagger 动画
    new StaggerAnimation();
});
