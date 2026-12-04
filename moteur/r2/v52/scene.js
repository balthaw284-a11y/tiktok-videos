(function () {
  const { tl, el, shake, scene, camMove, rr } = K;
  const $ = (s) => document.querySelector(s);
  const D = window.VIDEO.duration, W = window.VIDEO.words, PY = 1010;
  const wt = (txt, n = 0) => { const m = W.filter(w => w[0].toLowerCase().startsWith(txt.toLowerCase())); return (m[n] || m[0])[1]; };

  // ---------- moteur pixel : grille -> SVG net ----------
  const PAL = { K: '#140C1C', W: '#F4F0E8', w: '#C8C0B0', P: '#F2A0A8', p: '#D06A7A', q: '#F8C8C8', B: '#7A4A2A', b: '#4E2E1A', O: '#D8823A', o: '#A85A22', G: '#3A3A4A', g: '#8A8E9A', h: '#B4B8C2', m: '#D8C8B0', S: '#3A4050', s: '#262A36', R: '#C8302E', r: '#7A1A1A', Y: '#F2C94C', y: '#C8A030', N: '#5AA84A', n: '#2E6A2A', E: '#6E7A3A', e: '#58642C', L: '#E8843A', l: '#F2B05A', D: '#8A5A32', d: '#5A3418', C: '#3A2A4A', T: '#7FD8E8', t: '#2A5A7A', V: '#9B6BFF' };
  const grid = (w, h) => ({ w, h, a: new Array(w * h).fill(null) });
  const set = (g, x, y, c) => { x |= 0; y |= 0; if (x >= 0 && y >= 0 && x < g.w && y < g.h) g.a[y * g.w + x] = c; };
  const get = (g, x, y) => (x >= 0 && y >= 0 && x < g.w && y < g.h) ? g.a[y * g.w + x] : null;
  const rect = (g, x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) set(g, x + i, y + j, c); };
  const disc = (g, cx, cy, rx, ry, c) => { for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) { const dx = (x + .5 - cx) / rx, dy = (y + .5 - cy) / ry; if (dx * dx + dy * dy <= 1) set(g, x, y, c); } };
  const ring = (g, cx, cy, r, c) => { for (let a = 0; a < 6.283; a += .05) set(g, Math.floor(cx + Math.cos(a) * r), Math.floor(cy + Math.sin(a) * r), c); };
  const poly = (g, pts, c) => { const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]); for (let y = Math.min(...ys); y <= Math.max(...ys); y++) for (let x = Math.min(...xs); x <= Math.max(...xs); x++) { let ins = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if (((yi > y + .5) !== (yj > y + .5)) && (x + .5 < (xj - xi) * (y + .5 - yi) / (yj - yi) + xi)) ins = !ins; } if (ins) set(g, x, y, c); } };
  const line = (g, x0, y0, x1, y1, c) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1; for (let i = 0; i <= n; i++) set(g, Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), c); };
  const outline = (g, c = 'K') => { const add = []; for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) if (!get(g, x, y) && (get(g, x + 1, y) || get(g, x - 1, y) || get(g, x, y + 1) || get(g, x, y - 1))) add.push([x, y]); add.forEach(([x, y]) => set(g, x, y, c)); return g; };
  const svg = (g, s) => { let r = ''; for (let y = 0; y < g.h; y++) { let x = 0; while (x < g.w) { const c = g.a[y * g.w + x]; if (!c) { x++; continue; } let e = x; while (e + 1 < g.w && g.a[y * g.w + e + 1] === c) e++; r += `<rect x="${x * s}" y="${y * s}" width="${(e - x + 1) * s}" height="${s}" fill="${PAL[c] || c}"/>`; x = e + 1; } } return `<svg width="${g.w * s}" height="${g.h * s}" viewBox="0 0 ${g.w * s} ${g.h * s}" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">${r}</svg>`; };
  const dither = (g, x, y, w, h, c1, c2) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) set(g, x + i, y + j, (i + j) % 2 ? c1 : c2); };

  // ---------- police pixel 5x7 (+ accents) ----------
  const F = { A: ".###.#...##...#######...##...##...#", B: "####.#...##...#####.#...##...#####.", C: ".###.#...##....#....#....#...#.###.", D: "####.#...##...##...##...##...#####.", E: "######....#....####.#....#....#####", F: "######....#....####.#....#....#....", G: ".###.#...##....#.####...##...#.####", H: "#...##...##...#######...##...##...#", I: ".###...#....#....#....#....#...###.", J: "..###...#....#....#....#.#..#..##..", K: "#...##..#.#.#..##...#.#..#..#.#...#", L: "#....#....#....#....#....#....#####", M: "#...###.###.#.##.#.##...##...##...#", N: "#...###..##.#.##..###...##...##...#", O: ".###.#...##...##...##...##...#.###.", P: "####.#...##...#####.#....#....#....", Q: ".###.#...##...##...##.#.##..#..##.#", R: "####.#...##...#####.#.#..#..#.#...#", S: ".#####....#.....###.....#....#####.", T: "#####..#....#....#....#....#....#..", U: "#...##...##...##...##...##...#.###.", V: "#...##...##...##...##...#.#.#...#..", W: "#...##...##...##.#.##.#.##.#.#.#.#.", X: "#...##...#.#.#...#...#.#.#...##...#", Y: "#...##...#.#.#...#....#....#....#..", Z: "#####....#...#...#...#...#....#####", 0: ".###.#...##..###.#.###..##...#.###.", 1: "..#...##....#....#....#....#...###.", 2: ".###.#...#....#...#...#...#...#####", 3: "####.....#....#.###.....#....#####.", 4: "...#...##..#.#.#..#.#####...#....#.", 5: "######....####.....#....##...#.###.", 6: ".###.#....#....####.#...##...#.###.", 7: "#####....#...#...#...#....#....#...", 8: ".###.#...##...#.###.#...##...#.###.", 9: ".###.#...##...#.####....#....#.###.", '!': "..#....#....#....#....#.........#..", '?': ".###.#...#....#...#...#.........#..", '.': "................................#..", ',': "..........................#...#....", "'": "..#....#...#.......................", ':': ".......#...................#.......", '-': "...............###.................", '+': ".......#....#..#####..#....#.......", '>': ".#.....#.....#.....#...#...#...#...", '(': "...#...#...#....#....#.....#.....#.", ')': ".#.....#.....#....#....#...#...#...", '€': "..###.#...####..#...####..#.....###", '…': "..............................#.#.#", ' ': "..................................." };
  const ACC = { 'É': ['E', '...#...#..'], 'È': ['E', '.#.....#..'], 'Ê': ['E', '..#...#.#.'], 'À': ['A', '.#.....#..'], 'Â': ['A', '..#...#.#.'], 'Ù': ['U', '.#.....#..'], 'Ô': ['O', '..#...#.#.'], 'Î': ['I', '..#...#.#.'], 'Ç': ['C', null], 'Û': ['U', '..#...#.#.'], 'Ï': ['I', '.#.#......'], 'Ë': ['E', '.#.#......'], 'Ü': ['U', '.#.#......'], 'Ö': ['O', '.#.#......'] };
  const glyph = (ch) => { ch = ch.toUpperCase(); if (ACC[ch]) { const [b, a] = ACC[ch]; return { b: F[b], a, ced: ch === 'Ç' }; } return { b: F[ch] || F[' '], a: null }; };
  const pxText = (str, s, col, maxc = 99, gap = 1) => {
    const words = str.toUpperCase().split(' '); const lines = ['']; words.forEach(w => { const cur = lines[lines.length - 1]; if ((cur + (cur ? ' ' : '') + w).length > maxc && cur) lines.push(w); else lines[lines.length - 1] = cur + (cur ? ' ' : '') + w; });
    const cw = 6, lh = 11; const wmax = Math.max(...lines.map(l => l.length)); const g = grid(wmax * cw, lines.length * lh);
    lines.forEach((l, li) => [...l].forEach((ch, i) => { const { b, a, ced } = glyph(ch); const ox = i * cw, oy = li * lh + 2; if (b) for (let k = 0; k < 35; k++) if (b[k] === '#') set(g, ox + k % 5, oy + Math.floor(k / 5), col); if (a) for (let k = 0; k < 10; k++) if (a[k] === '#') set(g, ox + k % 5, oy - 2 + Math.floor(k / 5), col); if (ced) { set(g, ox + 2, oy + 7, col); set(g, ox + 1, oy + 8, col); } }));
    return { svg: svg(g, s), w: g.w * s, h: g.h * s };
  };

  // ---------- personnages pixel (originaux) ----------
  const pig = ({ mouth = 0, blink = 0, ram = 0, mood = 0 } = {}) => { const g = grid(64, 64);
    disc(g, 32, 60, 22, 14, 'B'); poly(g, [[26, 47], [38, 47], [32, 58]], 'W'); rect(g, 31, 49, 2, 7, 'R');
    poly(g, [[17, 22], [12, 5], [27, 15]], 'P'); poly(g, [[47, 22], [52, 5], [37, 15]], 'P'); poly(g, [[18, 19], [15, 9], [24, 15]], 'p'); poly(g, [[46, 19], [49, 9], [40, 15]], 'p');
    disc(g, 32, 31, 17, 15, 'P'); disc(g, 26, 37, 4, 3, 'q'); disc(g, 38, 37, 4, 3, 'q');
    rect(g, 25, 9, 14, 6, 'O'); rect(g, 22, 15, 20, 2, 'o'); rect(g, 25, 13, 14, 1, 'o');
    disc(g, 32, 35, 7, 5, 'q'); set(g, 29, 35, 'K'); set(g, 29, 36, 'K'); set(g, 35, 35, 'K'); set(g, 35, 36, 'K');
    [[25, 27], [39, 27]].forEach(([x, y]) => { if (blink) { line(g, x - 2, y, x + 2, y, 'K'); } else { disc(g, x, y, 2.6, 3, 'W'); set(g, x + (mood === 2 ? 0 : 0), y, 'K'); set(g, x, y + 1, 'K'); } ring(g, x, y, 4.4, 'G'); });
    line(g, 29, 27, 35, 27, 'G');
    if (mood === 1) { line(g, 21, 21, 28, 23, 'K'); line(g, 36, 23, 43, 21, 'K'); } else { line(g, 21, 22, 28, 21, 'K'); line(g, 36, 21, 43, 22, 'K'); }
    if (mouth) { disc(g, 32, 43, 4, 3, 'r'); rect(g, 30, 41, 2, 2, 'W'); rect(g, 33, 41, 2, 2, 'W'); } else { line(g, 28, 42, 36, 42, 'K'); rect(g, 31, 43, 1, 1, 'W'); rect(g, 33, 43, 1, 1, 'W'); }
    if (ram) { rect(g, 44, 30, 16, 5, 'N'); for (let i = 0; i < 4; i++) rect(g, 45 + i * 4, 31, 2, 3, 'K'); for (let i = 0; i < 7; i++) set(g, 45 + i * 2, 35, 'Y'); disc(g, 50, 40, 4, 4, 'P'); }
    return outline(g); };
  const wolf = ({ mouth = 0, blink = 0, laugh = 0, wink = 0 } = {}) => { const g = grid(64, 64);
    disc(g, 30, 61, 24, 14, 'S'); for (let x = 12; x < 50; x += 5) line(g, x, 50, x, 63, 's'); poly(g, [[24, 48], [36, 48], [30, 60]], 'W'); poly(g, [[29, 50], [31, 50], [32, 58], [30, 61], [28, 58]], 'R');
    poly(g, [[17, 24], [13, 3], [27, 15]], 'g'); poly(g, [[29, 15], [36, 1], [41, 18]], 'g'); poly(g, [[18, 20], [16, 9], [24, 15]], 'P'); poly(g, [[31, 15], [35, 6], [38, 16]], 'P');
    disc(g, 27, 30, 15, 14, 'g'); poly(g, [[12, 30], [6, 33], [13, 36], [7, 39], [15, 40]], 'g');
    disc(g, 43, 35, 11, 5, 'g'); disc(g, 41, 38, 10, 3, 'm'); disc(g, 53, 33, 3.5, 2.6, 'K'); set(g, 52, 32, 'W');
    rect(g, 15, 10, 18, 4, 'h'); line(g, 16, 22, 26, 24, 'K'); line(g, 16, 21, 26, 23, 'K'); line(g, 30, 23, 39, 20, 'K'); line(g, 30, 22, 39, 19, 'K');
    [[22, 27], [34, 25]].forEach(([x, y], ei) => { if (blink || laugh || (wink && ei === 1)) { line(g, x - 3, y + 1, x + 3, y + 1, 'K'); } else { disc(g, x, y + 1, 3, 2.4, 'Y'); set(g, x + 1, y + 1, 'K'); set(g, x + 1, y + 2, 'K'); line(g, x - 3, y, x + 3, y, 'g'); } });
    if (mouth || laugh || wink) { poly(g, [[33, 40], [52, 38], [48, 46], [36, 47]], 'r'); rect(g, 36, 40, 2, 3, 'W'); rect(g, 47, 39, 2, 3, 'W'); rect(g, 40, 45, 6, 2, 'P'); }
    else { line(g, 33, 41, 41, 42, 'K'); line(g, 41, 42, 51, 39, 'K'); rect(g, 45, 42, 1, 2, 'W'); }
    return outline(g); };

  // ---------- décors pixel ----------
  const attic = (dark = 0) => { const g = grid(180, 150);
    dither(g, 0, 0, 180, 150, 'E', 'e'); rect(g, 0, 0, 180, 150, 'E'); for (let y = 0; y < 150; y += 3) for (let x = (y / 3) % 2 ? 0 : 2; x < 180; x += 4) set(g, x, y, 'e');
    // fenêtre en arc + coucher de soleil + toits
    const wx = 112, wy = 22, ww = 52, wh = 62; rect(g, wx - 3, wy + 10, ww + 6, wh, 'd'); disc(g, wx + ww / 2, wy + 12, ww / 2 + 3, 14, 'd');
    for (let j = 0; j < wh; j++) rect(g, wx, wy + 10 + j, ww, 1, j < 20 ? 'l' : j < 40 ? 'L' : 'o'); disc(g, wx + ww / 2, wy + 12, ww / 2, 12, 'l');
    disc(g, wx + 36, wy + 40, 7, 7, 'Y'); for (let i = 0; i < 7; i++) { const bh = 8 + (i * 13) % 14; rect(g, wx + i * 8, wy + wh + 10 - bh, 7, bh, 'C'); set(g, wx + i * 8 + 3, wy + wh + 10 - bh + 3, 'Y'); }
    rect(g, wx + ww / 2 - 1, wy, 3, wh + 10, 'd'); rect(g, wx, wy + 40, ww, 3, 'd');
    // poutres
    for (let k = 0; k < 9; k++) { line(g, 0, 40 + k, 70, -10 + k, 'D'); line(g, 180, 30 + k, 120, -10 + k, 'D'); }
    for (let k = 0; k < 5; k++) line(g, 0, 44 + k, 70, -6 + k, 'd');
    rect(g, 0, 118, 180, 32, 'D'); for (let x = 0; x < 180; x += 22) rect(g, x, 118, 1, 32, 'd'); rect(g, 0, 118, 180, 2, 'd');
    if (dark) for (let i = 0; i < g.a.length; i++) if (g.a[i] && (i % 3 === 0)) g.a[i] = 'C';
    return g; };
  const laptop = (open = 0) => { const g = grid(60, 40); if (open) { rect(g, 4, 6, 52, 30, 'g'); rect(g, 8, 10, 44, 22, 'h'); rect(g, 26, 14, 10, 14, 's'); rect(g, 27, 15, 8, 3, 'n'); } else { poly(g, [[6, 2], [50, 2], [54, 28], [10, 28]], 'G'); rect(g, 12, 6, 34, 18, 'T'); rect(g, 22, 13, 14, 3, 'W'); } rect(g, 0, 30, 60, 6, 'g'); rect(g, 22, 32, 16, 2, 'h'); return outline(g); };
  const ramStick = () => { const g = grid(32, 10); rect(g, 0, 0, 32, 7, 'N'); for (let i = 0; i < 5; i++) rect(g, 2 + i * 6, 1, 4, 4, 'K'); for (let i = 0; i < 15; i++) set(g, 1 + i * 2, 7, 'Y'); return outline(g); };
  const star = (c = 'Y') => { const g = grid(9, 9); line(g, 4, 0, 4, 8, c); line(g, 0, 4, 8, 4, c); set(g, 3, 3, c); set(g, 5, 5, c); set(g, 5, 3, c); set(g, 3, 5, c); return g; };

  // ---------- mise en page : bandeaux, titre, boîte de dialogue, effets CRT ----------
  const stl = document.createElement('style'); stl.textContent = `#stage{filter:none!important}#subs{display:none!important}#paper,#vig{display:none!important}#grain{opacity:.18!important}`; document.head.appendChild(stl);
  const layer = document.createElement('div'); layer.style.cssText = 'position:absolute;inset:0;pointer-events:none'; $('#root').insertBefore(layer, $('#titles'));
  const L = (html, css) => { const d = document.createElement('div'); d.style.cssText = 'position:absolute;' + css; d.innerHTML = html; layer.appendChild(d); return d; };
  L('', `left:0;top:560px;width:1080px;height:900px;background:repeating-linear-gradient(0deg,rgba(0,0,0,.18) 0 3px,rgba(0,0,0,0) 3px 6px)`);
  L('', `left:0;top:560px;width:1080px;height:900px;background:radial-gradient(ellipse at 50% 50%,rgba(0,0,0,0) 60%,rgba(0,0,0,.55) 100%)`);
  L('', `left:0;top:0;width:1080px;height:560px;background:#000`); L('', `left:0;top:1460px;width:1080px;height:460px;background:#000`);
  const T1 = pxText("TES OPTIONS", 13, 'W'), T2 = pxText("SONT BLOQUÉES", 11, 'W'), T3 = pxText("(C'EST ÇA LE PROBLÈME)", 6, 'Y');
  const t1 = L(T1.svg, `left:${(1080 - T1.w) / 2}px;top:190px`), t2 = L(T2.svg, `left:${(1080 - T2.w) / 2}px;top:330px`), t3 = L(T3.svg, `left:${(1080 - T3.w) / 2}px;top:470px`);
  [t1, t2, t3].forEach((e, i) => { tl.set(e, { autoAlpha: 0 }, 0); for (let k = 0; k < 4; k++) tl.set(e, { autoAlpha: k % 2 ? 0 : 1 }, i * .12 + k * .05); tl.set(e, { autoAlpha: 1 }, i * .12 + .22); });
  // boîte de dialogue façon jeu
  const box = L(`<div style="width:1020px;height:230px;background:#140C1C;border:8px solid #F4F0E8;box-shadow:0 0 0 6px #140C1C,inset 0 0 0 6px #3A3A4A"></div>`, 'left:22px;top:1222px');
  const segs = window.VIDEO.segs.map(s => [s[0] === 'L' ? 'W' : 'P', s[1], s[2]]);
  const names = { P: pxText('COCHON', 6, 'P'), W: pxText('LOUP', 6, 'h') };
  segs.forEach(([who, a, b]) => { const n = L(`<div style="background:#140C1C;border:6px solid #F4F0E8;padding:8px 14px;line-height:0">${names[who].svg}</div>`, 'left:44px;top:1190px'); tl.set(n, { autoAlpha: 0 }, 0); tl.set(n, { autoAlpha: 1 }, a); tl.set(n, { autoAlpha: 0 }, b); });
  // pages de texte, mot par mot
  const pages = []; let cur = []; W.forEach((w, i) => { cur.push(w); const nx = W[i + 1]; const len = cur.map(x => x[0]).join(' ').length; if (/[.?!…]$/.test(w[0]) || (nx && len + nx[0].length + 1 > 44) || !nx || (nx && segs.findIndex(s => nx[1] >= s[1] && nx[1] < s[2]) !== segs.findIndex(s => w[1] >= s[1] && w[1] < s[2]))) { pages.push(cur); cur = []; } });
  pages.forEach((pg, pi) => { const end = pages[pi + 1] ? pages[pi + 1][0][1] : D; pg.forEach((w, k) => { const txt = pg.slice(0, k + 1).map(x => x[0]).join(' '); const t = pxText(txt, 6, 'W', 26); const e = L(t.svg, 'left:62px;top:1300px'); tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1 }, w[1]); tl.set(e, { autoAlpha: 0 }, k + 1 < pg.length ? pg[k + 1][1] : end); }); });
  const arrow = L(svg((() => { const g = grid(7, 4); poly(g, [[0, 0], [7, 0], [3.5, 4]], 'W'); return g; })(), 6), 'left:980px;top:1404px'); for (let t = 0; t < D; t += .4) tl.set(arrow, { y: (t / .4) % 2 ? 6 : 0 }, t);

  const punch = (t, s = 1.06) => tl.fromTo('#stage', { scale: s }, { scale: 1, duration: .18, ease: 'steps(3)', immediateRender: false }, t);
  const blocks = (t, col = '#140C1C') => { const bx = L('', 'left:0;top:560px;width:1080px;height:900px'); const S = 90, cells = []; for (let r = 0; r < 10; r++) for (let c = 0; c < 12; c++) { const d = document.createElement('div'); d.style.cssText = `position:absolute;left:${c * S}px;top:${r * S}px;width:${S}px;height:${S}px;background:${col}`; bx.appendChild(d); cells.push([d, rr(0, 1)]); } tl.set(bx, { autoAlpha: 0 }, 0); tl.set(bx, { autoAlpha: 1 }, t - .25); cells.forEach(([d, k]) => { tl.set(d, { autoAlpha: 0 }, 0); tl.set(d, { autoAlpha: 1 }, t - .25 + k * .2); tl.set(d, { autoAlpha: 0 }, t + k * .2); }); tl.set(bx, { autoAlpha: 0 }, t + .25); };
  const flash = (t, col = '#F4F0E8') => { const f = L('', `left:0;top:560px;width:1080px;height:900px;background:${col}`); tl.set(f, { autoAlpha: 0 }, 0); tl.set(f, { autoAlpha: 1 }, t); tl.set(f, { autoAlpha: .5 }, t + .05); tl.set(f, { autoAlpha: 0 }, t + .1); };
  const sprite = (p, g, s, x, y, z = 5) => el(p, svg(g, s), { x, y, z });
  // personnage animé : poses superposées, bouche sur les mots, clignements, rebond 2 images
  const actor = (p, make, s, x, y, t0, t1, extra = {}) => {
    const v = { c: sprite(p, make({ ...extra }), s, x, y), o: sprite(p, make({ ...extra, mouth: 1 }), s, x, y), b: sprite(p, make({ ...extra, blink: 1 }), s, x, y) };
    tl.set([v.o, v.b], { autoAlpha: 0 }, 0);
    W.filter(w => w[1] >= t0 && w[1] < t1).forEach(([w, a, b]) => { const n = Math.max(1, Math.round((b - a) / .16)); for (let k = 0; k < n; k++) { const s0 = a + k * (b - a) / n; tl.set(v.o, { autoAlpha: 1 }, s0); tl.set(v.o, { autoAlpha: 0 }, s0 + (b - a) / n * .6); } });
    for (let t = t0 + .9; t < t1; t += 2.1) { tl.set(v.b, { autoAlpha: 1 }, t); tl.set(v.b, { autoAlpha: 0 }, t + .12); }
    let k = 0; for (let t = t0; t < t1; t += .25) { tl.set([v.c, v.o, v.b], { y: y + (k % 2 ? -s : 0) }, t); k++; }
    return v; };

  // ======================= PLANS (pilotés par les répliques) =======================
  const S = window.VIDEO.segs; const a0 = (i) => S[i][1], a1 = (i) => (S[i + 1] ? S[i + 1][1] : D), mid = (i, f = .5) => a0(i) + (a1(i) - a0(i)) * f;
  const ww = (i, txt) => { const m = W.filter(w => w[1] >= a0(i) - .01 && w[1] < a1(i) && w[0].toLowerCase().startsWith(txt.toLowerCase())); return m.length ? m[0][1] : mid(i, .4); };
  const big = (p, txt, s, col, x, y, t, t1 = null, z = 9) => { const e = el(p, pxText(txt, s, col).svg, { x, y, z }); e.style.filter = 'drop-shadow(6px 6px 0 #140C1C) drop-shadow(-4px -4px 0 #140C1C) drop-shadow(4px -4px 0 #140C1C) drop-shadow(-4px 4px 0 #140C1C)'; tl.set(e, { autoAlpha: 0 }, 0); for (let k = 0; k < 3; k++) tl.set(e, { autoAlpha: k % 2 ? 0 : 1, scale: 1.6 - k * .25 }, t + k * .04); tl.set(e, { autoAlpha: 1, scale: 1 }, t + .12); if (t1) tl.set(e, { autoAlpha: 0 }, t1); return e; };
  const plate = (p, txt, s, col, bg, x, y, t, t1 = null) => { const e = el(p, `<div style="background:${bg};border:6px solid #140C1C;box-shadow:0 0 0 6px ${PAL[col] || col};padding:12px 20px;line-height:0">${pxText(txt, s, col).svg}</div>`, { x, y, z: 9 }); tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.5 }, t); tl.set(e, { scale: 1.15 }, t + .05); tl.set(e, { scale: 1 }, t + .1); if (t1) tl.set(e, { autoAlpha: 0 }, t1); return e; };
  const zoomSteps = (s, t0, t1, z0 = 1, z1 = 1.12, n = 3) => { for (let k = 0; k <= n; k++) tl.set(s.cam, { scale: z0 + (z1 - z0) * k / n }, t0 + (t1 - t0) * k / (n + 1)); };
  const jump = (v, t, h = 30) => { const els = [v.c, v.o, v.b].filter(Boolean); [0, -h, -h * .6, 0].forEach((d, k) => tl.set(els, { y: '+=' + (k ? d - [0, -h, -h * .6, 0][k - 1] : 0) }, t + k * .06)); };
  const sparks = (p, x, y, t0, t1, col = 'Y') => { for (let i = 0; i < 10; i++) { const st = sprite(p, star(col), 5, x, y, 10); tl.set(st, { autoAlpha: 0 }, 0); for (let t = t0 + i * .05; t < t1; t += .35) { tl.set(st, { autoAlpha: 1, x, y }, t); tl.set(st, { x: x + rr(-200, 200), y: y + rr(-180, 60) }, t + .08); tl.set(st, { autoAlpha: 0 }, t + .16); } } };
  const speedLines = (p, t0, t1) => { for (let i = 0; i < 12; i++) { const l = el(p, `<div style="width:${rr(120, 300) | 0}px;height:12px;background:#F4F0E8"></div>`, { x: -200, y: rr(600, 1200), z: 7 }); tl.set(l, { autoAlpha: 0 }, 0); for (let t = t0 + rr(0, .3); t < t1; t += .3) { tl.set(l, { autoAlpha: 1, x: 1300 }, t); tl.set(l, { x: 540 }, t + .05); tl.set(l, { x: -300 }, t + .1); tl.set(l, { autoAlpha: 0 }, t + .12); } } };
  const shop = () => { const g = grid(180, 150); rect(g, 0, 0, 180, 150, 'C'); for (let y = 0; y < 150; y += 4) for (let x = (y / 4) % 2 ? 0 : 2; x < 180; x += 4) set(g, x, y, 'G'); for (let s = 0; s < 3; s++) { rect(g, 10, 20 + s * 30, 160, 4, 'd'); for (let b = 0; b < 7; b++) { rect(g, 16 + b * 22, 6 + s * 30, 16, 14, ['T', 'h', 'O', 'N'][(b + s) % 4]); rect(g, 18 + b * 22, 9 + s * 30, 12, 3, 'W'); } } rect(g, 0, 110, 180, 40, 'D'); rect(g, 0, 110, 180, 3, 'd'); return g; };
  const workshop = () => { const g = grid(180, 150); rect(g, 0, 0, 180, 150, 'K'); for (let y = 0; y < 150; y += 2) for (let x = y % 4 ? 0 : 1; x < 180; x += 3) set(g, x, y, 'C'); rect(g, 0, 112, 180, 38, 'b'); return g; };
  const board = () => { const g = grid(90, 56); rect(g, 0, 0, 90, 56, 'n'); for (let i = 0; i < 9; i++) line(g, 0, 6 + i * 6, 90, 6 + i * 6, 'N'); for (let c = 0; c < 4; c++) { rect(g, 8 + c * 20, 14, 14, 12, 'K'); for (let k = 0; k < 6; k++) { set(g, 8 + c * 20 + k * 2 + 1, 13, 'w'); set(g, 8 + c * 20 + k * 2 + 1, 26, 'w'); } } rect(g, 30, 34, 30, 14, 'G'); rect(g, 33, 37, 24, 8, 'g'); return outline(g); };
  const iron = () => { const g = grid(40, 14); rect(g, 0, 4, 22, 6, 'R'); rect(g, 22, 5, 12, 4, 'g'); line(g, 34, 7, 39, 7, 'h'); return outline(g); };
  const padlock = () => { const g = grid(30, 34); ring(g, 15, 12, 9, 'h'); ring(g, 15, 12, 8, 'h'); ring(g, 15, 12, 10, 'g'); rect(g, 3, 13, 24, 19, 'Y'); rect(g, 3, 13, 24, 3, 'y'); disc(g, 15, 22, 3, 3, 'K'); rect(g, 14, 22, 2, 6, 'K'); return outline(g); };
  const thin = () => { const g = grid(70, 30); poly(g, [[6, 2], [62, 2], [60, 22], [8, 22]], 'h'); rect(g, 10, 5, 48, 15, 'T'); rect(g, 0, 23, 70, 2, 'g'); return outline(g); };
  const register = () => { const g = grid(56, 44); rect(g, 4, 14, 48, 26, 'Y'); rect(g, 4, 14, 48, 4, 'y'); rect(g, 10, 2, 36, 12, 'K'); rect(g, 12, 4, 32, 8, 'N'); for (let r = 0; r < 2; r++) for (let c = 0; c < 6; c++) rect(g, 9 + c * 7, 21 + r * 7, 5, 4, 'W'); rect(g, 0, 40, 56, 4, 'y'); return outline(g); };
  const ssd = () => { const g = grid(40, 22); rect(g, 0, 0, 40, 22, 'n'); rect(g, 4, 4, 14, 14, 'K'); rect(g, 22, 4, 14, 14, 'K'); for (let k = 0; k < 7; k++) { set(g, 5 + k * 2, 3, 'w'); set(g, 23 + k * 2, 3, 'w'); set(g, 5 + k * 2, 18, 'w'); set(g, 23 + k * 2, 18, 'w'); } return outline(g); };
  const puff = () => { const g = grid(16, 12); disc(g, 6, 7, 5, 4, 'W'); disc(g, 10, 5, 5, 4, 'W'); return outline(g); };
  const tear = () => { const g = grid(6, 8); disc(g, 3, 5, 2.5, 2.5, 'T'); set(g, 3, 1, 'T'); set(g, 3, 2, 'T'); return g; };
  const plan = (i, bgf = attic, opts = {}) => { const s = scene(a0(i), a1(i), '#000'); const bg = sprite(s.cam, bgf(), 6, 540, PY, 0); if (opts.tint) bg.style.filter = opts.tint; return s; };
  const trans = (i, kind) => { const t = a0(i); if (kind === 'b') blocks(t, ['#140C1C', '#F2C94C', '#5AA84A', '#C8302E'][i % 4]); else if (kind === 'f') flash(t); else { tl.set('#stage', { x: 120 }, t); tl.set('#stage', { x: -40 }, t + .05); tl.set('#stage', { x: 0 }, t + .1); } };
  const KILL = (v, t) => tl.set([v.c, v.o, v.b], { autoAlpha: 0 }, t);

  // ======================= ACCESSOIRES PIXEL (réutilisables) =======================
  const coinG = () => { const g = grid(14, 14); disc(g, 7, 7, 6.5, 6.5, 'Y'); disc(g, 7, 7, 4.5, 4.5, 'y'); rect(g, 6, 4, 2, 6, 'Y'); return outline(g); };
  const rainCoins = (p, t0, n = 10) => { const cg = coinG(); for (let k = 0; k < n; k++) { const c = sprite(p, cg, 6, rr(100, 980), 560, 7); tl.set(c, { autoAlpha: 0 }, 0); const t = t0 + k * .06; tl.set(c, { autoAlpha: 1 }, t); for (let q = 0; q <= 10; q++) tl.set(c, { y: 560 + q * 70 }, t + q * .05); tl.set(c, { autoAlpha: 0 }, t + .55); } };
  const battery = (lvl = 1, col = 'N') => { const g = grid(16, 28); rect(g, 5, 0, 6, 3, 'g'); rect(g, 0, 3, 16, 25, 'G'); rect(g, 2, 5, 12, 21, 'K'); const h = Math.round(21 * lvl); rect(g, 2, 26 - h, 12, h, col); return outline(g); };
  const brick = () => { const g = grid(26, 50); rect(g, 2, 0, 22, 50, 'S'); rect(g, 4, 4, 18, 14, 'N'); rect(g, 5, 5, 16, 12, 'n'); for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) rect(g, 5 + c * 6, 22 + r * 6, 4, 4, 'h'); rect(g, 10, 1, 6, 2, 'g'); return outline(g); };
  const phone = (scr = 'T') => { const g = grid(30, 56); rect(g, 0, 0, 30, 56, 'K'); rect(g, 2, 4, 26, 46, scr); rect(g, 11, 1, 8, 2, 'G'); rect(g, 12, 52, 6, 2, 'G'); return outline(g, 'G'); };
  const glue = () => { const g = grid(14, 30); rect(g, 2, 8, 10, 20, 'W'); rect(g, 2, 14, 10, 6, 'R'); rect(g, 5, 2, 4, 6, 'O'); rect(g, 6, 0, 2, 2, 'O'); return outline(g); };
  const warnBox = () => { const g = grid(40, 26); rect(g, 0, 0, 40, 26, 'W'); rect(g, 0, 0, 40, 6, 'R'); poly(g, [[20, 8], [12, 22], [28, 22]], 'Y'); rect(g, 19, 12, 2, 6, 'K'); rect(g, 19, 19, 2, 2, 'K'); return outline(g); };
  const euFlag = () => { const g = grid(48, 32); rect(g, 0, 0, 48, 32, '#2A4AB0'); for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283; const x = 24 + Math.cos(a) * 10, y = 16 + Math.sin(a) * 10; rect(g, Math.round(x) - 1, Math.round(y) - 1, 2, 2, 'Y'); } return outline(g); };
  const beFlag = () => { const g = grid(36, 26); rect(g, 0, 0, 12, 26, 'K'); rect(g, 12, 0, 12, 26, 'Y'); rect(g, 24, 0, 12, 26, 'R'); return outline(g, 'W'); };
  const trash = () => { const g = grid(24, 30); rect(g, 2, 6, 20, 24, 'g'); rect(g, 0, 3, 24, 3, 'h'); rect(g, 9, 0, 6, 3, 'h'); for (let k = 0; k < 4; k++) rect(g, 5 + k * 4, 9, 2, 18, 'G'); return outline(g); };
  const gbox = (col = 'R') => { const g = grid(30, 38); rect(g, 0, 0, 30, 38, col); rect(g, 3, 3, 24, 20, 'K'); disc(g, 15, 13, 7, 7, 'Y'); rect(g, 3, 27, 24, 3, 'W'); rect(g, 3, 32, 14, 2, 'W'); return outline(g); };
  const pad = () => { const g = grid(40, 22); disc(g, 10, 12, 10, 9, 'G'); disc(g, 30, 12, 10, 9, 'G'); rect(g, 10, 4, 20, 16, 'G'); rect(g, 6, 10, 8, 2, 'W'); rect(g, 9, 7, 2, 8, 'W'); disc(g, 30, 9, 2, 2, 'R'); disc(g, 34, 13, 2, 2, 'N'); return outline(g); };
  const cart = () => { const g = grid(28, 32); rect(g, 0, 0, 28, 28, 'h'); rect(g, 3, 3, 22, 14, 'R'); rect(g, 6, 6, 16, 3, 'W'); rect(g, 6, 11, 10, 2, 'W'); for (let k = 0; k < 6; k++) rect(g, 3 + k * 4, 28, 2, 4, 'Y'); return outline(g); };
  const console_ = () => { const g = grid(60, 26); rect(g, 0, 6, 60, 20, 'h'); rect(g, 0, 6, 60, 3, 'w'); rect(g, 18, 0, 24, 8, 'G'); rect(g, 20, 2, 20, 3, 'K'); rect(g, 6, 14, 10, 4, 'R'); return outline(g); };
  const shirt = () => { const g = grid(30, 26); poly(g, [[8, 0], [22, 0], [30, 8], [25, 12], [23, 10], [23, 26], [7, 26], [7, 10], [5, 12], [0, 8]], 'V'); rect(g, 12, 0, 6, 3, 'W'); return outline(g); };
  const ticket = () => { const g = grid(34, 18); rect(g, 0, 0, 34, 18, 'Y'); for (let k = 0; k < 4; k++) set(g, 24, 2 + k * 4, 'y'); return outline(g); };
  const chest = (open = 0) => { const g = grid(32, 26); rect(g, 0, 10, 32, 16, 'D'); rect(g, 0, 10, 32, 2, 'd'); rect(g, 13, 12, 6, 6, 'Y'); if (open) { poly(g, [[0, 10], [32, 10], [30, 0], [2, 0]], 'd'); disc(g, 16, 8, 8, 5, 'Y'); } else { rect(g, 0, 2, 32, 9, 'D'); rect(g, 0, 2, 32, 2, 'b'); } return outline(g); };
  const server = () => { const g = grid(34, 56); rect(g, 0, 0, 34, 56, 'G'); for (let r = 0; r < 6; r++) { rect(g, 3, 3 + r * 9, 28, 7, 'K'); rect(g, 6, 6 + r * 9, 2, 2, 'N'); rect(g, 10, 6 + r * 9, 2, 2, 'N'); for (let k = 0; k < 6; k++) set(g, 16 + k * 2, 6 + r * 9, 'g'); } return outline(g); };
  const ledsOff = (sp, t0, dt = .15) => { const leds = [...sp.querySelectorAll('rect')].filter(r => r.getAttribute('fill') === PAL.N); leds.forEach((r, k) => tl.set(r, { attr: { fill: PAL.R } }, t0 + k * dt)); };
  const dice = () => { const g = grid(20, 20); rect(g, 0, 0, 20, 20, 'W'); [[5, 5], [14, 5], [10, 10], [5, 14], [14, 14]].forEach(([x, y]) => rect(g, x - 1, y - 1, 3, 3, 'K')); return outline(g); };
  const check = () => { const g = grid(20, 16); line(g, 2, 8, 7, 13, 'N'); line(g, 3, 8, 8, 13, 'N'); line(g, 7, 13, 18, 2, 'N'); line(g, 8, 13, 19, 2, 'N'); line(g, 7, 12, 18, 1, 'N'); return g; };
  const timer = (p, x, y, t0, n, dt) => { for (let k = 0; k < n; k++) { const e = el(p, `<div style="background:#140C1C;border:6px solid #F4F0E8;padding:10px 18px;line-height:0">${pxText(String(k + 1) + ' S', 10, 'W').svg}</div>`, { x, y, z: 9 }); tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1 }, t0 + k * dt); tl.set(e, { autoAlpha: 0 }, k < n - 1 ? t0 + (k + 1) * dt : 999); } };
  const endQ = (q, i) => { const Q1 = pxText(q, 6, 'W'), Q2 = pxText('DIS-LE EN COMMENTAIRE', 6, 'K');
    const q1 = L(Q1.svg, `left:${(1080 - Q1.w) / 2}px;top:1530px`), q2 = L(`<div style="background:#F2C94C;padding:14px 22px;line-height:0;display:inline-block">${Q2.svg}</div>`, `left:${(1080 - Q2.w - 44) / 2}px;top:1620px`);
    [q1, q2].forEach((e, k) => { tl.set(e, { autoAlpha: 0 }, 0); for (let n = 0; n < 4; n++) tl.set(e, { autoAlpha: n % 2 ? 0 : 1 }, a0(i) + k * .2 + n * .06); tl.set(e, { autoAlpha: 1 }, a0(i) + k * .2 + .3); }); };
  const laughPlan = (i) => { const s = plan(i); trans(i, 's'); const lg = sprite(s.cam, wolf({ laugh: 1 }), 11, 540, 900, 6); for (let t = a0(i); t < a1(i); t += .08) tl.set(lg, { y: 900 + (Math.round(t / .08) % 2 ? -14 : 0), rotation: Math.round(t / .08) % 2 ? -3 : 3 }, t);
    const ha = big(s.cam, 'HA HA HA !', 15, 'Y', 540, 700, a0(i)); for (let t = a0(i); t < a1(i); t += .07) tl.set(ha, { x: 540 + rr(-14, 14), y: 700 + rr(-10, 10) }, t);
    for (let t = a0(i); t < a1(i); t += .16) tl.set(s.cam, { backgroundColor: Math.round(t / .16) % 2 ? '#F2C94C' : '#140C1C' }, t); shake(a0(i), 16, a1(i) - a0(i)); return s; };
  const askPlan = (i, txt = '?') => { const s = plan(i); trans(i, 'f'); const v = actor(s.cam, wolf, 10, 540, 900, a0(i), a1(i)); tl.set(s.cam, { scale: 1.35, y: 80 }, a0(i)); tl.set(s.cam, { scale: 1.15, y: 40 }, a0(i) + .08); tl.set(s.cam, { scale: 1, y: 0 }, a0(i) + .16); big(s.cam, txt, 20, 'Y', 860, 720, a0(i) + .2); punch(a0(i) + .1, 1.12); return s; };
  const todayPig = (i) => { const s = plan(i); trans(i, 's'); const v = actor(s.cam, pig, 11, 540, 900, a0(i), a1(i));
    const bub = (() => { const g = grid(20, 20); disc(g, 10, 9, 9, 8, 'W'); poly(g, [[4, 14], [2, 20], [9, 16]], 'W'); return outline(g); })(); const b5 = sprite(s.cam, bub, 8, 860, 690, 8); const qm = el(s.cam, pxText('?', 14, 'K').svg, { x: 860, y: 676, z: 9 });
    tl.set([b5, qm], { autoAlpha: 0 }, 0); tl.set([b5, qm], { autoAlpha: 1 }, a0(i) + .15); punch(a0(i) + .1, 1.1); jump(v, a0(i) + .15, 30); return s; };
  const angryPig = (i, word) => { const s = plan(i, attic, { tint: 'hue-rotate(-30deg) saturate(1.6) brightness(.9)' }); trans(i, 'b'); const v = actor(s.cam, pig, 11, 540, 900, a0(i), a1(i), { mood: 1 });
    for (let t = a0(i); t < a1(i); t += .07) tl.set(s.cam, { x: rr(-8, 8) }, t);
    for (let k = 0; k < 6; k++) { const pf = sprite(s.cam, puff(), 7, k % 2 ? 300 : 780, 700, 8); tl.set(pf, { autoAlpha: 0 }, 0); const t = a0(i) + .2 + k * .25; tl.set(pf, { autoAlpha: 1, y: 720 }, t); tl.set(pf, { y: 660 }, t + .1); tl.set(pf, { y: 600 }, t + .2); tl.set(pf, { autoAlpha: 0 }, t + .3); }
    big(s.cam, '!?', 18, '#C8302E', 860, 700, a0(i) + .05); punch(a0(i) + .05, 1.15); if (word) { punch(ww(i, word), 1.1); jump(v, ww(i, word), 40); } return { s, v }; };
  const cryPig = (i, txt, word) => { const s = plan(i); trans(i, 's'); const v = actor(s.cam, pig, 11, 540, 900, a0(i), a1(i), { mood: 1 });
    for (let k = 0; k < 6; k++) { const tr = sprite(s.cam, tear(), 7, k % 2 ? 470 : 620, 780, 9); tl.set(tr, { autoAlpha: 0 }, 0); const t = a0(i) + .15 + k * .25; tl.set(tr, { autoAlpha: 1, y: 790 }, t); tl.set(tr, { y: 860 }, t + .1); tl.set(tr, { y: 930 }, t + .2); tl.set(tr, { autoAlpha: 0 }, t + .3); }
    big(s.cam, txt, txt.length > 12 ? 8 : 11, '#C8302E', 540, 690, word ? ww(i, word) : a0(i) + .1); punch(word ? ww(i, word) : a0(i) + .1, 1.12); jump(v, a0(i) + .2, 40); zoomSteps(s, a0(i), a1(i), 1, 1.12); return s; };
  const winkPlan = (i, txt = 'EXACTEMENT.') => { const s = plan(i); trans(i, 'f'); const wk = sprite(s.cam, wolf({ wink: 1 }), 12, 540, 880, 6); for (let t = a0(i); t < a1(i); t += .25) tl.set(wk, { y: 880 + (Math.round(t / .25) % 2 ? -12 : 0) }, t);
    big(s.cam, txt, 13, 'Y', 540, 680, a0(i) + .05); sparks(s.cam, 640, 760, a0(i), a1(i)); punch(a0(i) + .05, 1.14); tl.set(s.cam, { scale: 1.3 }, a0(i)); tl.set(s.cam, { scale: 1 }, a0(i) + .12); return s; };
  const sepia = 'sepia(.9) saturate(.7) brightness(.85)';
  const plug = () => { const g = grid(22, 30); rect(g, 0, 8, 22, 22, 'W'); rect(g, 0, 8, 22, 3, 'w'); rect(g, 5, 0, 3, 8, 'h'); rect(g, 14, 0, 3, 8, 'h'); rect(g, 8, 18, 6, 4, 'G'); return outline(g); };
  const buds = () => { const g = grid(30, 22); disc(g, 7, 7, 6, 6, 'W'); disc(g, 23, 7, 6, 6, 'W'); rect(g, 5, 10, 3, 12, 'W'); rect(g, 21, 10, 3, 12, 'W'); disc(g, 7, 7, 2, 2, 'G'); disc(g, 23, 7, 2, 2, 'G'); return outline(g); };
  const leaf = () => { const g = grid(24, 28); poly(g, [[12, 0], [24, 12], [12, 26], [0, 12]], 'N'); line(g, 12, 2, 12, 27, 'n'); line(g, 12, 10, 18, 6, 'n'); line(g, 12, 16, 6, 12, 'n'); return outline(g); };
  const brFlag = () => { const g = grid(42, 28); rect(g, 0, 0, 42, 28, '#2E8A3A'); poly(g, [[21, 2], [40, 14], [21, 26], [2, 14]], 'Y'); disc(g, 21, 14, 7, 7, '#2A4AB0'); line(g, 14, 13, 28, 15, 'W'); return outline(g, 'W'); };
  const gavel = () => { const g = grid(34, 30); poly(g, [[4, 6], [16, 0], [22, 10], [10, 16]], 'D'); rect(g, 16, 12, 16, 4, 'd'); rect(g, 0, 24, 30, 6, 'b'); return outline(g); };
  const palette = () => { const g = grid(32, 26); disc(g, 16, 13, 15, 12, 'm'); disc(g, 22, 18, 3, 3, null); ['R', 'Y', 'N', 'T', 'V'].forEach((c, k) => disc(g, 7 + k * 5, 8 + (k % 2) * 4, 2.5, 2.5, c)); return outline(g); };
  const softbox = () => { const g = grid(30, 38); rect(g, 0, 0, 30, 38, 'T'); rect(g, 0, 0, 30, 6, 't'); disc(g, 15, 20, 9, 9, 'h'); disc(g, 15, 20, 3, 3, 'G'); rect(g, 3, 32, 24, 3, 'W'); return outline(g); };
  const thinBox = (col = 'W') => { const g = grid(30, 8); rect(g, 0, 0, 30, 8, col); rect(g, 0, 0, 30, 2, 'w'); return outline(g); };
  const fatBox = () => { const g = grid(30, 20); rect(g, 0, 0, 30, 20, 'W'); rect(g, 0, 0, 30, 3, 'w'); rect(g, 10, 8, 10, 6, 'h'); return outline(g); };
  const bigNums = (p, vals, x, y, t0, dt, s = 15, col = 'Y') => vals.forEach((v, k) => { const e = el(p, pxText(v, s, col).svg, { x, y, z: 9 }); e.style.filter = 'drop-shadow(6px 6px 0 #140C1C)'; tl.set(e, { autoAlpha: 0 }, 0); tl.set(e, { autoAlpha: 1, scale: 1.4 }, t0 + k * dt); tl.set(e, { scale: 1 }, t0 + k * dt + .05); if (k < vals.length - 1) tl.set(e, { autoAlpha: 0 }, t0 + (k + 1) * dt); punch(t0 + k * dt, 1.05); });
  // ======================= PLANS v52 : options bloquées =======================
  const car = () => { const g = grid(70, 30); poly(g, [[4, 14], [16, 14], [24, 4], [48, 4], [58, 14], [68, 16], [68, 24], [2, 24]], 'R'); rect(g, 26, 6, 9, 8, 'T'); rect(g, 37, 6, 9, 8, 'T'); rect(g, 2, 18, 66, 2, 'r'); disc(g, 16, 25, 5, 5, 'K'); disc(g, 52, 25, 5, 5, 'K'); disc(g, 16, 25, 2, 2, 'h'); disc(g, 52, 25, 2, 2, 'h'); rect(g, 64, 16, 4, 3, 'Y'); return outline(g); };
  const seat = () => { const g = grid(30, 40); poly(g, [[6, 0], [20, 0], [22, 26], [4, 26]], 'b'); rect(g, 2, 26, 26, 8, 'b'); rect(g, 22, 22, 6, 6, 'b'); for (let k = 0; k < 4; k++) rect(g, 8, 4 + k * 6, 10, 2, 'B'); rect(g, 8, 34, 4, 6, 'G'); rect(g, 20, 34, 4, 6, 'G'); return outline(g); };
  const heat = (p, x, y, t0, t1) => { for (let k = 0; k < 3; k++) { const g = grid(8, 24); for (let j = 0; j < 24; j++) set(g, 3 + Math.round(Math.sin(j / 3) * 2), j, 'L'); const h = sprite(p, g, 7, x - 70 + k * 70, y, 8); tl.set(h, { autoAlpha: 0 }, 0); for (let t = t0 + k * .1; t < t1; t += .3) { tl.set(h, { autoAlpha: 1, y }, t); tl.set(h, { y: y - 30 }, t + .1); tl.set(h, { y: y - 60, autoAlpha: .5 }, t + .2); } tl.set(h, { autoAlpha: 0 }, t1); } };
  const ukFlag = () => { const g = grid(42, 28); rect(g, 0, 0, 42, 28, '#2A4AB0'); line(g, 0, 0, 41, 27, 'W'); line(g, 1, 0, 41, 26, 'W'); line(g, 0, 27, 41, 0, 'W'); line(g, 0, 26, 40, 0, 'W'); rect(g, 17, 0, 8, 28, 'W'); rect(g, 0, 10, 42, 8, 'W'); rect(g, 19, 0, 4, 28, 'R'); rect(g, 0, 12, 42, 4, 'R'); return outline(g, 'W'); };
  const gauge = () => { const g = grid(40, 26); disc(g, 20, 22, 19, 19, 'K'); disc(g, 20, 22, 16, 16, 'G'); for (let a = 0; a <= 8; a++) { const r = Math.PI + a * Math.PI / 8; set(g, Math.round(20 + Math.cos(r) * 14), Math.round(22 + Math.sin(r) * 14), 'W'); } rect(g, 0, 24, 40, 2, null); return g; };
  const needle = () => { const g = grid(30, 4); rect(g, 15, 1, 14, 2, 'R'); disc(g, 15, 2, 2, 2, 'W'); return g; };
  { const i = 0, s = plan(i, shop); const v = actor(s.cam, pig, 8, 330, 930, a0(i), a1(i));
    const cr = sprite(s.cam, car(), 7, 760, 1000, 6); tl.set(cr, { x: 1400 }, 0); for (let k = 0; k <= 6; k++) tl.set(cr, { x: 1400 - k * 107 }, .15 + k * .04); speedLines(s.cam, .15, .5);
    plate(s.cam, 'SIÈGES CHAUFFANTS !', 7, 'Y', '#140C1C', 540, 690, ww(i, 'sièges')); punch(ww(i, 'sièges'), 1.1); sparks(s.cam, 760, 960, ww(i, 'chauffants'), a1(i)); jump(v, ww(i, 'voiture'), 30);
    tl.set(s.cam, { scale: 1.3 }, 0); tl.set(s.cam, { scale: 1.12 }, .3); tl.set(s.cam, { scale: 1 }, .6); }
  { const i = 1, s = plan(i, shop); trans(i, 's'); const v = actor(s.cam, pig, 10, 380, 900, a0(i), a1(i)); const st = sprite(s.cam, seat(), 9, 800, 960, 5);
    const ta = ww(i, 'allume'); heat(s.cam, 800, 760, ta, a1(i)); plate(s.cam, 'ON', 12, '#140C1C', '#5AA84A', 800, 1170, ta); punch(ta, 1.1);
    big(s.cam, 'QUAND JE VEUX !', 9, 'Y', 540, 690, ww(i, 'veux')); punch(ww(i, 'veux'), 1.08); zoomSteps(s, a0(i), a1(i), 1, 1.1); }
  askPlan(2);
  laughPlan(3);
  { const i = 4, s = plan(i, attic, { tint: sepia }); trans(i, 'b'); big(s.cam, 'AVANT', 16, 'Y', 540, 680, a0(i) + .1); const cr = sprite(s.cam, car(), 10, 540, 1000, 5);
    const to = ww(i, 'option'); plate(s.cam, 'OPTION', 11, '#140C1C', '#F2C94C', 540, 1170, to); punch(to, 1.12); sparks(s.cam, 540, 960, to, a1(i)); zoomSteps(s, a0(i), a1(i), 1, 1.12); }
  { const i = 5, s = plan(i, attic, { tint: sepia }); trans(i, 'f'); const st = sprite(s.cam, seat(), 11, 540, 980, 5); heat(s.cam, 540, 720, a0(i), a1(i));
    big(s.cam, 'À TOI !', 15, 'Y', 540, 680, ww(i, 'toi')); punch(ww(i, 'toi'), 1.12); const tt = ww(i, 'toujours'); plate(s.cam, 'POUR TOUJOURS', 9, '#F4F0E8', '#5AA84A', 540, 1170, tt); punch(tt, 1.1); sparks(s.cam, 540, 900, tt, a1(i), 'N'); }
  todayPig(6);
  { const i = 7, s = plan(i, workshop); trans(i, 'b'); big(s.cam, '2022', 16, 'Y', 540, 680, ww(i, '2022'), ww(i, 'bmw')); punch(ww(i, '2022'), 1.12);
    plate(s.cam, 'BMW', 12, '#F4F0E8', '#2A4AB0', 540, 680, ww(i, 'bmw') + .05); const st = sprite(s.cam, seat(), 10, 540, 990, 5); heat(s.cam, 540, 760, ww(i, 'sièges'), ww(i, 'abonnement'));
    const tab = ww(i, 'abonnement'); const pl = sprite(s.cam, padlock(), 8, 540, 980, 7); tl.set(pl, { autoAlpha: 0 }, 0); tl.set(pl, { autoAlpha: 1, scale: 1.6 }, tab); tl.set(pl, { scale: 1 }, tab + .08);
    plate(s.cam, 'EN ABONNEMENT', 10, '#F4F0E8', '#C8302E', 540, 1170, tab); punch(tab, 1.15); shake(tab + .05, 14, .25); }
  { const i = 8, s = plan(i, shop); trans(i, 's'); const fl = sprite(s.cam, ukFlag(), 9, 540, 1000, 4); tl.set(fl, { autoAlpha: 0 }, 0); tl.set(fl, { autoAlpha: 1, scale: 1.4 }, ww(i, 'royaume')); tl.set(fl, { scale: 1 }, ww(i, 'royaume') + .1);
    const tq = ww(i, 'quinze'); plate(s.cam, '15 LIVRES', 14, '#C8302E', '#F4F0E8', 540, 700, tq); rainCoins(s.cam, tq + .1); punch(tq, 1.16); flash(tq + .02);
    big(s.cam, 'PAR MOIS !', 11, 'Y', 540, 1170, ww(i, 'mois')); punch(ww(i, 'mois'), 1.1); }
  { const r = angryPig(9, 'déjà'); big(r.s.cam, 'DÉJÀ LÀ ?!', 12, 'Y', 540, 1150, ww(9, 'déjà')); }
  { const i = 10, s = plan(i, workshop); trans(i, 'b'); const st = sprite(s.cam, seat(), 10, 540, 990, 5); const ti = ww(i, 'installé'); plate(s.cam, 'INSTALLÉ', 12, '#F4F0E8', '#5AA84A', 540, 690, ti); punch(ti, 1.1);
    const tb = ww(i, 'bloqué'); const pl = sprite(s.cam, padlock(), 9, 540, 980, 7); tl.set(pl, { autoAlpha: 0 }, 0); tl.set(pl, { autoAlpha: 1, y: 700 }, tb); for (let k = 0; k <= 4; k++) tl.set(pl, { y: 700 + k * 70 }, tb + k * .04);
    plate(s.cam, 'BLOQUÉ', 14, '#F4F0E8', '#C8302E', 540, 690, tb); shake(tb + .16, 18, .3); punch(tb + .16, 1.15); plate(s.cam, 'PAR LOGICIEL', 9, '#140C1C', '#F2C94C', 540, 1170, ww(i, 'logiciel')); }
  { const i = 11, s = plan(i, shop); trans(i, 'f'); plate(s.cam, 'MERCEDES', 12, '#F4F0E8', '#3A3A4A', 540, 690, ww(i, 'mercedes')); punch(ww(i, 'mercedes'), 1.1);
    const tm = ww(i, 'mille'); plate(s.cam, '+1000 DOLLARS PAR AN', 6, '#140C1C', '#F2C94C', 540, 1170, tm); rainCoins(s.cam, tm); punch(tm, 1.14);
    const gz = sprite(s.cam, gauge(), 12, 540, 960, 5); const nd = sprite(s.cam, needle(), 12, 540, 1000, 6); nd.style.transformOrigin = '50% 50%'; tl.set(nd, { rotation: 0 }, 0);
    const tv = ww(i, 'accélérer'); for (let k = 0; k <= 6; k++) tl.set(nd, { rotation: k * 25 }, tv + k * .05); speedLines(s.cam, tv, tv + .6); big(s.cam, 'PLUS VITE !', 11, 'Y', 540, 690, tv + .1); shake(tv, 12, .4); }
  cryPig(12, 'DÉJÀ PAYÉ !', 'déjà');
  winkPlan(13);
  { const i = 14, s = plan(i, workshop); trans(i, 'b'); big(s.cam, '2023', 16, 'Y', 540, 680, ww(i, '2023')); const tr = ww(i, 'reculé');
    const cr = sprite(s.cam, car(), 9, 540, 1000, 5); for (let k = 0; k <= 5; k++) tl.set(cr, { x: 540 - k * 60 }, tr + k * .06); plate(s.cam, 'BMW RECULE', 10, '#F4F0E8', '#2A4AB0', 540, 1170, tr, ww(i, 'mais')); punch(tr, 1.1);
    const tm = ww(i, 'mais'); for (let k = 0; k < 5; k++) { const pl = sprite(s.cam, padlock(), 5, 200 + k * 170, 860, 7); tl.set(pl, { autoAlpha: 0 }, 0); tl.set(pl, { autoAlpha: 1, scale: 1.5 }, tm + .1 + k * .1); tl.set(pl, { scale: 1 }, tm + .16 + k * .1); }
    plate(s.cam, 'AUTRES OPTIONS', 9, '#F4F0E8', '#C8302E', 540, 1170, ww(i, 'options')); punch(ww(i, 'options'), 1.12); }
  endQ('TU PAIERAIS UN ABONNEMENT ?', 13);
})();
