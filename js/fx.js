/* Tambulam FX: drifting petals / spices and incense smoke, drawn on canvas. */
(function () {
  const TB = (window.TB = window.TB || {});
  const DPR = Math.min(window.devicePixelRatio || 1, 2);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = a => a[(Math.random() * a.length) | 0];

  /* ---------- sprites ---------- */
  const spriteCache = new Map();
  function sprite(kind, col, s) {
    const key = kind + col + s;
    if (spriteCache.has(key)) return spriteCache.get(key);
    const c = document.createElement('canvas');
    c.width = c.height = s * 2;
    const g = c.getContext('2d');
    g.translate(s, s);
    const L = TB.shade(col, 0.55), D = TB.shade(col, -0.25);
    const grad = (x0, y0, x1, y1, a, b) => { const q = g.createLinearGradient(x0, y0, x1, y1); q.addColorStop(0, a); q.addColorStop(1, b); return q; };
    switch (kind) {
      case 'petal': { // rose petal
        g.fillStyle = grad(0, -s, 0, s, L, col);
        g.beginPath(); g.moveTo(0, s * .9);
        g.bezierCurveTo(s * .95, s * .4, s * .8, -s * .85, 0, -s * .6);
        g.bezierCurveTo(-s * .8, -s * .85, -s * .95, s * .4, 0, s * .9); g.fill();
        g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = s * .05;
        g.beginPath(); g.moveTo(0, s * .7); g.quadraticCurveTo(s * .1, 0, 0, -s * .4); g.stroke();
        break; }
      case 'champa': {
        g.fillStyle = grad(0, -s, 0, s, '#fff6c9', col);
        g.beginPath(); g.moveTo(0, s);
        g.bezierCurveTo(s * .5, s * .3, s * .35, -s * .7, 0, -s);
        g.bezierCurveTo(-s * .35, -s * .7, -s * .5, s * .3, 0, s); g.fill();
        break; }
      case 'jasmine': {
        g.fillStyle = '#fffdf4';
        for (let i = 0; i < 5; i++) {
          g.save(); g.rotate(i * Math.PI * 2 / 5);
          g.beginPath(); g.ellipse(0, -s * .45, s * .22, s * .45, 0, 0, 7); g.fill(); g.restore();
        }
        g.fillStyle = '#f2d27a'; g.beginPath(); g.arc(0, 0, s * .14, 0, 7); g.fill();
        break; }
      case 'bud': { // lavender sprig
        g.strokeStyle = '#5d7a4a'; g.lineWidth = s * .06;
        g.beginPath(); g.moveTo(0, s * .95); g.lineTo(0, -s * .2); g.stroke();
        for (let i = 0; i < 6; i++) {
          const y = -s * .85 + i * s * .2, w = s * (.16 + i * .02);
          g.fillStyle = i % 2 ? col : L;
          g.beginPath(); g.ellipse(-w * .6, y, w, w * .7, -.5, 0, 7); g.fill();
          g.beginPath(); g.ellipse(w * .6, y, w, w * .7, .5, 0, 7); g.fill();
        }
        break; }
      case 'chip': { // sandalwood chip
        g.fillStyle = grad(-s, 0, s, 0, '#e8b98a', '#9a5a2c');
        g.beginPath(); g.roundRect(-s * .8, -s * .32, s * 1.6, s * .64, s * .12); g.fill();
        g.strokeStyle = 'rgba(90,45,15,.45)'; g.lineWidth = s * .05;
        for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(-s * .7, i * s * .1); g.quadraticCurveTo(0, i * s * .1 + s * .06, s * .7, i * s * .1); g.stroke(); }
        break; }
      case 'spark': {
        const r = g.createRadialGradient(0, 0, 0, 0, 0, s);
        r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.25, TB.rgba(L, .8)); r.addColorStop(1, TB.rgba(col, 0));
        g.fillStyle = r; g.beginPath(); g.arc(0, 0, s, 0, 7); g.fill();
        g.fillStyle = '#fff';
        g.beginPath(); g.moveTo(0, -s); g.quadraticCurveTo(0, 0, s, 0); g.quadraticCurveTo(0, 0, 0, s); g.quadraticCurveTo(0, 0, -s, 0); g.quadraticCurveTo(0, 0, 0, -s); g.fill();
        break; }
      case 'marigold': {
        for (let ring = 0; ring < 3; ring++) {
          const rr = s * (.85 - ring * .25);
          g.fillStyle = ring === 0 ? D : ring === 1 ? col : L;
          for (let i = 0; i < 14; i++) {
            const a = i / 14 * Math.PI * 2 + ring * .3;
            g.beginPath(); g.arc(Math.cos(a) * rr * .7, Math.sin(a) * rr * .7, rr * .32, 0, 7); g.fill();
          }
        }
        break; }
      case 'rice': { // akshata: turmeric rice
        g.fillStyle = grad(0, -s, 0, s, '#fff4b0', col);
        g.beginPath(); g.ellipse(0, 0, s * .28, s * .75, 0, 0, 7); g.fill();
        break; }
      case 'ember': {
        const r = g.createRadialGradient(0, 0, 0, 0, 0, s);
        r.addColorStop(0, 'rgba(255,240,200,1)'); r.addColorStop(.3, 'rgba(255,150,40,.9)'); r.addColorStop(1, 'rgba(255,80,0,0)');
        g.fillStyle = r; g.beginPath(); g.arc(0, 0, s, 0, 7); g.fill();
        break; }
      case 'dust': {
        const r = g.createRadialGradient(0, 0, 0, 0, 0, s);
        r.addColorStop(0, 'rgba(255,248,220,1)'); r.addColorStop(.2, 'rgba(240,200,120,.9)'); r.addColorStop(.55, 'rgba(214,160,70,.25)'); r.addColorStop(1, 'rgba(214,160,70,0)');
        g.fillStyle = r; g.beginPath(); g.arc(0, 0, s, 0, 7); g.fill();
        break; }
      case 'smoke': {
        const r = g.createRadialGradient(0, 0, 0, 0, 0, s);
        r.addColorStop(0, 'rgba(255,255,255,.55)'); r.addColorStop(.5, 'rgba(255,255,255,.18)'); r.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = r; g.beginPath(); g.arc(0, 0, s, 0, 7); g.fill();
        break; }
    }
    spriteCache.set(key, c);
    return c;
  }

  TB.shade = function (hex, amt) {
    let n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const f = v => Math.round(amt > 0 ? v + (255 - v) * amt : v * (1 + amt));
    return '#' + ((1 << 24) | (f(r) << 16) | (f(g) << 8) | f(b)).toString(16).slice(1);
  };
  TB.rgba = function (hex, a) {
    const n = parseInt(hex.slice(1), 16);
    return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
  };

  /* palette per effect: second kinds give variety */
  const MIX = {
    petal: ['petal', 'petal', 'petal', 'spark'],
    bud: ['bud', 'bud', 'petal', 'spark'],
    chip: ['chip', 'chip', 'ember', 'spark'],
    champa: ['champa', 'champa', 'jasmine', 'spark'],
    spark: ['spark', 'spark', 'jasmine', 'petal'],
    marigold: ['marigold', 'marigold', 'petal', 'ember'],
    rice: ['rice', 'rice', 'rice', 'marigold', 'petal'],
    ember: ['ember', 'ember', 'spark', 'chip'],
    jasmine: ['jasmine', 'jasmine', 'petal', 'spark']
  };

  /* ---------- Particle field ---------- */
  class Field {
    constructor(canvas, opt = {}) {
      this.c = canvas; this.g = canvas.getContext('2d');
      this.n = Math.round((opt.count || 28) * (innerWidth < 760 ? .55 : 1)); this.front = !!opt.front; this.scale = opt.scale || 1; this.kinds = opt.kinds || null; this.slow = opt.slow || 1; this.wind = opt.wind || 0;
      this.list = []; this.mx = 0; this.my = 0; this.t = 0; this.alive = true; this.speed = 1;
      this.set(opt.fx || 'petal', opt.col || '#e0306f', opt.acc || '#ffd3e2');
      this.resize = this.resize.bind(this); this.tick = this.tick.bind(this);
      this.ro = new ResizeObserver(this.resize); this.ro.observe(canvas);
      this.vis = true; this.io = new IntersectionObserver(([e]) => { this.vis = e.isIntersecting; }); this.io.observe(canvas);
      this.resize();
      if (!reduce) requestAnimationFrame(this.tick); else this.drawStatic();
    }
    resize() {
      const r = this.c.getBoundingClientRect();
      this.w = r.width; this.h = r.height;
      this.c.width = Math.max(1, r.width * DPR); this.c.height = Math.max(1, r.height * DPR);
      if (!this.list.length) for (let i = 0; i < this.n; i++) this.list.push(this.spawn(true));
      if (reduce) this.drawStatic();
    }
    set(fx, col, acc) { this.fx = fx; this.col = col; this.acc = acc; }
    burst(k = 14) { for (let i = 0; i < k; i++) { const p = this.spawn(false); if (this.wind) { p.x = rand(-60, this.w * .3); p.y = rand(.1, .9) * this.h; p.vx = rand(3, 7) * p.d; p.vy = rand(-1, 1); } else { p.y = rand(-.1, .6) * this.h; p.vy *= 2.4; p.vx = rand(-2, 2); } this.list.push(p); } }
    spawn(anywhere) {
      const kind = pick(this.kinds || MIX[this.fx] || MIX.petal);
      const d = this.front ? rand(.9, 1.5) : rand(.35, 1);
      const sz = (kind === 'dust' ? rand(3, 7) : kind === 'rice' ? 9 : kind === 'spark' ? 12 : kind === 'ember' ? 10 : kind === 'bud' ? 26 : 18) * d * this.scale;
      const col = kind === 'dust' ? '#e8c27a' : kind === 'chip' || kind === 'ember' ? this.col : Math.random() < .5 ? this.col : this.acc;
      return {
        kind, col: col.length === 7 ? col : '#ffffff', d, sz,
        x: this.wind && !anywhere ? -40 : rand(0, this.w || 800), y: anywhere ? rand(-.1, 1) * (this.h || 600) : this.wind ? rand(-.2, .8) * (this.h || 600) : (kind === 'dust' ? (this.h || 600) + 20 : -40),
        vx: this.wind ? rand(.9, 2.2) * d * this.wind : rand(-.3, .3), vy: (kind === 'dust' ? -rand(.05, .3) : rand(.2, .6) * d) / this.slow, r: rand(0, 6.28), vr: rand(-.012, .012),
        sw: rand(.5, 2), ph: rand(0, 6.28), flip: rand(.01, .04), life: 1
      };
    }
    tick() {
      if (!this.alive) return;
      requestAnimationFrame(this.tick);
      if (this.paused || !this.vis) return;
      const g = this.g, w = this.w, h = this.h;
      this.t += 1;
      g.setTransform(DPR, 0, 0, DPR, 0, 0);
      g.clearRect(0, 0, w, h);
      const list = this.list;
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        if (p.kind !== 'dust') p.vy += (p.d * .45 / this.slow - p.vy) * .02;
        p.x += (p.vx + Math.sin(this.t * .012 * p.sw + p.ph) * .5 * p.d) * this.speed;
        p.y += p.vy * this.speed;
        p.r += p.vr;
        if (!this.wind) p.vx *= .99;
        const px = p.x + this.mx * 30 * p.d, py = p.y + this.my * 20 * p.d;
        if (p.y > h + 60 || p.y < -60 || p.x < -80 || p.x > w + 80) {
          if (list.length > this.n) { list.splice(i, 1); continue; }
          Object.assign(p, this.spawn(false));
          continue;
        }
        const img = sprite(p.kind, p.col, Math.round(p.sz));
        const fl = p.kind === 'spark' || p.kind === 'ember' || p.kind === 'dust' ? 1 : Math.cos(this.t * p.flip + p.ph);
        g.save();
        g.globalAlpha = p.kind === 'spark' || p.kind === 'dust' ? .35 + .65 * Math.abs(Math.sin(this.t * .03 + p.ph)) : .9;
        g.translate(px, py); g.rotate(p.r); g.scale(fl, 1);
        g.drawImage(img, -p.sz, -p.sz, p.sz * 2, p.sz * 2);
        g.restore();
      }
    }
    drawStatic() {
      const g = this.g; g.setTransform(DPR, 0, 0, DPR, 0, 0); g.clearRect(0, 0, this.w, this.h);
      this.list.forEach(p => { const img = sprite(p.kind, p.col, Math.round(p.sz)); g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.drawImage(img, -p.sz, -p.sz, p.sz * 2, p.sz * 2); g.restore(); });
    }
    destroy() { this.alive = false; this.ro.disconnect(); this.io.disconnect(); }
  }

  /* ---------- Smoke ---------- */
  class Smoke {
    constructor(canvas, opt = {}) {
      this.c = canvas; this.g = canvas.getContext('2d');
      this.src = opt.src || (() => [this.w / 2, this.h]);
      this.rate = opt.rate || .6; this.size = opt.size || 1; this.alpha = opt.alpha || .5;
      this.tint = opt.tint || null; this.rise = opt.rise || 1;
      this.list = []; this.t = 0; this.alive = true; this.acc = 0;
      this.resize = this.resize.bind(this); this.tick = this.tick.bind(this);
      this.ro = new ResizeObserver(this.resize); this.ro.observe(canvas); this.resize();
      this.vis = true; this.io = new IntersectionObserver(([e]) => { this.vis = e.isIntersecting; }); this.io.observe(canvas);
      if (!reduce) requestAnimationFrame(this.tick);
    }
    resize() { const r = this.c.getBoundingClientRect(); this.w = r.width; this.h = r.height; this.c.width = Math.max(1, r.width * DPR); this.c.height = Math.max(1, r.height * DPR); }
    emit(x, y, n = 1, spread = 1) {
      for (let i = 0; i < n; i++) this.list.push({ x: x + rand(-2, 2) * spread, y, vx: rand(-.15, .15), vy: -rand(.6, 1.1) * this.rise, s: rand(4, 7) * this.size, a: rand(.5, .9), ph: rand(0, 6.28), age: 0, max: rand(160, 260) });
    }
    tick() {
      if (!this.alive) return;
      requestAnimationFrame(this.tick);
      if (this.paused || !this.vis) return;
      this.t++;
      const g = this.g;
      if (this.rate) {
        this.acc += this.rate;
        const s = this.src();
        if (!s) this.acc = 0;
        while (this.acc >= 1 && s) { this.acc--; this.emit(s[0], s[1]); }
      }
      g.setTransform(DPR, 0, 0, DPR, 0, 0);
      g.clearRect(0, 0, this.w, this.h);
      g.globalCompositeOperation = 'lighter';
      const img = sprite('smoke', '#ffffff', 64);
      const L = this.list;
      for (let i = L.length - 1; i >= 0; i--) {
        const p = L[i]; p.age++;
        if (p.age > p.max) { L.splice(i, 1); continue; }
        const k = p.age / p.max;
        p.vx += Math.sin(p.y * .018 + this.t * .015 + p.ph) * .035 * (0.4 + k);
        p.x += p.vx; p.y += p.vy; p.vy *= .997; p.s += .22 * this.size * (0.6 + k);
        const al = this.alpha * p.a * Math.sin(Math.PI * Math.min(1, k * 1.15)) * (1 - k * .5);
        g.globalAlpha = Math.max(0, al * .5);
        g.drawImage(img, p.x - p.s, p.y - p.s, p.s * 2, p.s * 2);
      }
      g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    }
    destroy() { this.alive = false; this.ro.disconnect(); this.io.disconnect(); }
  }

  TB.Field = Field; TB.Smoke = Smoke; TB.reduce = reduce;
})();
