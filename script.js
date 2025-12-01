// Toggle do menu mobile
const navToggle = document.getElementById('navToggle');
const navMenu = document.querySelector('.nav-menu');
const navbar = document.querySelector('.navbar');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Fechar menu ao clicar em um link
const navLinks = document.querySelectorAll('.nav-link, .nav-login');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Fechar menu ao redimensionar a janela (se estiver em modo mobile)
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    }
});

// Fechar menu ao clicar fora
document.addEventListener('click', (event) => {
    const isClickInsideMenu = navMenu.contains(event.target);
    const isClickOnToggle = navToggle.contains(event.target);

    if (navMenu.classList.contains('active') && !isClickInsideMenu && !isClickOnToggle) {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    }
});

// Navbar scroll effect - DETECTA QUANDO COMEÇA A INTRO SECTION
window.addEventListener('scroll', () => {
    const introSection = document.querySelector('.intro-section');
    if (introSection) {
        const introSectionTop = introSection.offsetTop;
        
        // Se o scroll passar do início da intro section, adiciona a classe scrolled
        if (window.scrollY > introSectionTop - 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
});

// Também verificar na carga da página
window.addEventListener('load', () => {
    const introSection = document.querySelector('.intro-section');
    if (introSection) {
        const introSectionTop = introsection.offsetTop;
        
        if (window.scrollY > introSectionTop - 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
});

document.addEventListener('DOMContentLoaded', () => {
    function initializeCarousel(containerSelector, itemSelector, prevBtnSelector, nextBtnSelector, dotsContainerSelector) {
        const container = document.querySelector(containerSelector);
        if (!container) return;

        const items = container.querySelectorAll(itemSelector);
        const prevBtn = container.querySelector(prevBtnSelector);
        const nextBtn = container.querySelector(nextBtnSelector);
        const dotsContainer = container.querySelector(dotsContainerSelector);

        if (items.length === 0 || !prevBtn || !nextBtn || !dotsContainer) return;

        let dots = dotsContainer.querySelectorAll('.dot');

        // Se os pontos não existirem no HTML, crie-os
        if (dots.length === 0) {
            items.forEach((_, i) => {
                const dot = document.createElement('span');
                dot.classList.add('dot');
                dotsContainer.appendChild(dot);
            });
            dots = dotsContainer.querySelectorAll('.dot');
        }

        let currentIndex = 0;

        function updateCarousel() {
            const prevIndex = (currentIndex - 1 + items.length) % items.length;
            const nextIndex = (currentIndex + 1) % items.length;

            items.forEach((item, index) => {
                item.classList.remove('active', 'prev', 'next');
                if (index === currentIndex) item.classList.add('active');
                else if (index === prevIndex) item.classList.add('prev');
                else if (index === nextIndex) item.classList.add('next');
            });

            dots.forEach((dot, index) => {
                dot.classList.remove('active');
                if (index === currentIndex) dot.classList.add('active');
            });
        }

        prevBtn.addEventListener('click', () => {
            currentIndex = (currentIndex - 1 + items.length) % items.length;
            updateCarousel();
        });

        nextBtn.addEventListener('click', () => {
            currentIndex = (currentIndex + 1) % items.length;
            updateCarousel();
        });

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                currentIndex = index;
                updateCarousel();
            });
        });

        updateCarousel();
    }

    // Inicializa o carrossel de depoimentos (sem alterar o index.html)
    initializeCarousel('.opinions-container', '.testimonial-item', '.prev-btn', '.next-btn', '.carousel-dots');

    // Inicializa o carrossel de sensores
    initializeCarousel('.sensor-carousel-section', '.carousel-item', '.prev-btn', '.next-btn', '.carousel-dots');
});