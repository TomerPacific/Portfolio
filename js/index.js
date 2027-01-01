const navbarToggle = document.querySelector('.nav-toggle');
const navbarLinks = document.querySelectorAll('.nav__link');
const pageContent = document.querySelectorAll('body > :not(header):not(script)');


function setNavOpen(isOpen) {
    document.body.classList.toggle('nav-open', isOpen);
    navbarToggle.setAttribute('aria-expanded', String(isOpen));
    // Keeps the page hidden behind the menu out of reach while it's open
    pageContent.forEach(element => {
        element.inert = isOpen;
    });
}

navbarToggle.addEventListener('click', () => {
    setNavOpen(!document.body.classList.contains('nav-open'));
});


navbarLinks.forEach(link => {
   link.addEventListener('click', () => {
        setNavOpen(false);
   });
});

document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && document.body.classList.contains('nav-open')) {
        setNavOpen(false);
        navbarToggle.focus();
    }
});

// Closes the menu when the window widens past the small-screen layout
window.matchMedia('(min-width: 600px)').addEventListener('change', event => {
    if (event.matches) setNavOpen(false);
});
