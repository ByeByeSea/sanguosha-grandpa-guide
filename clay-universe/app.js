const slides = [...document.querySelectorAll('.slide')];
const navDots = [...document.querySelectorAll('.nav-dot')];
const currentPage = document.querySelector('#current-page');

function setActive(page) {
  currentPage.textContent = String(page).padStart(2, '0');
  navDots.forEach((dot, index) => {
    const active = index === page - 1;
    dot.classList.toggle('active', active);
    if (active) dot.setAttribute('aria-current', 'page');
    else dot.removeAttribute('aria-current');
  });
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    entry.target.classList.toggle('is-visible', entry.isIntersecting);
    if (entry.isIntersecting && entry.intersectionRatio >= 0.55) {
      setActive(Number(entry.target.dataset.page));
    }
  });
}, { threshold: [0.18, 0.55, 0.8] });

slides.forEach((slide) => observer.observe(slide));

document.addEventListener('keydown', (event) => {
  if (!['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp'].includes(event.key)) return;
  event.preventDefault();
  const current = Number(currentPage.textContent) - 1;
  const direction = ['ArrowDown', 'PageDown'].includes(event.key) ? 1 : -1;
  const target = Math.max(0, Math.min(slides.length - 1, current + direction));
  slides[target].scrollIntoView({ behavior: 'smooth' });
});

window.addEventListener('load', () => slides[0].classList.add('is-visible'));
