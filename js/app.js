/* Tambulam Agarbathies – premium edition: router, divine logo reveal, hero, journey, legacy. */
{
const TB = window.TB, gsap = window.gsap, ST = window.ScrollTrigger;
gsap.registerPlugin(ST);
const reduce = TB.reduce;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const PHONE = '918555915554';
const wa = t => `https://wa.me/${PHONE}?text=${encodeURIComponent(t)}`;
const P = TB.products, byId = Object.fromEntries(P.map(p => [p.id, p]));
const CAT_THEME = { floral: 'rose', scented: 'lavender', sambrani: 'sandal', loban: 'durga', zipper_pouches: 'talambralu' };
const deep = c => TB.shade(c, -.72);
const themeVars = k => { const t = TB.themes[k] || TB.themes.rose; return `--c1:${t.c1};--c2:${t.c2};--acc:${t.acc}`; };
const notesOf = p => { const n = (p.specs.find(s => /notes/i.test(s[0])) || [])[1]; return n ? n.split(/,\s*/).filter(Boolean) : []; };
const introOf = p => (p.intro.find(x => !x.startsWith('•')) || p.sections[0]?.p[0] || '');
const arrow = '<svg class="arr" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-arrow"/></svg>';
const waIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-wa"/></svg>';
const chars = w => [...w].map(c => c === ' ' ? '<span class="ch">&nbsp;</span>' : `<span class="ch">${esc(c)}</span>`).join('');
const ls = { get(k) { try { return sessionStorage.getItem(k); } catch { return null; } }, set(k, v) { try { sessionStorage.setItem(k, v); } catch {} } };
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];

/* ---------- ornaments ---------- */
function mandalaSVG(cls = '') {
  const C = 200, petals = n => Array.from({ length: n }, (_, i) => `<path class="dr" d="M200 200 Q${C + 26} ${C - 70} 200 ${C - 118} Q${C - 26} ${C - 70} 200 200" transform="rotate(${i * 360 / n} 200 200)"/>`).join('');
  const outer = Array.from({ length: 32 }, (_, i) => `<path class="dr" d="M200 ${C - 150} Q${C + 14} ${C - 166} 200 ${C - 186} Q${C - 14} ${C - 166} 200 ${C - 150}" transform="rotate(${i * 360 / 32} 200 200)"/>`).join('');
  const dots = Array.from({ length: 64 }, (_, i) => { const a = i / 64 * Math.PI * 2; return `<circle cx="${(200 + Math.cos(a) * 194).toFixed(1)}" cy="${(200 + Math.sin(a) * 194).toFixed(1)}" r="1.4" fill="currentColor" stroke="none"/>`; }).join('');
  return `<div class="mandala ${cls}" aria-hidden="true"><svg viewBox="0 0 400 400" fill="none" stroke="currentColor" stroke-width=".7">
    <circle class="dr" cx="200" cy="200" r="40"/><circle class="dr" cx="200" cy="200" r="84"/><circle class="dr" cx="200" cy="200" r="122"/><circle class="dr" cx="200" cy="200" r="150"/><circle class="dr" cx="200" cy="200" r="186"/>
    ${petals(16)}${petals(8)}${outer}${dots}</svg></div>`;
}
const finial = '<svg class="finial" viewBox="0 0 30 50" fill="none" stroke="currentColor" stroke-width="1"><path d="M15 2v6M15 8c-5 0-8 4-8 8s3 6 8 6 8-2 8-6-3-8-8-8Zm-11 18h22M7 26l2 8h12l2-8M10 34v8h10v-8M6 42h18"/></svg>';
const orn = '<svg class="orn" viewBox="0 0 180 18" fill="none" stroke="currentColor" stroke-width=".8" aria-hidden="true"><path d="M0 9h70M110 9h70"/><path d="M90 1l8 8-8 8-8-8z"/><path d="M90 5l4 4-4 4-4-4z" fill="currentColor"/><circle cx="76" cy="9" r="1.5" fill="currentColor"/><circle cx="104" cy="9" r="1.5" fill="currentColor"/></svg>';
const dia = '<svg class="dia" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width=".8"><path d="M8 1l7 7-7 7-7-7z"/><path d="M8 5l3 3-3 3-3-3z" fill="currentColor"/></svg>';

/* ---------- BLOOM hero: one fragrance at a time, cut-out pack, silk ribbon, drifting petals ---------- */
const HERO = [
  { pid: 's8', key: 'rose', tone: 'dark', label: 'Divine rose', lines: ['Where every', 'prayer'], em: 'blossoms.', script: 'Rose', img: 'img/hero-cut/rose.webp', bg: ['#a3123f', '#5c0722'], rb: ['#ffd0de', '#ff6f9a'] },
  { pid: 's10', key: 'lavender', tone: 'light', label: 'Calm lavender', lines: ['Calm in', 'every'], em: 'breath.', script: 'Lavender', img: 'img/hero-cut/lavender.webp', bg: ['#f6f1fc', '#ddd0f2'], rb: ['#cbb6f2', '#7b52d9'] },
  { pid: 's12', key: 'sandal', tone: 'light', label: 'Warm sandal', lines: ['A warmth', 'that'], em: 'lingers.', script: 'Sandal', img: 'img/hero-cut/sandal.webp', bg: ['#fcf4ea', '#f1d9bd'], rb: ['#f2c393', '#c0702a'] },
  { pid: 's1', key: 'champa', tone: 'light', label: 'Golden champa', lines: ['Golden', 'blossoms of'], em: 'blessing.', script: 'Champa', img: 'img/hero-cut/champa.webp', bg: ['#fdf8e6', '#f5e3a8'], rb: ['#f7d672', '#d49a00'] },
  { pid: 'f3', key: 'neelam', tone: 'light', label: 'Serene neelam', lines: ['Stillness,', 'in deep'], em: 'blue.', script: 'Neelam', img: 'img/hero-cut/neelam.webp', bg: ['#f0f4fc', '#d3dff5'], rb: ['#9fbaf0', '#2f5bd8'] },
  { pid: 'f2', key: 'durga', tone: 'light', label: 'Royal durga', lines: ['Strength,', 'wrapped in'], em: 'grace.', script: 'Durga', img: 'img/hero-cut/durga.webp', bg: ['#fcf0ec', '#f2cfc4'], rb: ['#f3a08f', '#c62828'] },
  { pid: 's15', key: 'talambralu', tone: 'light', label: 'Talambralu 4 in 1', lines: ['Four flowers,', 'one'], em: 'celebration.', script: 'Talambralu', img: 'img/hero-cut/talambralu.webp', bg: ['#effaf6', '#cdeee2'], rb: ['#8fd9c8', '#0f9f8b'] }
];
const cutOf = p => p.img.replace('img/products/', 'img/cut/');
const ribbonSVG = (cls, d) => `<svg class="bl-ribbon ${cls}" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
  <linearGradient id="rg-${cls}" x1="0" x2="1" y1="0" y2=".2"><stop offset="0" style="stop-color:var(--rb1)" stop-opacity="0"/><stop offset=".18" style="stop-color:var(--rb1)"/><stop offset=".5" style="stop-color:var(--rb2)"/><stop offset=".72" style="stop-color:var(--rb1)"/><stop offset="1" style="stop-color:var(--rb2)" stop-opacity="0"/></linearGradient></defs>
  ${d.map((p, i) => `<path class="rb rb${i}" d="${p}" stroke="url(#rg-${cls})" />`).join('')}</svg>`;
const RIB_BACK = ['M-80 690 C 240 560, 470 830, 760 650 S 1180 380, 1520 470', 'M-80 712 C 250 590, 480 850, 770 672 S 1190 410, 1520 492'];
const RIB_FRONT = ['M640 860 C 820 740, 960 900, 1120 770 S 1380 640, 1540 720'];
const RIB_SWEEP = ['M-200 980 C 200 520, 600 980, 980 520 S 1500 120, 1700 -80'];
function heroSpecs(p) {
  const pick = k => (p.specs.find(s => new RegExp(k, 'i').test(s[0])) || [])[1];
  const rows = [['Fragrance', notesOf(p).join(', ') || TB.cats[p.cat].name.replace(' Agarbathies', '')], ['Burning time', pick('burn')], ['Pack', pick('gram') || pick('pack') || pick('cup')]].filter(r => r[1]);
  return rows.map(r => `<div><dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd></div>`).join('');
}


/* ---------- smooth scroll ---------- */
let lenis = null;
if (!reduce && window.Lenis) {
  lenis = new Lenis({ lerp: 0.085, wheelMultiplier: .9 });
  lenis.on('scroll', ST.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
const toTop = () => { lenis ? lenis.scrollTo(0, { immediate: true, force: true }) : window.scrollTo(0, 0); };
if (reduce) document.body.classList.add('rm');

/* ---------- global ---------- */
const head = $('.site-head');
let lastY = 0;
addEventListener('scroll', () => {
  const y = window.scrollY;
  head.classList.toggle('solid', y > 40);
  head.classList.toggle('hide', y > 320 && y > lastY && !document.body.classList.contains('menu-open'));
  lastY = y;
}, { passive: true });
$('.menu-btn').addEventListener('click', () => {
  const o = document.body.classList.toggle('menu-open');
  $('.menu-btn').setAttribute('aria-expanded', o); $('.menu').setAttribute('aria-hidden', !o);
  o ? lenis?.stop() : lenis?.start();
});
$$('.menu a').forEach(a => a.addEventListener('click', () => { document.body.classList.remove('menu-open'); lenis?.start(); }));

const fine = matchMedia('(hover:hover) and (pointer:fine)').matches && !reduce;
if (fine) {
  const cur = $('.cursor'), ring = $('.c-ring'), dot = $('.c-dot');
  const rx = gsap.quickTo(ring, 'x', { duration: .6, ease: 'power3' }), ry = gsap.quickTo(ring, 'y', { duration: .6, ease: 'power3' });
  const dx = gsap.quickTo(dot, 'x', { duration: .1 }), dy = gsap.quickTo(dot, 'y', { duration: .1 });
  const trail = new TB.Smoke($('#trail'), { rate: 0, size: .5, alpha: .3, rise: .45 });
  let px = 0, py = 0;
  addEventListener('pointermove', e => {
    cur.classList.add('on'); rx(e.clientX); ry(e.clientY); dx(e.clientX); dy(e.clientY);
    if (Math.hypot(e.clientX - px, e.clientY - py) > 16) { trail.emit(e.clientX, e.clientY, 1, .5); px = e.clientX; py = e.clientY; }
  });
  addEventListener('pointerover', e => {
    const t = e.target.closest?.('a,button,.card,.panel,input,select,textarea');
    cur.classList.toggle('view', !!e.target.closest?.('.card,.panel'));
    cur.classList.toggle('big', !!t && !e.target.closest?.('.card,.panel'));
  });
  document.addEventListener('mouseleave', () => cur.classList.remove('on'));
}
function magnetic(root = document) {
  if (!fine) return;
  $$('.magnetic', root).forEach(b => {
    if (b._mag) return; b._mag = 1;
    const x = gsap.quickTo(b, 'x', { duration: .9, ease: 'elastic.out(1,.45)' }), y = gsap.quickTo(b, 'y', { duration: .9, ease: 'elastic.out(1,.45)' });
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * .25); y((e.clientY - r.top - r.height / 2) * .35); });
    b.addEventListener('pointerleave', () => { x(0); y(0); });
  });
}
function tilt(root) {
  if (!fine) return;
  $$('.card', root).forEach(c => {
    const rx = gsap.quickTo(c, 'rotationX', { duration: .9, ease: 'power3' }), ry = gsap.quickTo(c, 'rotationY', { duration: .9, ease: 'power3' });
    gsap.set(c, { transformPerspective: 1100 });
    c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); ry(((e.clientX - r.left) / r.width - .5) * 10); rx(-((e.clientY - r.top) / r.height - .5) * 8); });
    c.addEventListener('pointerleave', () => { rx(0); ry(0); });
  });
}
magnetic();

/* ---------- reveals ---------- */
function splitWords(el) {
  if (el._split) return el._split;
  const walk = node => {
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(w => {
          if (!w) return;
          if (/^\s+$/.test(w)) { frag.append(document.createTextNode(w)); return; }
          const m = document.createElement('span'); m.className = 'line-mask'; m.style.cssText = 'display:inline-block;vertical-align:top';
          const s = document.createElement('span'); s.className = 'wd'; s.style.display = 'inline-block'; s.textContent = w;
          m.append(s); frag.append(m);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && !n.classList.contains('line-mask')) walk(n);
    });
  };
  walk(el);
  return (el._split = $$('.wd', el));
}
function drawSVG(root, sel = '.dr') {
  $$(sel, root).forEach(p => { const L = p.getTotalLength ? Math.ceil(p.getTotalLength()) + 2 : 1200; p.style.strokeDasharray = L; p.style.strokeDashoffset = L; });
}
function reveals(root) {
  if (reduce) return;
  $$('[data-split]', root).forEach(h => {
    const w = splitWords(h);
    gsap.fromTo(w, { yPercent: 105, opacity: 0, filter: 'blur(8px)' }, { yPercent: 0, opacity: 1, filter: 'blur(0px)', duration: 1.6, ease: 'expo.out', stagger: .06, scrollTrigger: { trigger: h, start: 'top 88%' } });
  });
  $$('[data-rv]', root).forEach(el => {
    gsap.fromTo(el, { y: 50, opacity: 0, filter: 'blur(10px)' }, { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1.6, ease: 'expo.out', delay: +(el.dataset.rv || 0), scrollTrigger: { trigger: el, start: 'top 90%' } });
  });
  $$('.rule,[data-line]', root).forEach(el => gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, duration: 1.8, ease: 'expo.inOut', scrollTrigger: { trigger: el, start: 'top 92%' } }));
  $$('.orn', root).forEach(el => { drawSVG(el, 'path'); gsap.to($$('path', el), { strokeDashoffset: 0, duration: 2, ease: 'power2.inOut', stagger: .1, scrollTrigger: { trigger: el, start: 'top 92%' } }); });
  $$('[data-batch]', root).forEach(g => {
    const kids = [...g.children];
    gsap.set(kids, { y: 90, opacity: 0 });
    ST.batch(kids, { start: 'top 94%', onEnter: b => gsap.to(b, { y: 0, opacity: 1, duration: 1.6, ease: 'expo.out', stagger: .12, overwrite: true }) });
  });
  $$('[data-count]', root).forEach(el => {
    const to = +el.dataset.count, from = +(el.dataset.from || 0), o = { v: from };
    el.textContent = from;
    gsap.to(o, { v: to, duration: 2.6, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' }, onUpdate: () => { el.textContent = Math.round(o.v); } });
  });
  $$('.mandala', root).forEach(m => {
    drawSVG(m);
    gsap.to($$('.dr', m), { strokeDashoffset: 0, duration: 3.2, ease: 'power2.inOut', stagger: { amount: 1.6 }, scrollTrigger: { trigger: m.parentElement, start: 'top 85%' } });
  });
}

/* ---------- shared snippets ---------- */
function card(p) {
  const n = notesOf(p).slice(0, 2).join(' · ') || 'Devotional incense', t = TB.themes[p.theme] || TB.themes.rose;
  return `<a class="card" href="#p-${p.id}" style="${themeVars(p.theme)};--p1:${TB.shade(t.c1, .86)};--p2:${TB.shade(t.c1, .62)}">
    <div class="ph"><i class="halo"></i><img src="${cutOf(p)}" alt="${esc(p.name)} pack" loading="lazy"></div>
    <div class="meta"><span class="cat">${esc(TB.cats[p.cat].name)}</span><h3>${esc(p.name)}</h3><span class="notes">${esc(n)}</span><span class="disc">Discover ${arrow}</span></div></a>`;
}
const gsz = w => `min(${Math.round(150 / Math.max(4.6, w.length))}vw,300px)`;
const giant = (word, cls = '') => `<div class="giant ${cls}" style="--gs:${gsz(word)}" aria-hidden="true"><span class="w">${chars(word)}</span></div>`;
function pageHero(theme, label, title, text, word, bg) {
  return `<section class="phero${bg ? ' has-bg' : ''}" style="${themeVars(theme)}" data-theme="${theme}">
    ${bg ? `<img class="phbg" src="${bg}" alt="">` : ''}<canvas class="fx-back"></canvas>${mandalaSVG()}${giant(word)}
    <div class="wrap"><span class="label lt">${label}</span><h1 data-split>${title}</h1>${text ? `<p data-rv=".25">${text}</p>` : ''}</div></section>`;
}
const cta = () => `<section class="cta"><img class="ctabg" src="img/ai/b5-warehouse.webp" alt="" loading="lazy"><canvas class="fx-cta"></canvas><div class="wrap">
  <span class="label lt" style="justify-content:center">Distribution</span>
  <h2 class="h2" data-split>Bring Tambulam <em>to your town</em></h2>
  <p data-rv>Dealers, distributors and wholesalers: partner with Sri Lakshmi Venkateswara Industries and offer families a fragrance they trust.</p>
  <div class="acts" data-rv=".15"><a class="btn btn-gold magnetic" target="_blank" rel="noopener" href="${wa('Hello Tambulam, I would like to become a distributor. Please share the details.')}"><span>Distributor enquiry</span>${arrow}</a><a class="btn btn-line magnetic" href="#contact"><span>Contact us</span></a></div>
</div></section>`;
/* ---------- family legacy: each founder beside their own story ---------- */
const FOUNDERS = [
  { img: 'img/about/father.webp', who: 'B. Chinna Venkata Subbaiah', role: 'Founder of values', yr: 'The Roots', title: 'Where integrity became the beginning',
    story: ['A self-employed entrepreneur guided by discipline and ethics, he began manufacturing and selling turmeric powder under his own brand.', 'His uncompromising honesty earned lasting trust — the moral foundation of the family’s fragrance legacy.'] },
  { img: 'img/about/son.webp', who: 'B. Venkata Seshaphani', role: 'Chairman & Founder, SLVI · leading the business today', yr: '1991 – today', title: 'Vision shaped by market wisdom',
    story: ['Inspired by his father’s integrity, he built Rasam Powder, Sambar Powder and Garam Masala into trusted names across Rayalaseema between 1991 and 1994.', 'In 1996 he founded Sri Lakshmi Venkateswara Industries and created Tambulam Agarbattis, and he leads the company today.'] }
];
const MILES = [
  { y: 'Roots', t: 'Turmeric powder under the family’s own brand' },
  { y: '1991', t: 'Rasam, Sambar & Garam Masala across Rayalaseema' },
  { y: '1996', t: 'SLVI founded with 20 skilled artisans' },
  { y: 'Today', t: '30 fragrances across Andhra Pradesh & Telangana' }
];
const sagaHTML = (head = true) => `<section class="legacy">
  <canvas class="fx-dust"></canvas>
  <div class="wrap">
    ${head ? `<div class="legacy-head"><span class="label lt" style="justify-content:center">The family legacy</span><h2 class="h2" data-split>Two generations, <em>one promise</em></h2>${orn}</div>` : ''}
    <div class="founders">${FOUNDERS.map((f, i) => `<article class="fnd">
      <div class="fpic">${finial}<i class="b2"></i><i class="b1"></i><div class="pf"><img src="${f.img}" alt="${esc(f.who)}" loading="lazy"></div></div>
      <div class="ftext">
        <span class="rn">${ROMAN[i]} · ${esc(f.yr)}</span>
        <h3>${esc(f.title)}</h3>
        <span class="who">${esc(f.who)}</span><span class="role">${esc(f.role)}</span>
        <div class="story">${f.story.map(t => `<p>${esc(t)}</p>`).join('')}</div>
      </div></article>`).join('')}</div>
    <ol class="miles">${MILES.map(m => `<li><b>${esc(m.y)}</b><span>${esc(m.t)}</span></li>`).join('')}</ol>
  </div></section>`;
function sagaInit(root) {
  const sec = $('.legacy', root); if (!sec) return;
  field($('.fx-dust', sec), 'sandal', { kinds: ['dust'], count: 34 });
  if (reduce) return;
  $$('.fnd', sec).forEach(f => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: f, start: 'top 78%' } });
    tl.fromTo($('.fpic', f), { y: 70, opacity: 0, filter: 'blur(14px)' }, { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1.8, ease: 'expo.out' })
      .fromTo($('.pf img', f), { scale: 1.25 }, { scale: 1, duration: 2.4, ease: 'expo.out' }, 0)
      .fromTo($('.rn', f), { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 1.2, ease: 'expo.out' }, .2)
      .fromTo($('h3', f), { opacity: 0, y: 30, filter: 'blur(8px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.4, ease: 'expo.out' }, .3)
      .fromTo($('.who', f), { opacity: 0, clipPath: 'inset(0 100% 0 0)' }, { opacity: 1, clipPath: 'inset(0 0% 0 0)', duration: 1.6, ease: 'power2.inOut' }, .5)
      .fromTo($('.role', f), { opacity: 0 }, { opacity: 1, duration: 1 }, .9)
      .fromTo($$('.story p', f), { opacity: 0, y: 20, filter: 'blur(6px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.3, stagger: .15, ease: 'expo.out' }, .7);
    gsap.fromTo($('.pf img', f), { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: f, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  const ml = $('.miles', sec);
  gsap.fromTo($$('li', ml), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, stagger: .12, ease: 'expo.out', scrollTrigger: { trigger: ml, start: 'top 88%' } });
  gsap.fromTo(ml, { '--line': 0 }, { '--line': 1, duration: 2, ease: 'expo.inOut', scrollTrigger: { trigger: ml, start: 'top 88%' } });
}

/* ---------- the craft: how an agarbatti is made (motion graphic) ---------- */
const CRAFT = [
  { t: 'Bamboo', h: 'A slender beginning', d: 'Thin bamboo sticks are cut, split and cleaned to form the spine of every agarbatti.' },
  { t: 'Masala', h: 'Nature, ground fine', d: 'Wood powder, charcoal and natural binders are blended into a smooth, earthy masala.' },
  { t: 'Rolling', h: 'Rolled by hand', d: 'Each stick is rolled in masala until it is evenly coated, by skilled hands in Tadipatri.' },
  { t: 'Drying', h: 'Rested in open air', d: 'The coated sticks rest and dry until they are firm and ready to hold fragrance.' },
  { t: 'Perfuming', h: 'The soul of the stick', d: 'Dipped in rich blends of rose, sandal, champa and more, the fragrance sinks deep within.' },
  { t: 'Packing', h: 'Sealed fresh', d: 'Packed fresh into Tambulam packs, so every fragrance reaches your mandir intact.' }
];
function craftHTML() {
  const sx = Array.from({ length: 11 }, (_, i) => 330 + i * 14);
  const sticks = sx.map((x, i) => `<line class="cs" x1="${x}" y1="110" x2="${x}" y2="420" data-i="${i}"/>`).join('');
  const grains = Array.from({ length: 26 }, (_, i) => `<circle class="gr" cx="${330 + (i * 37) % 140}" cy="${80 + (i * 23) % 60}" r="${3 + (i % 3) * 1.6}" fill="${['#3a2416', '#6b4428', '#1f1712', '#8a5a33'][i % 4]}"/>`).join('');
  const rack = r => Array.from({ length: 16 }, (_, i) => `<g class="ds"><line x1="${210 + i * 24}" y1="${r}" x2="${210 + i * 24}" y2="${r + 120}" stroke="#d9b27a" stroke-width="3"/><line x1="${210 + i * 24}" y1="${r}" x2="${210 + i * 24}" y2="${r + 96}" stroke="#5a2a14" stroke-width="6" stroke-linecap="round"/></g>`).join('');
  const rays = Array.from({ length: 16 }, (_, i) => `<line x1="660" y1="40" x2="660" y2="8" transform="rotate(${i * 22.5} 660 78)"/>`).join('');
  const swirl = (c, d, k) => `<path class="sw" d="${d}" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round" data-k="${k}"/>`;
  return `<section class="craft dark">
    <div class="cpin">
      <canvas class="fx-dust"></canvas>
      <div class="ccopy">
        <span class="label lt">The craft · how an agarbatti is made</span>
        <div class="cnum"><b>01</b><span>/ 06</span></div>
        <div class="csteps">${CRAFT.map((c, i) => `<div class="cstep"><span class="ct">${c.t}</span><h3>${c.h}</h3><p>${c.d}</p></div>`).join('')}</div>
        <div class="cbar"><i></i></div>
      </div>
      <div class="cstage">
        <div class="cglow"></div>
        <svg class="csvg" viewBox="150 30 520 460" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="cgold" x1="0" x2="1"><stop offset="0" stop-color="#f6e2b0"/><stop offset=".5" stop-color="#d6ae62"/><stop offset="1" stop-color="#a87a34"/></linearGradient>
            <linearGradient id="cbam" x1="0" x2="1"><stop offset="0" stop-color="#9bb15a"/><stop offset=".5" stop-color="#d7d98c"/><stop offset="1" stop-color="#7c8f3e"/></linearGradient>
            <linearGradient id="cliq" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8fb8"/><stop offset=".5" stop-color="#b57cff"/><stop offset="1" stop-color="#e0a030"/></linearGradient>
            <radialGradient id="csun"><stop offset="0" stop-color="#fff3c4"/><stop offset=".6" stop-color="#f2b544"/><stop offset="1" stop-color="#f2b544" stop-opacity="0"/></radialGradient>
            <clipPath id="cvessel"><path d="M330 250 h140 v170 q0 30 -30 30 h-80 q-30 0 -30 -30z"/></clipPath>
          </defs>
          <ellipse cx="400" cy="470" rx="300" ry="22" fill="rgba(0,0,0,.35)"/>
          <g class="st st0">
            <g class="bamboo"><rect x="372" y="90" width="56" height="340" rx="22" fill="url(#cbam)"/><path d="M372 170h56M372 260h56M372 350h56" stroke="#6d7d33" stroke-width="4"/><path d="M428 140q40-30 70-20q-30 20-70 28z" fill="#7c9a3e"/></g>
          </g>
          <g class="sticksAll" stroke="#d9b27a" stroke-width="4" stroke-linecap="round">${sticks}</g>
          <g class="st st1">
            <g class="grains">${grains}</g>
            <path d="M280 330 q120 150 240 0z" fill="url(#cgold)"/><ellipse cx="400" cy="330" rx="120" ry="20" fill="#b98a3e"/>
            <ellipse class="paste" cx="400" cy="336" rx="108" ry="15" fill="#4a2e1c"/>
            <path d="M240 330h320" stroke="url(#cgold)" stroke-width="2" opacity=".6"/>
          </g>
          <g class="st st2">
            <rect x="170" y="330" width="460" height="40" rx="12" fill="#6b4226"/><rect x="170" y="330" width="460" height="10" rx="5" fill="#8a5a33"/>
            <line x1="200" y1="300" x2="600" y2="300" stroke="#d9b27a" stroke-width="6" stroke-linecap="round"/>
            <rect class="coat" x="200" y="292" width="330" height="16" rx="8" fill="#4e2814"/>
            <path class="mot" d="M230 270h80M260 255h60M480 270h80" stroke="url(#cgold)" stroke-width="2" stroke-linecap="round" opacity=".7"/>
          </g>
          <g class="st st3">
            <g class="sun"><circle cx="660" cy="78" r="60" fill="url(#csun)"/><g class="srays" stroke="#f2c460" stroke-width="3" stroke-linecap="round">${rays}</g></g>
            <rect x="196" y="150" width="408" height="6" rx="3" fill="url(#cgold)"/><rect x="196" y="300" width="408" height="6" rx="3" fill="url(#cgold)"/>
            <g class="rack1">${rack(156)}</g><g class="rack2">${rack(306)}</g>
          </g>
          <g class="st st4">
            <path d="M330 250 h140 v170 q0 30 -30 30 h-80 q-30 0 -30 -30z" fill="rgba(255,255,255,.08)" stroke="url(#cgold)" stroke-width="2"/>
            <g clip-path="url(#cvessel)"><rect class="liq" x="320" y="330" width="160" height="140" fill="url(#cliq)" opacity=".85"/></g>
            <g class="dip"><line x1="380" y1="80" x2="380" y2="360" stroke="#d9b27a" stroke-width="4"/><line x1="380" y1="80" x2="380" y2="330" stroke="#4e2814" stroke-width="7" stroke-linecap="round"/><line x1="420" y1="90" x2="420" y2="370" stroke="#d9b27a" stroke-width="4"/><line x1="420" y1="90" x2="420" y2="340" stroke="#4e2814" stroke-width="7" stroke-linecap="round"/></g>
            ${swirl('#ff8fb8', 'M360 240 C330 200 390 170 360 130 C340 100 380 80 370 50', 0)}${swirl('#c9a0ff', 'M400 236 C430 196 370 166 405 126 C430 96 390 76 402 40', 1)}${swirl('#f2c460', 'M440 240 C470 200 420 170 446 130 C466 100 430 80 440 52', 2)}
          </g>
          <g class="st st5">
            <g class="pk"><rect x="300" y="160" width="200" height="270" rx="16" fill="#7a1530"/><rect x="300" y="160" width="200" height="270" rx="16" fill="none" stroke="url(#cgold)" stroke-width="3"/>
            <rect x="320" y="300" width="160" height="110" rx="10" fill="#f8ecd2"/><image href="img/slvi-logo.webp" x="340" y="190" width="120" height="57"/>
            <text x="400" y="282" text-anchor="middle" fill="#f6e2b0" font-family="Cinzel,serif" font-size="26" letter-spacing="4">TAMBULAM</text>
            <text x="400" y="365" text-anchor="middle" fill="#7a1530" font-family="Cormorant Garamond,serif" font-style="italic" font-size="21">Divine Fragrances</text></g>
            <g class="spk" fill="#fff3c4"><path d="M560 150l6 16 16 6-16 6-6 16-6-16-16-6 16-6z"/><path d="M240 210l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/></g>
          </g>
        </svg>
      </div>
      <ol class="crail">${CRAFT.map(c => `<li><span>${c.t}</span></li>`).join('')}</ol>
    </div>
  </section>`;
}
function craftInit(root) {
  const sec = $('.craft', root); if (!sec) return;
  field($('.fx-dust', sec), 'sandal', { kinds: ['dust'], count: 30 });
  const steps = $$('.cstep', sec), rail = $$('.crail li', sec), num = $('.cnum b', sec), N = CRAFT.length;
  let cur = -1;
  const setStep = i => {
    if (i === cur) return; const was = cur; cur = i;
    num.textContent = String(i + 1).padStart(2, '0');
    rail.forEach((l, k) => { l.classList.toggle('on', k === i); l.classList.toggle('done', k < i); });
    steps.forEach((s, k) => s.classList.toggle('on', k === i));
    if (!reduce && was >= 0) gsap.fromTo($$('.ct,h3,p', steps[i]), { y: 28, opacity: 0, filter: 'blur(8px)' }, { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1, stagger: .07, ease: 'expo.out', overwrite: true });
  };
  setStep(0);
  const q = s => $$(s, sec);
  const ST_ = i => $('.st' + i, sec);
  if (reduce) { gsap.set(q('.st'), { opacity: 0 }); gsap.set(q('.st5'), { opacity: 1 }); gsap.set(q('.sticksAll'), { opacity: 0 }); return; }
  const S = q('.cs');
  gsap.set(q('.st'), { opacity: 0 }); gsap.set(ST_(0), { opacity: 1 });
  gsap.set(S, { x: i => 400 - sx(i), opacity: 0 });
  function sx(i) { return 330 + i * 14; }
  gsap.set(q('.gr'), { y: -160, opacity: 0 });
  gsap.set(q('.paste'), { scaleY: .2, transformOrigin: '50% 50%', transformBox: 'fill-box' });
  gsap.set(q('.coat'), { scaleX: 0, transformOrigin: '0% 50%', transformBox: 'fill-box' });
  gsap.set(q('.ds'), { y: -30, opacity: 0 });
  gsap.set(q('.liq'), { y: 40 });
  gsap.set(q('.dip'), { y: -120 });
  q('.sw').forEach(p => { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; });
  gsap.set(q('.pk'), { y: 260, opacity: 0 });
  gsap.set(q('.spk'), { scale: 0, transformOrigin: '50% 50%', transformBox: 'fill-box' });
  const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });
  const swap = (a, b, at) => tl.to(ST_(a), { opacity: 0, duration: .25 }, at).to(ST_(b), { opacity: 1, duration: .25 }, at + .1);
  // 0 bamboo -> splits into sticks
  tl.fromTo(q('.bamboo'), { y: 0 }, { y: -12, duration: .5, ease: 'sine.inOut' }, 0)
    .to(q('.bamboo'), { scaleX: .15, opacity: 0, transformOrigin: '50% 50%', transformBox: 'fill-box', duration: .35 }, .55)
    .to(S, { x: 0, opacity: 1, duration: .4, stagger: .015 }, .6);
  // 1 masala
  swap(0, 1, .95);
  tl.to(S, { x: i => -250 + (sx(i) - 400) * .2, scale: .6, opacity: .5, transformOrigin: '50% 100%', duration: .4 }, .95)
    .to(q('.gr'), { y: 230, opacity: 1, duration: .5, stagger: .01, ease: 'power2.in' }, 1.05)
    .to(q('.gr'), { opacity: 0, duration: .1 }, 1.62)
    .to(q('.paste'), { scaleY: 1, duration: .3 }, 1.45);
  // 2 rolling
  swap(1, 2, 1.95);
  tl.to(S, { opacity: 0, duration: .2 }, 1.95)
    .to(q('.coat'), { scaleX: 1, duration: .55, ease: 'power1.inOut' }, 2.15)
    .fromTo(q('.mot'), { x: -40, opacity: 0 }, { x: 40, opacity: .7, duration: .55 }, 2.15);
  // 3 drying
  swap(2, 3, 2.95);
  tl.to(q('.ds'), { y: 0, opacity: 1, duration: .35, stagger: .012 }, 3.05)
    .fromTo(q('.srays'), { rotation: 0, transformOrigin: '660px 78px' }, { rotation: 90, duration: .9, ease: 'none' }, 3)
    .fromTo(q('.sun'), { scale: .6, opacity: 0, transformOrigin: '50% 50%', transformBox: 'fill-box' }, { scale: 1, opacity: 1, duration: .3 }, 3);
  // 4 perfuming
  swap(3, 4, 3.95);
  tl.to(q('.liq'), { y: 0, duration: .3 }, 4)
    .to(q('.dip'), { y: 0, duration: .3, ease: 'power3.out' }, 4.15)
    .to(q('.sw'), { strokeDashoffset: 0, duration: .45, stagger: .08 }, 4.4)
    .to(q('.dip'), { y: -60, duration: .25 }, 4.65);
  // 5 packing
  swap(4, 5, 4.95);
  tl.to(q('.pk'), { y: 0, opacity: 1, duration: .45, ease: 'expo.out' }, 5)
    .to(q('.spk'), { scale: 1, duration: .25, stagger: .1, ease: 'back.out(3)' }, 5.35)
    .to({}, { duration: .35 }, 5.6);
  ST.create({ trigger: $('.cpin', sec), start: 'top top', end: () => '+=' + innerHeight * 4.6, pin: true, scrub: 1, animation: tl,
    onUpdate: st => { const p = st.progress * tl.duration(); setStep(Math.min(N - 1, Math.floor(p + .05))); $('.cbar i', sec).style.transform = `scaleX(${st.progress})`; } });
}

/* ---------- journey: to your mandir (clean, one scene at a time) ---------- */
const JOURNEY = [
  { k: 'Your home', cap: 'Home, <em>to your mandir.</em>', t: 'The sacred corner of your home', d: 'Beside your diya, your flowers and your deity, it becomes part of your daily prayer.', media: '<video src="media/mandir.mp4" muted loop playsinline preload="metadata"></video>', pos: '50% 40%' },
  { k: 'The prayer', cap: 'Lit <em>with a prayer.</em>', t: 'A quiet moment', d: 'A single flame. The fragrance unfolds, the room grows still, and the mind turns inward.', media: '<img src="img/ai/b1-prayer.webp" alt="A woman lighting an agarbatti at her home mandir" loading="lazy">', pos: '18% 40%' },
  { k: 'The divine', cap: 'Rising <em>to the divine.</em>', t: 'Your devotional journey', d: 'Smoke carries your prayer upward. A more peaceful journey to God, one fragrance at a time.', media: '<img src="img/ai/a6-divine.webp" alt="Agarbatti smoke rising into golden light in a temple" loading="lazy">', pos: '55% 40%' }
];
/* full story: how it is made, then how it reaches your mandir */
const STORY = [
  { k: 'Bamboo', cap: 'It begins <em>with bamboo.</em>', t: 'A slender, natural spine', d: 'Thin bamboo sticks, natural resins and fragrant oils: the honest ingredients of every Tambulam agarbatti.', media: '<img src="img/ai/a4-bamboo.webp" alt="Bundles of split bamboo sticks beside a bamboo grove" loading="lazy">', pos: '60% 55%', smoke: 0 },
  { k: 'Masala', cap: 'Ground <em>from nature.</em>', t: 'Sandalwood, wood powder &amp; herbs', d: 'Fragrant woods and natural powders are ground and blended into the masala that coats each stick.', media: '<img src="img/ai/a3-masala.webp" alt="Hands mixing agarbatti masala in a brass bowl" loading="lazy">', pos: '62% 50%', smoke: 0 },
  { k: 'Rolling', cap: 'Rolled <em>by hand.</em>', t: 'Patient, skilled hands', d: 'Each bamboo stick is rolled in masala until it is evenly coated, then gathered into bundles, thousands every day.', media: '<img src="img/ai/a1-rolling.webp" alt="A South Indian woman hand-rolling agarbatti sticks" loading="lazy">', pos: '64% 45%', smoke: 0 },
  { k: 'Drying', cap: 'Dried <em>and sorted.</em>', t: 'Thousands at a time', d: 'Freshly rolled sticks are dried until firm, then sorted by fragrance, ready for perfuming.', media: '<img src="img/ai/a2-drying.webp" alt="Rows of agarbattis drying on bamboo racks in sunlight" loading="lazy">', pos: '60% 50%', smoke: 0 },
  { k: 'Perfuming', cap: 'Kissed <em>with fragrance.</em>', t: 'The soul of the stick', d: 'Dipped in rich blends of rose, sandal, champa, lavender and more, the fragrance sinks deep into every stick.', media: '<img src="img/ai/a5-perfume.webp" alt="Agarbatti sticks dipped in golden fragrance oil" loading="lazy">', pos: '62% 45%', smoke: 0 },
  { k: 'Packing', cap: 'Sealed <em>with devotion.</em>', t: 'Fresh in every Tambulam pack', d: 'Packed fresh at Sri Lakshmi Venkateswara Industries, Tadipatri, so every fragrance reaches you just as we made it.', media: '<img src="img/journey/rolled.webp" alt="A Tambulam pack with bundles of incense sticks" loading="lazy">', pos: '45% 60%', smoke: .5 },
  ...JOURNEY
];
function journeyHTML(L = JOURNEY, head = 'From our hands to your mandir') {
  return `<section class="journey">
    <div class="jpin">
      ${L.map((s, i) => `<div class="scene${i === L.length - 1 ? ' finale' : ''}" style="--pos:${s.pos}">
        <div class="sbg">${s.media}</div><div class="sshade"></div>
        ${i === L.length - 1 ? `<div class="rays"></div>${mandalaSVG('jmd')}` : ''}
        ${s.cr ? `<small class="credit">${s.cr}</small>` : ''}
      </div>`).join('')}
      <i class="wipe-edge"></i>
      <canvas class="jsmoke"></canvas><canvas class="fx-dust"></canvas>
      <div class="jhead"><span class="label lt">${head}</span></div>
      ${L.map((s, i) => `<div class="jtxt" data-i="${i}"><div class="scap"><span class="label lt">${ROMAN[i]} · ${s.k}</span><h2>${s.cap}</h2></div><div class="gcard"><b>${s.t}</b><p>${s.d}</p></div></div>`).join('')}
      <ol class="jrail">${L.map(s => `<li><i></i><span>${s.k}</span></li>`).join('')}</ol>
    </div>
  </section>`;
}
function journeyInit(root, L = JOURNEY) {
  const sec = $('.journey', root); if (!sec) return;
  const VIDX = L.findIndex(x => x.media.startsWith('<video'));
  field($('.fx-dust', sec), 'sandal', { kinds: ['dust'], count: 40 });
  const scenes = $$('.scene', sec), txts = $$('.jtxt', sec), rail = $$('.jrail li', sec), N = scenes.length;
  const sm = new TB.Smoke($('.jsmoke', sec), { rate: 0, size: 1.6, alpha: .55, rise: .8, src: () => { const c = $('.jsmoke', sec); return [c.clientWidth * (.5 + Math.sin(Date.now() / 1800) * .06), c.clientHeight + 10]; } });
  onClean(() => sm.destroy());
  const vid = $('video', sec);
  let cur = -1;
  const setStep = (i, force) => {
    if (i === cur && !force) return; cur = i;
    rail.forEach((l, k) => { l.classList.toggle('on', k === i); l.classList.toggle('done', k < i); });
    sm.rate = i === N - 1 ? 2.2 : (L[i].smoke ?? 1);
    if (vid) i === VIDX ? vid.play().catch(() => {}) : vid.pause();
  };
  if (reduce) { gsap.set(txts, { opacity: 1 }); setStep(N - 1); return; }
  const md = $('.jmd', sec); drawSVG(md);
  gsap.set(scenes.slice(1), { clipPath: 'inset(100% 0 0 0)' });
  gsap.set(txts, { autoAlpha: 0 });
  const tl = gsap.timeline({ defaults: { ease: 'none' } });
  const inText = (i, at) => {
    const t = txts[i];
    tl.set(t, { autoAlpha: 1 }, at)
      .fromTo($$('.scap > *', t), { y: 70, opacity: 0, filter: 'blur(14px)' }, { y: 0, opacity: 1, filter: 'blur(0px)', duration: .3, stagger: .06, ease: 'power3.out' }, at)
      .fromTo($('.gcard', t), { x: 70, opacity: 0, filter: 'blur(10px)' }, { x: 0, opacity: 1, filter: 'blur(0px)', duration: .3, ease: 'power3.out' }, at + .1);
  };
  const outText = (i, at) => tl.to([...$$('.scap > *', txts[i]), $('.gcard', txts[i])], { y: -50, opacity: 0, filter: 'blur(10px)', duration: .2, ease: 'power2.in' }, at).set(txts[i], { autoAlpha: 0 }, at + .21);
  tl.fromTo($('.sbg', scenes[0]), { scale: 1.25 }, { scale: 1.04, duration: 1.2 }, 0);
  inText(0, .02);
  for (let i = 1; i < N; i++) {
    const at = i;
    outText(i - 1, at - .3);
    tl.fromTo(scenes[i], { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: .3, ease: 'power3.inOut' }, at - .08)
      .fromTo('.wipe-edge', { top: '100%', opacity: 1 }, { top: '0%', duration: .3, ease: 'power3.inOut' }, at - .08)
      .set('.wipe-edge', { opacity: 0 }, at + .23)
      .fromTo($('.sbg', scenes[i]), { scale: 1.3 }, { scale: 1.04, duration: 1.1 }, at - .08);
    inText(i, at + .14);
  }
  tl.fromTo($('.finale .rays', sec), { opacity: 0, scale: .6, rotation: -20 }, { opacity: 1, scale: 1, rotation: 10, duration: .8 }, N - 1)
    .to($$('.dr', md), { strokeDashoffset: 0, duration: .8, stagger: { amount: .3 } }, N - 1)
    .to({}, { duration: .35 });
  ST.create({ trigger: $('.jpin', sec), start: 'top top', end: () => '+=' + innerHeight * (N + .4), pin: true, scrub: 1, animation: tl,
    onUpdate: st => setStep(Math.min(N - 1, Math.floor(st.progress * tl.duration() + .08))),
    onToggle: st => { if (!st.isActive) { sm.rate = 0; vid?.pause(); } else setStep(cur < 0 ? 0 : cur, true); } });
}

/* ---------- views ---------- */
const views = {};
let cleanups = [];
const onClean = f => cleanups.push(f);
function field(canvas, theme, opt = {}) {
  if (!canvas) return null;
  const t = TB.themes[theme] || TB.themes.rose;
  const f = new TB.Field(canvas, { fx: t.fx, col: TB.shade(t.c1, .2), acc: t.acc, slow: 1.5, ...opt });
  onClean(() => f.destroy());
  return f;
}

/* HOME */
views.home = () => {
  const s0 = HERO[0], p0 = byId[s0.pid];
  const featured = ['s8', 's10', 's12', 's1', 'f2', 's15', 'f3', 'sb1'].map(i => byId[i]).filter(Boolean);
  const names = ['Gulab', 'Champa', 'Sandal', 'Lavender', 'Neelam', 'Loban', 'Sambrani', 'Durga', 'Talambralu', 'Sapthagiri', 'Rudra', 'Varahi'];
  const mq = (arr, alt) => `<span>${arr.map((n, i) => `${(i + alt) % 3 === 0 ? `<em>${n}</em>` : (i + alt) % 3 === 1 ? `<s>${n}</s>` : n}${dia}`).join('')}</span>`;
  const cats = Object.entries(TB.cats);
  return `<div class="view home">
  <section class="bloom" data-tone="${s0.tone}" style="--b1:${s0.bg[0]};--b2:${s0.bg[1]};--rb1:${s0.rb[0]};--rb2:${s0.rb[1]}" aria-roledescription="carousel" aria-label="Featured fragrances">
    <div class="bl-bg"><div class="lay" style="--a:${s0.bg[0]};--b:${s0.bg[1]}"></div></div>
    <div class="bl-script" aria-hidden="true"><span>${esc(s0.script)}</span></div>
    <canvas class="fx-back"></canvas>
    ${ribbonSVG('back', RIB_BACK)}
    <div class="bl-prod"><i class="bl-shadow"></i><img class="a" src="${s0.img}" alt="${esc(p0.name)} pack"><img class="b" alt="" style="opacity:0"></div>
    ${ribbonSVG('front', RIB_FRONT)}
    <canvas class="hero-smoke"></canvas>
    <canvas class="fx-front"></canvas>
    ${ribbonSVG('sweep', RIB_SWEEP)}
    <div class="bl-copy" aria-live="polite">
      <div class="line-mask"><span class="label lt"><span class="n">01</span>&nbsp;—&nbsp;<span class="c">${esc(s0.label)}</span></span></div>
      <h1>${s0.lines.map(l => `<span class="line-mask"><span class="l">${esc(l)}</span></span>`).join('')}<span class="line-mask"><em class="em">${esc(s0.em)}</em></span></h1>
      <p class="sub line-mask"><span class="d">${esc(introOf(p0))}</span></p>
      <div class="line-mask"><a class="tlink go" href="#p-${p0.id}">Discover the fragrance ${arrow}</a></div>
    </div>
    <dl class="bl-specs">${heroSpecs(p0)}</dl>
    <div class="bl-nav">
      <div class="bl-count"><b class="cn">01</b><i><s></s></i><span>${String(HERO.length).padStart(2, '0')}</span></div>
      <div class="arrows"><button class="rnd prev" type="button" aria-label="Previous fragrance"><svg viewBox="0 0 24 24"><use href="#i-arrow"/></svg></button><button class="rnd next" type="button" aria-label="Next fragrance"><svg viewBox="0 0 24 24"><use href="#i-arrow"/></svg></button></div>
      <div class="thumbs">${HERO.map((s, i) => `<button type="button" class="${i ? '' : 'on'}" aria-label="${esc(byId[s.pid].name)}"><img src="${s.img}" alt=""></button>`).join('')}</div>
    </div>
  </section>

  <section class="lineup">
    <canvas class="fx-lu"></canvas>
    <div class="wrap center"><span class="label">The Tambulam collection</span><h2 class="h2" data-split>Seven fragrances. <em>Infinite devotion.</em></h2></div>
    <div class="lu-row">${HERO.map(s => `<a class="lu-item" href="#p-${s.pid}" style="--rb2:${s.rb[1]}"><img src="${s.img}" alt="${esc(byId[s.pid].name)}" loading="lazy"><span>${esc(byId[s.pid].name.replace(/ Agarbatti$/, ''))}</span></a>`).join('')}</div>
    <div class="center"><a class="btn btn-ink magnetic" href="#products"><span>All ${P.length} products</span>${arrow}</a></div>
  </section>


  <section class="mani dark">
    <div class="wrap center"><span class="label lt">Since 1996 · Tadipatri</span>
      <p class="big">Every prayer deserves a fragrance that <span class="g">rises with it</span>. For three generations our family has lived by <span class="g">aroma, freshness</span> and devotion.</p>
      ${orn}</div>
    <div class="wrap"><div class="vid-stage"><div class="vid"><video src="media/range.mp4" poster="img/range-poster.webp" muted loop playsinline preload="metadata"></video>
      <div class="cap"><b>Divine Fragrance &amp; <i>Aromatic Bliss</i></b><a class="btn btn-gold magnetic" href="#products"><span>All ${P.length} products</span>${arrow}</a></div></div></div></div>
  </section>

  ${journeyHTML(STORY, 'How it is made · how it reaches your mandir')}

  <section class="colls">
    <div class="wrap">
      <div class="colls-head"><div><span class="label">The collections</span><h2 class="h2" data-split>Five paths to <em>devotion</em></h2></div><a class="tlink" href="#products">View all ${P.length} ${arrow}</a></div>
      <div class="panels" data-batch>${cats.map(([k, c], i) => `<a class="panel ${i ? '' : 'on'}" href="#c-${k}" style="--pc:${TB.themes[CAT_THEME[k]].c2}">
        <img src="${c.img}" alt="" loading="lazy"><span class="no">${ROMAN[i]}</span><span class="vt">${esc(c.name)}</span>
        <div class="info"><b>${esc(c.name)}</b><span>${esc(c.blurb)}</span><small>${P.filter(p => p.cat === k).length} products ${arrow}</small></div></a>`).join('')}</div>
    </div>
  </section>

  <section class="sec feat" style="padding:clamp(40px,6vw,80px) 0 clamp(110px,12vw,170px)">
    <div class="wrap">
      <div class="center"><span class="label">Signature fragrances</span><h2 class="h2" data-split>Loved at <em>every altar</em></h2>${orn}<p class="lede" data-rv>Hand-picked from our floral and scented ranges. Open a fragrance to read its story, then order on WhatsApp.</p></div>
      <div class="grid stagger" style="margin-top:70px" data-batch>${featured.map(card).join('')}</div>
    </div>
  </section>

  ${sagaHTML()}

  <section class="values">
    <div class="wrap center">
      <span class="label">The Tambulam promise</span>
      <h2 class="h2" data-split>Purity you can <em>breathe</em></h2>
      <div class="nums">
        <div><b data-count="${P.length}">${P.length}</b><span>Fragrances &amp; products</span></div>
        <div><b data-count="5">5</b><span>Collections</span></div>
        <div><b data-count="1996" data-from="1960">1996</b><span>SLVI founded</span></div>
        <div><b data-count="20">20</b><span>Artisans at the start</span></div>
      </div>
      <div class="promise" data-batch>
        <div><span class="ic"><svg><use href="#i-leaf"/></svg></span><h3>100% natural</h3><p>Made with pure, organic ingredients sourced from trusted farms across India.</p></div>
        <div><span class="ic"><svg><use href="#i-star"/></svg></span><h3>Premium quality</h3><p>Each product undergoes rigorous quality checks to ensure divine excellence.</p></div>
        <div><span class="ic"><svg><use href="#i-temple"/></svg></span><h3>Trusted legacy</h3><p>Over 25 years of serving spiritual seekers with authentic fragrances.</p></div>
      </div>
    </div>
  </section>
  ${cta()}
  </div>`;
};

views.home.init = root => {
  const hero = $('.bloom', root);
  let idx = 0, busy = false, timer = null;
  const fxOf = s => TB.themes[s.key] || TB.themes.rose;
  const back = field($('.fx-back', hero), HERO[0].key, { count: 16, wind: 1 });
  const front = field($('.fx-front', hero), HERO[0].key, { count: 9, front: true, scale: 1.6, wind: 1 });
  const prod = $('.bl-prod', hero);
  let front0 = $('img.a', prod), back0 = $('img.b', prod);
  HERO.forEach(s => { const i = new Image(); i.src = s.img; });
  const thumbs = $$('.thumbs button', hero), bar = $('.bl-count s', hero);
  const ribs = $$('.bl-ribbon.back .rb, .bl-ribbon.front .rb', hero), sweep = $('.bl-ribbon.sweep .rb', hero);
  drawSVG(hero, '.rb');
  const drawRibbons = (d = 0) => { if (reduce) { ribs.forEach(r => r.style.strokeDashoffset = 0); return; } gsap.fromTo(ribs, { strokeDashoffset: (i, el) => el.getTotalLength() }, { strokeDashoffset: 0, duration: 2.2, ease: 'power2.inOut', stagger: .15, delay: d }); };
  const startTimer = () => {
    if (reduce) return;
    timer?.kill();
    timer = gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: 8, ease: 'none', onComplete: () => go(idx + 1) });
  };
  onClean(() => timer?.kill());
  if (!reduce) {
    const fl = gsap.to(prod, { y: -18, duration: 3.6, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    const rw = gsap.to($$('.bl-ribbon.back, .bl-ribbon.front', hero), { y: 10, duration: 4.2, yoyo: true, repeat: -1, ease: 'sine.inOut', stagger: .6 });
    onClean(() => { fl.kill(); rw.kill(); });
  }
  function go(n) {
    if (busy) return;
    n = (n + HERO.length) % HERO.length;
    if (n === idx) return;
    busy = true;
    const s = HERO[n], p = byId[s.pid], t = fxOf(s);
    thumbs.forEach((b, i) => b.classList.toggle('on', i === n));
    const bg = $('.bl-bg', hero), lay = document.createElement('div');
    lay.className = 'lay'; lay.style.cssText = `--a:${s.bg[0]};--b:${s.bg[1]};opacity:0`;
    bg.append(lay);
    const lines = () => $$('.bl-copy .line-mask > *', hero);
    const finish = () => { busy = false; $$('.lay', bg).slice(0, -1).forEach(l => l.remove()); };
    if (reduce) { lay.style.opacity = 1; swap(); finish(); return; }
    hero.style.setProperty('--rb1', s.rb[0]); hero.style.setProperty('--rb2', s.rb[1]);
    const L = sweep.getTotalLength();
    const tl = gsap.timeline({ onComplete: finish });
    tl.to(lines(), { y: -40, opacity: 0, filter: 'blur(10px)', duration: .55, stagger: .04, ease: 'power2.in' }, 0)
      .to($('.bl-specs', hero), { opacity: 0, x: 30, duration: .5, ease: 'power2.in' }, 0)
      .to($('.bl-script span', hero), { opacity: 0, x: -80, filter: 'blur(18px)', duration: .8, ease: 'power2.in' }, 0)
      .to(front0, { x: -120, y: -60, rotation: -8, scale: .86, opacity: 0, filter: 'blur(14px)', duration: .9, ease: 'power3.in' }, .05)
      .to(ribs, { opacity: 0, duration: .4 }, 0)
      .fromTo(sweep, { strokeDashoffset: L, opacity: 1 }, { strokeDashoffset: 0, duration: 1.1, ease: 'power3.inOut' }, .15)
      .add(() => { back?.burst(18); front?.burst(8); }, .3)
      .to(lay, { opacity: 1, duration: 1.2, ease: 'power2.inOut' }, .4)
      .add(swap, .85)
      .to(sweep, { strokeDashoffset: -L, duration: 1, ease: 'power3.in' }, 1.25);
    function swap() {
      idx = n;
      hero.dataset.tone = s.tone;
      document.body.classList.toggle('on-dark', s.tone === 'dark');
      hero.style.setProperty('--b1', s.bg[0]); hero.style.setProperty('--b2', s.bg[1]);
      $('.n', hero).textContent = String(n + 1).padStart(2, '0');
      $('.c', hero).textContent = s.label;
      $('.cn', hero).textContent = String(n + 1).padStart(2, '0');
      $('.bl-copy h1', hero).innerHTML = s.lines.map(l => `<span class="line-mask"><span class="l">${esc(l)}</span></span>`).join('') + `<span class="line-mask"><em class="em">${esc(s.em)}</em></span>`;
      $('.d', hero).textContent = introOf(p);
      $('.go', hero).href = (PATHMODE ? toPath('p-' + p.id) : '#p-' + p.id); $('.go', hero).dataset.h = 'p-' + p.id;
      $('.bl-specs', hero).innerHTML = heroSpecs(p);
      $('.bl-script span', hero).textContent = s.script;
      back0.src = s.img; back0.alt = p.name + ' pack';
      [front0, back0] = [back0, front0];
      back?.set(t.fx, TB.shade(t.c1, .2), t.acc); front?.set(t.fx, TB.shade(t.c1, .2), t.acc);
      if (reduce) { front0.style.opacity = 1; back0.style.opacity = 0; return; }
      gsap.set(back0, { opacity: 0 });
      gsap.fromTo(front0, { x: 140, y: 60, rotation: 6, scale: .9, opacity: 0, filter: 'blur(16px)' }, { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, filter: 'blur(0px)', duration: 1.6, ease: 'expo.out' });
      gsap.fromTo($('.bl-script span', hero), { opacity: 0, x: 120, filter: 'blur(20px)' }, { opacity: 1, x: 0, filter: 'blur(0px)', duration: 2, ease: 'expo.out', delay: .1 });
      gsap.fromTo(lines(), { y: 60, opacity: 0, filter: 'blur(10px)' }, { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1.3, stagger: .08, ease: 'expo.out', delay: .2 });
      gsap.fromTo($('.bl-specs', hero), { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: 1.2, ease: 'expo.out', delay: .5 });
      gsap.set(ribs, { opacity: 1 }); drawRibbons(.3);
    }
    startTimer();
  }
  $('.next', hero).onclick = () => go(idx + 1);
  $('.prev', hero).onclick = () => go(idx - 1);
  thumbs.forEach((b, i) => b.onclick = () => go(i));
  const key = e => { if (hero.getBoundingClientRect().bottom < 100) return; if (e.key === 'ArrowRight') go(idx + 1); if (e.key === 'ArrowLeft') go(idx - 1); };
  addEventListener('keydown', key); onClean(() => removeEventListener('keydown', key));
  let sx = null;
  hero.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  hero.addEventListener('touchend', e => { if (sx == null) return; const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 50) go(idx + (d < 0 ? 1 : -1)); sx = null; });
  if (fine) {
    const px = gsap.quickTo(prod, 'x', { duration: 1.6, ease: 'power3' }), sxq = gsap.quickTo($('.bl-script', hero), 'x', { duration: 2, ease: 'power3' });
    hero.addEventListener('pointermove', e => {
      if (busy) return;
      const r = hero.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      px(x * 26); sxq(-x * 50);
      if (back) { back.mx = x; back.my = y; } if (front) { front.mx = x * 2; front.my = y * 2; }
    });
  }
  ST.create({ trigger: hero, start: 'top top', end: 'bottom top', onToggle: st => { st.isActive ? timer?.resume() : timer?.pause(); [back, front].forEach(f => f && (f.paused = !st.isActive)); } });
  if (!reduce && innerWidth > 960) {
    gsap.to(prod, { yPercent: 10, scale: .94, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to($('.bl-copy', hero), { y: -120, opacity: 0, filter: 'blur(8px)', ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: '70% top', scrub: true } });
  }
  document.body.classList.toggle('on-dark', HERO[0].tone === 'dark');
  onClean(() => document.body.classList.remove('on-dark'));
  views.home.enter = () => {
    if (reduce) { drawRibbons(); return; }
    const tl = gsap.timeline({ onComplete: startTimer });
    tl.fromTo($('.bl-bg .lay', hero), { opacity: 0 }, { opacity: 1, duration: 1.2, ease: 'power2.out' })
      .fromTo(prod, { y: 120, opacity: 0, scale: .9, filter: 'blur(20px)' }, { y: 0, opacity: 1, scale: 1, filter: 'blur(0px)', duration: 2, ease: 'expo.out' }, .3)
      .fromTo($('.bl-script span', hero), { opacity: 0, x: 140, filter: 'blur(24px)' }, { opacity: 1, x: 0, filter: 'blur(0px)', duration: 2.2, ease: 'expo.out' }, .4)
      .fromTo($$('.bl-copy .line-mask > *', hero), { y: 60, opacity: 0, filter: 'blur(10px)' }, { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1.4, stagger: .09, ease: 'expo.out' }, .6)
      .fromTo([$('.bl-specs', hero), $('.bl-nav', hero)], { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out', stagger: .1 }, 1.1)
      .add(() => { drawRibbons(); back?.burst(14); front?.burst(6); }, .5);
  };

  /* line-up of all seven */
  field($('.fx-lu', root), 'rose', { kinds: ['petal', 'champa', 'bud', 'jasmine'], count: 18, wind: 1 });
  if (!reduce) {
    const items = $$('.lu-item', root);
    gsap.fromTo(items, { y: 140, opacity: 0, rotation: i => (i - 3) * 3 }, { y: 0, opacity: 1, rotation: 0, duration: 1.6, ease: 'expo.out', stagger: .09, scrollTrigger: { trigger: '.lu-row', start: 'top 85%' } });
  }

  /* manifesto + video */
  const big = $('.mani .big', root), words = splitWords(big);
  if (!reduce) {
    gsap.to(words, { opacity: 1, stagger: .1, ease: 'none', scrollTrigger: { trigger: big, start: 'top 82%', end: 'bottom 50%', scrub: true } });
    const v = $('.vid', root);
    if (innerWidth > 960) gsap.timeline({ scrollTrigger: { trigger: '.vid-stage', start: 'top 85%', end: 'center 50%', scrub: 1 } })
      .to(v, { width: '100%', borderRadius: '28px 28px 28px 28px', ease: 'none' })
      .to($('.vid .cap', root), { opacity: 1, duration: .3 }, .7);
    gsap.fromTo('.vid video', { scale: 1.35 }, { scale: 1.12, ease: 'none', scrollTrigger: { trigger: '.vid-stage', start: 'top bottom', end: 'bottom top', scrub: true } });
  } else words.forEach(w => w.style.opacity = 1);
  const vid = $('.vid video', root);
  ST.create({ trigger: vid, start: 'top bottom', end: 'bottom top', onToggle: st => { st.isActive ? vid.play().catch(() => {}) : vid.pause(); } });

  /* collections: hover opens, first open by default */
  const panels = $$('.panel', root);
  panels.forEach(pn => pn.addEventListener('pointerenter', () => panels.forEach(x => x.classList.toggle('on', x === pn))));

  journeyInit(root, STORY);
  sagaInit(root);
  field($('.fx-cta', root), 'sandal', { kinds: ['dust', 'dust', 'spark'], count: 40 });
  tilt(root);
};

/* PRODUCTS */
views.products = arg => {
  const cat = TB.cats[arg] ? arg : 'all';
  const th = cat === 'all' ? 'durga' : CAT_THEME[cat];
  const title = cat === 'all' ? 'The <em>collection</em>' : esc(TB.cats[cat].name);
  return `<div class="view">
  ${pageHero(th, 'Tambulam Agarbathies', title, cat === 'all' ? `${P.length} devotional fragrances in five collections, each made in Tadipatri by Sri Lakshmi Venkateswara Industries.` : esc(TB.cats[cat].blurb), 'COLLECTION', 'img/ai/b4-flatlay.webp')}
  <div class="filters"><div class="wrap">
    <button type="button" data-f="all" class="${cat === 'all' ? 'on' : ''}">All<sup>${P.length}</sup></button>
    ${Object.entries(TB.cats).map(([k, c]) => `<button type="button" data-f="${k}" class="${cat === k ? 'on' : ''}">${esc(c.name)}<sup>${P.filter(p => p.cat === k).length}</sup></button>`).join('')}
    <input type="search" id="q" placeholder="Search fragrances" aria-label="Search fragrances">
  </div></div>
  <section style="padding:70px 0 clamp(110px,12vw,160px)"><div class="wrap"><div class="grid stagger" id="pgrid"></div><p class="empty" hidden>No fragrance matches your search.</p></div></section>
  ${cta()}</div>`;
};
views.products.init = (root, arg) => {
  let cat = TB.cats[arg] ? arg : 'all', q = '';
  field($('.phero .fx-back', root), $('.phero', root).dataset.theme, { count: 22 });
  const grid = $('#pgrid', root), empty = $('.empty', root);
  const draw = first => {
    const list = P.filter(p => (cat === 'all' || p.cat === cat) && p.name.toLowerCase().includes(q));
    grid.innerHTML = list.map(card).join(''); fixLinks(grid);
    empty.hidden = !!list.length;
    tilt(grid);
    if (!reduce) gsap.fromTo(grid.children, { y: 70, opacity: 0, filter: 'blur(8px)' }, { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1.3, ease: 'expo.out', stagger: .06, delay: first ? .4 : 0 });
    ST.refresh();
  };
  $$('.filters button', root).forEach(b => b.onclick = () => {
    cat = b.dataset.f; $$('.filters button', root).forEach(x => x.classList.toggle('on', x === b));
    const th = TB.themes[cat === 'all' ? 'durga' : CAT_THEME[cat]];
    $('.phero', root).style.cssText = `--c1:${th.c1};--c2:${th.c2};--acc:${th.acc}`;
    try { const h = cat === 'all' ? 'products' : 'c-' + cat; history.replaceState(null, '', PATHMODE ? toPath(h) : '#' + h); } catch {}
    draw();
  });
  $('#q', root).addEventListener('input', e => { q = e.target.value.trim().toLowerCase(); draw(); });
  draw(true);
  field($('.fx-cta', root), 'sandal', { kinds: ['dust', 'dust', 'spark'], count: 36 });
};

/* PRODUCT */
views.product = id => {
  const p = byId[id];
  if (!p) return views.notfound();
  const c = TB.cats[p.cat], notes = notesOf(p);
  const i = P.indexOf(p), prev = P[(i - 1 + P.length) % P.length], next = P[(i + 1) % P.length];
  const word = p.name.replace(/\(.*\)/, '').replace(/ Agarbatti$/i, '').trim().toUpperCase();
  const specs = p.specs.filter(s => !/notes/i.test(s[0]));
  const intro = p.intro.filter(x => !x.startsWith('•'));
  const sec = p.sections, story = intro.length > 1 || sec.length;
  const related = P.filter(x => x.cat === p.cat && x !== p).slice(0, 4);
  return `<div class="view">
  <section class="pd" style="${themeVars(p.theme)};--b1:${TB.shade(TB.themes[p.theme].c1, .9)};--b2:${TB.shade(TB.themes[p.theme].c1, .66)};--rb1:${TB.shade(TB.themes[p.theme].c1, .55)};--rb2:${TB.themes[p.theme].c1}" data-theme="${p.theme}">
    <canvas class="fx-back"></canvas><div class="bl-script" aria-hidden="true"><span>${esc(p.name.replace(/\(.*\)/, '').replace(/ Agarbatti$/i, '').trim())}</span></div>${ribbonSVG('back', RIB_BACK)}<canvas class="fx-front"></canvas>
    <div class="wrap">
      <div class="pd-prod"><i class="bl-shadow"></i><img src="${cutOf(p)}" alt="${esc(p.name)} pack"></div>
      <div>
        <div class="crumb" data-rv><a href="#products">Collection</a><span>/</span><a href="#c-${p.cat}">${esc(c.name)}</a></div>
        <h1 data-split>${esc(p.name)}</h1>
        <p class="sub" data-rv=".1">${esc(p.title || c.name)}</p>
        <i class="rule"></i>
        ${intro[0] ? `<p class="intro" data-rv=".15">${esc(intro[0])}</p>` : ''}
        ${notes.length ? `<div class="notes" data-rv=".2">${notes.map(n => `<span class="chip">${esc(n)}</span>`).join('')}</div>` : ''}
        ${specs.length ? `<div class="specs" data-batch>${specs.map(s => `<div><span>${esc(s[0])}</span><b>${esc(s[1])}</b></div>`).join('')}</div>` : ''}
        <div class="acts" data-rv=".25"><a class="btn btn-gold magnetic" target="_blank" rel="noopener" href="${wa(`Hello Tambulam, I would like to order ${p.name} (${c.name}). Please share price and availability.`)}">${waIcon}<span>Order on WhatsApp</span></a><a class="btn btn-line magnetic" href="#c-${p.cat}"><span>More in ${esc(c.name)}</span></a></div>
      </div>
    </div>
  </section>
  ${story ? `<section class="pd-body" style="${themeVars(p.theme)}"><div class="wrap">
    <div class="center"><span class="label">The fragrance story</span>${orn}</div>
    <div class="cols">
      ${intro.length > 1 ? `<div data-rv><h3>About ${esc(p.name)}</h3>${intro.slice(1).map(t => `<p>${esc(t)}</p>`).join('')}</div>` : ''}
      ${sec.map((s, k) => `<div data-rv="${(k + 1) * .1}"><h3>${esc(s.h)}</h3>${s.p.map(t => `<p>${esc(t)}</p>`).join('')}${s.li.length ? `<ul>${s.li.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}</div>`).join('')}
    </div></div></section>` : ''}
  ${related.length ? `<section style="padding:${story ? '0' : 'clamp(100px,11vw,150px)'} 0 clamp(110px,12vw,160px)"><div class="wrap"><div class="center"><span class="label">From the same collection</span><h2 class="h2" data-split>${esc(c.name)}</h2></div><div class="grid" style="margin-top:60px" data-batch>${related.map(card).join('')}</div></div></section>` : ''}
  <nav class="pnav" aria-label="More products">
    <a href="#p-${prev.id}" style="--hc:${TB.themes[prev.theme].c1}"><small>Previous</small><b>${esc(prev.name)}</b></a>
    <a href="#p-${next.id}" style="--hc:${TB.themes[next.theme].c1}"><small>Next</small><b>${esc(next.name)}</b></a>
  </nav></div>`;
};
views.product.init = root => {
  const pd = $('.pd', root); if (!pd) return;
  field($('.fx-back', pd), pd.dataset.theme, { count: 14, wind: 1 });
  field($('.fx-front', pd), pd.dataset.theme, { count: 5, front: true, scale: 1.5, wind: 1 });
  drawSVG(pd, '.rb');
  const ribs = $$('.rb', pd);
  if (reduce) ribs.forEach(r => r.style.strokeDashoffset = 0);
  else { gsap.to(ribs, { strokeDashoffset: 0, duration: 2.4, ease: 'power2.inOut', stagger: .15, delay: .4 }); const fz = gsap.to($('.pd-prod', pd), { y: -16, duration: 3.6, yoyo: true, repeat: -1, ease: 'sine.inOut' }); onClean(() => fz.kill()); }
  tilt(root);
};
views.product.enter = root => {
  if (reduce) return;
  gsap.fromTo($('.pd .pd-prod', root), { y: 120, opacity: 0, scale: .92, filter: 'blur(16px)' }, { y: 0, opacity: 1, scale: 1, filter: 'blur(0px)', duration: 2, ease: 'expo.out', delay: .1 });
  gsap.fromTo($('.pd .bl-script span', root), { opacity: 0, x: 120, filter: 'blur(20px)' }, { opacity: 1, x: 0, filter: 'blur(0px)', duration: 2.2, ease: 'expo.out' });
};

/* ABOUT */
views.about = () => `<div class="view">
  ${pageHero('jasmine', 'Our story', 'A legacy of <em>honest fragrance</em>', 'From turmeric and masalas to temple-grade incense: the Tambulam journey, told by the family behind Sri Lakshmi Venkateswara Industries.', 'LEGACY', 'img/ai/b3-gopuram.webp')}
  ${sagaHTML(false)}
  <section style="padding:clamp(100px,11vw,160px) 0"><div class="wrap"><div class="tradition"><img class="trbg" src="img/ai/b2-tambulam.webp" alt="" loading="lazy"><canvas class="fx-tr"></canvas>
    <span class="label lt">Ancient roots · timeless devotion</span><h2 class="h2" data-split>Tambulam — <em>a living tradition</em></h2>
    <p data-rv>Tambulam (betel leaves) has been inseparable from Indian civilisation for thousands of years — present in rituals, temples and family ceremonies as a symbol of auspicious beginnings and respect.</p>
    <p data-rv>Traditionally, Tambulam includes betel leaves, areca nuts, fruits, flowers, sweets, bangles, turmeric (pasupu), vermilion (kumkum) and incense sticks — each holding spiritual significance.</p>
    <div class="items" data-batch>${['Betel leaves', 'Areca nuts', 'Fruits', 'Flowers', 'Sweets', 'Bangles', 'Pasupu', 'Kumkum', 'Incense sticks'].map(x => `<span class="chip">${x}</span>`).join('')}</div>
    <p data-rv>Even today, Tambulam stands as a living heritage — where devotion, culture and fragrance pass gracefully from one generation to the next.</p>
  </div></div></section>
  ${cta()}</div>`;
views.about.init = root => { field($('.phero .fx-back', root), 'jasmine', { count: 22 }); sagaInit(root); field($('.fx-tr', root), 'talambralu', { count: 22 }); field($('.fx-cta', root), 'sandal', { kinds: ['dust', 'dust', 'spark'], count: 36 }); };

/* CONTACT */
views.contact = () => `<div class="view">
  ${pageHero('neelam', 'Contact', 'We would love to <em>hear from you</em>', 'Business enquiries, distribution requests or a question about a fragrance: our team in Tadipatri is happy to help.', 'NAMASTE', 'img/ai/b6-doorway.webp')}
  <section style="padding:clamp(100px,11vw,160px) 0"><div class="wrap cgrid">
    <div class="cinfo" data-batch>
      <a href="tel:+918555915554"><svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.2" d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2"/></svg><span><small>Phone</small><b>+91 85559 15554</b></span></a>
      <a href="${wa('Hello Tambulam, I have an enquiry.')}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24"><use href="#i-wa"/></svg><span><small>WhatsApp</small><b>Chat with us</b></span></a>
      <a href="mailto:tagarbathies@gmail.com"><svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.2" d="M3 6h18v12H3zM3 6l9 7 9-7"/></svg><span><small>Email</small><b>tagarbathies@gmail.com</b></span></a>
      <div><svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.2" d="M12 21s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12Zm0-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6"/></svg><span><small>Registered office</small><b>1/2-269-8-1, Ganesh Nagar, Tadipatri – 515411, Anantapur District, Andhra Pradesh, India</b></span></div>
    </div>
    <form class="cf" data-rv novalidate>
      <span class="label">Write to us</span>
      <h2>Send us a message</h2>
      <p style="color:var(--muted)">Fill in the form and send it to us on WhatsApp. We will reply as soon as possible.</p>
      <div class="two"><label>Your name<input id="cf-name" name="name" required autocomplete="name"></label><label>Phone<input id="cf-phone" name="phone" type="tel" required autocomplete="tel"></label></div>
      <div class="two"><label>City<input id="cf-city" name="city" autocomplete="address-level2"></label><label>Enquiry<select id="cf-type" name="type"><option>Order products</option><option>Become a distributor</option><option>Bulk or temple supply</option><option>Other</option></select></label></div>
      <label>Message<textarea id="cf-msg" name="msg" placeholder="Which fragrances and how many packs?"></textarea></label>
      <button class="btn btn-gold magnetic" type="submit" style="justify-self:start">${waIcon}<span>Send on WhatsApp</span></button>
      <p class="done" role="status"></p>
    </form>
  </div></section></div>`;
views.contact.init = root => {
  field($('.phero .fx-back', root), 'neelam', { count: 22 });
  const f = $('form', root), ids = ['cf-name', 'cf-phone', 'cf-city', 'cf-type', 'cf-msg'];
  try { const d = JSON.parse(ls.get('tb-cf') || '{}'); ids.forEach(i => { if (d[i]) $('#' + i, f).value = d[i]; }); } catch {}
  f.addEventListener('input', () => ls.set('tb-cf', JSON.stringify(Object.fromEntries(ids.map(i => [i, $('#' + i, f).value])))));
  f.addEventListener('submit', e => {
    e.preventDefault();
    const v = i => $('#' + i, f).value.trim(), done = $('.done', f);
    if (!v('cf-name') || !v('cf-phone')) { done.textContent = 'Please add your name and phone number.'; done.classList.add('on'); done.style.background = '#fdecea'; done.style.color = '#8a1c12'; return; }
    const text = `Hello Tambulam,\nName: ${v('cf-name')}\nPhone: ${v('cf-phone')}\nCity: ${v('cf-city') || '-'}\nEnquiry: ${v('cf-type')}\n${v('cf-msg')}`;
    done.style.cssText = ''; done.classList.add('on');
    done.innerHTML = `Your message is ready. <a href="${esc(wa(text))}" target="_blank" rel="noopener">Open WhatsApp to send it</a>.`;
    $('a', done).addEventListener('click', () => { f.reset(); ls.set('tb-cf', '{}'); });
  });
};

/* LEGAL */
['privacy', 'terms', 'legal'].forEach(k => {
  views[k] = () => `<div class="view">${pageHero('loban', 'Sri Lakshmi Venkateswara Industries', esc(TB.legal[k].title), '', k.toUpperCase())}
    <section style="padding:clamp(90px,10vw,140px) 0"><div class="wrap legal" data-rv>${TB.legal[k].html}</div></section></div>`;
  views[k].init = root => field($('.phero .fx-back', root), 'loban', { count: 18 });
});
views.notfound = () => `<div class="view">${pageHero('durga', 'Page not found', 'This path has <em>drifted away</em>', 'Like smoke from an agarbatti. Let us take you back.', '404', 'img/ai/c1-pack.webp')}
  <section style="padding:100px 0"><div class="wrap"><a class="btn btn-ink magnetic" href="#home"><span>Back to home</span>${arrow}</a></div></section></div>`;
views.notfound.init = root => field($('.phero .fx-back', root), 'durga', { count: 20 });

/* ---------- router: clean URLs on the live site, #names inside previews ---------- */
const app = $('#app');
let current = null, first = true, routing = false;
const PATHMODE = /^https?:$/.test(location.protocol) && !/claude|frame\.localhost/.test(location.hostname);
const OLDCAT = { 'floral-agarbathies': 'floral', 'scented-agarbathies': 'scented', sambrani: 'sambrani', loban: 'loban', zipper_pouches: 'zipper_pouches' };
const toPath = h => !h || h === 'home' ? '/' : h === 'products' ? '/collection' : h.startsWith('c-') ? '/collection/' + h.slice(2) : h.startsWith('p-') ? '/product/' + h.slice(2) : '/' + h;
function fromPath(pth) {
  const x = pth.replace(/^\/+|\/+$/g, '').split('/').map(decodeURIComponent);
  if (!x[0]) return '';
  if (x[0] === 'collection' || x[0] === 'products') return x[1] ? 'c-' + x[1] : 'products';
  if (x[0] === 'product') { if (x[2]) return 'p-' + x[2]; return OLDCAT[x[1]] ? 'c-' + OLDCAT[x[1]] : 'p-' + x[1]; }
  return x[0];
}
const navTo = h => { if (PATHMODE) { const u = toPath(h); if (u !== location.pathname) history.pushState(null, '', u); route(); } else location.hash = h; };
function fixLinks(root = document) {
  if (!PATHMODE) return;
  $$('a[href^="#"]:not([data-skip])', root).forEach(a => { a.dataset.h = a.getAttribute('href').slice(1); a.setAttribute('href', toPath(a.dataset.h)); });
}
document.addEventListener('click', e => {
  const sk = e.target.closest?.('a[data-skip]');
  if (sk) { e.preventDefault(); app.focus(); return; }
  if (!PATHMODE) return;
  const a = e.target.closest?.('a[data-h]');
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
  e.preventDefault(); navTo(a.dataset.h);
});
if (PATHMODE && location.hash.length > 1 && location.pathname === '/') { try { history.replaceState(null, '', toPath(location.hash.slice(1))); } catch {} }
function parse() {
  const h = PATHMODE ? fromPath(location.pathname) : decodeURIComponent(location.hash.slice(1));
  if (!h || h === 'home') return ['home'];
  if (h === 'products') return ['products', 'all'];
  if (h.startsWith('c-')) return ['products', h.slice(2)];
  if (h.startsWith('p-')) return ['product', h.slice(2)];
  if (views[h] && h !== 'product' && h !== 'notfound') return [h];
  return ['notfound'];
}
function themeOf(name, arg) {
  if (name === 'product' && byId[arg]) return byId[arg].theme;
  return { home: HERO[0].key, about: 'jasmine', contact: 'neelam', products: CAT_THEME[arg] || 'durga' }[name] || 'loban';
}
const TITLES = { products: 'Collection', about: 'Our story', contact: 'Contact', privacy: 'Privacy policy', terms: 'Terms & conditions', legal: 'Legal & compliance', notfound: 'Page not found' };
function render(name, arg) {
  cleanups.forEach(f => { try { f(); } catch {} }); cleanups = [];
  ST.getAll().forEach(t => t.kill());
  gsap.killTweensOf(app.querySelectorAll('*'));
  app.innerHTML = views[name](arg);
  toTop();
  const root = app.firstElementChild;
  views[name].init?.(root, arg);
  reveals(root); magnetic(root);
  $$('.nav a').forEach(a => a.classList.toggle('on', a.dataset.nav === (name === 'product' ? 'products' : name)));
  const p = name === 'product' && byId[arg];
  document.title = name === 'home' ? 'Tambulam Agarbathies · Divine Fragrance & Aromatic Bliss' : (p ? p.name + ' · ' + TB.cats[p.cat].name : name === 'products' && TB.cats[arg] ? TB.cats[arg].name : TITLES[name]) + ' · Tambulam Agarbathies';
  const md = $('meta[name=description]'), DESC = { about: 'The family story of Sri Lakshmi Venkateswara Industries and Tambulam Agarbathies, Tadipatri, since 1996.', contact: 'Contact Tambulam Agarbathies in Tadipatri, Andhra Pradesh: phone, WhatsApp, email and distributor enquiries.', products: 'Browse 30 Tambulam agarbathies, sambrani, loban and zipper pouches, and order on WhatsApp.' };
  if (md) md.content = p ? (introOf(p) || p.name).slice(0, 158) : DESC[name] || md.dataset.def || md.content;
  fixLinks(root);
  requestAnimationFrame(() => ST.refresh());
  current = [name, arg];
  return root;
}
const veil = $('.veil');
async function route() {
  const [name, arg] = parse();
  if (PATHMODE && name !== 'notfound') { const want = toPath(name === 'home' ? '' : name === 'products' ? (arg === 'all' ? 'products' : 'c-' + arg) : name === 'product' ? 'p-' + arg : name); if (want !== location.pathname) try { history.replaceState(null, '', want); } catch {} }
  if (current && current[0] === 'products' && name === 'products') { render(name, arg); return; }
  if (first) { first = false; render(name, arg); return; }
  if (routing) return;
  routing = true;
  const t = TB.themes[themeOf(name, arg)];
  veil.style.setProperty('--vc', TB.shade(t.c2, -.2));
  $('.mark span', veil).textContent = name === 'product' && byId[arg] ? byId[arg].name : (name === 'home' ? 'Tambulam' : TITLES[name] || 'Tambulam');
  if (!reduce) {
    gsap.set(veil, { visibility: 'visible' });
    const tin = gsap.timeline();
    tin.fromTo('.veil .pane', { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: .9, ease: 'expo.inOut' }, 0)
      .fromTo('.veil .edge', { top: '100%', opacity: 1 }, { top: '0%', duration: .9, ease: 'expo.inOut' }, 0)
      .fromTo('.veil .mark', { opacity: 0, y: 20, filter: 'blur(8px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: .6, ease: 'expo.out' }, .55);
    await tin;
  }
  const root = render(name, arg);
  head.classList.remove('hide');
  if (!reduce) {
    const tout = gsap.timeline();
    tout.to('.veil .mark', { opacity: 0, y: -16, filter: 'blur(8px)', duration: .45, ease: 'power2.in' }, .1)
      .to('.veil .pane', { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'expo.inOut' }, .35)
      .fromTo('.veil .edge', { top: '100%' }, { top: '0%', opacity: 0, duration: 1, ease: 'expo.inOut' }, .35);
    setTimeout(() => views[name].enter?.(root), 700);
    await tout;
    gsap.set(veil, { visibility: 'hidden' });
  }
  routing = false;
}
PATHMODE ? addEventListener('popstate', route) : addEventListener('hashchange', route);

/* ---------- divine logo reveal ---------- */
function intro() {
  const el = $('#intro');
  const done = () => { el.remove(); document.body.classList.remove('is-loading'); ST.refresh(); };
  if (reduce) { gsap.to(el, { opacity: 0, duration: .4, onComplete: () => { done(); views[current[0]].enter?.(app.firstElementChild); } }); return; }
  const seen = ls.get('tb-intro'); ls.set('tb-intro', '1');
  const speed = seen ? 2.6 : 1;
  const logo = $('.intro-logo', el), ember = $('.intro-ember', el);
  const lr = logo.getBoundingClientRect();
  gsap.set(ember, { left: lr.left + lr.width / 2, top: lr.bottom + 30, margin: -4.5 });
  const sm = new TB.Smoke($('#intro-smoke'), { rate: .9, size: 1.2, alpha: .65, src: () => [lr.left + lr.width / 2, lr.bottom + 26] });
  const dust = new TB.Field($('#intro-dust'), { kinds: ['dust'], count: 60, fx: 'spark', col: '#e8c27a', acc: '#f4ddaa', slow: 1.2 });
  const md = $('.intro-mandala', el);
  md.innerHTML = mandalaSVG().replace('class="mandala ', 'class="');
  const draws = $$('.draw', el);
  draws.forEach(p => { const L = p.getTotalLength ? p.getTotalLength() : 3000; p.style.strokeDasharray = L; p.style.strokeDashoffset = L; });
  drawSVG(md);
  const slvi = $('.slvi', el);
  gsap.set(slvi, { strokeDasharray: 1400, strokeDashoffset: 1400, fillOpacity: 0 });
  gsap.set(['.ring-fill', '.ring-cut'], { opacity: 0 });
  gsap.set('.intro-word span', { yPercent: 120, opacity: 0 });
  gsap.set(['.intro-rays', '.intro-halo'], { opacity: 0, scale: .6 });
  const total = 4.4 / speed;
  const loaded = new Promise(r => { if (document.readyState === 'complete') r(); else addEventListener('load', r, { once: true }); setTimeout(r, 6000); });
  const tl = gsap.timeline({ paused: true });
  tl.timeScale(speed);
  tl.fromTo(ember, { scale: 0 }, { scale: 1, duration: .6, ease: 'back.out(3)' }, 0)
    .to('.intro-halo', { opacity: 1, scale: 1, duration: 2.4, ease: 'power2.out' }, .3)
    .to($$('.dr', md), { strokeDashoffset: 0, duration: 2.6, stagger: { amount: 1.2 }, ease: 'power2.inOut' }, .4)
    .to('.intro-rays', { opacity: .9, scale: 1, duration: 2.4, ease: 'power2.out' }, .9)
    .to('.ring-line', { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut' }, .6)
    .to('.globe .draw', { strokeDashoffset: 0, duration: 1.2, stagger: .08, ease: 'power2.inOut' }, .8)
    .to(['.ring-fill', '.ring-cut'], { opacity: 1, duration: .6 }, 1.75)
    .to('.ring-line', { opacity: 0, duration: .4 }, 1.9)
    .to(slvi, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut' }, 1.6)
    .to(slvi, { fillOpacity: 1, duration: .6 }, 2.4)
    .fromTo('.shine', { x: -300 }, { x: 1500, duration: 1.1, ease: 'power2.inOut' }, 2.6)
    .to('.logo-real', { opacity: 1, duration: .7 }, 2.9)
    .to('.logo-svg', { opacity: 0, duration: .7 }, 3.1)
    .to('.intro-word span', { yPercent: 0, opacity: 1, duration: 1.4, stagger: .07, ease: 'expo.out' }, 2.7)
    .fromTo('.intro-tag', { opacity: 0, y: 14, filter: 'blur(8px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.2, ease: 'expo.out' }, 3.3)
    .to(ember, { y: -10, scale: .6, opacity: .5, duration: 1.2 }, 2.8);
  let left = false;
  const leave = () => {
    if (left) return; left = true;
    tl.pause();
    const br = $('.brand img').getBoundingClientRect(), r = logo.getBoundingClientRect();
    const x = br.left + br.width / 2 - (r.left + r.width / 2), y = br.top + br.height / 2 - (r.top + r.height / 2), s = br.width / r.width;
    gsap.set(el, { clipPath: 'circle(150% at 50% 50%)' });
    const out = gsap.timeline({ onComplete: () => { sm.destroy(); dust.destroy(); done(); } });
    out.to(['.intro-word', '.intro-tag', '.intro-skip', ember], { opacity: 0, y: -20, filter: 'blur(8px)', duration: .6, ease: 'power2.in' }, 0)
      .to(['.intro-rays', '.intro-mandala'], { scale: 1.6, opacity: 0, duration: 1.4, ease: 'power2.in' }, 0)
      .to('.intro-halo', { scale: 3, opacity: 0, duration: 1.4, ease: 'power2.in' }, .1)
      .set('.logo-real', { opacity: 1 }, 0).set('.logo-svg', { opacity: 0 }, 0)
      .to(logo, { x, y, scale: s, duration: 1.3, ease: 'expo.inOut' }, .25)
      .to(el, { clipPath: `circle(0% at ${br.left + br.width / 2}px ${br.top + br.height / 2}px)`, duration: 1.4, ease: 'expo.inOut' }, .3)
      .add(() => views[current[0]].enter?.(app.firstElementChild), .7);
  };
  $('.intro-skip', el).onclick = leave;
  Promise.race([document.fonts?.ready || Promise.resolve(), new Promise(r => setTimeout(r, 1200))]).then(() => {
    tl.play();
    Promise.all([loaded, new Promise(r => setTimeout(r, (total + .6) * 1000))]).then(leave);
  });
}

fixLinks();
route();
intro();
}
