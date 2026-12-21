const menu = document.querySelector('#menu');
const openButton = document.querySelector('#open-menu');
const chapters = [...document.querySelectorAll('main article')];
const links = document.querySelector('#links');
const blurbs = {
  'chto-eto': 'Три игры в одной и чего здесь нет',
  'chto-delaesh': 'Хозяйство, люди, торговля и граница',
  'odin-zahod': 'За три часа: стройка, выпуск и граница',
  'start-i-karta': 'Три игрока, пятнадцать стран, одна земля',
  vremya: 'Реальные дни и скорость дел',
  polosa: 'Где строят оба и где стоит таможня',
  'dvizhenie-i-zahvat': 'Договор, сила и торг за людей',
  'obzor-i-tajnye-puti': 'Схема чужой страны и дорогой обход',
  hozyaistvo: 'От руды к изделию и первая торговля',
  zhizn: 'Еда, лечение, отъезд и законы',
  otnosheniya: 'Блок, компьютерный сосед и отсутствие',
  davlenie: 'Пехота без танков и отдельные операции',
  'cel-i-obuchenie': 'Далёкая победа и первый посёлок',
  'chto-ne-soshlos': 'Что отменено и что ещё выбрать'
};
function shut(force, restoreFocus) {
  menu.hidden = force !== false;
  openButton.setAttribute('aria-expanded', String(!menu.hidden));
  openButton.textContent = menu.hidden ? 'Содержание' : 'Закрыть';
  if (menu.hidden && restoreFocus) openButton.focus();
}
openButton.onclick = () => shut(!menu.hidden, !menu.hidden);
document.querySelector('#close-menu').onclick = () => shut(true, true);
menu.onclick = (event) => { if (event.target === menu) shut(true, true); };
for (const chapter of chapters) {
  const title = chapter.querySelector('h1').textContent;
  const link = document.createElement('a');
  link.href = '#' + chapter.id;
  link.innerHTML = `<strong>${title}</strong><small>${blurbs[chapter.id] || ''}</small>`;
  link.onclick = () => shut(true, false);
  links.append(link);
}
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !menu.hidden) shut(true, true);
});
const map = document.querySelector('#seats');
if (map) {
  const out = document.querySelector('#seat-out');
  const buttons = [];
  const label = (n) => String(n + 1).padStart(2, '0');
  const choose = (index) => {
    const near = [];
    buttons.forEach((button, other) => {
      const sameRow = Math.floor(index / 5) === Math.floor(other / 5);
      const side = sameRow && (Math.abs(index - other) === 1 || Math.abs(index - other) === 4);
      const linked = Math.abs(index - other) === 5;
      const isNear = side || linked;
      button.classList.toggle('near', isNear);
      button.setAttribute('aria-pressed', String(other === index));
      if (isNear) near.push(label(other));
    });
    out.textContent = `У республики ${label(index)} соседи ${near.join(', ')}.`;
  };
  for (let i = 0; i < 15; i++) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label(i);
    const human = [0, 7, 14].includes(i);
    if (human) button.classList.add('human');
    button.setAttribute('aria-label', `Республика ${label(i)}, ${human ? 'человек' : 'компьютер'}`);
    button.onclick = () => choose(i);
    buttons.push(button);
    map.append(button);
  }
  choose(7);
}
const observer = new IntersectionObserver((entries) => {
  const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
  if (!visible) return;
  for (const link of links.children) link.toggleAttribute('aria-current', link.hash === '#' + visible.target.id);
}, { rootMargin: '-20% 0px -60% 0px' });
chapters.forEach((chapter) => observer.observe(chapter));
