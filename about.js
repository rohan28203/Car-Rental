const menuBtn = document.getElementById('menu_btn');
const navLinks = document.getElementById('nav-links');
const menuBtnIcon = menuBtn ? menuBtn.querySelector('i') : null;

const toggleMenu = () => {
    if (!navLinks || !menuBtnIcon) return;
        navLinks.classList.toggle('open');
        const isOpen = navLinks.classList.contains('open');
        menuBtnIcon.setAttribute('class', isOpen ? 'ri-close-line' : 'ri-menu-line');
    };

    if (menuBtn) {
        menuBtn.addEventListener('click', toggleMenu);
        menuBtn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') toggleMenu();
        });
    }

    if (navLinks) {
        navLinks.addEventListener('click', () => {
            navLinks.classList.remove('open');
            if (menuBtnIcon) menuBtnIcon.setAttribute('class', 'ri-menu-line');
            });
    }