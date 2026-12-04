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
