const menuButton = document.querySelector('.hamburger-menu');
const navMenu = document.querySelector('.head-in');

menuButton.addEventListener('click', () => {
    navMenu.classList.toggle('mobile-menu-open');
    menuButton.classList.toggle('is-active');

});
