const profile = { email: 'julie.lo0623@gmail.com', instagram: 'jusli0724' };
const spreads = Array.from({ length: 8 }, (_, i) => {
  const number = String(i + 1).padStart(2, '0');
  return {
    left: `pages-${number}_2.jpg`,
    right: `pages-${number}_1.jpg`,
    previewLeft: `pages-preview-${number}_2.jpg`,
    previewRight: `pages-preview-${number}_1.jpg`
  };
});
const grid = document.querySelector('#projectGrid');
const cards = [
  { project: 'picture', title: '山', category: '繪本', cover: 'pages-preview-08_2.jpg' },
  { project: 'story', title: '一把劍的故事', category: '敘事海報', cover: 'asset-story-cover.jpg' }
];
cards.forEach((item, index) => {
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'project-card';
  card.dataset.project = item.project;
  const cover = document.createElement('span');
  cover.className = 'card-cover';
  const image = document.createElement('img');
  image.src = item.cover;
  image.alt = '';
  image.loading = 'lazy';
  cover.append(image);
  const meta = document.createElement('span');
  meta.className = 'card-meta';
  const title = document.createElement('span');
  title.className = 'card-title';
  title.textContent = item.title;
  const category = document.createElement('span');
  category.className = 'card-category';
  category.textContent = item.category;
  const arrow = document.createElement('span');
  arrow.className = 'card-arrow';
  arrow.textContent = '↗';
  arrow.setAttribute('aria-hidden', 'true');
  meta.append(title, category);
  if (item.project !== 'story') meta.append(arrow);
  card.append(cover, meta);
  grid.append(card);
});
const about = document.querySelector('#about');
const detail = document.querySelector('#detail');
const image = document.querySelector('#detailImage');
const viewport = document.querySelector('#lightboxViewport');
const prev = document.querySelector('#prev');
const next = document.querySelector('#next');
const zoomControls = document.querySelector('#lightboxZoom');
const pages = [
  'pages-08_2.jpg',
  ...spreads.slice(0, 7).flatMap(spread => [spread.right, spread.left]),
  'pages-08_1.jpg'
];
let currentProject = 'picture';
let currentIndex = 0;
let zoom = 1;

document.querySelector('#aboutOpen').addEventListener('click', () => about.showModal());
document.querySelectorAll('[data-close]').forEach(button => {
  button.addEventListener('click', () => document.getElementById(button.dataset.close).close());
});
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
});
function sizeImage() {
  if (!image.naturalWidth) return;
  const fit = Math.min(viewport.clientWidth / image.naturalWidth, viewport.clientHeight / image.naturalHeight, 1);
  const displayScale = currentProject === 'picture' ? 0.8 : 1;
  image.style.width = image.naturalWidth * fit * zoom * displayScale + 'px';
  image.style.height = image.naturalHeight * fit * zoom * displayScale + 'px';
  viewport.classList.toggle('zoomed', zoom > 1);
  viewport.scrollLeft = (viewport.scrollWidth - viewport.clientWidth) / 2;
  viewport.scrollTop = (viewport.scrollHeight - viewport.clientHeight) / 2;
}
function showImage(index) {
  const picture = currentProject === 'picture';
  currentIndex = Math.max(0, Math.min(index, picture ? pages.length - 1 : 0));
  image.alt = picture ? '山，第 ' + (currentIndex + 1) + ' 張' : '一把劍的故事';
  image.src = picture ? pages[currentIndex] : 'asset-A1.jpg';
  prev.hidden = !picture;
  next.hidden = !picture;
  prev.disabled = currentIndex === 0;
  next.disabled = false;
  zoomControls.hidden = picture;
  zoom = 1;
}
image.addEventListener('load', sizeImage);
document.querySelectorAll('[data-project]').forEach(button => {
  button.addEventListener('click', () => {
    currentProject = button.dataset.project;
    detail.showModal();
    showImage(0);
    if (image.complete) image.dispatchEvent(new Event('load'));
  });
});
prev.addEventListener('click', () => showImage(currentIndex - 1));
next.addEventListener('click', () => showImage((currentIndex + 1) % pages.length));
detail.addEventListener('keydown', event => {
  if (currentProject !== 'picture') return;
  if (event.key === 'ArrowLeft') { event.preventDefault(); showImage(currentIndex - 1); }
  if (event.key === 'ArrowRight') { event.preventDefault(); showImage((currentIndex + 1) % pages.length); }
});


document.querySelector('#zoomIn').addEventListener('click', () => { zoom = Math.min(3, zoom === 1 ? 1.5 : 3); sizeImage(); });
document.querySelector('#zoomOut').addEventListener('click', () => { zoom = zoom > 1.5 ? 1.5 : 1; sizeImage(); });
let drag = null;
viewport.addEventListener('pointerdown', event => {
  if (zoom <= 1 || event.button !== 0) return;
  drag = { x: event.clientX, y: event.clientY, left: viewport.scrollLeft, top: viewport.scrollTop };
  viewport.setPointerCapture(event.pointerId);
});
viewport.addEventListener('pointermove', event => {
  if (!drag) return;
  viewport.scrollLeft = drag.left - (event.clientX - drag.x);
  viewport.scrollTop = drag.top - (event.clientY - drag.y);
});
['pointerup', 'pointercancel', 'lostpointercapture'].forEach(type => viewport.addEventListener(type, () => { drag = null; }));
window.addEventListener('resize', () => { if (detail.open) sizeImage(); });
const contact = document.querySelector('#contactDetails');
const instagramLink = document.createElement('a');
instagramLink.href = 'https://www.instagram.com/' + profile.instagram.replace(/^@/, '') + '/';
instagramLink.textContent = 'IG: @' + profile.instagram.replace(/^@/, '');
instagramLink.target = '_blank';
instagramLink.rel = 'noopener';
const emailLink = document.createElement('a');
emailLink.href = 'mailto:' + profile.email;
emailLink.textContent = profile.email;
contact.append(instagramLink, emailLink);
/* Add completed work to the matching period. Each item uses src and alt. */
const completedWork = [
  [], // 01–02
  [], // 03–04
  [], // 05–06
  [], // 07–08
  [], // 09–10
  [], // 11
  []  // 12
];

document.querySelectorAll('.plan-list > div').forEach((row, index) => {
  const work = completedWork[index] || [];
  const lock = document.createElement('button');
  lock.type = 'button';
  lock.className = 'plan-lock';
  lock.disabled = work.length === 0;
  lock.setAttribute('aria-label', work.length ? '展開或收合完成作品' : '尚無完成作品');
  const shackle = work.length
    ? '<path d="M8 10V7a4 4 0 0 1 7.7-1.5"/>'
    : '<path d="M8 10V7a4 4 0 0 1 8 0v3"/>';
  lock.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + shackle + '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M12 14v3"/></svg>';
  row.append(lock);
  if (!work.length) return;
  const panel = document.createElement('div');
  panel.className = 'plan-work';
  panel.id = 'plan-work-' + index;
  panel.hidden = true;
  work.forEach(item => {
    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.alt || '';
    img.loading = 'lazy';
    panel.append(img);
  });
  lock.setAttribute('aria-controls', panel.id);
  lock.setAttribute('aria-expanded', 'false');
  lock.addEventListener('click', () => {
    panel.hidden = !panel.hidden;
    lock.setAttribute('aria-expanded', String(!panel.hidden));
  });
  row.append(panel);
});
const backToTop = document.querySelector('#backToTop');
function updateBackToTop() { backToTop.hidden = window.scrollY <= 0; }
window.addEventListener('scroll', updateBackToTop, { passive: true });
window.addEventListener('pageshow', updateBackToTop);
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
});
updateBackToTop();