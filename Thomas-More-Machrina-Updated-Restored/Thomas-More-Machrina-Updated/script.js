// Show or hide the navigation links on small screens.
const menuButton = document.querySelector('.menu-button');
const navLinks = document.querySelector('.nav-links');
if (menuButton && navLinks) {
  menuButton.addEventListener('click', function () {
    navLinks.classList.toggle('show');
    menuButton.setAttribute('aria-expanded', navLinks.classList.contains('show'));
  });
}
