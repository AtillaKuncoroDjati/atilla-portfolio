import { t, translateTree } from './i18n.js';
import { enhanceMotion } from './motion-ui.js';
export { enhanceMotion } from './motion-ui.js';
const root = document.documentElement;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
export const motionEnabled = () => !reducedMotion.matches;

const portraitTilt = document.querySelector('#portrait-tilt');
let focusAnimation;
let tiltFrame = 0;
function resetTilt() {
  cancelAnimationFrame(tiltFrame);
  portraitTilt.style.setProperty('--tilt-x', '0deg');
  portraitTilt.style.setProperty('--tilt-y', '0deg');
}
function syncMotion() {
  const enabled = motionEnabled();
  root.dataset.motion = enabled ? 'on' : 'off';
  if (!enabled) {
    focusAnimation?.cancel(); resetTilt();
    document.querySelectorAll('.reveal-pending').forEach(node => node.classList.add('is-revealed'));
  }
}
reducedMotion.addEventListener('change', syncMotion);
syncMotion();

const focusAreas = {
  web: { role: 'WEB DEVELOPMENT', text: 'Dari antarmuka hingga alur aplikasi. Saya membangun website dengan HTML, CSS, JavaScript, React, PHP, dan Laravel.', label: 'Lihat proyek web ↗', href: '#karya', category: 'web' },
  design: { role: 'UI/UX DESIGN', text: 'Berangkat dari kebutuhan pengguna. Saya merancang user flow, wireframe, dan prototipe, lalu menguji kemudahannya dengan SUS.', label: 'Lihat pengalaman UI/UX ↗', href: '#rekam-jejak', category: '' },
  data: { role: 'DATA EXPLORATION', text: 'Mencari pola di balik angka. Saya mengeksplorasi data dengan Python, SQL, dan Jupyter, termasuk klasifikasi banjir Jakarta.', label: 'Lihat eksplorasi data ↗', href: '#karya', category: 'data' }
};
function setFocus(button, animate = true) {
  const focus = focusAreas[button.dataset.focus];
  document.querySelectorAll('[data-focus]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  document.querySelector('#focus-summary').textContent = focus.text;
  document.querySelector('#portrait-role').textContent = focus.role;
  const link = document.querySelector('#focus-link');
  link.textContent = focus.label; link.href = focus.href; link.dataset.category = focus.category;
  translateTree(document.querySelector('.focus-copy'));
  focusAnimation?.cancel();
  if (animate && motionEnabled()) focusAnimation = document.querySelector('.focus-copy').animate([{opacity: 0, transform: 'translateX(-12px)'}, {opacity: 1, transform: 'translateX(0)'}], {duration: 280, easing: 'ease-out'});
}
document.querySelectorAll('[data-focus]').forEach(button => button.addEventListener('click', () => setFocus(button)));
document.querySelector('#focus-link').addEventListener('click', event => {
  const category = event.currentTarget.dataset.category;
  if (category) document.dispatchEvent(new CustomEvent('portfolio:filter', {detail: category}));
});

const flipButton = document.querySelector('#portrait-flip');
flipButton.addEventListener('click', () => {
  const flipped = flipButton.getAttribute('aria-expanded') !== 'true';
  document.querySelector('#portrait-flipper').classList.toggle('is-flipped', flipped);
  document.querySelector('#portrait-front').setAttribute('aria-hidden', String(flipped));
  document.querySelector('#portrait-back').setAttribute('aria-hidden', String(!flipped));
  flipButton.setAttribute('aria-expanded', String(flipped));
  document.querySelector('#portrait-flip-label').textContent = t(flipped ? 'LIHAT FOTO' : 'KENALI SAYA');
  resetTilt();
});
portraitTilt.addEventListener('pointermove', event => {
  if (!motionEnabled() || !finePointer.matches || event.pointerType === 'touch') return;
  const bounds = portraitTilt.getBoundingClientRect();
  const x = Math.max(-.5, Math.min(.5, (event.clientX - bounds.left) / bounds.width - .5));
  const y = Math.max(-.5, Math.min(.5, (event.clientY - bounds.top) / bounds.height - .5));
  cancelAnimationFrame(tiltFrame);
  tiltFrame = requestAnimationFrame(() => {
    portraitTilt.style.setProperty('--tilt-x', `${-y * 9}deg`);
    portraitTilt.style.setProperty('--tilt-y', `${x * 9}deg`);
  });
});
portraitTilt.addEventListener('pointerleave', resetTilt);
finePointer.addEventListener('change', resetTilt);

let scrollFrame = 0;
let activeSectionId;
const siteHeader = document.querySelector('.site-header');
const navigationSections = [...document.querySelectorAll('main > section[id]')];
function updateActiveNavigation(atBottom) {
  const readingLine = Math.max(siteHeader.offsetHeight + 24, innerHeight * .25);
  const sections = navigationSections.filter(section => !section.hidden);
  let active = sections[0];
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= readingLine) active = section;
  }
  if (atBottom) active = sections.at(-1);
  if (!active || active.id === activeSectionId) return;
  activeSectionId = active.id;
  document.querySelectorAll('.nav-link,.nav-contact,.navigation-links a').forEach(link => {
    if (link.hash === '#' + activeSectionId) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
function updateProgress() {
  const length = document.documentElement.scrollHeight - innerHeight;
  const progress = length > 0 ? Math.min(1, Math.max(0, scrollY / length)) : 0;
  const jumpTop = document.querySelector('#jump-top');
  const jumpBottom = document.querySelector('#jump-bottom');
  if (jumpTop && jumpBottom) {
    jumpTop.hidden = scrollY < 240;
    jumpBottom.hidden = length <= 0 || scrollY >= length - 120;
  }
  updateActiveNavigation(length > 0 && scrollY >= length - 2);
  document.querySelector('#reading-progress').style.transform = `scaleX(${progress})`;
  siteHeader.classList.toggle('is-scrolled', scrollY > 40);
  scrollFrame = 0;
}
function scheduleProgress() { if (!scrollFrame) scrollFrame = requestAnimationFrame(updateProgress); }
addEventListener('scroll', scheduleProgress, {passive: true});
addEventListener('resize', scheduleProgress);
if ('ResizeObserver' in window) new ResizeObserver(scheduleProgress).observe(document.body);
const jumpTop = document.querySelector('#jump-top');
const jumpBottom = document.querySelector('#jump-bottom');
const updateJumpLabels = () => {
  for (const button of [jumpTop, jumpBottom]) {
    if (!button) continue;
    const label = t(button === jumpTop ? 'Ke atas' : 'Ke bawah');
    button.setAttribute('aria-label', label);
    button.title = label;
  }
};
jumpTop?.addEventListener('click', () => window.scrollTo({top: 0, behavior: motionEnabled() ? 'smooth' : 'auto'}));
jumpBottom?.addEventListener('click', () => window.scrollTo({top: document.documentElement.scrollHeight, behavior: motionEnabled() ? 'smooth' : 'auto'}));
updateJumpLabels();
updateProgress();
enhanceMotion();
document.addEventListener('languagechange', () => {
  setFocus(document.querySelector('[data-focus][aria-pressed=true]'), false);
  document.querySelector('#portrait-flip-label').textContent = t(flipButton.getAttribute('aria-expanded') === 'true' ? 'LIHAT FOTO' : 'KENALI SAYA');
  updateJumpLabels();
});

const contactForm = document.querySelector('#contact-form');
contactForm?.addEventListener('submit', event => {
  event.preventDefault();
  const values = new FormData(contactForm);
  const name = String(values.get('name') || '').trim();
  const email = String(values.get('email') || '').trim();
  const message = String(values.get('message') || '').trim();
  const subject = `${t('Pesan dari')} ${name}`;
  const body = `${t('Nama')}: ${name}\nEmail: ${email}\n\n${message}`;
  const status = document.querySelector('#contact-form-status');
  status.textContent = t('Pesan disiapkan. Periksa aplikasi email kamu untuk mengirimkannya.');
  window.location.href = `mailto:atillakuncoro01@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
