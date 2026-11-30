const menuToggle = document.getElementById('navbarToggler');
const mobileMenu = document.getElementById('mobileMenu');

menuToggle.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    mobileMenu.style.display = expanded ? 'none' : 'block';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
});

mobileMenu.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        mobileMenu.style.display = 'none';
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.focus();
    }
});
