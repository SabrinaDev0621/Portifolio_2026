// Basic theme toggle logic

const themeToggle = document.getElementById('theme-toggle');

function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
}

// initialize
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    setTheme(savedTheme);
} else {
    // default to light
    setTheme('light');
}

themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    setTheme(current === 'dark' ? 'light' : 'dark');
});

// example form handler (from earlier contact section)
const form = document.getElementById('contact-form');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Obrigado pela mensagem!');
        form.reset();
    });
}

// Carousel logic
const carouselWrapper = document.querySelector('.carousel-wrapper .project-cards');
const prevBtn = document.querySelector('.carousel-btn.prev');
const nextBtn = document.querySelector('.carousel-btn.next');
const projectCards = document.querySelectorAll('.project-card');

let currentIndex = 0;
const cardsPerView = 1; // Agora mostra 1 card por vez
const totalCards = projectCards.length;
const maxIndex = Math.ceil(totalCards / cardsPerView) - 1;

function updateCarousel() {
    const cardWidth = projectCards[0].offsetWidth;
    const gap = 16; // ajuste se houver margin/gap
    const moveX = (cardWidth + gap) * currentIndex;
    carouselWrapper.style.transform = `translateX(-${moveX}px)`;
    carouselWrapper.style.transition = 'transform 0.5s ease';
}

prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
        currentIndex--;
        updateCarousel();
    }
});

nextBtn.addEventListener('click', () => {
    if (currentIndex < maxIndex) {
        currentIndex++;
        updateCarousel();
    }
});

window.addEventListener('resize', updateCarousel);
updateCarousel();

// Menu responsivo hamburger animado
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
        mainNav.classList.toggle('active');
        menuToggle.classList.toggle('active');
    });
    // Fechar menu ao clicar em um link
    mainNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mainNav.classList.remove('active');
            menuToggle.classList.remove('active');
        });
    });
}

 



