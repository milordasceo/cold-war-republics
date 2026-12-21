const el = (tag, text, cls) => {
  const node = document.createElement(tag);
  node.textContent = text;
  if (cls) node.className = cls;
  return node;
};
const byId = (id) => document.getElementById(id);
function link(hash, text, cls) {
  const a = el('a', text, cls);
  a.href = '#' + hash;
  return a;
}
const chapters = [...document.querySelectorAll('#book article')];
const title = (page) => page.querySelector('h1').textContent;
const groups = [...new Set(chapters.map((page) => page.dataset.group))];
const tools = { contents: byId('catalog'), search: byId('lookup'), review: byId('questions') };
const statuses = new Map([
  ['Согласовано.', 'agreed'],
  ['Предложение.', 'idea'],
  ['Согласовать.', 'decide'],
  ['Проверить.', 'test'],
  ['Отложено.', 'later'],
]);
const issues = [];
const paragraphs = [];
const normalize = (s) => s.toLowerCase().replaceAll('ё', 'е').replace(/\s+/g, ' ').trim();

for (const group of groups) {
  const section = el('div', '', 'group');
  section.append(el('h2', group));
  for (const page of chapters.filter((p) => p.dataset.group === group)) {
    const chapter = page.querySelector('.chapter');
    section.append(link(page.id, title(page)));
    const num = chapters.indexOf(page) + 1;
    const label = `${group} · ${num} из ${chapters.length}`;
    page.prepend(link('contents', label, 'breadcrumb'));
    const headings = chapter.querySelectorAll('h2');
    const outline = el('details', '', 'outline');
    outline.append(el('summary', 'В этой главе'));
    let sub = 0;
    for (const [i, node] of [...chapter.querySelectorAll('p,h2,li')].entries()) {
      node.id = `${page.id}-p${i}`;
      const text = node.textContent;
      paragraphs.push({ page, node, text, key: normalize(text) });
      if (node.tagName === 'H2') {
        sub++;
        node.id = `${page.id}-s${sub}`;
        outline.append(link(node.id, text));
      }
      const status = node.querySelector(':scope > strong:first-child')?.textContent;
      if (!statuses.has(status)) continue;
      const kind = statuses.get(status);
      node.classList.add('note', kind);
      if (['decide', 'test', 'later'].includes(kind)) {
        const item = { page, node, kind, label: status.slice(0, -1), text: text.slice(status.length).trim() };
        issues.push(item);
        outline.append(link(node.id, item.label));
      }
    }
    if (page.id !== 'intro' && headings.length) chapter.firstElementChild.after(outline);
    const refs = new Set([...chapter.querySelectorAll('a')].map((a) => a.hash.slice(1)));
    const related = chapters.filter((p) => refs.has(p.id) && p !== page);
    if (related.length) {
      const nav = el('nav', '', 'related');
      nav.setAttribute('aria-label', 'Связанные главы');
      nav.append(el('h2', 'Связанные главы'));
      for (const p of related) nav.append(link(p.id, title(p)));
      chapter.after(nav);
    }
  }
  byId('toc').append(section);
  tools.contents.append(section.cloneNode(true));
}
byId('intro').querySelector('.chapter p').after(byId('cover').content.cloneNode(true));
byId('multiplayer-time').querySelector('.chapter ul').after(byId('clocks').content.cloneNode(true));
const map = byId('neighbors').content.cloneNode(true);
const seats = map.querySelector('.seats');
const selected = map.querySelector('output');
const number = (i) => String(i + 1).padStart(2, '0');
function choose(i) {
  const neighbors = [];
  for (const [j, b] of [...seats.children].entries()) {
    const d = Math.abs(i - j);
    const near = d === 5 || (Math.floor(i / 5) === Math.floor(j / 5) && (d === 1 || d === 4));
    b.setAttribute('aria-pressed', String(i === j));
    b.classList.toggle('adjacent', near);
    if (near) neighbors.push(number(j));
  }
  selected.textContent = `У ${number(i)} соседи: ${neighbors.join(', ')}.`;
}
for (let i = 0; i < 15; i++) {
  const human = [0, 7, 14].includes(i);
  const b = el('button', number(i), human ? 'human' : '');
  b.setAttribute('aria-label', `Республика ${number(i)}, ${human ? 'игрок' : 'бот'}`);
  b.onclick = () => choose(i);
  seats.append(b);
}
choose(7);
byId('multiplayer-map').querySelector('.idea').after(map);
const shortcuts = el('div', '', 'shortcuts');
shortcuts.append(link('vision-onboarding', 'Первая сессия'), link('roadmap-questions', 'Дорожная карта'));
tools.contents.querySelector('h1').after(shortcuts);

function entry(item, prefix, text) {
  const a = link(item.node.id, '', 'result');
  a.append(el('strong', prefix), el('span', text));
  return a;
}
const query = byId('query');
function search() {
  const q = normalize(query.value);
  const list = byId('matches');
  list.replaceChildren();
  if (!q) {
    byId('count').textContent = 'Примеры запросов';
    for (const term of ['Победа', 'Уголь', 'Оборона', 'Бот', 'Таможня']) {
      const b = el('button', term);
      b.type = 'button';
      b.onclick = () => {
        query.value = term;
        search();
        query.focus();
      };
      list.append(b);
    }
    return;
  }
  const words = q.split(' ');
  for (const page of chapters) {
    const heading = normalize(title(page));
    const hit = paragraphs.find((p) => p.page === page && words.every((w) => p.key.includes(w)));
    if (!hit && !words.every((w) => heading.includes(w))) continue;
    const item = hit || { node: page, text: page.querySelector('.chapter p').textContent };
    const start = Math.max(0, normalize(item.text).indexOf(words[0]) - 50);
    const result = entry(
      item,
      title(page),
      (start ? '…' : '') + item.text.slice(start, start + 190) + (item.text.length > start + 190 ? '…' : ''),
    );
    if (heading.includes(q)) list.prepend(result);
    else list.append(result);
  }
  byId('count').textContent = list.childElementCount
    ? `Найдено глав: ${list.childElementCount}`
    : 'Совпадений нет. Попробуйте часть слова, например «патрул».';
}
query.addEventListener('input', search);
const kind = byId('kind'),
  domain = byId('domain');
kind.add(new Option('Все статусы', ''));
for (const [label, value] of statuses) {
  const n = issues.filter((i) => i.kind === value).length;
  if (n) kind.add(new Option(`${label.slice(0, -1)} (${n})`, value));
}
domain.add(new Option('Все разделы', ''));
for (const group of groups) domain.add(new Option(group, group));
function review() {
  const list = byId('queue');
  list.replaceChildren();
  for (const issue of issues) {
    if (kind.value && issue.kind !== kind.value) continue;
    if (domain.value && issue.page.dataset.group !== domain.value) continue;
    const a = entry(issue, title(issue.page), issue.text);
    a.prepend(el('small', issue.label, issue.kind));
    list.append(a);
  }
  byId('total').textContent = list.childElementCount
    ? `Пунктов: ${list.childElementCount}`
    : 'Таких пунктов в этом разделе нет. Выберите другой статус.';
}
kind.onchange = domain.onchange = review;
review();
search();

const turn = byId('turn');
const pages = [...chapters, ...Object.values(tools)];
const reading = byId('reading');
const progress = byId('progress');
function updateProgress() {
  const length = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${length > 0 ? scrollY / length : 0})`;
}
// Restore the reading position when returning from a linked chapter or a long result list.
const positions = new Map();
history.scrollRestoration = 'manual';
let visit = Date.now();
let visitId = null;
window.addEventListener('popstate', () => {
  if (visitId !== null) positions.set(visitId, window.scrollY);
});
function show() {
  const key = location.hash.slice(1) || 'intro';

  const target = byId(key);
  const restore = history.state?.guideId;
  visitId = history.state?.guideId || String(++visit);
  history.replaceState({ guideId: visitId }, '');
  const page = Object.hasOwn(tools, key) ? tools[key] : target?.closest('article') || chapters[0];
  for (const p of pages) p.hidden = p !== page;
  const index = chapters.indexOf(page);
  document.title = title(page) + ' · Cold War Republics';
  turn.replaceChildren();
  if (index > 0) turn.append(link(chapters[index - 1].id, 'Назад: ' + title(chapters[index - 1])));
  const next = index >= 0 ? chapters[index + 1] : null;
  if (next) turn.append(link(next.id, 'Далее: ' + title(next)));
  else if (page !== tools.contents) turn.append(link('contents', 'К оглавлению'));
  for (const a of document.querySelectorAll('header a, aside a')) {
    if (a.hash.slice(1) === (index < 0 ? key : page.id)) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  }
  const sidebar = document.querySelector('.side');
  const current = sidebar.querySelector('[aria-current]');
  if (current) sidebar.scrollTop = current.offsetTop - sidebar.clientHeight / 2;
  const point = page.contains(target) && page !== target ? target : null;
  const focus = page === tools.search ? query : point || page.querySelector('h1');
  if (point) point.tabIndex = -1;
  focus.focus({ preventScroll: true });
  if (restore && positions.has(restore)) window.scrollTo(0, positions.get(restore));
  else if (point) point.scrollIntoView();
  else window.scrollTo(0, 0);
  updateProgress();
}
window.addEventListener('hashchange', show);
window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('resize', updateProgress);
reading.addEventListener('toggle', updateProgress, true);
document.addEventListener('click', (event) => {
  const a = event.target.closest('a[href^="#"]');
  if (a?.hash === '#reading') {
    event.preventDefault();
    reading.focus();
    window.scrollTo(0, 0);
    return;
  }
  if (a && a.hash === location.hash && !event.ctrlKey && !event.metaKey) {
    event.preventDefault();
    if (a.hash === '#search') query.focus();
    else if (byId(a.hash.slice(1))?.closest('.chapter')) byId(a.hash.slice(1)).scrollIntoView();
    else window.scrollTo(0, 0);
  }
});
show();
