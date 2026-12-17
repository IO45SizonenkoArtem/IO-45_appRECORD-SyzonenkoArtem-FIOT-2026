// Звітний документ: показ одного розділу в «місці виведення інформації»,
// перехід за меню-«овалами» і кнопками, збільшення скріншотів.

document.documentElement.classList.add('js');

const sections = [...document.querySelectorAll('.report-section')];
const menu = document.querySelector('.section-menu');
const pills = [...document.querySelectorAll('.pill')];
const pager = document.querySelector('.pager');
const output = document.querySelector('#output');

function showSection(id, { focus = false } = {}) {
  const index = Math.max(0, sections.findIndex((section) => section.id === id));
  const current = sections[index];

  sections.forEach((section) => section.classList.toggle('is-active', section === current));
  pills.forEach((pill) => {
    if (pill.hash === `#${current.id}`) pill.setAttribute('aria-current', 'true');
    else pill.removeAttribute('aria-current');
  });

  const [prev, next] = pager.querySelectorAll('button');
  prev.disabled = index === 0;
  next.disabled = index === sections.length - 1;

  if (focus) {
    output.focus({ preventScroll: true });
    output.scrollIntoView({ block: 'start' });
  }
}

// Ліве меню: делегування кліку на весь список
menu.addEventListener('click', (event) => {
  const toggle = event.target.closest('.menu-toggle');
  if (toggle) {
    const open = menu.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    return;
  }

  if (event.target.closest('.pill')) {
    menu.classList.remove('is-open');
    menu.querySelector('.menu-toggle').setAttribute('aria-expanded', 'false');
  }
});

pager.hidden = false;
pager.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-step]');
  if (!button) return;
  const index = sections.findIndex((section) => section.classList.contains('is-active'));
  const target = sections[index + Number(button.dataset.step)];
  if (target) location.hash = target.id;
});

// Посилання #id ведуть або до розділу, або до елемента всередині розділу
function openFromHash() {
  const id = decodeURIComponent(location.hash.slice(1));
  const target = id && document.getElementById(id);
  const section = target ? target.closest('.report-section') : null;
  showSection(section ? section.id : sections[0].id, { focus: Boolean(section) });
  if (target && target !== section) target.scrollIntoView({ block: 'start' });
}

window.addEventListener('hashchange', openFromHash);
openFromHash();

// Збільшення скріншотів у модальному вікні
const dialog = document.querySelector('#zoom-dialog');
const dialogImage = dialog.querySelector('img');

output.addEventListener('click', (event) => {
  const link = event.target.closest('a.zoom');
  if (!link) return;
  event.preventDefault();
  dialogImage.src = link.href;
  dialogImage.alt = link.querySelector('img').alt;
  dialog.showModal();
});

dialog.addEventListener('click', (event) => {
  if (event.target === dialog || event.target.closest('.zoom-close')) dialog.close();
});
