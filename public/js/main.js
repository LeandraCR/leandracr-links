const headerId = 'header';
const menuToggleId = 'menuToggle';
const navId = 'nav';
const yearId = 'year';
const revealSelector = '.reveal';
const navLinkSelector = '.nav a';
const scrolledClass = 'header--scrolled';
const navOpenClass = 'nav--open';
const revealVisibleClass = 'reveal--visible';
const ariaExpanded = 'aria-expanded';
const ariaLabel = 'aria-label';
const openMenuLabel = 'Abrir menu';
const closeMenuLabel = 'Fechar menu';
const scrollThreshold = 12;
const revealThreshold = 0.15;

const header = document.getElementById(headerId);
const menuToggle = document.getElementById(menuToggleId);
const nav = document.getElementById(navId);

const setMenuState = (isOpen) => {
  nav.classList.toggle(navOpenClass, isOpen);
  menuToggle.setAttribute(ariaExpanded, String(isOpen));
  menuToggle.setAttribute(ariaLabel, isOpen ? closeMenuLabel : openMenuLabel);
};

const handleMenuToggle = () => {
  const isOpen = menuToggle.getAttribute(ariaExpanded) === 'true';
  setMenuState(!isOpen);
};

const handleScroll = () => {
  header.classList.toggle(scrolledClass, window.scrollY > scrollThreshold);
};

const handleKeydown = (event) => {
  if (event.key === 'Escape') {
    setMenuState(false);
  }
};

const setupReveal = () => {
  const elements = document.querySelectorAll(revealSelector);

  if (!('IntersectionObserver' in window)) {
    elements.forEach((element) => element.classList.add(revealVisibleClass));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add(revealVisibleClass);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: revealThreshold });

  elements.forEach((element) => observer.observe(element));
};

const setCurrentYear = () => {
  document.getElementById(yearId).textContent = new Date().getFullYear();
};

menuToggle.addEventListener('click', handleMenuToggle);
document.querySelectorAll(navLinkSelector).forEach((link) => link.addEventListener('click', () => setMenuState(false)));
document.addEventListener('keydown', handleKeydown);
window.addEventListener('scroll', handleScroll, { passive: true });

handleScroll();
setupReveal();
setCurrentYear();
