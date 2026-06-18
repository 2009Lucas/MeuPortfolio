/* ===========================
   THEME TOGGLE
=========================== */
const themeBtn = document.getElementById('theme-toggle');
const body = document.body;

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    body.classList.add('dark');
    themeBtn.innerHTML = '☀️';
}

themeBtn.addEventListener('click', () => {
    body.classList.toggle('dark');
    const isDark = body.classList.contains('dark');
    themeBtn.innerHTML = isDark ? '☀️' : '🌙';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

/* ===========================
   MOBILE MENU
=========================== */
const menuBtn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');

menuBtn.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('active');
    menuBtn.classList.toggle('open', isOpen);
    menuBtn.setAttribute('aria-expanded', isOpen);
});

menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        menu.classList.remove('active');
        menuBtn.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', false);
    });
});

/* ===========================
   HEADER SCROLL
=========================== */
const header = document.getElementById('header');

const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 30);
    highlightActiveSection();
};

window.addEventListener('scroll', onScroll, { passive: true });

/* ===========================
   ACTIVE NAV LINK
=========================== */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('#menu a');

function highlightActiveSection() {
    const scrollY = window.scrollY + 120;
    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        const link = document.querySelector(`#menu a[href="#${id}"]`);
        if (link) {
            link.classList.toggle('active', scrollY >= top && scrollY < top + height);
        }
    });
}

/* ===========================
   ANIMATE ON SCROLL
=========================== */
const animateEls = document.querySelectorAll('[data-animate]');

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            const delay = entry.target.dataset.delay || 0;
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, delay);
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

animateEls.forEach(el => observer.observe(el));

/* ===========================
   FORM
=========================== */
const form = document.getElementById('form-contato');
const formMsg = document.getElementById('form-msg');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nome = form.nome.value.trim();
    const email = form.email.value.trim();
    const mensagem = form.mensagem.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    formMsg.className = 'form-msg';
    formMsg.textContent = '';

    if (!nome || !email || !mensagem) {
        formMsg.textContent = '⚠️ Por favor, preencha todos os campos.';
        formMsg.classList.add('error');
        return;
    }

    if (!emailRegex.test(email)) {
        formMsg.textContent = '⚠️ Informe um e-mail válido.';
        formMsg.classList.add('error');
        return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.querySelector('span').textContent = 'Enviando...';

    setTimeout(() => {
        formMsg.textContent = '✅ Mensagem enviada com sucesso! Entrarei em contato em breve.';
        formMsg.classList.add('success');
        form.reset();
        submitBtn.disabled = false;
        submitBtn.querySelector('span').textContent = 'Enviar Mensagem';
    }, 1200);
});

/* ===========================
   SMOOTH CLOSE MENU ON RESIZE
=========================== */
window.addEventListener('resize', () => {
    if (window.innerWidth > 680) {
        menu.classList.remove('active');
        menuBtn.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', false);
    }
});