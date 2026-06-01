const navToggle = document.querySelector('.nav-toggle');
const mainNav = document.querySelector('.main-nav');

navToggle?.addEventListener('click', () => {
  mainNav.classList.toggle('is-open');
});

document.querySelectorAll('.has-dropdown > a').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (window.innerWidth <= 920) {
      event.preventDefault();
      link.parentElement.classList.toggle('is-open');
    }
  });
});
