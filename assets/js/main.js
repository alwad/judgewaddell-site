// Mobile menu
const toggle = document.getElementById('nav-toggle');
const nav = document.getElementById('site-nav');
toggle?.addEventListener('click', () => {
  toggle.setAttribute('aria-expanded', nav.classList.toggle('is-open'));
});

// Dropdown
document.querySelectorAll('.site-nav__item--dropdown').forEach(item => {
  const button = item.querySelector('button');
  const set = open => { item.classList.toggle('is-open', open); button.setAttribute('aria-expanded', open); };
  button.addEventListener('click', () => set(!item.classList.contains('is-open')));
  item.addEventListener('keydown', e => { if (e.key === 'Escape') { set(false); button.focus(); } });
  document.addEventListener('click', e => { if (!item.contains(e.target)) set(false); });
});

// Photo viewer
const box = document.getElementById('lightbox');
if (box) {
  const photos = [...document.querySelectorAll('[data-photo]')];
  let index = 0;
  const show = i => {
    index = (i + photos.length) % photos.length;
    box.querySelector('img').src = photos[index].href;
    box.querySelector('img').alt = photos[index].querySelector('img').alt;
    box.querySelector('p').textContent = `${index + 1} of ${photos.length}`;
  };
  photos.forEach((a, i) => a.addEventListener('click', e => { e.preventDefault(); show(i); box.showModal(); }));
  box.addEventListener('click', e => {
    const step = e.target.dataset.step;
    if (step) show(index + Number(step));
    else if (e.target === box || 'close' in e.target.dataset) box.close();
  });
  box.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') show(index + 1);
    if (e.key === 'ArrowLeft') show(index - 1);
  });
}
