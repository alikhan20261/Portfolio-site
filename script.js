const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  mainNav?.classList.toggle('is-open', !isOpen);
});

mainNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle?.setAttribute('aria-expanded', 'false');
    mainNav.classList.remove('is-open');
  });
});

document.querySelectorAll('.preview-frame img').forEach((image) => {
  image.dataset.activeSrc = image.getAttribute('src') ?? '';
  let fallbackShown = false;

  image.addEventListener('load', () => {
    image.dataset.loadedSrc = image.currentSrc || image.src;
  });

  image.addEventListener('error', () => {
    if (fallbackShown) return;
    fallbackShown = true;
    image.classList.add('image-fallback');
    image.alt = `Скриншот проекта «${image.closest('.project-card')?.querySelector('h3')?.textContent ?? 'сайт'}» пока не добавлен`;
    image.src = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360"><rect width="600" height="360" fill="#eceef1"/><text x="300" y="170" text-anchor="middle" font-family="Arial,sans-serif" font-size="23" fill="#6b7280">Скриншот скоро появится</text><text x="300" y="210" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" fill="#9297a1">Проект можно открыть по ссылке выше</text></svg>');
  });

  loadNextCandidate();
});

const lightbox = document.querySelector('.lightbox');
const lightboxImage = lightbox?.querySelector('.lightbox-scroll img');
const lightboxTitle = lightbox?.querySelector('.lightbox-title');
const closeButton = lightbox?.querySelector('.lightbox-close');

document.querySelectorAll('[data-zoom]').forEach((button) => {
  button.addEventListener('click', () => {
    if (!lightbox || !lightboxImage) return;
    lightboxImage.classList.remove('image-fallback');
    const previewImage = button.closest('.project-card')?.querySelector('.preview-frame img');
    lightboxImage.src = previewImage?.dataset.loadedSrc || previewImage?.dataset.activeSrc || button.dataset.zoom;
    lightboxImage.alt = button.dataset.title ?? 'Увеличенный скриншот сайта';
    if (lightboxTitle) lightboxTitle.textContent = button.dataset.title ?? 'Предпросмотр сайта';
    lightbox.showModal();
  });
});

closeButton?.addEventListener('click', () => lightbox?.close());
lightbox?.addEventListener('click', (event) => {
  if (event.target === lightbox) lightbox.close();
});
lightbox?.addEventListener('close', () => {
  if (lightboxImage) lightboxImage.removeAttribute('src');
});

const year = document.querySelector('#year');
if (year) year.textContent = String(new Date().getFullYear());
