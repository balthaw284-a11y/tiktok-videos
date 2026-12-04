// Retro cut-out motion kit (GSAP timeline driven by HyperFrames)
(function () {
  const P = { cream: '#F2E6CF', creamW: '#FBF5E8', beige: '#E3CFA6', brick: '#B8452F', blue: '#5B7A99', blueD: '#3E5A75', olive: '#7A7F3A', yellow: '#E0B04A', ink: '#231F1C', pink: '#D9897A', sand: '#D8B98A' };
  const tl = gsap.timeline({ paused: true });
  window.__timelines = window.__timelines || {}; window.__timelines.root = tl;
  window.SFX = [];
  let warpOn = !!(window.VIDEO && window.VIDEO.warp);
  const WP = (window.VIDEO && window.VIDEO.warp) || [[0, 0]];
  const W = (t) => { if (!warpOn || typeof t !== 'number') return t; for (let i = 1; i < WP.length; i++) { if (t <= WP[i][0]) { const [a0, b0] = WP[i - 1], [a1, b1] = WP[i]; return b0 + (t - a0) * (b1 - b0) / (a1 - a0); } } const L = WP[WP.length - 1]; return L[1] + (t - L[0]); };
  if (warpOn) { [['to', 2], ['from', 2], ['fromTo', 3], ['set', 2], ['add', 1]].forEach(([m, i]) => { const o = tl[m].bind(tl); tl[m] = (...a) => { if (typeof a[i] === 'number') a[i] = W(a[i]); return o(...a); }; }); }
  let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const rr = (a, b) => a + (b - a) * rnd();
  const $ = (s) => document.querySelector(s);
  const root = $('#root'), stage = $('#stage');

  function el(parent, html, { x = 540, y = 960, w, h, z, cls = '', rot = 0, scale = 1, origin } = {}) {
    const d = document.createElement('div'); d.className = 'it ' + cls; d.innerHTML = html;
    if (w) d.style.width = w + 'px'; if (h) d.style.height = h + 'px'; if (z !== undefined) d.style.zIndex = z;
    (typeof parent === 'string' ? $(parent) : parent).appendChild(d);
    gsap.set(d, { x, y, xPercent: -50, yPercent: -50, rotation: rot, scale, transformOrigin: origin || '50% 50%' });
    return d;
  }
  function sfx(name, t, o = {}) { window.SFX.push([name, +W(t).toFixed(3), o]); }
  // appear helpers
  function pop(e, t, { from = 'scale', rot = rr(-8, 8), d = 0.42, s = 'pop', dist = 700, ease } = {}) {
    tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1 }, t);
    const r0 = gsap.getProperty(e, 'rotation');
    if (from === 'scale') tl.fromTo(e, { scale: 0, rotation: r0 + rot * 3 }, { scale: gsap.getProperty(e, 'scale') || 1, rotation: r0, duration: d, ease: ease || 'back.out(2.4)' }, t);
    else if (from === 'drop') tl.fromTo(e, { y: gsap.getProperty(e, 'y') - dist, rotation: r0 + rot * 2 }, { y: gsap.getProperty(e, 'y'), rotation: r0, duration: d + 0.1, ease: ease || 'bounce.out' }, t);
    else if (from === 'left' || from === 'right' || from === 'up' || from === 'down') { const k = { left: ['x', -dist], right: ['x', dist], up: ['y', -dist], down: ['y', dist] }[from]; const v0 = gsap.getProperty(e, k[0]); tl.fromTo(e, { [k[0]]: v0 + k[1], rotation: r0 + rot * 2 }, { [k[0]]: v0, rotation: r0, duration: d, ease: ease || 'back.out(1.6)' }, t); }
    else if (from === 'flip') tl.fromTo(e, { scaleX: 0 }, { scaleX: gsap.getProperty(e, 'scaleX') || 1, duration: d, ease: ease || 'back.out(2)' }, t);
    else if (from === 'stamp') tl.fromTo(e, { scale: 2.6, rotation: r0 - 12 }, { scale: gsap.getProperty(e, 'scale') || 1, rotation: r0, duration: 0.22, ease: 'power4.in' }, t);
    if (s) sfx(from === 'stamp' ? 'stamp' : s, from === 'stamp' ? t + 0.2 : t);
    return e;
  }
  function out(e, t, { to = 'scale', d = 0.25, s = null } = {}) {
    if (to === 'scale') tl.to(e, { scale: 0, rotation: '+=' + rr(-25, 25), duration: d, ease: 'back.in(2)' }, t);
    else if (to === 'fade') tl.to(e, { autoAlpha: 0, duration: d }, t);
    else { const k = { left: ['x', -900], right: ['x', 900], up: ['y', -1200], down: ['y', 1400] }[to]; tl.to(e, { [k[0]]: '+=' + k[1], rotation: '+=' + rr(-20, 20), duration: d + 0.1, ease: 'back.in(1.4)' }, t); }
    tl.set(e, { autoAlpha: 0 }, t + d + 0.12);
    if (s) sfx(s, t);
  }
  // stop-motion wiggle (stepped)
  function wig(e, t0, t1, amp = 2.5, step = 0.14) { const r0 = gsap.getProperty(e, 'rotation'); for (let t = t0; t < t1; t += step) tl.set(e, { rotation: r0 + rr(-amp, amp) }, t); tl.set(e, { rotation: r0 }, t1); }
  function bob(e, t0, t1, amp = 14, per = 1.2) { const y0 = gsap.getProperty(e, 'y'); let k = 0; for (let t = t0; t < t1 - 0.01; t += per / 2) { tl.to(e, { y: y0 + (k % 2 ? -amp : amp), duration: per / 2, ease: 'sine.inOut' }, t); k++; } }
  function shake(t, amp = 14, d = 0.3, target = stage) { const n = Math.round(d / 0.05); for (let i = 0; i < n; i++) tl.set(target, { x: rr(-amp, amp) * (1 - i / n), y: rr(-amp, amp) * (1 - i / n) }, t + i * 0.05); tl.set(target, { x: 0, y: 0 }, t + d); }
  // scenes
  function scene(t0, t1, bg = P.cream, { dots = false, stripes = null } = {}) {
    const s = document.createElement('div'); s.className = 'scene'; s.style.background = bg; stage.appendChild(s);
    if (dots) { const d = document.createElement('div'); d.className = 'dots'; s.appendChild(d); }
    if (stripes) { const d = document.createElement('div'); d.className = 'rays'; d.style.setProperty('--rc', stripes); s.appendChild(d); tl.fromTo(d, { rotation: 0 }, { rotation: 40, duration: t1 - t0 + 0.6, ease: 'none' }, t0 - 0.3); }
    const cam = document.createElement('div'); cam.className = 'cam'; s.appendChild(cam);
    tl.set(s, { autoAlpha: 0 }, 0); tl.set(s, { autoAlpha: 1 }, t0); tl.set(s, { autoAlpha: 0 }, t1);
    s.cam = cam; return s;
  }
  function camMove(sc, t, d, v, ease = 'power2.inOut') { tl.to(sc.cam, { ...v, duration: d, ease }, t); }
  // transitions
  const wipeEl = $('#wipe');
  function wipe(t, color = P.brick, kind = 'tear') {
    if (kind === 'iris') { const c = $('#iris'); c.style.setProperty('--ic', color); tl.set(c, { autoAlpha: 1, '--r': '1300px' }, t - 0.3); tl.to(c, { '--r': '0px', duration: 0.3, ease: 'power2.in' }, t - 0.3); tl.to(c, { '--r': '1300px', duration: 0.32, ease: 'power2.out' }, t); tl.set(c, { autoAlpha: 0 }, t + 0.31); sfx('whoosh', t - 0.28, { g: 0.6 }); return; }
    const w = wipeEl.cloneNode(true); w.id = ''; w.style.display = 'block'; w.querySelector('path').setAttribute('fill', color); root.insertBefore(w, $('#paper'));
    tl.set(w, { autoAlpha: 0 }, 0); tl.set(w, { autoAlpha: 1, y: 2300 }, t - 0.32);
    tl.to(w, { y: -200, duration: 0.32, ease: 'power2.in' }, t - 0.32);
    tl.to(w, { y: -2600, duration: 0.36, ease: 'power2.out' }, t);
    tl.set(w, { autoAlpha: 0 }, t + 0.37);
    sfx('paper', t - 0.3); sfx('whoosh', t - 0.15, { g: 0.5 });
  }
  // cut-out sticker title
  const chipCols = (window.VIDEO && window.VIDEO.theme === 'night') ? ['#FBF5E8', '#FBF5E8', '#F2C94C', '#FBF5E8', '#E8643C', '#FBF5E8'] : [P.creamW, P.yellow, P.creamW, P.pink, P.creamW, P.beige];
  function title(text, t0, t1, { y = 300, size = 104, col = null, cls = '' } = {}) {
    const nmax = Math.max(...text.split('\n').map(l => l.length)); size = Math.min(size, (1020 / nmax - 20) / 0.74); const box = document.createElement('div'); box.className = 'title ' + cls; box.style.top = y + 'px'; box.style.fontSize = size + 'px'; $('#titles').appendChild(box);
    text.split('\n').forEach(line => { const ln = document.createElement('div'); ln.className = 'tl'; [...line].forEach((ch, i) => { const s = document.createElement('span'); s.className = ch === ' ' ? 'sp' : 'chip'; s.textContent = ch === ' ' ? ' ' : ch; if (ch !== ' ') { s.style.background = col || chipCols[Math.floor(rnd() * chipCols.length)]; gsap.set(s, { rotation: rr(-7, 7), y: rr(-6, 6) }); } ln.appendChild(s); }); box.appendChild(ln); });
    const chips = box.querySelectorAll('.chip');
    tl.set(box, { autoAlpha: 0 }, 0); tl.set(box, { autoAlpha: 1 }, t0);
    chips.forEach((c, i) => { const r = gsap.getProperty(c, 'rotation'); tl.fromTo(c, { scale: 0, rotation: r + rr(-60, 60) }, { scale: 1, rotation: r, duration: 0.3, ease: 'back.out(3)' }, t0 + i * 0.03); });
    sfx('pops', t0, { n: Math.min(chips.length, 10), gap: 0.03 });
    wig(box, t0 + 0.5, t1 - 0.2, 1.2, 0.18);
    if (t1 < window.VIDEO.duration - 0.1) { tl.to(chips, { scale: 0, rotation: '+=40', duration: 0.18, stagger: 0.012, ease: 'back.in(2)' }, t1 - 0.2); tl.set(box, { autoAlpha: 0 }, t1 + 0.3); }
    return box;
  }
  // rubber stamp
  function stamp(parent, text, t, { x = 540, y = 960, rot = -8, col = P.brick, size = 70, t1 = null } = {}) {
    const e = el(parent, `<div class="stamp" style="color:${col};border-color:${col};font-size:${size}px">${text}</div>`, { x, y, rot });
    pop(e, t, { from: 'stamp' }); shake(t + 0.2, 10, 0.2);
    if (t1) out(e, t1, { to: 'fade', d: 0.2 });
    return e;
  }
  // subtitles
  function subtitles() {
    const CFG = window.VIDEO; const kw = CFG.keywords || {};
    const words = CFG.words.map(([w, s, e]) => ({ raw: w, s, e, t: w.replace(/[.,…:;]+$/g, '').replace(/\s+\?$/, ' ?') }));
    const colorOf = (w) => { const k = w.toLowerCase().replace(/[^a-zà-ÿ0-9' -]/g, ''); for (const c in kw) if (kw[c].some(x => k === x || k.startsWith(x))) return c; return null; };
    const chunks = []; let cur = []; const len = a => a.reduce((s, w) => s + w.t.length + 1, 0); const MX = CFG.maxChars || 20;
    words.forEach((w, i) => { cur.push(w); const nx = words[i + 1]; const end = /[.,…:?;]$/.test(w.raw); const gap = nx ? nx.s - w.e : 9; if (end || gap > 0.35 || len(cur) >= MX || (nx && len(cur) + nx.t.length > MX + 3)) { chunks.push(cur); cur = []; } });
    if (cur.length) chunks.push(cur);
    const box = $('#subs');
    chunks.forEach((ch, ci) => {
      const c = document.createElement('div'); c.className = 'chunk'; box.appendChild(c);
      const spans = ch.map(w => { const s = document.createElement('span'); s.className = 'w'; const k = colorOf(w.t); if (k) { s.classList.add('k-' + k); gsap.set(s, { rotation: rr(-4, 3) }); } s.textContent = w.t; c.appendChild(s); c.appendChild(document.createTextNode(' ')); return s; });
      const t0 = Math.max(0, ch[0].s - 0.05), nx = chunks[ci + 1]; const t1 = nx ? Math.min(nx[0].s - 0.1, ch[ch.length - 1].e + 0.9) : ch[ch.length - 1].e + 1.2;
      tl.set(c, { autoAlpha: 0 }, 0); tl.set(c, { autoAlpha: 1 }, t0);
      tl.fromTo(c, { rotation: rr(-3, 3), y: 20 }, { rotation: rr(-1.2, 1.2), y: 0, duration: 0.2, ease: 'back.out(2)' }, t0);
      spans.forEach((s, k) => { const r = gsap.getProperty(s, 'rotation'); tl.set(s, { autoAlpha: 0 }, 0); tl.fromTo(s, { autoAlpha: 0, scale: 0.4, y: 18 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.16, ease: 'back.out(3)', immediateRender: false }, Math.max(t0, ch[k].s - 0.03)); });
      tl.to(c, { autoAlpha: 0, y: -14, duration: 0.07 }, Math.max(t0 + 0.25, t1));
    });
  }
  // global boil + grain (stop-motion texture)
  function texture(D) {
    let k = 0; for (let t = 0; t < D; t += 1 / 7.5) { tl.set('#stage', { filter: `url(#boil${k % 3})` }, t); tl.set('#grain', { backgroundImage: `url(tex/grain${k % 4}.png)`, backgroundPosition: `${Math.floor(rnd() * 400)}px ${Math.floor(rnd() * 400)}px` }, t); k++; }
  }
  function finish(D) { warpOn = false; const f = $('#fadeout'); tl.set(f, { opacity: 0 }, 0); tl.to(f, { opacity: 1, duration: 0.5 }, D - 0.5); tl.set({}, {}, D); subtitles(); texture(D); }
  function hud(parent, title, rows, o = {}) { const h = rows.map(r => `<div class="row"><span>${r[0]}</span><b>${r[1] || ''}</b></div>`).join(''); const e = el(parent, `<div class="hud"><div>${title}</div>${h}</div>`, o); return e; }
  function hudType(e, t, gap = 0.18) { const rows = e.querySelectorAll('.row, .hud > div:first-child'); rows.forEach((r, i) => { tl.set(r, { autoAlpha: 0 }, 0); tl.set(r, { autoAlpha: 1 }, t + i * gap); }); sfx('typing', t, { n: rows.length, gap }); }
  function strip(parent, text, t, o = {}) { const e = el(parent, `<div class="strip" style="${o.style || ''}">${text}</div>`, { x: o.x ?? 540, y: o.y ?? 1080, rot: o.rot ?? -2, z: o.z ?? 8 }); pop(e, t, { from: o.from || 'left', dist: 900, s: 'card', d: 0.3 }); if (o.t1) out(e, o.t1, { to: 'fade', d: 0.15 }); return e; }
  function glow(parent, x, y, s = 1, t0 = 0, flick = true) { const g = el(parent, '<div class="glowL"></div>', { x, y, scale: s, z: 0 }); if (flick) for (let t = t0; t < window.VIDEO.duration; t += 0.5) tl.set(g, { opacity: 0.85 + 0.15 * rnd() }, t); return g; }
  window.K = { hud, hudType, strip, glow, P, tl, el, sfx, pop, out, wig, bob, shake, scene, camMove, wipe, title, stamp, finish, rr, rnd };
})();
