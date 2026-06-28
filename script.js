/* ===========================================================
   PORTFÓLIO - MATHEUS BERGAMINI MARTINS
   Arquivo: script.js
   =========================================================== */


/* ===========================================================
   TEMA CLARO / ESCURO
   =========================================================== */

const themeButton = document.getElementById('themeButton');

const savedTheme = localStorage.getItem('theme');

if (savedTheme === 'light') {
    document.body.classList.add('light-theme');
    themeButton.textContent = '☀️';
}

themeButton.addEventListener('click', () => {

    document.body.classList.toggle('light-theme');

    const isLight = document.body.classList.contains('light-theme');

    themeButton.textContent = isLight ? '☀️' : '🌙';

    localStorage.setItem('theme', isLight ? 'light' : 'dark');

});


/* ===========================================================
   SCROLL REVEAL DAS SEÇÕES
   =========================================================== */

const sections = document.querySelectorAll('section');

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }

    });

}, {
    threshold: 0.1
});

sections.forEach(section => {
    observer.observe(section);
});


/* ===========================================================
   FORMULÁRIO DE CONTATO
   =========================================================== */

const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {

    e.preventDefault();

    const nome    = document.getElementById('nome').value.trim();
    const email   = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();

    if (!nome || !email || !mensagem) {
        alert('Por favor, preencha todos os campos antes de enviar.');
        return;
    }

    const submitButton = contactForm.querySelector('button[type="submit"]');

    submitButton.textContent = 'Mensagem enviada! ✓';
    submitButton.disabled = true;

    contactForm.reset();

    setTimeout(() => {
        submitButton.textContent = 'Enviar';
        submitButton.disabled = false;
    }, 3000);

});


/* ===========================================================
   NAVBAR - DESTACAR LINK ATIVO NO SCROLL
   =========================================================== */

const navLinks = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            navLinks.forEach(link => link.classList.remove('active'));

            const id = entry.target.getAttribute('id');
            const activeLink = document.querySelector(`.nav-links a[href="#${id}"]`);

            if (activeLink) {
                activeLink.classList.add('active');
            }

        }

    });

}, {
    threshold: 0.4
});

sections.forEach(section => {
    if (section.getAttribute('id')) {
        sectionObserver.observe(section);
    }
});


/* ===========================================================
   FIM DO ARQUIVO
   =========================================================== */
