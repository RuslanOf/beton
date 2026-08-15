window.addEventListener('DOMContentLoaded', () => {
    initBurger();
    initSmoothScroll();
    initYear();
});

// Мобильное меню
function initBurger() {
    const burger = document.querySelector('.burger');
    const nav = document.getElementById('nav');
    if (!burger || !nav) return;

    burger.addEventListener('click', () => {
        const opened = nav.classList.toggle('is-open');
        burger.classList.toggle('is-open', opened);
        burger.setAttribute('aria-expanded', String(opened));
    });

    // Закрываем меню после перехода по пункту
    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('is-open');
            burger.classList.remove('is-open');
            burger.setAttribute('aria-expanded', 'false');
        });
    });
}

// Плавная прокрутка по якорям с поправкой на липкую шапку
function initSmoothScroll() {
    const header = document.querySelector('.header');

    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', e => {
            const id = link.getAttribute('href');
            if (id === '#') return;

            const target = document.querySelector(id);
            if (!target) return;

            e.preventDefault();
            const offset = header ? header.offsetHeight + 12 : 0;
            const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({ top, behavior: 'smooth' });
        });
    });
}

// Год в подвале
function initYear() {
    const year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();
}
