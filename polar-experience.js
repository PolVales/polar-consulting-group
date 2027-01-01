(() => {
  'use strict';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const nav = document.querySelector('#nav');
  const hero = document.querySelector('.hero');
  const scene = document.querySelector('.sculpture');
  const canvas = document.querySelector('#polar-sculpture');
  let scrollAmount = 0;

  // Statement paragraph: words darken one by one as the reader scrolls through it.
  const reveal = document.querySelector('[data-reveal]');
  const words = [];
  if (reveal) {
    const split = node => {
      [...node.childNodes].forEach(child => {
        if (child.nodeType === 3) {
          const fragment = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { fragment.append(' '); return; }
            const span = document.createElement('span'); span.className = 'w'; span.textContent = part; words.push(span); fragment.append(span);
          });
          child.replaceWith(fragment);
        } else if (child.nodeType === 1) split(child);
      });
    };
    split(reveal);
  }
  const clamp = value => Math.min(1, Math.max(0, value));
  let scrollFrame = 0;
  function updateScroll() {
    scrollFrame = 0;
    nav.classList.toggle('scrolled', window.scrollY > 8);
    scrollAmount = clamp(window.scrollY / (hero.offsetHeight || 1));
    if (reveal) {
      const r = reveal.getBoundingClientRect();
      const progress = clamp((innerHeight * .82 - r.top) / (r.height + innerHeight * .3));
      words.forEach((word, index) => { word.style.opacity = reduced.matches ? 1 : .13 + .87 * clamp(progress * (words.length + 3) - index); });
    }
  }
  addEventListener('scroll', () => { if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScroll); }, {passive: true});
  addEventListener('resize', updateScroll);
  updateScroll();

  // Entrances: anything marked data-in fades up when it enters the viewport.
  const countUp = element => {
    const target = element.querySelector('strong'); if (!target || reduced.matches) return;
    const text = target.textContent, numbers = text.match(/\d+/g).map(Number), start = performance.now();
    const frame = now => {
      const p = Math.min(1, (now - start) / 1500), eased = 1 - Math.pow(1 - p, 4); let i = 0;
      target.textContent = text.replace(/\d+/g, () => Math.round(numbers[i++] * eased));
      if (p < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  };
  const entrances = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('in'); entrances.unobserve(entry.target);
    if (entry.target.hasAttribute('data-count')) countUp(entry.target);
  }), {threshold: .12, rootMargin: '0px 0px -6% 0px'});
  document.querySelectorAll('[data-in]').forEach(element => entrances.observe(element));

  // The nav steps aside while reading down and returns on the way up; the media block grows to full bleed.
  const gauge = document.querySelector('.hero-sub');
  let lastY = window.scrollY;
  const rows = [...document.querySelectorAll('.row')];
  function motion() {
    const y = window.scrollY;
    // Stacked service cards: a card is "on" once it enters, and "past" once the next one has slid over it.
    const tops = rows.map(row => row.getBoundingClientRect().top);
    rows.forEach((row, i) => {
      if (tops[i] < innerHeight * .85) row.classList.add('on');
      row.classList.toggle('past', i < rows.length - 1 && tops[i + 1] - tops[i] < 170);
    });
    nav.classList.toggle('away', y > 400 && y > lastY);
    lastY = y;
    if (scene && gauge) {
      const p = reduced.matches ? 0 : clamp(y / Math.max(1, scene.offsetTop * .9));
      // The block is always full width; a clip reveals it from the content margins out to the screen edges.
      const side = Math.max(0, gauge.getBoundingClientRect().left) * (1 - p);
      scene.style.clipPath = 'inset(0 ' + side.toFixed(1) + 'px round ' + (10 * (1 - p)).toFixed(1) + 'px)';
    }
  }
  const foot = document.querySelector('footer');
  if (foot) new IntersectionObserver(entries => document.body.classList.toggle('at-foot', entries[0].isIntersecting), {threshold: .05}).observe(foot);
  addEventListener('scroll', motion, {passive: true});
  addEventListener('resize', motion);
  motion();
  if (!scene || !canvas) return;

  // POLAR NETWORK — a living neural globe. Square nodes (the logo's dot) are wired
  // into a mesh; yellow data packets hop from node to node, hubs labelled with our
  // services light up as data arrives, a scan line sweeps the sphere and two
  // satellites orbit it. Polaris, the north node, pulses in Polar yellow.
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const INK = '236,236,232', DARK = '11,11,11', YEL = '245,207,0';
  const MONO = 'ui-monospace,SFMono-Regular,Menlo,Consolas,monospace';
  const small = innerWidth < 820;
  const N = small ? 140 : 240, SURFACE = Math.round(N * .74);
  let seedValue = 11; const random = () => (seedValue = (seedValue * 16807) % 2147483647) / 2147483647;
  const golden = Math.PI * (3 - Math.sqrt(5));
  const nodes = [];
  for (let i = 0; i < N; i++) {
    let x, y, z;
    if (i < SURFACE) {
      y = 1 - 2 * (i + .5) / SURFACE; const r = Math.sqrt(1 - y*y), th = golden * i;
      const j = .97 + random() * .06; x = Math.cos(th) * r * j; z = Math.sin(th) * r * j; y *= j;
    } else {
      const u = random() * 2 - 1, th = random() * Math.PI * 2, rr = Math.cbrt(random()) * .72, s = Math.sqrt(1 - u*u);
      x = s * Math.cos(th) * rr; y = u * rr; z = s * Math.sin(th) * rr;
    }
    nodes.push({x, y, z, flash: 0, delay: random(), px: 0, py: 0, pz: 0, k: 0});
  }
  nodes[0].x = 0; nodes[0].y = 1.04; nodes[0].z = 0;
  const edges = [], adj = nodes.map(() => []), seen = new Set();
  nodes.forEach((a, i) => {
    nodes.map((b, j) => [j, (a.x-b.x)**2 + (a.y-b.y)**2 + (a.z-b.z)**2]).filter(e => e[0] !== i)
      .sort((p, q) => p[1] - q[1]).slice(0, 3).forEach(([j]) => {
        const key = i < j ? i + '-' + j : j + '-' + i; if (seen.has(key)) return;
        seen.add(key); edges.push([i, j]); adj[i].push(j); adj[j].push(i);
      });
  });
  const HUBS = ['AI', 'WEB', 'CRM', 'DATA', 'ADS', 'LEADS'];
  const hubs = HUBS.map((label, i) => ({label, index: Math.floor(SURFACE * (.16 + i * .135))}));
  const hubOf = new Map(hubs.map(h => [h.index, h]));
  const packets = [];
  function launch(from) {
    const options = adj[from]; if (!options.length) return;
    packets.push({from, to: options[Math.floor(random() * options.length)], t: random() * .3, speed: .9 + random() * 1.1});
  }
  for (let i = 0; i < (small ? 14 : 26); i++) launch(Math.floor(random() * N));

  let visible = false, destroyed = false, raf = 0, last = 0, elapsed = 0, intro = reduced.matches ? 1 : 0;
  let width = 1, height = 1, dpr = 1, unit = 1, tiltX = 0, tiltY = 0, pointerX = 0, pointerY = 0, mouseX = -1e4, mouseY = -1e4;
  function resize() {
    if (destroyed) return;
    // unit: on big screens the whole drawing (nodes, lines, labels) scales up instead of staying hairline-thin.
    const r = scene.getBoundingClientRect(); unit = Math.min(2.6, Math.max(1, Math.min(r.width, r.height) / 640));
    width = r.width / unit; height = r.height / unit;
    dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(r.width * dpr)); canvas.height = Math.max(1, Math.round(r.height * dpr));
    draw(); start();
  }
  const ease = x => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
  function project(x, y, z, cy, sy, cx, sx, rad, ox, oy) {
    const x1 = x*cy + z*sy, z1 = -x*sy + z*cy;
    const y2 = y*cx - z1*sx, z2 = y*sx + z1*cx;
    const p = 3.4 / (3.4 - z2);
    return [ox + x1*rad*p, oy - y2*rad*p, z2];
  }
  function draw() {
    if (destroyed) return;
    ctx.setTransform(dpr * unit, 0, 0, dpr * unit, 0, 0);
    ctx.clearRect(0, 0, width, height);
    const t = elapsed, scroll = reduced.matches ? 0 : scrollAmount;
    const ry = t * .11 + tiltX + scroll * 1.4, rx = -.34 + tiltY + scroll * .2;
    const cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx);
    const rad = Math.min(width, height) * .37 * (1 + scroll * .18) * (1 + .012 * Math.sin(t * .9));
    const ox = width * .5, oy = height * .5;

    // orbits + satellites
    [[.42, 1.34, .16], [-.62, 1.5, -.11]].forEach(([tilt, r, speed], o) => {
      const ct = Math.cos(tilt), st = Math.sin(tilt);
      ctx.beginPath();
      for (let a = 0; a <= 64; a++) {
        const ang = a / 64 * Math.PI * 2, x = Math.cos(ang) * r, z0 = Math.sin(ang) * r;
        const p = project(x, -z0 * st, z0 * ct, cy, sy, cx, sx, rad * ease(intro), ox, oy);
        a ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]);
      }
      ctx.setLineDash([2, 5]); ctx.strokeStyle = `rgba(${INK},${.22 * intro})`; ctx.lineWidth = 1; ctx.stroke(); ctx.setLineDash([]);
      const ang = t * speed * 2 + o * 2.4, x = Math.cos(ang) * r, z0 = Math.sin(ang) * r;
      const p = project(x, -z0 * st, z0 * ct, cy, sy, cx, sx, rad * ease(intro), ox, oy), s = 3 + (p[2] + 1.5);
      ctx.fillStyle = `rgba(${YEL},${(.55 + .45 * (p[2] > 0)) * intro})`; ctx.fillRect(p[0] - s/2, p[1] - s/2, s, s);
    });

    // project nodes
    for (const n of nodes) {
      n.k = ease((intro - n.delay * .45) / .55);
      const p = project(n.x * n.k, n.y * n.k, n.z * n.k, cy, sy, cx, sx, rad, ox, oy);
      n.px = p[0]; n.py = p[1]; n.pz = p[2];
    }

    // edges, batched by depth
    const buckets = [[], [], [], []];
    for (const e of edges) {
      const a = nodes[e[0]], b = nodes[e[1]], d = (a.pz + b.pz) / 2;
      buckets[Math.min(3, Math.max(0, Math.floor((d + 1) * 2)))].push(e);
    }
    buckets.forEach((list, i) => {
      ctx.beginPath();
      for (const [ai, bi] of list) { const a = nodes[ai], b = nodes[bi]; ctx.moveTo(a.px, a.py); ctx.lineTo(b.px, b.py); }
      ctx.strokeStyle = `rgba(${INK},${[.05, .1, .17, .27][i] * intro})`; ctx.lineWidth = i > 1 ? 1 : .7; ctx.stroke();
    });
    for (const [ai, bi] of edges) {
      const a = nodes[ai], b = nodes[bi], f = Math.max(a.flash, b.flash);
      if (f < .4) continue;
      ctx.beginPath(); ctx.moveTo(a.px, a.py); ctx.lineTo(b.px, b.py);
      ctx.strokeStyle = `rgba(${YEL},${(f - .4) * 1.4})`; ctx.lineWidth = 1.4; ctx.stroke();
    }

    // scan line: a latitude ring sweeping the globe (front half only)
    if (intro > .9) {
      const lat = Math.sin(t * .55) * .92, rr = Math.sqrt(1 - lat*lat);
      ctx.beginPath(); let pen = false;
      for (let a = 0; a <= 72; a++) {
        const ang = a / 72 * Math.PI * 2, p = project(Math.cos(ang)*rr, lat, Math.sin(ang)*rr, cy, sy, cx, sx, rad, ox, oy);
        if (p[2] > -.05) { pen ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); pen = true; } else pen = false;
      }
      ctx.strokeStyle = `rgba(${YEL},.55)`; ctx.lineWidth = 1.2; ctx.stroke();
      for (const n of nodes) if (Math.abs(n.y - lat) < .035 && n.pz > 0) n.flash = Math.max(n.flash, .32);
    }

    // packets
    if (intro > .85) for (const pk of packets) {
      const a = nodes[pk.from], b = nodes[pk.to], t0 = Math.max(0, pk.t - .35);
      const hx = a.px + (b.px - a.px) * pk.t, hy = a.py + (b.py - a.py) * pk.t;
      ctx.beginPath(); ctx.moveTo(a.px + (b.px - a.px) * t0, a.py + (b.py - a.py) * t0); ctx.lineTo(hx, hy);
      const depth = (a.pz + b.pz) / 2, alpha = .45 + .55 * Math.max(0, Math.min(1, (depth + 1) / 1.6));
      ctx.strokeStyle = `rgba(${YEL},${alpha})`; ctx.lineWidth = 1.8; ctx.stroke();
      ctx.fillStyle = `rgba(${YEL},${alpha})`; ctx.fillRect(hx - 2, hy - 2, 4, 4);
    }

    // nodes (back to front)
    const order = nodes.map((n, i) => i).sort((p, q) => nodes[p].pz - nodes[q].pz);
    for (const i of order) {
      const n = nodes[i], dz = (n.pz + 1.1) / 2.2, hub = hubOf.has(i);
      let s = (1.4 + 2.4 * dz) * (hub ? 1.7 : 1) + n.flash * 3;
      const near = Math.hypot(n.px - mouseX, n.py - mouseY) < 26;
      if (near) { n.flash = Math.max(n.flash, .9); }
      if (i === 0) continue;
      const ink = `rgba(${INK},${(.22 + .7 * dz) * n.k})`;
      ctx.fillStyle = n.flash > .2 ? `rgba(${YEL},${Math.max(.35, n.flash) * n.k})` : ink;
      ctx.fillRect(n.px - s/2, n.py - s/2, s, s);
      if (n.flash > .3) { ctx.strokeStyle = `rgba(${YEL},${n.flash * .6})`; ctx.lineWidth = 1; s += 6 + (1 - n.flash) * 10; ctx.strokeRect(n.px - s/2, n.py - s/2, s, s); }
    }

    // hub labels (front-facing only)
    ctx.font = `600 ${small ? 9 : 10}px ${MONO}`; ctx.textBaseline = 'middle';
    for (const h of hubs) {
      const n = nodes[h.index]; if (n.pz < .05 || intro < .95) continue;
      const a = Math.min(1, (n.pz - .05) * 3), text = h.label, w = ctx.measureText(text).width + 12;
      const lx = n.px + 14, ly = n.py - 14;
      ctx.strokeStyle = `rgba(${INK},${.5 * a})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(n.px + 3, n.py - 3); ctx.lineTo(lx, ly); ctx.stroke();
      ctx.fillStyle = n.flash > .25 ? `rgba(${YEL},${a})` : `rgba(${DARK},${.85 * a})`; ctx.fillRect(lx, ly - 9, w, 18);
      ctx.strokeStyle = `rgba(${INK},${.7 * a})`; ctx.strokeRect(lx + .5, ly - 8.5, w - 1, 17);
      ctx.fillStyle = `rgba(${n.flash > .25 ? DARK : INK},${a})`; ctx.fillText(text, lx + 6, ly + .5);
    }

    // Polaris: the north node
    const pol = nodes[0], pulse = (t * .45) % 1;
    if (pol.k > .01) {
      ctx.fillStyle = `rgba(${YEL},${pol.k})`; ctx.fillRect(pol.px - 5, pol.py - 5, 10, 10);
      const ps = 10 + pulse * 34; ctx.strokeStyle = `rgba(${YEL},${(1 - pulse) * .9 * pol.k})`; ctx.lineWidth = 1.5; ctx.strokeRect(pol.px - ps/2, pol.py - ps/2, ps, ps);
      ctx.font = `600 9px ${MONO}`; ctx.fillStyle = `rgba(${INK},${.75 * pol.k})`; ctx.fillText('N 90°', pol.px + 12, pol.py - 12);
    }
    scene.classList.add('is-live');
  }
  function update(dt) {
    elapsed += dt;
    intro = Math.min(1, intro + dt / 2.4);
    const e = 1 - Math.exp(-dt * 3);
    tiltX += (pointerX - tiltX) * e; tiltY += (pointerY - tiltY) * e;
    for (const n of nodes) n.flash *= Math.exp(-dt * 2.2);
    if (intro > .85) for (const pk of packets) {
      pk.t += dt * pk.speed;
      if (pk.t >= 1) {
        const prev = pk.from; pk.from = pk.to; nodes[pk.from].flash = 1;
        const options = adj[pk.from].filter(j => j !== prev);
        pk.to = (options.length ? options : adj[pk.from])[Math.floor(random() * (options.length || adj[pk.from].length))];
        pk.t = 0;
      }
    }
    while (packets.length > (small ? 40 : 70)) packets.shift();
  }
  function stop() { cancelAnimationFrame(raf); raf = 0; last = 0; }
  function tick(now) {
    raf = 0; if (!visible || document.hidden || reduced.matches || destroyed) { last = 0; return; }
    if (!last) last = now - 16;
    update(Math.min((now - last) / 1000, .05)); last = now; draw();
    raf = requestAnimationFrame(tick);
  }
  function start() { if (visible && !document.hidden && !reduced.matches && !destroyed && !raf) raf = requestAnimationFrame(tick); }
  const resizeObserver = new ResizeObserver(resize); resizeObserver.observe(scene);
  const observer = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; if (visible) start(); else stop(); }, {threshold: .01}); observer.observe(hero);
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else start(); });
  reduced.addEventListener('change', () => { stop(); intro = 1; tiltX = tiltY = 0; draw(); start(); });
  hero.addEventListener('pointermove', event => {
    const r = scene.getBoundingClientRect();
    mouseX = (event.clientX - r.left) / unit; mouseY = (event.clientY - r.top) / unit;
    if (reduced.matches) return;
    pointerX = (mouseX / width - .5) * .7; pointerY = (mouseY / height - .5) * .35;
  }, {passive: true});
  hero.addEventListener('pointerdown', event => {
    const r = scene.getBoundingClientRect(), x = (event.clientX - r.left) / unit, y = (event.clientY - r.top) / unit;
    let best = -1, bd = 1e9;
    nodes.forEach((n, i) => { const d = Math.hypot(n.px - x, n.py - y); if (d < bd && n.pz > -.2) { bd = d; best = i; } });
    if (best < 0 || bd > 90) return;
    nodes[best].flash = 1; for (let i = 0; i < 8; i++) launch(best);
    if (reduced.matches) draw();
  }, {passive: true});
  hero.addEventListener('pointerleave', () => { pointerX = pointerY = 0; mouseX = mouseY = -1e4; });
  addEventListener('pagehide', event => { stop(); if (event.persisted) return; destroyed = true; resizeObserver.disconnect(); observer.disconnect(); });
  addEventListener('pageshow', () => { if (!destroyed) start(); });
  resize();
})();

// Diagnosis calculator: everything is computed in the browser, nothing is stored or sent.
(() => {
  'use strict';
  const source = document.getElementById('diag-data'), form = document.getElementById('diag-form');
  if (!source || !form) return;
  const D = JSON.parse(source.textContent);
  const $ = id => document.getElementById(id);
  const nf = new Intl.NumberFormat(D.locale, {maximumFractionDigits: 0});
  const nf1 = new Intl.NumberFormat(D.locale, {minimumFractionDigits: 1, maximumFractionDigits: 1});
  const WEEKS = 46, SHARE = .4, FTE_HOURS = 1720;
  const PAIN_KEYS = ['wa', 'data', 'reports', 'followup', 'admin'];
  const DEFAULT_ORDER = ['followup', 'data', 'reports', 'wa', 'admin'];
  const fill = (text, values) => text.replace(/\{(\w+)\}/g, (m, k) => values[k]);
  const picked = name => [...form.querySelectorAll('input[name="' + name + '"]:checked')].map(i => +i.value);
  let shown = 0, tweenFrame = 0;
  function tween(target) {
    const el = $('dg-hours-total'), from = shown, start = performance.now();
    cancelAnimationFrame(tweenFrame);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || typeof requestAnimationFrame !== 'function') { shown = target; el.textContent = nf.format(target); return; }
    const frame = now => {
      const p = Math.min(1, (now - start) / 450), eased = 1 - Math.pow(1 - p, 3);
      shown = Math.round(from + (target - from) * eased); el.textContent = nf.format(shown);
      if (p < 1) tweenFrame = requestAnimationFrame(frame);
    };
    tweenFrame = requestAnimationFrame(frame);
  }
  function update() {
    ['people', 'hours', 'cost'].forEach(id => { const r = $('dg-' + id); $('dg-' + id + '-out').textContent = r.value + r.dataset.suffix; r.style.setProperty('--p', ((r.value - r.min) / (r.max - r.min) * 100) + '%'); });
    const people = +$('dg-people').value, hours = +$('dg-hours').value, cost = +$('dg-cost').value;
    const total = Math.round(people * hours * WEEKS * SHARE), euros = Math.round(total * cost / 100) * 100;
    const resp = picked('resp')[0] ?? 2, revenue = picked('revenue')[0] ?? 1, pains = picked('pains');
    tween(total);
    if (bar) { $('dg-bar-h').textContent = nf.format(total); $('dg-bar-e').textContent = fill(D.barEur, {eur: nf.format(euros)}); }
    $('dg-sub').innerHTML = fill(D.sub, {eur: nf.format(euros), fte: nf1.format(total / FTE_HOURS)});
    const keys = [];
    if (resp >= 2) keys.push('speed');
    pains.forEach(i => keys.push(PAIN_KEYS[i]));
    DEFAULT_ORDER.forEach(k => { if (!keys.includes(k)) keys.push(k); });
    const list = $('dg-actions'); list.textContent = '';
    keys.slice(0, 3).forEach(k => {
      const li = document.createElement('li'), b = document.createElement('b');
      b.textContent = D.actions[k][0]; li.append(b, D.actions[k][1]); list.append(li);
    });
    const m = D.m, company = $('dg-company').value.trim(), lines = [m.hi, ''];
    if (company) lines.push(m.company + ': ' + company);
    lines.push(m.sector + ': ' + D.sectors[+$('dg-sector').value]);
    lines.push(m.revenue + ': ' + D.revenue[revenue]);
    lines.push(m.team + ': ' + fill(m.teamv, {p: people, h: hours, c: cost}));
    lines.push(m.resp + ': ' + D.resp[resp]);
    if (pains.length) lines.push(m.pains + ': ' + pains.map(i => D.pains[i]).join('; '));
    lines.push(m.est + ': ' + fill(m.estv, {hours: nf.format(total), eur: nf.format(euros)}));
    lines.push('', m.ask);
    const text = lines.join('\n');
    $('dg-wa').href = 'https://wa.me/' + D.wa + '?text=' + encodeURIComponent(text);
    summary = text; subject = D.subject + (company ? ' · ' + company : '');
  }
  let summary = '', subject = D.subject;
  const mailForm = $('dg-mailform'), status = $('dg-status'), send = $('dg-send');
  if (D.formKey) {
    mailForm.hidden = false;
    mailForm.addEventListener('submit', async event => {
      event.preventDefault();
      const email = $('dg-email').value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { status.textContent = D.mail.invalid; status.dataset.state = 'error'; $('dg-email').focus(); return; }
      send.disabled = true; status.textContent = D.mail.sending; status.dataset.state = '';
      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST', headers: {'Content-Type': 'application/json', Accept: 'application/json'},
          body: JSON.stringify({access_key: D.formKey, subject, from_name: 'polarconsultinggroup.com', email, message: summary, botcheck: $('dg-bot').checked})
        });
        const result = await response.json();
        if (!response.ok || !result.success) throw new Error(result.message || response.status);
        status.textContent = D.mail.sent; status.dataset.state = 'ok'; mailForm.classList.add('is-sent');
        if (window.polarTrack) window.polarTrack('generate_lead', 'Lead', {method: 'email'});
      } catch (error) {
        status.textContent = D.mail.error; status.dataset.state = 'error'; send.disabled = false;
      }
    });
  }
  form.addEventListener('input', () => { if (window.polarTrack) window.polarTrack('diagnostico_inicio', null, null, true); }, {once: true});
  // Phone-only bar: keeps the live result in view while the visitor is still answering, and jumps to the full result.
  const bar = $('dg-bar'), result = $('dg-result');
  if (bar) {
    const place = () => {
      const f = form.getBoundingClientRect(), r = result.getBoundingClientRect();
      const show = innerWidth < 900 && f.top < innerHeight * .55 && r.top > innerHeight - 90;
      bar.classList.toggle('show', show); document.body.classList.toggle('bar-on', show);
    };
    addEventListener('scroll', place, {passive: true}); addEventListener('resize', place); place();
  }
  form.addEventListener('input', update);
  form.addEventListener('change', update);
  update();
})();

// Autodiagnóstico «¿Cuántos clientes pierdes?»: se calcula en el navegador; solo sale algo si el visitante abre WhatsApp.
(() => {
  'use strict';
  const source = document.getElementById('lq-data'), form = document.getElementById('lq-form');
  if (!source || !form) return;
  const D = JSON.parse(source.textContent);
  const $ = id => document.getElementById(id);
  const fill = (text, values) => text.replace(/\{(\w+)\}/g, (m, k) => values[k]);
  function update() {
    let answered = 0, leaks = 0; const bad = [], good = [], lines = [];
    D.q.forEach(q => {
      const el = form.querySelector('input[name="lq-' + q.k + '"]:checked');
      if (!el) return;
      const o = q.o[+el.value]; answered++;
      lines.push('· ' + q.s + ': ' + o[0]);
      if (o[1]) { leaks++; bad.push(q.k); } else good.push(q.s);
    });
    const ch = [...form.querySelectorAll('input[name="lq-ch"]:checked')].map(i => D.ch[+i.value]);
    const done = answered === D.q.length;
    $('lq-n').textContent = done ? leaks : '–';
    $('lq-sub').textContent = done ? D.r.lv[leaks === 0 ? 0 : leaks <= 2 ? 1 : 2] : (answered ? fill(D.r.partial, {n: answered}) : D.r.none);
    const list = $('lq-actions'); list.textContent = '';
    bad.forEach(k => {
      const li = document.createElement('li'), b = document.createElement('b'), a = document.createElement('a');
      a.href = '/' + D.fix[k][2]; a.textContent = D.fix[k][0]; b.append(a); li.append(b, D.fix[k][1]); list.append(li);
    });
    $('lq-start').hidden = !bad.length;
    $('lq-okwrap').hidden = !good.length; $('lq-ok').textContent = good.join(' · ');
    const msg = [D.m.hi];
    if (done) msg.push(fill(D.m.res, {n: leaks}));
    if (lines.length) msg.push('', ...lines);
    if (ch.length) msg.push('· ' + D.m.ch + ': ' + ch.join(', '));
    msg.push('', D.m.ask);
    $('lq-wa').href = 'https://wa.me/' + D.wa + '?text=' + encodeURIComponent(msg.join('\n'));
  }
  form.addEventListener('change', () => { if (window.polarTrack) window.polarTrack('autodiagnostico_inicio', null, null, true); }, {once: true});
  form.addEventListener('change', update);
  update();
})();

// Analytics with consent: GA4 and the Meta pixel load only after the visitor accepts.
(() => {
  'use strict';
  const source = document.getElementById('track-data');
  if (!source) return;
  const C = JSON.parse(source.textContent);
  if (!C.ga && !C.pixel) return;
  const KEY = 'polar-consent', banner = document.getElementById('consent');
  let loaded = false; const pending = [];
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  function send(name, metaEvent, params) {
    if (C.ga) gtag('event', name, params || {});
    if (C.pixel && metaEvent && window.fbq) window.fbq('track', metaEvent);
  }
  window.polarTrack = (name, metaEvent, params, keep) => { if (loaded) send(name, metaEvent, params); else if (keep) pending.push([name, metaEvent, params]); };
  function load() {
    if (loaded) return; loaded = true;
    if (C.ga) {
      // Google now issues the tag as a GTM-… container loaded through gtm.js (no config call); older G-… IDs use gtag/js.
      const container = C.ga.indexOf('GTM-') === 0;
      const s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/' + (container ? 'gtm.js' : 'gtag/js') + '?id=' + encodeURIComponent(C.ga);
      document.head.appendChild(s); gtag('js', new Date()); if (!container) gtag('config', C.ga);
    }
    if (C.pixel) {
      (function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = true; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = true; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
      window.fbq('init', C.pixel); window.fbq('track', 'PageView');
    }
    pending.splice(0).forEach(p => send(p[0], p[1], p[2]));
  }
  const read = () => { try { return localStorage.getItem(KEY); } catch (error) { return null; } };
  const write = value => { try { localStorage.setItem(KEY, value); } catch (error) {} };
  const choice = read();
  if (choice === 'yes') load(); else if (choice !== 'no') banner.hidden = false;
  document.getElementById('consent-yes').addEventListener('click', () => { write('yes'); banner.hidden = true; load(); });
  document.getElementById('consent-no').addEventListener('click', () => { write('no'); banner.hidden = true; });
  const reopen = document.getElementById('cookie-open');
  if (reopen) reopen.addEventListener('click', () => { banner.hidden = false; });
  document.addEventListener('click', event => {
    const quiz = event.target.closest && event.target.closest('a[data-cta][href*="clientes-pierdes"]');
    if (quiz) { window.polarTrack('autodiagnostico_clic', 'ViewContent', {placement: quiz.getAttribute('data-cta'), page_path: location.pathname}); return; }
    const link = event.target.closest && event.target.closest('a[href*="wa.me"],a[href^="tel:"],a[href^="mailto:"]');
    if (!link) return;
    const href = link.getAttribute('href') || '';
    const params = {placement: link.getAttribute('data-cta') || 'otro', page_path: location.pathname};
    if (link.id === 'dg-wa') window.polarTrack('generate_lead', 'Lead', {method: 'whatsapp', placement: 'diagnostico', page_path: location.pathname});
    else if (link.id === 'lq-wa') window.polarTrack('generate_lead', 'Lead', {method: 'whatsapp', placement: 'autodiagnostico', page_path: location.pathname});
    else if (href.indexOf('tel:') === 0) window.polarTrack('contact_phone', 'Contact', params);
    else if (href.indexOf('mailto:') === 0) window.polarTrack('contact_email', 'Contact', params);
    else window.polarTrack('contact_whatsapp', 'Contact', params);
  });
})();

// Páginas de aterrizaje: formulario «te llamamos» (Web3Forms). Cuenta como generate_lead si hay consentimiento.
(() => {
  'use strict';
  const form = document.getElementById('lp-form'); if (!form) return;
  const $ = id => document.getElementById(id), status = $('lp-status'), send = $('lp-send');
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const name = $('lp-name').value.trim(), company = $('lp-company').value.trim(), phone = $('lp-phone').value.trim();
    const fail = (el, msg) => { status.textContent = msg; status.dataset.state = 'error'; el.focus(); };
    if (!name) return fail($('lp-name'), 'Escribe tu nombre.');
    if (!company) return fail($('lp-company'), 'Escribe el nombre de la empresa.');
    if (phone.replace(/\D/g, '').length < 9) return fail($('lp-phone'), 'Escribe un teléfono válido.');
    send.disabled = true; status.textContent = 'Enviando…'; status.dataset.state = '';
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST', headers: {'Content-Type': 'application/json', Accept: 'application/json'},
        body: JSON.stringify({access_key: form.dataset.key, subject: 'Quieren que les llamemos: ' + company + ' (' + form.dataset.topic + ')', from_name: 'polarconsultinggroup.com',
          name, company, phone, message: 'Página: ' + location.pathname + '\nInterés: ' + form.dataset.topic, botcheck: $('lp-bot').checked})
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message || response.status);
      status.textContent = 'Recibido. Te llamamos en menos de 24 horas laborables.'; status.dataset.state = 'ok'; form.classList.add('is-sent');
      if (window.polarTrack) window.polarTrack('generate_lead', 'Lead', {method: 'formulario', placement: 'lp', page_path: location.pathname});
    } catch (error) {
      status.textContent = 'No se ha podido enviar. Escríbenos por WhatsApp o llama al 647 06 98 50.'; status.dataset.state = 'error'; send.disabled = false;
    }
  });
})();
