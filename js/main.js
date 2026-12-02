document.documentElement.classList.add('js');
const $ = s => document.querySelector(s);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
const validUrl = u => typeof u === 'string' && /^https?:\/\//i.test(u.trim());

// Theme toggle
$('#theme').onclick = () => {
  const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem('theme', t); } catch (e) {}
};
// Mobile menu
const menu = $('#menu'), burger = $('#burger');
burger.onclick = () => burger.setAttribute('aria-expanded', menu.classList.toggle('open'));
menu.onclick = e => { if (e.target.tagName === 'A') { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); } };
$('#year').textContent = new Date().getFullYear();

// Rotating tagline
const roles = ['Software Engineer', 'Python Developer', 'AI/ML Enthusiast', 'Automation Developer'];
let ri = 0;
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  setInterval(() => {
    const r = $('#role'); r.classList.add('out');
    setTimeout(() => { ri = (ri + 1) % roles.length; r.textContent = roles[ri]; r.classList.remove('out'); }, 350);
  }, 2600);
}

// Projects: everything below is driven by data/projects.json
let projects = [], current = 'All';
function card(p, small) {
  const c = el('article', 'card proj' + (small ? ' small' : ''));
  const th = el('div', 'thumb');
  if (p.image) {
    const img = el('img'); img.src = p.image; img.alt = p.name + ' screenshot'; img.loading = 'lazy';
    img.onerror = () => { img.remove(); th.textContent = (p.name || '?')[0]; };
    th.append(img);
  } else th.textContent = (p.name || '?')[0];
  const b = el('div', 'body');
  const pub = p.status === 'published';
  const meta = el('div', 'meta'); meta.append(el('span', '', p.category || ''), el('span', 'status' + (pub ? ' pub' : ''), pub ? 'Published' : 'Coming soon'));
  b.append(meta, el('h3', '', p.name || 'Untitled project'));
  if (p.description) b.append(el('p', '', p.description));
  if (Array.isArray(p.technologies) && p.technologies.length) {
    const ul = el('ul', 'chips'); p.technologies.forEach(t => ul.append(el('li', '', t))); b.append(ul);
  }
  const btns = el('div', 'btns');
  if (validUrl(p.github)) { const a = el('a', 'btn', 'GitHub'); a.href = p.github; a.target = '_blank'; a.rel = 'noopener'; btns.append(a); }
  if (validUrl(p.liveDemo)) { const a = el('a', 'btn', 'Live Demo'); a.href = p.liveDemo; a.target = '_blank'; a.rel = 'noopener'; btns.append(a); }
  if (!btns.children.length) btns.append(el('span', 'note', 'Repository being prepared'));
  b.append(btns); c.append(th, b); return c;
}
function render() {
  const list = projects.filter(p => current === 'All' || p.category === current);
  const f = $('#featured'), c = $('#catalogue');
  f.replaceChildren(...list.filter(p => p.featured).map(p => card(p, false)));
  c.replaceChildren(...list.filter(p => !p.featured).map(p => card(p, true)));
  document.querySelector('.cat-title').hidden = !c.children.length;
  document.querySelectorAll('#filters button').forEach(x => x.setAttribute('aria-pressed', x.textContent === current));
}
fetch('data/projects.json').then(r => { if (!r.ok) throw 0; return r.json(); }).then(data => {
  projects = Array.isArray(data) ? data : [];
  const f = $('#filters');
  ['All', ...new Set(projects.map(p => p.category).filter(Boolean))].forEach(cat => {
    const b = el('button', '', cat); b.type = 'button'; b.onclick = () => { current = cat; render(); }; f.append(b);
  });
  render();
}).catch(() => {
  $('#featured').append(el('p', 'note', 'Projects could not be loaded. If you opened this file directly from your computer, run it with a local server (see README) or publish it online.'));
});

// Gentle reveal on scroll
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .05 });
  document.querySelectorAll('section.wrap:not(.hero)').forEach(s => { s.classList.add('reveal'); io.observe(s); });
}
